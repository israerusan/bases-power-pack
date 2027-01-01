import { ItemView, Menu, Notice, TFile, WorkspaceLeaf, debounce, type Debouncer } from "obsidian";
import { isMouseAnchor } from "./rowActions";
import type BasesPowerPackPlugin from "../main";
import type { Row } from "../model/row";
import { formatCardField } from "../query/kanban";
import { buildMarkdownTable } from "../query/export";
import { renderSearchControl } from "./viewChrome";
import * as rowActions from "./rowActions";
import type { ResolvedView } from "./viewData";

/** A drill-down request: the notes behind a clicked number, plus how to label the
 * panel that lists them. Returned lazily by a resolver so the panel can refresh
 * itself against current data after an edit (see {@link PowerPackView.openDrill}). */
export interface DrillRequest {
	title: string;
	/** Optional second line, e.g. the aggregated value. Defaults to "N notes". */
	subtitle?: string;
	rows: Row[];
}

/** One entry in a view's Export menu — a labelled builder that produces the text
 * to copy. `premium` options are locked (and prompt an upgrade) on the free tier. */
export interface ExportOption {
	label: string;
	premium?: boolean;
	build: () => string;
}

/**
 * Shared base for the three Power Pack views. Hoists the lifecycle plumbing that
 * was duplicated across kanban/calendar/gantt: the render token, a debounced
 * re-render on metadata changes (so a burst of vault writes coalesces into one
 * render instead of one per changed note), opening a row's note, linking to
 * settings, and the premium upgrade notice — plus the common per-note actions
 * (open / rename / delete / edit field) so every view offers the same
 * keyboard-accessible right-click menu, not just the Kanban.
 */
export abstract class PowerPackView extends ItemView {
	protected plugin: BasesPowerPackPlugin;
	protected renderToken = 0;
	/** Set by onClose: a render still awaiting its resolve must not paint a closed view. */
	private closed = false;
	protected readonly scheduleRender: Debouncer<[], void>;
	private readonly searchDebounce: Debouncer<[], void>;

	/** The live quick-search query, managed by renderManagedSearch(). */
	protected searchQuery = "";
	private searchInputEl: HTMLInputElement | null = null;
	private searchState: { focused: boolean; caret: number } | null = null;

	/** While true, a background metadata re-render is deferred — set during an
	 * inline edit or a pointer drag so an auto-render can't destroy the focused
	 * input or the drag target (which would drop or corrupt the write). */
	private suppressAutoRender = false;
	private autoRenderPending = false;

	/** The open drill-down panel and the resolver that (re)materialises its rows.
	 * The resolver is stored — not a row snapshot — so the panel refreshes against
	 * current data after each render (an edit inside it can move a note out of the
	 * bucket, and the panel should reflect that). null = no panel open. */
	private drillResolver: (() => DrillRequest | null) | null = null;
	private drillEl: HTMLElement | null = null;

	constructor(leaf: WorkspaceLeaf, plugin: BasesPowerPackPlugin) {
		super(leaf);
		this.plugin = plugin;
		this.scheduleRender = debounce(() => {
			if (this.suppressAutoRender) {
				this.autoRenderPending = true;
				return;
			}
			void this.render();
		}, 120, false);
		this.searchDebounce = debounce(() => void this.render(), 130, false);
	}

	/** Render the whole view. Subclasses guard async work with `isStale(token)`. */
	abstract render(): Promise<void>;

	async onOpen(): Promise<void> {
		this.closed = false;
		// Paint a skeleton immediately so the FIRST resolve (which reads the .base file
		// and rebuilds rows) shows structured shimmer instead of a blank pane; render()
		// clears it when the real content lands. A render that throws unexpectedly shows
		// a styled error surface with Retry rather than a silent blank.
		this.renderLoadingSkeleton(this.contentEl);
		try {
			await this.render();
		} catch (error) {
			this.contentEl.empty();
			this.contentEl.addClass("bpp-view");
			this.renderErrorState(this.contentEl, String(error));
		}
		// Closed while the first resolve was in flight: nothing to keep fresh.
		if (this.closed) return;
		this.registerEvent(this.app.metadataCache.on("changed", () => this.scheduleRender()));
		// "changed" never fires for a delete or a rename (the plugin's own vault
		// handlers patch the snapshot for both, but nothing repainted): a deleted
		// note's card stayed, and a renamed one kept its old name and path.
		this.registerEvent(this.app.vault.on("delete", () => this.scheduleRender()));
		this.registerEvent(this.app.vault.on("rename", () => this.scheduleRender()));
	}

	async onClose(): Promise<void> {
		// Drop any queued re-render so a late metadata event can't repaint a closed view.
		this.closed = true;
		// Invalidate any render still awaiting its resolve, so it can't paint afterwards.
		this.renderToken++;
		this.scheduleRender.cancel();
		this.searchDebounce.cancel();
		this.searchInputEl = null;
		this.suppressAutoRender = false;
		this.autoRenderPending = false;
		this.closeDrill();
		this.contentEl.empty();
	}

	/** Enter a direct-manipulation interaction (inline edit / drag): background
	 * auto-renders are held until endInteraction() so they can't yank the target. */
	protected beginInteraction(): void {
		this.suppressAutoRender = true;
	}

	protected endInteraction(): void {
		this.suppressAutoRender = false;
		if (this.autoRenderPending) {
			this.autoRenderPending = false;
			this.scheduleRender();
		}
	}

	/**
	 * Capture the search caret BEFORE a render's container.empty() destroys the
	 * input, so renderManagedSearch() can hand focus back at the same offset (not
	 * slammed to the end). Call at the top of render(), before empty().
	 */
	protected captureSearchState(): void {
		// A real render destroys any inline-edit input / drag target, so it ENDS any
		// in-progress interaction. Clear the suppression here (render() always runs
		// this before container.empty()) so a focus-steal that orphans an edit's
		// terminal blur can never leave auto-render frozen.
		this.suppressAutoRender = false;
		this.autoRenderPending = false;
		const el = this.searchInputEl;
		const focused = el !== null && el.ownerDocument.activeElement === el;
		this.searchState = { focused, caret: el ? el.selectionStart ?? el.value.length : 0 };
		this.searchInputEl = null;
	}

	/**
	 * Render the managed quick-search box: writes to `searchQuery`, re-renders on a
	 * short debounce (so a fast typist / IME isn't interrupted mid-keystroke), and
	 * restores focus + caret from the pre-render capture.
	 */
	protected renderManagedSearch(container: HTMLElement): HTMLInputElement {
		const input = renderSearchControl(container, this.searchQuery, (value) => {
			this.searchQuery = value;
			this.searchDebounce();
		});
		this.searchInputEl = input;
		if (this.searchState?.focused) {
			input.focus();
			const pos = Math.min(this.searchState.caret, input.value.length);
			input.setSelectionRange(pos, pos);
		}
		this.searchState = null;
		return input;
	}

	/** True when a newer render has started since `token` was taken. */
	protected isStale(token: number): boolean {
		return this.closed || token !== this.renderToken;
	}

	/** The formulas of the base THIS view last rendered. Every menu and write of
	 * the view decides "is this a formula?" against them, never against whatever
	 * view happened to resolve last (see {@link resolveView}). */
	protected viewFormulas: Record<string, string> = {};

	/** Resolve this view's rows, remembering their formulas for its edit paths. */
	protected async resolveView(): Promise<ResolvedView> {
		const resolved = await this.plugin.getResolvedView();
		this.viewFormulas = resolved.def.formulas ?? {};
		return resolved;
	}

	/** The narrow env passed to the shared {@link rowActions} helpers. */
	protected get rowEnv(): rowActions.RowActionEnv {
		return { app: this.app, plugin: this.plugin };
	}

	protected openRow(row: Row): void {
		rowActions.openRow(this.rowEnv, row);
	}

	protected openRowToRight(row: Row): void {
		rowActions.openRowToRight(this.rowEnv, row);
	}

	protected fileFor(row: Row): TFile | null {
		return rowActions.fileFor(this.rowEnv, row);
	}

	protected coverImageSrc(row: Row, prop: string): string | null {
		return rowActions.coverImageSrc(this.rowEnv, row, prop);
	}

	protected addCommonRowMenuItems(menu: Menu, row: Row, fields: string[], after: () => void): void {
		rowActions.addCommonRowMenuItems(this.rowEnv, menu, row, fields, after, this.viewFormulas);
	}

	protected editFieldViaModal(row: Row, field: string, after: () => void): void {
		rowActions.editFieldViaModal(this.rowEnv, row, field, after, this.viewFormulas);
	}

	protected renameNote(row: Row, after: () => void): void {
		rowActions.renameNote(this.rowEnv, row, after);
	}

	protected confirmDeleteNote(row: Row, after: () => void): void {
		rowActions.confirmDeleteNote(this.rowEnv, row, after);
	}

	protected openSettings(): void {
		this.app.setting?.open();
		this.app.setting?.openTabById(this.plugin.manifest.id);
	}

	/**
	 * Show a context menu anchored either to the originating mouse event (right-click)
	 * or, for a keyboard / overflow-button trigger, below an anchor element — so every
	 * menu is reachable without a right-click (mobile long-press is unreliable).
	 */
	protected showMenuAtAnchor(menu: Menu, anchor: MouseEvent | HTMLElement): void {
		rowActions.showMenuAtAnchor(menu, anchor);
	}

	/**
	 * Make an item element (card / event / agenda item) keyboard-operable:
	 * focusable with a label, Enter opens it, and ContextMenu / Shift+F10 opens its
	 * action menu. The element is a `group`, not a `button`, because it owns its own
	 * focusable controls (the ⋯ button, inline-edit inputs) — an atomic `button`
	 * role would hide those from screen readers. The keydown only acts when the
	 * container itself is focused, so Enter/menu keys pressed on a nested control
	 * (committing an inline edit, activating the ⋯ button) don't also fire here.
	 */
	protected makeItemAccessible(
		el: HTMLElement,
		label: string,
		onOpen: () => void,
		onMenu: (anchor: HTMLElement) => void
	): void {
		rowActions.makeItemAccessible(el, label, onOpen, onMenu);
	}

	/**
	 * Add a persistent "⋯" overflow button that opens an item's action menu — the
	 * touch- and keyboard-reachable path to actions that otherwise live only behind
	 * a right-click (dead on touch) or an HTML5 drag (dead on touch).
	 */
	protected addOverflowButton(
		parent: HTMLElement,
		label: string,
		openMenu: (anchor: MouseEvent | HTMLElement) => void
	): HTMLButtonElement {
		return rowActions.addOverflowButton(parent, label, openMenu);
	}

	/**
	 * Render a toolbar "Export" button that copies the current view to the
	 * clipboard. Each option builds its text lazily (at click time, so it reflects
	 * the latest render) — Markdown formats are free; a `premium` option shows a
	 * lock and an upgrade notice on the free tier instead of copying.
	 */
	protected addExportButton(container: HTMLElement, options: ExportOption[]): void {
		if (options.length === 0) return;
		const btn = container.createEl("button", {
			cls: "bpp-export-btn",
			text: "⤓ Export",
			attr: { "aria-label": "Export this view", "aria-haspopup": "menu" },
		});
		btn.addEventListener("click", (evt) => {
			const menu = new Menu();
			for (const opt of options) {
				const locked = opt.premium === true && !this.plugin.settings.isPro;
				menu.addItem((i) => {
					i.setTitle(locked ? `${opt.label} (Premium)` : opt.label).setIcon(locked ? "lock" : "copy");
					i.onClick(() => {
						if (locked) {
							new Notice("Export to CSV is a Premium feature — unlock Bases Power Pack to use it.");
							this.openSettings();
							return;
						}
						void this.copyToClipboard(opt.build(), opt.label);
					});
				});
			}
			menu.showAtMouseEvent(evt);
		});
	}

	/** Copy text to the clipboard, reporting success or failure via a Notice. */
	private async copyToClipboard(text: string, label: string): Promise<void> {
		try {
			await navigator.clipboard.writeText(text);
			new Notice(`Copied ${label.toLowerCase()} to the clipboard.`);
		} catch (error) {
			new Notice(`Couldn't copy to the clipboard (${String(error)}).`);
		}
	}

	/**
	 * Render a toolbar Undo button when there's something to undo — the discoverable
	 * affordance for the otherwise command-palette-only undo. Its tooltip names the
	 * exact action that would be reversed.
	 */
	protected renderUndoButton(container: HTMLElement): void {
		if (!this.plugin.undo.canUndo()) return;
		const label = this.plugin.undo.peekLabel();
		const btn = container.createEl("button", {
			cls: "bpp-undo-btn",
			text: "↶ Undo",
			attr: { "aria-label": label ? `Undo: ${label}` : "Undo last change" },
		});
		if (label) btn.setAttr("title", `Undo: ${label}`);
		btn.addEventListener("click", () => void this.plugin.performUndo());
	}

	/**
	 * Apply the first matching premium color rule to an item element (card / event /
	 * bar): tag it `.bpp-rule-colored` and set `--bpp-rule-color`, which the stylesheet
	 * renders as a left-edge accent stripe. A no-op on the free tier or when no rule
	 * matches, so it composes with — and never overrides — a per-column color choice.
	 */
	protected applyColorRule(el: HTMLElement, row: Row): void {
		rowActions.applyColorRule(this.plugin, el, row);
	}

	/**
	 * True when a `dragleave` genuinely exits `el`, rather than merely crossing onto
	 * one of the element's own children — the latter fires `dragleave` on the parent
	 * and would otherwise flicker the drop-target highlight the whole time the pointer
	 * hovers a populated drop zone. Every view's drop targets route dragleave through
	 * this so the highlight is steady.
	 */
	protected dragTrulyLeft(el: HTMLElement, evt: DragEvent): boolean {
		return rowActions.dragTrulyLeft(el, evt);
	}

	/**
	 * A lightweight loading placeholder shown while the first async resolve runs, so
	 * the pane shows structured shimmer instead of a blank flash. Purely visual; the
	 * real render() replaces it (respects prefers-reduced-motion via CSS).
	 */
	protected renderLoadingSkeleton(container: HTMLElement, columns = 3): void {
		container.addClass("bpp-view");
		const wrap = container.createDiv({ cls: "bpp-skeleton", attr: { "aria-hidden": "true" } });
		for (let c = 0; c < columns; c++) {
			const col = wrap.createDiv({ cls: "bpp-skeleton-col" });
			col.createDiv({ cls: "bpp-skeleton-head" });
			for (let i = 0; i < 2 + (c % 2); i++) col.createDiv({ cls: "bpp-skeleton-card" });
		}
	}

	/** A styled error surface (with Retry) for an unexpected failure to build the
	 * view — instead of a silent blank pane. */
	protected renderErrorState(container: HTMLElement, message: string): void {
		const box = container.createDiv({ cls: "bpp-error", attr: { role: "alert" } });
		box.createEl("h3", { text: "This view couldn't load" });
		box.createEl("p", { text: "Your notes were not changed." });
		const actions = box.createDiv({ cls: "bpp-error-actions" });
		const retry = actions.createEl("button", { text: "Retry", cls: "mod-cta" });
		retry.addEventListener("click", () => void this.render());
		const settings = actions.createEl("button", { text: "Open settings" });
		settings.addEventListener("click", () => this.openSettings());
		const details = box.createEl("details", { cls: "bpp-error-details" });
		details.createEl("summary", { text: "Technical details" });
		details.createEl("pre", { text: message });
	}

	/**
	 * A subtle, dismissable one-line tip bar (💡) shown above a view's content — the
	 * discoverable coaching for a feature that isn't obvious. Dismissal is per-key and
	 * PERSISTED (settings.dismissedHints), so a tip a returning power user has already
	 * waved away stays gone across restarts instead of re-nagging on every launch.
	 */
	protected renderHintBar(container: HTMLElement, key: string, text: string): void {
		if (this.plugin.settings.dismissedHints.includes(key)) return;
		const bar = container.createDiv({ cls: "bpp-hint" });
		bar.createSpan({ cls: "bpp-hint-icon", text: "💡", attr: { "aria-hidden": "true" } });
		bar.createSpan({ cls: "bpp-hint-text", text });
		const dismiss = bar.createEl("button", {
			cls: "bpp-hint-dismiss",
			text: "✕",
			attr: { "aria-label": "Dismiss tip" },
		});
		dismiss.addEventListener("click", () => {
			if (!this.plugin.settings.dismissedHints.includes(key)) {
				this.plugin.settings.dismissedHints.push(key);
				// Presentational preference — no need to drop the resolve cache.
				void this.plugin.saveSettings({ invalidateResolved: false });
			}
			bar.remove();
		});
	}

	/**
	 * A friendly empty state: an optional title, a body line, and optional action
	 * buttons (the first styled as the primary CTA). Dependency-free — callers pass
	 * plain click handlers — so any view can offer a "there's nothing here yet, do
	 * this" surface instead of a blank pane.
	 */
	protected renderEmptyState(
		container: HTMLElement,
		opts: { title?: string; body: string; actions?: Array<{ label: string; onClick: () => void }> }
	): void {
		rowActions.renderEmptyState(container, opts);
	}

	/**
	 * The empty state for "the view has no rows at all", which is never a property
	 * problem: the active base can't be read, the base / saved filter matches nothing,
	 * or there are no notes. Views whose model can be empty for a property reason
	 * (no dates, no values) check that separately with their own copy.
	 */
	protected renderNoRowsState(container: HTMLElement, resolved: ResolvedView): void {
		const message = noRowsMessage(resolved);
		this.renderEmptyState(container, {
			...message,
			actions: message.fixInSettings ? [{ label: "Open settings", onClick: () => this.openSettings() }] : [],
		});
	}

	/**
	 * Open a drill-down panel listing the notes behind a clicked mark (a pivot cell,
	 * a dashboard bar, a KPI card…). Pass a *resolver* — a function that returns the
	 * current rows for the thing that was clicked — rather than a fixed list, so the
	 * panel can refresh itself after an edit moves a note in or out of the bucket.
	 * The resolver looks up its rows by stable keys against the view's latest model,
	 * so it stays correct across re-renders; it returns null when the bucket no
	 * longer exists (e.g. its column was emptied), which closes the panel.
	 */
	protected openDrill(resolver: () => DrillRequest | null): void {
		this.drillResolver = resolver;
		const req = resolver();
		if (!req) {
			this.closeDrill();
			return;
		}
		this.paintDrill(req, true);
	}

	/** Re-materialise an open drill panel after a render (call at the tail of a
	 * view's render()). A no-op when nothing is drilled. */
	protected restoreDrill(): void {
		if (!this.drillResolver) return;
		const req = this.drillResolver();
		if (!req) {
			this.closeDrill();
			return;
		}
		this.paintDrill(req, false);
	}

	protected closeDrill(): void {
		this.drillResolver = null;
		this.drillEl?.remove();
		this.drillEl = null;
	}

	/**
	 * Paint (or repaint) the drill panel. It's a sticky bottom sheet appended as the
	 * last child of the view content: part of normal flow (so it survives no matter
	 * how the view lays out) but pinned to the bottom of the scrollport while you
	 * scroll the chart/matrix above it. `focus` moves focus into the panel on the
	 * initial open (for keyboard + screen-reader users) but not on a background
	 * refresh, which would otherwise steal focus while you work elsewhere.
	 */
	private paintDrill(req: DrillRequest, focus: boolean): void {
		this.drillEl?.remove();
		const panel = this.contentEl.createDiv({
			cls: "bpp-drill",
			attr: { role: "dialog", "aria-label": req.title },
		});

		const head = panel.createDiv({ cls: "bpp-drill-head" });
		const titles = head.createDiv({ cls: "bpp-drill-titles" });
		titles.createDiv({ cls: "bpp-drill-title", text: req.title });
		titles.createDiv({
			cls: "bpp-muted bpp-drill-sub",
			text: req.subtitle ?? `${req.rows.length} note${req.rows.length === 1 ? "" : "s"}`,
		});

		const actions = head.createDiv({ cls: "bpp-drill-actions" });
		const copy = actions.createEl("button", {
			cls: "bpp-drill-btn clickable-icon",
			text: "⤓",
			attr: { "aria-label": "Copy this list as a Markdown table", title: "Copy as Markdown" },
		});
		copy.addEventListener("click", () => void this.copyDrill(req));
		const close = actions.createEl("button", {
			cls: "bpp-drill-btn bpp-drill-close clickable-icon",
			text: "✕",
			attr: { "aria-label": "Close drill-down" },
		});
		close.addEventListener("click", () => this.closeDrill());

		panel.addEventListener("keydown", (evt) => {
			if (evt.key === "Escape") {
				evt.preventDefault();
				this.closeDrill();
			}
		});

		const list = panel.createDiv({ cls: "bpp-drill-list" });
		if (req.rows.length === 0) {
			list.createDiv({ cls: "bpp-empty", text: "No notes here." });
		} else {
			for (const row of req.rows) this.renderDrillItem(list, row);
		}

		this.drillEl = panel;
		if (focus) {
			close.focus();
			panel.scrollIntoView({ block: "nearest" });
		}
	}

	/** One note in the drill panel — clickable to open, with the same right-click /
	 * ⋯ / keyboard action menu every view item has, so you can act without leaving. */
	private renderDrillItem(list: HTMLElement, row: Row): void {
		const item = list.createDiv({ cls: "bpp-feed-item bpp-drill-item" });
		this.applyColorRule(item, row);

		const body = item.createDiv({ cls: "bpp-feed-body" });
		body.createDiv({ cls: "bpp-feed-title", text: row.name });

		const pills = this.plugin.settings.kanbanCardFields
			.map((field) => ({ field, value: formatCardField(row, field) }))
			.filter((f): f is { field: string; value: string } => f.value !== null);
		if (pills.length > 0) {
			const pillRow = body.createDiv({ cls: "bpp-feed-pills" });
			for (const pill of pills) {
				pillRow.createSpan({ cls: "bpp-pill", text: pill.value, attr: { title: `${pill.field}: ${pill.value}` } });
			}
		}

		const openMenu = (anchor: MouseEvent | HTMLElement): void => {
			if (isMouseAnchor(anchor)) anchor.preventDefault();
			const menu = new Menu();
			this.addCommonRowMenuItems(menu, row, this.plugin.settings.kanbanCardFields, () => void this.render());
			this.showMenuAtAnchor(menu, anchor);
		};
		item.addEventListener("click", () => this.openRow(row));
		item.addEventListener("contextmenu", (evt) => openMenu(evt));
		this.makeItemAccessible(item, row.name, () => this.openRow(row), (anchor) => openMenu(anchor));
		this.addOverflowButton(item, row.name, openMenu);
	}

	private async copyDrill(req: DrillRequest): Promise<void> {
		const fields = ["name", ...this.plugin.settings.kanbanCardFields];
		await this.copyToClipboard(buildMarkdownTable(req.rows, fields), "list");
	}

	/**
	 * Make an element a drill trigger: clickable, focusable, and keyboard-operable
	 * (Enter / Space) with a button role and label. Used for pivot cells & headers
	 * and dashboard bars / slices / KPIs so every number is a doorway to its notes.
	 */
	protected makeDrillable(el: HTMLElement, label: string, open: () => void): void {
		el.addClass("bpp-drillable");
		el.tabIndex = 0;
		el.setAttribute("role", "button");
		el.setAttribute("aria-label", label);
		el.addEventListener("click", () => open());
		el.addEventListener("keydown", (evt) => {
			if (evt.target !== el) return;
			if (evt.key === "Enter" || evt.key === " ") {
				evt.preventDefault();
				open();
			}
		});
	}

	/**
	 * The premium upsell shown on a locked view: emoji, headline, one-line pitch, an
	 * optional list of what unlocks, and the CTA to the license field. This is the
	 * product's "money screen" — it earns a real feature list, not a bare sentence.
	 */
	protected renderUpgradeNotice(
		container: HTMLElement,
		emoji: string,
		title: string,
		body: string,
		features: string[] = []
	): void {
		const box = container.createDiv({ cls: "bpp-upgrade" });
		box.createDiv({ cls: "bpp-upgrade-emoji", text: emoji, attr: { "aria-hidden": "true" } });
		box.createEl("h3", { text: title });
		box.createEl("p", { cls: "bpp-upgrade-body", text: body });
		if (features.length) {
			const ul = box.createEl("ul", { cls: "bpp-upgrade-features" });
			for (const f of features) ul.createEl("li", { text: f });
		}
		const actions = box.createDiv({ cls: "bpp-upgrade-actions" });
		const buy = actions.createEl("button", { text: "Buy Premium / purchase info", cls: "mod-cta" });
		buy.addEventListener("click", () => window.open(this.plugin.settings.purchaseUrl, "_blank", "noopener,noreferrer"));
		const enter = actions.createEl("button", { text: "Already purchased? Enter your license key" });
		enter.addEventListener("click", () => this.openSettings());
	}
}

/**
 * What to say when a view has no rows at all. Never a property problem: the active base
 * can't be used, the base / saved filter matches nothing, or there are no notes.
 */
export function noRowsMessage(resolved: ResolvedView): { title: string; body: string; fixInSettings: boolean } {
	if (resolved.baseError) {
		return {
			title: "This base can't be used",
			body: `The base "${resolved.baseLabel ?? ""}" can't be used because ${resolved.baseError}. Fix the file, or choose another base in settings.`,
			fixInSettings: true,
		};
	}
	const scope = [
		resolved.baseLabel ? `the base "${resolved.baseLabel}"` : "",
		resolved.filterLabel ? `the saved filter "${resolved.filterLabel}"` : "",
	].filter(Boolean);
	if (scope.length > 0) {
		return {
			title: "No matching notes",
			body: `No notes pass ${scope.join(" and ")}. Loosen the filter, or choose another one.`,
			fixInSettings: true,
		};
	}
	return {
		title: "No notes yet",
		body: resolved.taskRows
			? "No notes have checkbox tasks yet. Add a \"- [ ] task\" line to a note and it appears here."
			: "Create a note and it appears here.",
		fixInSettings: false,
	};
}

import { Notice, Plugin, TFile, WorkspaceLeaf, debounce, normalizePath } from "obsidian";
import {
	BasesPowerPackSettings,
	BasesPowerPackSettingTab,
	CALENDAR_VIEW_MODES,
	DEFAULT_SETTINGS,
	type ColumnSet,
	type ColumnSetColumn,
	type SavedFilter,
} from "./settings";
import { LicenseManager } from "./license/LicenseManager";
import { AGGREGATIONS, type Rollup } from "./query/rollup";
import {
	AUTOMATION_ACTION_TYPES,
	type AutomationAction,
	type AutomationActionType,
	type AutomationRule,
} from "./query/automation";
import { KanbanView, VIEW_TYPE_KANBAN } from "./views/kanbanView";
import { KanbanBasesView, KANBAN_BASES_VIEW_ID } from "./bases/kanbanBasesView";
import { CalendarView, VIEW_TYPE_CALENDAR } from "./views/calendarView";
import { GanttView, VIEW_TYPE_GANTT } from "./views/ganttView";
import { HierarchyView, VIEW_TYPE_HIERARCHY } from "./views/hierarchyView";
import { PivotView, VIEW_TYPE_PIVOT } from "./views/pivotView";
import { DashboardView, VIEW_TYPE_DASHBOARD } from "./views/dashboardView";
import { GalleryView, VIEW_TYPE_GALLERY } from "./views/galleryView";
import { FeedView, VIEW_TYPE_FEED } from "./views/feedView";
import { buildRawNote, buildRawNotes, resolveViewRows, writeRowProperties, type ResolvedView } from "./views/viewData";
import { UndoManager, type UndoBatch, type UndoEntry } from "./query/undo";
import { MutationQueue, type MutationToken } from "./query/mutationQueue";
import { KANBAN_SORTS } from "./query/kanban";
import { sanitizeWipLimit } from "./query/wip";
import { resolveParentRef } from "./query/hierarchy";
import { normalizeColorRules } from "./query/colorRules";
import { DASHBOARD_CHART_TYPES, DISTRIBUTION_SORTS } from "./query/dashboard";
import { PIVOT_SORTS } from "./query/pivot";
import { FEED_GRANULARITIES } from "./query/feed";
import type { RawNote } from "./model/row";
import { BodyIndex } from "./bases/bodyIndex";
import { buildLinkGraph, type LinkGraph } from "./query/linkIndex";
import { DqlConvertModal } from "./views/dqlModal";
import { SerialWriter, loadSettingsFile } from "./settingsStore";

const PREMIUM_VIEW_TYPES = [
	VIEW_TYPE_CALENDAR,
	VIEW_TYPE_GANTT,
	VIEW_TYPE_HIERARCHY,
	VIEW_TYPE_PIVOT,
	VIEW_TYPE_DASHBOARD,
	VIEW_TYPE_GALLERY,
	VIEW_TYPE_FEED,
];
const ALL_VIEW_TYPES = [
	VIEW_TYPE_KANBAN,
	VIEW_TYPE_CALENDAR,
	VIEW_TYPE_GANTT,
	VIEW_TYPE_HIERARCHY,
	VIEW_TYPE_PIVOT,
	VIEW_TYPE_DASHBOARD,
	VIEW_TYPE_GALLERY,
	VIEW_TYPE_FEED,
];

const VIEW_NAME_TO_TYPE: Record<string, string> = {
	kanban: VIEW_TYPE_KANBAN,
	calendar: VIEW_TYPE_CALENDAR,
	gantt: VIEW_TYPE_GANTT,
	outline: VIEW_TYPE_HIERARCHY,
	hierarchy: VIEW_TYPE_HIERARCHY,
	pivot: VIEW_TYPE_PIVOT,
	dashboard: VIEW_TYPE_DASHBOARD,
	gallery: VIEW_TYPE_GALLERY,
	feed: VIEW_TYPE_FEED,
};

/**
 * Public API exposed as `window.basesPowerPack` so other plugins (e.g. Vault
 * Spotlight's ".base result" actions) can open Power Pack views directly.
 */
export interface BasesPowerPackApi {
	/**
	 * Open a view, optionally switching the active base first. Returns false
	 * (with a user-facing notice) when the view or the base source requires a
	 * premium license, or when the base path doesn't resolve.
	 */
	openView: (
		view: "kanban" | "calendar" | "gantt" | "outline" | "pivot" | "dashboard" | "gallery" | "feed",
		basePath?: string
	) => Promise<boolean>;
	isPremiumActive: () => boolean;
}

export default class BasesPowerPackPlugin extends Plugin {
	settings: BasesPowerPackSettings = DEFAULT_SETTINGS;
	/** Reason the current license key is invalid (from the verifier), or "" when the
	 * key is empty or valid. In-memory only; the settings tab reads it. */
	licenseError = "";
	/** In-memory undo stack for the frontmatter writes every view makes. */
	readonly undo = new UndoManager();
	/** Every note mutation and every undo runs through this, one at a time, so
	 * a later edit's undo entry can never be pushed beneath an in-flight batch
	 * (see query/mutationQueue.ts). */
	private readonly mutations = new MutationQueue();
	/** Note-body cache behind inline fields and task rows. Built lazily, and
	 * only when a setting that needs the note text is on. */
	bodyIndex!: BodyIndex;
	private api: BasesPowerPackApi | null = null;
	/** Cached vault snapshot shared by every view, PATCHED per-file as notes change
	 * (a full rebuild only on first read, or when a change can't be safely
	 * attributed to one file — e.g. a folder delete). The array is a lazily
	 * re-derived view over the map so existing callers keep their RawNote[]. */
	private notesByPath: Map<string, RawNote> | null = null;
	private notesArray: RawNote[] | null = null;
	/** Bumped whenever the resolved data could change (vault edit / base file edit). */
	private dataVersion = 0;
	/** Memoized resolved view (rows + parsed base) so a re-render doesn't re-read the
	 * .base file and rebuild every Row when nothing changed. */
	private resolvedCache: { key: string; view: ResolvedView } | null = null;
	/** getFrontmatterKeys, memoized on the snapshot array it was computed from
	 * (any note change replaces that array). */
	private frontmatterKeysCache: { source: RawNote[]; keys: string[] } | null = null;
	/** Bumped only by changes that can actually move the LINK graph (a markdown
	 * note changing, appearing, or disappearing). Keying the graph to dataVersion
	 * instead would re-invert every link after a .base edit or a settings change,
	 * neither of which can touch metadataCache.resolvedLinks. */
	private linkVersion = 0;
	/** Memoized link graph. Inverting resolvedLinks is O(total links) -- cheap
	 * once, wasteful on every unrelated resolve. */
	private linkGraphCache: { version: number; graph: LinkGraph } | null = null;

	async onload(): Promise<void> {
		this.bodyIndex = new BodyIndex(this.app);
		await this.loadSettings();
		await this.refreshLicense();

		// A single vault snapshot feeds every view, patched per-file: a metadata
		// "changed" event (which fires for the plugin's OWN frontmatter writes)
		// rebuilds only that note's entry. The old full invalidation meant dragging
		// one card on a 10k-note vault re-scanned all 10k files before repaint.
		this.registerEvent(this.app.metadataCache.on("changed", (file) => this.patchNote(file)));
		this.registerEvent(
			this.app.vault.on("create", (file) => {
				if (file instanceof TFile) this.patchNote(file);
				else this.invalidateSnapshot();
			})
		);
		this.registerEvent(
			this.app.vault.on("delete", (file) => {
				// A folder delete doesn't fire per-child events — full rebuild.
				if (file instanceof TFile) this.removeNote(file.path);
				else this.invalidateSnapshot();
			})
		);
		this.registerEvent(
			this.app.vault.on("rename", (file, oldPath) => {
				// A folder rename DOES fire one rename per contained file (see the
				// hierarchy retarget below), so per-file patching covers it — but the
				// folder's own event still gets the safe full rebuild.
				if (file instanceof TFile) {
					this.removeNote(oldPath);
					this.patchNote(file);
				} else {
					this.invalidateSnapshot();
				}
				// Follow a renamed or moved active base (a folder move fires one event per
				// file): otherwise every view would go blank saying the base is gone.
				if (file instanceof TFile && oldPath === this.settings.activeBasePath) {
					this.settings.activeBasePath = file.path;
					void this.saveSettings().then(() => this.refreshViews());
				}
			})
		);
		// The active base re-created at its path (after a delete, or a sync restoring it):
		// views showing "can't be used" should pick it up without waiting for a note edit.
		this.registerEvent(
			this.app.vault.on("create", (file) => {
				if (!(file instanceof TFile) || file.path !== this.settings.activeBasePath) return;
				this.invalidateResolved();
				this.refreshViews();
			})
		);
		// A .base file edit changes the resolved rows but fires no metadataCache
		// event (it isn't markdown), so invalidate the resolve cache on its modify.
		this.registerEvent(
			this.app.vault.on("modify", (file) => {
				if (!(file instanceof TFile) || file.extension !== "base") return;
				this.invalidateResolved();
				// Open views repaint on metadata events, which a .base edit never
				// fires; without this they kept the old filters/formulas until some
				// unrelated note changed.
				if (this.settings.isPro && file.path === this.settings.activeBasePath) this.refreshViews();
			})
		);

		// ---- Views -----------------------------------------------------------
		this.registerView(VIEW_TYPE_KANBAN, (leaf) => new KanbanView(leaf, this));
		this.registerView(VIEW_TYPE_CALENDAR, (leaf) => new CalendarView(leaf, this));
		this.registerView(VIEW_TYPE_GANTT, (leaf) => new GanttView(leaf, this));
		this.registerView(VIEW_TYPE_HIERARCHY, (leaf) => new HierarchyView(leaf, this));
		this.registerView(VIEW_TYPE_PIVOT, (leaf) => new PivotView(leaf, this));
		this.registerView(VIEW_TYPE_DASHBOARD, (leaf) => new DashboardView(leaf, this));
		this.registerView(VIEW_TYPE_GALLERY, (leaf) => new GalleryView(leaf, this));
		this.registerView(VIEW_TYPE_FEED, (leaf) => new FeedView(leaf, this));

		// Register the Kanban board as a hover-link source so the core Page Preview
		// plugin can show a card's note preview. defaultMod: TRUE (Ctrl/Cmd + hover) —
		// a plain-hover popover physically covers the card and blocks the drag, so the
		// preview requires the modifier and drag always works.
		this.registerHoverLinkSource(VIEW_TYPE_KANBAN, { display: "Bases Power Pack kanban", defaultMod: true });

		// Native Bases view: a "Kanban" option inside the Bases view dropdown (Obsidian
		// ≥1.10). Additive — the standalone views above are unaffected. registerBasesView
		// returns false (a no-op) when the Bases core plugin is disabled.
		this.registerBasesView(KANBAN_BASES_VIEW_ID, {
			name: "Kanban",
			icon: "layout-dashboard",
			factory: (controller, containerEl) => new KanbanBasesView(controller, containerEl, this),
		});
		// Ctrl+hover preview for Bases kanban cards (defaultMod: true so a plain hover
		// never pops a popover that would block dragging).
		this.registerHoverLinkSource(KANBAN_BASES_VIEW_ID, { display: "Bases Power Pack kanban", defaultMod: true });

		// Keep the hierarchy intact when a parent note is renamed/moved: repoint any
		// child whose parent property pointed at the old path (premium; one undo
		// frame). Events are coalesced so a folder move (one event per contained
		// note) triggers a single scan, not one per file.
		this.registerEvent(
			this.app.vault.on("rename", (file, oldPath) => this.queueHierarchyRetarget(file.path, oldPath))
		);

		this.addRibbonIcon("layout-dashboard", "Bases Power Pack: Kanban", () => {
			void this.activateView(VIEW_TYPE_KANBAN);
		});

		// ---- Commands --------------------------------------------------------
		this.addCommand({
			id: "open-kanban-view",
			name: "Open Kanban view",
			callback: () => void this.activateView(VIEW_TYPE_KANBAN),
		});

		this.addCommand({
			id: "open-calendar-view",
			name: "Open Calendar view (Premium)",
			checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_CALENDAR),
		});

		this.addCommand({
			id: "open-gantt-view",
			name: "Open Gantt view (Premium)",
			checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_GANTT),
		});

		this.addCommand({
			id: "open-outline-view",
			name: "Open Outline view (Premium)",
			checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_HIERARCHY),
		});

		this.addCommand({
			id: "open-pivot-view",
			name: "Open Pivot view (Premium)",
			checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_PIVOT),
		});

		this.addCommand({
			id: "open-dashboard-view",
			name: "Open Dashboard view (Premium)",
			checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_DASHBOARD),
		});

		this.addCommand({
			id: "open-gallery-view",
			name: "Open Gallery view (Premium)",
			checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_GALLERY),
		});

		this.addCommand({
			id: "open-feed-view",
			name: "Open Feed view (Premium)",
			checkCallback: (checking) => this.premiumCommand(checking, VIEW_TYPE_FEED),
		});

		this.addCommand({
			id: "new-kanban-board",
			name: "New Kanban board",
			callback: () => void this.createKanbanBoard(),
		});

		this.addCommand({
			id: "convert-dataview-query",
			name: "Convert a Dataview query to a base (Premium)",
			// Always listed, like the Premium view commands: a Lite user who reads about the
			// converter must be able to find it (and learn it needs Premium).
			callback: () => {
				if (!this.settings.isPro) {
					new Notice("Converting Dataview queries is a Premium feature. Add a license key in the settings to unlock it.");
					return;
				}
				new DqlConvertModal(this.app, this).open();
			},
		});

		this.addCommand({
			id: "undo-last-change",
			name: "Undo last change",
			checkCallback: (checking) => {
				if (!this.undo.canUndo()) return false;
				if (!checking) void this.performUndo();
				return true;
			},
		});

		this.addCommand({
			id: "verify-license",
			name: "Verify license key",
			callback: async () => {
				await this.refreshLicense();
				this.refreshViews();
				const message = this.settings.isPro
					? "Premium active."
					: this.licenseError
						? `License: ${this.licenseError}`
						: "Lite tier (no valid license).";
				new Notice(message);
			},
		});

		this.addSettingTab(new BasesPowerPackSettingTab(this.app, this));

		this.api = this.createApi();
		(window as unknown as Record<string, unknown>).basesPowerPack = this.api;
	}

	onunload(): void {
		this.refreshViewsSoon.cancel();
		if (this.renameFlushTimer !== null) {
			window.clearTimeout(this.renameFlushTimer);
			this.renameFlushTimer = null;
		}
		// Identity check: only remove the global if it's still OUR object — a
		// second instance (e.g. a BRAT beta copy) may have claimed it since.
		const globals = window as unknown as Record<string, unknown>;
		if (this.api && globals.basesPowerPack === this.api) delete globals.basesPowerPack;
		this.api = null;
	}

	/** The shared vault snapshot, built lazily and then patched per-file. */
	getNotesSnapshot(): RawNote[] {
		if (!this.notesByPath) {
			this.notesByPath = new Map();
			for (const note of buildRawNotes(this.app)) this.notesByPath.set(note.path, note);
			this.notesArray = null;
		}
		if (!this.notesArray) this.notesArray = [...this.notesByPath.values()];
		return this.notesArray;
	}

	/** Distinct frontmatter property names across the vault, sorted — powers the
	 * settings property-name autocompletes so a user picks a real key instead of
	 * typing one that doesn't exist and getting a silently empty view. */
	getFrontmatterKeys(): string[] {
		const notes = this.getNotesSnapshot();
		// Memoized on the snapshot array: every note change drops that array, so
		// identity is an exact "has anything changed" check. Without it every
		// render scanned and sorted every note's keys.
		if (this.frontmatterKeysCache?.source === notes) return [...this.frontmatterKeysCache.keys];
		const keys = new Set<string>();
		for (const note of notes) {
			for (const k of Object.keys(note.frontmatter)) keys.add(k);
		}
		const sorted = Array.from(keys).sort((a, b) => a.localeCompare(b));
		this.frontmatterKeysCache = { source: notes, keys: sorted };
		return [...sorted];
	}

	/** Drop the cached snapshot so the next read rebuilds from scratch — the
	 * fallback for changes that can't be attributed to a single file. */
	invalidateSnapshot(): void {
		this.notesByPath = null;
		this.notesArray = null;
		this.linkVersion++;
		this.invalidateResolved();
	}

	/** Rebuild ONE note's snapshot entry from the live metadata cache. Non-markdown
	 * files aren't in the snapshot, but still invalidate the resolved view (a .base
	 * rename, say, can change what resolves). */
	patchNote(file: TFile): void {
		this.bodyIndex.invalidate(file.path);
		if (file.extension === "md") this.linkVersion++;
		if (this.notesByPath && file.extension === "md") {
			this.notesByPath.set(file.path, buildRawNote(this.app, file));
			this.notesArray = null;
		}
		this.invalidateResolved();
	}

	/** Drop one note from the snapshot (delete, or the old path of a rename). */
	removeNote(path: string): void {
		this.bodyIndex.invalidate(path);
		this.linkVersion++;
		if (this.notesByPath) {
			this.notesByPath.delete(path);
			this.notesArray = null;
		}
		this.invalidateResolved();
	}

	/**
	 * Optimistically register a just-created note with the frontmatter that was
	 * just written into it. vault.create resolves before the metadata cache
	 * indexes the file, so a cache-driven patch would snapshot it with EMPTY
	 * frontmatter — the note wouldn't land in its column/day until the debounced
	 * re-render. The real cache "changed" event re-patches with the parsed truth.
	 */
	seedCreatedNote(file: TFile, frontmatter: Record<string, unknown>): void {
		if (this.notesByPath) {
			const note = buildRawNote(this.app, file);
			if (Object.keys(note.frontmatter).length === 0) note.frontmatter = { ...frontmatter };
			this.notesByPath.set(file.path, note);
			this.notesArray = null;
		}
		this.invalidateResolved();
	}

	/**
	 * The vault's link graph (forward + reverse), rebuilt only when the data
	 * version moves. Powers `file.inlinks` / `file.outlinks` and the
	 * `project.status` traversal.
	 */
	getLinkGraph(): LinkGraph {
		if (this.linkGraphCache && this.linkGraphCache.version === this.linkVersion) {
			return this.linkGraphCache.graph;
		}
		const graph = buildLinkGraph(this.app.metadataCache.resolvedLinks);
		this.linkGraphCache = { version: this.linkVersion, graph };
		return graph;
	}

	/** Drop the resolved-view cache (rows + parsed base) without rebuilding the note
	 * snapshot — used when only the .base file changed. */
	invalidateResolved(): void {
		this.dataVersion++;
		this.resolvedCache = null;
	}

	/** Every input that changes the resolved rows, as one cache key — the body
	 * index version included, or turning on inline fields would serve stale rows. */
	private resolvedKey(): string {
		const s = this.settings;
		return [
			this.dataVersion,
			s.isPro ? 1 : 0,
			s.activeBasePath,
			s.activeFilterId,
			this.bodyIndex.getVersion(),
			s.inlineFields ? 1 : 0,
			s.rowSource,
			s.taskIncludeDone ? 1 : 0,
			s.taskIncludeSubtasks ? 1 : 0,
			s.linkTraversal ? 1 : 0,
			s.flattenExpression,
			s.flattenAs,
			s.flattenKeepEmpty ? 1 : 0,
		].join("|");
	}

	/**
	 * The resolved rows + parsed base for the current settings, memoized. A view
	 * re-render (mode switch, search debounce, expand/collapse) reuses this instead
	 * of re-reading the .base from disk and rebuilding a Row/scope per note. The key
	 * changes whenever the vault, base path, saved filter, or license state changes.
	 */
	async getResolvedView(): Promise<ResolvedView> {
		const key = this.resolvedKey();
		if (this.resolvedCache && this.resolvedCache.key === key) return this.resolvedCache.view;
		const version = this.dataVersion;
		const view = await resolveViewRows(this.app, this);
		// Cache only when nothing changed while resolving: a note patched during
		// the awaits (it bumps dataVersion) may or may not be in these rows, and
		// caching them under the NEW version would serve the stale note until some
		// unrelated change. The re-render that change scheduled then resolves anew.
		// The key is re-derived AFTER resolving because building the body index
		// for the first time bumps its version mid-resolve; storing the pre-resolve
		// key would miss on the very next call and re-walk the vault for nothing.
		if (this.dataVersion === version) this.resolvedCache = { key: this.resolvedKey(), view };
		return view;
	}

	/**
	 * Reverse the most recent undoable edit by applying its captured inverse
	 * writes. The inverses are applied with `record: false` so undoing an edit
	 * doesn't push another entry onto the stack.
	 */
	/**
	 * Run a note mutation once every earlier one has finished (see
	 * query/mutationQueue.ts). `token` is the held mutation's own token: an inner
	 * write passes it and runs at once instead of waiting behind itself.
	 */
	mutate<T>(label: string, fn: (token: MutationToken) => Promise<T>, token?: MutationToken): Promise<T> {
		return this.mutations.run(label, fn, token);
	}

	/**
	 * A multi-note operation as ONE queued mutation and ONE undo entry: the batch
	 * is opened when the operation gets the queue and committed before the queue
	 * is released, so no other edit can record in between. Writes passed the
	 * batch run inside the mutation.
	 */
	runBatch<T>(label: string, fn: (batch: UndoBatch) => Promise<T>): Promise<T> {
		return this.mutate(label, async (token) => {
			const batch = this.undo.beginBatch(label);
			batch.mutation = token;
			try {
				return await fn(batch);
			} finally {
				this.undo.commitBatch(batch);
			}
		});
	}

	async performUndo(): Promise<void> {
		// One undo at a time. pop() is synchronous but each note is awaited, so a
		// double-click on Undo (or the command while the button's undo runs) would
		// otherwise interleave two entries' writes and leave notes on an
		// intermediate value. A trigger while one is running (or waiting for the
		// queue) is ignored, not queued.
		if (this.undoInFlight) return;
		this.undoInFlight = true;
		let undone = false;
		try {
			// The pop happens INSIDE the queue: an in-flight batch commits its entry
			// first, so undo reverses the newest edit, not the one beneath it.
			undone = await this.mutate("Undo", async (token) => {
				const entry = this.undo.pop();
				if (!entry) return false;
				await this.applyUndoEntry(entry, token);
				return true;
			});
		} finally {
			this.undoInFlight = false;
		}
		if (undone) this.refreshViews();
	}

	/** True while {@link performUndo} is applying (or waiting to apply) an entry. */
	private undoInFlight = false;

	private async applyUndoEntry(entry: UndoEntry, mutation: MutationToken): Promise<void> {
		let ok = 0;
		const refusals: Array<{ name: string; reason: string }> = [];
		const onRefuse = (name: string, reason: string): void => {
			refusals.push({ name, reason });
		};
		// Newest first. A batch can write one note (or one task line) more than
		// once (two FLATTEN copies of a note, several tasks on one host note), and
		// each inverse holds the value the previous write left. Applied oldest
		// first, undo would end on an intermediate value instead of the original.
		// Every inverse is compare-and-swap (frontmatter: per key; task: the whole
		// line), so a note edited since is refused, never overwritten.
		for (const note of [...entry.notes].reverse()) {
			if (await writeRowProperties(this, note.path, note.writes, { record: false, onRefuse, mutation })) ok++;
		}
		if (entry.restore) {
			try {
				await entry.restore({ restored: ok, total: entry.notes.length });
			} catch (error) {
				console.error("Bases Power Pack: could not restore settings on undo", error);
			}
		}
		const missed = entry.notes.length - ok;
		// A note may have been renamed, moved or deleted since the edit, or edited
		// again. Say so rather than report a clean undo.
		let detail = "";
		if (missed > 0) {
			const first = refusals[0];
			detail = ` (${missed} couldn't be restored${first ? `: "${first.name}": ${first.reason}` : ""})`;
		}
		new Notice(`Undid: ${entry.label} — restored ${ok} note${ok === 1 ? "" : "s"}${detail}.`, missed > 0 ? 8000 : undefined);
	}

	/** Broken expressions already reported this session, so a re-render doesn't
	 * repeat the notice. */
	private reportedExpressionErrors = new Set<string>();

	/** Tell the user, once per distinct source, that an expression the view
	 * depends on doesn't compile (it would otherwise just empty the view). */
	noticeBrokenExpression(where: string, source: string, error: string, effect = "so it matches nothing"): void {
		// While the settings tab is open the user is likely mid-typing: every prefix of
		// an expression is "broken". The field shows the error inline; the Notice waits
		// for the tab to close (and isn't recorded, so it fires then).
		if (this.settingsTabOpen) {
			this.heldExpressionNotice = true;
			return;
		}
		const id = `${where}\u0000${source}`;
		if (this.reportedExpressionErrors.has(id)) return;
		this.reportedExpressionErrors.add(id);
		new Notice(`Bases Power Pack: ${where} has an expression that can't be read, ${effect}: ${source} (${error}).`, 10000);
	}

	/** True while Power Pack's settings tab is showing (set by the tab itself). */
	settingsTabOpen = false;
	/** A broken-expression notice was held back while settings was open. */
	private heldExpressionNotice = false;

	/** Whether a notice was held since the last call (and reset the flag). */
	takeHeldExpressionNotice(): boolean {
		const held = this.heldExpressionNotice;
		this.heldExpressionNotice = false;
		return held;
	}

	/** Active-base problems already reported, keyed by path + reason. */
	private readonly reportedBaseErrors = new Set<string>();

	/** Say once per distinct problem that the active base can't be used (views show nothing). */
	noticeBrokenBase(path: string, error: string): void {
		// Keyed on the kind of problem, not the parser's exact text: editing the file in an
		// autosaving editor changes "at line 3, column 9" on every save.
		const id = `${path}\u0000${error.replace(/\s*\(.*$/s, "")}`;
		if (this.reportedBaseErrors.has(id)) return;
		this.reportedBaseErrors.add(id);
		new Notice(`Bases Power Pack: the base "${path}" can't be used because ${error}. The views show nothing until it's fixed or you choose another base.`, 10000);
	}

	/** Set once the body-read failure notice has been shown this session. */
	private reportedBodyReadFailures = false;

	/**
	 * Say, once per session, that some notes' bodies couldn't be read: their
	 * inline fields and task rows are missing from every view, which otherwise
	 * looks like the notes simply have none. The paths go to the console.
	 */
	noticeBodyReadFailures(): void {
		if (this.reportedBodyReadFailures) return;
		const failures = this.bodyIndex.getReadFailures();
		if (failures.size === 0) return;
		this.reportedBodyReadFailures = true;
		console.warn("Bases Power Pack: couldn't read these notes' text:", Object.fromEntries(failures));
		const n = failures.size;
		new Notice(
			`Bases Power Pack: ${n} note${n === 1 ? "" : "s"} couldn't be read, so ${n === 1 ? "its" : "their"} inline fields and tasks are missing from the views. See the developer console for which.`,
			10000
		);
	}

	/** Non-leaf hosts (the native Bases view) subscribed to plugin-wide refreshes via
	 * {@link registerRefresh}, invoked by {@link refreshViews}. */
	private refreshCallbacks = new Set<() => void>();

	/** Pending old→new path mappings from rename events, flushed together. */
	private renameRetargets = new Map<string, string>();
	private renameFlushTimer: number | null = null;

	private queueHierarchyRetarget(newPath: string, oldPath: string): void {
		if (!this.settings.isPro || !oldPath || oldPath === newPath) return;
		this.renameRetargets.set(oldPath, newPath);
		if (this.renameFlushTimer !== null) return;
		this.renameFlushTimer = window.setTimeout(() => {
			this.renameFlushTimer = null;
			void this.flushHierarchyRetargets();
		}, 50);
	}

	/**
	 * Repoint every note whose hierarchy parent property pointed at a just-renamed
	 * note so the Outline tree survives the rename. Frontmatter path strings aren't
	 * links, so Obsidian won't update them for us. One pass over the vault handles a
	 * whole burst of renames (a folder move), applied as a single undo frame.
	 */
	private async flushHierarchyRetargets(): Promise<void> {
		const jobs = this.renameRetargets;
		this.renameRetargets = new Map();
		if (jobs.size === 0 || !this.settings.isPro) return;
		const parentProp = this.settings.hierarchyParentProp || "parent";
		const files = this.app.vault.getMarkdownFiles();
		// Resolve child refs against a known-set that still includes the OLD paths,
		// so an extension-less ref (e.g. "Projects/Old") completes to the old path
		// and is matched rather than silently dropped.
		const known = new Set(files.map((f) => f.path));
		for (const oldPath of jobs.keys()) known.add(oldPath);

		const targets: Array<{ path: string; newParent: string }> = [];
		for (const file of files) {
			const ref = resolveParentRef(this.app.metadataCache.getFileCache(file)?.frontmatter?.[parentProp], known);
			const newParent = ref !== null ? jobs.get(ref) : undefined;
			if (newParent !== undefined) targets.push({ path: file.path, newParent });
		}
		if (targets.length === 0) return;

		const ok = await this.runBatch(`Retarget ${targets.length} child note${targets.length === 1 ? "" : "s"}`, async (batch) => {
			let written = 0;
			for (const target of targets) {
				if (await writeRowProperties(this, target.path, [{ key: parentProp, value: target.newParent }], { batch })) written++;
			}
			return written;
		});
		if (ok > 0) {
			new Notice(`Bases Power Pack: repointed ${ok} child note${ok === 1 ? "" : "s"} after rename.`);
			this.refreshViews();
		}
	}

	private createApi(): BasesPowerPackApi {
		return {
			openView: async (view, basePath) => {
				const viewType = VIEW_NAME_TO_TYPE[view];
				if (!viewType) {
					new Notice(`Bases Power Pack: unknown view "${String(view)}".`);
					return false;
				}
				if (PREMIUM_VIEW_TYPES.includes(viewType) && !this.settings.isPro) {
					new Notice("Bases Power Pack: this view requires a premium license.");
					return false;
				}
				if (basePath) {
					// Reading a .base as the data source is a premium feature.
					if (!this.settings.isPro) {
						new Notice("Bases Power Pack: opening a base as the data source requires premium.");
						return false;
					}
					const file = this.app.vault.getAbstractFileByPath(normalizePath(basePath));
					if (!(file instanceof TFile) || file.extension !== "base") {
						new Notice("Bases Power Pack: base file not found.");
						return false;
					}
					if (this.settings.activeBasePath !== file.path) {
						this.settings.activeBasePath = file.path;
						await this.saveSettings();
						this.refreshViews();
					}
				}
				await this.activateView(viewType);
				return true;
			},
			isPremiumActive: () => this.settings.isPro,
		};
	}

	private premiumCommand(checking: boolean, viewType: string): boolean {
		if (!checking) void this.activateView(viewType);
		return true;
	}

	/**
	 * Scaffold a working board: a "Tasks" folder and three sample notes across the
	 * To Do / Doing / Done statuses, then group the Kanban by `status` and open it —
	 * so the very first board is populated, not empty. Idempotent: existing sample
	 * notes are left untouched, and re-running just re-opens the board.
	 */
	private async createKanbanBoard(): Promise<void> {
		const { vault } = this.app;
		try {
			const folder = "Tasks";
			if (!vault.getAbstractFileByPath(folder)) await vault.createFolder(folder);
			// Fixed, YAML-safe values — no escaping needed for these literals.
			const samples: Array<[string, string]> = [
				["Draft the proposal", "To Do"],
				["Build the prototype", "Doing"],
				["Ship v1", "Done"],
			];
			let created = 0;
			for (const [title, status] of samples) {
				const path = normalizePath(`${folder}/${title}.md`);
				if (!vault.getAbstractFileByPath(path)) {
					const file = await vault.create(path, `---\nstatus: ${status}\n---\n\n# ${title}\n`);
					// Seed the snapshot with the known frontmatter — vault.create resolves
					// before the metadata cache indexes it, so the first render would otherwise
					// group all three cards in one blank column before self-correcting.
					this.seedCreatedNote(file, { status });
					created++;
				}
			}
			// Say what changed instead of silently re-pointing a board the user set up.
			const changes: string[] = [];
			if (this.settings.kanbanGroupBy !== "status") {
				changes.push(`now grouped by status (was "${this.settings.kanbanGroupBy}")`);
				this.settings.kanbanGroupBy = "status";
			}
			if (!this.settings.kanbanQuickAddFolder) this.settings.kanbanQuickAddFolder = folder;
			await this.saveSettings();
			await this.activateView(VIEW_TYPE_KANBAN);
			// Re-render an already-open board so the group-by change shows even on the
			// idempotent re-run path (no metadata event fires when nothing was created).
			this.refreshViews();
			// An active base, saved filter or task rows can hide the samples; don't claim
			// a ready board the user can't see.
			const hidden =
				this.settings.isPro &&
				(this.settings.activeBasePath !== "" || this.settings.activeFilterId !== "" || this.settings.rowSource === "tasks");
			const parts = [
				created > 0
					? `Kanban board ready — added ${created} sample note${created === 1 ? "" : "s"} in "${folder}"`
					: "Opened your Kanban board",
				...changes,
			];
			new Notice(
				parts.join(", ") +
					"." +
					(hidden ? " Your active base, saved filter or task rows may hide the samples." : ""),
				hidden || changes.length > 0 ? 8000 : undefined
			);
		} catch (error) {
			new Notice(`Bases Power Pack: could not create the board (${String(error)}).`);
		}
	}

	/** Reveal (or create) a leaf hosting the given view type. */
	async activateView(viewType: string): Promise<void> {
		const { workspace } = this.app;
		const existing = workspace.getLeavesOfType(viewType);
		let leaf: WorkspaceLeaf | null = existing.length > 0 ? existing[0] : null;
		if (!leaf) {
			leaf = workspace.getLeaf("tab");
			await leaf.setViewState({ type: viewType, active: true });
		}
		await workspace.revealLeaf(leaf);
	}

	/**
	 * Re-render every open Power Pack view. Called after settings or license
	 * changes. Uses each view's render() — NOT onOpen(), which would re-register
	 * the metadataCache listener and stack duplicates on every keystroke.
	 */
	refreshViews(): void {
		this.refreshViewsSoon();
	}

	/**
	 * Coalesces bursts: a settings text box saves on every keystroke, and each refresh
	 * re-resolves every open view (a full vault pass on a big vault). Waits for a 200ms
	 * quiet gap, so typing a filter expression costs one rebuild, not one per letter.
	 */
	private readonly refreshViewsSoon = debounce(() => this.refreshViewsNow(), 200, true);

	private refreshViewsNow(): void {
		for (const viewType of ALL_VIEW_TYPES) {
			for (const leaf of this.app.workspace.getLeavesOfType(viewType)) {
				const view = leaf.view as { render?: () => void | Promise<void> };
				// A failed background repaint must not vanish as an unhandled rejection.
				void Promise.resolve(view.render?.()).catch((error: unknown) => {
					console.error(`Bases Power Pack: refreshing the ${viewType} view failed`, error);
				});
			}
		}
		// Non-leaf hosts (the native Bases view isn't a workspace leaf, so it's absent from
		// ALL_VIEW_TYPES) subscribe here, so an undo replay or a license flip — neither of
		// which need touch a note, so neither fires a metadataCache event — still repaints
		// them. Without this an open Bases board would keep showing pre-undo/pre-license
		// state and read as data loss. A throwing subscriber can't abort the rest.
		for (const cb of [...this.refreshCallbacks]) {
			try {
				cb();
			} catch (error) {
				console.error("Bases Power Pack: a refresh subscriber threw", error);
			}
		}
	}

	/**
	 * Subscribe a non-leaf host (the native Bases view) to plugin-wide refreshes fired by
	 * {@link refreshViews} — undo replay, license/settings changes. Returns an unsubscribe
	 * the host MUST call on unload, or a closed board's callback leaks and repaints a dead
	 * DOM. Leaf views don't need this (refreshViews walks their leaves directly).
	 */
	registerRefresh(cb: () => void): () => void {
		this.refreshCallbacks.add(cb);
		return () => this.refreshCallbacks.delete(cb);
	}

	/**
	 * Re-verify the license key (offline) and cache the result. Returns whether
	 * the Pro status or email actually changed, so callers can avoid needless
	 * UI rebuilds.
	 *
	 * `persistUnchanged` is for the settings tab, where the key TEXT was just
	 * edited: it must be saved even when the premium status didn't flip, or an
	 * invalid/typo'd key silently vanishes on the next restart. Startup calls
	 * leave it false so an unchanged verification never writes data.json.
	 */
	async refreshLicense(persistUnchanged = false): Promise<boolean> {
		const before = this.settings.isPro;
		const beforeEmail = this.settings.licenseEmail;
		if (!this.settings.licenseKey) {
			this.settings.isPro = false;
			this.settings.licenseEmail = "";
			this.licenseError = "";
		} else {
			const result = LicenseManager.verify(this.settings.licenseKey);
			this.settings.isPro = result.valid;
			this.settings.licenseEmail = result.email ?? "";
			this.licenseError = result.valid ? "" : result.error ?? "";
		}
		const changed = before !== this.settings.isPro || beforeEmail !== this.settings.licenseEmail;
		if (changed || persistUnchanged) await this.saveSettings();
		if (changed) this.refreshViews();
		return changed;
	}

	async loadSettings(): Promise<void> {
		const data = await this.readStoredSettings();
		const loaded =
			data !== null && typeof data === "object" ? (data as Partial<BasesPowerPackSettings>) : {};
		this.settings = Object.assign({}, DEFAULT_SETTINGS, loaded);
		// Type guard for EVERY field: a hand-edited or partly corrupted data.json with,
		// say, a number where a property name belongs would otherwise throw on .trim()
		// inside a view. The field-specific sanitizers below then refine the values.
		const defaults = DEFAULT_SETTINGS as unknown as Record<string, unknown>;
		const target = this.settings as unknown as Record<string, unknown>;
		for (const [key, fallback] of Object.entries(defaults)) {
			let value = target[key];
			// An older or hand-edited file may hold a number as text ("20"): keep it.
			if (typeof fallback === "number" && typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) {
				value = Number(value);
				target[key] = value;
			}
			const ok = Array.isArray(fallback)
				? Array.isArray(value)
				: fallback !== null && typeof fallback === "object"
					? value !== null && typeof value === "object" && !Array.isArray(value)
					: typeof fallback === "number"
						? typeof value === "number" && Number.isFinite(value)
						: typeof value === typeof fallback;
			// Defaults are cloned so a later in-place edit can't mutate DEFAULT_SETTINGS.
			if (!ok || value === fallback) target[key] = structuredClone(fallback);
		}
		// The purchase URL is not a user setting, but it was persisted into data.json
		// by every save, so an early install would keep serving a retired link
		// (a placeholder store URL, then a README anchor) forever. Always use the
		// shipped one.
		this.settings.purchaseUrl = DEFAULT_SETTINGS.purchaseUrl;

		this.settings.savedFilters = sanitizeSavedFilters(this.settings.savedFilters);
		this.settings.kanbanColumnSets = sanitizeColumnSets(this.settings.kanbanColumnSets);
		if (this.settings.kanbanCardClickAction !== "floating") this.settings.kanbanCardClickAction = "tab";
		this.settings.rollups = sanitizeRollups(this.settings.rollups);
		this.settings.automations = sanitizeAutomations(this.settings.automations);
		this.settings.colorRules = normalizeColorRules(this.settings.colorRules);
		this.settings.kanbanColorOverrides = sanitizeColorOverrides(this.settings.kanbanColorOverrides);
		this.settings.kanbanWipLimits = sanitizeWipLimits(this.settings.kanbanWipLimits);
		if (typeof this.settings.kanbanBlockOverWip !== "boolean") this.settings.kanbanBlockOverWip = DEFAULT_SETTINGS.kanbanBlockOverWip;
		this.settings.kanbanCardFields = sanitizeStringArray(this.settings.kanbanCardFields, DEFAULT_SETTINGS.kanbanCardFields);
		this.settings.kanbanExtraColumns = sanitizeStringMap(this.settings.kanbanExtraColumns);
		this.settings.kanbanColumnOrder = sanitizeStringMap(this.settings.kanbanColumnOrder);
		this.settings.kanbanSortBy = sanitizeSortMap(this.settings.kanbanSortBy);
		this.settings.kanbanHideDone = sanitizeBoolMap(this.settings.kanbanHideDone);
		this.settings.kanbanCollapsedColumns = sanitizeBoolMap(this.settings.kanbanCollapsedColumns);
		if (typeof this.settings.kanbanColorColumns !== "boolean") this.settings.kanbanColorColumns = DEFAULT_SETTINGS.kanbanColorColumns;
		this.settings.kanbanRankProp = coerceProp(this.settings.kanbanRankProp, DEFAULT_SETTINGS.kanbanRankProp);
		this.settings.feedDateProp = coerceProp(this.settings.feedDateProp, DEFAULT_SETTINGS.feedDateProp);
		if (!FEED_GRANULARITIES.includes(this.settings.feedGranularity)) this.settings.feedGranularity = DEFAULT_SETTINGS.feedGranularity;
		// Required non-empty property names that drive a view — a corrupted/hand-edited
		// data.json with a non-string here would throw on .trim() during a Kanban move
		// or break a group-by <select>. Fall back to the default like their neighbors.
		this.settings.kanbanGroupBy = coerceProp(this.settings.kanbanGroupBy, DEFAULT_SETTINGS.kanbanGroupBy);
		this.settings.kanbanDoneValue = coerceProp(this.settings.kanbanDoneValue, DEFAULT_SETTINGS.kanbanDoneValue);
		this.settings.calendarDateProp = coerceProp(this.settings.calendarDateProp, DEFAULT_SETTINGS.calendarDateProp);
		this.settings.ganttStartProp = coerceProp(this.settings.ganttStartProp, DEFAULT_SETTINGS.ganttStartProp);
		this.settings.ganttEndProp = coerceProp(this.settings.ganttEndProp, DEFAULT_SETTINGS.ganttEndProp);
		if (typeof this.settings.kanbanQuickAddFolder !== "string") this.settings.kanbanQuickAddFolder = "";
		if (typeof this.settings.activeBasePath !== "string") this.settings.activeBasePath = "";
		if (typeof this.settings.activeFilterId !== "string") this.settings.activeFilterId = "";
		if (typeof this.settings.cardFormula !== "string") this.settings.cardFormula = "";
		if (!CALENDAR_VIEW_MODES.includes(this.settings.calendarViewMode)) this.settings.calendarViewMode = "month";
		if (typeof this.settings.calendarColorProp !== "string") this.settings.calendarColorProp = "";
		if (typeof this.settings.calendarQuickAddFolder !== "string") this.settings.calendarQuickAddFolder = "";
		if (typeof this.settings.ganttProgressProp !== "string") this.settings.ganttProgressProp = DEFAULT_SETTINGS.ganttProgressProp;
		if (typeof this.settings.ganttMilestoneProp !== "string") this.settings.ganttMilestoneProp = DEFAULT_SETTINGS.ganttMilestoneProp;
		if (typeof this.settings.hierarchyParentProp !== "string" || !this.settings.hierarchyParentProp.trim())
			this.settings.hierarchyParentProp = DEFAULT_SETTINGS.hierarchyParentProp;
		if (typeof this.settings.hierarchyOrderProp !== "string") this.settings.hierarchyOrderProp = DEFAULT_SETTINGS.hierarchyOrderProp;
		if (typeof this.settings.hierarchyQuickAddFolder !== "string") this.settings.hierarchyQuickAddFolder = "";
		this.settings.pivotRowProp = coerceProp(this.settings.pivotRowProp, DEFAULT_SETTINGS.pivotRowProp);
		this.settings.pivotColProp = coerceProp(this.settings.pivotColProp, DEFAULT_SETTINGS.pivotColProp);
		if (!AGGREGATIONS.includes(this.settings.pivotAggregation)) this.settings.pivotAggregation = DEFAULT_SETTINGS.pivotAggregation;
		if (typeof this.settings.pivotValueExpr !== "string") this.settings.pivotValueExpr = "";
		if (!PIVOT_SORTS.includes(this.settings.pivotSort)) this.settings.pivotSort = DEFAULT_SETTINGS.pivotSort;
		if (typeof this.settings.pivotHeat !== "boolean") this.settings.pivotHeat = DEFAULT_SETTINGS.pivotHeat;
		this.settings.dashboardGroupBy = coerceProp(this.settings.dashboardGroupBy, DEFAULT_SETTINGS.dashboardGroupBy);
		if (!AGGREGATIONS.includes(this.settings.dashboardAggregation)) this.settings.dashboardAggregation = DEFAULT_SETTINGS.dashboardAggregation;
		if (typeof this.settings.dashboardValueExpr !== "string") this.settings.dashboardValueExpr = "";
		if (!DASHBOARD_CHART_TYPES.includes(this.settings.dashboardChartType)) this.settings.dashboardChartType = DEFAULT_SETTINGS.dashboardChartType;
		if (!DISTRIBUTION_SORTS.includes(this.settings.dashboardSort)) this.settings.dashboardSort = DEFAULT_SETTINGS.dashboardSort;
		// Top-N: a non-negative integer, or 0 for "all". A corrupt/non-numeric value
		// falls back to the default rather than uncapping (or NaN-capping) the chart.
		if (!Number.isInteger(this.settings.dashboardTopN) || this.settings.dashboardTopN < 0)
			this.settings.dashboardTopN = DEFAULT_SETTINGS.dashboardTopN;
		this.settings.galleryImageProp = coerceProp(this.settings.galleryImageProp, DEFAULT_SETTINGS.galleryImageProp);
		this.settings.dismissedHints = sanitizeStringArray(this.settings.dismissedHints, []);
	}

	/**
	 * True when data.json exists but could neither be read nor copied aside.
	 * Every save is then skipped for the session: the first one would replace
	 * the user's only copy of their filters, boards and license with defaults.
	 */
	private holdWrites = false;
	/** One write at a time, newest state last; see {@link SerialWriter}. */
	private settingsWriter: SerialWriter | null = null;
	/** Throttles the save-failure notice: a failing disk fails every keystroke. */
	private lastSaveFailureNotice = 0;

	/** The plugin folder, or null outside a real install (then the stock API is used). */
	private settingsDir(): string | null {
		const dir = this.manifest?.dir;
		return dir && this.app.vault.adapter ? normalizePath(dir) : null;
	}

	/**
	 * data.json through the adapter, NOT `loadData`, which resolves `undefined`
	 * for a corrupt file and so cannot tell "unreadable" from "fresh install".
	 * See src/settingsStore.ts.
	 */
	private async readStoredSettings(): Promise<unknown> {
		const dir = this.settingsDir();
		if (!dir) return this.loadData();
		const outcome = await loadSettingsFile(this.app.vault.adapter, dir, Date.now());
		if (outcome.kind === "ok") return outcome.data;
		console.error("Bases Power Pack: could not read settings", outcome.error);
		if (outcome.kind === "recovered") {
			new Notice(
				`Bases Power Pack: your settings could not be read, so defaults are in use. The unreadable file was kept as ${outcome.backupPath}.`,
				15000,
			);
		} else {
			this.holdWrites = true;
			new Notice(
				"Bases Power Pack: your settings could not be read. To protect them, nothing will be saved until you reload Obsidian.",
				15000,
			);
		}
		return null;
	}

	async saveSettings(opts?: { invalidateResolved?: boolean }): Promise<void> {
		// Any settings change can alter the resolved rows (active base, saved-filter
		// expression, license), and those inputs aren't all in the resolve-cache key,
		// so drop the cache here by default. Cheap — it keeps the note snapshot and
		// just forces one re-resolve on the next render. Purely presentational,
		// applied-after-resolution controls (Kanban sort / hide-done) opt out so a
		// toggle doesn't re-parse the .base and rebuild every Row on a big vault.
		if (opts?.invalidateResolved !== false) this.invalidateResolved();
		if (this.holdWrites) return;
		const dir = this.settingsDir();
		if (!dir) {
			await this.saveData(this.settings);
			return;
		}
		// Through the adapter, NOT `saveData`, which swallows write errors. Still
		// never rejects to the ~70 callers (mostly UI handlers): the failure is
		// reported here instead of vanishing.
		const adapter = this.app.vault.adapter;
		this.settingsWriter ??= new SerialWriter((data) => adapter.write(`${dir}/data.json`, data));
		try {
			await this.settingsWriter.write(() => JSON.stringify(this.settings, null, 2));
		} catch (err) {
			console.error("Bases Power Pack: could not save settings", err);
			const now = Date.now();
			if (now - this.lastSaveFailureNotice > 10000) {
				this.lastSaveFailureNotice = now;
				new Notice("Bases Power Pack: your settings could not be saved. See the console for the cause.");
			}
		}
	}
}

function sanitizeColumnSets(value: unknown): ColumnSet[] {
	if (!Array.isArray(value)) return [];
	const out: ColumnSet[] = [];
	for (const raw of value) {
		if (!raw || typeof raw !== "object") continue;
		const s = raw as { id?: unknown; name?: unknown; groupBy?: unknown; columns?: unknown };
		if (typeof s.id !== "string" || typeof s.name !== "string") continue;
		const columns: ColumnSetColumn[] = [];
		if (Array.isArray(s.columns)) {
			for (const rc of s.columns) {
				if (!rc || typeof rc !== "object") continue;
				const c = rc as { name?: unknown; hue?: unknown; done?: unknown };
				if (typeof c.name !== "string") continue;
				columns.push({ name: c.name, hue: typeof c.hue === "string" ? c.hue : "", done: c.done === true });
			}
		}
		out.push({
			id: s.id,
			name: s.name,
			groupBy: typeof s.groupBy === "string" ? s.groupBy : "status",
			columns,
		});
	}
	return out;
}

function sanitizeSavedFilters(value: unknown): SavedFilter[] {
	if (!Array.isArray(value)) return [];
	return value.filter(
		(f): f is SavedFilter =>
			!!f &&
			typeof f === "object" &&
			typeof (f as SavedFilter).id === "string" &&
			typeof (f as SavedFilter).name === "string" &&
			typeof (f as SavedFilter).expression === "string"
	);
}

function sanitizeRollups(value: unknown): Rollup[] {
	if (!Array.isArray(value)) return [];
	return value.filter(
		(r): r is Rollup =>
			!!r &&
			typeof r === "object" &&
			typeof (r as Rollup).id === "string" &&
			typeof (r as Rollup).label === "string" &&
			typeof (r as Rollup).expression === "string" &&
			AGGREGATIONS.includes((r as Rollup).aggregation)
	);
}

function sanitizeAutomations(value: unknown): AutomationRule[] {
	if (!Array.isArray(value)) return [];
	const out: AutomationRule[] = [];
	for (const raw of value) {
		if (!raw || typeof raw !== "object") continue;
		const r = raw as Record<string, unknown>;
		if (typeof r.id !== "string" || typeof r.triggerProp !== "string" || typeof r.enterValue !== "string") continue;
		const actions: AutomationAction[] = [];
		if (Array.isArray(r.actions)) {
			for (const rawAction of r.actions) {
				if (!rawAction || typeof rawAction !== "object") continue;
				const a = rawAction as Record<string, unknown>;
				if (typeof a.prop !== "string" || !AUTOMATION_ACTION_TYPES.includes(a.type as AutomationActionType)) continue;
				actions.push({ prop: a.prop, type: a.type as AutomationActionType, value: typeof a.value === "string" ? a.value : "" });
			}
		}
		out.push({
			id: r.id,
			name: typeof r.name === "string" ? r.name : "Rule",
			enabled: r.enabled !== false,
			triggerProp: r.triggerProp,
			enterValue: r.enterValue,
			actions,
		});
	}
	return out;
}

/** A required non-empty property-name setting: keep a trimmed string, else the default. */
function coerceProp(value: unknown, fallback: string): string {
	return typeof value === "string" && value.trim() ? value : fallback;
}

function sanitizeWipLimits(value: unknown): Record<string, number> {
	if (!value || typeof value !== "object" || Array.isArray(value)) return {};
	const out: Record<string, number> = {};
	for (const [key, raw] of Object.entries(value as Record<string, unknown>)) {
		const limit = sanitizeWipLimit(raw);
		if (limit !== null) out[key] = limit;
	}
	return out;
}

function sanitizeColorOverrides(value: unknown): Record<string, string> {
	if (!value || typeof value !== "object" || Array.isArray(value)) return {};
	const out: Record<string, string> = {};
	for (const [key, hue] of Object.entries(value as Record<string, unknown>)) {
		if (typeof hue === "string" && /^\d{1,3}$/.test(hue) && Number(hue) <= 359) out[key] = hue;
	}
	return out;
}

function sanitizeStringArray(value: unknown, fallback: string[] = []): string[] {
	if (!Array.isArray(value)) return [...fallback];
	const parts = value.filter((item): item is string => typeof item === "string").map((item) => item.trim()).filter(Boolean);
	const deduped = [...new Set(parts)];
	return deduped.length > 0 ? deduped : [...fallback];
}

/** Persisted per-group-by sort choices: keep only known sort values. */
function sanitizeSortMap(value: unknown): Record<string, string> {
	if (!value || typeof value !== "object" || Array.isArray(value)) return {};
	const out: Record<string, string> = {};
	for (const [key, sort] of Object.entries(value as Record<string, unknown>)) {
		if (typeof sort === "string" && (KANBAN_SORTS as string[]).includes(sort)) out[key] = sort;
	}
	return out;
}

function sanitizeBoolMap(value: unknown): Record<string, boolean> {
	if (!value || typeof value !== "object" || Array.isArray(value)) return {};
	const out: Record<string, boolean> = {};
	for (const [key, flag] of Object.entries(value as Record<string, unknown>)) {
		if (typeof flag === "boolean") out[key] = flag;
	}
	return out;
}

function sanitizeStringMap(value: unknown): Record<string, string[]> {
	if (!value || typeof value !== "object" || Array.isArray(value)) return {};
	const out: Record<string, string[]> = {};
	for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
		const list = sanitizeStringArray(entry, []);
		if (list.length > 0) out[key] = list;
	}
	return out;
}

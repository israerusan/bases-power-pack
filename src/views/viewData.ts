import { filterNodeError } from "../query/filter";
import { App, Notice, TFile, normalizePath, getAllTags, parseYaml } from "obsidian";
import type BasesPowerPackPlugin from "../main";
import { writableFieldKey, type RawNote, type Row } from "../model/row";
import { notePathOf, taskRefOf } from "../model/rowId";
import { resolveRows } from "../bases/resolveRows";
import {
	emptyBaseDefinition,
	normalizeBaseDefinition,
	type BaseDefinition,
} from "../bases/baseDefinition";
import type { FilterNode } from "../query/filter";
import { flattenElementWrites, inheritedListRefusal, taskItemOf } from "../query/flatten";
import { linkProps } from "../query/linkIndex";
import { parseInlineFields } from "../query/inlineFields";
import { spliceTaskLine, TASK_LINE_SWAP, type TaskRef } from "../query/tasks";
import { planFrontmatterWrites, type InverseWrite, type UndoBatch, type UndoExpect } from "../query/undo";
import type { MutationToken } from "../query/mutationQueue";
import { taskWriteKey } from "../model/taskRow";
import { collectExpressionErrors } from "../bases/baseDefinition";
import { expressionError } from "../engine/expression";

/** Snapshot ONE markdown file as a RawNote — the unit the incremental snapshot
 * patches when a single note changes. */
export function buildRawNote(app: App, file: TFile): RawNote {
	const cache = app.metadataCache.getFileCache(file);
	const fm: Record<string, unknown> = { ...(cache?.frontmatter ?? {}) };
	// Obsidian injects a `position` marker into frontmatter caches — drop it.
	delete fm.position;
	const tags = (cache ? getAllTags(cache) ?? [] : []).map((t) => t.replace(/^#/, ""));
	return {
		path: file.path,
		name: file.basename,
		folder: file.parent?.path ?? "",
		ext: file.extension,
		tags,
		ctime: file.stat.ctime,
		mtime: file.stat.mtime,
		size: file.stat.size,
		frontmatter: fm,
	};
}

/** Snapshot every markdown note as a RawNote for the query engine. */
export function buildRawNotes(app: App): RawNote[] {
	return app.vault.getMarkdownFiles().map((file) => buildRawNote(app, file));
}

/** All `.base` files in the vault (for the settings picker). */
export function listBaseFiles(app: App): TFile[] {
	return app.vault
		.getFiles()
		.filter((f) => f.extension === "base")
		.sort((a, b) => a.path.localeCompare(b.path));
}

/** Read and parse a `.base` file into a BaseDefinition, or null on any failure. */
export async function loadBaseDefinition(app: App, path: string): Promise<BaseDefinition | null> {
	const result = await readBaseDefinition(app, path);
	return "def" in result ? result.def : null;
}

/**
 * Read and parse a `.base` file, saying why when it can't be used. A missing file,
 * a read error, broken YAML or a non-mapping document is an error, never an empty
 * definition: an empty one has no filters, so the views would show every note.
 */
export async function readBaseDefinition(app: App, path: string): Promise<{ def: BaseDefinition } | { error: string }> {
	const file = app.vault.getAbstractFileByPath(path);
	if (!(file instanceof TFile)) return { error: "the file no longer exists" };
	let raw: string;
	try {
		raw = await app.vault.read(file);
	} catch (error) {
		return { error: `it couldn't be read (${error instanceof Error ? error.message : String(error)})` };
	}
	let parsed: unknown;
	try {
		parsed = parseYaml(raw);
	} catch (error) {
		// First line only: the YAML parser appends the source line and a caret marker.
		const detail = (error instanceof Error ? error.message : String(error)).split("\n")[0].trim();
		return { error: `its YAML is invalid (${detail})` };
	}
	// An empty file is a valid, empty base. Anything else must be a mapping.
	if (parsed !== null && parsed !== undefined && (typeof parsed !== "object" || Array.isArray(parsed))) {
		return { error: "it isn't a base (expected a YAML mapping)" };
	}
	const def = normalizeBaseDefinition(parsed);
	const filterError = filterNodeError(def.filters);
	if (filterError !== null) return { error: filterError };
	return { def };
}

export interface WriteOptions {
	/** Label shown if this edit is undone. Ignored when `batch` is given (the
	 * batch carries the label for the whole grouped operation). */
	label?: string;
	/** When false, the edit is applied but NOT pushed to the undo stack — used by
	 * the undo command itself so reversing an edit doesn't record another. */
	record?: boolean;
	/** Join this reentrant batch so a multi-note operation undoes as one entry. */
	batch?: UndoBatch;
	/** For a task row: the checkbox line exactly as the view rendered it
	 * (TaskItem.raw). It is what tells the task from an identical twin that has
	 * taken its place; see `spliceTaskLine`. Set by {@link writeRowFields}. */
	expectRaw?: string;
	/** For a task row: how many live tasks shared its text when the view
	 * rendered it (TaskItem.twinCount; `true` = "had a twin", count unknown).
	 * A twinned task is only written while its line is exactly `expectRaw` and
	 * the twin count is unchanged, even if a twin has gone since. Set by
	 * {@link writeRowFields}. */
	renderedTwins?: number | boolean;
	/** For a task row: the fields on its line as the view rendered them. A field
	 * the line itself carries is writable even when a formula shares its name
	 * (the task scope reads the line first). Set by {@link writeRowFields}. */
	taskFields?: Record<string, unknown>;
	/** The held mutation this write runs inside (see `plugin.mutate`). Without
	 * it (and without a `batch`, which carries one) the write queues behind any
	 * mutation in flight. */
	mutation?: MutationToken;
	/** Check the note's body for an inline field of the written key (default
	 * true). A row from a host that never reads inline fields (the native Bases
	 * view) turns it off: there the frontmatter value is the only one shown. */
	inlineCheck?: boolean;
	/** The formulas of the view whose rows are being written. A write to a
	 * formula's name is refused; it would shadow the formula. There is no global
	 * default: each view passes its own (two open bases have different ones). */
	formulas?: Record<string, string>;
	/** Collect a refused write's note name + reason instead of showing a Notice
	 * per note — batch callers report one summary. */
	onRefuse?: (name: string, reason: string) => void;
}

/**
 * Map each forward write's field name to the frontmatter key it really
 * targets (see `writableFieldKey`); undo writes already carry the real key.
 * Returns the offending name when a write targets a computed field.
 */
function mapWritableKeys(
	writes: PropertyWrite[],
	formulas: Record<string, string>,
	fm: Record<string, unknown>
): PropertyWrite[] | string {
	const out: PropertyWrite[] = [];
	for (const w of writes) {
		if (w.expect || w.key === TASK_LINE_SWAP) {
			out.push(w);
			continue;
		}
		const key = writableFieldKey(w.key, formulas, fm);
		if (key === null) return w.key;
		out.push(key === w.key ? w : { ...w, key });
	}
	return out;
}

/**
 * {@link mapWritableKeys} for a task row: the task line's own fields are
 * writable whatever else shares their name, and `note.X` is refused (see
 * `taskWriteKey`). Returns the refusal reason instead of a mapping.
 */
function mapTaskWriteKeys(
	writes: PropertyWrite[],
	formulas: Record<string, string>,
	taskFields: Record<string, unknown>
): PropertyWrite[] | string {
	const out: PropertyWrite[] = [];
	for (const w of writes) {
		if (w.expect || w.key === TASK_LINE_SWAP) {
			out.push(w);
			continue;
		}
		const res = taskWriteKey(w.key, formulas, taskFields);
		if ("refused" in res) return res.refused;
		out.push(res.key === w.key ? w : { ...w, key: res.key });
	}
	return out;
}

function computedReason(name: string): string {
	return `"${name}" is a formula or computed field, so there is no property to write`;
}

/** Report a refused write: through the batch collector when there is one. */
function refuse(opts: WriteOptions | undefined, name: string, reason: string, message: string): void {
	if (opts?.onRefuse) opts.onRefuse(name, reason);
	else new Notice(message);
}

/** A batch's refusals, collected and reported as ONE notice. */
export class RefusalLog {
	private readonly items: Array<{ name: string; reason: string }> = [];
	readonly collect = (name: string, reason: string): void => {
		this.items.push({ name, reason });
	};
	get count(): number {
		return this.items.length;
	}
	/** Show the summary notice (nothing when there were no refusals). `noun` is
	 * plural ("cards"); the count is prefixed. */
	report(noun: string): void {
		if (this.items.length === 0) return;
		const first = this.items[0];
		const more = this.items.length > 1 ? ` (and ${this.items.length - 1} more)` : "";
		new Notice(
			`Bases Power Pack: ${this.items.length} ${noun} couldn't be changed. "${first.name}": ${first.reason}${more}.`,
			8000
		);
	}
}

/**
 * Set (or remove) a single frontmatter key on the note at `path`. Shared by the
 * calendar drag-to-reschedule, Gantt drag/resize, and the free inline card
 * editor — every mutating view writes through this one path so behavior (and
 * the metadataCache-driven re-render) stays identical.
 */
export async function writeRowProperty(
	plugin: BasesPowerPackPlugin,
	path: string,
	key: string,
	value: unknown,
	remove = false,
	opts?: WriteOptions
): Promise<boolean> {
	return writeRowProperties(plugin, path, [{ key, value, remove }], opts);
}

export interface PropertyWrite {
	key: string;
	value?: unknown;
	remove?: boolean;
	/** Set by {@link flattenElementWrites}: this write edits ONE element of the
	 * list at `key` (the element a FLATTEN row carries), not the whole list. It
	 * is resolved against the live value inside the write itself. */
	listElement?: { value: unknown; fromList?: boolean };
	/** Set on an undo write: compare-and-swap guard (see `query/undo.ts`). */
	expect?: UndoExpect;
}

/**
 * Apply several frontmatter edits to one note in a single processFrontMatter
 * pass. A failure surfaces as a Notice rather than an unhandled rejection; a
 * success invalidates the shared vault snapshot so the caller's immediate
 * re-render reads the just-written state instead of the stale cache, and records
 * the inverse writes so the change can be undone.
 */
export async function writeRowProperties(
	plugin: BasesPowerPackPlugin,
	path: string,
	writes: PropertyWrite[],
	opts?: WriteOptions
): Promise<boolean> {
	if (writes.length === 0) return false;
	// Every write is a queued mutation (see plugin.mutate). One that belongs to a
	// held mutation (a batch, or an undo) carries its token and runs inside it.
	const token = opts?.mutation ?? opts?.batch?.mutation;
	return plugin.mutate(opts?.label ?? "Edit", (held) => writeRowPropertiesHeld(plugin, path, writes, { ...opts, mutation: held }), token);
}

async function writeRowPropertiesHeld(
	plugin: BasesPowerPackPlugin,
	path: string,
	writes: PropertyWrite[],
	opts: WriteOptions
): Promise<boolean> {
	const app = plugin.app;
	// A task row addresses one checkbox LINE, not the note's frontmatter. Routing
	// here — on the row id — is what gives every view (kanban drag, calendar
	// reschedule, Gantt resize, bulk edit, undo) task writeback for free.
	const formulas = opts.formulas ?? {};
	const taskRef = taskRefOf(path);
	if (taskRef) {
		const mapped = mapTaskWriteKeys(writes, formulas, opts.taskFields ?? {});
		if (typeof mapped === "string") {
			refuse(opts, taskRef.path, mapped, `Bases Power Pack: didn't change the task in "${taskRef.path}": ${mapped}.`);
			return false;
		}
		return writeTaskLine(plugin, path, taskRef, mapped, opts);
	}
	const file = app.vault.getAbstractFileByPath(notePathOf(path));
	if (!(file instanceof TFile)) {
		const name = notePathOf(path);
		refuse(opts, name, "it was renamed or deleted", `Bases Power Pack: couldn't find "${name}" any more (renamed or deleted). Nothing was changed.`);
		return false;
	}
	let inverse: InverseWrite[] = [];
	let refused = null as string | null;
	let changed = false;
	try {
		// A value that lives only in the body (`key:: value`) must not get a
		// frontmatter twin, which would shadow it. Read the live body for it;
		// undo writes (with `expect`) restore keys the plugin itself wrote.
		const inline =
			opts?.inlineCheck !== false && writes.some((w) => !w.expect) ? await liveInlineFields(plugin, file) : undefined;
		if (inline === "unreadable") {
			// Without the body there is no telling whether this write would hide
			// an inline field, so it isn't made (the old fallback skipped the check).
			const reason = "its text couldn't be read, so it can't be checked for an inline field of that name";
			refuse(opts, file.basename, reason, `Bases Power Pack: didn't change "${file.basename}": ${reason}. Try again.`);
			return false;
		}
		await app.fileManager.processFrontMatter(file, (frontmatter) => {
			const target = frontmatter as Record<string, unknown>;
			// The plan is pure and unit-tested (query/undo.ts): case-variant keys,
			// FLATTEN elements resolved against the value as it is NOW, the undo
			// compare-and-swap, and no inverse for a write that changed nothing.
			// `note.status` (Obsidian's .base spelling) is the property `status`; a
			// formula or computed `file.*` name has no property to write.
			const mapped = mapWritableKeys(writes, formulas, target);
			if (typeof mapped === "string") {
				refused = computedReason(mapped);
				return;
			}
			const plan = planFrontmatterWrites(target, mapped, inline?.shadow, inline?.read);
			if (plan.status === "refused") {
				refused = plan.reason;
				return;
			}
			if (plan.status === "unchanged") return;
			inverse = plan.inverse;
			changed = true;
			for (const write of plan.apply) {
				if (write.remove) delete target[write.key];
				else target[write.key] = write.value;
			}
		});
		if (refused !== null) {
			refuse(opts, file.basename, refused, `Bases Power Pack: didn't change "${file.basename}": ${refused}.`);
			return false;
		}
		if (!changed) return true;
		if (opts?.record !== false) plugin.undo.record(opts?.label ?? "Edit", path, inverse, opts?.batch);
		// Patch just this note (processFrontMatter has already updated its cache)
		// so the caller's immediate re-render reads the fresh state without the
		// old full-vault snapshot rebuild on every single write.
		plugin.patchNote(file);
		return true;
	} catch (error) {
		new Notice(`Bases Power Pack: couldn't update "${file.basename}" (${String(error)}).`);
		return false;
	}
}

/**
 * The note's inline (`key:: value`) fields as the body holds them now:
 * `shadow` from its non-task lines (a task's `[status:: …]` belongs to the
 * task, and a note-level frontmatter `status` hides nothing anyone sees there)
 * and `read`, every field the note row reads, task lines included. Undefined
 * when inline fields are off (then the body values aren't part of any view,
 * and a frontmatter write shadows nothing anyone sees); "unreadable" when the
 * body couldn't be read, which is NOT the same as "has none".
 */
async function liveInlineFields(
	plugin: BasesPowerPackPlugin,
	file: TFile
): Promise<{ shadow: Record<string, unknown>; read: Record<string, unknown> } | "unreadable" | undefined> {
	const s = plugin.settings;
	if (!s.isPro || !s.inlineFields) return undefined;
	const indexed = plugin.bodyIndex.get(file.path);
	if (indexed) return { shadow: indexed.noteInline, read: indexed.inline };
	let text: string;
	try {
		text = await plugin.app.vault.cachedRead(file);
	} catch {
		return "unreadable";
	}
	return { shadow: parseInlineFields(text, { skipTaskLines: true }), read: parseInlineFields(text) };
}

/**
 * Apply writes to the single checkbox LINE a task row points at.
 *
 * The file is rewritten through `vault.process` with the line split on a
 * separator-preserving regex, so every other byte of the note — including a
 * mixed CRLF/LF file — comes back untouched. The task is re-located by its text
 * hash first, so an edit higher up the note can't make the write land on a
 * different task; when it can't be found at all the write is REFUSED rather
 * than guessed, because a wrong guess silently corrupts someone's note.
 */
async function writeTaskLine(
	plugin: BasesPowerPackPlugin,
	rowId: string,
	ref: TaskRef,
	writes: PropertyWrite[],
	opts?: WriteOptions
): Promise<boolean> {
	const app = plugin.app;
	const file = app.vault.getAbstractFileByPath(ref.path);
	if (!(file instanceof TFile)) {
		refuse(opts, ref.path, "it was renamed or deleted", `Bases Power Pack: couldn't find "${ref.path}" any more (renamed or deleted). Nothing was changed.`);
		return false;
	}
	let inverse: PropertyWrite[] = [];
	let applied = false;
	let unchanged = false;
	let missing = false;
	// Assigned inside the process() callback, which TS can't see through.
	let refused = null as string | null;
	let written: string | undefined;
	// A batch that already wrote this task (two FLATTEN copies of it) compares
	// against the line it left, not the one the view rendered.
	// Keyed by the task, not the row: FLATTEN copies have their own row ids.
	const lineKey = `${ref.path}::L${ref.line}::${ref.hash}`;
	const expectRaw = opts?.batch?.taskLines.get(lineKey) ?? opts?.expectRaw;
	try {
		await app.vault.process(file, (data) => {
			// The splice itself is pure and unit-tested (see query/tasks.ts); this
			// path only handles the Obsidian side and the user-facing outcome.
			// Undo inverses are whole-line CAS already and need no expectRaw.
			const result = spliceTaskLine(data, ref, writes, expectRaw, opts?.renderedTwins);
			if (result.status === "notfound") missing = true;
			if (result.status === "refused") refused = result.reason ?? "it couldn't be written safely";
			// "unchanged" (the same value written twice) deliberately records no
			// undo entry — reversing it would restore an identical line — but it
			// is a success, exactly like an unchanged frontmatter write.
			if (result.status === "unchanged") unchanged = true;
			if (result.status !== "written") return data;
			inverse = result.inverse;
			written = result.line;
			applied = true;
			return result.text;
		});
	} catch (error) {
		new Notice(`Bases Power Pack: couldn't update the task in "${file.basename}" (${String(error)}).`);
		return false;
	}
	if (missing) {
		// Refusing is deliberate (see relocateTask), but it must not look like the
		// drag just didn't register.
		refuse(
			opts,
			file.basename,
			"the task was moved, edited, or has an identical twin",
			`Bases Power Pack: couldn't find that task in "${file.basename}" any more — it was moved, edited, or has an identical twin. Nothing was changed.`
		);
		return false;
	}
	if (refused !== null) {
		refuse(opts, file.basename, refused, `Bases Power Pack: didn't change the task in "${file.basename}": ${refused}.`);
		return false;
	}
	if (unchanged) return true;
	if (!applied) return false;
	if (written !== undefined) opts?.batch?.taskLines.set(lineKey, written);
	if (opts?.record !== false) plugin.undo.record(opts?.label ?? "Edit", rowId, inverse, opts?.batch);
	plugin.patchNote(file);
	return true;
}

/**
 * Write a row's fields from a view that holds the Row: FLATTEN-aware, then
 * through {@link writeRowProperties}. Use this over the id-based writer
 * whenever the row is at hand.
 */
export async function writeRowFields(
	plugin: BasesPowerPackPlugin,
	row: Row,
	writes: PropertyWrite[],
	opts?: WriteOptions
): Promise<boolean> {
	const marked = flattenElementWrites(row, writes);
	if (!marked) {
		noticeFlattenRefused(row.flatten?.binding ?? "", 1);
		return false;
	}
	return writeMarkedRowFields(plugin, row, marked, opts);
}

/**
 * {@link writeRowFields} for writes a caller has already passed through
 * `flattenElementWrites` (to count refusals itself). Adds what only the Row
 * knows: the rendered task line, and the inherited-list refusal.
 */
export async function writeMarkedRowFields(
	plugin: BasesPowerPackPlugin,
	row: Row,
	marked: PropertyWrite[],
	opts?: WriteOptions
): Promise<boolean> {
	if (marked.length === 0) return false;
	const inherited = inheritedListRefusal(row, marked);
	if (inherited) {
		refuse(opts, row.name, inherited, `Bases Power Pack: didn't change "${row.name}": ${inherited}.`);
		return false;
	}
	const task = taskItemOf(row);
	return writeRowProperties(plugin, row.id, marked, {
		...opts,
		expectRaw: task?.raw,
		renderedTwins: task?.twinCount ?? task?.twinned,
		taskFields: task?.fields,
		// A row resolved without inline fields was rendered from frontmatter alone.
		inlineCheck: row.note.inline !== undefined,
	});
}

/** Explain edits refused by {@link flattenElementWrites}. */
export function noticeFlattenRefused(binding: string, count: number): void {
	const what = count === 1 ? "This card holds" : `${count} cards hold`;
	new Notice(
		`${what} one value of the FLATTEN list "${binding}", which is an alias or a computed expression, so there is no property to edit. Nothing was written for ${count === 1 ? "it" : "them"}.`
	);
}

/** Ensure every folder in `path`'s parent chain exists. */
export async function ensureParentFolders(app: App, path: string): Promise<void> {
	const parts = path.split("/");
	parts.pop();
	let current = "";
	for (const part of parts) {
		current = current ? `${current}/${part}` : part;
		const normalized = normalizePath(current);
		if (!normalized || app.vault.getAbstractFileByPath(normalized)) continue;
		await app.vault.createFolder(normalized);
	}
}

/** A free `<stem>.md` path, suffixing ` 2`, ` 3`, … until one is unused. */
export function uniqueNotePath(app: App, stem: string): string {
	let path = normalizePath(`${stem}.md`);
	for (let i = 2; app.vault.getAbstractFileByPath(path) && i < 1000; i++) {
		path = normalizePath(`${stem} ${i}.md`);
	}
	return path;
}

/**
 * Create a new note seeded with a single frontmatter property (e.g. a calendar
 * day's date), in `folder`, and open it in a new tab. Returns the created file.
 */
export async function createSeededNote(
	plugin: BasesPowerPackPlugin,
	folder: string,
	key: string,
	value: string,
	titleHint: string,
	extra?: Record<string, unknown>,
	/** Extra body text after the heading (a task board seeds its task line here). */
	body?: string
): Promise<TFile> {
	const app = plugin.app;
	const cleanFolder = folder.trim().replace(/^[/\\]+|[/\\]+$/g, "");
	const stem = `${cleanFolder ? `${cleanFolder}/` : ""}${titleHint}`;
	const path = uniqueNotePath(app, stem);
	await ensureParentFolders(app, path);
	if (body !== undefined) {
		// A task board's card IS the task line, so the group value lives on the
		// line and nothing is seeded in the frontmatter but template defaults.
		const created = await app.vault.create(path, `# ${titleHint}\n\n${body}\n`);
		if (extra && Object.keys(extra).length > 0) {
			try {
				await app.fileManager.processFrontMatter(created, (frontmatter) => {
					Object.assign(frontmatter as Record<string, unknown>, extra);
				});
			} catch (error) {
				new Notice(`Bases Power Pack: created the note but couldn't set its template fields (${String(error)}).`);
			}
		}
		plugin.patchNote(created);
		await app.workspace.getLeaf("tab").openFile(created);
		return created;
	}
	// Create the body first, then write the seed property through processFrontMatter.
	// The old hand-built `---\n${key}: ${JSON.stringify(value)}\n---` quoted the VALUE
	// but not the KEY: a property name the user configured with a colon, "#", quote,
	// or a leading !/&/* produced malformed YAML and the note loaded with NO
	// frontmatter (so it never appeared on its day/column). processFrontMatter escapes
	// both, and is the same write path every other mutation uses.
	const file = await app.vault.create(path, `# ${titleHint}\n`);
	let seeded = true;
	try {
		await app.fileManager.processFrontMatter(file, (frontmatter) => {
			const fm = frontmatter as Record<string, unknown>;
			// Template defaults first, so the column's own group value always wins a conflict.
			if (extra) for (const [k, v] of Object.entries(extra)) fm[k] = v;
			fm[key] = value;
		});
	} catch (error) {
		seeded = false;
		new Notice(`Bases Power Pack: created the note but couldn't set "${key}" (${String(error)}).`);
	}
	// Seed the snapshot with the frontmatter we just wrote — the metadata cache
	// hasn't indexed the new file yet, so a plain patch would see empty frontmatter
	// and the note wouldn't appear on its day/column immediately. But ONLY when the
	// write actually landed: seeding {key:value} for a failed write would flash a
	// phantom card in its column that vanishes the moment the real (empty) metadata
	// event re-snapshots the note.
	if (seeded) plugin.seedCreatedNote(file, { ...extra, [key]: value });
	else plugin.patchNote(file);
	await app.workspace.getLeaf("tab").openFile(file);
	return file;
}

export interface ResolvedView {
	rows: Row[];
	def: BaseDefinition;
	baseLabel: string | null;
	filterLabel: string | null;
	/** True when the rows are checkbox lines rather than whole notes — views use
	 * it to label themselves and to skip note-only affordances. */
	taskRows: boolean;
	/** Why the active base couldn't be used. Set only with `rows: []`: a base that
	 * can't be read shows nothing rather than every note in the vault. */
	baseError?: string;
}

/**
 * Attach the body-derived and graph-derived data a note can carry: inline
 * `key:: value` fields, its task lines, and its links. Each is opt-in, and a
 * disabled feature leaves the field `undefined` so nothing downstream pays for
 * it — the note snapshot itself is untouched, so the shared cache stays valid.
 */
function enrichNotes(app: App, plugin: BasesPowerPackPlugin, notes: RawNote[]): RawNote[] {
	const s = plugin.settings;
	const wantsBody = s.inlineFields || s.rowSource === "tasks";
	const wantsLinks = s.linkTraversal;
	if (!wantsBody && !wantsLinks) return notes;

	const graph = wantsLinks ? plugin.getLinkGraph() : null;
	return notes.map((note) => {
		const entry = wantsBody ? plugin.bodyIndex.get(note.path) : undefined;
		const next: RawNote = { ...note };
		if (entry) {
			if (s.inlineFields) {
				next.inline = entry.inline;
				next.noteInline = entry.noteInline;
			}
			// Tasks are attached for BOTH row sources on purpose: with task rows
			// they become the rows, and on a note board they power the computed
			// `file.taskCount` / `file.openTaskCount` properties. It costs a
			// reference, not a copy — the arrays already live in the body index.
			next.tasks = entry.tasks;
		}
		if (graph) next.links = linkProps(note.path, graph);
		return next;
	});
}

/**
 * Resolve the rows a view should render, honoring premium state:
 *   - Free: every markdown note, no base/filter/formulas.
 *   - Premium: the selected `.base` (filters + formulas) narrowed by the active
 *     saved filter, optionally over task lines, with inline fields, link
 *     traversal and FLATTEN applied.
 */
export async function resolveViewRows(
	app: App,
	plugin: BasesPowerPackPlugin
): Promise<ResolvedView> {
	const s = plugin.settings;

	if (!s.isPro) {
		const empty = emptyBaseDefinition();
		return {
			rows: resolveRows(plugin.getNotesSnapshot(), empty),
			def: empty,
			baseLabel: null,
			filterLabel: null,
			taskRows: false,
		};
	}

	// The body index is only built when a feature actually needs the note text.
	if (s.inlineFields || s.rowSource === "tasks") await plugin.bodyIndex.ensure();
	const notes = enrichNotes(app, plugin, plugin.getNotesSnapshot());

	let def = emptyBaseDefinition();
	if (s.activeBasePath) {
		const loaded = await readBaseDefinition(app, s.activeBasePath);
		if ("error" in loaded) {
			plugin.noticeBrokenBase(s.activeBasePath, loaded.error);
			return {
				rows: [],
				def,
				baseLabel: baseLabelOf(s.activeBasePath),
				filterLabel: null,
				taskRows: s.rowSource === "tasks",
				baseError: loaded.error,
			};
		}
		def = loaded.def;
	}

	let extra: FilterNode = null;
	let filterLabel: string | null = null;
	if (s.activeFilterId) {
		const sf = s.savedFilters.find((f) => f.id === s.activeFilterId);
		if (sf) {
			extra = sf.expression;
			filterLabel = sf.name;
		}
	}

	// A broken condition is false for every row, which looks exactly like "no
	// matching notes". Say which expression failed (once per distinct source).
	for (const { source, error } of collectExpressionErrors(def.filters)) {
		plugin.noticeBrokenExpression(`the base "${s.activeBasePath}" filter`, source, error);
	}
	if (filterLabel !== null) {
		for (const { source, error } of collectExpressionErrors(extra)) {
			plugin.noticeBrokenExpression(`the saved filter "${filterLabel}"`, source, error);
		}
	}
	if (s.flattenExpression.trim()) {
		const error = expressionError(s.flattenExpression);
		if (error !== null) plugin.noticeBrokenExpression("the FLATTEN expression", s.flattenExpression, error);
	}
	// A broken formula is empty on every row, and a broken color rule never
	// paints: just as silent, so they are reported the same way.
	for (const [name, source] of Object.entries(def.formulas ?? {})) {
		if (typeof source !== "string") continue;
		const error = expressionError(source);
		if (error !== null) plugin.noticeBrokenExpression(`the base "${s.activeBasePath}" formula "${name}"`, source, error, "so it has no value");
	}
	for (const rule of s.colorRules) {
		const source = rule.expression.trim();
		if (!source) continue;
		const error = expressionError(source);
		if (error !== null) plugin.noticeBrokenExpression(`the color rule "${rule.label || rule.color || source}"`, source, error, "so it never applies");
	}
	plugin.noticeBodyReadFailures();

	const rows = resolveRows(notes, def, extra, {
		source: s.rowSource,
		taskOptions: { includeDone: s.taskIncludeDone, includeSubtasks: s.taskIncludeSubtasks },
		linkTraversal: s.linkTraversal,
		flatten: s.flattenExpression.trim()
			? { expression: s.flattenExpression, as: s.flattenAs, keepEmpty: s.flattenKeepEmpty }
			: null,
	});
	const baseLabel = s.activeBasePath ? baseLabelOf(s.activeBasePath) : null;
	return { rows, def, baseLabel, filterLabel, taskRows: s.rowSource === "tasks" };
}

function baseLabelOf(path: string): string {
	return (path.split("/").pop() ?? path).replace(/\.base$/, "");
}

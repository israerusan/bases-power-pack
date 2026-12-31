import type { EvalScope } from "../engine/expression";
import type { TaskItem } from "../query/tasks";
import { makeResolvingScope, writableFieldKey, type RawNote, type Row, type ScopeContext } from "./row";

/**
 * Task rows — a Row whose unit is one `- [ ]` line rather than a whole note.
 *
 * Every view in the plugin consumes `Row`, so building task rows here means
 * the kanban board, calendar, Gantt, pivot, dashboard and feed all gain task
 * support without a line of view code: a task card drags between columns, a
 * task reschedules on the calendar, and the write lands on the checkbox line
 * (see `viewData.writeRowProperties`, which routes on the row id).
 *
 * Scope resolution, highest first:
 *   1. reserved `task.*` accessors (never shadowable by a user field)
 *   2. the task line's own inline fields and emoji metadata
 *   3. the host note's frontmatter, then its inline fields
 *   4. computed `file.*` properties of the host note
 *   5. named formulas, then `link.property` traversal
 *
 * Inheriting the note's properties (3) is the point: it is what lets you group
 * every task in the vault by the PROJECT note it lives in.
 */

/** The reserved identifiers a task row exposes about the checkbox itself. */
export const TASK_ROW_PROPS: ReadonlySet<string> = new Set([
	"task.status",
	"task.checked",
	"task.done",
	"task.text",
	"task.line",
	"task.level",
	"task.section",
	"task.note",
	"task.tags",
	"task.parent",
]);

function taskProps(task: TaskItem): Record<string, unknown> {
	return {
		"task.status": task.status,
		"task.checked": task.checked,
		"task.done": task.done,
		"task.text": task.text,
		"task.line": task.line,
		"task.level": task.level,
		"task.section": task.section,
		"task.note": task.note,
		"task.tags": task.tags,
		"task.parent": task.parent,
	};
}

function noteProps(note: RawNote, task: TaskItem): Record<string, unknown> {
	const props: Record<string, unknown> = {
		"file.name": note.name,
		"file.path": note.path,
		"file.folder": note.folder,
		"file.ext": note.ext,
		// The union of the note's tags and the task line's own — filtering tasks
		// by `#urgent` written on the line is the whole reason people tag tasks.
		"file.tags": [...new Set([...note.tags, ...task.tags])],
		"file.ctime": note.ctime,
		"file.mtime": note.mtime,
		"file.size": note.size,
	};
	if (note.links) Object.assign(props, note.links);
	return props;
}

/** Build the evaluation scope for one task line. */
export function makeTaskScope(
	note: RawNote,
	task: TaskItem,
	formulas: Record<string, string> = {},
	ctx?: ScopeContext,
	overlay?: Record<string, unknown>
): EvalScope {
	const base: Record<string, unknown> = {
		...(note.inline ?? {}),
		...note.frontmatter,
		...noteProps(note, task),
		...task.fields,
		...taskProps(task),
		...overlay,
	};
	// Same resolution as a note row (own keys only, `note.X` / `formula.X`,
	// case-insensitive fallback). The task line's fields outrank the host note's
	// for a bare name; `note.X` always reads the host note itself.
	// The note's OWN inline fields, not its task lines': `note.status` on one
	// task must not read every task's `[status:: …]` as a list.
	return makeResolvingScope(base, [overlay, task.fields, note.frontmatter, note.inline], formulas, ctx, [
		note.frontmatter,
		note.noteInline ?? note.inline,
	]);
}

/**
 * The task-line field a write to `name` should edit on a TASK row, or why it
 * can't be written there.
 *
 *   - A field the line itself carries is writable as-is. The task scope reads
 *     it before any formula of the same name, so writing it is what the card
 *     shows.
 *   - `note.X` names the HOST note's property (that is what the task scope
 *     reads for it). Writing it onto the task line would give this one task a
 *     shadowing copy, and writing it to the note would change every task in it,
 *     so it is refused.
 *   - Otherwise the note-row rules apply: formulas and computed `file.*` are
 *     read-only.
 */
export function taskWriteKey(
	name: string,
	formulas: Record<string, string>,
	taskFields: Record<string, unknown>
): { key: string } | { refused: string } {
	// `note.X` first: the task scope reads it from the host note even when the
	// line carries a field literally named `note.X`, so writing that field would
	// not change what the card shows.
	if (name.startsWith("note.") && name.length > 5) {
		return {
			refused: `"${name}" is a property of the note, shared by every task in it. Edit it in the note, not from a task card`,
		};
	}
	// `formula.X` naming a real formula: the scope shows the formula's result
	// even when the line carries a field literally named `formula.X`, so writing
	// that field would not change what the card shows.
	if (formulaNamespaceHit(name, formulas)) {
		return { refused: `"${name}" is a formula or computed field, so there is no property to write` };
	}
	if (Object.prototype.hasOwnProperty.call(taskFields, name)) return { key: name };
	const key = writableFieldKey(name, formulas);
	if (key === null) return { refused: `"${name}" is a formula or computed field, so there is no property to write` };
	return { key };
}

export function makeTaskRow(
	note: RawNote,
	task: TaskItem,
	formulas: Record<string, string> = {},
	ctx?: ScopeContext,
	overlay?: Record<string, unknown>
): Row {
	return {
		id: task.id,
		// A task with no text left after metadata stripping would render as a blank
		// card; fall back to the note name so the card is still identifiable.
		name: task.text || note.name,
		note,
		scope: makeTaskScope(note, task, formulas, ctx, overlay),
	};
}

export interface TaskRowOptions {
	/** Include completed (`[x]`) tasks. Off by default — an open-work board. */
	includeDone?: boolean;
	/** Include tasks nested under another task. On by default. */
	includeSubtasks?: boolean;
}

/** Every task in `notes`, as Rows, honoring the inclusion options. */
export function buildTaskRows(
	notes: readonly RawNote[],
	formulas: Record<string, string> = {},
	ctx?: ScopeContext,
	options: TaskRowOptions = {}
): Row[] {
	const includeDone = options.includeDone ?? false;
	const includeSubtasks = options.includeSubtasks ?? true;
	const rows: Row[] = [];
	for (const note of notes) {
		if (!note.tasks) continue;
		for (const task of note.tasks) {
			if (!includeDone && task.done) continue;
			if (!includeSubtasks && task.parent !== null) continue;
			rows.push(makeTaskRow(note, task, formulas, ctx));
		}
	}
	return rows;
}

/**
 * True when `field` can't be written from a card for this row: a computed
 * `file.*` accessor or a base formula. On a TASK row (pass its line's fields)
 * the rule is {@link taskWriteKey}'s: a field the line itself carries is
 * writable even when a formula shares its name, because that is what the
 * task scope reads. (`note.X` on a task row is refused at write time with
 * its own reason; it isn't "computed".) On a note row it is
 * `writableFieldKey` against the note's frontmatter.
 */
/** True when `name` is `formula.X` and X is one of the base's formulas. */
function formulaNamespaceHit(name: string, formulas: Record<string, string>): boolean {
	return name.startsWith("formula.") && Object.prototype.hasOwnProperty.call(formulas, name.slice(8));
}

export function fieldIsComputed(
	field: string,
	formulas: Record<string, string>,
	frontmatter?: Record<string, unknown>,
	taskFields?: Record<string, unknown>
): boolean {
	if (taskFields !== undefined) {
		if (formulaNamespaceHit(field, formulas)) return true;
		if (Object.prototype.hasOwnProperty.call(taskFields, field)) return false;
		if (field.startsWith("note.") && field.length > 5) return false;
		return writableFieldKey(field, formulas) === null;
	}
	return writableFieldKey(field, formulas, frontmatter) === null;
}

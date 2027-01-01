import { toBool, toNumber, toStr } from "../engine/expression";
import type { Row } from "../model/row";
import { toDayNumber } from "./gantt";
import { rowMatchesText } from "./search";
import { parseRank } from "./ranking";

/**
 * The single "is this row done?" predicate shared by every view, so the Kanban
 * due-chip muting, the Calendar overdue styling/section, and the Outline branch
 * progress can never disagree about the same note (they used three divergent
 * inline copies — only the Outline honored a truthy `done` flag). A row is done
 * when its status property equals the configured Done value, OR it carries a
 * truthy `done` frontmatter flag.
 */
export function isRowDone(row: Row, statusProp: string, doneValue: string): boolean {
	const dv = (doneValue || "").trim().toLowerCase();
	if (dv && toStr(row.scope.get(statusProp)).trim().toLowerCase() === dv) return true;
	return toBool(row.scope.get("done"));
}

export type KanbanSort = "manual" | "rank" | "name-asc" | "name-desc" | "due-asc" | "priority-desc" | "mtime-desc";

/** Every valid sort value — the settings sanitizer's allow-list. */
export const KANBAN_SORTS: KanbanSort[] = ["manual", "rank", "name-asc", "name-desc", "due-asc", "priority-desc", "mtime-desc"];
export type KanbanMetaField = "due" | "priority" | "owner" | "tags" | "file.folder";

export interface BuildKanbanColumnsOptions {
	groupBy: string;
	search?: string;
	hideColumn?: string;
	sortBy?: KanbanSort;
	/** Frontmatter property holding a card's manual rank — only read by the
	 * "rank" sort (the "Manual (drag)" order). */
	rankProp?: string;
	/** User-added column values that should appear even with no rows yet, so they
	 * are droppable targets. Skipped while a search is active. */
	extraColumns?: string[];
	/** Explicit left-to-right column order (by value). Columns not listed keep
	 * their natural order after the listed ones. */
	columnOrder?: string[];
}

export interface KanbanColumn {
	name: string;
	rows: Row[];
}

const WORKFLOW_STAGES: string[][] = [
	["inbox", "idea", "ideas", "someday", "icebox", "new", "backlog"],
	["todo", "to do", "to-do", "open", "planned", "next", "ready", "not started", "up next"],
	["in progress", "in-progress", "doing", "active", "wip", "started", "ongoing", "working"],
	["blocked", "waiting", "on hold", "on-hold", "paused"],
	["review", "in review", "reviewing", "qa", "testing", "verify"],
	[],
	["done", "complete", "completed", "shipped", "closed", "finished", "resolved"],
	["cancelled", "canceled", "archived", "won't do", "wontfix", "dropped"],
];
const UNKNOWN_STAGE = 5;
const STAGE_OF = new Map(WORKFLOW_STAGES.flatMap((names, stage) => names.map((n) => [n, stage] as const)));

/** Where a column value sits in a typical workflow; unknown values go just before Done. */
export function workflowStage(name: string): number {
	return STAGE_OF.get(name.trim().toLowerCase()) ?? UNKNOWN_STAGE;
}

export function buildKanbanColumns(rows: Row[], options: BuildKanbanColumnsOptions): KanbanColumn[] {
	const groupBy = options.groupBy || "status";
	// Keep the raw (trimmed) query — rowMatchesText normalizes values itself, and
	// pre-lowercasing here would fold a `Owner:Sam` token's KEY to `owner`, so a
	// capitalized frontmatter property matched in Calendar/Gantt but returned zero
	// cards on the board. `search` is otherwise only used as a truthiness flag.
	const search = toStr(options.search ?? "").trim();
	const hidden = normalize(options.hideColumn);
	const columns = new Map<string, Row[]>();

	for (const row of rows) {
		const columnName = toStr(row.scope.get(groupBy));
		if (!columnName) continue;
		if (hidden && normalize(columnName) === hidden) continue;
		if (search && !matchesSearch(row, search, columnName)) continue;
		if (!columns.has(columnName)) columns.set(columnName, []);
		columns.get(columnName)?.push(row);
	}

	// Empty user-added columns only make sense on the unfiltered board.
	if (!search) {
		for (const name of options.extraColumns ?? []) {
			const clean = name.trim();
			if (!clean || columns.has(clean)) continue;
			if (hidden && normalize(clean) === hidden) continue;
			columns.set(clean, []);
		}
	}

	const entries = Array.from(columns.entries());
	const order = options.columnOrder ?? [];
	const rank = new Map(order.map((name, index) => [name, index]));
	// Stable sort: listed columns by their rank first. The rest go in workflow order
	// (Backlog → To do → In progress → Review → Done), not in whatever order the vault
	// happened to list the notes, which put Done before In progress on a fresh board.
	entries.sort((a, b) => {
		const ra = rank.get(a[0]);
		const rb = rank.get(b[0]);
		if (ra !== undefined || rb !== undefined) return (ra ?? Infinity) - (rb ?? Infinity);
		return workflowStage(a[0]) - workflowStage(b[0]);
	});

	return entries.map(([name, items]) => ({
		name,
		rows: sortRows(items, options.sortBy ?? "manual", options.rankProp || "rank"),
	}));
}

/**
 * The full board model both the standalone board and the Bases view render from — a
 * pure consolidation of the derivations that were inlined in the view's render(). The
 * crux is keeping the TWO memberships distinct, which is the source of the subtlest
 * board bugs:
 *   - `columns` / `displayColumns` / `visibleRows` — the SEARCH-FILTERED, sorted cards
 *     actually shown (from {@link buildKanbanColumns}).
 *   - `trueMembership` — EVERY row grouped by the group-by, ignoring the quick-search and
 *     hide-done. This drives WIP badges/enforcement and reorder planning, so a search that
 *     hides cards can't make a drop sneak past a WIP cap or renumber only the visible ones.
 * Pure and DOM-free, so the distinction is unit-tested rather than eyeballed on a board.
 */
export interface BoardModel {
	columns: KanbanColumn[];
	visibleRows: Row[];
	displayColumns: Map<string, Row[]>;
	trueMembership: Map<string, Row[]>;
	orderedNames: string[];
}

export function buildBoardModel(rows: Row[], options: BuildKanbanColumnsOptions): BoardModel {
	const columns = buildKanbanColumns(rows, options);
	const groupBy = options.groupBy || "status";
	const trueMembership = new Map<string, Row[]>();
	for (const row of rows) {
		const name = toStr(row.scope.get(groupBy));
		if (!name) continue;
		if (!trueMembership.has(name)) trueMembership.set(name, []);
		trueMembership.get(name)!.push(row);
	}
	return {
		columns,
		visibleRows: columns.flatMap((column) => column.rows),
		displayColumns: new Map(columns.map((column) => [column.name, column.rows])),
		trueMembership,
		orderedNames: columns.map((column) => column.name),
	};
}

/** Move `moved` to sit immediately before `target` in the column order. Returns a
 * new array; a no-op (same value, or unknown target) returns a copy unchanged. */
export function reorderColumns(order: string[], moved: string, target: string): string[] {
	if (moved === target) return [...order];
	const without = order.filter((name) => name !== moved);
	const targetIndex = without.indexOf(target);
	if (targetIndex === -1) return [...order];
	without.splice(targetIndex, 0, moved);
	return without;
}

/** Fixed hues for the common workflow stages, so Done reads green and In progress amber
 * everywhere (by hash, "Done" and "In progress" both landed on the same lime). */
const STAGE_HUES = [215, 200, 35, 0, 270, -1, 140, 330];

/** Stable hue (0–359) for a column value, so a given status always gets the same
 * color across renders without any configuration. */
export function columnHue(name: string): number {
	const stageHue = STAGE_HUES[workflowStage(name)];
	if (stageHue !== undefined && stageHue >= 0) return stageHue;
	let hash = 0;
	for (let i = 0; i < name.length; i++) {
		hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
	}
	return hash % 360;
}

export function getCardMeta(row: Row, fields: string[]): string[] {
	const lines: string[] = [];
	for (const field of fields) {
		const formatted = formatCardField(row, field);
		if (formatted) lines.push(`${field}: ${formatted}`);
	}
	return lines;
}

function matchesSearch(row: Row, search: string, columnName: string): boolean {
	// The shared matcher covers name/path/folder/tags; the column value is a
	// Kanban-only haystack passed as an extra.
	return rowMatchesText(row, search, [columnName]);
}

/** Sort one column's rows by the active Kanban sort — exported so the swimlane
 * board can order each (lane × column) cell with exactly the same rules the flat
 * board uses, instead of a divergent second copy. */
export function sortKanbanColumn(rows: Row[], sortBy: KanbanSort, rankProp: string): Row[] {
	return sortRows(rows, sortBy, rankProp);
}

/** True when a row matches the board's quick-search — name/path/folder/tags plus
 * the card's own column value as an extra haystack. Exported for the swimlane
 * board so its per-cell filtering matches the flat board exactly. */
export function rowMatchesKanbanSearch(row: Row, search: string, columnName: string): boolean {
	return matchesSearch(row, search, columnName);
}

function sortRows(rows: Row[], sortBy: KanbanSort, rankProp: string): Row[] {
	const copy = [...rows];
	// "manual" (the default) and the legacy "rank" value are the same hand-order:
	// cards carrying a numeric rank sort ascending, and cards never dragged (no
	// rank) keep their natural base/vault order at the end. The sort is stable, so
	// an untouched board looks exactly as it did before — every card unranked →
	// every comparison 0 → insertion order preserved — until the first drag assigns
	// ranks. This is what makes drag-to-reorder work in the default view.
	if (sortBy === "manual" || sortBy === "rank") {
		copy.sort((a, b) => compareRankValue(a.scope.get(rankProp), b.scope.get(rankProp)));
		return copy;
	}
	copy.sort((a, b) => compareRows(a, b, sortBy, rankProp));
	return copy;
}

function compareRows(a: Row, b: Row, sortBy: KanbanSort, rankProp: string): number {
	switch (sortBy) {
		case "rank":
			// Hand-ordered cards sort by their numeric rank; a card never dragged yet
			// (no rank) falls to the end, ties broken by name so the order is stable.
			return compareRankValue(a.scope.get(rankProp), b.scope.get(rankProp)) || compareText(a.name, b.name);
		case "name-asc":
			return compareText(a.name, b.name);
		case "name-desc":
			return compareText(b.name, a.name);
		case "due-asc":
			return compareDateValue(a.scope.get("due"), b.scope.get("due")) || compareText(a.name, b.name);
		case "priority-desc":
			return comparePriorityValue(a.scope.get("priority"), b.scope.get("priority")) || compareText(a.name, b.name);
		case "mtime-desc":
			return compareNumberValue(b.scope.get("file.mtime"), a.scope.get("file.mtime")) || compareText(a.name, b.name);
		default:
			return 0;
	}
}

function compareText(a: string, b: string): number {
	return a.localeCompare(b, undefined, { sensitivity: "base" });
}

/** Order by manual rank: real ranks ascending, unranked cards last. */
function compareRankValue(a: unknown, b: unknown): number {
	const av = parseRank(a);
	const bv = parseRank(b);
	if (av === null && bv === null) return 0;
	if (av === null) return 1;
	if (bv === null) return -1;
	return av - bv;
}

/**
 * Order two rows the way the manual "rank" sort displays them — by numeric rank
 * (unranked last), ties left at 0. Shared by the board's drag-to-reorder planning
 * so the rendered order and the reorder plan agree: used with a stable sort over
 * the same row order the column was built from, equal/missing ranks keep their
 * natural (base/vault) order exactly as {@link sortRows} shows them. A name
 * tie-break here once made the plan disagree with the board, so a drop onto an
 * unranked column could be a silent no-op or reshuffle the whole column.
 */
export function compareRowsByRank(a: Row, b: Row, rankProp: string): number {
	return compareRankValue(a.scope.get(rankProp), b.scope.get(rankProp));
}

function compareNumberValue(a: unknown, b: unknown): number {
	const av = numberOrNull(a);
	const bv = numberOrNull(b);
	if (av === null && bv === null) return 0;
	if (av === null) return 1;
	if (bv === null) return -1;
	return av - bv;
}

function compareDateValue(a: unknown, b: unknown): number {
	const av = timeOrNull(a);
	const bv = timeOrNull(b);
	if (av === null && bv === null) return 0;
	if (av === null) return 1;
	if (bv === null) return -1;
	return av - bv;
}

function timeOrNull(value: unknown): number | null {
	if (typeof value !== "string" || !value.trim()) return null;
	const time = Date.parse(value);
	return Number.isFinite(time) ? time : null;
}

/**
 * Highest-first priority order. Conventional words (high / medium / low and the p0–p4
 * aliases — the same table the card chips use) rank by level; plain numbers compare
 * numerically, larger first, as before. A word-ranked value sorts ahead of a numeric one
 * (the two scales can't be compared), and an unrankable value goes last.
 */
function comparePriorityValue(a: unknown, b: unknown): number {
	const la = priorityLevel(a);
	const lb = priorityLevel(b);
	if (la !== null && lb !== null) return lb - la;
	if (la !== null) return -1;
	if (lb !== null) return 1;
	// Larger first, but a card with no numeric priority still goes LAST — swapping the
	// arguments of the ascending comparator would also have swapped where nulls land.
	const na = numberOrNull(a);
	const nb = numberOrNull(b);
	if (na === null && nb === null) return 0;
	if (na === null) return 1;
	if (nb === null) return -1;
	return nb - na;
}

/** 3 = high, 2 = medium, 1 = low, null = not a conventional priority word. */
function priorityLevel(value: unknown): number | null {
	const cls = priorityClass(value);
	if (cls === "is-p-high") return 3;
	if (cls === "is-p-med") return 2;
	if (cls === "is-p-low") return 1;
	return null;
}

function numberOrNull(value: unknown): number | null {
	if (value === undefined || value === null || value === "") return null;
	const n = toNumber(value);
	return Number.isFinite(n) ? n : null;
}

export type DueStatus = "overdue" | "soon" | null;

/**
 * Traffic-light status for a due-style date: strictly past = "overdue", today
 * through the next `soonDays` days = "soon", else null. Inputs are ISO
 * `YYYY-MM-DD` keys (see toIsoDateKey); anything unparsable is null. Pure, so
 * the card-chip state is unit-tested rather than eyeballed.
 */
export function dueStatus(iso: string | null, today: string, soonDays = 2): DueStatus {
	if (!iso) return null;
	const da = toDayNumber(iso);
	const db = toDayNumber(today);
	if (da === null || db === null) return null;
	const diff = da - db;
	if (diff < 0) return "overdue";
	if (diff <= soonDays) return "soon";
	return null;
}

const PRIORITY_LEVELS: Array<{ cls: string; values: string[] }> = [
	{ cls: "is-p-high", values: ["high", "highest", "urgent", "critical", "p0", "p1"] },
	{ cls: "is-p-med", values: ["medium", "med", "normal", "p2"] },
	{ cls: "is-p-low", values: ["low", "lowest", "minor", "p3", "p4"] },
];

/**
 * CSS modifier for a conventional priority value, or null for one we can't
 * rank (numbers are ambiguous — is 1 highest or lowest? — so they fall back to
 * the stable-hue chip instead of guessing). Purely presentational.
 */
export function priorityClass(value: unknown): string | null {
	const v = toStr(value).trim().toLocaleLowerCase();
	if (!v) return null;
	for (const level of PRIORITY_LEVELS) {
		if (level.values.includes(v)) return level.cls;
	}
	return null;
}

/** Display string for one card field, or null when the value is empty. */
export function formatCardField(row: Row, field: string): string | null {
	const value = row.scope.get(field);
	if (value === undefined || value === null || value === "") return null;
	if (Array.isArray(value)) {
		const parts = value.map((item) => toStr(item)).filter(Boolean);
		return parts.length > 0 ? parts.join(", ") : null;
	}
	return toStr(value) || null;
}

function normalize(value: unknown): string {
	return toStr(value).trim().toLocaleLowerCase();
}

/** The per-column presentation settings a column rename carries across. */
export interface ColumnSettingsMaps {
	kanbanColorOverrides: Record<string, string>;
	kanbanColumnOrder: Record<string, string[]>;
	kanbanWipLimits: Record<string, number>;
	kanbanCollapsedColumns: Record<string, boolean>;
	kanbanExtraColumns: Record<string, string[]>;
}

/** One slot's state before a rename: whether the map had the key, and its value. */
interface SlotPrior<T> {
	had: boolean;
	value?: T;
}

/**
 * What a column rename changed, recorded at the time so the undo can reverse
 * exactly that and nothing the user did since. Returned by
 * {@link renameColumnSettings}, consumed by {@link undoColumnRename}.
 */
export interface ColumnRenameRecord {
	groupBy: string;
	from: string;
	to: string;
	/** Per slot: did `from` have a value that moved to `to`, and what did `to`
	 * hold before it was overwritten (a merge rename onto an existing column)? */
	slots: {
		colors: { moved: boolean; toPrior: SlotPrior<string> };
		wip: { moved: boolean; toPrior: SlotPrior<number> };
		collapsed: { moved: boolean; toPrior: SlotPrior<boolean> };
	};
	/** `from`'s index in the group's column order (-1: not there), and whether
	 * `to` was already in it. */
	order: { fromIndex: number; toBefore: boolean };
	/** The same for the extra-columns list. */
	extra: { fromIndex: number; toBefore: boolean };
}

const hasOwnKey = (m: object, k: string): boolean => Object.prototype.hasOwnProperty.call(m, k);

/**
 * Carry a column's identity across a rename of its value: color, WIP limit,
 * collapsed state, position, and (for a user-added empty column) its entry in
 * the extra-columns list, which would otherwise linger as an empty "from".
 * Returns what changed, for {@link undoColumnRename}.
 */
export function renameColumnSettings(maps: ColumnSettingsMaps, groupBy: string, from: string, to: string): ColumnRenameRecord {
	const move = <T>(m: Record<string, T>): { moved: boolean; toPrior: SlotPrior<T> } => {
		const toPrior: SlotPrior<T> = hasOwnKey(m, to) ? { had: true, value: m[to] } : { had: false };
		if (!hasOwnKey(m, from)) return { moved: false, toPrior };
		m[to] = m[from];
		delete m[from];
		return { moved: true, toPrior };
	};
	const record: ColumnRenameRecord = {
		groupBy,
		from,
		to,
		slots: {
			colors: move(maps.kanbanColorOverrides),
			wip: move(maps.kanbanWipLimits),
			collapsed: move(maps.kanbanCollapsedColumns),
		},
		order: { fromIndex: -1, toBefore: false },
		extra: { fromIndex: -1, toBefore: false },
	};
	const order = maps.kanbanColumnOrder[groupBy];
	if (order) {
		record.order = { fromIndex: order.indexOf(from), toBefore: order.includes(to) };
		maps.kanbanColumnOrder[groupBy] = dedupe(order.map((n) => (n === from ? to : n)));
	}
	const extra = maps.kanbanExtraColumns[groupBy];
	if (extra && extra.includes(from)) {
		record.extra = { fromIndex: extra.indexOf(from), toBefore: extra.includes(to) };
		maps.kanbanExtraColumns[groupBy] = dedupe(extra.map((n) => (n === from ? to : n)));
	}
	return record;
}

/**
 * Undo a column rename's settings against the settings as they are NOW,
 * reversing only what the rename did (see {@link ColumnRenameRecord}):
 *
 *   - a slot that moved goes back to `from` (with any later edit made to it
 *     under its new name), unless `from` has a value of its own again — the
 *     user re-created that column since, and their newer value stays;
 *   - `to` gets back what it held before (nothing, or, after a merge rename
 *     onto an existing column, that column's own color / WIP / collapse);
 *   - in the column order and extra-columns list, `from` comes back where it
 *     was (in place of `to` when `to` was new, so a later reorder survives),
 *     and `to` stays only if it was there before.
 *
 * Nothing happens when every note restore of the entry was refused: those
 * cards still say `to`, and the column's settings stay with them. Returns
 * whether anything was undone.
 */
export function undoColumnRename(
	maps: ColumnSettingsMaps,
	record: ColumnRenameRecord,
	outcome: { restored: number; total: number }
): boolean {
	if (outcome.total > 0 && outcome.restored === 0) return false;
	const { from, to, groupBy } = record;
	const back = <T>(m: Record<string, T>, slot: { moved: boolean; toPrior: SlotPrior<T> }): void => {
		// A slot the rename never moved was never touched under `to` by it either:
		// whatever `to` holds now is a later edit, and it stays.
		if (!slot.moved) return;
		if (!hasOwnKey(m, from) && hasOwnKey(m, to)) m[from] = m[to];
		if (slot.toPrior.had) m[to] = slot.toPrior.value as T;
		else delete m[to];
	};
	back(maps.kanbanColorOverrides, record.slots.colors);
	back(maps.kanbanWipLimits, record.slots.wip);
	back(maps.kanbanCollapsedColumns, record.slots.collapsed);
	const list = (names: string[], info: { fromIndex: number; toBefore: boolean }): string[] => {
		let out = [...names];
		if (!out.includes(from)) {
			const at = out.indexOf(to);
			if (!info.toBefore && at >= 0) out[at] = from;
			else out.splice(Math.min(info.fromIndex, out.length), 0, from);
		}
		if (!info.toBefore) out = out.filter((n) => n !== to);
		return dedupe(out);
	};
	const order = maps.kanbanColumnOrder[groupBy];
	if (order && record.order.fromIndex >= 0) maps.kanbanColumnOrder[groupBy] = list(order, record.order);
	const extra = maps.kanbanExtraColumns[groupBy];
	if (extra && record.extra.fromIndex >= 0) maps.kanbanExtraColumns[groupBy] = list(extra, record.extra);
	return true;
}

function dedupe(names: string[]): string[] {
	return [...new Set(names)];
}

/**
 * Undo core — pure, DOM-free, and unit-tested. Bases Power Pack writes
 * frontmatter on the user's own notes (drag-to-move, bulk edit, column rename,
 * Move Rules). Every one of those writes is captured here as an *inverse* set of
 * writes so a single command can put the vault back the way it was. The view
 * layer applies the recorded inverses through the same transactional write path
 * it uses for forward edits.
 */

import { resolveListElement, sameFieldValue, type ElementWrite } from "./flatten";
import type { MutationToken } from "./mutationQueue";

/** What an undo write expects to find before it restores anything: the value
 * the plugin wrote, or that the plugin removed the key. */
export type UndoExpect = { absent: true } | { value: unknown };

/** One frontmatter mutation — structurally compatible with viewData's PropertyWrite. */
export interface InverseWrite {
	key: string;
	value?: unknown;
	remove?: boolean;
	/** Compare-and-swap guard for a frontmatter undo: the write applies only
	 * while the key still holds what the plugin wrote. Task-line inverses carry
	 * their own whole-line CAS instead and leave this unset. */
	expect?: UndoExpect;
}

interface UndoNote {
	path: string;
	writes: InverseWrite[];
}

/** How an undo entry's note restores went, handed to its {@link UndoEntry.restore}. */
export interface UndoOutcome {
	/** Notes (or task lines) actually put back. */
	restored: number;
	/** Notes the entry recorded. */
	total: number;
}

/** Restores state the plugin keeps outside notes (a renamed column's color,
 * order, WIP limit…), run after the notes. It is told how the notes went: when
 * every note restore was refused, the notes still carry the edit, and so must
 * the settings. */
export type UndoRestore = (outcome: UndoOutcome) => Promise<void> | void;

export interface UndoEntry {
	label: string;
	notes: UndoNote[];
	restore?: UndoRestore;
}

/** A forward write as the frontmatter planner takes it. */
export interface PlannedWrite extends ElementWrite {
	expect?: UndoExpect;
}

/** The outcome of {@link planFrontmatterWrites}. `apply` is the net change,
 * key by key, against the live frontmatter; `inverse` undoes exactly it. */
export type FrontmatterPlan =
	| { status: "write"; apply: Array<{ key: string; value?: unknown; remove?: boolean }>; inverse: InverseWrite[] }
	| { status: "unchanged" }
	| { status: "refused"; reason: string };

const own = (o: object, k: string): boolean => Object.prototype.hasOwnProperty.call(o, k);

/**
 * The frontmatter key a write to `key` should land on. The exact spelling
 * wins; failing that, a single key that differs only by case (`Status` for a
 * view configured with `status`), so a drag edits the property the user sees
 * instead of adding a twin. Null when several case-variants exist and no exact
 * one does: there is no way to know which the user means.
 */
export function resolveFrontmatterKey(fm: Record<string, unknown>, key: string): string | null {
	if (own(fm, key)) return key;
	const lower = key.toLowerCase();
	const variants = Object.keys(fm).filter((k) => k.toLowerCase() === lower);
	if (variants.length === 0) return key;
	return variants.length === 1 ? variants[0] : null;
}

/** True when `key` names an inline (`key:: value`) field in `inline`, by case. */
function hasInlineKey(inline: Record<string, unknown> | undefined, key: string): boolean {
	if (!inline) return false;
	const lower = key.toLowerCase();
	return Object.keys(inline).some((k) => k.toLowerCase() === lower);
}

/**
 * Plan one note's frontmatter writes against its LIVE frontmatter (call it
 * inside `processFrontMatter`). Pure, so the rules are unit-tested:
 *
 *   - An undo write (one carrying `expect`) is compare-and-swap: when the key
 *     no longer holds what the plugin wrote, the whole note is refused rather
 *     than overwriting a later edit.
 *   - A forward write lands on the existing key's spelling (see
 *     {@link resolveFrontmatterKey}); ambiguous case-variants are refused.
 *   - A key that lives only in the body's inline fields is refused: a
 *     frontmatter key of that name would shadow the body value for good.
 *   - FLATTEN element writes resolve against the value as it is NOW, so two
 *     copies of one note in a batch build on each other's writes.
 *   - Keys whose value would not change record no inverse, and a plan that
 *     changes nothing is "unchanged" (no undo entry for a no-op).
 */
export function planFrontmatterWrites(
	fm: Record<string, unknown>,
	writes: readonly PlannedWrite[],
	/** The note's OWN inline fields (non-task lines): what a new frontmatter key
	 * would shadow. Undefined when inline fields are off. */
	inline?: Record<string, unknown>,
	/** Every inline field the row READS, task lines included (`note.inline`).
	 * Defaults to `inline`. */
	readInline: Record<string, unknown> | undefined = inline
): FrontmatterPlan {
	const state: Record<string, unknown> = { ...fm };
	const touched: string[] = [];
	for (const write of writes) {
		let key = write.key;
		if (write.expect) {
			// Undo: the recorded key is already the real spelling.
			const present = own(state, key);
			const holds =
				"absent" in write.expect ? !present : present && sameFieldValue(state[key], write.expect.value);
			if (!holds) {
				return {
					status: "refused",
					reason: `"${key}" was changed after that edit, and undoing it would overwrite the newer value`,
				};
			}
		} else {
			// Resolve against the SAME source the read used. The row reads an exact
			// inline key before a case-variant frontmatter one (`status::` in the
			// body beats `Status:` up top), so the case-variant resolution below
			// would land the write on `Status`: the wrong source, and the card
			// would not change. Refuse it as inline-only instead. This is judged
			// on the READ-side map, task lines included: a task's `[status:: …]`
			// feeds the note row's `status` exactly as a note-level field does.
			// (With no case-variant up top, a new exact frontmatter key outranks
			// the inline one, so the card does change; the shadow check below
			// then decides.)
			const resolved = resolveFrontmatterKey(state, key);
			if (!own(state, key) && readInline !== undefined && own(readInline, key) && resolved !== key) {
				return {
					status: "refused",
					reason: `"${key}" is read from an inline field in the note's body (${key}:: …), not from the frontmatter. Edit it there`,
				};
			}
			if (resolved === null) {
				return { status: "refused", reason: `it has several properties named like "${key}" that differ only by case` };
			}
			key = resolved;
			if (!own(state, key) && hasInlineKey(inline, key)) {
				return {
					status: "refused",
					reason: `"${key}" is an inline field in the note's body (${key}:: …). Edit it there: a frontmatter "${key}" would hide the body value`,
				};
			}
		}
		const next = resolveListElement(state[key], { ...write, key });
		if (next === null) return { status: "refused", reason: "that value is no longer in its list" };
		if (!touched.includes(key)) touched.push(key);
		if (next.remove) delete state[key];
		else state[key] = next.value;
	}

	const apply: Array<{ key: string; value?: unknown; remove?: boolean }> = [];
	const inverse: InverseWrite[] = [];
	for (const key of touched) {
		const had = own(fm, key);
		const has = own(state, key);
		if (had === has && (!had || sameFieldValue(fm[key], state[key]))) continue;
		apply.push(has ? { key, value: state[key] } : { key, remove: true });
		const expect: UndoExpect = has ? { value: cloneValue(state[key]) } : { absent: true };
		inverse.push(had ? { key, value: cloneValue(fm[key]), expect } : { key, remove: true, expect });
	}
	if (apply.length === 0) return { status: "unchanged" };
	return { status: "write", apply, inverse };
}

/**
 * The inverse of applying `writes` to a note whose current frontmatter is
 * `before`: for every key touched, restore its original value (or remove it if
 * it didn't exist). Deduped by key so a batch that writes the same key twice
 * still restores the single original value — never an intermediate one.
 */
export function invertWrites(
	before: Record<string, unknown>,
	writes: Array<{ key: string; value?: unknown; remove?: boolean }>
): InverseWrite[] {
	const seen = new Set<string>();
	const inverse: InverseWrite[] = [];
	for (const write of writes) {
		if (seen.has(write.key)) continue;
		seen.add(write.key);
		if (Object.prototype.hasOwnProperty.call(before, write.key)) {
			inverse.push({ key: write.key, value: cloneValue(before[write.key]) });
		} else {
			inverse.push({ key: write.key, remove: true });
		}
	}
	return inverse;
}

/**
 * Structured clone so a captured before-value can't be mutated later. Only plain
 * arrays/objects are recursed; a `Date`, a class instance, or any non-plain
 * object is returned as-is (recursing would flatten it to `{}` and lose data).
 */
export function cloneValue(value: unknown): unknown {
	if (value === null || typeof value !== "object") return value;
	if (Array.isArray(value)) return value.map(cloneValue);
	const proto = Object.getPrototypeOf(value) as unknown;
	if (proto !== Object.prototype && proto !== null) return value;
	const out: Record<string, unknown> = {};
	for (const [k, v] of Object.entries(value as Record<string, unknown>)) out[k] = cloneValue(v);
	return out;
}

/**
 * An open, reentrant undo batch. Each operation gets its own handle from
 * `beginBatch`, so two operations interleaving across `await` boundaries never
 * cross-contaminate — a note recorded against one handle can't leak into
 * another's. The handle is committed (pushed as one entry) via `commitBatch`.
 */
export class UndoBatch {
	readonly notes: UndoNote[] = [];
	/** See {@link UndoEntry.restore}. */
	restore?: UndoRestore;
	/** The held mutation this batch runs in (see `MutationQueue`). Writes that
	 * join the batch run inside it instead of queueing behind it. */
	mutation?: MutationToken;
	/** Task row id → the line as this batch's last write to it left it. A
	 * second write to the same task in one batch (two FLATTEN copies of it)
	 * must compare against THAT line, not the one the view rendered. */
	readonly taskLines = new Map<string, string>();
	constructor(readonly label: string) {}
}

/**
 * A bounded LIFO stack of undoable edits. A *batch* groups many single-note
 * writes (e.g. a column rename that rewrites 30 notes) into one entry so undo
 * reverts the whole operation at once. Writes made without a batch each become
 * their own entry.
 */
export class UndoManager {
	private stack: UndoEntry[] = [];

	constructor(private readonly limit = 25) {}

	/** Open a batch; pass the returned handle to each write's options, then commit. */
	beginBatch(label: string): UndoBatch {
		return new UndoBatch(label);
	}

	/** Push the batch as a single entry, keeping it only if it captured a note. */
	commitBatch(batch: UndoBatch): void {
		if (batch.notes.length > 0 || batch.restore) {
			this.push({ label: batch.label, notes: [...batch.notes], restore: batch.restore });
		}
	}

	/**
	 * Record the inverse of a just-applied write. No-op for an empty inverse. With
	 * a `batch` handle the record joins that batch; without one it becomes its own
	 * single-note entry.
	 */
	record(label: string, path: string, inverse: InverseWrite[], batch?: UndoBatch): void {
		if (inverse.length === 0) return;
		if (batch) {
			batch.notes.push({ path, writes: inverse });
			return;
		}
		this.push({ label, notes: [{ path, writes: inverse }] });
	}

	private push(entry: UndoEntry): void {
		this.stack.push(entry);
		if (this.stack.length > this.limit) this.stack.shift();
	}

	canUndo(): boolean {
		return this.stack.length > 0;
	}

	/** The label of the edit undo would reverse next, or null when the stack is empty. */
	peekLabel(): string | null {
		return this.stack.length > 0 ? this.stack[this.stack.length - 1].label : null;
	}

	pop(): UndoEntry | null {
		return this.stack.pop() ?? null;
	}

	clear(): void {
		this.stack = [];
	}
}

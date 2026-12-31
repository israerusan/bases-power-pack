import { compileExpression, type EvalScope, type Value } from "../engine/expression";
import { traverseLink, type ScopeLookup } from "../query/linkIndex";
import type { TaskItem } from "../query/tasks";

/**
 * A normalized note as seen by the query engine: its frontmatter merged with
 * implicit `file.*` properties. Formula values are computed lazily and memoized
 * per-row through the scope, so filters and roll-ups can reference them.
 *
 * Three fields are optional because they come from the note BODY (or the link
 * graph) rather than Obsidian's synchronous metadata cache: `inline`, `tasks`
 * and `links` are filled in by the body index when the feature is enabled, and
 * absent otherwise. Everything downstream keeps working either way.
 */
export interface RawNote {
	path: string;
	name: string;
	folder: string;
	ext: string;
	tags: string[];
	ctime: number;
	mtime: number;
	size: number;
	frontmatter: Record<string, unknown>;
	/** Dataview-style `key:: value` fields parsed from the note body. */
	inline?: Record<string, unknown>;
	/** The inline fields of the body's NON-task lines only: the note's own
	 * properties, without its tasks' `[key:: …]`. Set alongside `inline`; read
	 * by `note.X` on a task row (and the write-side shadow check). */
	noteInline?: Record<string, unknown>;
	/** Checkbox lines in the body, when the task index is enabled. */
	tasks?: TaskItem[];
	/** Precomputed `file.inlinks` / `file.outlinks` etc. from the link graph. */
	links?: Record<string, unknown>;
}

export interface Row {
	id: string;
	name: string;
	note: RawNote;
	scope: EvalScope;
	/** Set on a row FLATTEN produced: it carries ONE element of a list, bound to
	 * `binding`. A write to the binding must edit that element, not the list. */
	flatten?: { binding: string; expression: string };
}

/** The exact set of implicit computed `file.*` accessors. A guard must test
 * membership here, NOT a `file.` name prefix — a note can legitimately carry a
 * flat frontmatter key like `file.type` (a dot in an unquoted YAML key is not
 * nesting), which is a real writable field, not a computed one. */
export const COMPUTED_FILE_PROPS: ReadonlySet<string> = new Set([
	"file.name",
	"file.path",
	"file.folder",
	"file.ext",
	"file.tags",
	"file.ctime",
	"file.mtime",
	"file.size",
	"file.inlinks",
	"file.outlinks",
	"file.inlinkCount",
	"file.outlinkCount",
	"file.taskCount",
	"file.doneTaskCount",
	"file.openTaskCount",
]);

function fileProps(note: RawNote): Record<string, unknown> {
	const props: Record<string, unknown> = {
		"file.name": note.name,
		"file.path": note.path,
		"file.folder": note.folder,
		"file.ext": note.ext,
		"file.tags": note.tags,
		"file.ctime": note.ctime,
		"file.mtime": note.mtime,
		"file.size": note.size,
	};
	if (note.links) Object.assign(props, note.links);
	if (note.tasks) {
		const done = note.tasks.filter((t) => t.done).length;
		props["file.taskCount"] = note.tasks.length;
		props["file.doneTaskCount"] = done;
		props["file.openTaskCount"] = note.tasks.length - done;
	}
	return props;
}

/**
 * The frontmatter key a WRITE to field `name` should target, or null when the
 * field is computed and can't be written. Mirrors the scope's read rules for
 * Obsidian's `.base` namespaces: `formula.X` (and a bare formula name) and the
 * computed `file.*` accessors are read-only; `note.X` is the property `X`,
 * unless the note really has a flat key spelled `note.X` (which the scope reads
 * first, so the write must go there too).
 */
export function writableFieldKey(
	name: string,
	formulas: Record<string, string> = {},
	frontmatter: Record<string, unknown> = {}
): string | null {
	if (hasOwn(frontmatter, name)) return name;
	if (COMPUTED_FILE_PROPS.has(name) || hasOwn(formulas, name)) return null;
	if (name.startsWith("formula.") && name.length > 8) return null;
	if (name.startsWith("note.") && name.length > 5) return name.slice(5);
	return name;
}

/** Extra wiring a scope may be given: link traversal across notes. */
export interface ScopeContext {
	/** Resolve a wikilink target (basename or path) to that note's scope, so
	 * `project.status` can read the LINKED note's property. */
	lookup?: ScopeLookup;
}

/**
 * Build an evaluation scope for a note. `formulas` (name→expression) become
 * resolvable identifiers computed on demand, with cycle protection so a
 * self-referential formula yields null instead of blowing the stack.
 *
 * Resolution order, highest first:
 *   1. frontmatter — explicit, structured, and what Bases itself reads
 *   2. inline `key:: value` fields from the body
 *   3. computed `file.*` properties
 *   4. named formulas
 *   5. `link.property` traversal through the link graph (when a context is given)
 */
export function makeScope(
	note: RawNote,
	formulas: Record<string, string> = {},
	ctx?: ScopeContext,
	overlay?: Record<string, unknown>
): EvalScope {
	const base = { ...(note.inline ?? {}), ...note.frontmatter, ...fileProps(note), ...overlay };
	return makeResolvingScope(base, [overlay, note.frontmatter, note.inline], formulas, ctx);
}

/**
 * The resolution shared by note and task scopes, over a merged `base` map.
 * `propertySources` are the user-property maps in priority order, used for the
 * case-insensitive fallback.
 *
 *   1. an exact own key of `base`
 *   2. an exact formula name
 *   3. Obsidian's `.base` namespaces: `note.X` is the property X, `formula.X`
 *      the formula X. (A real flat key `note.x` already won at step 1.)
 *   4. a property whose name differs only in case (`Status` for `status`) —
 *      an exact key always wins, and among case variants the higher-priority
 *      source, then the first written, wins
 *   5. `link.property` traversal
 *
 * `noteSources`, when given, is where `note.X` reads instead of the merged
 * base: a task row passes its HOST note's frontmatter and inline fields, so
 * `note.status` is the note's property even when the task line has its own
 * `[status:: …]` (which wins for the bare name). With `noteSources` the
 * `note.` / `formula.` namespaces are also resolved BEFORE the merged keys: a
 * task line can carry a field literally named `note.status`, and it must not
 * pass for the host note's property. Only the overlay (`propertySources[0]`,
 * a FLATTEN binding, which may itself be spelled `note.x`) still wins.
 */
export function makeResolvingScope(
	base: Record<string, unknown>,
	propertySources: ReadonlyArray<Record<string, unknown> | undefined>,
	formulas: Record<string, string>,
	ctx?: ScopeContext,
	noteSources?: ReadonlyArray<Record<string, unknown> | undefined>
): EvalScope {
	const memo = new Map<string, Value>();
	const inProgress = new Set<string>();
	let folded: Map<string, string> | null = null;

	/** Lower-cased name → the key of `base` it folds to, built on first use. */
	const foldedKey = (name: string): string | undefined => {
		if (!folded) {
			folded = new Map();
			for (const source of propertySources) {
				if (!source) continue;
				for (const key of Object.keys(source)) {
					const lower = key.toLowerCase();
					if (!folded.has(lower) && hasOwn(base, key)) folded.set(lower, key);
				}
			}
		}
		return folded.get(name.toLowerCase());
	};

	const formula = (name: string): Value => {
		if (memo.has(name)) return memo.get(name) ?? null;
		if (inProgress.has(name)) return null; // cycle guard
		inProgress.add(name);
		let result: Value = null;
		try {
			result = compileExpression(formulas[name]).eval(scope);
		} catch {
			result = null;
		}
		inProgress.delete(name);
		memo.set(name, result);
		return result;
	};

	/** A user property by name: exact, then case-insensitive. */
	const property = (name: string): { found: boolean; value?: unknown } => {
		if (hasOwn(base, name)) return { found: true, value: base[name] };
		const key = foldedKey(name);
		return key !== undefined ? { found: true, value: base[key] } : { found: false };
	};

	const scope: EvalScope = {
		get(name: string): unknown {
			if (noteSources) {
				const overlay = propertySources[0];
				if (overlay && hasOwn(overlay, name)) return overlay[name];
				if (name.startsWith("note.") && name.length > 5) {
					const hit = lookupSources(noteSources, name.slice(5));
					return hit.found ? hit.value : undefined;
				}
				if (name.startsWith("formula.") && name.length > 8 && hasOwn(formulas, name.slice(8))) {
					return formula(name.slice(8));
				}
			}
			// Own keys only: `in` also sees Object.prototype, so a property named
			// `constructor` / `toString` resolved to an inherited function.
			if (hasOwn(base, name)) return base[name];
			if (hasOwn(formulas, name)) return formula(name);
			if (name.startsWith("note.") && name.length > 5) {
				const hit = noteSources ? lookupSources(noteSources, name.slice(5)) : property(name.slice(5));
				if (hit.found) return hit.value;
			} else if (name.startsWith("formula.") && name.length > 8) {
				const key = name.slice(8);
				if (hasOwn(formulas, key)) return formula(key);
			} else {
				const key = foldedKey(name);
				if (key !== undefined) return base[key];
			}
			// `project.status` — follow the link held in `project` and read the
			// target note's property. Only reached when nothing above matched, so a
			// real flat key named `a.b` always wins over a traversal.
			if (ctx?.lookup && name.includes(".")) {
				return traverseLink(scope, name, ctx.lookup);
			}
			return undefined;
		},
	};
	return scope;
}

/** `overlay` shadows every other source (it carries a FLATTEN binding), and
 * because it goes into the same base map, formulas resolve against it too. */
export function makeRow(
	note: RawNote,
	formulas: Record<string, string> = {},
	ctx?: ScopeContext,
	overlay?: Record<string, unknown>
): Row {
	return { id: note.path, name: note.name, note, scope: makeScope(note, formulas, ctx, overlay) };
}

/** A property across `sources` (highest priority first): an exact key in any
 * of them, else the first key that differs only by case. */
function lookupSources(
	sources: ReadonlyArray<Record<string, unknown> | undefined>,
	name: string
): { found: boolean; value?: unknown } {
	for (const source of sources) {
		if (source && hasOwn(source, name)) return { found: true, value: source[name] };
	}
	const lower = name.toLowerCase();
	for (const source of sources) {
		if (!source) continue;
		for (const key of Object.keys(source)) {
			if (key.toLowerCase() === lower) return { found: true, value: source[key] };
		}
	}
	return { found: false };
}

function hasOwn(obj: object, key: string): boolean {
	return Object.prototype.hasOwnProperty.call(obj, key);
}

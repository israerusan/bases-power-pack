import { evaluateSafe, toBool, type EvalScope } from "../engine/expression";

/**
 * A filter node mirrors the shape Obsidian Bases stores in a `.base` file:
 * either a single condition string, or a boolean combinator over child nodes.
 * A bare array is treated as an implicit AND (also what Bases does).
 */
export type FilterNode =
	| string
	| { and: FilterNode[] }
	| { or: FilterNode[] }
	| { not: FilterNode }
	| FilterNode[]
	| null
	| undefined;

/** Evaluate a filter node against a row scope. Missing/empty filter → true. */
export function evaluateFilter(node: FilterNode, scope: EvalScope): boolean {
	if (node === null || node === undefined) return true;

	if (typeof node === "string") {
		if (node.trim().length === 0) return true;
		return toBool(evaluateSafe(node, scope));
	}

	if (Array.isArray(node)) {
		return node.every((child) => evaluateFilter(child, scope));
	}

	if ("and" in node && Array.isArray(node.and)) {
		return node.and.every((child) => evaluateFilter(child, scope));
	}
	if ("or" in node && Array.isArray(node.or)) {
		// An empty `or` is treated as "no constraint" (true), not the logically-empty
		// disjunction (false): a `.base` that emits `{or:[]}` should show every row,
		// not blank the entire board — the same least-surprise rule as a missing filter.
		if (node.or.length === 0) return true;
		return node.or.some((child) => evaluateFilter(child, scope));
	}
	if ("not" in node) {
		// An empty `not:` is no constraint (like an empty filter), not "exclude everything".
		if (node.not === null || node.not === undefined) return true;
		return !evaluateFilter(node.not, scope);
	}
	return true;
}

/**
 * Why a filter tree can't be evaluated as written, or null when it's well formed.
 * The evaluator treats an unknown shape as "no constraint", which is right for an
 * empty filter but wrong for a typo: `filters: { adn: [...] }` would show every note.
 */
export function filterNodeError(node: unknown): string | null {
	if (node === null || node === undefined || typeof node === "string") return null;
	if (Array.isArray(node)) {
		for (const child of node) {
			const error = filterNodeError(child);
			if (error) return error;
		}
		return null;
	}
	if (typeof node !== "object") return `a filter condition must be text, not ${typeof node === "number" ? "a number" : typeof node}`;
	const keys = Object.keys(node);
	if (keys.length === 0) return null; // `filters: {}` — no constraint, like a missing filter
	if (keys.length !== 1 || !["and", "or", "not"].includes(keys[0])) {
		const shown = keys.length === 0 ? "an empty group" : `"${keys.join('", "')}"`;
		return `its filters use ${shown} where "and", "or" or "not" was expected`;
	}
	const record = node as Record<string, unknown>;
	const key = keys[0];
	if (key === "not") return filterNodeError(record.not);
	if (record[key] === null || record[key] === undefined) return null; // `and:` with no items: no constraint
	if (!Array.isArray(record[key])) return `its "${key}" filter must be a list of conditions`;
	return filterNodeError(record[key]);
}

/** Combine two filter nodes with AND, dropping empties. */
export function andFilters(a: FilterNode, b: FilterNode): FilterNode {
	const parts: FilterNode[] = [];
	if (a !== null && a !== undefined && a !== "") parts.push(a);
	if (b !== null && b !== undefined && b !== "") parts.push(b);
	if (parts.length === 0) return null;
	if (parts.length === 1) return parts[0];
	return { and: parts };
}

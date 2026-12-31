/**
 * A small, safe expression engine — no `eval`, no `Function` constructor.
 *
 * It powers three of the plugin's premium capabilities from one place:
 *   - formulas      (computed columns, e.g. `done / total`)
 *   - roll-ups      (aggregations feed on evaluated expressions)
 *   - saved filters (a filter is just an expression that returns a boolean)
 *
 * Grammar (lowest→highest precedence):
 *   ternary   a ? b : c
 *   or        a || b
 *   and       a && b
 *   equality  a == b   a != b
 *   compare   a < b  a <= b  a > b  a >= b
 *   additive  a + b   a - b
 *   multiply  a * b   a / b   a % b
 *   unary     !a      -a
 *   primary   number | string | true | false | null | ident(.ident)* | fn(args) | ( expr )
 *
 * Arbitrary frontmatter keys (spaces, dashes) are reachable via `prop("key name")`.
 *
 * Obsidian's own `.base` syntax is accepted too: `note.status` and
 * `formula.total` are resolved by the row scope (see `model/row.ts`), and the
 * `file.inFolder()` / `file.hasTag()` / `file.hasLink()` / `file.hasProperty()`
 * methods are implemented here (FILE_METHODS).
 */

export type Value = number | string | boolean | null | Value[] | Date;

export interface EvalScope {
	/** Resolve a (possibly dotted) identifier such as `status` or `file.name`. */
	get(name: string): unknown;
}

// ---- AST -------------------------------------------------------------------

type Node =
	| { t: "num"; v: number }
	| { t: "str"; v: string }
	| { t: "bool"; v: boolean }
	| { t: "null" }
	| { t: "ident"; name: string }
	| { t: "unary"; op: string; x: Node }
	| { t: "bin"; op: string; a: Node; b: Node }
	| { t: "ternary"; c: Node; a: Node; b: Node }
	| { t: "call"; name: string; args: Node[] };

export interface CompiledExpression {
	source: string;
	eval(scope: EvalScope): Value;
}

// ---- Tokenizer -------------------------------------------------------------

interface Token {
	type: "num" | "str" | "ident" | "op";
	value: string;
	pos: number;
}

const OPERATORS = [
	"===",
	"!==",
	"==",
	"!=",
	"<=",
	">=",
	"&&",
	"||",
	"<",
	">",
	"+",
	"-",
	"*",
	"/",
	"%",
	"!",
	"(",
	")",
	",",
	"?",
	":",
];

function tokenize(src: string): Token[] {
	const tokens: Token[] = [];
	let i = 0;
	while (i < src.length) {
		const ch = src[i];
		if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r") {
			i++;
			continue;
		}
		// String literal
		if (ch === '"' || ch === "'") {
			const quote = ch;
			let j = i + 1;
			let str = "";
			while (j < src.length && src[j] !== quote) {
				if (src[j] === "\\" && j + 1 < src.length) {
					const next = src[j + 1];
					str += next === "n" ? "\n" : next === "t" ? "\t" : next;
					j += 2;
					continue;
				}
				str += src[j];
				j++;
			}
			if (j >= src.length) throw new ExprError(`Unterminated string at ${i}`);
			tokens.push({ type: "str", value: str, pos: i });
			i = j + 1;
			continue;
		}
		// Number
		if (isDigit(ch) || (ch === "." && isDigit(src[i + 1] ?? ""))) {
			let j = i;
			while (j < src.length && (isDigit(src[j]) || src[j] === ".")) j++;
			const raw = src.slice(i, j);
			// A run like `1.2.3` used to become Number("1.2.3") = NaN — a silent NaN
			// token poisoning the whole expression. Reject a multi-dot run, but still
			// accept a lone trailing dot (`2.` → 2, valid in 1.10 and in JS).
			if (!/^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)) {
				throw new ExprError(`Malformed number '${raw}' at ${i}`);
			}
			tokens.push({ type: "num", value: raw, pos: i });
			i = j;
			continue;
		}
		// Identifier (allows dots for `file.name`)
		if (isIdentStart(ch)) {
			let j = i;
			while (j < src.length && isIdentPart(src[j])) j++;
			tokens.push({ type: "ident", value: src.slice(i, j), pos: i });
			i = j;
			continue;
		}
		// Operator (longest match first)
		const op = OPERATORS.find((o) => src.startsWith(o, i));
		if (op) {
			tokens.push({ type: "op", value: op, pos: i });
			i += op.length;
			continue;
		}
		throw new ExprError(`Unexpected character '${ch}' at ${i}`);
	}
	return tokens;
}

function isDigit(c: string): boolean {
	return c >= "0" && c <= "9";
}
function isIdentStart(c: string): boolean {
	return (c >= "a" && c <= "z") || (c >= "A" && c <= "Z") || c === "_" || c === "$";
}
function isIdentPart(c: string): boolean {
	return isIdentStart(c) || isDigit(c) || c === ".";
}

export class ExprError extends Error {}

// ---- Parser (recursive descent) --------------------------------------------

class Parser {
	private pos = 0;
	constructor(private tokens: Token[]) {}

	parse(): Node {
		if (this.tokens.length === 0) throw new ExprError("Empty expression");
		const node = this.ternary();
		if (this.pos < this.tokens.length) {
			throw new ExprError(`Unexpected token '${this.tokens[this.pos].value}'`);
		}
		return node;
	}

	private peek(): Token | undefined {
		return this.tokens[this.pos];
	}
	private eat(value?: string): Token {
		const tok = this.tokens[this.pos];
		if (!tok) throw new ExprError("Unexpected end of expression");
		if (value !== undefined && tok.value !== value) {
			throw new ExprError(`Expected '${value}' but got '${tok.value}'`);
		}
		this.pos++;
		return tok;
	}
	private isOp(value: string): boolean {
		const tok = this.peek();
		return !!tok && tok.type === "op" && tok.value === value;
	}

	private ternary(): Node {
		const cond = this.or();
		if (this.isOp("?")) {
			this.eat("?");
			const a = this.ternary();
			this.eat(":");
			const b = this.ternary();
			return { t: "ternary", c: cond, a, b };
		}
		return cond;
	}

	private binary(next: () => Node, ops: string[]): Node {
		let left = next();
		while (this.peek() && this.peek()!.type === "op" && ops.includes(this.peek()!.value)) {
			const op = this.eat().value;
			const right = next();
			left = { t: "bin", op, a: left, b: right };
		}
		return left;
	}

	private or(): Node {
		return this.binary(() => this.and(), ["||"]);
	}
	private and(): Node {
		return this.binary(() => this.equality(), ["&&"]);
	}
	private equality(): Node {
		return this.binary(() => this.compare(), ["==", "!=", "===", "!=="]);
	}
	private compare(): Node {
		return this.binary(() => this.additive(), ["<", "<=", ">", ">="]);
	}
	private additive(): Node {
		return this.binary(() => this.multiplicative(), ["+", "-"]);
	}
	private multiplicative(): Node {
		return this.binary(() => this.unary(), ["*", "/", "%"]);
	}

	private unary(): Node {
		if (this.isOp("!") || this.isOp("-")) {
			const op = this.eat().value;
			return { t: "unary", op, x: this.unary() };
		}
		return this.primary();
	}

	private primary(): Node {
		const tok = this.peek();
		if (!tok) throw new ExprError("Unexpected end of expression");

		if (tok.type === "num") {
			this.eat();
			return { t: "num", v: Number(tok.value) };
		}
		if (tok.type === "str") {
			this.eat();
			return { t: "str", v: tok.value };
		}
		if (this.isOp("(")) {
			this.eat("(");
			const node = this.ternary();
			this.eat(")");
			return node;
		}
		if (tok.type === "ident") {
			this.eat();
			if (tok.value === "true") return { t: "bool", v: true };
			if (tok.value === "false") return { t: "bool", v: false };
			if (tok.value === "null") return { t: "null" };
			// Function call?
			if (this.isOp("(")) {
				this.eat("(");
				const args: Node[] = [];
				if (!this.isOp(")")) {
					args.push(this.ternary());
					while (this.isOp(",")) {
						this.eat(",");
						args.push(this.ternary());
					}
				}
				this.eat(")");
				return { t: "call", name: tok.value, args };
			}
			return { t: "ident", name: tok.value };
		}
		throw new ExprError(`Unexpected token '${tok.value}'`);
	}
}

// ---- Evaluator -------------------------------------------------------------

export function toNumber(v: unknown): number {
	if (typeof v === "number") return v;
	if (typeof v === "boolean") return v ? 1 : 0;
	if (v instanceof Date) return v.getTime();
	if (typeof v === "string") {
		const n = parseFloat(v);
		return Number.isNaN(n) ? NaN : n;
	}
	return NaN;
}

/** Matches a string that is ENTIRELY a number (optionally signed/decimal). */
const STRICT_NUMERIC_RE = /^-?(?:\d+(?:\.\d+)?|\.\d+)$/;

/**
 * Coerce to a number ONLY when the value is genuinely numeric — a real number,
 * a boolean, a Date, or a string that is wholly a number. Unlike `toNumber`
 * (which uses parseFloat and happily reads `2026` out of `"2026-06-01"`), a
 * numeric-leading string like an ISO date or a semver returns NaN here, so
 * comparisons fall through to lexical order. This is what keeps `due >= "2026-06-01"`
 * and `due == today` correct: two different dates must not collapse to the same
 * leading number.
 */
export function strictNumber(v: unknown): number {
	if (typeof v === "number") return v;
	if (typeof v === "boolean") return v ? 1 : 0;
	if (v instanceof Date) return v.getTime();
	if (typeof v === "string") {
		const t = v.trim();
		return STRICT_NUMERIC_RE.test(t) ? Number(t) : NaN;
	}
	return NaN;
}

export function toBool(v: unknown): boolean {
	if (v === null || v === undefined) return false;
	if (typeof v === "boolean") return v;
	if (typeof v === "number") return v !== 0 && !Number.isNaN(v);
	if (typeof v === "string") {
		const t = v.trim().toLowerCase();
		return t.length > 0 && t !== "false" && t !== "no" && t !== "off" && t !== "0";
	}
	if (Array.isArray(v)) return v.length > 0;
	return true;
}

export function toStr(v: unknown): string {
	if (v === null || v === undefined) return "";
	if (typeof v === "string") return v;
	if (typeof v === "number" || typeof v === "boolean") return String(v);
	if (v instanceof Date) return v.toISOString();
	if (Array.isArray(v)) return v.map(toStr).join(", ");
	// A bare object never occurs for a real Value (Date/array are handled above),
	// but v is typed `unknown`; serialize instead of stringifying to "[object Object]".
	return JSON.stringify(v);
}

function isEmpty(v: unknown): boolean {
	if (v === null || v === undefined) return true;
	if (typeof v === "string") return v.trim().length === 0;
	if (Array.isArray(v)) return v.length === 0;
	return false;
}

function flatten(args: Value[]): Value[] {
	const out: Value[] = [];
	for (const a of args) {
		if (Array.isArray(a)) out.push(...flatten(a));
		else out.push(a);
	}
	return out;
}

function numeric(args: Value[]): number[] {
	return flatten(args)
		.map(arithNumber)
		.filter((n) => !Number.isNaN(n));
}

/** A string that starts with an ISO date — compared lexically, never by number. */
function looksDateLike(v: Value): boolean {
	return typeof v === "string" && /^\s*\d{4}-\d{2}-\d{2}/.test(v);
}

/**
 * A `date()` value is a FLOATING date-time: its UTC fields hold the wall-clock
 * date and time as written, whatever the machine's zone. `date("2026-06-01T09:00")`
 * is June 1st in Sydney and in Los Angeles alike. The old `new Date(str)`
 * parsed a date-only string as UTC midnight but a timed one as LOCAL time, and
 * the day was then read back in UTC, so a timed value landed on the wrong day
 * either side of UTC (`date(due) == "2026-06-01"` false in Sydney, `date(x) + 1`
 * skipping a day in Los Angeles).
 *
 * Only an INSTANT is converted through the local zone: an epoch-ms number
 * (`file.mtime`), a string carrying an explicit zone (`…Z`, `…+10:00`), or a
 * real `Date` object handed in by a scope. Its local wall clock is the day the
 * user would call it. Dates this engine made are already floating and are
 * marked (see {@link FLOATING}) so they are never converted twice.
 */
function floatingDate(v: Value): Date | null {
	if (v instanceof Date) return toFloating(v);
	if (typeof v === "number") return Number.isFinite(v) ? floatingFromInstant(new Date(v)) : null;
	if (typeof v !== "string") return null;
	const s = v.trim();
	if (s.length === 0) return null;
	const m = /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:[.,](\d{1,3})\d*)?)?)?$/.exec(s);
	if (m) {
		const parts = m.slice(1).map((p) => (p === undefined ? 0 : Number(p)));
		const ms = m[7] === undefined ? 0 : Number(m[7].padEnd(3, "0"));
		return utcDate(parts[0], parts[1] - 1, parts[2], parts[3], parts[4], parts[5], ms);
	}
	const d = new Date(s);
	return Number.isNaN(d.getTime()) ? null : floatingFromInstant(d);
}

/** A Date whose UTC fields are exactly these, or null for an impossible value
 * (`2026-02-31`, `25:00`) — Date.UTC would silently roll it into the next
 * month/day. setUTCFullYear avoids Date.UTC's two-digit-year remap. */
function utcDate(y: number, mo: number, d: number, h: number, mi: number, s: number, ms: number): Date | null {
	const out = new Date(0);
	out.setUTCFullYear(y, mo, d);
	out.setUTCHours(h, mi, s, ms);
	if (Number.isNaN(out.getTime())) return null;
	const ok =
		out.getUTCFullYear() === y &&
		out.getUTCMonth() === mo &&
		out.getUTCDate() === d &&
		out.getUTCHours() === h &&
		out.getUTCMinutes() === mi &&
		out.getUTCSeconds() === s;
	return ok ? markFloating(out) : null;
}

/**
 * The Dates this engine created: floating already (UTC fields = wall clock).
 * Every other Date reaching the engine (a scope value, a formula input from
 * elsewhere) is a real INSTANT and is converted from its LOCAL calendar fields
 * once, on the way in. Without the mark a floating date would be converted
 * again and drift by the zone offset every time it passed through a scope.
 */
const FLOATING = new WeakSet<Date>();

function markFloating(d: Date): Date {
	FLOATING.add(d);
	return d;
}

/** A Date as the engine's floating representation (see {@link floatingDate}). */
function toFloating(d: Date): Date | null {
	if (Number.isNaN(d.getTime())) return null;
	return FLOATING.has(d) ? d : floatingFromInstant(d);
}

function floatingFromInstant(d: Date): Date | null {
	if (Number.isNaN(d.getTime())) return null;
	return utcDate(
		d.getFullYear(),
		d.getMonth(),
		d.getDate(),
		d.getHours(),
		d.getMinutes(),
		d.getSeconds(),
		d.getMilliseconds()
	);
}

/** An epoch-ms number (`file.mtime`, `file.ctime`) compared with a date reads
 * as the floating date of that instant; otherwise the value is unchanged. A
 * number compared with a NON-date keeps its numeric meaning. */
function epochAsDate(v: Value, other: Value): Value {
	if (typeof v !== "number" || !(other instanceof Date || looksDateLike(other))) return v;
	return floatingDate(v) ?? v;
}

/** Day number (days since epoch) of a date value — a `date()` Date instance
 * (floating, see {@link floatingDate}) or a date-like string's leading ISO
 * date — or null when it isn't a date. Time suffixes are ignored: arithmetic
 * works in whole days. */
function isoDayNumber(v: Value): number | null {
	if (v instanceof Date) return Number.isNaN(v.getTime()) ? null : Math.floor(v.getTime() / 86400000);
	if (typeof v !== "string") return null;
	const m = /^\s*(\d{4})-(\d{2})-(\d{2})/.exec(v);
	if (!m) return null;
	return Math.floor(Date.UTC(Number(m[1]), Number(m[2]) - 1, Number(m[3])) / 86400000);
}

/** ISO `YYYY-MM-DD` for a day number, or null when the day is out of Date's range
 * (guards against a `date ± huge` producing the literal string "NaN-NaN-NaN"). */
function isoFromDayNumber(day: number): string | null {
	if (!Number.isFinite(day)) return null;
	const d = new Date(day * 86400000);
	if (Number.isNaN(d.getTime())) return null;
	const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
	const dd = String(d.getUTCDate()).padStart(2, "0");
	return `${d.getUTCFullYear()}-${mm}-${dd}`;
}

/**
 * Number for the arithmetic operators `-`, `*`, `/`, `%`. Strict first (rejects
 * ISO dates and semvers so they never do garbage math), but — unlike equality —
 * a numeric value with a purely non-numeric unit suffix (`"60%"`, `"5 pts"`,
 * `"2.5h"`) still coerces, matching how `compare()` and roll-up aggregation
 * treat those values. A suffix containing a digit or dash (a date/semver) stays
 * rejected.
 */
export function arithNumber(v: Value): number {
	// A Date instance is NOT numeric for arithmetic/aggregation — strictNumber
	// would return its getTime() (epoch ms). Reject it here so `-date(x)`,
	// `date(x) * 2`, and a roll-up over a date() column all treat it as
	// non-numeric (the +/- shift and date compare handle Date operands via
	// isoDayNumber BEFORE reaching here).
	if (v instanceof Date) return NaN;
	const n = strictNumber(v);
	if (!Number.isNaN(n)) return n;
	if (typeof v === "string") {
		// Unit suffix: letters, %, °, or a currency symbol (\p{Sc}) — so "50%",
		// "5 pts", "2.5h", "5€", "10£" coerce, but a digit/dash suffix (date/semver) stays rejected.
		const m = /^\s*(-?(?:\d+(?:\.\d+)?|\.\d+))\s*[\p{L}%°\p{Sc}]+\.?\s*$/u.exec(v);
		if (m) return Number(m[1]);
	}
	return NaN;
}

/**
 * Ordinal comparison for `<`, `>`, `<=`, `>=`. Date-like strings compare
 * lexically (which is chronological for `YYYY-MM-DD`); any other pair that both
 * coerce to numbers — including numeric-with-unit strings like `"50%"` or
 * `"5 pts"` via {@link arithNumber} — compare numerically; otherwise lexically.
 */
function compare(a0: Value, b0: Value): number {
	const a = epochAsDate(a0, b0);
	const b = epochAsDate(b0, a0);
	// A date() instance compares by ISO day, never by its toString() form
	// ("...T00:00:00.000Z"), so date(due) < "2026-06-01" orders correctly.
	if (a instanceof Date && b instanceof Date) {
		// Two date() instances keep full ms precision so same-day, different-time
		// values still order (day-granularity would wrongly call them equal).
		const ta = a.getTime();
		const tb = b.getTime();
		if (!Number.isNaN(ta) && !Number.isNaN(tb)) return ta === tb ? 0 : ta < tb ? -1 : 1;
	}
	if (a instanceof Date || b instanceof Date) {
		const da = isoDayNumber(a);
		const db = isoDayNumber(b);
		if (da !== null && db !== null) return da === db ? 0 : da < db ? -1 : 1;
	}
	if (!looksDateLike(a) && !looksDateLike(b)) {
		// arithNumber, not the parseFloat-based toNumber: "10:30" vs "10:45",
		// "2026-05" vs "2026-06" or "1.2.3" vs "1.2.9" must not collapse to their
		// equal leading number. Unit strings ("50%", "5 pts") still coerce.
		const na = arithNumber(a);
		const nb = arithNumber(b);
		if (!Number.isNaN(na) && !Number.isNaN(nb)) return na === nb ? 0 : na < nb ? -1 : 1;
		// Numeric-LEADING strings ("9:30", "1.10.0", "3 - 5"): when the leading
		// numbers differ they still decide ("9:30" < "10:30", where lexical order
		// would be backwards). Only an equal leading number falls through to lexical.
		const pa = toNumber(a);
		const pb = toNumber(b);
		if (!Number.isNaN(pa) && !Number.isNaN(pb) && pa !== pb) return pa < pb ? -1 : 1;
	}
	const sa = toStr(a);
	const sb = toStr(b);
	return sa === sb ? 0 : sa < sb ? -1 : 1;
}

/**
 * Equality for `==` / `!=`. Uses STRICT numeric coercion, so a numeric-leading
 * string that isn't wholly a number (an ISO date, a semver, `"50%"`) only matches
 * by exact string — two different dates or versions are never equal, and
 * `date == today` is date-accurate rather than "same year".
 */
function looseEquals(a0: Value, b0: Value): boolean {
	if (a0 === null || b0 === null) return a0 === b0 || (isEmpty(a0) && isEmpty(b0));
	const a = epochAsDate(a0, b0);
	const b = epochAsDate(b0, a0);
	// A date() instance never string-equals a plain ISO date; compare by day.
	if (a instanceof Date && b instanceof Date) {
		const ta = a.getTime();
		const tb = b.getTime();
		if (!Number.isNaN(ta) && !Number.isNaN(tb)) return ta === tb;
	}
	if (a instanceof Date || b instanceof Date) {
		const da = isoDayNumber(a);
		const db = isoDayNumber(b);
		if (da !== null && db !== null) return da === db;
	}
	const na = strictNumber(a);
	const nb = strictNumber(b);
	if (!Number.isNaN(na) && !Number.isNaN(nb)) return na === nb;
	return toStr(a) === toStr(b);
}

type BuiltIn = (args: Value[]) => Value;

const BUILTINS: Record<string, BuiltIn> = {
	sum: (a) => numeric(a).reduce((s, n) => s + n, 0),
	avg: (a) => {
		const nums = numeric(a);
		return nums.length ? nums.reduce((s, n) => s + n, 0) / nums.length : 0;
	},
	min: (a) => {
		const nums = numeric(a);
		return nums.length ? nums.reduce((m, n) => (n < m ? n : m)) : null;
	},
	max: (a) => {
		const nums = numeric(a);
		return nums.length ? nums.reduce((m, n) => (n > m ? n : m)) : null;
	},
	count: (a) => flatten(a).filter((v) => !isEmpty(v)).length,
	round: (a) => {
		const n = toNumber(a[0]);
		const rawDigits = a[1] !== undefined ? Math.floor(toNumber(a[1])) : 0;
		const digits = Number.isNaN(rawDigits) ? 0 : Math.min(100, Math.max(0, rawDigits));
		const f = Math.pow(10, digits);
		if (Number.isNaN(n)) return null;
		const r = Math.round(n * f) / f;
		return Number.isFinite(r) ? r : null;
	},
	floor: (a) => (Number.isNaN(toNumber(a[0])) ? null : Math.floor(toNumber(a[0]))),
	ceil: (a) => (Number.isNaN(toNumber(a[0])) ? null : Math.ceil(toNumber(a[0]))),
	abs: (a) => (Number.isNaN(toNumber(a[0])) ? null : Math.abs(toNumber(a[0]))),
	sqrt: (a) => {
		const n = toNumber(a[0]);
		return Number.isNaN(n) || n < 0 ? null : Math.sqrt(n);
	},
	length: (a) => {
		const v = a[0];
		if (Array.isArray(v)) return v.length;
		return toStr(v).length;
	},
	lower: (a) => toStr(a[0]).toLowerCase(),
	upper: (a) => toStr(a[0]).toUpperCase(),
	trim: (a) => toStr(a[0]).trim(),
	contains: (a) => {
		const hay = a[0];
		if (Array.isArray(hay)) return hay.some((x) => looseEquals(x, a[1]));
		return toStr(hay).toLowerCase().includes(toStr(a[1]).toLowerCase());
	},
	startswith: (a) => toStr(a[0]).toLowerCase().startsWith(toStr(a[1]).toLowerCase()),
	// `hastag(file.tags, "project")` — true for `#project` AND for any nested
	// `#project/alpha`, which is what Dataview's `FROM #project` means. Plain
	// `contains()` can't express that: it matches tags exactly.
	hastag: (a) => {
		const needle = toStr(a[1]).replace(/^#/, "").toLowerCase();
		if (needle.length === 0) return false;
		const tags = Array.isArray(a[0]) ? a[0] : [a[0]];
		return tags.some((t) => {
			const tag = toStr(t).replace(/^#/, "").toLowerCase();
			return tag === needle || tag.startsWith(`${needle}/`);
		});
	},
	endswith: (a) => toStr(a[0]).toLowerCase().endsWith(toStr(a[1]).toLowerCase()),
	empty: (a) => isEmpty(a[0]),
	notempty: (a) => !isEmpty(a[0]),
	number: (a) => {
		const n = toNumber(a[0]);
		return Number.isNaN(n) ? null : n;
	},
	string: (a) => toStr(a[0]),
	concat: (a) => a.map(toStr).join(""),
	join: (a) => flatten([a[0]]).map(toStr).join(a[1] !== undefined ? toStr(a[1]) : ", "),
	default: (a) => (isEmpty(a[0]) ? a[1] ?? null : a[0]),
	list: (a) => a,
	// A finite number is epoch ms (`date(file.mtime)`); see floatingDate for why
	// the result is zone-independent.
	date: (a) => floatingDate(a[0] ?? null),
	datediff: (a) => {
		const d1 = floatingDate(a[0] ?? null);
		const d2 = floatingDate(a[1] ?? null);
		if (!d1 || !d2) return null;
		return Math.round((d1.getTime() - d2.getTime()) / 86400000);
	},
	// today() → the LOCAL calendar date as an ISO `YYYY-MM-DD` string, so relative
	// filters/formulas/color-rules like `due < today()` work. Evaluated at eval time
	// (the compiled-expression cache holds the AST, not the value), so it stays current.
	today: () => {
		const d = new Date();
		const mm = String(d.getMonth() + 1).padStart(2, "0");
		const dd = String(d.getDate()).padStart(2, "0");
		return `${d.getFullYear()}-${mm}-${dd}`;
	},
	// now() → the current LOCAL date and time as a floating date (Obsidian's
	// `.base` clock: `file.mtime > now() - "1 week"`).
	now: () => floatingFromInstant(new Date()),
};

function evalNode(node: Node, scope: EvalScope): Value {
	switch (node.t) {
		case "num":
			return node.v;
		case "str":
			return node.v;
		case "bool":
			return node.v;
		case "null":
			return null;
		case "ident": {
			const v = scope.get(node.name);
			return normalizeValue(v);
		}
		case "unary": {
			if (node.op === "!") return !toBool(evalNode(node.x, scope));
			// Strict (unit-tolerant) coercion. The old lenient parseFloat read
			// `-"2026-06-01"` as -2026 and `-"1.9.0"` as -1.9 — the same garbage the
			// 1.11 binary-operator rewrite fixed but never applied to unary minus.
			// arithNumber rejects dates/semvers yet keeps `-"5 pts"` = -5.
			const n = arithNumber(evalNode(node.x, scope));
			return Number.isNaN(n) ? null : -n;
		}
		case "ternary":
			return toBool(evalNode(node.c, scope)) ? evalNode(node.a, scope) : evalNode(node.b, scope);
		case "bin":
			return evalBinary(node, scope);
		case "call":
			return evalCall(node, scope);
	}
}

function evalBinary(node: Extract<Node, { t: "bin" }>, scope: EvalScope): Value {
	// Short-circuit logical operators.
	if (node.op === "&&") {
		return toBool(evalNode(node.a, scope)) ? toBool(evalNode(node.b, scope)) : false;
	}
	if (node.op === "||") {
		const a = evalNode(node.a, scope);
		return toBool(a) ? true : toBool(evalNode(node.b, scope));
	}

	const a = evalNode(node.a, scope);
	const b = evalNode(node.b, scope);
	// A missing value is NOT ORDERED against anything: all four comparisons are
	// false. It used to compare as "", which sorts before every date, so
	// `due < today()` matched every undated note (an "Overdue" filter listing
	// all of them, a color rule painting every undated card red).
	if ((node.op === "<" || node.op === "<=" || node.op === ">" || node.op === ">=") && (isEmpty(a) || isEmpty(b))) {
		return false;
	}
	switch (node.op) {
		case "==":
		case "===":
			return looseEquals(a, b);
		case "!=":
		case "!==":
			return !looseEquals(a, b);
		case "<":
			return compare(a, b) < 0;
		case "<=":
			return compare(a, b) <= 0;
		case ">":
			return compare(a, b) > 0;
		case ">=":
			return compare(a, b) >= 0;
		case "+": {
			// A date plus a duration string (`date(due) + "3 days"`), either order.
			// (Not `??`: a null shift is an answer — an impossible date — not "n/a".)
			let later = shiftByDuration(a, b, 1);
			if (later === undefined) later = shiftByDuration(b, a, 1);
			if (later !== undefined) return later;
			// Date arithmetic FIRST: a Date operand's getTime() must never reach
			// strictNumber below, or `date(x) + 7` would add 7 milliseconds instead
			// of shifting 7 days. Only a REAL number operand shifts; a numeric STRING
			// still concatenates so composite keys like `due + sprintId` keep meaning.
			const da = isoDayNumber(a);
			const db = isoDayNumber(b);
			if (da !== null || db !== null) {
				if (da !== null && typeof b === "number") return Number.isInteger(b) ? isoFromDayNumber(da + b) : null;
				if (db !== null && typeof a === "number") return Number.isInteger(a) ? isoFromDayNumber(db + a) : null;
				// date + date, or date + non-number: no numeric meaning -> concat.
				return toStr(a) + toStr(b);
			}
			// Numeric add only when both sides are genuinely numeric, else concat.
			const na = strictNumber(a);
			const nb = strictNumber(b);
			if (!Number.isNaN(na) && !Number.isNaN(nb)) return na + nb;
			return toStr(a) + toStr(b);
		}
		case "-": {
			// A date minus a duration string (`now() - "1 week"`).
			const earlier = shiftByDuration(a, b, -1);
			if (earlier !== undefined) return earlier;
			// Date math first: date − date = whole-day difference, date − N days = the
			// earlier date (N must be a real integer number). Everything else needs
			// both sides numeric via arithNumber — the old lenient parseFloat read
			// `"2026-06-01" - 7` as 2026−7 = 2019 and `"1.4.0" / 2` as 0.7, feeding
			// silent garbage into formulas and filters.
			const da = isoDayNumber(a);
			if (da !== null) {
				const db = isoDayNumber(b);
				if (db !== null) return da - db;
				if (typeof b === "number") return Number.isInteger(b) ? isoFromDayNumber(da - b) : null;
				return null;
			}
			return strictArith(a, b, (x, y) => x - y);
		}
		case "*":
			return strictArith(a, b, (x, y) => x * y);
		case "/":
			return strictArith(a, b, (x, y) => x / y);
		case "%":
			return strictArith(a, b, (x, y) => x % y);
	}
	return null;
}

/** `"1 week"`, `"3 days"`, `"-2 hours"` — Obsidian's duration strings. The
 * WHOLE string must be one: a number (optionally negative) and a unit. Text
 * that merely ends in a unit (`" days"`, `"overdue 3 days"`) is a string, and
 * `due + " days"` stays concatenation. */
const DURATION_RE = /^\s*(-?\d+(?:\.\d+)?)\s*(minute|hour|day|week|month|year)s?\s*$/i;

const DURATION_MS: Record<string, number> = { minute: 60000, hour: 3600000, day: 86400000, week: 604800000 };

/**
 * `date ± duration`: the floating date shifted by the duration (a Date, so
 * hours and minutes survive), null when the shift is impossible, or undefined
 * when `date` isn't a date or `duration` isn't a duration string (the caller's
 * ordinary arithmetic applies). Months and years move the calendar fields and
 * clamp to the month's last day (Jan 31 + 1 month = Feb 28/29).
 */
function shiftByDuration(date: Value, duration: Value, sign: 1 | -1): Value | undefined {
	if (typeof duration !== "string") return undefined;
	const m = DURATION_RE.exec(duration);
	if (!m) return undefined;
	if (!(date instanceof Date) && !looksDateLike(date)) return undefined;
	const base = floatingDate(date);
	if (!base) return null;
	const n = sign * Number(m[1]);
	const unit = m[2].toLowerCase();
	if (hasOwnKey(DURATION_MS, unit)) {
		const t = base.getTime() + n * DURATION_MS[unit];
		return Number.isFinite(t) && !Number.isNaN(new Date(t).getTime()) ? markFloating(new Date(t)) : null;
	}
	if (!Number.isInteger(n)) return null;
	const months = unit === "year" ? n * 12 : n;
	const total = base.getUTCFullYear() * 12 + base.getUTCMonth() + months;
	const y = Math.floor(total / 12);
	const mo = total - y * 12;
	const lastDay = new Date(Date.UTC(2000, mo + 1, 0)).getUTCDate();
	const day = Math.min(base.getUTCDate(), mo === 1 ? daysInFebruary(y) : lastDay);
	return utcDate(y, mo, day, base.getUTCHours(), base.getUTCMinutes(), base.getUTCSeconds(), base.getUTCMilliseconds());
}

function daysInFebruary(y: number): number {
	return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0 ? 29 : 28;
}

/**
 * Methods on a value, as Obsidian's `.base` syntax writes them:
 * `status.contains("x")`, `tags.isEmpty()`, `file.name.startsWith("2026")`.
 * Identifiers may contain dots, so `a.b.contains(y)` is the method `contains`
 * applied to the value of `a.b`. String matching is case-sensitive, as in
 * Obsidian (the function forms `contains()` / `startswith()` stay
 * case-insensitive, as they always were).
 */
const VALUE_METHODS: Record<string, (receiver: Value, args: Value[]) => Value> = {
	contains: (r, a) => {
		if (Array.isArray(r)) return r.some((x) => looseEquals(x, a[0] ?? null));
		if (r === null) return false;
		return toStr(r).includes(toStr(a[0] ?? null));
	},
	isempty: (r) => isEmpty(r),
	startswith: (r, a) => r !== null && toStr(r).startsWith(toStr(a[0] ?? null)),
	endswith: (r, a) => r !== null && toStr(r).endsWith(toStr(a[0] ?? null)),
	lower: (r) => toStr(r).toLowerCase(),
	upper: (r) => toStr(r).toUpperCase(),
};

/** How a call node resolves: a special form, a `file.*` method, a value
 * method on a dotted receiver, a built-in function — or nothing (null). */
function callKind(name: string): "special" | "file" | "method" | "builtin" | null {
	const lower = name.toLowerCase();
	if (lower === "if" || lower === "prop") return "special";
	// The `file.*` methods keep priority: `file.hasTag(x)` is never "hasTag of file".
	if (lower.startsWith("file.") && hasOwnKey(FILE_METHODS, lower.slice(5))) return "file";
	const dot = name.lastIndexOf(".");
	if (dot > 0) return hasOwnKey(VALUE_METHODS, lower.slice(dot + 1)) ? "method" : null;
	return hasOwnKey(BUILTINS, lower) ? "builtin" : null;
}

function evalCall(node: Extract<Node, { t: "call" }>, scope: EvalScope): Value {
	const name = node.name.toLowerCase();
	// `if` and `prop` are special forms.
	if (name === "if") {
		return toBool(evalNode(node.args[0], scope))
			? evalNode(node.args[1], scope)
			: node.args[2] !== undefined
				? evalNode(node.args[2], scope)
				: null;
	}
	if (name === "prop") {
		const key = toStr(evalNode(node.args[0], scope));
		return normalizeValue(scope.get(key));
	}
	// Own keys only: `BUILTINS["constructor"]` is Object itself, so
	// `constructor(1)` used to "work" and return [1].
	const kind = callKind(node.name);
	if (kind === "file") {
		return FILE_METHODS[name.slice(5)](
			node.args.map((a) => evalNode(a, scope)),
			scope
		);
	}
	if (kind === "method") {
		const dot = node.name.lastIndexOf(".");
		// The receiver keeps its own spelling: property names are case-sensitive.
		const receiver = normalizeValue(scope.get(node.name.slice(0, dot)));
		return VALUE_METHODS[name.slice(dot + 1)](
			receiver,
			node.args.map((a) => evalNode(a, scope))
		);
	}
	if (kind !== "builtin") throw new ExprError(`Unknown function '${node.name}'`);
	const fn = BUILTINS[name];
	const args = node.args.map((a) => evalNode(a, scope));
	return fn(args);
}

/** A link target reduced to a comparable name: `[[Folder/Note|alias]]`,
 * `Folder/Note.md` and `note#Heading` all become `folder/note`. */
function linkKey(v: Value): string {
	let s = toStr(v).trim();
	const wiki = /^!?\[\[([^\]]*)\]\]$/.exec(s);
	if (wiki) s = wiki[1];
	s = s.split("|")[0].split("#")[0].trim();
	return s.replace(/\.md$/i, "").toLowerCase();
}

/**
 * The `file.*` methods Obsidian writes into a `.base` file's filters
 * (`file.inFolder("Projects")`, `file.hasTag("x")`, …). They read the row's own
 * computed `file.*` properties through the scope. Without them every such
 * filter threw "unknown function", evaluated to null, and emptied the view.
 */
const FILE_METHODS: Record<string, (args: Value[], scope: EvalScope) => Value> = {
	// In the folder or any folder below it. `""` / `"/"` is the vault root.
	infolder: (a, scope) => {
		const target = toStr(a[0] ?? null).trim().replace(/^\/+|\/+$/g, "");
		const folder = toStr(normalizeValue(scope.get("file.folder"))).replace(/^\/+|\/+$/g, "");
		if (target.length === 0) return true;
		return folder === target || folder.startsWith(`${target}/`);
	},
	// Any of the given tags, nested tags included (`#project` matches `#project/a`).
	hastag: (a, scope) => {
		const tags = normalizeValue(scope.get("file.tags"));
		return a.some((t) => BUILTINS.hastag([tags, t]) === true);
	},
	// Links TO the target (by path or basename). Needs the link graph; with it
	// off there are no outlinks and this is false.
	haslink: (a, scope) => {
		const target = linkKey(a[0] ?? null);
		if (target.length === 0) return false;
		const raw = normalizeValue(scope.get("file.outlinks"));
		const links = Array.isArray(raw) ? raw : raw === null ? [] : [raw];
		return links.some((l) => {
			const key = linkKey(l);
			return key === target || key.split("/").pop() === target;
		});
	},
	// The note sets this property (to any value, empty included).
	hasproperty: (a, scope) => {
		const key = toStr(a[0] ?? null).trim();
		return key.length > 0 && scope.get(`note.${key}`) !== undefined;
	},
};

function hasOwnKey(obj: object, key: string): boolean {
	return Object.prototype.hasOwnProperty.call(obj, key);
}

function safeArith(n: number): Value {
	return Number.isFinite(n) ? n : null;
}

/** Arithmetic coercion: null unless both sides are numeric via arithNumber
 * (strict, but tolerant of a pure unit suffix like `"60%"`). Division by zero /
 * NaN / Infinity all collapse to null via safeArith. */
function strictArith(a: Value, b: Value, op: (x: number, y: number) => number): Value {
	const na = arithNumber(a);
	const nb = arithNumber(b);
	if (Number.isNaN(na) || Number.isNaN(nb)) return null;
	return safeArith(op(na, nb));
}

function normalizeValue(v: unknown): Value {
	if (v === undefined) return null;
	if (v === null || typeof v === "number" || typeof v === "string" || typeof v === "boolean") {
		return v;
	}
	// A real Date from a scope is an instant; read it as the local calendar day
	// and time it stands for, so `date(due) == "2026-06-01"` holds in Sydney too.
	if (v instanceof Date) return toFloating(v);
	if (Array.isArray(v)) return v.map(normalizeValue);
	// Objects (e.g. nested frontmatter) collapse to their string form.
	return toStr(v);
}

// ---- Public API + cache ----------------------------------------------------

const CACHE = new Map<string, CompiledExpression>();
/** Each compiled expression's AST, for the static checks in {@link expressionError}. */
const ASTS = new WeakMap<CompiledExpression, Node>();
/** Sources that failed to parse, with the error. Cached like successes: a
 * broken saved filter used to be re-tokenized and re-thrown once per row on
 * every render. */
const FAILED = new Map<string, ExprError>();

export function compileExpression(source: string): CompiledExpression {
	const cached = CACHE.get(source);
	if (cached) return cached;
	const failed = FAILED.get(source);
	if (failed) throw failed;
	let ast: ReturnType<Parser["parse"]>;
	try {
		ast = new Parser(tokenize(source)).parse();
	} catch (err) {
		const error = err instanceof ExprError ? err : new ExprError(String(err));
		if (FAILED.size > 500) FAILED.clear();
		FAILED.set(source, error);
		throw error;
	}
	const compiled: CompiledExpression = {
		source,
		eval(scope: EvalScope): Value {
			return evalNode(ast, scope);
		},
	};
	ASTS.set(compiled, ast);
	if (CACHE.size > 500) CACHE.clear();
	CACHE.set(source, compiled);
	return compiled;
}

/** The first call in `node` naming no function or method, or null. An unknown
 * function only throws when it is evaluated (and evaluateSafe turns that into
 * null), so a filter calling one parses fine and quietly matches nothing. */
function unknownCall(node: Node): string | null {
	switch (node.t) {
		case "call": {
			if (callKind(node.name) === null) return node.name;
			for (const arg of node.args) {
				const bad = unknownCall(arg);
				if (bad !== null) return bad;
			}
			return null;
		}
		case "unary":
			return unknownCall(node.x);
		case "bin":
			return unknownCall(node.a) ?? unknownCall(node.b);
		case "ternary":
			return unknownCall(node.c) ?? unknownCall(node.a) ?? unknownCall(node.b);
		default:
			return null;
	}
}

/**
 * Why `source` will not compile, or null when it does. For telling the user
 * about a broken filter or formula, which otherwise evaluates to null and
 * quietly empties the view.
 */
export function expressionError(source: string): string | null {
	if (!source.trim()) return null;
	let compiled: CompiledExpression;
	try {
		compiled = compileExpression(source);
	} catch (err) {
		return err instanceof Error ? err.message : String(err);
	}
	const ast = ASTS.get(compiled);
	const bad = ast ? unknownCall(ast) : null;
	return bad === null ? null : `Unknown function '${bad}'`;
}

/** Evaluate `source` against `scope`, returning `null` on any parse/eval error. */
export function evaluateSafe(source: string, scope: EvalScope): Value {
	try {
		return compileExpression(source).eval(scope);
	} catch {
		return null;
	}
}

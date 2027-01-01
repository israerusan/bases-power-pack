// Regression tests for the 1.30.x query/engine hardening pass (engine, row
// scopes, task parsing, DQL converter, hierarchy, Gantt, body index).
import assert from "assert";
import { spawnSync } from "child_process";
import fs from "fs";
import os from "os";
import path from "path";
import { build } from "esbuild";

const root = path.resolve(new URL("..", import.meta.url).pathname.replace(/^\/(.:\/)/, "$1"));
const outfile = path.join(os.tmpdir(), `bpp-query-hardening-${Date.now()}.mjs`);

await build({
	stdin: {
		contents: `
			export * as expr from "./src/engine/expression.ts";
			export * as filter from "./src/query/filter.ts";
			export * as gantt from "./src/query/gantt.ts";
			export * as hierarchy from "./src/query/hierarchy.ts";
			export * as rowmod from "./src/model/row.ts";
			export * as taskRow from "./src/model/taskRow.ts";
			export * as inlineFields from "./src/query/inlineFields.ts";
			export * as tasks from "./src/query/tasks.ts";
			export * as dql from "./src/query/dql.ts";
			export * as bodyIndex from "./src/bases/bodyIndex.ts";
			export * as base from "./src/bases/baseDefinition.ts";
		`,
		resolveDir: root,
		loader: "ts",
	},
	bundle: true,
	platform: "node",
	format: "esm",
	target: "es2018",
	outfile,
	// bodyIndex imports Obsidian types only; stub the module so the bundle loads.
	plugins: [
		{
			name: "obsidian-stub",
			setup(b) {
				b.onResolve({ filter: /^obsidian$/ }, () => ({ path: "obsidian", namespace: "stub" }));
				b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({ contents: "export class TFile {} export class App {}", loader: "js" }));
			},
		},
	],
});

const bundleUrl = `file://${outfile.replace(/\\/g, "/")}`;
const { expr, filter, gantt, hierarchy, rowmod, taskRow, inlineFields, tasks, dql, bodyIndex, base } = await import(bundleUrl);

function note(over = {}) {
	return {
		path: "Projects/Alpha/Plan.md",
		name: "Plan",
		folder: "Projects/Alpha",
		ext: "md",
		tags: ["project/alpha"],
		ctime: 0,
		mtime: 0,
		size: 10,
		frontmatter: {},
		...over,
	};
}
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);

// ---- B1: Obsidian .base syntax ---------------------------------------------
{
	const n = note({
		frontmatter: { status: "todo", total: 3 },
		links: { "file.outlinks": ["Areas/Target.md", "Target"] },
	});
	const formulas = { double: "total * 2", margin: "formula.double - 1" };
	const row = rowmod.makeRow(n, formulas);
	const f = (src) => filter.evaluateFilter(src, row.scope);
	assert.equal(f('file.inFolder("Projects")'), true, "B1: file.inFolder matches a parent folder");
	assert.equal(f('file.inFolder("Projects/Alpha")'), true, "B1: file.inFolder matches the folder itself");
	assert.equal(f('file.inFolder("Proj")'), false, "B1: file.inFolder is not a string prefix");
	assert.equal(f('file.inFolder("Other")'), false, "B1: file.inFolder rejects another folder");
	assert.equal(f('file.hasTag("project")'), true, "B1: file.hasTag matches a nested tag's parent");
	assert.equal(f('file.hasTag("x", "project/alpha")'), true, "B1: file.hasTag takes any of several tags");
	assert.equal(f('file.hasTag("x")'), false, "B1: file.hasTag rejects a missing tag");
	assert.equal(f('file.hasLink("Target")'), true, "B1: file.hasLink by basename");
	assert.equal(f('file.hasLink("[[Areas/Target]]")'), true, "B1: file.hasLink by wikilink path");
	assert.equal(f('file.hasLink("Nope")'), false, "B1: file.hasLink rejects an unlinked note");
	assert.equal(f('file.hasProperty("status")'), true, "B1: file.hasProperty sees a set property");
	assert.equal(f('file.hasProperty("owner")'), false, "B1: file.hasProperty rejects an absent one");
	assert.equal(f('note.status == "todo"'), true, "B1: note.X reads property X");
	assert.equal(f('status == "todo"'), true, "B1: the plain identifier syntax still works");
	assert.equal(f("formula.double > 5"), true, "B1: formula.X reads the formula X");
	assert.equal(row.scope.get("margin"), 5, "B1: a formula can reference formula.X");
	assert.equal(row.scope.get("formula.missing"), undefined, "B1: an unknown formula.X is undefined");
	assert.equal(expr.expressionError('file.inFolder("x")'), null, "B1: file.* methods compile");
	assert.equal(expr.evaluateSafe('file.bogus("x")', row.scope), null, "B1: an unknown file.* method still fails");
	// A real flat key spelled `note.x` still wins over the namespace.
	const flat = rowmod.makeRow(note({ frontmatter: { "note.kind": "flat", kind: "plain" } }));
	assert.equal(flat.scope.get("note.kind"), "flat", "B1: a literal `note.kind` key wins");
	// The write-side mapping views should use for the same names.
	assert.equal(rowmod.writableFieldKey("note.status"), "status", "B1: a note.X write targets X");
	assert.equal(rowmod.writableFieldKey("formula.double", formulas), null, "B1: formula.X is read-only");
	assert.equal(rowmod.writableFieldKey("double", formulas), null, "B1: a bare formula is read-only");
	assert.equal(rowmod.writableFieldKey("file.name"), null, "B1: file.* is read-only");
	assert.equal(rowmod.writableFieldKey("note.kind", {}, { "note.kind": 1 }), "note.kind", "B1: a literal note.kind key is written as-is");
	assert.equal(rowmod.writableFieldKey("status"), "status", "B1: a plain name is unchanged");
	// Task rows get the same namespaces.
	const n2 = note({ frontmatter: { status: "active" } });
	const [task] = tasks.parseTasks("- [ ] Ship it [owner:: Ana]", n2.path, n2.name);
	const trow = taskRow.makeTaskRow(n2, task, { who: "owner" });
	assert.equal(trow.scope.get("note.status"), "active", "B1: note.X on a task row");
	assert.equal(trow.scope.get("formula.who"), "Ana", "B1: formula.X on a task row");
	assert.equal(filter.evaluateFilter('file.inFolder("Projects")', trow.scope), true, "B1: file.inFolder on a task row");
}

// ---- B2: DQL `WHERE !…` ------------------------------------------------------
{
	const a = dql.convertDql("TASK WHERE !completed");
	assert.equal(a.filters, "!task.done", "B2: WHERE !x is a clause, not dropped");
	const b = dql.convertDql('LIST WHERE !contains(file.tags, "archive")');
	assert.equal(b.filters, '!contains(file.tags, "archive")', "B2: WHERE !fn(…) converts");
	const c = dql.convertDql('TABLE due FROM "Projects" WHERE !done');
	assert.ok(c.filters && Array.isArray(c.filters.and) && c.filters.and.length === 2, "B2: FROM and WHERE both survive");
	assert.equal(c.filters.and[1], "!done", "B2: the negated WHERE is kept");
	const d = dql.convertDql('TABLE x WHERE SORT = "manual"');
	assert.equal(d.filters, 'SORT == "manual"', "B2: a keyword used as an operand is still an operand");
	const e = dql.convertDql('TABLE x WHERE SORT != "manual"');
	assert.equal(e.filters, 'SORT != "manual"', "B2: `!=` after a keyword is still an operand");
}

// ---- B3: DQL TASK fields -----------------------------------------------------
{
	const done = dql.convertDql("TASK WHERE completed");
	assert.equal(done.filters, "task.done", "B3: completed → task.done");
	const text = dql.convertDql('TASK WHERE contains(text, "Review")');
	assert.equal(text.filters, 'contains(task.text, "Review")', "B3: text → task.text");
	const st = dql.convertDql('TASK WHERE status = "x"');
	assert.equal(st.filters, 'task.status == "x"', "B3: status → task.status");
	assert.ok(st.warnings.some((w) => /renamed/.test(w)), "B3: the rename is reported");
	const str = dql.convertDql('TASK WHERE contains(text, "completed")');
	assert.equal(str.filters, 'contains(task.text, "completed")', "B3: string contents are never rewritten");
	const unsup = dql.convertDql("TASK WHERE fullyCompleted");
	assert.equal(unsup.filters, null, "B3: a task field with no equivalent is dropped");
	assert.ok(unsup.errors.some((e) => /fullyCompleted/.test(e)), "B3: … and the drop is reported");
	const table = dql.convertDql('TABLE x WHERE status = "x"');
	assert.equal(table.filters, 'status == "x"', "B3: non-TASK queries keep field names");
	// The converted filters really select task rows.
	const n = note();
	const items = tasks.parseTasks("- [x] Review plan\n- [ ] Review budget\n- [ ] Ship", n.path, n.name);
	const rows = items.map((t) => taskRow.makeTaskRow(n, t));
	const pick = (src) => rows.filter((r) => filter.evaluateFilter(src, r.scope)).map((r) => r.name);
	assert.deepEqual(pick(done.filters), ["Review plan"], "B3: TASK WHERE completed selects the done task");
	assert.deepEqual(pick(text.filters), ["Review plan", "Review budget"], "B3: TASK WHERE contains(text…) selects");
	assert.deepEqual(pick(dql.convertDql("TASK WHERE !completed").filters), ["Review budget", "Ship"], "B2/B3: !completed");
}

// ---- B4: date() is zone-independent (checked under two non-UTC zones) -------
{
	const child = `
		const { expr } = await import(${JSON.stringify(bundleUrl)});
		const s = (data) => ({ get: (k) => data[k] });
		const morning = s({ due: "2026-06-01T09:00" });
		const night = s({ x: "2026-06-01T22:00" });
		const plain = s({ d: "2026-06-01" });
		const out = {
			offset: new Date(2026, 5, 1).getTimezoneOffset(),
			eqDay: expr.evaluateSafe('date(due) == "2026-06-01"', morning),
			ltDay: expr.evaluateSafe('date(due) < "2026-06-01"', morning),
			gtPrev: expr.evaluateSafe('date(due) > "2026-05-31"', morning),
			plus1: expr.evaluateSafe("date(due) + 1", morning),
			nightPlus1: expr.evaluateSafe("date(x) + 1", night),
			plainPlus1: expr.evaluateSafe("date(d) + 1", plain),
			plainMinus: expr.evaluateSafe('date(d) - "2026-05-25"', plain),
			diff: expr.evaluateSafe('datediff("2026-06-02", "2026-06-01T23:00")', plain),
			invalid: expr.evaluateSafe('date("2026-02-31")', plain),
		};
		console.log(JSON.stringify(out));
	`;
	for (const tz of ["Australia/Sydney", "America/Los_Angeles"]) {
		const res = spawnSync(process.execPath, ["--input-type=module", "-e", child], {
			env: { ...process.env, TZ: tz },
			encoding: "utf8",
		});
		assert.equal(res.status, 0, `B4 child (${tz}) failed: ${res.stderr}`);
		const r = JSON.parse(res.stdout.trim());
		assert.notEqual(r.offset, 0, `B4: the child really runs outside UTC (${tz})`);
		assert.equal(r.eqDay, true, `B4 ${tz}: date(due) == its written day`);
		assert.equal(r.ltDay, false, `B4 ${tz}: date(due) is not before its written day`);
		assert.equal(r.gtPrev, true, `B4 ${tz}: date(due) is after the previous day`);
		assert.equal(r.plus1, "2026-06-02", `B4 ${tz}: date(due) + 1 is the next day`);
		assert.equal(r.nightPlus1, "2026-06-02", `B4 ${tz}: a late time + 1 doesn't skip a day`);
		assert.equal(r.plainPlus1, "2026-06-02", `B4 ${tz}: a date-only value + 1`);
		assert.equal(r.plainMinus, 7, `B4 ${tz}: date − date in whole days`);
		assert.equal(r.diff, 0, `B4 ${tz}: datediff over one hour rounds to 0 days`);
		assert.equal(r.invalid, null, `B4 ${tz}: an impossible date is rejected`);
	}
}

// ---- B5: a missing value is not ordered --------------------------------------
{
	const s = (data) => ({ get: (k) => data[k] });
	const ev = (src, data) => expr.evaluateSafe(src, s(data));
	assert.equal(ev("due < today()", {}), false, "B5: missing due is not overdue");
	assert.equal(ev('due < "2026-06-01"', { due: "" }), false, "B5: empty due is not before a date");
	assert.equal(ev('due <= "2026-06-01"', { due: null }), false, "B5: null is not <=");
	assert.equal(ev('due > "2026-06-01"', {}), false, "B5: missing is not after either");
	assert.equal(ev("n < 5", {}), false, "B5: missing number is not < 5");
	assert.equal(ev('due < "2026-06-01"', { due: "2026-05-01" }), true, "B5: a real date still compares");
	assert.equal(ev("n < 5", { n: 3 }), true, "B5: a real number still compares");
	assert.equal(ev('due == ""', {}), true, "B5: equality with empty is unchanged");
}

// ---- B10: epoch-ms file.mtime vs dates ---------------------------------------
{
	const localNoon = new Date(2026, 5, 1, 12, 0, 0).getTime();
	const row = rowmod.makeRow(note({ mtime: localNoon, ctime: localNoon }));
	const ev = (src) => expr.evaluateSafe(src, row.scope);
	assert.ok(ev("date(file.mtime)") instanceof Date, "B10: date(epoch ms) is a date");
	assert.equal(ev('date(file.mtime) == "2026-06-01"'), true, "B10: date(file.mtime) is the local day");
	assert.equal(ev('file.mtime > "2020-01-01"'), true, "B10: epoch ms compares with an ISO date");
	assert.equal(ev('file.mtime < "2020-01-01"'), false, "B10: … in the right direction");
	assert.equal(ev('file.mtime == "2026-06-01"'), true, "B10: epoch ms equals its day");
	const now = rowmod.makeRow(note({ mtime: Date.now() }));
	assert.equal(expr.evaluateSafe("file.mtime >= today()", now.scope), true, "B10: the DQL `file.mtime >= date(today)` output works");
	assert.equal(expr.evaluateSafe("file.size > 5", row.scope), true, "B10: a number vs a number is unchanged");
}

// ---- B12 / #3: hierarchy cycles ----------------------------------------------
{
	const inp = (id, parentRef) => ({ id, name: id, parentRef, order: null, done: false });
	const forest = hierarchy.buildForest([inp("A", "B"), inp("B", "C"), inp("C", "B")]);
	const A = forest.byId.get("A");
	const B = forest.byId.get("B");
	const C = forest.byId.get("C");
	assert.equal(A.cycle, false, "B12: a node leading INTO a cycle is not itself a cycle");
	assert.equal(B.cycle && C.cycle, true, "B12: the cycle members are flagged");
	assert.ok(B.children.includes(A), "B12: A nests under its parent B");
	assert.ok(!forest.roots.includes(A), "B12: A is not pulled out as a root");
	const self = hierarchy.buildForest([inp("S", "S"), inp("K", "S")]);
	assert.equal(self.byId.get("S").cycle, true, "B12: a self-parent is a cycle");
	assert.equal(self.byId.get("K").cycle, false, "B12: its child is not");

	// #3: a deep valid chain — linear, no recursion overflow.
	const N = 30000;
	const chain = [];
	for (let i = 0; i < N; i++) chain.push(inp(`n${i}`, i === 0 ? null : `n${i - 1}`));
	const t0 = Date.now();
	const deep = hierarchy.buildForest(chain);
	const ms = Date.now() - t0;
	assert.equal(deep.roots.length, 1, "#3: one root");
	assert.equal(deep.roots[0].metrics.descendantCount, N - 1, "#3: rolls up the whole chain");
	assert.equal(deep.roots[0].metrics.leafTotal, 1, "#3: one leaf");
	assert.ok(ms < 3000, `#3: a ${N}-deep chain builds fast (${ms} ms)`);
	assert.ok(![...deep.byId.values()].some((n) => n.cycle), "#3: no false cycles");
}

// ---- #1: emoji metadata inside inline code -----------------------------------
{
	const [t] = tasks.parseTasks("- [ ] Document `📅 2026-01-01 x`", "a.md", "a");
	assert.equal(t.fields.due, undefined, "#1: a date inside code is not the due date");
	assert.ok(t.text.includes("📅 2026-01-01"), "#1: the code span stays in the display text");
	const [p] = tasks.parseTasks("- [ ] Use `⏫` to mark", "a.md", "a");
	assert.equal(p.fields.priority, undefined, "#1: a priority emoji inside code is prose");
	assert.ok(p.text.includes("⏫"), "#1: … and stays in the text");
	const src = "`📅 2026-01-01 x` x 📅 2026-02-02";
	assert.deepEqual(
		tasks.emojiSpans(src).map((s) => [s.value, s.start, s.end]),
		[["2026-02-02", src.lastIndexOf("📅"), src.length]],
		"#1: offsets stay true past a code span"
	);

	const ref = (data, line) => {
		const items = tasks.parseTasks(data, "a.md", "a");
		const it = items.find((x) => x.line === line);
		return { ref: tasks.parseTaskId(it.id), raw: it.raw };
	};
	// Real emoji after a code span: the real one is rewritten, the code is not.
	const crlf = "a\r\n- [ ] Doc `📅 2026-01-01 x` 📅 2026-02-02\r\nb";
	const r1 = ref(crlf, 1);
	const w1 = tasks.spliceTaskLine(crlf, r1.ref, [{ key: "due", value: "2026-03-03" }], r1.raw);
	assert.equal(w1.status, "written");
	assert.equal(w1.text, "a\r\n- [ ] Doc `📅 2026-01-01 x` 📅 2026-03-03\r\nb", "#1: only the real emoji moves, CRLF byte-exact");
	// Only a code-span emoji: the write appends a field and leaves the code alone.
	const lf = "- [ ] Document `📅 2026-01-01 x`\n";
	const r2 = ref(lf, 0);
	const w2 = tasks.spliceTaskLine(lf, r2.ref, [{ key: "due", value: "2026-03-03" }], r2.raw);
	assert.equal(w2.status, "written");
	assert.equal(w2.text, "- [ ] Document `📅 2026-01-01 x` [due:: 2026-03-03]\n", "#1: the code span is never rewritten");
	// Removing a priority leaves a code-span copy alone.
	const pr = "- [ ] Use `⏫` then ⏫";
	const r3 = ref(pr, 0);
	const w3 = tasks.spliceTaskLine(pr, r3.ref, [{ key: "priority", remove: true }], r3.raw);
	assert.equal(w3.text, "- [ ] Use `⏫` then", "#1: priority removal skips the code span");
	const w4 = tasks.spliceTaskLine(pr, r3.ref, [{ key: "priority", value: "low" }], r3.raw);
	assert.equal(w4.text, "- [ ] Use `⏫` then 🔽", "#1: priority rewrite skips the code span");
	// Undo of that write is the whole-line CAS swap.
	assert.equal(w4.inverse[0].key, tasks.TASK_LINE_SWAP, "#1: undo is still a line swap");
}

// ---- #4 / B non-blocking: prototype-sensitive field names --------------------
{
	const upper = tasks.readTaskFields("x [Constructor:: v]");
	assert.ok(has(upper, "constructor") && upper.constructor === "v", "#4: Constructor:: gets its lowercase alias");
	const lower = tasks.readTaskFields("x [constructor:: v]");
	assert.ok(has(lower, "constructor") && lower.constructor === "v", "#4: constructor:: is read at all");
	// (`__proto__::` itself can't occur: the key parser strips `_` decoration.)
	const aliases = inlineFields.addLowercaseAliases({ ToString: 1 });
	assert.ok(has(aliases, "tostring"), "#4: addLowercaseAliases checks own keys");
	const coll = inlineFields.collectInlineFields([{ key: "__proto__", value: "a", line: 0 }, { key: "__proto__", value: "b", line: 1 }]);
	assert.ok(has(coll, "__proto__"), "#4: a __proto__ key is stored as an own field");
	assert.deepEqual(coll.__proto__, ["a", "b"], "#4: … and a repeated one collects as a list");
	assert.equal(Object.getPrototypeOf(coll), Object.prototype, "#4: … without swapping the map's prototype");
	assert.equal(expr.evaluateSafe("constructor(1)", { get: () => undefined }), null, "#4: an inherited name is not a function");
	assert.equal(expr.evaluateSafe('file.constructor("x")', { get: () => undefined }), null, "#4: … nor a file.* method");
	const n = note();
	const [t] = tasks.parseTasks("- [ ] plain", n.path, n.name);
	const tr = taskRow.makeTaskRow(n, t);
	assert.equal(tr.scope.get("constructor"), undefined, "#4: task scope doesn't leak Object.prototype");
	assert.equal(tr.scope.get("toString"), undefined, "#4: … for any inherited name");
	const [t2] = tasks.parseTasks("- [ ] x [Constructor:: v]", n.path, n.name);
	assert.equal(taskRow.makeTaskRow(n, t2).scope.get("constructor"), "v", "#4: task scope finds the field");
}

// ---- #5: impossible Gantt dates ----------------------------------------------
{
	assert.equal(gantt.toDayNumber("2026-02-31"), null, "#5: Feb 31 is rejected");
	assert.equal(gantt.toDayNumber("2026-13-01"), null, "#5: month 13 is rejected");
	assert.equal(gantt.toDayNumber("2025-02-29"), null, "#5: Feb 29 in a non-leap year is rejected");
	assert.notEqual(gantt.toDayNumber("2024-02-29"), null, "#5: a real leap day is accepted");
	const m = gantt.buildGantt([{ id: "a", name: "a", start: "2026-02-31", end: null }]);
	assert.equal(m.skipped, 1, "#5: the bar is skipped, not placed on March 3rd");
	assert.equal(gantt.shiftIso("2026-02-31", 1), "2026-02-31", "#5: a drag can't write a rolled-over date");
}

// ---- #6: body index retries a failed read ------------------------------------
{
	globalThis.window = globalThis.window ?? { setTimeout: (fn, ms) => setTimeout(fn, ms) };
	const file = { path: "n.md", basename: "n", stat: { mtime: 1, size: 20 } };
	let fail = true;
	const app = {
		vault: {
			getMarkdownFiles: () => [file],
			cachedRead: async () => {
				if (fail) throw new Error("EBUSY");
				return "- [ ] task [due:: 2026-01-01]\nkey:: value\n";
			},
		},
	};
	const idx = new bodyIndex.BodyIndex(app);
	await idx.ensure();
	assert.equal(idx.get("n.md"), undefined, "#6: a failed read is not cached as an empty entry");
	assert.equal(idx.getReadFailures().get("n.md"), "EBUSY", "#6: the failure is recorded");
	fail = false;
	await idx.ensure();
	const entry = idx.get("n.md");
	assert.ok(entry, "#6: the next build retries the unchanged file");
	assert.equal(entry.tasks.length, 1, "#6: … and indexes its tasks");
	assert.equal(entry.inline.key, "value", "#6: … and its inline fields");
	assert.equal(idx.getReadFailures().has("n.md"), false, "#6: the failure clears on success");
	assert.equal(entry.mtime, 1, "#6: entries are still stamped with the pre-read stat");
}

// ---- Codex #4 (read side): case-insensitive frontmatter lookup ---------------
{
	const row = rowmod.makeRow(note({ frontmatter: { Status: "Todo" } }));
	assert.equal(row.scope.get("status"), "Todo", "codex#4: `status` reads `Status`");
	assert.equal(row.scope.get("note.status"), "Todo", "codex#4: note.status reads `Status`");
	assert.equal(filter.evaluateFilter('status == "Todo"', row.scope), true, "codex#4: a filter sees it");
	const both = rowmod.makeRow(note({ frontmatter: { Status: "A", status: "B" } }));
	assert.equal(both.scope.get("status"), "B", "codex#4: the exact key always wins");
	assert.equal(both.scope.get("Status"), "A", "codex#4: … in both directions");
	assert.equal(row.scope.get("constructor"), undefined, "codex#4: folding never reaches Object.prototype");
	const fm = rowmod.makeRow(note({ frontmatter: { Owner: "fm" }, inline: { owner: "inline" } }));
	assert.equal(fm.scope.get("owner"), "inline", "codex#4: an exact inline key beats a case-variant frontmatter key");
	assert.equal(fm.scope.get("OWNER"), "fm", "codex#4: among case variants, frontmatter outranks inline");
}

// =============================================================================
// Review round 2
// =============================================================================

// ---- R2.6: real Date objects keep their local calendar day -------------------
{
	const child = `
		const { expr } = await import(${JSON.stringify(bundleUrl)});
		const s = (data) => ({ get: (k) => data[k] });
		// Real Date INSTANTS, as a scope may hand them in: 09:00 and 23:00 local.
		const morning = s({ due: new Date(2026, 5, 1, 9, 0) });
		const night = s({ due: new Date(2026, 5, 1, 23, 0) });
		const ev = (src, sc) => expr.evaluateSafe(src, sc);
		const once = ev("date(due)", morning);
		const out = {
			offset: new Date(2026, 5, 1).getTimezoneOffset(),
			mEq: ev('date(due) == "2026-06-01"', morning),
			mBare: ev('due == "2026-06-01"', morning),
			mPlus: ev("date(due) + 1", morning),
			nEq: ev('date(due) == "2026-06-01"', night),
			nPlus: ev("date(due) + 1", night),
			nLt: ev('due < "2026-06-02"', night),
			// An engine-made (floating) date passed through a scope again is not
			// converted a second time.
			againEq: ev('x == "2026-06-01"', s({ x: once })),
			againPlus: ev("date(x) + 1", s({ x: once })),
			nested: ev('date(date(due)) == "2026-06-01"', night),
		};
		console.log(JSON.stringify(out));
	`;
	for (const tz of ["Australia/Sydney", "America/Los_Angeles"]) {
		const res = spawnSync(process.execPath, ["--input-type=module", "-e", child], { env: { ...process.env, TZ: tz }, encoding: "utf8" });
		assert.equal(res.status, 0, `R2.6 child (${tz}) failed: ${res.stderr}`);
		const r = JSON.parse(res.stdout.trim());
		assert.notEqual(r.offset, 0, `R2.6: the child really runs outside UTC (${tz})`);
		assert.equal(r.mEq, true, `R2.6 ${tz}: a 09:00 Date is its local day`);
		assert.equal(r.mBare, true, `R2.6 ${tz}: … read bare too`);
		assert.equal(r.mPlus, "2026-06-02", `R2.6 ${tz}: + 1 is the next local day`);
		assert.equal(r.nEq, true, `R2.6 ${tz}: a 23:00 Date is its local day`);
		assert.equal(r.nPlus, "2026-06-02", `R2.6 ${tz}: a late Date + 1`);
		assert.equal(r.nLt, true, `R2.6 ${tz}: a late Date is before the next day`);
		assert.equal(r.againEq, true, `R2.6 ${tz}: a floating date isn't converted twice`);
		assert.equal(r.againPlus, "2026-06-02", `R2.6 ${tz}: … in arithmetic either`);
		assert.equal(r.nested, true, `R2.6 ${tz}: date(date(x)) is stable`);
	}
}

// ---- R2.10: note.X on a task row reads the HOST note -------------------------
{
	const n = note({ frontmatter: { status: "Project" }, inline: { owner: "Ana", Status: "inline" } });
	const [t] = tasks.parseTasks("- [ ] Ship [status:: Task] [owner:: Bob]", n.path, n.name);
	const r = taskRow.makeTaskRow(n, t);
	assert.equal(r.scope.get("status"), "Task", "R2.10: the bare name prefers the task line");
	assert.equal(r.scope.get("note.status"), "Project", "R2.10: note.status is the note's frontmatter");
	assert.equal(r.scope.get("note.owner"), "Ana", "R2.10: … then the note's inline fields, never the task's");
	assert.equal(r.scope.get("note.STATUS"), "Project", "R2.10: case-insensitive, frontmatter first");
	assert.equal(filter.evaluateFilter('note.status == "Project"', r.scope), true, "R2.10: a filter sees the note's value");
	const bare = taskRow.makeTaskRow(note(), tasks.parseTasks("- [ ] x [status:: Task]", "a.md", "a")[0]);
	assert.equal(bare.scope.get("note.status"), undefined, "R2.10: a note without the property has none");
}

// ---- R2.11: Obsidian clock, method calls, durations, unknown functions -----
{
	const n = note({ frontmatter: { status: "todo", tags: ["x", "y"], empty: [], title: "Alpha Plan" }, mtime: Date.now(), name: "Plan" });
	const row = rowmod.makeRow(n);
	const ev = (src) => expr.evaluateSafe(src, row.scope);
	// (a) now()
	assert.ok(ev("now()") instanceof Date, "R2.11a: now() is a date");
	assert.equal(ev('now() > "2020-01-01"'), true, "R2.11a: now() compares with a date");
	assert.equal(expr.expressionError("now()"), null, "R2.11a: now() compiles");
	// (b) methods
	assert.equal(ev('file.name.contains("la")'), true, "R2.11b: string.contains");
	assert.equal(ev('file.name.contains("LA")'), false, "R2.11b: … case-sensitive, as Obsidian");
	assert.equal(ev('status.contains("to")'), true, "R2.11b: a property's method");
	assert.equal(ev('tags.contains("x")'), true, "R2.11b: list membership");
	assert.equal(ev('tags.contains("z")'), false);
	assert.equal(ev("empty.isEmpty()"), true, "R2.11b: isEmpty on []");
	assert.equal(ev("tags.isEmpty()"), false);
	assert.equal(ev("missing.isEmpty()"), true, "R2.11b: isEmpty on a missing value");
	assert.equal(ev('missing.contains("x")'), false);
	assert.equal(ev('title.startsWith("Alpha")'), true, "R2.11b: startsWith");
	assert.equal(ev('title.endsWith("Plan")'), true, "R2.11b: endsWith");
	assert.equal(ev("title.lower()"), "alpha plan", "R2.11b: lower");
	assert.equal(ev("title.upper()"), "ALPHA PLAN", "R2.11b: upper");
	assert.equal(ev('file.hasTag("project")'), true, "R2.11b: file.* methods keep priority");
	assert.equal(ev('!status.contains("done") && tags.contains("y")'), true, "R2.11b: methods inside an expression");
	// (c) date ± duration
	assert.equal(ev('file.mtime > now() - "1 week"'), true, "R2.11c: the CL3 filter matches a fresh note");
	assert.equal(ev('file.mtime < now() - "1 week"'), false);
	assert.equal(expr.evaluateSafe('date(due) + "3 days" == "2026-06-04"', { get: (k) => (k === "due" ? "2026-06-01" : undefined) }), true, "R2.11c: + days");
	const d = (src) => expr.evaluateSafe(src, { get: () => undefined });
	assert.equal(d('date("2026-01-31") + "1 month" == "2026-02-28"'), true, "R2.11c: a month clamps to the month's end");
	assert.equal(d('date("2024-02-29") + "1 year" == "2025-02-28"'), true, "R2.11c: years too");
	assert.equal(d('date("2026-06-01T09:00") + "2 hours" > date("2026-06-01T10:59")'), true, "R2.11c: hours keep the time");
	assert.equal(d('date("2026-06-01T09:00") - "30 minutes" < date("2026-06-01T09:00")'), true, "R2.11c: minutes");
	assert.equal(d('date("2026-06-08") - "1 week" == "2026-06-01"'), true, "R2.11c: weeks");
	assert.equal(d('"2026-06-01" + "2 weeks" == "2026-06-15"'), true, "R2.11c: an ISO string is a date too");
	assert.equal(d('"a" + "1 week"'), "a1 week", "R2.11c: a non-date still concatenates");
	assert.equal(d('date("2026-01-31") + "1.5 months"'), null, "R2.11c: a fractional month is refused");
	// (d) unknown functions are reported, not only parse errors
	assert.equal(expr.expressionError("bogus(1)"), "Unknown function 'bogus'", "R2.11d: an unknown function");
	assert.match(expr.expressionError('status == "x" && status.frobnicate()') ?? "", /frobnicate/, "R2.11d: an unknown method, nested");
	assert.match(expr.expressionError("if(x, nope(), 1)") ?? "", /nope/, "R2.11d: inside arguments");
	assert.equal(expr.expressionError('file.bogus("x")'), "Unknown function 'file.bogus'", "R2.11d: an unknown file.* method");
	assert.equal(expr.expressionError('x.contains("a") && file.inFolder("P") && sum(1, 2) > now()'), null, "R2.11d: known ones aren't");
	assert.deepEqual(base.collectExpressionErrors({ and: ['status == "x"', "missingFn(status)"] }).map((e) => e.source), ["missingFn(status)"], "R2.11d: base filters report it");
}

// ---- R2.12c: DQL TASK fields are case-insensitive -------------------------------
{
	assert.equal(dql.convertDql("TASK WHERE Completed").filters, "task.done", "R2.12c: Completed → task.done");
	assert.equal(dql.convertDql('TASK WHERE Text = "x"').filters, 'task.text == "x"', "R2.12c: Text → task.text");
	const u = dql.convertDql("TASK WHERE FullyCompleted");
	assert.equal(u.filters, null, "R2.12c: an unsupported field in any case is dropped");
	assert.ok(u.errors.some((e) => /FullyCompleted/.test(e)), "R2.12c: … and reported");
}

// =============================================================================
// Review round 3
// =============================================================================

// ---- R3.7: note.X on a task row reads the note's OWN inline fields ----------
{
	const body = "# P\n- [ ] a [status:: Todo]\n- [ ] b [status:: Doing]\nowner:: Ana\n";
	const ts = tasks.parseTasks(body, "p.md", "p");
	const n = note({
		frontmatter: {},
		inline: inlineFields.parseInlineFields(body),
		noteInline: inlineFields.parseInlineFields(body, { skipTaskLines: true }),
		tasks: ts,
	});
	const sc = taskRow.makeTaskScope(n, ts[0], {});
	assert.equal(sc.get("status"), "Todo", "R3.7: the task's own status");
	assert.equal(sc.get("note.status"), undefined, "R3.7: the note has no status of its own (not every task's, as a list)");
	assert.equal(sc.get("note.owner"), "Ana", "R3.7: a note-level inline field is found");
	assert.equal(filter.evaluateFilter('file.hasProperty("status")', sc), false, "R3.7: file.hasProperty likewise");
	assert.equal(filter.evaluateFilter('file.hasProperty("owner")', sc), true);
}

// ---- R3.N1: only a WHOLE duration string shifts a date ----------------------
{
	const s = { get: (k) => (k === "due" ? "2026-01-05" : undefined) };
	assert.equal(expr.evaluateSafe('due + " days"', s), "2026-01-05 days", "R3.N1: text ending in a unit concatenates");
	assert.equal(expr.evaluateSafe('due + "overdue 3 days"', s), "2026-01-05overdue 3 days", "R3.N1: … any text");
	assert.equal(expr.evaluateSafe('date(due) + "3 days" == "2026-01-08"', s), true, "R3.N1: a real duration still shifts");
	assert.equal(expr.evaluateSafe('date(due) - "-2 DAYS" == "2026-01-07"', s), true, "R3.N1: signed, case-insensitive");
}

fs.rmSync(outfile, { force: true });
// ---- R5: Gantt window, padding and inverted ranges ---------------------------
{
	const day = gantt.toDayNumber;
	const input = [
		{ id: "old", name: "old", start: "2020-01-01", end: "2020-01-05" },
		{ id: "now", name: "now", start: "2026-12-20", end: "2027-01-10" },
	];
	const unanchored = gantt.buildGantt(input, 1, 730);
	assert.equal(unanchored.bars.map((b) => b.id).join(), "old", "R5: without an anchor the window starts at the earliest bar");
	const anchored = gantt.buildGantt(input, 1, 730, { anchorDay: day("2026-12-31") });
	assert.equal(anchored.bars.map((b) => b.id).join(), "now", "R5: anchored on today, the current item is on the axis");
	assert.equal(anchored.offAxis, 1, "R5: the years-old item is counted as outside the range");
	assert.ok(anchored.days.includes("2026-12-31"), "R5: today is on the axis");

	const straddle = gantt.buildGantt(
		[
			{ id: "long", name: "long", start: "2026-01-01", end: "2026-12-31" },
			{ id: "late", name: "late", start: "2028-06-01", end: "2028-06-02" },
		],
		1,
		100,
		{ anchorDay: day("2026-12-15") }
	);
	const long = straddle.bars.find((b) => b.id === "long");
	assert.ok(long && long.clippedStart && long.startIndex === 0, "R5: a bar starting before the window is clipped, not dropped");
	assert.equal(long.startDate, "2026-01-01", "R5: a clipped bar keeps its real start date");

	const padded = gantt.buildGantt([{ id: "a", name: "a", start: "2026-12-01", end: "2026-12-03" }], 1, 730, { minDays: 60 });
	assert.equal(padded.days.length, 60, "R5: a short plan is padded to fill the pane");
	assert.equal(padded.bars[0].span, 3, "R5: padding doesn't stretch the bar");

	const inv = gantt.buildGantt([{ id: "x", name: "x", start: "2026-05-10", end: "2026-05-01" }]);
	assert.equal(inv.bars[0].inverted, true, "R5: an end before the start is flagged");
	assert.equal(gantt.resizeBarEnd("2026-05-10", "2026-05-01", 2), "2026-05-12", "R5: resizing an inverted bar grows from the drawn edge");
	assert.equal(gantt.resizeBarEnd("2026-05-10", "2026-05-14", 2), "2026-05-16", "R5: a normal resize is unchanged");
}

// ---- R6: Gantt gap window, right clipping, malformed filters -----------------
{
	const day = gantt.toDayNumber;
	const gap = gantt.buildGantt(
		[
			{ id: "past", name: "past", start: "2020-01-01", end: "2020-01-05" },
			{ id: "future", name: "future", start: "2033-01-01", end: "2033-01-05" },
		],
		1,
		730,
		{ anchorDay: day("2026-12-31") }
	);
	assert.equal(gap.bars.length, 1, "R6: a window in an empty gap moves to the nearest item");
	const right = gantt.buildGantt(
		[
			{ id: "a", name: "a", start: "2026-01-01", end: "2026-01-02" },
			{ id: "long", name: "long", start: "2026-01-10", end: "2030-01-01" },
		],
		1,
		100
	);
	assert.equal(right.bars.find((b) => b.id === "long").clippedEnd, true, "R6: a bar past the window end is marked clipped");
	assert.equal(right.bars.find((b) => b.id === "a").clippedEnd, undefined, "R6: a bar inside the window is not");
}

console.log("query hardening tests passed");

// Codex #3 on task rows: a task line whose own list became a scalar refuses a
// stale FLATTEN element write instead of replacing the newer value.
{
	const stale = tasks.applyTaskWrites("- [ ] Ship [who:: Dana]", [
		{ key: "who", value: "Carol", listElement: { value: "Bob", fromList: true } },
	]);
	assert.ok(stale.refused, "a stale list-element write on a task line is refused");
	assert.equal(stale.raw, "- [ ] Ship [who:: Dana]", "and the line is untouched");
	const fresh = tasks.applyTaskWrites("- [ ] Ship [who:: Ana, Bob]", [
		{ key: "who", value: "Carol", listElement: { value: "Bob", fromList: true } },
	]);
	assert.ok(!fresh.refused && fresh.raw.includes("Carol") && fresh.raw.includes("Ana"), "a live list still updates its element: " + fresh.raw);
	console.log("codex#3 task-row test passed");
}

// R4: a task unique when rendered, with an identical copy inserted directly
// above it before the re-render: the copy holds its line, hash and raw text,
// so only the changed twin count tells them apart. Refused.
{
	const before = "- [ ] Review\n\t- [ ] child";
	const [task] = tasks.parseTasks(before, "N.md", "N");
	const ref = tasks.parseTaskId(task.id);
	const after = "- [ ] Review\n- [ ] Review\n\t- [ ] child";
	const res = tasks.spliceTaskLine(after, ref, [{ key: "due", value: "2026-01-02" }], task.raw, task.twinCount);
	assert.equal(res.status, "notfound", "R4 an inserted identical copy is not written in the original's place");
	const untouched = tasks.spliceTaskLine(before, ref, [{ key: "due", value: "2026-01-02" }], task.raw, task.twinCount);
	assert.equal(untouched.status, "written", "R4 the unchanged note still writes");
	console.log("R4 inserted-twin test passed");
}

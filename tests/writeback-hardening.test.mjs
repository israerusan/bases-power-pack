import assert from "assert";
import os from "os";
import path from "path";
import { build } from "esbuild";

// Regression tests for the writeback hardening pass (review round 1): the
// frontmatter write planner + compare-and-swap undo, FLATTEN staleness, the
// rank planner, quick-add sanitising, column-rename settings, and broken
// expression detection. Pure modules only — no Obsidian runtime.

const root = path.resolve(new URL("..", import.meta.url).pathname.replace(/^\/(.:\/)/, "$1"));
const outfile = path.join(os.tmpdir(), `bpp-writeback-${Date.now()}.mjs`);

await build({
	stdin: {
		contents: `
			export * as undo from "./src/query/undo.ts";
			export * as flatten from "./src/query/flatten.ts";
			export * as ranking from "./src/query/ranking.ts";
			export * as kanbanActions from "./src/query/kanbanActions.ts";
			export * as kanban from "./src/query/kanban.ts";
			export * as tasks from "./src/query/tasks.ts";
			export * as base from "./src/bases/baseDefinition.ts";
			export * as mq from "./src/query/mutationQueue.ts";
			export * as taskRow from "./src/model/taskRow.ts";
			export * as inlineFields from "./src/query/inlineFields.ts";
			export * as viewData from "./src/views/viewData.ts";
			export * as rowActions from "./src/views/rowActions.ts";
			export * as obsidian from "obsidian";
		`,
		resolveDir: root,
		loader: "ts",
	},
	bundle: true,
	platform: "node",
	format: "esm",
	target: "es2018",
	outfile,
	// viewData (the Obsidian write path) runs against a stub: TFile/Notice are
	// recorded, parseYaml is JSON (base files in these tests are JSON).
	plugins: [
		{
			name: "obsidian-stub",
			setup(b) {
				b.onResolve({ filter: /^obsidian$/ }, () => ({ path: "obsidian", namespace: "stub" }));
				b.onLoad({ filter: /.*/, namespace: "stub" }, () => ({
					contents: `
						export const notices = [];
						export class Notice { constructor(message) { notices.push(String(message)); } }
						export class TFile {}
						export class App {}
						export class Menu {}
						export class Modal {}
						export class Setting {}
						export class WorkspaceLeaf {}
						export const normalizePath = (p) => p;
						export const getAllTags = () => [];
						export const parseYaml = (s) => JSON.parse(s);
					`,
					loader: "js",
				}));
			},
		},
	],
});

const m = await import(`file://${outfile.replace(/\\/g, "/")}`);
const { undo, flatten, ranking, kanbanActions, kanban, tasks, base, mq, taskRow, inlineFields, viewData, obsidian, rowActions } = m;

let count = 0;
function test(name, fn) {
	try {
		fn();
		count++;
	} catch (err) {
		console.error(`FAILED: ${name}`);
		throw err;
	}
}

/** What processFrontMatter does with a plan: mutate the object in place. */
function applyPlan(fm, plan) {
	if (plan.status !== "write") return fm;
	for (const w of plan.apply) {
		if (w.remove) delete fm[w.key];
		else fm[w.key] = w.value;
	}
	return fm;
}
const plan = (fm, writes, inline) => undo.planFrontmatterWrites(fm, writes, inline);

// ---- A7: no undo entry for a write that changes nothing ---------------------
test("A7 unchanged write records nothing", () => {
	assert.deepEqual(plan({ status: "Todo" }, [{ key: "status", value: "Todo" }]), { status: "unchanged" });
	assert.deepEqual(plan({}, [{ key: "gone", remove: true }]), { status: "unchanged" }, "removing an absent key is a no-op");
	assert.deepEqual(plan({ tags: ["a", "b"] }, [{ key: "tags", value: ["a", "b"] }]), { status: "unchanged" }, "deep-equal list");
	assert.deepEqual(plan({ n: 1 }, [{ key: "n", value: 2 }, { key: "n", value: 1 }]), { status: "unchanged" }, "net no-op batch");
	const p = plan({ a: 1, b: 2 }, [{ key: "a", value: 1 }, { key: "b", value: 3 }]);
	assert.equal(p.status, "write");
	assert.deepEqual(p.apply, [{ key: "b", value: 3 }], "only the changed key is applied");
	assert.equal(p.inverse.length, 1, "and only it gets an inverse");
});

// ---- A2 / Codex #2: frontmatter undo is compare-and-swap --------------------
test("A2 forward plan records expect + restore", () => {
	const p = plan({ status: "To Do" }, [{ key: "status", value: "Done" }]);
	assert.deepEqual(p.inverse, [{ key: "status", value: "To Do", expect: { value: "Done" } }]);
	const added = plan({}, [{ key: "due", value: "2026-01-01" }]);
	assert.deepEqual(added.inverse, [{ key: "due", remove: true, expect: { value: "2026-01-01" } }]);
	const removed = plan({ due: "2026-01-01" }, [{ key: "due", remove: true }]);
	assert.deepEqual(removed.inverse, [{ key: "due", value: "2026-01-01", expect: { absent: true } }]);
});

test("A2 undo restores when the value is still what the plugin wrote", () => {
	const fm = { status: "To Do" };
	const fwd = plan(fm, [{ key: "status", value: "Done" }]);
	applyPlan(fm, fwd);
	const back = plan(fm, fwd.inverse);
	assert.equal(back.status, "write");
	assert.deepEqual(applyPlan(fm, back), { status: "To Do" });
});

test("A2 undo refuses a value edited since (never overwrites Blocked)", () => {
	const fm = { status: "To Do" };
	const fwd = plan(fm, [{ key: "status", value: "Done" }]);
	applyPlan(fm, fwd);
	fm.status = "Blocked"; // typed by the user / another plugin
	const back = plan(fm, fwd.inverse);
	assert.equal(back.status, "refused");
	assert.match(back.reason, /changed after that edit/);
	assert.equal(fm.status, "Blocked");
});

test("A2 undo of an added key refuses when the key was removed or changed", () => {
	const fm = {};
	const fwd = plan(fm, [{ key: "due", value: "2026-01-01" }]);
	applyPlan(fm, fwd);
	delete fm.due;
	assert.equal(plan(fm, fwd.inverse).status, "refused", "removed by the user: nothing to undo onto");
	fm.due = "2026-02-02";
	assert.equal(plan(fm, fwd.inverse).status, "refused", "changed by the user");
});

test("A2 undo of a removal refuses when the key came back", () => {
	const fm = { due: "2026-01-01" };
	const fwd = plan(fm, [{ key: "due", remove: true }]);
	applyPlan(fm, fwd);
	fm.due = "2026-05-05";
	assert.equal(plan(fm, fwd.inverse).status, "refused");
	delete fm.due;
	assert.deepEqual(applyPlan(fm, plan(fm, fwd.inverse)), { due: "2026-01-01" });
});

test("A2 CAS compares lists deeply and keeps scalar types apart", () => {
	const fm = { who: ["Ana"] };
	const fwd = plan(fm, [{ key: "who", value: ["Ana", "Bob"] }]);
	applyPlan(fm, fwd);
	fm.who = ["Ana", "Bob"]; // re-parsed from YAML: a new array, same content
	assert.equal(plan(fm, fwd.inverse).status, "write");
	fm.who = ["Ana", "Bob", "Cy"];
	assert.equal(plan(fm, fwd.inverse).status, "refused");
	const n = { rank: 1 };
	const rf = plan(n, [{ key: "rank", value: 1500 }]);
	applyPlan(n, rf);
	assert.equal(plan(n, rf.inverse).status, "write", "the number the plugin wrote still matches");
	n.rank = "1500";
	assert.equal(plan(n, rf.inverse).status, "refused", "a quoted \"1500\" is a different value (round 2: type-sensitive CAS)");
	assert.equal(flatten.sameFieldValue(null, "null"), false, "null is not the string 'null'");
	assert.equal(flatten.sameFieldValue({ a: [1] }, { a: [1] }), true);
	assert.equal(flatten.sameFieldValue({ a: 1 }, { a: 1, b: 2 }), false);
});

test("A2 one conflicting key refuses the whole note", () => {
	const fm = { status: "To Do", done: false };
	const fwd = plan(fm, [{ key: "status", value: "Done" }, { key: "done", value: true }]);
	applyPlan(fm, fwd);
	fm.done = false;
	assert.equal(plan(fm, fwd.inverse).status, "refused");
	assert.equal(fm.status, "Done", "the other key isn't half-restored");
});

// ---- Copilot #2: a bulk entry committed AFTER a later edit -------------------
test("Copilot #2 stale bulk inverse refuses instead of overwriting the newer edit", () => {
	const mgr = new undo.UndoManager();
	const notes = { "X.md": { status: "To Do" }, "Y.md": { status: "To Do" } };
	const write = (p, writes, opts) => {
		const pl = plan(notes[p], writes);
		applyPlan(notes[p], pl);
		if (pl.status === "write") mgr.record(opts.label ?? "Edit", p, pl.inverse, opts.batch);
	};
	const bulk = mgr.beginBatch("Move 2 cards");
	write("X.md", [{ key: "status", value: "Done" }], { batch: bulk });
	// While the bulk is still writing Y, the user drags X again (its own entry).
	write("X.md", [{ key: "status", value: "Blocked" }], { label: "Move X" });
	write("Y.md", [{ key: "status", value: "Done" }], { batch: bulk });
	mgr.commitBatch(bulk);
	// Undo #1 pops the bulk entry, which sits ABOVE the newer X edit.
	const entry = mgr.pop();
	assert.equal(entry.label, "Move 2 cards");
	const results = [...entry.notes].reverse().map((n) => {
		const pl = plan(notes[n.path], n.writes);
		applyPlan(notes[n.path], pl);
		return [n.path, pl.status];
	});
	assert.deepEqual(results, [["Y.md", "write"], ["X.md", "refused"]]);
	assert.deepEqual(notes, { "X.md": { status: "Blocked" }, "Y.md": { status: "To Do" } }, "Blocked survives");
	// Undo #2 reverses the X edit on its own terms.
	const e2 = mgr.pop();
	applyPlan(notes["X.md"], plan(notes["X.md"], e2.notes[0].writes));
	assert.equal(notes["X.md"].status, "Done");
});

test("A2 newest-first undo of two FLATTEN copies restores the original list", () => {
	const fm = { who: ["Ana", "Bob"] };
	const row = (i, el) => ({ id: `P.md#${i}`, name: "P", note: { path: "P.md", name: "P", frontmatter: { who: ["Ana", "Bob"] } }, scope: { get: () => el }, flatten: { binding: "who", expression: "who" } });
	const inverses = [];
	for (const [r, to] of [[row(0, "Ana"), "Cy"], [row(1, "Bob"), "Cy"]]) {
		const pl = plan(fm, flatten.flattenElementWrites(r, [{ key: "who", value: to }]));
		assert.equal(pl.status, "write");
		applyPlan(fm, pl);
		inverses.push(pl.inverse);
	}
	assert.deepEqual(fm.who, ["Cy"], "the two copies built on each other's writes");
	for (const inv of [...inverses].reverse()) applyPlan(fm, plan(fm, inv));
	assert.deepEqual(fm.who, ["Ana", "Bob"]);
});

// ---- Codex #4: case-variant keys (write side) --------------------------------
test("Codex #4 write lands on the existing key's spelling", () => {
	const fm = { Status: "Todo" };
	const p = plan(fm, [{ key: "status", value: "Doing" }]);
	assert.deepEqual(p.apply, [{ key: "Status", value: "Doing" }]);
	assert.deepEqual(p.inverse, [{ key: "Status", value: "Todo", expect: { value: "Doing" } }], "undo targets the real key");
	applyPlan(fm, p);
	assert.deepEqual(fm, { Status: "Doing" }, "no twin `status` key");
	assert.deepEqual(applyPlan(fm, plan(fm, [{ key: "status", remove: true }])), {}, "a remove deletes the variant");
	assert.equal(plan({ Status: 1, STATUS: 2 }, [{ key: "status", value: 3 }]).status, "refused", "ambiguous variants are refused");
	assert.deepEqual(plan({ Status: 1, status: 2 }, [{ key: "status", value: 3 }]).apply, [{ key: "status", value: 3 }], "the exact key wins");
	assert.equal(undo.resolveFrontmatterKey({}, "status"), "status", "a new key keeps the configured spelling");
	assert.deepEqual(
		applyPlan({ Who: ["Ana", "Bob"] }, plan({ Who: ["Ana", "Bob"] }, [{ key: "who", value: "Cy", listElement: { value: "Bob", fromList: true } }])),
		{ Who: ["Ana", "Cy"] },
		"a FLATTEN element resolves against the variant key"
	);
});

// ---- A1: never write a frontmatter key that shadows an inline field ---------
test("A1 a key that lives only in inline fields is refused", () => {
	const inline = { assignee: ["Ana", "Bob"] };
	const p = plan({}, [{ key: "assignee", value: "Carol", listElement: { value: "Bob", fromList: true } }], inline);
	assert.equal(p.status, "refused");
	assert.match(p.reason, /inline field/);
	assert.equal(plan({}, [{ key: "Assignee", value: "Carol" }], inline).status, "refused", "matched by case");
	assert.equal(plan({}, [{ key: "assignee", remove: true }], inline).status, "refused", "a clear is refused too");
	assert.equal(plan({ assignee: "Ana" }, [{ key: "assignee", value: "Carol" }], inline).status, "write", "a frontmatter key is fine");
	assert.equal(plan({}, [{ key: "other", value: 1 }], inline).status, "write", "unrelated keys are fine");
	assert.equal(plan({}, [{ key: "assignee", value: "x", expect: { absent: true } }], inline).status, "write", "undo writes aren't blocked");
});

// ---- Codex #3: stale FLATTEN write onto a list that became a scalar ---------
test("Codex #3 a row flattened from a list refuses once the list is a scalar", () => {
	const r = { id: "A.md#1", name: "A", note: { path: "A.md", name: "A", frontmatter: { who: ["Ana", "Bob"] } }, scope: { get: () => "Bob" }, flatten: { binding: "who", expression: "who" } };
	const marked = flatten.flattenElementWrites(r, [{ key: "who", value: "Carol" }]);
	assert.equal(marked[0].listElement.fromList, true);
	assert.equal(flatten.resolveListElement("Dana", marked[0]), null, "live value is now a scalar");
	assert.equal(flatten.resolveListElement(undefined, marked[0]), null, "or gone");
	assert.equal(plan({ who: "Dana" }, marked).status, "refused");
	const scalar = { ...r, id: "B.md", note: { path: "B.md", name: "B", frontmatter: { who: "Dana" } }, scope: { get: () => "Dana" } };
	const sm = flatten.flattenElementWrites(scalar, [{ key: "who", value: "Eve" }]);
	assert.equal(sm[0].listElement.fromList, undefined, "a scalar source isn't marked");
	assert.deepEqual(applyPlan({ who: "Dana" }, plan({ who: "Dana" }, sm)), { who: "Eve" }, "and still writes the scalar");
	const inl = { ...r, note: { path: "A.md", name: "A", frontmatter: {}, inline: { who: ["Ana", "Bob"] } } };
	assert.equal(flatten.flattenElementWrites(inl, [{ key: "who", value: "Carol" }])[0].listElement.fromList, true, "an inline list counts");
	assert.equal(flatten.listElementWrite("Dana", "Bob", { key: "who", value: "Carol" }, true), null);
});

// ---- A1 (task rows): inherited FLATTEN list refused on the task line --------
test("A1 task row inheriting a list from its note is refused", () => {
	const task = { id: "P.md::L3::abcdef", raw: "- [ ] Do it", fields: {} };
	const r = { id: "P.md::L3::abcdef#1", name: "Do it", note: { path: "P.md", name: "P", frontmatter: { who: ["Ana", "Bob"] }, tasks: [task] }, scope: { get: () => "Bob" }, flatten: { binding: "who", expression: "who" } };
	assert.equal(flatten.taskItemOf(r), task, "the task is found through the FLATTEN suffix");
	const marked = flatten.flattenElementWrites(r, [{ key: "who", value: "Carol" }]);
	assert.match(flatten.inheritedListRefusal(r, marked), /set on the note "P"/);
	const own = { ...r, note: { ...r.note, tasks: [{ ...task, fields: { who: ["Ana", "Bob"] } }] } };
	assert.equal(flatten.inheritedListRefusal(own, flatten.flattenElementWrites(own, [{ key: "who", value: "Carol" }])), null, "the task's own list is fine");
	assert.equal(flatten.inheritedListRefusal(r, [{ key: "status", value: "x" }]), null, "unmarked writes pass");
});

// ---- Codex #1: the rendered line tells a task from its twin -----------------
test("Codex #1 a twin that took a deleted task's line is refused with expectRaw", () => {
	const doc = "- [ ] Review [who:: Ana]\n- [ ] Review [who:: Bob]";
	const [first] = tasks.parseTasks(doc, "N.md", "N");
	const ref = tasks.parseTaskId(first.id);
	const after = "- [ ] Review [who:: Bob]"; // the first line was deleted
	assert.equal(tasks.spliceTaskLine(after + "\n- [ ] Review", ref, [{ key: "x", value: "1" }], first.raw).status, "notfound");
	const r = { id: first.id, name: "Review", note: { path: "N.md", name: "N", frontmatter: {}, tasks: tasks.parseTasks(doc, "N.md", "N") }, scope: { get: () => undefined } };
	assert.equal(flatten.taskItemOf(r).raw, "- [ ] Review [who:: Ana]", "writers read expectRaw off the row's task");
	assert.equal(tasks.spliceTaskLine(doc, ref, [{ key: "x", value: "1" }], first.raw).status, "written", "the untouched line still writes");
});

// ---- A5: only rank what must be ranked ---------------------------------------
test("A5 a drop into an unranked column ranks only the head, not the tail", () => {
	const big = Array.from({ length: 2000 }, (_, i) => ({ id: `n${i}`, rank: null }));
	const w = ranking.planReorder(big, "n1500", 1);
	assert.ok(w.length <= 2, `wrote ${w.length} cards`);
	assert.deepEqual(w, [{ id: "n0", rank: 0 }, { id: "n1500", rank: 1000 }]);
	const items = [{ id: "a", rank: 0 }, { id: "b", rank: 1000 }, { id: "u1", rank: null }, { id: "u2", rank: null }, { id: "u3", rank: null }];
	assert.deepEqual(ranking.planReorder(items, "new", 2), [{ id: "new", rank: 2000 }], "after the last ranked card: one write");
	assert.deepEqual(
		ranking.planReorder(items, "u3", 3),
		[{ id: "u1", rank: 2000 }, { id: "u3", rank: 3000 }],
		"into the unranked tail (after u1): u1 and the moved card get ranks, u2 stays unranked"
	);
	assert.deepEqual(
		ranking.planReorder(items, "a", 4),
		[{ id: "u1", rank: 2000 }, { id: "u2", rank: 3000 }, { id: "u3", rank: 4000 }, { id: "a", rank: 5000 }],
		"a ranked card moving to the very end ranks the cards it passes"
	);
	const tight = [{ id: "a", rank: 5 }, { id: "b", rank: 5 }, { id: "u", rank: null }];
	const tw = ranking.planReorder(tight, "new", 1);
	assert.ok(!tw.some((x) => x.id === "u"), "a tight-gap renumber leaves the unranked tail alone");
	assert.deepEqual(tw.map((x) => x.id), ["a", "new", "b"]);
	// The result must actually sort as intended: ranked ascending, unranked last.
	const ranks = new Map(items.map((i) => [i.id, i.rank]));
	for (const x of ranking.planReorder(items, "u3", 3)) ranks.set(x.id, x.rank);
	const order = [...ranks.entries()].sort((p, q) => (p[1] === null ? 1 : q[1] === null ? -1 : p[1] - q[1])).map((e) => e[0]);
	assert.deepEqual(order, ["a", "b", "u1", "u3", "u2"], "the card lands exactly where it was dropped");
});

// ---- A9 / A10: quick-add ------------------------------------------------------
test("A9 the column value is made safe for a file name", () => {
	assert.equal(kanbanActions.safeTitlePart("QA/Review"), "QA Review");
	assert.equal(kanbanActions.safeTitlePart("Blocked: vendor"), "Blocked vendor");
	assert.equal(kanbanActions.safeTitlePart('a\\b*c?"d<e>f|g#h^i[j]k'), "a b c d e f g h i j k");
	assert.equal(kanbanActions.safeTitlePart("../.."), "card", "nothing usable left");
	assert.equal(kanbanActions.safeTitlePart(".hidden"), "hidden", "no hidden files");
	const t = kanbanActions.buildQuickAddTitle("QA/Review: now", new Date(2026, 0, 15, 9, 30));
	assert.equal(t, "New QA Review now 2026-01-15 09-30");
	assert.ok(!/[\\/:]/.test(t));
});

test("A10 a task board's quick-add seeds a task line carrying the column", () => {
	const seeded = tasks.applyTaskWrites(kanbanActions.quickAddTaskLine(), [{ key: "status", value: "Doing" }]);
	assert.equal(seeded.refused, undefined);
	const [item] = tasks.parseTasks(seeded.raw, "New.md", "New");
	assert.ok(item, "the seeded line is a task");
	assert.equal(item.fields.status, "Doing", "and reads back in the column");
});

// ---- A8: column-rename settings move, and come back on undo -------------------
test("A8 renaming a column carries its settings and undo restores them", () => {
	const maps = {
		kanbanColorOverrides: { Doing: "130", Done: "215" },
		kanbanColumnOrder: { status: ["Todo", "Doing", "Done"], owner: ["Doing"] },
		kanbanWipLimits: { Doing: 3 },
		kanbanCollapsedColumns: { Doing: true },
		kanbanExtraColumns: { status: ["Doing", "Later"] },
	};
	const original = JSON.parse(JSON.stringify(maps));
	const rec = kanban.renameColumnSettings(maps, "status", "Doing", "Active");
	assert.deepEqual(maps.kanbanColorOverrides, { Done: "215", Active: "130" });
	assert.deepEqual(maps.kanbanColumnOrder.status, ["Todo", "Active", "Done"]);
	assert.deepEqual(maps.kanbanColumnOrder.owner, ["Doing"], "another group-by's order is untouched");
	assert.deepEqual(maps.kanbanWipLimits, { Active: 3 });
	assert.deepEqual(maps.kanbanCollapsedColumns, { Active: true });
	assert.deepEqual(maps.kanbanExtraColumns.status, ["Active", "Later"], "the extra column moves too");
	maps.kanbanColorOverrides.Done = "0"; // an unrelated change after the rename
	assert.equal(kanban.undoColumnRename(maps, rec, { restored: 1, total: 1 }), true);
	assert.deepEqual({ ...maps, kanbanColorOverrides: { ...maps.kanbanColorOverrides, Done: "215" } }, original, "back to the original");
	assert.equal(maps.kanbanColorOverrides.Done, "0", "unrelated later changes survive the undo");
});

// ---- B11: broken expressions are detected -------------------------------------
test("B11 broken filter conditions are reported, valid ones aren't", () => {
	const errs = base.collectExpressionErrors({ and: ['status == "done"', { or: ['status = "done"', "true"] }, { not: "((" }] });
	assert.deepEqual(errs.map((e) => e.source), ['status = "done"', "(("]);
	assert.ok(errs.every((e) => typeof e.error === "string" && e.error.length > 0));
	assert.deepEqual(base.collectExpressionErrors(null), []);
	assert.deepEqual(base.collectExpressionErrors(["", "x > 1"]), []);
});

// =============================================================================
// Review round 2
// =============================================================================

// ---- R2.1: a deleted twin must not redirect a stale write -----------------
test("R2.1 deleting the first of two twins refuses the stale write (Codex 1 / Copilot 1 / CL1)", () => {
	const doc = "- [ ] Review [who:: Ana]\n- [ ] Review [who:: Bob]";
	const [first, second] = tasks.parseTasks(doc, "N.md", "N");
	assert.equal(first.twinned, true, "the parser marks twins");
	assert.equal(second.twinned, true);
	assert.equal(tasks.parseTasks("- [ ] Solo\n- [ ] Other", "N.md", "N")[0].twinned, false, "a unique task isn't twinned");
	const ref = tasks.parseTaskId(first.id);
	// The exact scenario: Ana's line is deleted, Bob's slides into line 0 and
	// takes occurrence 0. No live twin remains.
	const after = "- [ ] Review [who:: Bob]";
	const r = tasks.spliceTaskLine(after, ref, [{ key: "status", value: "Done" }], first.raw, first.twinned);
	assert.equal(r.status, "notfound", "the write for Ana is refused");
	assert.equal(r.text, after, "and Bob's line is untouched");
	// A task that had a twin and MOVED is refused, even with the twin gone.
	const moved = "intro\n- [ ] Review [who:: Ana]";
	assert.equal(tasks.spliceTaskLine(moved, ref, [{ key: "x", value: "1" }], first.raw, true).status, "notfound");
	// A task that never had a twin still follows a move.
	const [solo] = tasks.parseTasks("- [ ] Solo", "S.md", "S");
	assert.equal(tasks.spliceTaskLine("intro\n- [ ] Solo", tasks.parseTaskId(solo.id), [{ key: "x", value: "1" }], solo.raw, solo.twinned).status, "written");
	// The untouched twin still writes, and reports the line it left.
	const ok = tasks.spliceTaskLine(doc, ref, [{ key: "a", value: "1" }], first.raw, true);
	assert.equal(ok.status, "written");
	assert.equal(ok.line, "- [ ] Review [who:: Ana] [a:: 1]");
	// A second write in the same batch compares against THAT line (viewData keeps
	// it per batch); against the rendered line it would be refused.
	assert.equal(tasks.spliceTaskLine(ok.text, ref, [{ key: "b", value: "2" }], ok.line, true).status, "written");
	assert.equal(tasks.spliceTaskLine(ok.text, ref, [{ key: "b", value: "2" }], first.raw, true).status, "notfound");
});

// ---- R2.3: `note.`-qualified FLATTEN binding --------------------------------
test("R2.3 a note.-qualified FLATTEN card writes its element (Codex 3)", () => {
	const fm = { assignees: ["Ana", "Bob"] };
	const row = {
		id: "P.md#1",
		name: "P",
		note: { path: "P.md", name: "P", frontmatter: { ...fm } },
		scope: { get: (k) => (k === "note.assignees" ? "Bob" : undefined) },
		flatten: { binding: "note.assignees", expression: "note.assignees" },
	};
	const marked = flatten.flattenElementWrites(row, [{ key: "note.assignees", value: "Carol" }]);
	assert.ok(marked, "the drag is not refused");
	assert.deepEqual(marked[0].listElement, { value: "Bob", fromList: true }, "the original-list check reads `assignees`");
	// viewData maps note.X → X (writableFieldKey) before planning.
	const mapped = marked.map((w) => ({ ...w, key: "assignees" }));
	assert.deepEqual(applyPlan({ ...fm }, plan({ ...fm }, mapped)), { assignees: ["Ana", "Carol"] });
	const traversal = { ...row, flatten: { binding: "project.who", expression: "project.who" } };
	assert.equal(flatten.flattenElementWrites(traversal, [{ key: "project.who", value: "x" }]), null, "a real traversal is still refused");
});

// ---- R2.4: column-rename undo is the inverse rename on CURRENT settings ------
test("R2.4 undoing a rename keeps settings changed since (Codex 4 / Copilot 6)", () => {
	const maps = {
		kanbanColorOverrides: { Doing: "130", Done: "215" },
		kanbanColumnOrder: { status: ["Todo", "Doing", "Done"] },
		kanbanWipLimits: { Doing: 3 },
		kanbanCollapsedColumns: {},
		kanbanExtraColumns: { status: ["Later"] },
	};
	const rec = kanban.renameColumnSettings(maps, "status", "Doing", "Active");
	// Later presentation changes that record no undo entry of their own.
	maps.kanbanExtraColumns.status.push("Icebox");
	maps.kanbanColumnOrder.status = ["Active", "Todo", "Done"];
	maps.kanbanColorOverrides.Active = "40"; // recolored after the rename
	assert.equal(kanban.undoColumnRename(maps, rec, { restored: 2, total: 2 }), true);
	assert.deepEqual(maps.kanbanExtraColumns.status, ["Later", "Icebox"], "the added extra column survives");
	assert.deepEqual(maps.kanbanColumnOrder.status, ["Doing", "Todo", "Done"], "the reorder survives, with the old name");
	assert.deepEqual(maps.kanbanColorOverrides, { Done: "215", Doing: "40" }, "the column keeps its CURRENT color");
	assert.deepEqual(maps.kanbanWipLimits, { Doing: 3 });
	// Every note restore refused: the cards still say Active, so do the settings.
	const rec2 = kanban.renameColumnSettings(maps, "status", "Doing", "Active");
	const before = JSON.stringify(maps);
	assert.equal(kanban.undoColumnRename(maps, rec2, { restored: 0, total: 3 }), false);
	assert.equal(JSON.stringify(maps), before, "nothing moved");
	assert.equal(kanban.undoColumnRename(maps, rec2, { restored: 0, total: 0 }), true, "an entry with no notes (an empty column) still undoes");
});

// ---- R2.5: CAS is type-sensitive ------------------------------------------------
test("R2.5 a type-changing edit is not 'unchanged' and undo refuses it (Codex 5 / Copilot 3)", () => {
	const fm = { n: 1 };
	const fwd = plan(fm, [{ key: "n", value: 5 }]);
	applyPlan(fm, fwd);
	fm.n = "5"; // the user re-typed it as a quoted string
	assert.equal(plan(fm, fwd.inverse).status, "refused", "undo doesn't overwrite the newer string");
	assert.equal(fm.n, "5");
	assert.equal(plan({ n: 5 }, [{ key: "n", value: "5" }]).status, "write", "5 → \"5\" is a real write");
	assert.equal(plan({ b: true }, [{ key: "b", value: "true" }]).status, "write", "true → \"true\" too");
	assert.equal(flatten.sameFieldValue(5, "5"), false);
	assert.equal(flatten.sameFieldValue(true, "true"), false);
	assert.equal(flatten.sameFieldValue(0, false), false);
	assert.equal(flatten.sameFieldValue([1, "2"], [1, "2"]), true, "deep equality still holds");
	assert.equal(flatten.sameFieldValue([1, 2], [1, "2"]), false, "… and is type-sensitive inside");
	assert.equal(flatten.sameFieldValue(new Date("2026-06-01"), "2026-06-01"), true, "Date ↔ ISO date");
	assert.equal(flatten.sameFieldValue("2026-06-01T09:30:00", new Date("2026-06-01T09:30:00Z")), true, "Date ↔ ISO date-time (UTC, as YAML)");
	assert.equal(flatten.sameFieldValue(new Date("2026-06-01T09:30:00Z"), "2026-06-01"), false, "a timed Date isn't its day");
	assert.equal(flatten.sameFieldValue(new Date("2026-06-01"), "June 1"), false);
	assert.equal(flatten.sameFieldValue(new Date(5), new Date(5)), true);
});

// ---- R2.7: an exact inline key beats a case-variant frontmatter key ---------
test("R2.7 status:: in the body + Status: up top refuses a `status` write (Copilot 2)", () => {
	const fm = { Status: "Todo" };
	const inline = inlineFields.parseInlineFields("status:: Todo\n", { skipTaskLines: true });
	const p = plan({ ...fm }, [{ key: "status", value: "Done" }], inline);
	assert.equal(p.status, "refused", "the read used the inline key, so the write may not land on `Status`");
	assert.match(p.reason, /inline field/);
	assert.equal(plan({ ...fm }, [{ key: "Status", value: "Done" }], inline).status, "write", "the frontmatter spelling itself is writable");
	assert.equal(plan({ ...fm }, [{ key: "status", value: "Done" }], {}).status, "write", "with no inline key, the variant is used");
	assert.deepEqual(plan({ Status: "a", status: "b" }, [{ key: "status", value: "c" }], inline).apply, [{ key: "status", value: "c" }], "an exact frontmatter key is fine");
});

// ---- R2.8: the shadow check ignores task-line fields ------------------------
test("R2.8 task-line fields don't block a note's frontmatter write (CL2)", () => {
	const body = "# P\n\n- [ ] Write spec [status:: Doing]\n- [ ] Review [status:: Done]\n";
	const noteLevel = inlineFields.parseInlineFields(body, { skipTaskLines: true });
	assert.deepEqual(noteLevel, {}, "no note-level inline fields");
	assert.equal(plan({ title: "P" }, [{ key: "status", value: "Done" }], noteLevel).status, "write");
	assert.deepEqual(inlineFields.parseInlineFields(body).status, ["Doing", "Done"], "the read side still sees them");
	const mixed = inlineFields.parseInlineFields("status:: Draft\n- [ ] T [status:: Doing]\n> - [ ] quoted [owner:: x]\n", { skipTaskLines: true });
	assert.equal(mixed.status, "Draft", "a note-level field is still found");
	assert.equal(mixed.owner, "x", "a blockquoted checkbox isn't a task line (the task parser agrees)");
});

// ---- R2.10 / R2.12b: task-row write keys ---------------------------------------
test("R2.10 note.X from a task row is refused; R2.12b a line field beats a formula", () => {
	const refused = taskRow.taskWriteKey("note.status", {}, { status: "Task" });
	assert.ok("refused" in refused && /property of the note/.test(refused.refused));
	assert.deepEqual(taskRow.taskWriteKey("score", { score: "1 + 1" }, { score: 5 }), { key: "score" }, "the line's own field is writable");
	assert.ok("refused" in taskRow.taskWriteKey("score", { score: "1 + 1" }, {}), "a formula not on the line is not");
	assert.ok("refused" in taskRow.taskWriteKey("file.name", {}, {}));
	assert.deepEqual(taskRow.taskWriteKey("due", {}, {}), { key: "due" });
});

// ---- Async: the mutation queue and the Obsidian write path (stubbed) ----------
async function atest(name, fn) {
	try {
		await fn();
		count++;
	} catch (err) {
		console.error(`FAILED: ${name}`);
		throw err;
	}
}
const tick = () => new Promise((r) => setTimeout(r, 0));
function noDeadlock(p, what) {
	let timer;
	const t = new Promise((_, reject) => {
		timer = setTimeout(() => reject(new Error(`deadlock: ${what}`)), 3000);
	});
	return Promise.race([p, t]).finally(() => clearTimeout(timer));
}

/** A fake plugin + vault, enough for viewData's write path. */
function fakePlugin(files, opts = {}) {
	const tfiles = new Map();
	for (const p of Object.keys(files)) {
		tfiles.set(p, Object.assign(new obsidian.TFile(), { path: p, basename: p.replace(/\.\w+$/, "").split("/").pop(), extension: p.split(".").pop(), stat: { mtime: 1, size: 1 } }));
	}
	const app = {
		vault: {
			getAbstractFileByPath: (p) => tfiles.get(p) ?? null,
			// A real write yields to the event loop; that window is where edits interleave.
			process: async (file, fn) => {
				await tick();
				files[file.path].text = fn(files[file.path].text);
			},
			cachedRead: async (file) => files[file.path].text,
			read: async (file) => files[file.path].text,
		},
		fileManager: {
			processFrontMatter: async (file, fn) => {
				await tick();
				fn(files[file.path].fm);
			},
		},
	};
	const queue = new mq.MutationQueue();
	const um = new undo.UndoManager();
	const plugin = {
		app,
		settings: { isPro: true, inlineFields: false, rowSource: "notes", activeBasePath: "", activeFilterId: "", savedFilters: [], flattenExpression: "", flattenAs: "", flattenKeepEmpty: false, taskIncludeDone: false, taskIncludeSubtasks: true, linkTraversal: false, colorRules: [], ...opts.settings },
		bodyIndex: { get: () => undefined, ensure: async () => false, getReadFailures: () => new Map(), getVersion: () => 0 },
		undo: um,
		mutate: (label, fn, token) => queue.run(label, fn, token),
		// main.ts's runBatch, verbatim in behaviour.
		runBatch(label, fn) {
			return this.mutate(label, async (token) => {
				const b = um.beginBatch(label);
				b.mutation = token;
				try {
					return await fn(b);
				} finally {
					um.commitBatch(b);
				}
			});
		},
		// main.ts's performUndo core: pop INSIDE the queue, newest note first.
		undoOnce() {
			return this.mutate("Undo", async (token) => {
				const entry = um.pop();
				if (!entry) return null;
				let ok = 0;
				for (const n of [...entry.notes].reverse()) {
					if (await viewData.writeRowProperties(this, n.path, n.writes, { record: false, mutation: token, onRefuse: () => {} })) ok++;
				}
				if (entry.restore) await entry.restore({ restored: ok, total: entry.notes.length });
				return entry.label;
			});
		},
		patchNote() {},
		getNotesSnapshot: () => [],
		// What the OLD write path fell back to: the formulas of whichever view
		// resolved last. Round 2 must never consult it.
		getActiveFormulas: () => opts.globalFormulas ?? {},
		broken: [],
		noticeBrokenExpression(where, source, error) {
			this.broken.push({ where, source, error });
		},
		bodyFailureChecks: 0,
		noticeBodyReadFailures() {
			this.bodyFailureChecks++;
		},
	};
	return plugin;
}

await atest("R2.2 MutationQueue: in order, reentrant by token, never blocked by a failure", async () => {
	const q = new mq.MutationQueue();
	const log = [];
	const a = q.run("a", async (tok) => {
		log.push("a1");
		await tick();
		// An inner call with the held token runs at once (no deadlock).
		await q.run("inner", async () => log.push("inner"), tok);
		await tick();
		log.push("a2");
	});
	const b = q.run("b", async () => log.push("b"));
	const c = q.run("c", async () => {
		throw new Error("boom");
	});
	const d = q.run("d", async () => log.push("d"));
	await noDeadlock(Promise.all([a, b, c.catch((e) => log.push(`c:${e.message}`)), d]), "queue");
	assert.deepEqual(log, ["a1", "inner", "a2", "b", "c:boom", "d"]);
	// A token whose mutation has ended no longer jumps the queue.
	let stale;
	await q.run("s", async (tok) => {
		stale = tok;
	});
	const order = [];
	const held = q.run("h", async () => {
		await tick();
		order.push("held");
	});
	const late = q.run("late", async () => order.push("stale-token"), stale);
	await noDeadlock(Promise.all([held, late]), "stale token");
	assert.deepEqual(order, ["held", "stale-token"]);
});

await atest("R2.2 an edit during a bulk move can't slip beneath it in the undo stack (Codex 2 / Copilot 4)", async () => {
	const files = { "X.md": { fm: { status: "To Do" } }, "Y.md": { fm: { status: "To Do" } } };
	const plugin = fakePlugin(files);
	let single;
	const bulk = plugin.runBatch("Move 2 cards", async (batch) => {
		assert.equal(await viewData.writeRowProperties(plugin, "X.md", [{ key: "status", value: "Done" }], { batch }), true);
		// While the bulk is still writing Y, the user drags X again (its own entry).
		single = viewData.writeRowProperties(plugin, "X.md", [{ key: "status", value: "Blocked" }], { label: "Move X" });
		await tick();
		assert.equal(await viewData.writeRowProperties(plugin, "Y.md", [{ key: "status", value: "Done" }], { batch }), true);
	});
	await noDeadlock(bulk, "bulk batch");
	assert.equal(await single, true);
	assert.equal(files["X.md"].fm.status, "Blocked");
	assert.equal(plugin.undo.peekLabel(), "Move X", "the later edit is on top");
	assert.equal(await plugin.undoOnce(), "Move X");
	assert.deepEqual([files["X.md"].fm.status, files["Y.md"].fm.status], ["Done", "Done"]);
	assert.equal(await plugin.undoOnce(), "Move 2 cards");
	assert.deepEqual([files["X.md"].fm.status, files["Y.md"].fm.status], ["To Do", "To Do"], "nothing lost: both back to the original");
	assert.equal(plugin.undo.canUndo(), false);
});

await atest("R2.1 one batch writing a twinned task twice compares against its own first write", async () => {
	const doc = "- [ ] Review [who:: Ana]\n- [ ] Review [who:: Bob]";
	const files = { "N.md": { text: doc } };
	const plugin = fakePlugin(files);
	const [first] = tasks.parseTasks(doc, "N.md", "N");
	const opts = { expectRaw: first.raw, renderedTwins: first.twinCount };
	const results = await plugin.runBatch("Two copies", async (batch) => [
		await viewData.writeRowProperties(plugin, `${first.id}#0`, [{ key: "a", value: "1" }], { ...opts, batch }),
		await viewData.writeRowProperties(plugin, `${first.id}#1`, [{ key: "b", value: "2" }], { ...opts, batch }),
	]);
	assert.deepEqual(results, [true, true], "the second FLATTEN copy isn't falsely refused");
	assert.equal(files["N.md"].text, "- [ ] Review [who:: Ana] [a:: 1] [b:: 2]\n- [ ] Review [who:: Bob]");
	// And the exact round-2 scenario through the real write path.
	const gone = { "N.md": { text: "- [ ] Review [who:: Bob]" } };
	const p2 = fakePlugin(gone);
	assert.equal(await viewData.writeRowProperties(p2, first.id, [{ key: "status", value: "Done" }], { ...opts, onRefuse: () => {} }), false);
	assert.equal(gone["N.md"].text, "- [ ] Review [who:: Bob]", "Bob is untouched");
});

await atest("R2.12a an unchanged task write is a success, like a frontmatter no-op (CL note)", async () => {
	const files = { "T.md": { text: "- [ ] Ship [status:: Done]" }, "F.md": { fm: { status: "Done" } } };
	const plugin = fakePlugin(files);
	const [t] = tasks.parseTasks(files["T.md"].text, "T.md", "T");
	assert.equal(await viewData.writeRowProperties(plugin, t.id, [{ key: "status", value: "Done" }], { expectRaw: t.raw }), true);
	assert.equal(await viewData.writeRowProperties(plugin, "F.md", [{ key: "status", value: "Done" }]), true);
	assert.equal(plugin.undo.canUndo(), false, "neither records an undo entry");
});

/** A task Row as resolveRows builds it, enough for writeRowFields. */
function taskRowOf(path, text, frontmatter = {}) {
	const note = { path, name: path.replace(/\.md$/, ""), folder: "", ext: "md", tags: [], ctime: 0, mtime: 0, size: 0, frontmatter };
	note.tasks = tasks.parseTasks(text, path, note.name);
	return taskRow.makeTaskRow(note, note.tasks[0]);
}

await atest("R2.12b a task-line field sharing a formula's name is writable (CL note)", async () => {
	const files = { "T.md": { text: "- [ ] Ship [score:: 5]" } };
	const plugin = fakePlugin(files);
	const row = taskRowOf("T.md", files["T.md"].text);
	assert.equal(await viewData.writeRowFields(plugin, row, [{ key: "score", value: 7 }], { formulas: { score: "1 + 1" } }), true);
	assert.equal(files["T.md"].text, "- [ ] Ship [score:: 7]");
});

await atest("R2.10 a note.X write from a task row is refused, never routed to the line (Copilot 7)", async () => {
	const files = { "T.md": { text: "- [ ] Ship [status:: Task]" } };
	const plugin = fakePlugin(files);
	const row = taskRowOf("T.md", files["T.md"].text, { status: "Project" });
	assert.equal(row.scope.get("note.status"), "Project", "note.status reads the host note");
	assert.equal(row.scope.get("status"), "Task", "the bare name reads the task");
	const reasons = [];
	assert.equal(await viewData.writeRowFields(plugin, row, [{ key: "note.status", value: "Done" }], { onRefuse: (_n, r) => reasons.push(r) }), false);
	assert.match(reasons[0], /property of the note/);
	assert.equal(files["T.md"].text, "- [ ] Ship [status:: Task]", "the task line is untouched");
});

await atest("R2.9 a write decides 'formula?' by its own view, never the last-resolved one (Copilot 5)", async () => {
	const files = { "X.md": { fm: {} } };
	// Another open base, resolved last, has a formula named `status`.
	const plugin = fakePlugin(files, { globalFormulas: { status: '"x"' } });
	assert.equal(await viewData.writeRowProperties(plugin, "X.md", [{ key: "status", value: "Done" }]), true);
	assert.equal(files["X.md"].fm.status, "Done");
	// … while the view's own formulas still protect its formula fields.
	assert.equal(await viewData.writeRowProperties(plugin, "X.md", [{ key: "margin", value: 1 }], { formulas: { margin: "1" }, onRefuse: () => {} }), false);
});

await atest("R2.11d broken formulas and color rules are reported, once per source", async () => {
	const files = {
		"B.base": { text: JSON.stringify({ formulas: { good: "1 + 1", bad: "bogus(1)", method: 'status.contains("x")' }, filters: { and: ['nope("x")'] } }) },
	};
	const plugin = fakePlugin(files, {
		settings: {
			activeBasePath: "B.base",
			colorRules: [
				{ id: "1", label: "Hot", expression: "priority.frobnicate()", color: "red" },
				{ id: "2", label: "Fine", expression: 'priority == "high"', color: "blue" },
			],
		},
	});
	await viewData.resolveViewRows(plugin.app, plugin);
	const sources = plugin.broken.map((b) => b.source).sort();
	assert.deepEqual(sources, ['bogus(1)', 'nope("x")', "priority.frobnicate()"]);
	assert.ok(plugin.broken.every((b) => /Unknown function/.test(b.error)));
	assert.ok(plugin.broken.some((b) => /formula "bad"/.test(b.where)), "the formula is named");
	assert.ok(plugin.broken.some((b) => /color rule "Hot"/.test(b.where)), "the color rule is named");
	assert.equal(plugin.bodyFailureChecks, 1, "R2.12d: every resolve checks for unreadable notes");
});

// =============================================================================
// Review round 3
// =============================================================================

test("R3.1 byte-identical twins: deleting the first refuses the stale write (Codex / Copilot)", () => {
	const doc = "- [ ] Review\n- [ ] Review";
	const [first, second] = tasks.parseTasks(doc, "N.md", "N");
	assert.equal(first.twinCount, 2, "the rendered twin count is carried");
	assert.equal(first.raw, second.raw, "same raw: the line check alone can't tell them apart");
	const after = "- [ ] Review"; // the first was deleted; the survivor is on line 0, occurrence 0
	const r = tasks.spliceTaskLine(after, tasks.parseTaskId(first.id), [{ key: "status", value: "Done" }], first.raw, first.twinCount);
	assert.equal(r.status, "notfound", "the twin count changed (2 → 1): refused");
	assert.equal(r.text, after, "the survivor is untouched");
	// Both still there: the write lands.
	assert.equal(tasks.spliceTaskLine(doc, tasks.parseTaskId(first.id), [{ key: "x", value: "1" }], first.raw, first.twinCount).status, "written");
	// A third twin appended elsewhere also changes the numbering basis: refused.
	assert.equal(tasks.spliceTaskLine(`${doc}\n- [ ] Review`, tasks.parseTaskId(first.id), [{ key: "x", value: "1" }], first.raw, 2).status, "notfound");
	// A unique task is unaffected by the count.
	const [solo] = tasks.parseTasks("- [ ] Solo", "S.md", "S");
	assert.equal(solo.twinCount, 1);
	assert.equal(tasks.spliceTaskLine("- [ ] Solo", tasks.parseTaskId(solo.id), [{ key: "x", value: "1" }], solo.raw, solo.twinCount).status, "written");
});

test("R3.2 `[Status:: A] [status:: B]`: a `status` write edits the exact-case field (Codex)", () => {
	const line = "- [ ] Work [Status:: A] [status:: B]";
	const [t] = tasks.parseTasks(line, "W.md", "W");
	assert.equal(t.fields.status, "B", "the row reads the exact key");
	const w = tasks.applyTaskWrites(line, [{ key: "status", value: "C" }]);
	assert.equal(w.refused, undefined);
	assert.equal(w.raw, "- [ ] Work [Status:: A] [status:: C]", "`Status` is left alone");
	const W = tasks.applyTaskWrites(line, [{ key: "Status", value: "Z" }]);
	assert.equal(W.raw, "- [ ] Work [Status:: Z] [status:: B]", "and the other spelling edits its own field");
	// No exact span, two case-variants: there is no telling which is meant.
	const amb = tasks.applyTaskWrites("- [ ] Work [Status:: A] [STATUS:: B]", [{ key: "status", value: "C" }]);
	assert.match(amb.refused ?? "", /differ only by case/);
	assert.equal(amb.raw, "- [ ] Work [Status:: A] [STATUS:: B]");
	assert.match(tasks.applyTaskWrites(line, [{ key: "status", remove: true }]).refused ?? "", /differ only by case/, "a removal is ambiguous too");
	// One case-variant is still found and keeps its spelling.
	assert.equal(tasks.applyTaskWrites("- [ ] Work [Status:: A]", [{ key: "status", value: "C" }]).raw, "- [ ] Work [Status:: C]");
});

test("R3.3 a task field literally named `note.status` is not the host note's property (Codex)", () => {
	const note = { path: "P.md", name: "P", folder: "", ext: "md", tags: [], ctime: 0, mtime: 0, size: 0, frontmatter: { status: "Project" } };
	note.tasks = tasks.parseTasks("- [ ] Ship [note.status:: Other]", "P.md", "P");
	const row = taskRow.makeTaskRow(note, note.tasks[0], { total: "1 + 1" });
	assert.equal(note.tasks[0].fields["note.status"], "Other", "the line does carry the literal field");
	assert.equal(row.scope.get("note.status"), "Project", "note.status still reads the host note");
	assert.equal(row.scope.get("formula.total"), 2, "formula.X too");
	const refused = taskRow.taskWriteKey("note.status", {}, note.tasks[0].fields);
	assert.ok("refused" in refused, "and the write is refused, literal task field or not");
	const flat = taskRow.makeTaskRow(note, note.tasks[0], {}, undefined, { "note.status": "bound" });
	assert.equal(flat.scope.get("note.status"), "bound", "a FLATTEN binding spelled note.x still wins");
});

test("R3.4a merge rename (Doing → existing Done) then undo puts both columns back (Claude)", () => {
	const maps = {
		kanbanColorOverrides: { Done: "green" },
		kanbanColumnOrder: { status: ["Todo", "Doing", "Done"] },
		kanbanWipLimits: { Done: 10, Doing: 3 },
		kanbanCollapsedColumns: { Done: true },
		kanbanExtraColumns: {},
	};
	const original = JSON.parse(JSON.stringify(maps));
	const rec = kanban.renameColumnSettings(maps, "status", "Doing", "Done");
	assert.deepEqual(maps.kanbanColumnOrder.status, ["Todo", "Done"]);
	assert.equal(maps.kanbanWipLimits.Done, 3, "the merge carries Doing's limit");
	assert.equal(kanban.undoColumnRename(maps, rec, { restored: 2, total: 2 }), true);
	assert.deepEqual(maps, original, "Done keeps its color/WIP/collapse, Doing gets nothing of Done's, order restored");
});

test("R3.4b a re-created `from` column keeps its newer settings on undo (Claude / Codex)", () => {
	const maps = {
		kanbanColorOverrides: { A: "red" },
		kanbanColumnOrder: { status: ["A", "X"] },
		kanbanWipLimits: {},
		kanbanCollapsedColumns: {},
		kanbanExtraColumns: { status: ["A"] },
	};
	const rec = kanban.renameColumnSettings(maps, "status", "A", "B");
	assert.deepEqual(maps.kanbanColorOverrides, { B: "red" });
	// The user re-creates A and colors it.
	maps.kanbanColorOverrides.A = "yellow";
	maps.kanbanExtraColumns.status.push("A");
	maps.kanbanColumnOrder.status.push("A");
	kanban.undoColumnRename(maps, rec, { restored: 1, total: 1 });
	assert.deepEqual(maps.kanbanColorOverrides, { A: "yellow" }, "the newer A color survives; B's moved color is dropped");
	assert.deepEqual(maps.kanbanColumnOrder.status, ["X", "A"], "B (new with the rename) leaves the order; A stays where the user put it");
	assert.deepEqual(maps.kanbanExtraColumns.status, ["A"]);
});

test("R3.6 frontmatter `Status` + a task's `[status:: Doing]`: the write isn't redirected to `Status` (Claude)", () => {
	const body = "- [ ] thing [status:: Doing]\n";
	const read = inlineFields.parseInlineFields(body);
	const shadow = inlineFields.parseInlineFields(body, { skipTaskLines: true });
	const p = undo.planFrontmatterWrites({ Status: "Todo" }, [{ key: "status", value: "Done" }], shadow, read);
	assert.equal(p.status, "refused", "the row reads the task-line `status`, so writing `Status` would change nothing visible");
	assert.match(p.reason, /inline field/);
	// R2.8 still holds: no case-variant up top, so a new exact key outranks the inline one.
	assert.equal(undo.planFrontmatterWrites({ title: "P" }, [{ key: "status", value: "Done" }], shadow, read).status, "write");
});

test("R3.8 a task-line field sharing a formula's name is editable from menus/guards (Claude)", () => {
	const note = { path: "T.md", name: "T", folder: "", ext: "md", tags: [], ctime: 0, mtime: 0, size: 0, frontmatter: {} };
	note.tasks = tasks.parseTasks("- [ ] Ship [score:: 5]\n- [ ] Plain", "T.md", "T");
	const own = taskRow.makeTaskRow(note, note.tasks[0]);
	const plain = taskRow.makeTaskRow(note, note.tasks[1]);
	const formulas = { score: "1 + 1" };
	assert.equal(rowActions.isComputedField("score", formulas, own), false, "the line carries it: writable");
	assert.equal(rowActions.isComputedField("score", formulas, plain), true, "a task without it: the formula");
	assert.equal(rowActions.isComputedField("score", formulas), true, "no row: the note rule");
	assert.equal(rowActions.isComputedField("file.name", {}, own), true);
	assert.equal(taskRow.fieldIsComputed("score", formulas, {}, { score: 5 }), false);
});

test("R3.N2 a board grouped by `assignees` over FLATTEN `note.assignees` edits one element (Copilot)", () => {
	const row = {
		id: "P.md#1",
		name: "P",
		note: { path: "P.md", name: "P", frontmatter: { assignees: ["Ana", "Bob"] } },
		scope: { get: (k) => (k === "note.assignees" ? "Bob" : undefined) },
		flatten: { binding: "note.assignees", expression: "note.assignees" },
	};
	const marked = flatten.flattenElementWrites(row, [{ key: "assignees", value: "Carol" }]);
	assert.deepEqual(marked[0].listElement, { value: "Bob", fromList: true }, "the write is marked as an element write");
	assert.deepEqual(applyPlan({ assignees: ["Ana", "Bob"] }, plan({ assignees: ["Ana", "Bob"] }, marked)), { assignees: ["Ana", "Carol"] }, "Ana survives");
	assert.equal(flatten.flattenElementWrites(row, [{ key: "status", value: "x" }])[0].listElement, undefined, "other keys pass through");
});

await atest("R3.5 an unreadable body refuses the write instead of skipping the shadow check (Copilot)", async () => {
	const files = { "X.md": { fm: {}, text: "status:: Draft\n" } };
	const plugin = fakePlugin(files, { settings: { inlineFields: true } });
	plugin.app.vault.cachedRead = async () => {
		throw new Error("EBUSY");
	};
	const reasons = [];
	assert.equal(await viewData.writeRowProperties(plugin, "X.md", [{ key: "status", value: "Done" }], { onRefuse: (_n, r) => reasons.push(r) }), false);
	assert.match(reasons[0], /couldn't be read/);
	assert.deepEqual(files["X.md"].fm, {}, "no frontmatter twin was created");
	// Inline fields OFF: there is nothing to check, the write goes through.
	const off = fakePlugin({ "Y.md": { fm: {} } });
	off.app.vault.cachedRead = plugin.app.vault.cachedRead;
	assert.equal(await viewData.writeRowProperties(off, "Y.md", [{ key: "status", value: "Done" }]), true);
});

await atest("R3.6 the live write path judges the exact key on the read-side map (task lines included)", async () => {
	const files = { "X.md": { fm: { Status: "Todo" }, text: "---\nStatus: Todo\n---\n- [ ] thing [status:: Doing]\n" } };
	const plugin = fakePlugin(files, { settings: { inlineFields: true } });
	const reasons = [];
	assert.equal(await viewData.writeRowProperties(plugin, "X.md", [{ key: "status", value: "Done" }], { onRefuse: (_n, r) => reasons.push(r) }), false);
	assert.deepEqual(files["X.md"].fm, { Status: "Todo" }, "`Status` is not silently changed");
});

test("R4 undo leaves a slot the rename never moved alone", () => {
	const maps = {
		kanbanColorOverrides: {},
		kanbanColumnOrder: { status: ["Todo", "Doing"] },
		kanbanWipLimits: {},
		kanbanCollapsedColumns: {},
		kanbanExtraColumns: {},
	};
	const rec = kanban.renameColumnSettings(maps, "status", "Doing", "Active");
	maps.kanbanColorOverrides.Active = "130"; // colored after the rename
	assert.equal(kanban.undoColumnRename(maps, rec, { restored: 1, total: 1 }), true);
	assert.deepEqual(maps.kanbanColorOverrides, { Active: "130" });
	assert.deepEqual(maps.kanbanColumnOrder.status, ["Todo", "Doing"]);
});

test("R4 formula.X naming a real formula is read-only on a task row", () => {
	const formulas = { total: "a + b" };
	const fields = { "formula.total": 5 };
	assert.ok("refused" in taskRow.taskWriteKey("formula.total", formulas, fields));
	assert.equal(taskRow.fieldIsComputed("formula.total", formulas, undefined, fields), true);
	assert.deepEqual(taskRow.taskWriteKey("formula.other", formulas, { "formula.other": 1 }), { key: "formula.other" });
});

console.log(`writeback hardening tests passed (${count})`);

# Changelog

All notable changes to Bases Power Pack are documented here. This project follows
[Semantic Versioning](https://semver.org/).

## [1.32.0] - 2026-12-31

A polish release: a first-hour walkthrough in Obsidian plus three more rounds of
outside-model review (Codex, Copilot, Claude), aimed at what a new user sees and
what breaks quietly.

### Fixed
- **A broken or missing `.base` file no longer shows every note in the vault.** If
  the active base couldn't be read (deleted, invalid YAML, not a base), the views
  silently dropped its filters. They now show nothing, say why next to the base
  name, and point you at the file or the setting.
- **A typo in a base filter no longer shows every note.** An unknown operator such as
  `adn:` used to count as "no constraint"; it is now reported like any other
  broken base. An empty `filters:`, `and:` or `not:` still means no constraint.
- **Renaming or moving the active base keeps the views working**: the setting
  follows the file instead of pointing at the old path.
- **Views moved to a pop-out window work fully.** Right-click menus, Gantt
  dependency drags and touch drags failed in pop-outs.
- **Gantt: one old note no longer pushes everything off the timeline.** When your
  dates span more than two years, the timeline is placed around today; items
  outside it are counted, and a bar that starts earlier is cut at the edge.
- **Gantt: an end date before the start is flagged** (dashed red outline, with the
  real dates in the tooltip) instead of being drawn as a normal one-day bar. Moving
  it is refused until it's fixed; dragging its right edge repairs it.
- **Typing an expression in settings no longer stacks error pop-ups.** Every
  half-typed prefix used to raise its own 10-second notice. The field now turns red
  with the error in its tooltip, and a still-broken expression is reported once
  when you close settings. Settings edits also repaint open views once you pause
  typing, not on every keystroke.
- **The native Bases "Kanban" view explains an empty board in its own terms**
  (set the view's Group by) instead of showing an internal property name and
  pointing at Power Pack settings that can't change it.
- **Empty views say the real reason.** Outline, Pivot, Dashboard, Feed, Gallery,
  Calendar and Gantt now tell "the base or saved filter matches no notes" apart
  from "your notes lack this property". Outline also explains nesting when nothing
  is nested yet.
- **"Card detail fields" updates open views immediately.**
- **"New Kanban board" no longer silently re-points your board.** It keeps your
  quick-add folder, says when it changes the group-by, and warns when an active
  base, saved filter or task rows may hide the sample cards.
- **Reordering or moving a column while searching or hiding Done keeps the hidden
  columns in place**, and a newly added column always lands at the far right.
- **Roll-ups follow the search box**, summarising the cards you're looking at.
- **Colored calendar events are readable** in every hue (white on yellow and green
  was about 2:1 contrast).
- A view closed while it was still loading can no longer repaint afterwards, and a
  failed background repaint is logged instead of vanishing.
- A hand-edited `data.json` with a wrong-typed value no longer crashes a view.
- "Copy YAML" in the Dataview converter says when the clipboard refuses.

### Changed
- **Fresh boards run in workflow order** — Backlog, To do, In progress, Review,
  Done — instead of the order the vault listed the notes. A column order you set
  by dragging still wins.
- **Common stages have fixed colors** everywhere: Done green, In progress amber,
  Blocked red, Review purple. ("Done" and "In progress" used to share a lime.)
- **Gantt fills the pane** for a short plan, and when no note has the end property
  it says so and offers a one-click switch (for example to `due`).
- Column titles stay on one line (long ones end in "…", full name on hover).
- Calendar's previous/next buttons are proper icons; chart titles are sentence case.
- The Dataview converter command is always listed; on Lite it explains it's Premium.
- "(Lite)" is gone from the Kanban command and settings heading.
- Expression fields in settings (filters, color rules, FLATTEN, pivot and dashboard
  values, card formula, roll-ups) show a red outline when they can't be read.
- Release assets are just `main.js`, `manifest.json` and `styles.css`.

### Internal
- The settings schema and defaults moved to `src/settingsSchema.ts`.

## [1.31.0] - 2026-12-31

A hardening release: four rounds of outside-model review (Codex, Copilot) plus
independent code reviewers, checked live in Obsidian 1.15.1.

### Fixed — data loss
- **A settings file that can't be read is no longer replaced with defaults.** If
  `data.json` was truncated by a crash or a sync conflict, the plugin loaded
  defaults and the next save of anything wrote them over your saved filters,
  column sets, automations and license key. The unreadable file is now kept as
  `data.unreadable-<time>.json`; if even that fails, nothing is saved until you
  reload Obsidian. A save that fails now tells you instead of failing silently.
- **Undo no longer overwrites edits made after the change.** Undoing a card move
  used to write the old value back even if you (or another plugin) had changed
  the note since. Undo now checks each field still holds what the plugin wrote,
  and skips that note with a message if it doesn't.
- **Edits and undo run one at a time.** A bulk move and an edit made while it was
  running could leave undo restoring the wrong value; two quick Undo clicks
  could scramble each other.
- **A task card can no longer write to its twin.** With two tasks of the same
  text, deleting one while its card was still on screen let the next edit of
  that card change the other task. Such writes are now refused until the view
  refreshes.
- **Inline fields are no longer shadowed.** Moving a card whose value lives in a
  body `key:: value` field (or a FLATTEN list built from inline fields) wrote a
  frontmatter key that hid the body value, and a list collapsed to one item.
  Those writes are now refused with an explanation.
- **Formula fields can't be edited by accident.** "Edit field…" was offered for a
  base formula, and saving it wrote a frontmatter key that silently replaced
  the formula for that note.
- **Column rename works on task boards and FLATTEN boards**, edits the task lines
  and list elements it should, and undoing it restores the column's color, WIP
  limit, position and collapsed state without undoing later changes.
- **One card drop no longer rewrites a whole column.** Dropping a card into a
  column of unranked cards wrote a rank to every card in it (thousands of note
  writes on a big backlog); only the cards that need a rank get one.
- A stale FLATTEN card no longer replaces a value that someone changed to a
  single item; a field spelled `Status:` is updated instead of a duplicate
  `status:` being added; on a task line with `[Status:: …]` and `[status:: …]`
  the right one is edited.

### Fixed
- **Bases made in Obsidian now work in the Pro views.** Filters and formulas
  written in Obsidian's own syntax (`file.inFolder("…")`, `file.hasTag`,
  `file.hasLink`, `file.hasProperty`, `note.status`, `formula.total`, `now()`,
  `.contains()`, `.isEmpty()`, `.startsWith()`, `.endsWith()`, `.lower()`,
  `.upper()`, and date ± `"1 week"`) matched nothing, so the board was empty.
  A filter, formula or color rule that can't be understood is now reported
  instead of quietly emptying the view.
- **`due < today()` no longer matches notes with no due date**, so an "Overdue"
  filter or color rule stops flagging every undated card. (Any `<`, `>`, `<=`,
  `>=` comparison with a missing value is now false.)
- **Dates no longer shift by a day outside UTC.** `date()` on a date-time such as
  `2026-06-01T09:00` was compared and shifted by its UTC day.
- `file.mtime` / `file.ctime` can be compared with dates and passed to `date()`.
- Impossible dates such as `2026-02-31` are ignored instead of shown as March 3
  on the Gantt chart (where a drag could write the shifted date back).
- **DQL import:** `WHERE !…` clauses were dropped without a word, and `TASK`
  queries used Dataview field names (`completed`, `text`, `status`) that task
  rows don't have, giving an empty view. Both now convert, and anything that
  can't is reported.
- An emoji date or priority inside an inline-code span on a task line is no
  longer treated as the task's metadata (or rewritten by a reschedule).
- The Outline view no longer slows to a crawl, or crashes, on deep parent
  chains, and no longer marks a note as part of a cycle just because it leads
  into one.
- Views now repaint when a note is deleted or renamed outside them.
- Quick-add: a column name with `/` or `:` no longer breaks the new note's path,
  and quick-add on a task board creates a task the board shows.
- Gantt keyboard moves no longer skip days when keys repeat, and no longer push
  no-op entries that evicted your undo history.
- A note whose body couldn't be read is retried instead of staying blank, and
  you're told how many couldn't be read.
- Fields named like built-in JavaScript properties (`constructor`) work.

### Changed
- A write that changes a value's type (`5` → `"5"`) is now a real edit.
- On task rows, `note.status` reads the host note's own property.
- Faster: the group-by key list is cached, broken expressions are no longer
  re-parsed for every row, and a resolve that raced a note change is no longer
  cached with stale data.

## [1.30.1] - 2026-11-28

Fixes from an outside-model review (Grok, Copilot).

### Fixed
- **A comma inside a wikilink no longer breaks it.** A dependency or parent link such as
  `[[Q1, Planning]]` or `[[Alpha|The Alpha, revised]]` was split at the comma, so the
  **Blocked** badge, subtasks and Gantt arrows looked up two notes that don't exist, and
  adding a Gantt dependency wrote the broken halves back into the property. Editing a list
  field on a card split such links the same way.
- **The Priority sort now ranks words.** It compared priorities as numbers, so `high`,
  `medium`, `low` (and `p0`–`p4`) all tied and the column fell back to name order. They now
  sort high → medium → low, using the same table as the priority chips; numeric priorities
  still sort larger-first, and cards without a priority go last.
- Clicking a card field and clicking away without changing it no longer writes the note.
- The circular-dependency notice no longer claims a direct dependency when the loop runs
  through other tasks.

## [1.30.0] - 2026-11-22

### Added
- **Gantt dependencies, edited on the timeline (#2).** Dependencies now draw as arrows
  from a predecessor's end to its successor's start (finish-to-start). Create one by
  dragging the dot after a bar onto another bar, or from a bar's menu (**Add predecessor…** /
  **Add successor…** open a task picker). Click an arrow to open either note or remove the
  link; the bar menu also lists **Remove dependency on …**. Arrows update immediately.
- **Schedule warnings.** A successor that starts on or before its predecessor's last day
  gets a red outline and a dashed red arrow; a task waiting on a predecessor that isn't
  done is striped. Both are explained in the bar's tooltip and screen-reader label.
- **Circular dependencies are refused** with a notice naming the loop, and the picker
  never offers a task that would create one.
- The dependency property is the same one the Kanban **Blocked** badge uses, now also
  pickable from the Gantt toolbar (**Depends on**). Writes keep your existing entries
  verbatim (wikilinks, paths, aliases) and store a list, so multi-dependency notes and
  ordinary frontmatter keep working. Every edit is undoable.

## [1.29.2] - 2026-11-21

**Does what it says.** A fix-only pass checking every documented behaviour against the
code. No new features.

### Fixed
- **Kanban manual order:** dragging or Move up/down on cards with no rank now follows the
  order shown on screen. Ties used to be planned by name, so a drop could be ignored or the
  whole column renumbered into alphabetical order.
- **Kanban touch drag:** putting a card back where you picked it up is a no-op (it used to
  jump to the bottom of the column); under name/due/priority/modified sorts a touch drop
  only changes column/lane and no longer writes rank to the whole column.
- **Kanban mouse drag:** background refreshes are held for the drag, and the edge
  auto-scroll loop is always stopped, so a refresh mid-drag can't strand it.
- **Kanban:** selection count drops cards that were deleted or renamed; computed fields
  (`file.tags`, `file.folder`, formulas) are read-only instead of writing a bogus
  property; Enter on a focused card honours "Card click opens"; renaming a card on a
  read-only board no longer makes it draggable.
- **Gantt:** a cancelled touch/pen gesture snaps the bar back instead of committing a move.
- **Filters:** `<`/`>` on strings that share a leading number (`"10:30"` vs `"10:45"`,
  `"2026-05"` vs `"2026-06"`, `"1.2.3"` vs `"1.2.9"`) now compare the whole value.
- Properties named `constructor`/`toString` (frontmatter or inline) no longer resolve to
  built-in functions.
- **Outline:** `parent: "[[My Project]]"` links resolve when the note lives in a subfolder
  (unique name only; ambiguous names stay unresolved). Reparenting task/FLATTEN rows now
  explains that it needs whole-note rows instead of failing with "unknown note".
- **Swimlanes:** building lanes is linear (was quadratic — seconds per render with a
  high-cardinality lane property) and lanes past the cap are never built.
- **DQL importer:** `date(2026-06-01)` stays a date; `this.`, `striptime`, `file.cday` and
  `file.mday` are reported as unsupported instead of silently changing the filter;
  `econtains`/`containsword` warn that matching is approximate; string values containing
  parentheses are kept; `FROM -(#a OR #b)` negates the whole group; dropping a middle FROM
  source no longer produces an unparsable filter; lower-case one-line queries split into
  clauses.
- Editing the active `.base` file repaints open views; "Create base and open view" refreshes
  an already-open view.
- A rejected license key shows its reason immediately; the buy link always uses the
  current URL instead of one saved by an early install.
- README: Calendar layouts are month/week/agenda (there is no day view); the "New Kanban
  board" command is listed.

## [1.29.1] - 2026-10-16

**Writeback safety.** Two independent code reviews of 1.29.0's task and FLATTEN
writeback found ways an edit could change a note in ways you didn't ask for. This
release fixes all of them. If you use task rows or FLATTEN, please update.

### Fixed
- **Wikilinks are kept.** Writing a link-valued task field (`[project:: [[Beta]]]`),
  for example by dragging a task card between project columns, wrote `{{Beta}}`
  instead. Undoing any edit to a link field did the same.
- **Undo restores exactly what was there.** Undoing a task edit now puts back the
  original line byte for byte. It used to write back the parsed value, so `007`
  came back as `7`, `TRUE` as `true`, and a value in `code` came back empty. If
  you have edited the task again since, undo now leaves your newer edit alone and
  says so. Multi-card undo also reverses in the right order.
- **Identical tasks stay separate.** With two tasks that read the same
  (`- [ ] Review`), inserting a line above them could make the next write land on
  the other one. That write is now refused instead.
- **FLATTEN edits one value, not the whole list.** Dragging Bob's card to Carol on
  a board flattened by `assignees` replaced `[Ana, Bob]` with just `Carol`. Now only
  Bob changes. This applies to drags, multi-select moves, bulk edit, inline
  editing, the edit dialog, the calendar and Gantt. A FLATTEN binding that is an
  alias or an expression, where there is no property to edit, is refused with a
  message. An "empty" card (with *keep empty*) can now be dragged into a column.
- **Writes never land in code or comments.** A stale write could edit a fenced or
  `%%commented%%` copy of a task, and code fenced inside a list item was read as
  live tasks.
- **Values can't break the note.** A value containing a backtick, `%%`, or a line
  break could turn the rest of the line into code, hide every later task in the
  note, or split the task. Field names are checked, and the built-in `task.*`
  values (section, text, line, …) can no longer be "set" into junk fields.
- **Edits only touch what they change.** Rescheduling no longer collapses spacing
  elsewhere on the line (including inside inline code), keeps the scheduled emoji
  you typed (⌛ or ⏳), and removing a field removes it everywhere it is set.

### Changed
- Every task edit is now re-read before it is saved. If the result isn't exactly
  what was asked (the task's own text would change, another field would change, or
  the new value wouldn't read back), nothing is written and a notice explains why.
- On a task line, a whole-line `due:: 2026-01-01` (with no brackets) is treated as
  the task's text, not as a field, matching how it was always displayed.
- When one change writes the same task field twice, the last write wins, as it
  already did for frontmatter.

## [1.29.0] - 2026-10-16

**Beyond Bases.** Bases reads frontmatter and counts whole files. This release adds
the four things it structurally cannot do — the four that keep a Dataview vault from
moving across — plus a one-paste importer for the queries you already have.

### Added
- **Inline fields (premium, opt-in).** Dataview-style `key:: value` written in a note
  BODY is now a real property, available to every view, filter, formula, roll-up, and
  colour rule. Handles the full-line form, `[key:: value]`, `(key:: value)`, repeated
  keys (collected into a list), and comma lists. Frontmatter wins on a key collision.
  Fenced code, inline code spans, `%%comments%%`, markdown tables, and YAML
  frontmatter are all excluded, so documentation examples never become live data.
- **Task rows (premium, opt-in).** Set **Row source** to *Tasks* and every `- [ ]`
  checkbox becomes its own row — with its own due date, priority, and assignee, and
  inheriting its note's properties so the whole vault's tasks can be grouped by
  project. **Every view gets this at once**: kanban drag, calendar reschedule, Gantt
  resize, pivot, dashboard, bulk edit, and undo. Writes land on the checkbox LINE,
  and the Tasks-plugin emoji shorthand (📅 🛫 ⏳ ✅ ➕ ❌ 🆔 ⛔, and the five priority
  levels) is updated in place rather than duplicated as a competing field. Exposes
  `task.status`, `task.done`, `task.checked`, `task.text`, `task.section`,
  `task.line`, `task.level`, `task.tags`, and `task.parent`.
- **Link traversal (premium, opt-in).** `project.status` reads the property off the
  note that `project` links to, up to four hops. Adds `file.inlinks`,
  `file.outlinks`, `file.inlinkCount`, and `file.outlinkCount`.
- **FLATTEN (premium).** A list property expands into one row per value, so a note
  with three assignees becomes three cards — per-person boards and tag matrices are
  now expressible. The base's formulas are recomputed against the flattened value,
  not the original list. Optionally keeps an "unassigned" row.
- **Dataview query converter (premium).** *Convert a Dataview query to a base* takes
  a DQL query and writes a `.base` file plus the matching view. Reads TABLE / LIST /
  TASK / CALENDAR with `FROM`, `WHERE`, `SORT`, `GROUP BY`, `FLATTEN`, and `LIMIT`;
  translates `=`→`==`, `and`/`or`/`not`, `date(today)`, `choice()`, and tag / folder
  / link sources. **Anything it cannot convert is reported and left out, never
  guessed at** — and the reason is written into the generated `.base` as a comment,
  because a filter that silently went missing is worse than one that is visibly
  absent.
- `file.taskCount`, `file.openTaskCount`, and `file.doneTaskCount` on note rows.
- `hastag(file.tags, "project")` in the expression engine — matches nested
  `#project/alpha`, which plain `contains()` cannot express.

### Changed
- Inline editing, bulk toggle, and Move Rules now read a row's current value through
  its **scope** rather than the note's frontmatter, so they see inline fields and
  task-line values instead of silently treating them as empty.
- The link graph is memoized against the data version instead of being rebuilt on
  every resolve.

### Notes
- All four switches are **off by default**. The note-body index is built only when a
  feature needs it, is keyed on (mtime, size) so a steady state re-reads nothing, and
  yields to the UI between batches.
- A task write is **refused** — with a notice — when the task can no longer be located
  unambiguously (it was deleted, or an identical twin exists after the line moved).
  A visible no-op is better than confidently editing the wrong line.

## [1.23.0] - 2026-07-24

Bases Power Pack is now a **native Bases view** — a **"Kanban"** option inside
Obsidian's Bases view dropdown — alongside the standalone board. Requires Obsidian
1.10+.

### Added
- **Native Kanban Bases view.** Open a base, set a **Group by** property, and choose
  **Kanban** in the view dropdown. Columns come from the group-by; **drag cards between
  columns** to change the property, **drag between two cards** to reorder (saved to a
  `rank` property), **reorder / add / remove / color** columns, **right-click** cards and
  columns for actions (open, rename, delete, move, add note), see **card property chips**
  (your *Card detail fields*), and **Ctrl/Cmd+hover** to preview. It reuses your board
  settings (column order, colors, extra columns), so it stays in sync with the standalone
  board. A `file.*`/`formula.*` group-by renders read-only (only `note.*` properties are
  written back). The standalone views are unchanged.

### Changed
- **`minAppVersion` is now 1.10.0** (the Bases view API requires it). Anyone on an older
  Obsidian keeps the last compatible release automatically via `versions.json` — no one is
  stranded.
- **Card hover preview now uses Ctrl/Cmd+hover** on both boards. A plain-hover popover sat
  on top of the card and blocked dragging; requiring the modifier keeps drag reliable
  while still offering a preview on demand.

## [1.22.0] - 2026-07-24

### Added
- **Floating editor.** Open a card's note in a real, editable editor floating over the
  board — no tab switch. Use it from the card menu ("Open in floating editor"), or set
  **Settings → Card click opens → floating editor** to make a plain click open it. (Falls
  back to a split pane if the floating view is unavailable.)
- **"New Kanban board" command.** One command scaffolds a `Tasks` folder and three sample
  notes across To Do / Doing / Done, groups the board by `status`, and opens it — a
  populated board in one step. Idempotent: it won't overwrite notes you already have.
- **Predefined column sets.** Define named layouts in settings — an ordered set of columns,
  each with a color and an optional "done" marker — then apply one from the board's
  **Column set** control to set the group-by, order, colors, and done value at once.

## [1.21.2] - 2026-07-24

Two runtime fixes found by a device-vs-code audit.

### Fixed
- **Cover images resolve for Markdown-embed values with encoded spaces.** A card (or
  gallery) image property written as a Markdown embed to a spaced filename — e.g.
  `![](Attachments/my%20photo.png)`, which is how Obsidian writes it when
  *Use [[Wikilinks]]* is off — now percent-decodes so the file is found. Wikilinks,
  plain paths, and URLs are unchanged.
- **Touch drag no longer aborts on mobile.** Once a card is picked up (long-press),
  the board no longer scrolls out from under the drag: a non-passive `touchmove`
  guard now suppresses native panning for the duration of the drag (a `pointermove`
  `preventDefault` can't do this). Auto-scroll near the edges still works.

## [1.21.1] - 2026-07-24

### Fixed
- **Card hover preview now shows on a plain hover.** 1.21.0 fired the preview event
  but never registered the board as a hover-link source, so the popover only
  appeared while holding Ctrl/Cmd. The Kanban board is now a registered Page
  Preview source (no modifier needed), and it appears as a toggle under **Settings
  → Page preview**. (Requires the core **Page preview** plugin to be enabled.)

## [1.21.0] - 2026-07-24

A **Kanban feel** release: swimlanes are now free, and the board gains the polish
that best-in-class boards have — cover images, native hover previews, inline
renaming, tag-chip filtering, and collapsible columns. All additive; a board with
none of the new properties configured looks and behaves exactly as before.

### Changed
- **Swimlanes are now free.** The second-group-by banding that shipped in 1.20.0
  is no longer Premium — pick a lane property from the board's **Swimlanes**
  control or in settings. (Premium still covers the Calendar, Gantt, Outline,
  Pivot, Dashboard, Gallery and Feed views, `.base` integration, formulas,
  roll-ups, saved filters, Move Rules, rule-based color, and CSV export.)

### Added
- **Cover images on cards.** Set a **Card image property** (a path, `[[wikilink]]`,
  markdown image, or URL — the same forms the Gallery accepts) and each card shows
  a cover at the top. Blank = no covers.
- **Native hover preview.** Hovering a card triggers Obsidian's built-in Page
  Preview popover — peek at a note without opening it.
- **Inline renaming.** Rename a note from its card without a modal — the hover **✎**,
  **F2**, or the card menu — and rename a **column** by double-clicking its header
  (still confirmed for large rewrites, and it carries the column's color/order/WIP
  across the rename).
- **Tag-chip filtering.** Click a tag chip on any card to filter the board to that
  tag (keyboard-operable too).
- **Collapsible columns.** Collapse a column to a narrow strip (chevron or column
  menu) to focus the board; it still accepts drops, and the state is remembered.

## [1.20.0] - 2026-07-24

The Kanban board grows the capabilities the mainstream board still lacks —
**swimlanes** (its oldest open request), **touch drag**, **keyboard reordering**,
and **auto-scroll while dragging** — plus **multi-select** and a **date picker**.
All of it is additive: the free flat board behaves exactly as before, and every
new surface is gated or opt-in.

### Added
- **Swimlanes (Premium).** Pick a second property in the board's new **Swimlanes**
  control (or in settings) and the board splits into horizontal bands — e.g.
  columns by `status`, lanes by `owner` or `project`. Columns stay aligned across
  every lane, drag a card between lanes to rewrite the lane property, and each cell
  has its own quick-add. Move Rules, WIP limits (per column, across lanes), and
  manual rank all keep working. Leave it on **None** for the classic flat board.
- **Auto-scroll while dragging.** Drag a card (or column) near the top, bottom, or
  side edge and the board scrolls to follow, so a tall column or a board wider than
  the pane is fully reachable mid-drag — mouse and touch alike.
- **Touch drag.** Long-press a card on a phone/tablet to pick it up and drag it
  between columns, lanes, or positions, with a floating preview and the same
  auto-scroll. (The mouse board keeps native drag-and-drop unchanged.)
- **Keyboard reordering.** The card menu (⋯ or Shift+F10) gains **Move up / Move
  down in column** and, on a swimlane board, **Move to lane** — hand-ordering and
  banding without a mouse.
- **Multi-select move.** Ctrl/Cmd/Shift-click cards to select several, then drag any
  one — or use the selection bar's **Move to column** — to move the whole set at
  once, in a single undo step. Plain click still just opens the note.
- **Date picker on cards.** Clicking a date field (`due`, and your Calendar/Gantt
  date properties) to edit it now opens a real date picker instead of a text box.

## [1.19.0] - 2026-07-22

A **fix**: drag-to-reorder cards now works out of the box. The capability shipped
in 1.14.0 but was hidden behind a separate **"Manual (drag)"** sort — so anyone
who dragged a card on the default board found that nothing reordered, because the
default **"Default order"** sort never wired the card drop-targets. The two sorts
are now merged into one default **"Manual"** order that you can just drag.

### Fixed
- **Dragging a card between two others reorders it — in the default view.** The
  default **Manual** sort is now drag-aware: drop a card between two others (or on
  the top/bottom half of a card) and its position is saved to the numeric `rank`
  property, exactly as the old "Manual (drag)" sort did. Never-dragged cards keep
  their natural base/vault order until you move one, so an untouched board looks
  unchanged. Boards saved on the old **Manual (drag)** sort resolve to the same
  merged mode with no change in behavior.

### Changed
- **The Kanban Sort dropdown loses its confusing duplicate.** "Default order" and
  "Manual (drag)" — which read as two different things but only one of which let
  you drag — are collapsed into a single **"Manual — drag to reorder"** option
  (the default). The name/due/priority/recently-changed sorts are unchanged.

## [1.18.0] - 2026-07-21

A **native-match UI polish** release: the plugin's custom controls now reuse
Obsidian's own component classes and design variables, so they read as first-party
UI instead of "plugin UI." No new features, no behavior changes — just refinement.
Scoped from a five-lens control-by-control audit against Obsidian's native
conventions, then an adversarial diff review.

### Changed
- **Dropdowns are now native.** Every `<select>` (group-by, sort, aggregation, chart
  type, and the Calendar/Gantt/Outline/Gallery property pickers, plus the saved-filter
  switcher) uses Obsidian's `dropdown` styling — the same chevron, fill, border, and
  height as the rest of the app, instead of a bare browser select.
- **Icon buttons are now native.** The calendar ‹ › / Today nav, the ⋯ action button
  on every item, and the drill-panel copy/close buttons use Obsidian's `clickable-icon`
  treatment (consistent hover, color, and target size).
- **Toolbar Undo and Export** render as proper native buttons rather than faint
  segmented-control text.
- **Spacing tracks the app.** The plugin's internal spacing and radius tokens now alias
  Obsidian's native size scale (with safe fallbacks), so density and corner rounding
  follow the app instead of hardcoded pixels.
- **Settings** premium summaries read as native description text instead of boxed
  cards, and the view search field drops its redundant label (the placeholder labels
  it, matching Obsidian search inputs).

## [1.17.0] - 2026-07-21

A **hardening** release: it finishes the 1.16 orientation pass for the four views it
left behind, fixes a real frontmatter-corruption bug, and cuts wasted work on large
vaults. Scoped from a four-lens ruthless review (usability, performance,
maintainability, correctness) plus an adversarial regression pass on the diff. No
new features.

### Fixed
- **Bulk edit / Move Rules no longer corrupt string values that look numeric.**
  Setting a property to a zip code (`02134`), a zero-padded id (`007`), or a long id
  (`123456789012345678`) wrote a *different* number to your notes — the leading zero
  gone, or the value silently rounded. These are now kept as the string you typed;
  only values that round-trip through `Number()` unchanged are stored as numbers.
- **Rescheduling a `Date`-typed calendar value no longer bloats it.** Dragging a note
  whose date was stored as a real date object wrote back a `…T00:00:00.000Z`
  datetime (which could display as the previous day west of UTC). A plain date now
  stays a plain date; a genuine time like `09:00` is still preserved.
- **Kanban cards grouped by a formula/computed property can't be corrupted by a
  move.** Dragging such a card used to write a literal value that shadowed the
  formula for that one note. The move is now refused with a Notice, matching the
  existing guards on bulk edit and manual reordering.

### Changed
- **Calendar, Gantt, Outline, and Gallery now pick their driving property from the
  toolbar** — the date, start/end, parent, and cover property respectively. An empty
  view is almost always a wrong-property problem; you now fix it in one click while
  watching the effect, instead of hunting through settings. (Pivot, Dashboard, Feed,
  and Kanban already had this.)
- **Consistent, actionable empty states everywhere.** Calendar / Gantt / Outline
  replaced their bare grey sentence with the same titled empty state the other views
  use, with **Clear search** / **Open settings** actions.
- **The ⋯ actions button is now visible where it was advertised.** On Feed items,
  Calendar agenda items, and drill-down lists the hint bar promised "⋯ opens
  actions" but the button never appeared on hover on desktop. It does now.
- **Dismissed tip bars stay dismissed across restarts.** Previously a waved-away tip
  came back every time Obsidian relaunched; the dismissal is now remembered.
- **Undo button added to the Pivot and Dashboard toolbars**, so an edit made from a
  drill-down panel is reversible without the command palette — matching every other
  view.

### Performance
- **Large-vault work on every render is cut sharply.** Setting a column color, WIP
  limit, or order; adding/removing a column; and switching the group-by no longer
  drop and rebuild the entire resolved row set — these are presentation-only and now
  keep the resolve cache (the same optimization Kanban sort/hide-done already used).
- **The Kanban group-by picker no longer scans every row's frontmatter on every
  keystroke** — it reads the cached whole-vault key set instead, which also means the
  picker offers every real property even on an empty or filtered board.
- **Quick-search parses its query once per filter, not once per row** — the tokens
  are compiled and lowercased a single time instead of re-splitting the query for
  every candidate note.

## [1.16.0] - 2026-07-21

A **usability & orientation** release. Scoped from an LLM round-table critique of
the whole product (codex + hermes reached consensus), the single insight was:
*"This isn't a capability problem — it's a 'the user can't see the path' problem."*
The plugin is feature-rich to the point of hiding itself. This release makes the
next meaningful action obvious in every empty, locked, and settings state — no new
features, just a clear path through the ones already here.

### Changed
- **All 8 views are now discoverable.** The 7 premium view commands were hidden
  from the command palette for unlicensed users — the exact people who need to
  learn the views exist. They're now always visible; opening one without a license
  shows that view's built-in "what this unlocks" screen instead of nothing.
  (Programmatic `.base` access via the public API stays license-gated.)
- **First-run onboarding.** The empty Kanban board is now a "Start here" surface —
  it explains that Power Pack groups notes by a property and offers **Choose
  another property** and the add-column tile, instead of a dead-end sentence. A
  "Getting started" callout now leads the settings tab.
- **Settings tab decluttered.** Each premium view's settings live in a collapsible
  section (collapsed by default). Free users see a one-line summary per view
  instead of a wall of ~30 greyed-out locked controls. Six presentation controls
  that duplicated in-view toolbar buttons (pivot axis/heat, dashboard
  chart/order/count, feed grouping) were removed from settings — set them from the
  toolbar where you see the effect.
- **Clearer Premium funnel.** The license screen now states exactly what Premium
  includes (all 7 views + formulas, roll-ups, saved filters, automation, color
  rules, CSV export, `.base`). Locked-view calls to action are consistent.
- **In-view tip bars.** Each view shows a subtle, dismissible one-line hint teaching
  its non-obvious interactions (drag to reschedule/resize/reparent, ⋯ menus,
  click-to-drill). Dismissed tips stay gone for the session.
- **Actionable empty states across every view.** Pivot / Dashboard / Gallery / Feed
  no longer just shrug ("No notes to show yet") — each names the property it needs
  and offers **Clear search** / **Open settings**. (The gallery no longer implies
  missing cover images, which it handles with placeholders.)
- **Specific license feedback.** A rejected key now reports *why* ("Invalid license
  signature", "License is for a different product", …) in settings and the "Verify
  license key" notice, instead of a generic "no valid license".
- **Better error recovery.** A view that fails to load now shows a reassuring
  message ("Your notes were not changed"), **Retry** + **Open settings**, and the
  raw error tucked into a collapsed "Technical details" — not a raw exception.

## [1.15.0] - 2026-07-21

A **drill-down** release: the analytical views stop being dead ends. Pivot and
Dashboard used to *show* numbers you couldn't touch — a cell said "12" with no way
to reach those 12 notes. Now every number is a doorway, and both views gained
richer controls. Hardened by a lifecycle audit that caught (and fixed) an
"Other"-bucket collision and a truncation mislabel before shipping.

### Added
- **Drill-down on Pivot (premium).** Click any **cell, row/column header, or
  total** to open a panel listing the exact notes behind it. Each note opens on
  click and carries the same action menu as every other view — open, open to the
  right, edit any card field, rename, delete — so you can act without leaving the
  matrix. The panel refreshes itself after an edit: change a note's value and it
  leaves the bucket it no longer belongs to. Keyboard-operable (Enter/Space to
  drill, Escape to close) with a "copy this list as Markdown" button.
- **Drill-down on Dashboard (premium).** The same panel sits behind every **bar,
  donut arc, legend row, stacked segment, and KPI card** — the "Done" KPI drills
  to the done notes, a bar to its category, and so on.
- **Pivot: axis order + heat-map (premium).** Order the row/column keys
  alphabetically or **busiest-first** (so the most-populated intersections rise to
  the corner), and toggle a **heat-map** that shades each cell by its value.
- **Dashboard: sort, Top-N, and a stacked bar (premium).** Sort the distribution
  by value (either direction), note count, or name; cap it to the **top N**
  categories (the smallest fold into "Other"); and flip to a new **stacked-bar**
  chart — the donut unrolled — alongside bars and the donut.

### Fixed
- A real category value literally named `Other (…)` could be mistaken for the
  synthesized "Other" fold when drilling a truncated Dashboard chart, listing the
  wrong notes. The fold is now marked explicitly rather than matched by label text.
- Pivot header/total drill labels no longer say "All N notes" when column/row
  truncation means some notes aren't counted in that total.

## [1.14.0] - 2026-07-20

A **funnel + portability** release: one big free-tier magnet, one freemium wedge,
and one new premium view — scoped from a product review of the plugin against the
Bases-companion field and hardened by a multi-agent adversarial review before
shipping.

### Added
- **Manual card ordering (free).** Pick the new **Manual (drag)** sort on the
  Kanban board, then **drag a card between two others** to hand-order it — the
  position is saved to a numeric `rank` frontmatter property (configurable), so it
  survives reloads and travels with the note. Ordering computes a rank *between*
  the neighbours (a single write in the common case), renumbering the column only
  when a gap can no longer be split. A cross-column drop sets the position *and*
  the group value (firing any premium Move Rules), all as one undo entry. This was
  the single most-requested Kanban gap ("drag-to-reorder that persists").
- **Export (free Markdown / premium CSV).** A toolbar **⤓ Export** button copies
  the current view to the clipboard. **Free:** the Kanban board as a Markdown task
  list, or any view as a **Markdown table**. **Premium:** **CSV** of the view — or
  of the whole **Pivot matrix**, totals and all — for spreadsheets and sharing.
  RFC-4180 quoting (and a leading-quote guard against spreadsheet formula
  injection) and Markdown pipe/newline escaping are handled for you.
- **Feed / timeline view (premium).** A reverse-chronological **stream** of your
  notes — the "time as a stream" axis the Calendar (a grid) and Gantt (spans)
  don't cover. Group by **modified** or **created** date (`file.mtime` /
  `file.ctime`) for an activity log, or by any frontmatter date for a due/publish
  timeline, then bucket by **day, week, or month** from the toolbar. Each entry
  shows your card-detail fields as pills, opens on click, and offers the shared
  ⋯ / right-click actions; undated notes collect in their own section. Command:
  **Open Feed view (Premium)**.

### Notes
- New pure, unit-tested cores: `src/query/ranking.ts` (rank arithmetic),
  `src/query/export.ts` (Markdown/CSV builders), `src/query/feed.ts` (timeline
  bucketing) — ~40 new assertions in `engine.test.mjs`.

## [1.13.0] - 2026-07-19

A **"make the Power real"** release: three new premium views that turn a base
from a set of planning boards into a lightweight database — analysis, reporting,
and visual browsing. Scoped from an LLM ideation pass and hardened by a
multi-model roundtable review before shipping.

### Added
- **Pivot / matrix view (premium).** Cross-tabulate your notes like a spreadsheet
  pivot: pick a **row property** and a **column property** and every intersection
  is aggregated with `count`, `sum`, `avg`, `min`/`max`, `unique`, `filled`,
  `empty`, or `range` (feed it a formula for weighted or computed cells). Every
  row, every column, and the corner carry a **total**. Row/column/aggregation are
  chosen from the toolbar and remembered; high-cardinality properties are capped
  at 50 keys per axis so the grid can't explode. A quick-search narrows the rows
  first. Command: **Open Pivot view (Premium)**.
- **Dashboard / analytics view (premium).** A live reporting surface: **KPI cards**
  from your configured roll-ups (or built-in totals — notes, done, remaining —
  when you have none) plus a **distribution chart** that groups notes by any
  property and aggregates each category, drawn as horizontal **bars** or a
  **donut** (toggle from the toolbar). Everything reuses the roll-up engine, so a
  headline number and its chart always agree, and it honors the active base and
  saved filters. Command: **Open Dashboard view (Premium)**.
- **Gallery view (premium).** A visual grid of cards, each with a **cover image**
  from a configurable frontmatter property — a vault path, wikilink
  (`[[img.png]]`), markdown image (`![](img.png)`), or URL all work — the note
  title, and your card-detail fields as pills. Notes with no cover get a tidy
  monogram placeholder. Click a card to open it; the ⋯ / right-click menu gives
  the shared open / edit / rename / delete actions. Command: **Open Gallery view
  (Premium)**.
- **`window.basesPowerPack.openView()`** now accepts `"pivot"`, `"dashboard"`, and
  `"gallery"` (premium-gated like the other views).

### Changed
- The roll-up engine gained a shared numeric-aggregation path
  (`aggregateNumber` / `aggregateRows`) so the roll-up bar, pivot cells, and
  dashboard charts all compute from one source. Roll-up display output is
  unchanged.

## [1.12.0] - 2026-07-18

A **correctness, polish, and premium-feel** release, driven by five rounds of
ruthless adversarial code review (an independent panel tried to *refute* each
change; every confirmed finding was fixed before the round closed). It hardens the
formula engine, makes note-creation frontmatter-safe, adds a new premium
capability, and gives the whole plugin a designed visual system.

### Added
- **Rule-based color coding (premium).** Color cards, calendar events, and Gantt
  bars by *rule*: pair a formula-engine expression with a color (e.g. `due <
  today()` → red, `priority == "high"` → amber), ordered so the first match wins.
  Rules render as an accent stripe that composes with — never overrides — your
  per-column colors. Authored in settings with a color picker and priority arrows.
- **`today()` formula function.** Returns the current date as `YYYY-MM-DD`, so
  formulas, saved filters, and color rules can be relative (`due < today()`).
- **Property & folder autocomplete in settings.** Every property-name and
  quick-add-folder field now autocompletes from the vault's actual frontmatter
  keys and folders — removing the classic "typed the wrong property → silently
  empty board" first-run trap.
- **Loading & error states.** Views show a shimmer skeleton while the first
  resolve runs (instead of a blank flash) and a styled error surface with Retry if
  a load fails — no more silent empty pane.

### Fixed — formula engine correctness
- **Date arithmetic on `date()` values.** `date(x) + 7` now shifts 7 *days*
  (it was adding 7 *milliseconds*); `date(x)` compares and equals by its ISO day,
  so `due == today()` is accurate. Two `date()` instances keep full time precision
  so same-day different-time values still order correctly.
- **Unary minus** on an ISO date / semver string is now `null` instead of garbage
  (`-"2026-06-01"` was `-2026`).
- **Roll-ups over date/version columns** no longer aggregate by the leading number
  (summing two ISO dates used to yield ~4052); `min`/`max`/`range` no longer risk a
  stack overflow on very large sets. Currency-suffixed values (`5€`) still count.
- **`round()`** no longer returns `NaN` on an absurd digit count or overflow.
- **String booleans.** `"0"`, `"no"`, `"off"`, `"false"` now read as false, so a
  frontmatter `done: "0"` is correctly not-done.
- **Empty `{or: []}` filter** shows every row instead of blanking the whole board.

### Fixed — robustness & correctness
- **Frontmatter-safe note creation.** New notes are seeded through Obsidian's
  frontmatter API instead of hand-built YAML, so a property name containing a
  colon/`#`/quote can't corrupt the note. A failed write no longer flashes a
  phantom card.
- **One "done" definition** shared by every view, so the Kanban chip, Calendar
  overdue styling, and Outline progress can never disagree (a truthy `done` flag
  now counts everywhere).
- **Bulk edit** refuses to write a computed `file.*` accessor or a formula field
  (which would shadow it), matching the column-rename guard.
- **Gantt** keyboard-focus restore uses `CSS.escape` (unusual paths no longer
  break it), and horizontal scroll is preserved across re-renders and re-anchored
  by date across a zoom change.
- **Drag & drop** columns/zones only accept the plugin's own drags and no longer
  flicker their highlight while hovering.
- **Automation `copy`** deep-clones an array/object value instead of aliasing it.

### Changed — premium visual overhaul
- A **design-token layer** (spacing, radii, type scale, elevation, accent roles)
  unifies the look; cards gain restrained **elevation** that lifts on hover/drag.
- The locked-view **upsell** is a real card with a feature list, not a bare line.
- **Focus rings** now cover the plugin's own form controls; the Undo button has
  its own style; hover/motion timing is unified and fully reduced-motion aware.
- The redundant post-purchase **"Premium" badge** is gone, and the Kanban
  **"Lite"** tag shows only to free users. The author-only "Purchase page URL"
  setting was removed (it's hardcoded, matching Vault Spotlight).

## [1.11.0] - 2026-07-16

A **trust & everyday-speed** release, driven by a six-lens round-table critique
(product, architecture, design, competitive strategy, accessibility/mobile,
performance) converged over two rounds and then implemented as one deduplicated
scope: cheap high-trust correctness fixes plus the most-cited quality lifts.

### Added
- **Semantic card chips (free).** Known fields render as scannable chips instead
  of identical grey `key: value` lines: a **due pill** that turns red when
  overdue and amber when due within 2 days (muted on done cards), a **priority
  badge** for conventional values (high/medium/low, P1…, urgent — unrecognized
  values keep the stable per-value hue), and **tag pills**. Every chip keeps the
  same click-to-edit wiring and carries a meaningful aria-label.
- **Property-aware quick-search (free).** Search now understands `key:value`
  tokens — `priority:high`, `owner:sam`, `tag:blocked` — alongside plain words;
  tokens AND together (`owner:sam urgent`). Works identically in every view. A
  literal `foo:bar` string still matches as plain text.
- **Overdue surfacing (premium Calendar).** The Agenda gets an **Overdue**
  section (past-due notes were silently dropped from "Upcoming"), and events on
  past days are flagged with a red edge in Month/Week. The agenda "Today" marker
  no longer reuses the Lite tier badge.
- **Per-column roll-up chips (premium).** Your configured roll-ups now also
  compute per Kanban column ("Doing 6/8 · 21 pts"), so a WIP cap can be read by
  weight, not just card count.
- **Persistent board controls (free).** "Sort" and "Hide done" are remembered
  per group-by property across view reopens and restarts (they reset every
  session before).

### Fixed
- **Formula arithmetic is date/version-safe.** `due - 7` used to compute
  `2026 - 7 = 2019` and `"1.4.0" / 2` returned `0.7` (the lenient parse the 1.10
  comparison fix didn't reach). Now: date − date = whole-day difference,
  date ± N = a shifted date, and `-`, `*`, `/`, `%` on non-numeric values return
  null instead of garbage. A malformed number literal (`1.2.3`) is a parse error
  instead of a silent NaN.
- **Column rename is scoped to the board.** Renaming a Kanban column inside a
  filtered `.base` rewrote the group property on every matching note
  vault-wide — including notes the base excluded. It now targets the board's
  own rows and says explicitly when matching notes outside the filter are left
  unchanged.
- **WIP limits can't be bypassed by searching.** The badge and the block both
  counted the search-filtered board, so hiding cards with a search let a drop
  sneak past the cap. Both now count the column's true membership.
- **Kanban quick-add is guarded and instant.** A failed create surfaces as a
  Notice (was an unhandled rejection), and the new card appears in its column
  immediately instead of one debounce later (the metadata cache hadn't indexed
  the new file yet).
- **Gantt keyboard scheduling isn't single-shot.** Arrow-moving a bar re-focuses
  it after the re-render (focus used to drop to the body after the first press),
  and **milestones are keyboard-operable** (they were mouse-only). A latent
  argument-limit crash on very large timelines removed.

### Performance
- **Per-file snapshot patching.** A frontmatter write (drag, inline edit, bulk
  op) now rebuilds only that note's snapshot entry; previously every write —
  including the plugin's own — invalidated the whole vault snapshot and
  re-scanned every markdown file before repaint.

### UI
- Toolbars wrap instead of clipping in narrow panes; the search box flexes; the
  calendar period label no longer reserves a fixed 140px.
- Comfortable touch targets (≥40px) for segmented buttons and calendar
  navigation on coarse pointers; chip states re-expressed under forced-colors.

## [1.10.0] - 2026-07-16

A polish release focused on **touch, keyboard access, and correctness**, driven
by a multi-agent audit across performance, UI, UX, maintainability,
accessibility, mobile, and robustness — then a second adversarial pass to catch
regressions.

### Added — Touch & keyboard access
- **Works on mobile now.** Every card, calendar event, Gantt bar, and Outline
  row has a persistent **⋯ menu button** that reaches its full action set (move,
  reschedule, set start/end date, set parent, edit, rename, delete) by tap —
  previously these lived only behind HTML5 drag and right-click, both dead on
  touch. Bigger touch targets, an always-visible calendar **+**, and a wider
  Gantt resize handle on coarse pointers.
- **Keyboard operable.** Cards/events/bars/rows are focusable: Enter opens,
  Shift+F10 / Menu opens actions. The **Outline is a real tree** (arrow keys to
  navigate, expand/collapse, `role=tree`/`aria-expanded`). Gantt bars move/resize
  with the arrow keys; Kanban columns reorder from the column menu.
- **Undo button.** Each view toolbar shows an **Undo** button (with the exact
  action in its tooltip) when there's something to undo — undo was previously
  only a hidden command.

### Added — UI & settings
- Focus rings throughout, a **high-contrast / forced-colors** fallback, and
  theme-consistent colors (calendar hues now match the board; the Gantt grip is
  visible in dark themes).
- A configurable **Done value** (so "Hide done" and Outline progress work for
  boards whose terminal column is "Complete", "Shipped", etc.).
- Premium settings grouped under **Calendar / Gantt / Outline** sub-headings; a
  confirmation before a bulk column rename.

### Fixed
- **Date & version comparisons were wrong.** `due >= "2026-06-01"` matched
  January and `due == today` matched any date that year, because numeric-leading
  strings were compared by their leading number. Dates/versions now compare
  correctly; `"50%"`-style values still order numerically.
- A single far-future date no longer renders a Gantt bar thousands of pixels off
  the timeline (it's reported as "outside the visible range").
- Search no longer jumps the caret to the end on every keystroke or breaks
  mobile/CJK input; it's debounced.
- A background vault change can no longer wipe an in-progress inline edit or drag
  (and can no longer leave auto-refresh frozen).
- Four view-driving settings are now type-sanitized on load; undo reports when a
  note can't be restored because it moved.

### Internal
- The resolve pipeline is memoized (no per-keystroke `.base` re-read / Row
  rebuild); the search + focus-restore logic is hoisted into `PowerPackView`;
  new `dnd.ts` (drag MIME constants) and an Obsidian `App.setting` type
  augmentation; expanded pure-core tests (date/unit compare, Gantt off-axis).

## [1.9.0] - 2026-07-16

Adds the one axis the product was missing: **structure**. Status (Kanban), time
(Calendar), and duration (Gantt) were covered; now notes can nest.

### Added — Outline / hierarchy view (Premium)
- **A new tree view.** Link notes with a `parent` frontmatter property holding
  the parent note's path, and the Outline view renders the whole forest as an
  indented, collapsible tree (Month/Week/Agenda-style toolbar with search,
  expand-all / collapse-all).
- **Branch roll-ups.** Every parent shows a descendant count and a
  **done / total** progress bar rolled up over its leaf tasks.
- **Drag to reparent.** Drag a row onto another to nest it, or onto the top
  strip to detach it — all undoable. Right-click to add a child note, set or
  clear the parent, and the shared open / rename / delete actions.
- **Safe by construction.** Parent cycles and dangling parent paths are flagged
  and quarantined instead of crashing; a parent filtered out of the current view
  appears as a faint placeholder so its children stay nested; validation runs
  against the whole vault so a move can never create a hidden cycle.
- **Rename-safe.** Renaming or moving a parent note automatically repoints every
  child that referenced it, as a single undo step (rename events are coalesced,
  so moving a folder is one pass, not one per file).
- New settings: Outline parent property, optional sibling-order property, and a
  quick-add folder.

### Internal
- New pure, unit-tested core `query/hierarchy.ts` (forest build with cycle /
  missing / ghost handling, flatten-by-expansion, branch metrics, reparent
  validation, rename retarget), exercised by ~30 new assertions.

## [1.8.0] - 2026-07-16

"Control & Confidence." Makes every destructive edit reversible, brings the
premium views up to Kanban's usability, and gives the free board a real
workflow tool — WIP limits — that honors the "Power Pack" name.

### Added — WIP limits (free, flagship)
- **Per-column work-in-progress limits.** Right-click a Kanban column header →
  **Set WIP limit…** to cap how many cards a column should hold. The header
  shows `count / limit`, and a column over its cap turns red.
- **Optional enforcement.** A new **Enforce WIP limits** setting blocks a move
  that would push a column past its limit (a notice explains why); left off, an
  over-limit column is only flagged. Creation, bulk edit, and automation are
  never blocked — only moves. WIP limits survive a column rename.

### Added — Undo
- **Undo last change.** A command that reverses the most recent Power Pack
  frontmatter edit — a drag-to-move, reschedule, Gantt resize, inline edit,
  bulk edit, or a whole column rename across many notes — restoring the exact
  prior values. Multi-note operations undo as a single step.

### Added — Usability parity across views
- **Quick search on Calendar and Gantt.** The search box that filtered the
  Kanban now filters the Calendar and Gantt too (name, path, folder, tags).
- **Right-click menus on Calendar events and Gantt bars.** A keyboard/mouse
  action path that doesn't require dragging: reschedule / set start·end date via
  a prompt, plus open, open-to-the-right, edit a field, rename, and delete —
  the same actions the Kanban card menu offers.

### Fixed
- **Agenda means upcoming.** The Calendar agenda listed every dated note ever;
  it now shows today and forward, with a search-aware empty state.
- **Gantt progress accepts fractions.** A `progress` of `0.5` now fills a bar to
  50% (previously it read as 0.5%); both `0–1` fractions and `0–100` percentages
  work, clamped to 100.
- **Invalid dates are rejected.** Typing an impossible date (e.g. `2026-13-45`)
  into a reschedule/set-date prompt is refused instead of being written to
  frontmatter and silently dropped from the calendar.

### Internal
- New pure, unit-tested cores: `query/undo.ts` (invertible writes + a bounded,
  reentrant undo stack), `query/search.ts` (the shared row matcher), and
  `query/wip.ts` (limit math). The per-note actions (open / rename / delete /
  edit field) are hoisted into the shared `PowerPackView` base so all three
  views share one implementation.

## [1.7.0] - 2026-07-15

Makes the "automation" in the plugin's own description true, adds the missing
right-click actions, and rebuilds the engine room for speed and robustness.

### Added — Automation
- **Move Rules (premium).** When a card's trigger property *enters* a value
  (e.g. dragged into "Done"), run ordered frontmatter actions automatically:
  set a literal, set today / now, clear, toggle true/false, or copy another
  property. Rules only fire on a real transition, and automation writes never
  re-trigger another rule. Configure them in settings.
- **Bulk edit (free).** A **Bulk edit** button on the Kanban toolbar sets,
  clears, or toggles one property across every visible/filtered card in one
  pass, with a confirmation showing the count.

### Added — Right-click menus (free)
- **Card context menu.** Right-click a card for: open / open to the right,
  move to another column (which fires Move Rules), edit any card field, rename
  the note, and delete it (to trash, with confirmation).
- **Column context menu.** Right-click a column header to add a note, rename
  the column (rewrites the property on every note in it), set a color, or
  remove an empty column.

### Changed — Performance & robustness
- **Shared vault snapshot.** Views previously re-scanned every markdown file on
  every render *and* every search keystroke. There is now one cached snapshot,
  rebuilt only when the vault actually changes — search and metadata updates no
  longer walk the whole vault.
- **Debounced re-render.** A burst of vault writes now coalesces into a single
  re-render instead of one per changed note.
- **Transactional writes.** All frontmatter writes go through one hardened path:
  a failed write surfaces as a notice instead of an unhandled error, and the
  cache is refreshed so the board never shows stale state after an edit.

### Internal
- New `PowerPackView` base class removes the lifecycle/upgrade-notice
  duplication across the three views.
- New pure, unit-tested automation engine (`query/automation.ts`).
- Reduced-motion support and empty/upgrade-state polish.

## [1.6.0] - 2026-07-15

Premium stops being read-only. Every premium view can now write back to your
notes, and two quality-of-life upgrades land in the free tier.

### Added — Premium (interactive)
- **Calendar drag-to-reschedule.** Drag an event onto another day and the note's
  date property is rewritten (a time-of-day suffix on the original value is
  preserved). Same "drag = truth" model as the free Kanban board.
- **Create-on-day.** Hover a calendar day and hit **+** to create a note already
  dated to that day, in an optional configured folder.
- **Month / Week / Agenda modes.** Switch layouts from the toolbar; the choice is
  remembered. Week is a tall 7-day strip; Agenda is a chronological list grouped
  by day with a Today marker.
- **Color-by property + today highlight.** Tint events by any property's value
  (stable hue), and the current day is outlined.
- **Gantt drag-to-move and resize.** Drag a bar to shift its dates (start and end
  move together); drag its right edge to change the duration. Both write
  frontmatter. A tiny drag still counts as a click that opens the note.
- **Gantt zoom, scroll-to-today, progress & milestones.** Zoom the time scale
  (Quarter → Day), jump to today, fill bars by a `progress` property (0–100), and
  render notes flagged by a `milestone` property as diamonds. Month ticks label
  the axis.

### Added — Free (Lite)
- **Inline card edit.** Click a card's metadata field (due, priority, owner, …)
  to edit it in place; the parsed value is written to frontmatter (numbers stay
  numbers, `tags`-style fields become lists, an emptied field is removed).
- **Group-by picker in the board toolbar.** Re-group the board by any frontmatter
  property on the fly, without opening settings.

### Settings
- New premium settings: **Gantt progress property**, **Gantt milestone
  property**, **Calendar color property**, **Calendar quick-add folder**.

## [1.5.0] - 2026-07-14

### Added
- **Reorder columns by dragging their headers (free).** Grab a column header and
  drop it on another column to change the left-to-right order. The order is
  remembered per group-by property; columns you haven't placed keep their natural
  order after the ones you have. Card drag-and-drop (move a note between columns)
  is unaffected — the two drags are told apart by their payload.

## [1.4.0] - 2026-07-14

### Added
- **Add columns from the board (free).** A "+ Add column" tile creates a new
  empty, droppable column for the group-by property — so you can drag a card to
  a status no note has yet (e.g. move `status: open` → a freshly created `close`
  column). Added columns are remembered per group-by property; an empty one can
  be removed with its `×` (no notes are touched).
- **Color-coded columns and cards (free).** Each column and its cards take a
  stable color derived from the column value, so the board is scannable at a
  glance. Toggle with the new **Color columns** setting (on by default).

### Notes
- Drag-and-drop still writes the exact column label to frontmatter; the new
  add-column feature is what lets you introduce a status value that no note
  currently has.

## [1.3.0] - 2026-07-14

### Added
- **The free Kanban board is now a real working board, not just a read-only
  grouping.** All of the following are available in the Lite (free) tier:
  - **Quick filters** — a search box, a sort selector (name, due date, priority,
    recently changed, or default order), and a "hide done" toggle.
  - **Drag-and-drop** — drag a card between columns to update its grouped
    frontmatter property (written via `processFrontMatter`, so existing
    frontmatter is preserved).
  - **Quick add** — a `+` on each column header creates a note already assigned
    to that column, optionally in a configured folder.
  - **Card metadata lines** — configurable raw properties (default `due` and
    `priority`) shown on each card.
- Settings: **Card detail fields** and **Quick add folder** for the free Kanban.

### Fixed
- Quick-add column values are YAML-quoted, so column names containing `:`, `[`,
  `#`, etc. produce valid frontmatter.
- The Kanban search box keeps focus across re-renders (previously each keystroke
  rebuilt the view and dropped focus).
- Quick-add opens the new note in a new tab instead of replacing the board.

## [1.2.2] - 2026-07-05

### Internal
- **`npm run lint` now runs `eslint-plugin-obsidianmd` — the exact ruleset
  Obsidian's automated community-plugin review uses** — as a hard gate
  (`eslint . --max-warnings 0`), so review failures are caught locally before a
  release instead of after (a failed review delists the plugin). Added a
  **manifest-contract test** and a reusable **release checklist** in `docs/`.

### Fixed
- Three type-safety issues surfaced by the new lint gate (no behavior change):
  hardened the value-to-string helpers in the expression engine and Kanban view
  so non-primitive values never render as `[object Object]`, and dropped an
  unused binding in the view chrome.

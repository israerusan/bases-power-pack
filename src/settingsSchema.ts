/**
 * The settings SCHEMA: the persisted shape, its defaults and small helpers. Kept apart
 * from the settings tab (src/settings.ts) so a schema change isn't buried in 1.5k lines
 * of DOM handlers. Load-time sanitizing lives in main.ts loadSettings().
 */
import { type Aggregation, type Rollup } from "./query/rollup";
import { type AutomationRule } from "./query/automation";
import { type ColorRule } from "./query/colorRules";
import { type DashboardChartType, type DistributionSort } from "./query/dashboard";
import { type PivotSort } from "./query/pivot";
import { type FeedGranularity } from "./query/feed";
import { type RowSource } from "./bases/resolveRows";

export type CalendarViewMode = "month" | "week" | "agenda";
export const CALENDAR_VIEW_MODES: CalendarViewMode[] = ["month", "week", "agenda"];

export interface SavedFilter {
	id: string;
	name: string;
	expression: string;
}

/** One column in a predefined {@link ColumnSet}. */
export interface ColumnSetColumn {
	name: string;
	/** Hue "0"-"359" (matches kanbanColorOverrides), or "" for the auto/stable hue. */
	hue: string;
	/** When applied, this column's value becomes the board's "done" value. */
	done: boolean;
}

/** A saved column layout — an ordered, colored column set applied as a fixed workflow. */
export interface ColumnSet {
	id: string;
	name: string;
	groupBy: string;
	columns: ColumnSetColumn[];
}

/** One frontmatter default seeded by a {@link CardTemplate}. */
export interface CardTemplateField {
	key: string;
	value: string;
}

/** A reusable card template — a named set of frontmatter defaults seeded into a new card
 * created from it (e.g. Bug → type: bug, priority: high). Offered on quick-add. */
export interface CardTemplate {
	id: string;
	name: string;
	fields: CardTemplateField[];
}

export interface BasesPowerPackSettings {
	/** License */
	licenseKey: string;
	isPro: boolean;
	licenseEmail: string;
	purchaseUrl: string;

	/** Kanban (lite) */
	kanbanGroupBy: string;
	/** The group value treated as "done" — drives the Kanban hide-done toggle and
	 * the Outline's per-branch progress roll-up. */
	kanbanDoneValue: string;
	kanbanCardFields: string[];
	kanbanQuickAddFolder: string;
	/** User-added empty columns, keyed by the group-by property they belong to. */
	kanbanExtraColumns: Record<string, string[]>;
	/** Explicit column order per group-by property, set by dragging column headers. */
	kanbanColumnOrder: Record<string, string[]>;
	kanbanColorColumns: boolean;
	/** Persisted board controls, keyed by group-by property — so "sort by due" and
	 * "hide done" survive a view reopen / Obsidian restart instead of resetting
	 * (they were session-only view fields before 1.11). */
	kanbanSortBy: Record<string, string>;
	kanbanHideDone: Record<string, boolean>;
	/** Per-column-value WIP (work-in-progress) limits, keyed by column value
	 * (like kanbanColorOverrides — a limit set for "Doing" applies to a "Doing"
	 * column under any group-by property). */
	kanbanWipLimits: Record<string, number>;
	/** When true, a move that would push a column past its WIP limit is blocked
	 * (rather than merely flagged). */
	kanbanBlockOverWip: boolean;
	/** Frontmatter property holding a card's manual rank, written by drag-to-reorder
	 * in the default "Manual" sort. */
	kanbanRankProp: string;
	/** A second group-by property that splits the board by a second dimension. "" = flat
	 * board. Picked from the board's Swimlanes control. */
	kanbanSwimlaneBy: string;
	/** How that second property is laid out: horizontal "lanes" (bands spanning the
	 * columns) or nested "columns" (sub-columns within each column — multi-level
	 * grouping, e.g. Status columns each split by Priority). */
	kanbanSwimlaneLayout: "lanes" | "columns";
	/** Frontmatter property holding a card's cover image (path / wikilink / markdown
	 * image / URL). "" = no covers. Shares the Gallery's image-ref parsing. */
	kanbanCardImageProp: string;
	/** Columns collapsed to a narrow strip on the flat board, keyed by column value
	 * (like kanbanWipLimits / kanbanColorOverrides). */
	kanbanCollapsedColumns: Record<string, boolean>;
	/** What a plain card click does: open the note in a tab (default), or in a
	 * floating editor over the board. The card menu always offers both. */
	kanbanCardClickAction: "tab" | "floating";
	/** Predefined column layouts (ordered columns, each with a color + a done flag)
	 * applied as a fixed workflow from the board's Column set control. */
	kanbanColumnSets: ColumnSet[];
	/** Reusable card templates: a new card can be seeded from one (frontmatter defaults),
	 * offered as a picker on quick-add when any exist. */
	kanbanCardTemplates: CardTemplate[];
	/** Card layout — a numeric frontmatter property (0..{@link kanbanCardProgressMax})
	 * rendered as a progress bar on each card. "" = no bar. */
	kanbanCardProgressProp: string;
	kanbanCardProgressMax: number;
	/** A person/assignee frontmatter property rendered as a colored initials avatar on the
	 * card head. "" = no avatar. */
	kanbanCardAvatarProp: string;
	/** A frontmatter property listing a card's dependencies (wikilinks/paths). A card with
	 * a dependency that isn't "done" shows a Blocked badge. "" = off. */
	kanbanDependsProp: string;
	/** A frontmatter property linking a card to its parent, for nested cards: a parent card
	 * shows a subtask count and an expandable list of its children. "" = off. */
	kanbanSubtasksProp: string;
	/** A completion-date property used by Analytics for throughput + cycle time. When empty
	 * or unparseable, a done card's file mtime is used as the finish time. */
	kanbanCompletedProp: string;

	/** Feed / timeline (premium) */
	feedDateProp: string;
	feedGranularity: FeedGranularity;

	/** Calendar (premium) */
	calendarDateProp: string;
	calendarViewMode: CalendarViewMode;
	calendarColorProp: string;
	calendarQuickAddFolder: string;

	/** Gantt (premium) */
	ganttStartProp: string;
	ganttEndProp: string;
	ganttProgressProp: string;
	ganttMilestoneProp: string;

	/** Hierarchy / Outline (premium) */
	hierarchyParentProp: string;
	hierarchyOrderProp: string;
	hierarchyQuickAddFolder: string;

	/** Pivot / matrix (premium) */
	pivotRowProp: string;
	pivotColProp: string;
	pivotAggregation: Aggregation;
	pivotValueExpr: string;
	/** Axis key ordering: alphabetical, or by busiest-first. */
	pivotSort: PivotSort;
	/** Shade each cell by magnitude (a heat-map over the matrix). */
	pivotHeat: boolean;

	/** Dashboard / analytics (premium) */
	dashboardGroupBy: string;
	dashboardAggregation: Aggregation;
	dashboardValueExpr: string;
	dashboardChartType: DashboardChartType;
	/** Slice ordering for the distribution chart. */
	dashboardSort: DistributionSort;
	/** Max categories charted before the tail folds into "Other" (0 = show all). */
	dashboardTopN: number;

	/** Gallery (premium) */
	galleryImageProp: string;

	/** Bases integration (premium) */
	activeBasePath: string;

	/** ---- Beyond Bases (premium): the data Bases itself cannot see ---- */
	/** Read Dataview-style `key:: value` fields out of note BODIES and expose
	 * them to every view, filter and formula exactly like frontmatter. Requires
	 * reading note text, so it is opt-in. */
	inlineFields: boolean;
	/** Build rows from `- [ ]` checkbox LINES instead of whole notes. */
	rowSource: RowSource;
	/** Include completed tasks in the task row set. */
	taskIncludeDone: boolean;
	/** Include tasks nested under another task. */
	taskIncludeSubtasks: boolean;
	/** Allow `project.status` to read a property off the note a link points at,
	 * and expose `file.inlinks` / `file.outlinks`. */
	linkTraversal: boolean;
	/** FLATTEN: an expression whose list value expands into one row per item. */
	flattenExpression: string;
	/** The identifier the flattened value binds to ("" = infer from the expression). */
	flattenAs: string;
	/** Keep rows whose flattened value is empty (the "unassigned" bucket). */
	flattenKeepEmpty: boolean;

	/** Saved filters (premium) */
	savedFilters: SavedFilter[];
	activeFilterId: string;

	/** Roll-ups & formulas (premium) */
	rollups: Rollup[];
	cardFormula: string;

	/** Move Rules automation (premium) */
	automations: AutomationRule[];

	/** Per-column-value color overrides (free), keyed by column value → hue (0–359). */
	kanbanColorOverrides: Record<string, string>;

	/** Rule-based color coding (premium): ordered expression→color rules applied to
	 * cards / events / bars across every view. First matching rule wins. */
	colorRules: ColorRule[];

	/** Keys of the in-view tip bars (💡) a user has dismissed, persisted so a tip that
	 * was waved away stays gone across restarts instead of re-nagging every launch. */
	dismissedHints: string[];
}

export const DEFAULT_SETTINGS: BasesPowerPackSettings = {
	licenseKey: "",
	isPro: false,
	licenseEmail: "",
	purchaseUrl: "https://buymeacoffee.com/vaultspotlight/e/560211",
	kanbanGroupBy: "status",
	kanbanDoneValue: "done",
	kanbanCardFields: ["due", "priority"],
	kanbanQuickAddFolder: "",
	kanbanExtraColumns: {},
	kanbanColumnOrder: {},
	kanbanColorColumns: true,
	kanbanSortBy: {},
	kanbanHideDone: {},
	kanbanWipLimits: {},
	kanbanBlockOverWip: false,
	kanbanRankProp: "rank",
	kanbanSwimlaneBy: "",
	kanbanSwimlaneLayout: "lanes",
	kanbanCardImageProp: "",
	kanbanCollapsedColumns: {},
	kanbanCardClickAction: "tab",
	kanbanColumnSets: [],
	kanbanCardTemplates: [],
	kanbanCardProgressProp: "",
	kanbanCardProgressMax: 100,
	kanbanCardAvatarProp: "",
	kanbanDependsProp: "",
	kanbanSubtasksProp: "",
	kanbanCompletedProp: "",
	feedDateProp: "file.mtime",
	feedGranularity: "day",
	calendarDateProp: "due",
	calendarViewMode: "month",
	calendarColorProp: "",
	calendarQuickAddFolder: "",
	ganttStartProp: "start",
	ganttEndProp: "end",
	ganttProgressProp: "progress",
	ganttMilestoneProp: "milestone",
	hierarchyParentProp: "parent",
	hierarchyOrderProp: "order",
	hierarchyQuickAddFolder: "",
	pivotRowProp: "status",
	pivotColProp: "priority",
	pivotAggregation: "count",
	pivotValueExpr: "",
	pivotSort: "label",
	pivotHeat: false,
	dashboardGroupBy: "status",
	dashboardAggregation: "count",
	dashboardValueExpr: "",
	dashboardChartType: "bar",
	dashboardSort: "value",
	dashboardTopN: 12,
	galleryImageProp: "cover",
	activeBasePath: "",
	inlineFields: false,
	rowSource: "notes",
	taskIncludeDone: false,
	taskIncludeSubtasks: true,
	linkTraversal: false,
	flattenExpression: "",
	flattenAs: "",
	flattenKeepEmpty: false,
	savedFilters: [],
	activeFilterId: "",
	rollups: [],
	cardFormula: "",
	automations: [],
	kanbanColorOverrides: {},
	colorRules: [],
	dismissedHints: [],
};

export function genId(prefix: string): string {
	const c = window.crypto;
	if (c?.randomUUID) return `${prefix}-${c.randomUUID()}`;
	return `${prefix}-${Date.now().toString(36)}-${Math.floor(Math.random() * 1e6).toString(36)}`;
}

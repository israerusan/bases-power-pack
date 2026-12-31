export function setKanbanGroupValue(
	frontmatter: Record<string, unknown>,
	groupBy: string,
	columnName: string
): Record<string, unknown> {
	return {
		...frontmatter,
		[groupBy || "status"]: columnName,
	};
}

export function buildQuickAddTitle(columnName: string, now: Date = new Date()): string {
	const yyyy = now.getFullYear();
	const mm = String(now.getMonth() + 1).padStart(2, "0");
	const dd = String(now.getDate()).padStart(2, "0");
	const hh = String(now.getHours()).padStart(2, "0");
	const mi = String(now.getMinutes()).padStart(2, "0");
	return `New ${safeTitlePart(columnName)} ${yyyy}-${mm}-${dd} ${hh}-${mi}`;
}

/**
 * A column value made safe to use inside a note's FILE NAME. The value comes
 * from a property ("QA/Review", "Blocked: vendor"), and a `/` would create a
 * folder while `:` and friends make the create fail outright on some systems.
 * Obsidian also rejects `#`, `^`, `[`, `]` and `|` in names (they mean
 * something in links).
 */
export function safeTitlePart(value: string): string {
	const cleaned = value.replace(/[\\/:*?"<>|#^[\]]/g, " ").replace(/\s+/g, " ").trim();
	// Leading dots would make a hidden file, which Obsidian doesn't index.
	return cleaned.replace(/^[.\s]+/, "") || "card";
}

/**
 * The body of a quick-added note on a TASK board: one open task carrying the
 * column's value as an inline field, so the new card lands in the column it
 * was added to. A note row board seeds frontmatter instead; a frontmatter
 * value on a task board is only inherited and creates no row at all.
 */
export function quickAddTaskLine(title = "New task"): string {
	return `- [ ] ${title}`;
}

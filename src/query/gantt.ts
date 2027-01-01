/**
 * Pure date math for the Gantt timeline. Given rows with a start and (optional)
 * end date, it computes a contiguous day axis and each bar's offset+span in
 * day units, so the view is a thin renderer over this data.
 */

export interface GanttInput {
	id: string;
	name: string;
	start: string | null;
	end: string | null;
}

export interface GanttBar {
	id: string;
	name: string;
	startIndex: number;
	span: number;
	startDate: string;
	endDate: string;
	/** The stored end is before the start: drawn as a one-day bar, flagged in the view. */
	inverted?: boolean;
	/** The bar starts before the visible window, so its left end is cut off. */
	clippedStart?: boolean;
	/** The bar ends after the visible window: its drawn right edge isn't its real end. */
	clippedEnd?: boolean;
}

export interface GanttModel {
	days: string[]; // ISO YYYY-MM-DD, one per column
	bars: GanttBar[];
	skipped: number; // rows without a valid start date
	offAxis: number; // rows with a valid start date that falls outside the clamped window
}

export interface GanttWindowOptions {
	/** Day number to keep in view when the data spans more than `maxDays`
	 * (normally today). Without it the window starts at the earliest bar. */
	anchorDay?: number | null;
	/** Pad the axis to at least this many days, so a short plan still fills the pane. */
	minDays?: number;
}

/** Parse a value to a UTC day number (days since epoch), or null. */
export function toDayNumber(value: string | null | undefined): number | null {
	if (!value) return null;
	const iso = String(value).slice(0, 10);
	const m = iso.match(/^(\d{4})-(\d{2})-(\d{2})$/);
	let ms: number;
	if (m) {
		const y = Number(m[1]);
		const mo = Number(m[2]) - 1;
		const day = Number(m[3]);
		ms = Date.UTC(y, mo, day);
		// Date.UTC rolls an impossible date over (`2026-02-31` → March 3rd), which
		// put the bar on the wrong day and let a drag write that day back. Reject
		// it, as toIsoDateKey does for the calendar.
		const d = new Date(ms);
		if (d.getUTCFullYear() !== y || d.getUTCMonth() !== mo || d.getUTCDate() !== day) return null;
	} else {
		const d = new Date(String(value));
		if (Number.isNaN(d.getTime())) return null;
		ms = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
	}
	return Math.floor(ms / 86400000);
}

export function dayNumberToIso(day: number): string {
	const d = new Date(day * 86400000);
	const y = d.getUTCFullYear();
	const m = String(d.getUTCMonth() + 1).padStart(2, "0");
	const dd = String(d.getUTCDate()).padStart(2, "0");
	return `${y}-${m}-${dd}`;
}

/** Add (or subtract) whole days to an ISO/date value, returning a YYYY-MM-DD
 * string. A value that doesn't parse is returned unchanged. */
export function shiftIso(value: string | null | undefined, deltaDays: number): string {
	const dn = toDayNumber(value);
	if (dn === null) return value ?? "";
	return dayNumberToIso(dn + deltaDays);
}

/**
 * New start/end for a Gantt bar dragged by `deltaDays`. Both endpoints move
 * together (the span is preserved); a missing end stays missing.
 */
export function moveBarDates(
	start: string,
	end: string | null,
	deltaDays: number
): { start: string; end: string | null } {
	return {
		start: shiftIso(start, deltaDays),
		end: end && toDayNumber(end) !== null ? shiftIso(end, deltaDays) : null,
	};
}

/**
 * New end date for a Gantt bar whose right edge was dragged by `deltaDays`.
 * The end is clamped so it can never fall before the start (a zero-length bar
 * is the minimum). When the bar had no end, resizing grows from the start.
 */
export function resizeBarEnd(start: string, end: string | null, deltaDays: number): string {
	const startDay = toDayNumber(start);
	if (startDay === null) return end ?? start;
	// Grow from the edge the user sees: an end before the start is drawn at the start,
	// so dragging it resizes from there (and repairs the inverted range).
	const endDay = toDayNumber(end);
	const baseDay = endDay === null ? startDay : Math.max(startDay, endDay);
	const next = Math.max(startDay, baseDay + deltaDays);
	return dayNumberToIso(next);
}

/** Convert a horizontal pixel delta into whole days at the given day width. */
export function pxToDays(px: number, dayWidthPx: number): number {
	if (!Number.isFinite(dayWidthPx) || dayWidthPx <= 0) return 0;
	return Math.round(px / dayWidthPx);
}

/**
 * Normalize a raw progress value to a 0–100 percentage for the bar fill, or null
 * when it isn't a number. Accepts both conventions: a percentage (`0`–`100`) and
 * a fraction (`0`–`1`, e.g. `0.5` or `1`). Because `1` is ambiguous, any value in
 * `(0, 1]` is treated as a fraction and scaled ×100 (so `0.5` → 50, `1` → 100),
 * while `>1` is treated as an already-scaled percentage and clamped to 100.
 */
export function normalizeProgress(raw: unknown): number | null {
	if (raw === undefined || raw === null) return null;
	if (typeof raw === "string" && raw.trim() === "") return null;
	const n = typeof raw === "number" ? raw : typeof raw === "string" ? Number(raw.trim()) : NaN;
	if (!Number.isFinite(n)) return null;
	const pct = n > 0 && n <= 1 ? n * 100 : n;
	return Math.max(0, Math.min(100, pct));
}

/**
 * Build the Gantt model. Bars without an end use `defaultSpanDays`. The axis is
 * clamped to `maxDays` columns so a stray far-off date can't produce a runaway grid.
 * The window starts at the earliest bar, unless the data is wider than `maxDays`
 * and `anchorDay` is given: then it is placed so that day stays in view (one note
 * from years ago must not push every current item off the axis).
 */
export function buildGantt(
	input: GanttInput[],
	defaultSpanDays = 1,
	maxDays = 120,
	windowOptions: GanttWindowOptions = {}
): GanttModel {
	const bars: Array<GanttBar & { startDay: number; endDay: number }> = [];
	let skipped = 0;

	for (const row of input) {
		const startDay = toDayNumber(row.start);
		if (startDay === null) {
			skipped++;
			continue;
		}
		let endDay = toDayNumber(row.end);
		const inverted = endDay !== null && endDay < startDay;
		if (endDay === null || endDay < startDay) endDay = startDay + Math.max(0, defaultSpanDays - 1);
		bars.push({
			...(inverted ? { inverted: true } : {}),
			id: row.id,
			name: row.name,
			startIndex: 0,
			span: endDay - startDay + 1,
			startDate: dayNumberToIso(startDay),
			endDate: dayNumberToIso(endDay),
			startDay,
			endDay,
		});
	}

	if (bars.length === 0) return { days: [], bars: [], skipped, offAxis: 0 };

	// Single pass, no spread: Math.min(...bars.map(...)) allocates two throwaway
	// arrays and hits the engine argument-count limit on a very large dated set.
	let minDay = bars[0].startDay;
	let maxEnd = bars[0].endDay;
	for (const b of bars) {
		if (b.startDay < minDay) minDay = b.startDay;
		if (b.endDay > maxEnd) maxEnd = b.endDay;
	}
	let windowStart = minDay;
	const anchor = windowOptions.anchorDay;
	if (maxEnd - minDay + 1 > maxDays && anchor !== null && anchor !== undefined && Number.isFinite(anchor)) {
		// Anchor a quarter of the way in: some recent past, mostly what's ahead.
		const wanted = anchor - Math.floor(maxDays / 4);
		windowStart = Math.max(minDay, Math.min(wanted, maxEnd - maxDays + 1));
		// Today can sit in a gap between far-apart items: then the window would hold no
		// bar at all. Centre it on the item nearest today instead.
		const windowEnd = windowStart + maxDays - 1;
		if (!bars.some((b) => b.startDay <= windowEnd && b.endDay >= windowStart)) {
			let nearest = bars[0];
			let best = Infinity;
			for (const b of bars) {
				const distance = anchor < b.startDay ? b.startDay - anchor : anchor > b.endDay ? anchor - b.endDay : 0;
				if (distance < best) {
					best = distance;
					nearest = b;
				}
			}
			windowStart = Math.max(minDay, Math.min(nearest.startDay - Math.floor(maxDays / 4), maxEnd - maxDays + 1));
		}
	}
	let maxDay = Math.min(maxEnd, windowStart + maxDays - 1);
	const minDays = Math.min(maxDays, Math.max(0, Math.floor(windowOptions.minDays ?? 0)));
	if (maxDay - windowStart + 1 < minDays) maxDay = windowStart + minDays - 1;

	const days: string[] = [];
	for (let d = windowStart; d <= maxDay; d++) days.push(dayNumberToIso(d));

	let offAxis = 0;
	const finalBars: GanttBar[] = [];
	for (const b of bars) {
		// A valid bar entirely outside the clamped axis can't be placed — it would sit
		// thousands of px off the track. Count it separately from no-date rows so the
		// view can explain the real reason ("outside the range").
		if (b.startDay > maxDay || b.endDay < windowStart) {
			offAxis++;
			continue;
		}
		const visibleStart = Math.max(b.startDay, windowStart);
		const clampedSpan = Math.min(b.endDay, maxDay) - visibleStart + 1;
		finalBars.push({
			id: b.id,
			name: b.name,
			startIndex: visibleStart - windowStart,
			span: Math.max(1, clampedSpan),
			startDate: b.startDate,
			endDate: b.endDate,
			...(b.inverted ? { inverted: true } : {}),
			...(b.startDay < windowStart ? { clippedStart: true } : {}),
			...(b.endDay > maxDay ? { clippedEnd: true } : {}),
		});
	}

	// Stable order: earliest start first, then name.
	finalBars.sort((a, b) => a.startIndex - b.startIndex || a.name.localeCompare(b.name));

	return { days, bars: finalBars, skipped, offAxis };
}

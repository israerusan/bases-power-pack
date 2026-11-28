/** Split on commas that are NOT inside a `[[wikilink]]` — so
 * `[[Project A|Alpha, beta]], [[Project B]]` splits into two links, not three. */
export function splitTopLevelCommas(raw: string): string[] {
	const parts: string[] = [];
	let depth = 0;
	let current = "";
	for (let i = 0; i < raw.length; i++) {
		if (raw.startsWith("[[", i)) {
			depth++;
			current += "[[";
			i++;
			continue;
		}
		if (raw.startsWith("]]", i) && depth > 0) {
			depth--;
			current += "]]";
			i++;
			continue;
		}
		if (raw[i] === "," && depth === 0) {
			parts.push(current);
			current = "";
			continue;
		}
		current += raw[i];
	}
	parts.push(current);
	return parts;
}

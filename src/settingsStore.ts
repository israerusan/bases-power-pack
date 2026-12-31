/**
 * Reading and writing data.json, without Obsidian's `loadData` / `saveData`.
 *
 * Both of those hide failures. `Vault.readJson` catches every read AND parse
 * error, logs it and resolves `undefined`, which looks exactly like a fresh
 * install; `Vault.writeJson` wraps the write in an empty `catch {}`. So a
 * data.json truncated by a crash or a sync conflict loaded as "no settings",
 * and the next save of anything (a toggle, a license check) wrote defaults
 * over every saved filter, column set, automation and the license key. And a
 * write that failed (full disk, read-only vault, a sync client holding the
 * file) was reported to no one.
 *
 * Pure: the plugin hands in the adapter calls, so this is tested under plain
 * Node in tests/engine.test.mjs.
 */

/** The slice of Obsidian's DataAdapter this module uses. */
export interface SettingsIO {
	exists(path: string): Promise<boolean>;
	read(path: string): Promise<string>;
	write(path: string, data: string): Promise<void>;
}

export type LoadOutcome =
	/** The file parsed (or does not exist yet: `data` is null). */
	| { kind: "ok"; data: unknown }
	/** It did not parse; the bytes were copied to `backupPath` first. */
	| { kind: "recovered"; backupPath: string; error: unknown }
	/**
	 * It could not be read, or its copy could not be written. Saving now would
	 * destroy the only copy, so the caller must hold every write this session.
	 */
	| { kind: "unreadable"; error: unknown };

/** `dir` is the plugin folder (`manifest.dir`); `now` names the backup. */
export async function loadSettingsFile(io: SettingsIO, dir: string, now: number): Promise<LoadOutcome> {
	const path = `${dir}/data.json`;
	let text: string;
	try {
		if (!(await io.exists(path))) return { kind: "ok", data: null };
		text = await io.read(path);
	} catch (error) {
		return { kind: "unreadable", error };
	}
	try {
		return { kind: "ok", data: JSON.parse(text) as unknown };
	} catch (error) {
		const backupPath = `${dir}/data.unreadable-${now}.json`;
		try {
			await io.write(backupPath, text);
		} catch {
			return { kind: "unreadable", error };
		}
		return { kind: "recovered", backupPath, error };
	}
}

/**
 * Serializes writes to one file. Each write runs after the previous one
 * settles and serializes its state AT ITS TURN (`snapshot` is called then, not
 * when the write was requested), so a slow earlier write can never land last
 * with an older copy. A failed write rejects to its own caller only: it does
 * not stop the writes queued behind it.
 */
export class SerialWriter {
	private tail: Promise<void> = Promise.resolve();

	constructor(private readonly writeFn: (data: string) => Promise<void>) {}

	write(snapshot: () => string): Promise<void> {
		const next = this.tail.then(() => this.writeFn(snapshot()));
		this.tail = next.catch(() => undefined);
		return next;
	}
}

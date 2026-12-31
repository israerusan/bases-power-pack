/**
 * One-at-a-time mutations, pure and unit-tested.
 *
 * Every plugin edit is async: it awaits a file write per note. Two edits that
 * interleave across those awaits corrupt undo. A bulk move writes note X,
 * pauses on note Y, and meanwhile a separate drag edits X and pushes its own
 * undo entry; the bulk entry is then committed ON TOP of it. Undo pops the bulk
 * entry first, finds X changed since, refuses it and drops that inverse for
 * good. Running every mutation (bulk batches, single writes, a column rename,
 * an undo) through this queue, in order, makes that impossible: a later edit
 * can't start until the earlier one has committed its undo entry.
 *
 * Reentrancy is explicit. A held mutation's inner writes pass the
 * {@link MutationToken} they were given and run straight away; anything else
 * (no token, or a token whose mutation has finished) waits its turn. There is
 * no timing involved, so an inner write can never deadlock against the
 * mutation holding the queue.
 */

/** Proof that the caller is running inside the mutation that holds the queue. */
export class MutationToken {
	constructor(readonly label: string) {}
}

export class MutationQueue {
	private tail: Promise<void> = Promise.resolve();
	private active: MutationToken | null = null;

	/** True while a mutation holds the queue. */
	get busy(): boolean {
		return this.active !== null;
	}

	/**
	 * Run `fn` once every earlier mutation has finished. With the token of the
	 * mutation that currently holds the queue, `fn` runs immediately instead
	 * (an inner write of that mutation). A rejection is passed to the caller and
	 * never blocks the mutations queued after it.
	 */
	run<T>(label: string, fn: (token: MutationToken) => Promise<T>, token?: MutationToken): Promise<T> {
		if (token !== undefined && token === this.active) return fn(token);
		const next = this.tail.then(async () => {
			const held = new MutationToken(label);
			this.active = held;
			try {
				return await fn(held);
			} finally {
				this.active = null;
			}
		});
		this.tail = next.then(
			() => undefined,
			() => undefined
		);
		return next;
	}
}

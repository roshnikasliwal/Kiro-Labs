# Small spec tasks: pitfall

A common mistake: running every task at once makes it hard to find which step introduced a bug.

The fix is simple. Keep each task small enough to review in a few minutes. Run one task, read the diff, then move to the next.

Context: tasks.md breaks a feature into steps that Kiro can execute one at a time.

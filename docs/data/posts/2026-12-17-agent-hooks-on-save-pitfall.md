# Agent hooks on save: pitfall

A common mistake: a hook that fires on every file change can be noisy and slow.

The fix is simple. Start with one hook that runs a check on files you save. Write the hook prompt as a clear instruction with a clear success condition.

Context: A hook runs an agent action when an event fires, such as saving a file.

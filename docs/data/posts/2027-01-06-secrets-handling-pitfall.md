# Secrets handling: pitfall

A common mistake: a key pasted into a prompt may end up in logs and history.

The fix is simple. Load credentials from environment variables or a secrets manager. Add a hook or scanner that blocks committed keys.

Context: Secrets never belong in prompts, steering files, or committed config.

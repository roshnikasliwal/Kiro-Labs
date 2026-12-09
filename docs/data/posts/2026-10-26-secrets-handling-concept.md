# Secrets handling: concept

Secrets never belong in prompts, steering files, or committed config.

Why it matters: once you know this, the rest of your workflow gets easier to reason about.

Load credentials from environment variables or a secrets manager. Add a hook or scanner that blocks committed keys.

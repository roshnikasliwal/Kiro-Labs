# Secrets handling: steps

A short routine for this topic.

1. Load credentials from environment variables or a secrets manager.
2. Add a hook or scanner that blocks committed keys.
3. Check the result against what you asked for.

Background: Secrets never belong in prompts, steering files, or committed config.

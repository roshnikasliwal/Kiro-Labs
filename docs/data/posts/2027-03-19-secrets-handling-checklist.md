# Secrets handling: checklist

Use this before you move on.

- [ ] Load credentials from environment variables or a secrets manager.
- [ ] Add a hook or scanner that blocks committed keys.
- [ ] Watch for this: a key pasted into a prompt may end up in logs and history.

Background: Secrets never belong in prompts, steering files, or committed config.

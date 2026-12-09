# Secrets handling: team habit

One habit worth adopting: rotate any secret that has appeared in a prompt or commit.

How to start. Load credentials from environment variables or a secrets manager. Add a hook or scanner that blocks committed keys.

Why: a key pasted into a prompt may end up in logs and history.

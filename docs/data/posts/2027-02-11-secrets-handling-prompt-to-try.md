# Secrets handling: prompt to try

Try this prompt in a chat session:

```text
Find any hard-coded credentials in this repository.
```

Read the answer critically. Load credentials from environment variables or a secrets manager.

Background: Secrets never belong in prompts, steering files, or committed config.

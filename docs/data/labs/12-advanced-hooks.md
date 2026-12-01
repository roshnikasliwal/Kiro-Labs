# Advanced hooks

Write JSON hooks that run commands or agent prompts, scope them with matchers, and gate tool calls.

**Prerequisites:** lab 05.

Reference: [Hooks](https://kiro.dev/docs/hooks/), [Hook triggers](https://kiro.dev/docs/hooks/types/).

## Task 1: Write a command hook by hand

Hook files are JSON in `.kiro/hooks/` with `version: "v1"`. Triggers use PascalCase. A command hook receives session context as JSON on STDIN.

::: track-hooks-mcp
Create `.kiro/hooks/lint-on-save.json`:

```json
{
  "version": "v1",
  "hooks": [{
    "name": "Lint on save",
    "trigger": "PostFileSave",
    "matcher": "\\.(ts|tsx)$",
    "action": { "type": "command", "command": "npx eslint --fix" },
    "timeout": 60
  }]
}
```

The `matcher` is a regex against the file path. Set `"enabled": false` to switch a hook off without deleting it.
:::

::: track-ide
You can also click **+** in Agent Hooks and choose **Ask Kiro**, then describe the hook. Open the generated JSON and read it.
:::

## Task 2: Gate tool calls

PreToolUse runs before a tool and can block it. Matchers accept a tool ID, a category (`read`, `write`, `shell`, `web`, `spec`), or a source selector such as `@mcp`, `@<server>`, or `@<server>/<tool>`.

::: track-hooks-mcp
Add a hook with `"trigger": "PreToolUse"` and `"matcher": "shell"` that runs a script to inspect the command on STDIN. See [Hook triggers](https://kiro.dev/docs/hooks/types/) for the exit code behavior and how to return a decision.
:::

::: track-cli
Headless runs load hooks too, and a PreToolUse hook that blocks is final. Write hooks that return a clear allow or deny when no person is watching.
:::

## Task 3: Common patterns

- **Tests after a spec task:** trigger `PostTaskExecution` with a command that runs your test suite.
- **Docs on new files:** trigger `PostFileCreate` with an agent action that drafts a doc stub.
- **Security check:** trigger `PreToolUse` on `write` and refuse changes to protected paths.
- **Review before finishing:** trigger `Stop` and have the hook run a build or formatter.

Check the [trigger list](https://kiro.dev/docs/hooks/types/) for the exact trigger names and which surfaces support each.

## Task 4: Avoid loops and noise

An agent action that edits files can fire a file-save hook again. Prevent that by:

- Narrowing `matcher` to the files you mean.
- Making the action idempotent, so a second run changes nothing.
- Using a `timeout` on command hooks.
- Disabling the hook with `enabled: false` while you debug.

### Checkpoint

- [ ] I wrote a hook JSON file by hand and it ran
- [ ] A matcher limits it to the intended files or tools
- [ ] I tested a PreToolUse gate or documented why I chose another trigger
- [ ] I confirmed my hook does not trigger itself repeatedly

## Clean up

Delete the files you created in `.kiro/hooks/`.

## Troubleshooting

- If a hook never runs, check that the trigger is PascalCase and the matcher regex matches the real path.
- If a command hook times out, raise `timeout` or make the command faster.
- If MCP tool hooks do not match, use `@<server>` or `@<server>/<tool>`, because internal IDs look like `mcp_<server>_<tool>`.

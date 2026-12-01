# Agent hooks

Hooks run a Kiro action when something happens in your workspace, such as saving or creating a file. Hook files live in `.kiro/hooks/`.

**Prerequisites:** lab 01 and a project with at least one source file.

## Task 1: Create a hook

::: track-ide
In the Kiro panel, open **Agent Hooks** and click **+**. Describe it in plain language:

```text
When I save a source file, check it for missing error handling and suggest fixes.
```

Review the trigger and file pattern Kiro proposes, then save.
:::

::: track-cli
Hooks apply in the CLI too. Create the hook in the IDE or by hand in `.kiro/hooks/`, then see the [hooks docs](https://kiro.dev/docs/hooks/) for the current file format and events.
:::

::: track-hooks-mcp
Pick a trigger that fits the job: file save for checks, file create for scaffolding, and manual for on-demand tasks. Narrow the file pattern, for example `src/**/*.ts`, so the hook runs only where it helps.
:::

::: track-specs
A hook pairs well with specs: trigger a test run after you edit files that a task touches.
:::

## Task 2: Trigger it

Edit and save a matching file. Confirm that the hook runs and reports back.

### Checkpoint

- [ ] A hook file exists in `.kiro/hooks/`
- [ ] Saving a matching file ran the hook
- [ ] The hook does not run on unrelated files

## Clean up

Disable or delete the hook from the Agent Hooks panel, or remove its file in `.kiro/hooks/`.

## Troubleshooting

- If the hook never fires, check the file pattern against the real path.
- If it fires too often, narrow the pattern or switch to a manual trigger.

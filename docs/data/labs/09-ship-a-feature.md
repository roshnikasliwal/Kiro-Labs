# Ship a feature end to end

Combine steering, a spec, a hook, and review to deliver a small feature.

**Prerequisites:** labs 03, 04, and 05.

## Task 1: Set the rules

Write a steering file with your test command and code style so Kiro follows them while building.

## Task 2: Spec the feature

Create a spec for "add a `--json` output flag to the list command" (or a similar small feature in your project). Review and approve requirements, design, and tasks.

## Task 3: Build with a guard

::: track-hooks-mcp
Add a hook that runs your tests when source files change, so each task is checked as it lands.
:::

::: track-ide
Execute tasks one at a time from `tasks.md` and review each diff.
:::

::: track-cli
Execute tasks one at a time from a `kiro-cli` session and review each tool call.
:::

::: track-specs
Mark completed tasks in `tasks.md` and keep requirements and design in sync with the final code.
:::

## Task 4: Review and commit

```bash
git diff
git add -A && git commit -m "feat: add json output to list"
```

### Checkpoint

- [ ] Steering, spec, and hook all exist in `.kiro/`
- [ ] Tests pass after the feature
- [ ] The change is committed

## Clean up

Delete the throwaway branch if you used one: `git branch -D <name>` after merging or discarding.

## Troubleshooting

- If tests fail after a task, paste the failure into chat and ask for a fix limited to that task.
- If the hook is noisy, narrow its file pattern.

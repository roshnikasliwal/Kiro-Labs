# Advanced steering

Control when steering loads, scope it to the files it applies to, share it across a team, and keep it linked to live files.

**Prerequisites:** lab 04.

Reference: [Steering](https://kiro.dev/docs/steering/).

## Task 1: Pick an inclusion mode

Set the mode with YAML front matter at the very top of a steering file, between `---` lines.

| Mode | Front matter | Loads |
| --- | --- | --- |
| Always | `inclusion: always` | Every interaction |
| File match | `inclusion: fileMatch` with `fileMatchPattern` | When you work with matching files |
| Manual | `inclusion: manual` | When you reference `#name` in chat or use the `/name` slash command |
| Auto | `inclusion: auto` with `name` and `description` | When your request matches the description |

::: track-ide
Create `.kiro/steering/testing-standards.md`:

```markdown
---
inclusion: fileMatch
fileMatchPattern: ["**/*.test.*", "**/*.spec.*"]
---

# Testing standards

- Use the existing test runner.
- One behavior per test.
```

Open a test file and ask for a new test. Then open a non-test file and confirm the guidance is not applied.
:::

::: track-specs
Make a second file with `inclusion: manual` for a rarely needed guide, such as a migration checklist. Reference it as `#migration-checklist` in chat.
:::

## Task 2: Add an auto-included file

::: track-ide
Create `.kiro/steering/api-design.md`:

```markdown
---
inclusion: auto
name: api-design
description: REST API conventions. Use when creating or changing API endpoints.
---
```

Add your conventions below the front matter. Ask Kiro to add an endpoint and check that it follows them.
:::

## Task 3: Link live files

Whole-file references keep steering current without copying content:

```markdown
#[[file:api/openapi.yaml]]
```

Kiro IDE and CLI V3 also support a line range and a one-level folder listing. See the [steering docs](https://kiro.dev/docs/steering/) for the exact syntax. If a reference cannot be resolved, Kiro leaves a visible marker instead of dropping the document.

## Task 4: Scope and share

- Workspace steering lives in `.kiro/steering/` and applies to that project.
- Global steering lives in `~/.kiro/steering/` and applies to all workspaces. If the two conflict, workspace steering wins.
- Teams can distribute global files from a central repository or with MDM or Group Policy into `~/.kiro/steering/`.
- `AGENTS.md` is supported at the workspace root, in subdirectories, and in `~/.kiro/steering/`. It has no inclusion modes and is always included.

::: track-cli
Custom agents do not load steering automatically. Add it to the agent's resources:

```json
{ "resources": ["file://.kiro/steering/**/*.md"] }
```
:::

::: track-specs
Put an `AGENTS.md` next to a subproject (for example `services/api/`) with rules for only that code.
:::

### Checkpoint

- [ ] A fileMatch steering file applies only to matching files
- [ ] A manual or auto steering file loads when I ask for it
- [ ] I linked a live file with a file reference
- [ ] I know where global, workspace, and AGENTS.md files live

## Clean up

Delete the practice steering files from `.kiro/steering/`.

## Troubleshooting

- If front matter is ignored, make sure it is the first thing in the file and uses `---` fences.
- If a fileMatch file never loads, test the glob against the real relative path.
- Do not put secrets in steering. The files are part of your codebase.

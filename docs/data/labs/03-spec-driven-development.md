# Spec-driven development

A spec turns a fuzzy idea into three reviewed files: requirements, design, and tasks. You approve each stage before Kiro writes code.

**Prerequisites:** lab 01. A small project folder helps; an empty one works.

## Task 1: Start a spec

::: track-ide
In chat, switch to **Spec** mode (or use the Specs section in the Kiro panel and click **+**). Enter:

```text
A CLI todo app that stores tasks in a JSON file with add, list, and done commands.
```
:::

::: track-cli
Start `kiro-cli` and ask for a spec. See the [CLI specs docs](https://kiro.dev/docs/cli/) for the current command:

```text
Create a spec for a CLI todo app that stores tasks in a JSON file with add, list, and done commands.
```
:::

::: track-specs
Kiro writes the spec under `.kiro/specs/<feature-name>/`. Expect `requirements.md`, `design.md`, and `tasks.md`.
:::

## Task 2: Review each stage

1. Read `requirements.md`. Requirements use user stories with acceptance criteria. Edit anything wrong, then approve.
2. Read `design.md`. Check architecture and data model. Approve.
3. Read `tasks.md`. Confirm the tasks are small and ordered.

## Task 3: Execute tasks

Run the first task from `tasks.md` and review the diff. Then run the next one.

::: track-hooks-mcp
After a task finishes, a hook can run your tests automatically. You will build one in lab 05.
:::

### Checkpoint

- [ ] My project has `.kiro/specs/<name>/requirements.md`, `design.md`, and `tasks.md`
- [ ] I edited at least one requirement before approving
- [ ] At least one task is executed and reviewed

## Clean up

Delete the spec folder if you do not want it: `rm -rf .kiro/specs/<name>`, and revert any generated code with `git`.

## Troubleshooting

- If requirements are too broad, narrow the prompt to one user-visible behavior.
- If tasks drift from the design, edit `design.md` and ask Kiro to update `tasks.md`.

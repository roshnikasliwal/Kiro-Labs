# Kiro CLI basics

Use Kiro from the terminal: interactive chat, tool permissions, and one-shot prompts.

**Prerequisites:** lab 01 with the CLI installed.

## Task 1: Interactive chat

```bash
cd my-project
kiro-cli
```

Ask: "What does this repository do? Read the README first." Note that Kiro asks before running tools that change things.

## Task 2: Manage permissions

Approve a read-only tool once and decline a write. Run the help command inside the session to see the available slash commands, and the [CLI docs](https://kiro.dev/docs/cli/) for the permissions model.

## Task 3: Run non-interactively

::: track-cli
For scripts and CI, the CLI can run a prompt without interaction. Headless use needs API key authentication; see the CLI docs for the exact flags and setup.
:::

::: track-ide
The IDE and CLI share steering, hooks, and MCP settings, so what you set up in the IDE carries over to the terminal.
:::

::: track-specs
Steering files in `.kiro/steering/` apply in the CLI as well. Run a prompt that should follow one of your rules and verify it does.
:::

::: track-hooks-mcp
MCP servers from `.kiro/settings/mcp.json` load in the CLI. Confirm yours is available from a CLI session.
:::

### Checkpoint

- [ ] I ran an interactive CLI session in a project
- [ ] I approved one tool call and declined another
- [ ] I know where headless mode is documented

## Clean up

Exit the session with `/quit` or Ctrl+C. Nothing else to clean up.

## Troubleshooting

- If `kiro-cli` asks you to sign in every time, check that your terminal can open a browser or use the device flow it offers.
- If a tool is blocked, review the permission prompts rather than broadly allowing everything.

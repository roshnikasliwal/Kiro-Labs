# How Kiro works

Kiro is an agentic development environment. You describe what you want, and Kiro plans and edits code with you. This lab gives you the mental model before you touch anything.

**Prerequisites:** none.

## Task 1: Learn the building blocks

Kiro keeps its configuration as plain files in your project, so it is easy to review and share:

- **Chat** is where you ask Kiro to explain, change, or build code.
- **Specs** (`.kiro/specs/`) turn an idea into requirements, a design, and a task list.
- **Steering** (`.kiro/steering/`) holds markdown that tells Kiro your conventions.
- **Hooks** (`.kiro/hooks/`) run an agent action when an event happens, such as saving a file.
- **MCP servers** (`.kiro/settings/mcp.json`) connect Kiro to outside tools and data.

## Task 2: Find the chat

::: track-ide
Open Kiro and open any folder. Find the chat panel on the side of the window and the Kiro panel in the activity bar that lists specs, hooks, steering, and MCP servers.
:::

::: track-cli
In a terminal, change into a project folder and run `kiro-cli`. The prompt that appears is the same agent you use in the IDE.
:::

::: track-specs
Create the folders Kiro reads from, so you can see the layout:

```bash
mkdir -p .kiro/steering .kiro/specs .kiro/hooks
```
:::

::: track-hooks-mcp
Hooks and MCP servers are configured later in labs 05 and 06. For now, note that MCP settings live in `.kiro/settings/mcp.json` for a workspace and `~/.kiro/settings/mcp.json` for all your projects.
:::

### Checkpoint

- [ ] I can name the five building blocks: chat, specs, steering, hooks, MCP
- [ ] I found where to start a chat in my chosen track

## Clean up

If you created `.kiro/` folders only to look around, delete the empty ones. Otherwise nothing to clean up.

## Troubleshooting

If the chat does not respond, check that you are signed in (lab 01) and that you have network access.

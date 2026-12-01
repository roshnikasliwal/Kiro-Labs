# Powers and custom agents

Custom agents specialize Kiro for a job with their own instructions, tools, and permissions. Powers bundle MCP servers, steering, and instructions into an installable package.

**Prerequisites:** labs 04 and 06.

## Task 1: Define a custom agent

::: track-cli
Create a reviewer agent that can read but not write. See the [custom agents docs](https://kiro.dev/docs/cli/) for the current file location and fields, then define:

- a name: `reviewer`
- a prompt: "Review code for bugs and missing tests. Do not edit files."
- read-only tools
:::

::: track-ide
Open the Kiro panel and check the Powers section. Browse the available powers and read what one includes before installing.
:::

::: track-hooks-mcp
Give the agent only the MCP servers it needs. A reviewer has no reason to hold deploy tools.
:::

::: track-specs
Point the agent at the steering files it should follow so it reviews against your conventions.
:::

## Task 2: Try it

Run a review on a recent change and confirm the agent did not modify any file.

### Checkpoint

- [ ] I defined or selected a specialized agent or power
- [ ] I can state which tools it is allowed to use
- [ ] A run completed without unwanted edits

## Clean up

Remove the agent definition, or uninstall the power from the Powers panel.

## Troubleshooting

- If the agent cannot find a tool, check that the MCP server it relies on is enabled.
- If it edits files anyway, tighten its tool list and permissions.

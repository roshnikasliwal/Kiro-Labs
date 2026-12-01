# Advanced MCP

Run several servers, choose where they are configured, keep secrets out of files, and limit what the agent may call.

**Prerequisites:** lab 06.

Reference: [MCP configuration](https://kiro.dev/docs/mcp/configuration/).

## Task 1: Configure two servers

Workspace config is `.kiro/settings/mcp.json`. User config is `~/.kiro/settings/mcp.json`. When both exist they are merged and workspace settings win. Use workspace config for project servers and user config for tools you use everywhere.

::: track-hooks-mcp
Create `.kiro/settings/mcp.json` with two servers, one local and one remote:

```json
{
  "mcpServers": {
    "fetch": {
      "command": "uvx",
      "args": ["mcp-server-fetch"]
    },
    "api-server": {
      "url": "https://api.example.com/mcp",
      "headers": { "Authorization": "Bearer ${API_TOKEN}" }
    }
  }
}
```

Replace `api-server` with a real remote server you use, or remove it. Saving the file reconnects servers automatically.
:::

::: track-ide
Open **Kiro: Open workspace MCP config (JSON)** from the command palette, edit, and save. Check the MCP section of the Kiro panel for server status.
:::

## Task 2: Keep secrets in the environment

Reference variables with `${NAME}` instead of pasting values. Kiro expands only approved variables, and shows a warning listing any that need approval. Manage the list in settings under **Mcp Approved Env Vars**.

::: track-hooks-mcp
Export the variable in your shell, then start Kiro from that shell. Confirm `mcp.json` contains only `${API_TOKEN}`, never the token itself. Do not commit files with credentials.
:::

## Task 3: Limit tools

- `autoApprove` lists tools that run without prompting. `"*"` approves all tools, so use it only for servers you trust fully.
- `disabledTools` hides tools from the agent. Use it for destructive ones such as delete or execute.
- `disabled: true` turns off a server without removing it.

::: track-hooks-mcp
Add `"autoApprove"` with one read-only tool and `"disabledTools"` with one risky tool for a server. Ask Kiro to use each and note the difference.
:::

::: track-cli
In the CLI, an agent can set its own `mcpServers`. Precedence is agent config, then workspace `mcp.json`, then user `mcp.json`. A same-named server in a higher level fully replaces the lower one. See the [agent configuration reference](https://kiro.dev/docs/custom-agents/configuration-reference/).
:::

## Task 4: Debug a server

1. Validate the JSON. A trailing comma is the usual cause.
2. Run the `command` directly in a terminal to confirm it is on your PATH.
3. Check that every `${VAR}` is set and approved.
4. For OAuth servers, see the OAuth section of the configuration docs.

::: track-cli
Use `/mcp` in a session to see server status. For scripts that need MCP tools, add `--require-mcp-startup` so a headless run stops if a server fails. See the [headless docs](https://kiro.dev/docs/cli/headless/).
:::

### Checkpoint

- [ ] Two MCP servers are configured and connected
- [ ] No secret value appears in any config file
- [ ] I limited at least one server with autoApprove or disabledTools
- [ ] I know which config level wins when servers share a name

## Clean up

Remove the practice servers from `mcp.json`, or set `"disabled": true`.

## Troubleshooting

- If a server will not start, run its command by hand and read the error.
- If a variable is empty, make sure it is exported in the environment Kiro started from.
- If a workspace server seems ignored, check for a same-named entry at a higher-priority level.

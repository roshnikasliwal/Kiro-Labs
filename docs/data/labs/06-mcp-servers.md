# MCP servers

The Model Context Protocol lets Kiro call outside tools and read outside data. Servers are configured in `.kiro/settings/mcp.json` (workspace) or `~/.kiro/settings/mcp.json` (user).

**Prerequisites:** lab 01, and Node.js or `uv` for the server you pick.

## Task 1: Add a server

Add the filesystem reference server to the config:

```json
{
  "mcpServers": {
    "filesystem": {
      "command": "npx",
      "args": ["-y", "@modelcontextprotocol/server-filesystem", "."],
      "disabled": false
    }
  }
}
```

::: track-ide
Save the file at `.kiro/settings/mcp.json`. The server appears under MCP Servers in the Kiro panel. Open it to see its tools.
:::

::: track-cli
Save the file at `.kiro/settings/mcp.json`, then restart `kiro-cli`. See the [MCP docs](https://kiro.dev/docs/mcp/) for CLI commands that list servers and tools.
:::

::: track-hooks-mcp
Prefer a narrow scope. The argument `.` limits the server to the current folder. Never put secrets in the file; reference environment variables instead.
:::

::: track-specs
Mention the server in a steering file so Kiro knows when to use it.
:::

## Task 2: Use a tool

Ask: "Using the filesystem tool, list the files in this folder and tell me which is largest." Approve the tool call when prompted.

### Checkpoint

- [ ] The server shows as connected
- [ ] Kiro called one of its tools and I approved the call

## Clean up

Delete the `filesystem` entry from `mcp.json`, or set `"disabled": true`.

## Troubleshooting

- If the server fails to start, run its `command` and `args` in a terminal to see the error.
- If `npx` is not found, install Node.js and restart Kiro.
- Validate the JSON; a trailing comma stops the whole file from loading.

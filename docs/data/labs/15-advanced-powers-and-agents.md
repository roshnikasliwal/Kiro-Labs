# Advanced powers and custom agents

Author a power, then compose an agent that combines steering, hooks, and MCP.

**Prerequisites:** labs 08, 11, 12, and 13.

Reference: [Create powers](https://kiro.dev/docs/powers/create/), [Agent configuration reference](https://kiro.dev/docs/custom-agents/configuration-reference/).

## Task 1: Author a power

A power is a folder with a required `plugin.json`. Optional parts are `skills/`, `mcp.json`, and `dev.kiro/` for a power overview and steering. Kiro activates a power when your message matches its `keywords`.

::: track-ide
Create a folder `power-notes/` with `plugin.json`:

```json
{
  "$schema": "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json",
  "name": "team-notes",
  "version": "1.0.0",
  "description": "Conventions for writing team notes",
  "author": { "name": "Your Name" },
  "keywords": ["team notes", "meeting notes"]
}
```

Add `skills/write-note/SKILL.md` with `name` and `description` front matter and numbered steps. Add `dev.kiro/INSTRUCTIONS.md` with a short overview.
:::

::: track-cli
Powers follow the open Agent Plugins specification. Agents can include installed powers with `includePowers`. Check the [Powers docs](https://kiro.dev/docs/powers/) for how your CLI version loads them.
:::

## Task 2: Import and test it

::: track-ide
Open the Powers panel, choose **Add Custom Power**, then **Import power from a folder** and select `power-notes/`. Write a message using one of your keywords and confirm the power activates. Use environment variables for any secrets in a power's `mcp.json`.
:::

## Task 3: Compose an agent

Markdown agent files have front matter for config and a body for the system prompt.

::: track-cli
Create `.kiro/agents/docs-agent.md`:

```markdown
---
name: docs-agent
description: Writes and checks project docs
tools: ["read", "write"]
includeMcpJson: false
resources:
  - file://.kiro/steering/**/*.md
permissions:
  rules:
    - capability: fs_write
      match: ["docs/**"]
      effect: allow
welcomeMessage: "Ready to work on docs."
---

You write concise documentation. Only edit files under docs/.
```

Start it with `kiro-cli chat --agent docs-agent`.
:::

::: track-hooks-mcp
Add an inline `hooks` array to the agent for a `PostToolUse` formatter, or use a standalone file in `.kiro/hooks/` so the hook also works outside this agent. Add `mcpServers` to the agent to give it only the servers it needs.
:::

::: track-specs
Keep the agent's prompt short and put standing rules in steering files that the agent loads through `resources`.
:::

### Checkpoint

- [ ] My power has a valid plugin.json and imports without errors
- [ ] A keyword in chat activates the power
- [ ] A custom agent limits tools and writes through permissions rules
- [ ] The agent loads steering through resources

## Clean up

Remove the practice power from the Powers panel and delete `power-notes/` and the practice agent file.

## Troubleshooting

- If the power does not activate, add keywords that match how you actually phrase requests.
- If the agent ignores steering, remember custom agents load steering only through `resources`.
- If an older agent config is skipped, run `/upgrade-agent`.

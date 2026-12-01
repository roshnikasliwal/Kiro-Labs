# Advanced CLI

Use Kiro CLI in scripts and CI, scope what tools may do, and run purpose-built agents.

**Prerequisites:** lab 07.

Reference: [Headless mode](https://kiro.dev/docs/cli/headless/), [Agent configuration reference](https://kiro.dev/docs/custom-agents/configuration-reference/).

## Task 1: Run headless

Headless runs need `--no-interactive` and a prompt, as an argument or on stdin. Name the harness with `--v3` so the run does not change when you add flags. In CI, authenticate with the `KIRO_API_KEY` environment variable stored as a secret.

::: track-cli
```bash
kiro-cli chat --v3 --no-interactive --trust-tools=read_file,grep_search "Find all TODO comments in src/"
```

Prefer `--trust-tools` with only the tool IDs you need over `--trust-all-tools`. Check the exit code in scripts. Use `--output-format stream-json` for machine-readable events.
:::

::: track-ide
The IDE has no headless mode. Use it to design the prompt, then move the prompt into a script.
:::

## Task 2: Scope permissions

Custom agents use `tools` to decide what is visible and `permissions.rules` to decide what is allowed. Each rule has a `capability`, `match` patterns, and an `effect` of `allow`, `ask`, or `deny`. A deny wins over any allow.

::: track-cli
Create `.kiro/agents/reviewer.json`:

```json
{
  "name": "reviewer",
  "description": "Read-only code reviewer",
  "tools": ["read", "shell"],
  "permissions": {
    "rules": [
      { "capability": "shell", "match": ["git diff *", "git log *"], "effect": "allow" },
      { "capability": "shell", "match": ["rm -rf *", "sudo *"], "effect": "deny" }
    ]
  },
  "resources": ["file://.kiro/steering/**/*.md"]
}
```

Run it with `kiro-cli chat --agent reviewer` and try a denied command.
:::

## Task 3: Use it in CI

::: track-cli
A GitHub Actions step that reviews a pull request, using a repository secret:

```yaml
- name: Review PR changes
  env:
    KIRO_API_KEY: ${{ secrets.KIRO_API_KEY }}
  run: kiro-cli chat --v3 --no-interactive --agent reviewer "Review the changes in this PR for security issues"
```

Add `--require-mcp-startup` if the job depends on MCP tools. Check the docs for the install step for your runner.
:::

## Task 4: Manage context

Custom agents load only the `resources` they list, plus default steering, skills, and AGENTS.md unless you set `chat.disableInheritingDefaultResources`. An agent loads at most 32 `file://` resource files and 100,000 characters in total, so use specific globs.

::: track-cli
Use `kiro-cli settings list` to see saved values. Use `/compact` in a session to summarize a long conversation.
:::

### Checkpoint

- [ ] I ran a headless command and checked its exit code
- [ ] A custom agent allows some commands and denies others
- [ ] My CI command uses scoped tool trust, not trust-all-tools
- [ ] I know how an agent gets its context files

## Clean up

Delete `.kiro/agents/reviewer.json` and any CI file you only used for practice.

## Troubleshooting

- If a headless run is denied a tool call, add that tool to `--trust-tools` or to the agent's allow rules.
- If sub-agent calls are denied in headless mode, add their allow rules to the parent agent. See the headless docs.
- If an old agent config is skipped, run `/upgrade-agent` to migrate it.

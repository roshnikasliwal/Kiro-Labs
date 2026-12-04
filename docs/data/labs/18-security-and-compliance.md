# Security and compliance

Apply Kiro's documented security controls and set up guardrails and evidence for your compliance process.

**Prerequisites:** labs 04, 05, and 06.

Reference: [Privacy and security](https://kiro.dev/docs/privacy-and-security/), [Enterprise governance](https://kiro.dev/docs/enterprise/governance/), [MCP governance](https://kiro.dev/docs/enterprise/governance/mcp/), [Monitor and track](https://kiro.dev/docs/enterprise/monitor-and-track/), [Kiroignore](https://kiro.dev/docs/kiroignore/).

This lab covers what the kiro.dev docs describe. It does not replace your own security review. Admin settings change, so confirm each one in the linked pages.

## Task 1: Keep secrets and sensitive files away from the agent

- Add sensitive paths to a `.kiroignore` file. See the [Kiroignore docs](https://kiro.dev/docs/kiroignore/).
- Keep secrets out of steering, specs, and prompts. Those files are committed to the repository.
- Follow the docs' best practices: keep sensitive projects in separate workspaces, use temporary and scoped cloud credentials, and consider a dedicated user account or container for Kiro.

::: track-ide
Create a `.kiroignore` file that lists a sample `secrets/` folder. Ask Kiro to read a file in it and note the result.
:::

## Task 2: Limit what the agent can run

Kiro asks for approval before running commands by default. The privacy and security docs explain:

- Trusted commands use simple prefix matching. A broad pattern such as `npm *` trusts every npm command, and `*` trusts everything.
- Keep the trusted list short and avoid wide wildcards.
- Writes to protected paths, such as `.git/`, `mcp.json`, and `.kiroignore`, need your approval in both Autopilot and Supervised modes.
- Supervised mode shows a diff for you to accept or reject after each turn.

::: track-cli
In headless runs there is nobody to approve tool calls. The [headless docs](https://kiro.dev/docs/cli/headless/) recommend `--trust-tools` with only the tool IDs you need over `--trust-all-tools`. Write down the minimum tool list for each pipeline job.
:::

## Task 3: Restrict MCP servers

The governance docs describe two administrator controls in the Kiro console under Settings:

- An MCP on/off toggle for your account or organization.
- An MCP registry URL that points to an HTTPS JSON file of allowed servers. Clients allow only the servers in that list.

Account-level settings override organization-level settings. The docs note that these controls apply to users who sign in with IAM Identity Center or API keys, and not to Builder ID or social sign-in users. Read the [MCP governance page](https://kiro.dev/docs/enterprise/governance/mcp/) for the file format.

Other controls on the [governance page](https://kiro.dev/docs/enterprise/governance/) cover model access, API key generation, and web tools.

::: track-hooks-mcp
Draft an allow-list for your org. For each server, record the owner, the data it can reach, and the review date. Then write a small registry JSON file that follows the documented schema.
:::

## Task 4: Add guardrails with steering and hooks

- Write security rules in steering, for example "never log tokens" and "use parameterized queries".
- Use hooks to check work automatically. See [Hooks](https://kiro.dev/docs/hooks/) for supported triggers.
- Remember that steering and hooks guide the agent. They do not replace code review, scanning, and CI checks.

::: track-hooks-mcp
Create a hook that reminds the agent to run your secret scanner after it edits files. Test that it runs.
:::

## Task 5: Keep audit evidence

The [monitor and track docs](https://kiro.dev/docs/enterprise/monitor-and-track/) list what administrators can use:

- A usage dashboard and per-user activity reports.
- Prompt logging to an Amazon S3 bucket in your account. Logs include prompts and responses, so apply your data retention and access rules to that bucket.
- AWS CloudTrail records of Kiro service MCP tool calls.

Specs add their own evidence. The requirements, design, and task list for a change show what was asked for and how it was decided. Keep them in the repository and link them from the PR.

### Checkpoint

- [ ] I have a `.kiroignore` and a rule for keeping secrets out of the repo
- [ ] I reviewed my trusted commands list and removed broad wildcards
- [ ] I drafted an MCP allow-list and know where admins set it
- [ ] I have at least one steering rule or hook acting as a guardrail
- [ ] I know which logs and spec files I would give an auditor

## Clean up

Remove practice `.kiroignore` entries, sample hooks, and test registry files.

## Troubleshooting

- If MCP tools disappear for users, ask the administrator whether MCP is off or restricted by a registry. The governance docs say MCP also turns off when the client cannot reach the governance API.
- If a prompt log bucket does not receive files, check the bucket policy and Region against the [prompt logging docs](https://kiro.dev/docs/enterprise/monitor-and-track/prompt-logging/).
- If a headless job is denied a tool call, add only that tool to `--trust-tools`.

# Operate agents on AWS with Kiro in the loop

Add observability, cost controls, and a reviewed delivery pipeline to the agent from lab 24 or lab 25, and use headless Kiro for analysis without giving it deploy rights.

**Prerequisites:** lab 19, lab 24 or lab 25.

Reference: [AgentCore Observability](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html), [Kiro headless mode](https://kiro.dev/docs/cli/headless/), [AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html), [AWS Pricing MCP server](https://awslabs.github.io/mcp/servers/aws-pricing-mcp-server).

> **Cost warning:** Observability, logs, and evaluation runs can add cost on top of the agent itself. Review pricing pages before you enable any of them. CI jobs that call Bedrock or Kiro on every commit add usage costs too, so limit them to pull requests that change agent code.

## Task 1: Read logs and traces with Kiro

If you deployed with AgentCore, the CLI offers `agentcore logs runtime` and `agentcore traces runtime list --since 30m`. See the [AgentCore Observability docs](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/observability.html) for what is collected.

::: track-cli
Pipe a log window into Kiro for analysis, read-only:

```bash
agentcore logs runtime --since 1h --level error > /tmp/agent-errors.log
kiro-cli chat --v3 --no-interactive --trust-tools=read_file "Group the errors in /tmp/agent-errors.log by cause and suggest fixes"
```

Check the [headless docs](https://kiro.dev/docs/cli/headless/) for current flags, and remember logs can contain user data. Scrub them first.
:::

::: track-ide
Run the log command in the terminal, then attach the file to a chat and ask Kiro to group errors by cause.
:::

## Task 2: Add cost controls

- Create an AWS Budget with an alert for the account or for a cost allocation tag. See [Managing costs with AWS Budgets](https://docs.aws.amazon.com/cost-management/latest/userguide/budgets-managing-costs.html).
- Tag all agent resources with the same key, such as `project=kiro-labs`.
- Add a limit in your code or IaC for maximum tokens and concurrency.

::: track-hooks-mcp
Add the [AWS Pricing MCP server](https://awslabs.github.io/mcp/servers/aws-pricing-mcp-server) from its page and ask Kiro for a monthly estimate at your expected volume. Treat the result as an estimate and compare it with the AWS pricing pages.
:::

## Task 3: Review changes through a pull request pipeline

Use lab 19 as the pattern. For an agent repository, a pipeline job on pull requests should:

1. Run the unit tests and any local agent tests.
2. Run `cdk diff` or `terraform plan` and post the output to the PR.
3. Run a read-only Kiro review with only the tools it needs, for example `--trust-tools=read_file,grep_search` as in the headless docs.
4. Link the spec in the PR description.

Deploys run in a separate, manually approved job that uses a short-lived role. Prefer OpenID Connect federation to long-lived access keys, as described in the GitHub and AWS docs for your CI provider. Store `KIRO_API_KEY` as a CI secret, never in the repository.

::: track-specs
Add a steering rule: "The agent never has deploy rights in CI. Deploys require a human approval step." Record the rule in the spec's design.
:::

## Task 4: Write a runbook

Ask Kiro to draft `docs/runbook.md` from your IaC and logs: how to check health, how to roll back, how to rotate secrets, who is on call, and the cost ceiling. Read it and fix anything that you cannot verify.

### Checkpoint

- [ ] I used Kiro to analyze a scrubbed log or trace window, read-only
- [ ] An AWS Budget alert and a resource tag exist for the agent
- [ ] My CI plan runs previews and a read-only review but cannot deploy
- [ ] I have a runbook that I verified by hand
- [ ] I can find the agent's current monthly cost

## Clean up

- Delete the AWS Budget, the stacks, and log groups from this lab if they were only for practice.
- Remove any CI secrets and AWS roles you created for the exercise.
- Delete temporary log files such as `/tmp/agent-errors.log`.

## Troubleshooting

- **Headless run denies a tool:** pass the exact tool ID with `--trust-tools`, and keep it minimal.
- **No traces appear:** confirm observability is enabled for the agent and wait a few minutes, then check the Observability docs.
- **Budget alert does not fire:** check the budget scope, the tag activation in Billing, and the alert recipients.
- **Cost estimate looks too low:** include model tokens, logs, memory, and data transfer.

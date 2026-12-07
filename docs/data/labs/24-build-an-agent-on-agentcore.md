# Build and deploy an agent on Amazon Bedrock AgentCore

Scaffold an agent with the AgentCore CLI, iterate on it with Kiro, deploy it to AgentCore Runtime, and tear it down.

**Prerequisites:** lab 21 and lab 14. Node.js 20.12 or later, Python 3.10 or later, [uv](https://docs.astral.sh/uv/getting-started/installation/), and an AWS account with credentials configured.

Reference: [Get started with Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/agentcore-get-started-cli.html), [AgentCore MCP server](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/mcp-getting-started.html), [AgentCore pricing](https://aws.amazon.com/bedrock/agentcore/pricing/), [Strands Agents](https://strandsagents.com).

> **Cost warning:** `agentcore deploy` creates real AWS resources with AWS CDK, including a Runtime, Memory, logs, and possibly a CDK bootstrap stack. These are billed by usage and storage. Read the [AgentCore pricing page](https://aws.amazon.com/bedrock/agentcore/pricing/) first, use a sandbox account, set an AWS Budget, and run the clean up section when you finish. Model calls to Amazon Bedrock are billed separately.

This lab follows the AWS quickstart. CLI commands and templates change between releases, so run `agentcore --help` and compare with the quickstart if something differs.

## Task 1: Give Kiro AgentCore knowledge

The AgentCore MCP server searches and fetches AgentCore documentation. The AWS guide shows a Kiro entry for `.kiro/settings/mcp.json` that runs `uvx` with `awslabs.amazon-bedrock-agentcore-mcp-server@latest`. Use the snippet from the [AgentCore MCP page](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/mcp-getting-started.html).

::: track-hooks-mcp
Add the server and check it connects. Leave tools that change anything out of `autoApprove`.
:::

::: track-ide
Open the workspace MCP config from the command palette, paste the snippet, save, and confirm it is connected.
:::

## Task 2: Plan the agent as a spec

::: track-specs
Create a spec for a small agent, for example "an agent that answers questions about our runbooks using one tool". Include requirements for the model, the tool, the memory it keeps, what it must refuse, and how you will test it locally. Put the cost ceiling in the design.
:::

## Task 3: Scaffold and run locally

```bash
npm install -g @aws/agentcore
agentcore --version
agentcore create --name MyAgent --template agent-python-strands
cd MyAgent
agentcore dev --mode browser
```

Per the quickstart, the template creates a Python agent using the Strands Agents SDK and Amazon Bedrock, adds a Memory resource, and installs dependencies. `agentcore dev` runs the Runtime locally and opens the Agent Inspector.

::: track-cli
Run the commands above in a terminal. In a second terminal, start `kiro-cli chat` in the `MyAgent` folder and ask it to explain `app/agent/main.py` and `agentcore/agentcore.json`.
:::

::: track-ide
Open the `MyAgent` folder in Kiro. Ask the agent to explain `app/agent/main.py` and `agentcore/agentcore.json`, then to add a small tool function to the agent. Test it in the Agent Inspector.
:::

Review every change Kiro makes. Keep model credentials out of the code. The CLI stores provider API keys in `agentcore/.env.local`, which must not be committed.

## Task 4: Deploy and invoke

```bash
agentcore build
agentcore deploy
agentcore status
agentcore invoke --runtime agent --payload '{"prompt":"Hello, what can you do?"}'
```

The first deploy bootstraps CDK in your account and takes a few minutes. Write down the account, Region, and time of deployment, because you need them for clean up.

View logs and traces with `agentcore logs runtime` and `agentcore traces runtime list --since 30m`.

## Task 5: Make deployment a reviewed step

Add a rule to steering so Kiro never deploys on its own:

::: track-specs
In `.kiro/steering/aws.md`, add: "Never run `agentcore deploy` or any command that changes AWS resources without asking me first. Always show `agentcore status` before and after."
:::

::: track-cli
For unattended runs, grant headless Kiro only the tool IDs it needs with `--trust-tools`, as described in the [headless docs](https://kiro.dev/docs/cli/headless/). Do not give it `--trust-all-tools` in a pipeline with AWS credentials.
:::

### Checkpoint

- [ ] The AgentCore MCP server is connected in Kiro
- [ ] I have a spec for the agent with a cost ceiling
- [ ] The agent runs locally in the Agent Inspector
- [ ] I deployed it and invoked it successfully
- [ ] I have a steering rule requiring approval before deploys
- [ ] I recorded the account, Region, and deploy time for clean up

## Clean up

The AWS quickstart gives these commands, run from the project folder:

```bash
agentcore remove all --yes
agentcore deploy --yes
```

`remove all` empties the project specification and the follow-up deploy tears down the deployed stack. Then:

1. Check the CloudFormation console in your Region and confirm the project stacks are gone.
2. Check CloudWatch for log groups that remain and delete them if you no longer need them.
3. If you created the CDK bootstrap stack only for this lab, delete it too. Do not delete it if other projects use it.
4. Open Billing and Cost Management the next day to confirm costs have stopped.

## Troubleshooting

- **`agentcore` reports an error instead of a version:** an older Python `agentcore` command from the `bedrock-agentcore-starter-toolkit` package may shadow the npm one. The AWS quickstart says to run `pip uninstall bedrock-agentcore-starter-toolkit` and open a new terminal.
- **Permission denied:** check `aws sts get-caller-identity` and the permissions listed under "Use the AgentCore CLI" in the AWS docs.
- **Deployment errors:** run `agentcore build --debug`, then `agentcore deploy --debug`.
- **Port in use:** use `agentcore dev --port 8081`.

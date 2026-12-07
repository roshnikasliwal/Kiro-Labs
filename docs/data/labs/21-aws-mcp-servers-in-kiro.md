# AWS MCP servers in Kiro

Connect Kiro to AWS documentation, the managed AWS MCP Server, and infrastructure-as-code helpers, and decide which permissions each one gets.

**Prerequisites:** lab 06 and lab 13. You need an AWS account for Task 2 and later.

Reference: [Kiro MCP docs](https://kiro.dev/docs/mcp/), [MCP servers for AWS](https://awslabs.github.io/mcp/), [Get started with the AWS MCP Server](https://docs.aws.amazon.com/aws-mcp/latest/userguide/getting-started-aws-mcp-server.html), [AWS IaC MCP server](https://awslabs.github.io/mcp/servers/aws-iac-mcp-server).

> **Cost and safety:** The MCP servers are free to install, but the AWS API calls they make use your credentials and can create billable resources. Use a sandbox account or a read-only IAM role for this lab. Server tools can send AWS response data to your model provider, so keep sensitive accounts out of scope.

## Task 1: Add a documentation server (no AWS credentials)

The AWS documentation server searches and reads AWS docs so the agent stops guessing at service names and API parameters. Its setup page is in the [MCP servers for AWS](https://awslabs.github.io/mcp/servers/aws-documentation-mcp-server) site. Copy the Kiro snippet from that page instead of from memory, because package names and options change.

::: track-hooks-mcp
Add the server to `.kiro/settings/mcp.json`, following the snippet on the documentation page. It uses `uvx`, so install [uv](https://docs.astral.sh/uv/getting-started/installation/) first. Save the file and check that the server shows as connected.
:::

::: track-ide
Open **Kiro: Open workspace MCP config (JSON)** from the command palette, paste the snippet, and save. Confirm the server is connected in the MCP section of the Kiro panel.
:::

::: track-cli
Put the snippet in `.kiro/settings/mcp.json`, start `kiro-cli chat`, and run `/mcp` to list servers and `/tools` to list tools.
:::

Then ask: "Using AWS documentation, what are the quotas for the Lambda function timeout?" Compare the answer to the linked docs.

## Task 2: Connect the AWS MCP Server

AWS hosts a managed MCP server. Per the [getting started guide](https://docs.aws.amazon.com/aws-mcp/latest/userguide/getting-started-aws-mcp-server.html) it supports two sign-in options: OAuth, and SigV4 through the MCP Proxy for AWS. The guide gives a Kiro configuration for the SigV4 option that runs `uvx` with `mcp-proxy-for-aws-cli`. It needs AWS CLI 2.32.0 or later and credentials from `aws login` or another method.

1. Verify credentials with `aws sts get-caller-identity`.
2. Add the `aws-mcp` entry exactly as shown in the guide for Kiro, and set the `AWS_REGION` metadata value to your sandbox Region.
3. Ask: "What AWS Regions are available?" and confirm tools such as `aws___search_documentation` are listed.

::: track-cli
In `kiro-cli chat`, run `/mcp` and `/tools` to confirm the server and its tools.
:::

The AWS docs describe IAM-based permissions and CloudTrail logging for this server, so the calls the agent makes appear in your audit trail. Give the IAM role only the permissions you need for the lab.

## Task 3: Add an infrastructure-as-code server

The [AWS IaC MCP server](https://awslabs.github.io/mcp/servers/aws-iac-mcp-server) can validate CloudFormation templates, check them for compliance issues, search CDK documentation, and troubleshoot failed stack deployments. Template validation and compliance checks are local and need no AWS permissions. Troubleshooting needs read permissions on CloudFormation and CloudTrail, as listed on that page.

::: track-hooks-mcp
Add the server using the snippet on its page. Keep `autoApprove` as an empty list so you approve each call. Ask Kiro to validate a small CloudFormation template you write, and to check it for security issues.
:::

## Task 4: Decide what the agent may do

Write a short policy in `.kiro/steering/aws.md`:

- Which account and Region the agent may touch.
- Read-only by default. Anything that creates, changes, or deletes resources needs your approval.
- Never paste credentials, and never create IAM users or long-lived access keys.
- Prefer infrastructure as code over console-style API calls so changes are reviewable.

::: track-specs
Save the policy as `.kiro/steering/aws.md`. Open a chat and ask Kiro what AWS rules it must follow, to confirm it loaded the file.
:::

For org-wide control of which MCP servers are allowed, see lab 18.

### Checkpoint

- [ ] The AWS documentation server is connected and answers a question from AWS docs
- [ ] I connected the AWS MCP Server using the sign-in method from the AWS guide
- [ ] I validated a CloudFormation template with the IaC server
- [ ] I wrote an `aws.md` steering file with account, Region, and approval rules
- [ ] I can explain which calls the agent can make without my approval

## Clean up

- Remove or disable servers you do not need in `.kiro/settings/mcp.json`.
- Sign out of the AWS CLI session you created (`aws logout` if you used `aws login`) or let the temporary credentials expire.
- Delete any template or stack you deployed during the lab.

## Troubleshooting

- **Server will not start:** confirm `uv` is installed and on your PATH, then check the **Kiro - MCP Logs** output channel.
- **Authentication errors from the AWS MCP Server:** check `aws sts get-caller-identity`. The AWS guide has an authentication troubleshooting table.
- **First connection is slow:** the AWS guide notes the first connection can take a few minutes.
- **Tools excluded:** Kiro drops tools with invalid names or empty descriptions. See the validation note in the [MCP docs](https://kiro.dev/docs/mcp/).

# Deploy agent infrastructure with CDK or Terraform

Use Kiro to write, review, and deploy infrastructure for an AI agent API with infrastructure as code, and make each change reviewable before it reaches AWS.

**Prerequisites:** lab 21 and lab 24. Pick one tool: the [AWS CDK](https://docs.aws.amazon.com/cdk/v2/guide/getting_started.html) or Terraform.

Reference: [AWS IaC MCP server](https://awslabs.github.io/mcp/servers/aws-iac-mcp-server), [Terraform MCP server](https://developer.hashicorp.com/terraform/mcp-server), [AWS Lambda](https://docs.aws.amazon.com/lambda/latest/dg/welcome.html), [cdk destroy](https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-destroy.html).

> **Cost warning:** Keep this lab to a small serverless footprint. A Lambda function and its logs cost little when idle, but NAT gateways, load balancers, always-on ECS tasks, and provisioned capacity bill by the hour. Ask Kiro to list every billable resource in its plan and reject any you did not intend. Set an AWS Budget alert, and destroy the stack at the end.

## Task 1: Write the infrastructure spec

::: track-specs
Create a spec for "an HTTPS endpoint backed by a Lambda function that calls Amazon Bedrock and returns the answer". In `design.md`, require: least-privilege IAM (only the Bedrock actions and models used), a log retention period, a function timeout and concurrency limit, and tags on every resource. Ask for a cost estimate that names each billable resource.
:::

## Task 2: Generate the code, then read it

Ask Kiro to implement the spec in the tool you chose. Use the [AWS IaC MCP server](https://awslabs.github.io/mcp/servers/aws-iac-mcp-server) from lab 21 so the agent can search CDK and CloudFormation documentation and validate templates. For Terraform, the [Terraform MCP server](https://developer.hashicorp.com/terraform/mcp-server) is documented by HashiCorp. Install it with the instructions on that page.

Review the output yourself. Look for:

- IAM policies with `*` for actions or resources.
- Public endpoints with no authentication.
- Missing log retention, timeouts, or tags.
- Hard-coded secrets or account IDs.

::: track-ide
Use Supervised mode so you see each file diff before accepting it.
:::

## Task 3: Preview before deploying

Run a preview and read it before any apply:

- CDK: `cdk synth`, then `cdk diff`.
- Terraform: `terraform init`, `terraform validate`, then `terraform plan`.

Ask Kiro to summarize the preview as a list of resources to be created, changed, and destroyed, and compare that list with your spec.

::: track-hooks-mcp
Ask the IaC MCP server to validate and check the synthesized template for compliance issues, and fix what it reports.
:::

## Task 4: Deploy with a human in the loop

Deploy yourself, from your terminal, after reading the preview: `cdk deploy` or `terraform apply`. Do not allow the agent to auto-approve deployment commands.

::: track-cli
In `kiro-cli chat`, keep `cdk deploy`, `terraform apply`, and any `destroy` command out of your trusted tools so Kiro asks each time.
:::

Invoke the endpoint once and check the result. Then ask Kiro to read the function logs and explain what happened.

### Checkpoint

- [ ] My spec lists IAM, logging, limits, and tags as requirements
- [ ] I read the IaC code and found no wildcard IAM or hard-coded secrets
- [ ] I reviewed a `cdk diff` or `terraform plan` before deploying
- [ ] I deployed manually and invoked the endpoint once
- [ ] I know every billable resource in the stack

## Clean up

- CDK: run `cdk destroy` from the app folder. See the [cdk destroy docs](https://docs.aws.amazon.com/cdk/v2/guide/ref-cli-cmd-destroy.html). Note that resources with a retain policy stay behind.
- Terraform: run `terraform destroy` and read the plan before confirming.
- Check CloudFormation or your Terraform state for leftovers, and check CloudWatch for log groups that remain.
- Delete test data and any unused CDK bootstrap resources that are only for this lab.

## Troubleshooting

- **Bedrock access denied from the function:** check the function role allows the exact model and Region, and that the model is available in that Region.
- **Deploy fails on bootstrap:** run the CDK bootstrap for the target account and Region as the CDK docs describe.
- **Agent proposes broad IAM permissions:** ask it to narrow them to the specific actions and resource ARNs in the design.
- **Destroy leaves resources:** look for retain policies, non-empty S3 buckets, and log groups created by services outside the stack.

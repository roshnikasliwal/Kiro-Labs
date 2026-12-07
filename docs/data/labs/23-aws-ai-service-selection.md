# Choosing AWS AI services with Kiro

Use a spec to compare Amazon Bedrock, Amazon SageMaker AI, and Amazon Q for a real use case, and record the decision with its cost and risk trade-offs.

**Prerequisites:** lab 03 and lab 21.

Reference: [Amazon Bedrock](https://docs.aws.amazon.com/bedrock/latest/userguide/what-is-bedrock.html), [Amazon SageMaker AI](https://docs.aws.amazon.com/sagemaker/latest/dg/whatis.html), [Amazon Bedrock AgentCore](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/what-is-bedrock-agentcore.html), [Amazon Q](https://aws.amazon.com/q/).

AWS renames and reorganizes its AI services often. This lab does not list service features. It asks you to confirm them in the linked AWS docs, using the documentation MCP server from lab 21, and to cite what you find.

> **Cost warning:** This lab is design work and needs no AWS resources. Do not create SageMaker endpoints or notebooks to "try them out". Endpoints and notebook instances bill while they run.

## Task 1: Write the use case

Pick one use case from your own work, for example "summarize support tickets", "answer questions over internal docs", or "classify invoices". Write it in `docs/aws-ai-decision.md` with: users, data sensitivity, expected volume, latency need, and who will operate it.

## Task 2: Research each option from the docs

Ask Kiro to read the linked AWS pages and produce a table with these rows for Bedrock, SageMaker AI, and Amazon Q:

- What problem the service is meant for, quoted or paraphrased from the docs.
- What you must build and operate yourself.
- How you pay (per request, per hour, per seat). Link the pricing page.
- How data is handled. Link the relevant data protection page.

::: track-hooks-mcp
Use the documentation MCP server from lab 21 so the agent cites pages. Reject any row that has no link.
:::

::: track-specs
Add a steering rule to `.kiro/steering/aws.md`: "Every claim about an AWS service must include a link to AWS documentation."
:::

## Task 3: Decide and record

Ask Kiro to propose a recommendation and the alternatives it rejected, then edit the document yourself. Add:

- The decision, the date, and the owner.
- Risks and how you will measure them (quality, cost per request, latency).
- A cost ceiling and the alert that enforces it, such as an AWS Budget.
- The next step: a spec for the build (lab 22 or lab 24).

::: track-ide
Use the Specs panel to turn the decision into a `requirements.md` for the build.
:::

### Checkpoint

- [ ] I wrote a use case with data sensitivity and volume
- [ ] Every service claim in my comparison has a documentation link
- [ ] I recorded a decision, rejected options, and a cost ceiling
- [ ] I know which AWS pricing pages apply to my choice

## Clean up

No AWS resources were created. Delete `docs/aws-ai-decision.md` if you do not want to keep it, and remove any temporary steering rules.

## Troubleshooting

- **Agent states features without links:** ask it to search the documentation server and cite pages, or reject the claim.
- **Docs disagree with the agent's memory:** trust the docs. Service names and features change.
- **Cannot choose:** write the smallest prototype spec for the top two options and compare their estimated costs.

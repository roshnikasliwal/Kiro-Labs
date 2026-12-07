# Bedrock Knowledge Bases and Guardrails

Use Kiro to design a retrieval-augmented generation (RAG) feature on Amazon Bedrock, query a knowledge base from the editor, and test Guardrails.

**Prerequisites:** lab 21 and lab 03. You need an AWS account with Amazon Bedrock access.

Reference: [How Knowledge Bases work](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html), [Bedrock Knowledge Bases retrieval MCP server](https://awslabs.github.io/mcp/servers/bedrock-kb-retrieval-mcp-server), [Bedrock Guardrails](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html), [ApplyGuardrail API](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html), [Bedrock pricing](https://aws.amazon.com/bedrock/pricing/).

> **Cost warning:** A knowledge base needs a vector store, and the vector store usually keeps billing while it exists, even when idle. Model calls, embeddings, reranking, and Guardrails checks are billed by usage. Check [Bedrock pricing](https://aws.amazon.com/bedrock/pricing/) and the pricing page of your vector store before you create anything. Use a handful of small documents, set an AWS Budget alert, and finish the clean up the same day.

## Task 1: Write the spec before creating resources

Ask Kiro for a spec for "a support assistant that answers from our product docs and refuses to give legal advice".

::: track-specs
Create a spec (see lab 03). In `requirements.md`, include acceptance criteria for: answers cite a source document, questions outside the docs get a refusal, and personal data is masked. In `design.md`, list the AWS resources: S3 bucket for documents, knowledge base, vector store, guardrail, and the IAM roles. Ask Kiro to link the pricing pages for each billable resource in the design.
:::

::: track-ide
Use the **Specs** panel to start the spec, then review each document before moving to the next.
:::

## Task 2: Create a small knowledge base

Follow the AWS guide to [create a knowledge base](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-how-it-works.html) from a few Markdown files in an S3 bucket. Prefer the console for the first run so you can see every option. Note which vector store you chose and the Region.

Tag the knowledge base, for example `project=kiro-labs`, so you can find and delete it later. The retrieval MCP server can filter knowledge bases by a tag key through its `KB_INCLUSION_TAG_KEY` setting.

## Task 3: Query it from Kiro

The [Bedrock Knowledge Bases retrieval MCP server](https://awslabs.github.io/mcp/servers/bedrock-kb-retrieval-mcp-server) lets the agent list knowledge bases and query them. Reranking is off by default and needs extra permissions and a supported Region, so leave it off.

::: track-hooks-mcp
Add the server to `.kiro/settings/mcp.json` using the snippet on its page. Set `AWS_PROFILE`, `AWS_REGION`, and `KB_INCLUSION_TAG_KEY` for your sandbox. Ask: "List my knowledge bases, then ask the support KB how to reset a password. Show the sources."
:::

Check whether the answer is supported by your documents. If not, adjust chunking or the documents, then sync again.

## Task 4: Add a guardrail and test it

Create a guardrail in the Bedrock console with a denied topic (for example legal advice) and sensitive information masking. The `ApplyGuardrail` API evaluates text against a guardrail without calling a model, so you can test it cheaply. A request has a `source` of `INPUT` or `OUTPUT` and a list of text content. See the [API page](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails-use-independent-api.html).

::: track-cli
Ask Kiro to write a small script that calls `ApplyGuardrail` through the AWS SDK for your guardrail ID and version, with these test inputs: a normal question, a legal advice request, and text containing a fake email address. Run it and record which inputs were blocked or masked. Read credentials from your AWS profile, not from the script.
:::

::: track-ide
Ask Kiro to write the same test script, run it from the terminal, and review the output in the chat.
:::

Guardrails are one layer. Keep input validation and output checks in your own code too.

### Checkpoint

- [ ] I have a spec with acceptance criteria for citations, refusals, and PII
- [ ] I created a tagged knowledge base from a few small documents
- [ ] Kiro queried the knowledge base through the MCP server
- [ ] I tested a guardrail with at least three inputs and recorded the results
- [ ] I know the vector store and Guardrails costs for my setup

## Clean up

Do these in order and verify each in the console:

1. Remove the knowledge base from any agents that use it, then delete the knowledge base. See [Delete a knowledge base](https://docs.aws.amazon.com/bedrock/latest/userguide/kb-delete.html).
2. Delete the vector store yourself. The AWS docs state that deleting the knowledge base does not delete the vector store.
3. Delete the guardrail ([Guardrails docs](https://docs.aws.amazon.com/bedrock/latest/userguide/guardrails.html)).
4. Empty and delete the S3 bucket and the IAM roles you created.
5. Remove the retrieval server from `mcp.json`.

## Troubleshooting

- **No knowledge bases listed:** check the Region, the AWS profile, and the `KB_INCLUSION_TAG_KEY` tag on your knowledge base.
- **Access denied on model or reranking:** reranking needs `bedrock:Rerank` and `bedrock:InvokeModel` and model access in a supported Region, per the MCP server page.
- **Answers ignore your documents:** confirm the data source sync finished and the documents are in a supported format.
- **Guardrail test does not block:** check the guardrail version number and that the denied topic has a clear definition and examples.

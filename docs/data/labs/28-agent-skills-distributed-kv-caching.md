# Agent skills in practice: the distributed KV caching skill

Read a real agent skill, relate it to Kiro steering files and Powers, and plan an evaluation before any infrastructure exists.

**Prerequisites:** lab 04, lab 08, lab 21.

**Source:** [Cut self-hosted LLM cost and latency with the distributed KV caching agent skill](https://aws.amazon.com/blogs/machine-learning/cut-self-hosted-llm-cost-and-latency-with-the-distributed-kv-caching-agent-skill/) (AWS Machine Learning Blog). Repositories: [aws/agent-toolkit-for-aws](https://github.com/aws/agent-toolkit-for-aws), skill folder [skills/specialized-skills/database-skills/distributed-kv-caching](https://github.com/aws/agent-toolkit-for-aws/tree/main/skills/specialized-skills/database-skills/distributed-kv-caching), and [aws-samples/amazon-elasticache-samples](https://github.com/aws-samples/amazon-elasticache-samples) (KVTrace).

**Source and license:** `aws/agent-toolkit-for-aws` is Apache-2.0. `aws-samples/amazon-elasticache-samples` is MIT-0. This lab is an independent adaptation with original exercises. It does not copy the post or the repository files.

Reference: [Kiro steering](https://kiro.dev/docs/steering/), [Kiro Powers](https://kiro.dev/docs/powers/), [Kiro specs](https://kiro.dev/docs/specs/), [Kiro MCP docs](https://kiro.dev/docs/mcp/).

> **Cost warning:** Actually setting up distributed KV caching means GPU instances (the post names p5-class instances) and ElastiCache nodes, which are expensive. This lab does not require either. All tasks work with reading and planning only. Provisioning is optional, and you should only do it if you already run a self-hosted LLM fleet and have approval for the cost.

## Background

The post claims that distributed KV caching with Amazon ElastiCache can cut self-hosted LLM inference cost by up to 40% and time to first token by up to 80%. These are the post's claims for its benchmark workloads. Your results depend on your model, traffic, and prompt reuse, which is why the skill measures before it recommends.

The post says the skill follows a pattern worth copying for any agent skill: fit check before spend, numbers from your own workload, consistent configuration, and explicit approval before high-impact operations.

## Task 1: Read the skill

Clone [aws/agent-toolkit-for-aws](https://github.com/aws/agent-toolkit-for-aws) into a scratch folder and open the skill folder named above. Do not run anything.

Answer in a notes file:

1. What triggers the skill (its description or metadata)?
2. What does it ask the agent to check first?
3. Which operations does it say need explicit user approval?
4. What supporting files does it include (guides, troubleshooting, scripts)?

## Task 2: Skills, steering, and Powers

Compare in a table, using the Kiro docs linked above:

| Concept | When does it load? | What does it contain? | Who maintains it? |
| --- | --- | --- | --- |
| Steering file | | | |
| Power | | | |
| Agent skill (from the toolkit) | | | |

Check how your Kiro version handles agent skills and whether the Agent Toolkit is installed through a Power, an MCP server, or a skills folder. The post says the skill works with Kiro and that Kiro asks for approval before loading it, but installation steps change, so follow the toolkit's README.

::: track-ide
Open the steering or Powers panel in Kiro and note where each concept appears in the UI.
:::

::: track-cli
Run `kiro-cli` help and check the [CLI docs](https://kiro.dev/docs/cli/) for how steering and custom agents are loaded.
:::

## Task 3: Write a gating steering file

Create `.kiro/steering/infra-spend-gate.md` that tells the agent when a cost-heavy skill may be used. Cover:

- The agent must complete a fit check and give a cost estimate before it proposes any create, change, or delete.
- Every number must say where it came from (a price list, a benchmark, or your measurement).
- Creating billable resources needs the user's explicit approval in the same session.
- If estimated savings do not cover cost, the agent stops and says so.

::: track-hooks-mcp
Add a hook idea to your notes: a pre-tool hook that blocks tools able to create billable resources unless an approval note exists. Check the [hooks docs](https://kiro.dev/docs/hooks/) for what is possible before you write it down as a requirement.
:::

## Task 4: Spec an evaluation before provisioning

Write a spec called "KV cache evaluation" with no infrastructure tasks. Requirements to include:

- Inputs the evaluation needs: model, parallelism size, data type, prompt length distribution, how often prompts repeat.
- A trace-recording step using KVTrace on a representative traffic window. Follow the [KVTrace README](https://github.com/aws-samples/amazon-elasticache-samples) for its real commands.
- Privacy: the post notes traces hold block hashes and token counts, and that block hashes derive from token content, so sensitive prompts need the anonymization option the README describes.
- A decision rule: proceed only if estimated savings exceed cache cost by a margin you choose.
- Tenant isolation: the post notes shared caches can leak timing information between tenants, so say how tenants are separated.

### Checkpoint

- [ ] I read the skill's files and answered the four questions
- [ ] I filled in the steering, Power, and skill comparison
- [ ] I wrote a steering file that gates billable actions
- [ ] My evaluation spec has a decision rule and a privacy requirement
- [ ] I can say which figures come from the post and which from my own data

## Clean up

- Delete the scratch clone and notes file if they were only for practice.
- If you installed any skill or Power for this lab, remove it when you are done.
- If you provisioned anything despite the warning, delete the cache cluster, security groups, secrets, and GPU instances, then check billing.

## Troubleshooting

- **Cannot find the skill folder:** the repository layout may have changed. Search the repository for `distributed-kv-caching`.
- **Kiro does not load the skill:** check the toolkit README for the current install method and confirm your Kiro version supports it.
- **Kiro quotes savings figures:** ask for the source of each number. Treat any figure without a source as unverified.
- **KVTrace commands differ from what Kiro suggests:** trust the repository README over generated commands.

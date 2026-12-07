# Graduated agent autonomy: the BMW Group governance pattern

Turn the BMW Group's autonomy levels into a steering file, map them to Kiro's approval controls, and spec a small agent registry.

**Prerequisites:** lab 04, lab 05, lab 16, lab 18.

**Source:** [How the BMW Group governs hundreds of agents across thousands of developers](https://aws.amazon.com/blogs/machine-learning/how-the-bmw-group-governs-hundreds-of-agents-across-thousands-of-developers/) (AWS Machine Learning Blog). This post has no sample repository, so there is no code license to note.

**Source and license:** this lab is an independent adaptation of ideas in the post, with original exercises. It does not copy the post. Blog content belongs to its authors and AWS.

Reference: [Kiro steering](https://kiro.dev/docs/steering/), [Kiro hooks](https://kiro.dev/docs/hooks/), [Kiro MCP configuration](https://kiro.dev/docs/mcp/configuration/), [Kiro custom agents configuration](https://kiro.dev/docs/custom-agents/configuration-reference/), [Kiro privacy and security](https://kiro.dev/docs/privacy-and-security/), [Kiro MCP governance](https://kiro.dev/docs/enterprise/governance/mcp/).

> **Cost note:** This lab is almost entirely local. It uses documents, steering files, and specs, with no AWS resources. Cost is limited to normal Kiro usage.

## The ideas in the post

- **Externalized governance.** Authentication, authorization, rate limiting, and content filtering are enforced at an integration layer, such as an MCP gateway or a central registry, instead of inside each agent.
- **Graduated autonomy, assigned per step.** Level 0 is human-in-the-loop (every action needs approval). Level 1 is human-on-the-loop (the agent acts and surfaces decisions for later review). Level 2 is autonomous within guardrails that are enforced deterministically, for low-risk, well-understood work.
- **Deterministic enforcement.** Checks run as code outside the agent's reasoning loop, mainly in CI/CD, so prompts cannot override them.
- **An agent registry.** It supports discovery, approval, security checks, and duplicate detection, and stores metadata such as owners, status, and data governance flags.

## Task 1: Write an autonomy-levels steering file

Create `.kiro/steering/autonomy-levels.md` for your project. For each level, define:

- Which kinds of actions belong to it (for example, editing docs is Level 2, changing CI config is Level 1, touching production data is Level 0).
- What the agent must do (ask first, report afterward, or proceed).
- What evidence is needed to move an action to a higher level, such as passing evaluations over time.

Remember the post assigns levels per step, not per agent. Include at least one workflow where its steps span all three levels.

## Task 2: Map levels to Kiro controls

Using only the Kiro docs linked above, fill in a table. Do not invent settings. If you cannot find a control in the docs, write "not found" and what you would need.

| Level | Kiro approval or trust behavior | Hooks to add | MCP or tool limits |
| --- | --- | --- | --- |
| 0 | | | |
| 1 | | | |
| 2 | | | |

::: track-ide
Look at how your IDE asks you to approve commands and tool calls, and which trust or auto-approve options it offers. Note which options match which level.
:::

::: track-cli
Check the [custom agents configuration reference](https://kiro.dev/docs/custom-agents/configuration-reference/) for how a custom agent limits tools, and the [CLI docs](https://kiro.dev/docs/cli/) for trusting tools. Sketch one custom agent per level on paper before writing any configuration.
:::

::: track-hooks-mcp
Review the [MCP governance](https://kiro.dev/docs/enterprise/governance/mcp/) page. Decide which MCP servers would be allowed at each level, and note that a gateway-style layer lives outside your editor.
:::

State plainly in your notes which of your controls are deterministic (settings, hooks, tests, CI) and which are only guidance for the model (steering text). The post's Level 2 requires deterministic enforcement.

## Task 3: Spec a small agent registry

Write a spec for a registry of the agents and tools in your team. Start from the metadata fields the post lists and trim them to what you need, for example: identifier, name, description, version, business owner, IT owner, status (plan, active, deprecated), autonomy level, data classification, whether personal data is processed, and whether a human must approve irreversible actions.

Requirements to include:

- Registration rejects an agent whose declared autonomy level exceeds what its permissions allow.
- Registration flags a likely duplicate of an existing entry.
- Status changes are logged for audit.
- Only the owners can change an entry.

::: track-specs
Write at least one correctness property, such as "no active agent has an autonomy level higher than its permissions allow." See [correctness](https://kiro.dev/docs/specs/correctness/).
:::

## Task 4: Walk through a scenario

Pick an agent that would open pull requests for dependency updates. Decide its starting level, the evidence that would justify a higher level, and the event that would drop it back to a lower level. Write the outcome as an entry in your registry spec.

### Checkpoint

- [ ] My steering file defines the three levels and an evidence rule for moving up
- [ ] I mapped each level to Kiro controls and marked missing ones as "not found"
- [ ] I separated deterministic controls from guidance
- [ ] My registry spec has an autonomy-versus-permissions rule and a duplicate check
- [ ] I wrote a scenario with a starting level, a promotion rule, and a demotion rule

## Clean up

- Keep or delete `.kiro/steering/autonomy-levels.md` and the registry spec, depending on whether they belong to a real project.
- If you created custom agents or MCP configuration to test, remove them.

## Troubleshooting

- **The agent ignores the autonomy file:** steering is guidance. Move critical limits into settings, hooks, or CI checks.
- **You cannot find a setting that matches a level:** record it as a gap. Do not rely on settings you cannot find in the docs.
- **The levels feel too coarse:** assign them per step, as the post does, instead of per agent.
- **The registry grows too large:** start with the required fields only and add the rest when a real check needs them.

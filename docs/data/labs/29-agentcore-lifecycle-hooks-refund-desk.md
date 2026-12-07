# Deterministic guardrails: AgentCore lifecycle hooks and Kiro hooks

Compare two kinds of hook, build a refund-approval policy as plain tested code, and protect that policy file from unreviewed edits in Kiro.

**Prerequisites:** lab 05, lab 12, lab 24.

**Source:** [Amazon Bedrock AgentCore harness adds Strands harness defaults, built-in tools, and lifecycle hooks](https://aws.amazon.com/blogs/machine-learning/amazon-bedrock-agentcore-harness-adds-strands-harness-defaults-built-in-tools-and-lifecycle-hooks/) (AWS Machine Learning Blog). Sample code: [awslabs/agentcore-samples](https://github.com/awslabs/agentcore-samples), folder [01-features/01-harness/02-use-cases/05-refund-desk-hooks](https://github.com/awslabs/agentcore-samples/tree/main/01-features/01-harness/02-use-cases/05-refund-desk-hooks).

**Source and license:** the sample repository is licensed Apache-2.0. This lab is an independent adaptation with original exercises. It does not copy the post or the sample code.

Reference: [Kiro hooks](https://kiro.dev/docs/hooks/), [Kiro hook types](https://kiro.dev/docs/hooks/types/), [Kiro steering](https://kiro.dev/docs/steering/), [AgentCore developer guide](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/).

> **Cost warning:** Tasks 1 to 4 run locally and cost nothing. Deploying the sample creates AWS resources (a harness, Lambda functions, and optionally SNS and EventBridge) and invokes a model, which costs money. Deployment is optional. If you do it, follow the sample's README exactly and delete everything afterward.

## Two kinds of hook

The post describes AgentCore harness lifecycle hooks: your own deterministic code that runs at defined points in the agent loop. It lists four events: `before_invocation`, `before_tool_call`, `after_tool_call`, and `after_invocation`. A Lambda hook can allow or deny. SNS and EventBridge hooks only notify. If a Lambda hook fails or times out, a configured failure mode decides the outcome, and the post says the default is deny. Check the [AgentCore developer guide](https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/) for the current details.

Kiro agent hooks (labs 05 and 12) are different. They run in your development environment when editor or agent events happen, to automate or guard your own workflow.

## Task 1: Compare them

Fill in a table in your notes:

| Question | AgentCore lifecycle hook | Kiro agent hook |
| --- | --- | --- |
| What does it protect? | | |
| Where does it run? | | |
| Can it block an action? | | |
| What happens if it fails? | | |
| Who is the user it protects against? | | |

Use the [Kiro hook types](https://kiro.dev/docs/hooks/types/) page for the Kiro column. Only write down what the docs state.

## Task 2: Spec a refund policy

Create a spec for "Refund approval policy" with testable rules. Example rules to adapt:

- Refunds up to a limit you choose are approved automatically.
- Refunds above the limit are denied with a reason that is shown to the customer as an escalation.
- A missing or malformed amount is denied.
- Every decision is logged with the order, amount, and reason.

Decide what happens when the checker itself fails. Should it fail closed (deny) or fail open (allow)? Write down why. For money, fail closed is the safer default.

## Task 3: Implement deterministic checks

Ask Kiro to implement the policy as a small, pure function with no network calls, plus unit tests for the limit boundary, bad input, and the failure mode. Keep it independent of any agent framework so you can test it locally and call it from a Lambda later.

::: track-specs
Trace each test to a numbered requirement from Task 2. Add a task in `tasks.md` for "wire into hook" that stays unchecked until you decide to deploy.
:::

::: track-cli
Run the tests headless and read-only apart from the test run, as in lab 14, and confirm the suite fails if you change the limit.
:::

When ready, read the sample's own policy code and compare. Note one check it has that yours lacks, and one that yours has that it lacks.

## Task 4: Protect the policy file in Kiro

An agent that can edit the policy can change the limit. Add two controls:

::: track-hooks-mcp
Create a Kiro hook that fires when files in your policy folder are about to change or have changed, and asks for a review or runs the policy tests. Pick the event from the [hook types](https://kiro.dev/docs/hooks/types/) page.
:::

::: track-ide
Open the hooks panel and create a hook scoped to your policy file that runs the tests whenever it is saved.
:::

Also add a steering rule: "Never change approval limits or failure modes without an explicit instruction in the current request. Always run the policy tests after any edit to the policy." See [Steering](https://kiro.dev/docs/steering/).

A steering rule is guidance for the model, while a hook or a test is deterministic. Note in your design which part relies on which.

## Task 5 (optional): Run the Refund Desk sample

Clone the sample repository and follow the README in the refund-desk-hooks folder. The post says it contains a guided tour of all four lifecycle events and the Lambda, SNS, and EventBridge targets. Do not paste AWS credentials into any chat.

### Checkpoint

- [ ] I compared AgentCore lifecycle hooks with Kiro agent hooks
- [ ] My refund policy spec states a fail-closed or fail-open decision and why
- [ ] The policy is a pure function with passing boundary tests
- [ ] A Kiro hook or test guards the policy file and a steering rule covers limit changes
- [ ] I know which of my controls are deterministic and which are guidance

## Clean up

- If you deployed the sample, delete the harness, Lambda functions, topics, event buses, and the IAM role the sample created, following its README.
- Delete the scratch clone of the sample repository.
- Remove or keep the policy folder as you prefer, but disable any hook that you no longer need.

## Troubleshooting

- **Kiro hook never fires:** check the event type, the file pattern, and that the hook is enabled.
- **Tests pass but the limit was changed:** add a test that pins the limit value, so a change shows up as a failing test.
- **Sample deploy fails:** the README is the source of truth for versions and permissions. Check your Region and credentials first.
- **Denied tool calls confuse the agent:** make the denial reason clear and actionable, since the agent can use it to explain an escalation.

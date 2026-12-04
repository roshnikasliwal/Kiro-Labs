# Team and org rollout

Plan how a team or company adopts Kiro in phases, from a pilot to shared tooling and training.

**Prerequisites:** labs 01, 03, and 04. Lab 08 helps for the shared tooling task.

Reference: [Enterprise onboarding quickstart](https://kiro.dev/docs/enterprise/getting-started/), [Enterprise concepts](https://kiro.dev/docs/enterprise/concepts/), [Powers](https://kiro.dev/docs/powers/), [Custom agents](https://kiro.dev/docs/cli/custom-agents/).

## Task 1: Run a pilot

Start small so you learn before you scale.

1. Pick one or two teams and one or two real projects.
2. Write down the goal and how you will know it worked. Lab 20 covers metrics.
3. Set a fixed pilot length, for example four to six weeks.
4. Choose a few champions who will help others.

::: track-specs
Write a one-page pilot plan with the scope, the teams, the success measures, and the end date.
:::

## Task 2: Set up identity and subscriptions

An administrator onboards users through the AWS console. The enterprise docs describe these steps:

1. Create or sign in to an AWS account.
2. Connect AWS IAM Identity Center or an external identity provider such as Okta or Microsoft Entra ID.
3. Create a Kiro profile in the Kiro console. New profiles use credit pooling, where seats feed one shared pool of credits.
4. Share download instructions so users can sign in with their identity provider credentials.

See the [onboarding quickstart](https://kiro.dev/docs/enterprise/getting-started/) and [concepts](https://kiro.dev/docs/enterprise/concepts/) for details. Billing, regions, and subscription options change over time, so confirm them in the docs before you plan budgets.

::: track-ide
Sign in to Kiro IDE with the identity provider your administrator set up, and confirm you can start a chat.
:::

::: track-cli
Install kiro-cli and sign in with the same identity. Confirm it works with a simple chat.
:::

## Task 3: Build a templates repository

Give new projects a good start with a template repository that already contains:

- `.kiro/steering/` with your org standards
- A `.kiro/specs/` example that shows the expected spec quality
- A PR template and `CODEOWNERS` (see lab 16)
- A short `README` that explains how to use Kiro in this repo

::: track-specs
Create the template repository and generate a new repo from it. Check that Kiro loads the steering in the new repo.
:::

## Task 4: Share tools and agents

Decide how teams share reusable extensions.

- Powers bundle tools with built-in knowledge. Keep shared ones in a repository teams can install from.
- Custom agents are JSON files. Keep approved agents in the templates repository so every project starts with the same set.
- MCP servers: see lab 18 for how an administrator can restrict which servers are allowed.

::: track-hooks-mcp
List the MCP servers your pilot team needs. For each one, record who owns it, what data it can reach, and where its configuration is stored.
:::

## Task 5: Train and support

- Run a hands-on session using labs 00 to 03 and 09 of this site.
- Hold regular office hours led by champions.
- Keep a shared page of prompts, specs, and steering that worked well.
- Collect feedback at the end of the pilot and decide what to change before widening.

### Checkpoint

- [ ] I wrote a pilot plan with scope, champions, and an end date
- [ ] I know the admin steps to onboard users with an identity provider
- [ ] I created or outlined a templates repository
- [ ] I have a plan for sharing powers, agents, and MCP servers, and for training

## Clean up

Delete any practice repositories you created for this lab.

## Troubleshooting

- If a user cannot sign in, check with your administrator that the user or group is added to the Kiro profile. See the [enterprise docs](https://kiro.dev/docs/enterprise/getting-started/).
- If teams drift from the standards, move the standards into the template and shared steering instead of relying on documents.
- Do not roll out to everyone at once. Widen the group after the pilot review.

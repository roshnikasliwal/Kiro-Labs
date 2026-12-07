# Monitor Kiro usage with a spec-first analytics dashboard

Plan a usage-analytics dashboard for Kiro and AWS Quick, study an AWS sample read-only, and decide who may see the data before you build anything.

**Prerequisites:** lab 03, lab 20.

**Source:** [Monitor AWS Quick and Kiro usage and adoption across your organization](https://aws.amazon.com/blogs/machine-learning/monitor-aws-quick-and-kiro-usage-and-adoption-across-your-organization/) (AWS Machine Learning Blog). Sample code: [aws-samples/sample-amazon-quick-suite-knowledge-hub](https://github.com/aws-samples/sample-amazon-quick-suite-knowledge-hub), folder [infrastructure/quick-usage-analytics](https://github.com/aws-samples/sample-amazon-quick-suite-knowledge-hub/tree/main/infrastructure/quick-usage-analytics).

**Source and license:** the sample repository is licensed MIT-0. This lab is an independent adaptation with original exercises. It does not copy the post or the sample code.

Reference: [Kiro enterprise monitoring](https://kiro.dev/docs/enterprise/monitor-and-track/), [Kiro usage dashboard](https://kiro.dev/docs/enterprise/monitor-and-track/dashboard/), [Feature specs](https://kiro.dev/docs/specs/feature-specs/), [Kiro MCP docs](https://kiro.dev/docs/mcp/).

> **Cost warning:** The sample in the post creates AWS resources (S3, CloudWatch Logs deliveries, Glue, Athena, Quick SPICE datasets) and needs an AWS Quick subscription. This lab does not require you to run it. Tasks 1 to 3 are local and read-only. If you choose to deploy, follow the repository README, review pricing first, and use the post's destroy steps afterward.

## What the post covers

The post describes a setup script that delivers Quick usage logs (chat activity, agent hours, feedback, index usage) to an S3 bucket you own, then builds datasets and an optional starter dashboard. Two more scripts add Kiro usage reports and organizational attributes such as department and cost center. The post also warns that the logs identify people and that IAM access and Quick sharing are separate controls.

## Task 1: Write the spec before the dashboard

Create a spec for "Adoption dashboard for AI coding tools" without looking at the sample first.

::: track-specs
In requirements, use EARS-style statements. For example: "When a leader opens the dashboard, the system shall show distinct active users per month." Include requirements for the metric definitions (what counts as an active user, a message, an agent hour) and for who may view individual-level data.
:::

::: track-ide
Open a new spec from the Kiro panel, choose requirements first, and describe the dashboard in one paragraph. Edit the generated requirements until every metric has a definition and a reporting period.
:::

::: track-cli
Start a chat with `kiro-cli chat` and ask it to draft `requirements.md` for the dashboard in a `specs/usage-dashboard/` folder. Read and edit the file by hand.
:::

::: track-hooks-mcp
List which data sources you would need to join (usage logs, Kiro reports, identity data). For each, note whether an MCP server or an export file would be the way in.
:::

## Task 2: Review the sample's infrastructure, read-only

Clone the sample repository into a scratch folder, outside your project, and open `infrastructure/quick-usage-analytics`. Do not run any script.

Ask Kiro read-only questions such as:

- Which AWS services does the setup create, and which resources are deleted by the destroy option?
- Which IAM permissions does the setup role need? Are any broader than the task requires?
- What data fields identify a person?
- Where are confirmation prompts used before destructive or exposing steps?

::: track-cli
For a read-only session, use `kiro-cli chat` and allow only file reading. See the [CLI docs](https://kiro.dev/docs/cli/) for how tool trust works in your version.
:::

Compare the answers with the actual files. Mark anything Kiro asserted that you could not find.

## Task 3: Design access control for usage data

Usage data about people is sensitive. In your design document, answer:

1. Who may see individual-level rows, and who only sees aggregates?
2. Who can read the underlying S3 bucket, separately from the dashboard?
3. How long are the logs kept, and who approves deletion?
4. How will you reconcile a dashboard number with a raw query, so leaders can trust it?

Add a steering rule to your project, for example: "Never put real user identifiers, emails, or usage exports in specs, prompts, or commits. Use synthetic sample rows." See [Steering](https://kiro.dev/docs/steering/).

## Task 4: Define adoption questions

Write five questions the dashboard must answer, for example "How many distinct users used the tools last month?" For each, name the data source, the metric definition, and a check that proves the number is right. Compare with the [Kiro usage dashboard docs](https://kiro.dev/docs/enterprise/monitor-and-track/dashboard/) to see what Kiro already reports natively, and decide what your own dashboard adds.

### Checkpoint

- [ ] I wrote a spec with metric definitions and a reporting period
- [ ] I reviewed the sample's infrastructure without running it
- [ ] I recorded at least one Kiro claim that I checked against the files
- [ ] My design says who can see individual-level usage data
- [ ] I listed five adoption questions with a data source and a check for each

## Clean up

- Delete the scratch clone of the sample repository.
- If you deployed anything, run the destroy steps from the post and the README in the right order (add-on scripts first, then the base setup), then confirm the S3 bucket and Quick datasets are gone.
- Remove any exported usage data from your machine.

## Troubleshooting

- **Kiro cannot find the infrastructure folder:** check that you opened the cloned repository and that the folder name matches `infrastructure/quick-usage-analytics`.
- **Your numbers disagree with the dashboard:** check the reporting period, the time zone, and whether you counted distinct users or rows.
- **Metrics have no data:** logging starts only after setup, and datasets refresh on a schedule. Wait, then refresh.
- **A script asks for a confirmation phrase:** read the prompt carefully. These phrases guard destructive or exposing steps.

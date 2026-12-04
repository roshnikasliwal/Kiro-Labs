# Measuring adoption and ROI

Choose measures, take a baseline, read the usage data Kiro provides, and improve steering based on what you learn.

**Prerequisites:** labs 03 and 17.

Reference: [Monitor and track](https://kiro.dev/docs/enterprise/monitor-and-track/), [Usage dashboard](https://kiro.dev/docs/enterprise/monitor-and-track/dashboard/), [Steering](https://kiro.dev/docs/steering/).

## Task 1: Pick a small set of measures

Use a few measures from two groups. Kiro does not provide the outcome measures, so take them from your own tools.

| Group | Examples | Source |
| --- | --- | --- |
| Adoption | Active users, credits consumed | Kiro dashboard |
| Spec practice | Share of feature PRs with a spec, criteria with tests | Your repositories (lab 19) |
| Delivery | Cycle time from first commit to merge, review rework rounds | Git host |
| Quality | Defects found after release, reopened tickets | Issue tracker |

::: track-specs
Choose at most six measures. For each, write the definition, the data source, and the owner.
:::

## Task 2: Take a baseline

Measure before you roll out, and use the same team and the same period length afterward. Compare a pilot team with similar work from before the pilot, or with a team that has not started yet. State the limits of the comparison, such as team size and type of work.

## Task 3: Read the usage dashboard

The [dashboard docs](https://kiro.dev/docs/enterprise/monitor-and-track/dashboard/) say it is available to Kiro admins and shows, for example:

- Subscriptions per tier, active and pending
- Active users daily, weekly, and monthly, split by IDE and CLI
- Credits consumed over time, split by tier and by IDE or CLI

You can filter by date range. The page also describes how to turn the dashboard off if you have privacy concerns. Per-user activity reports and prompt logs are described on the [monitor and track page](https://kiro.dev/docs/enterprise/monitor-and-track/). Check with your privacy and legal teams before using per-user data to evaluate people.

::: track-ide
If you are an administrator, open the Kiro console, choose Dashboard, and note the active users and credits for the last month. If you are not, ask an administrator for a screenshot.
:::

## Task 4: Hold retrospectives

Meet at regular intervals, for example every two weeks during the pilot.

- What did Kiro get wrong repeatedly? Add or fix a steering rule.
- Which specs needed rework in review? Improve the review checklist from lab 16.
- Which tasks went well? Share the prompt and the spec as an example.

::: track-specs
Pick one repeated problem from your own work. Write a steering rule for it, apply it for a week, and see if the problem repeats.
:::

## Task 5: Report results

Write a short report for sponsors.

1. State the goal and the baseline.
2. Show the measures for the pilot period.
3. Say what you do not know, such as effects that other changes could explain.
4. Recommend the next step: widen, adjust, or stop.

### Checkpoint

- [ ] I chose six or fewer measures with definitions and owners
- [ ] I recorded a baseline for each measure
- [ ] I know which usage data the Kiro dashboard provides and which I must collect myself
- [ ] I ran a retrospective and changed at least one steering rule or checklist item
- [ ] I drafted a results report that states its limits

## Clean up

Delete any practice spreadsheets or dashboards that contain sample data, and remove practice steering rules you will not keep.

## Troubleshooting

- If the dashboard page is missing, check the admin permissions and that the dashboard setting is on. The [dashboard docs](https://kiro.dev/docs/enterprise/monitor-and-track/dashboard/) list what is needed.
- If numbers look better but quality drops, check rework and defect rates before reporting success.
- If teams distrust the measures, share the definitions and avoid ranking individuals.

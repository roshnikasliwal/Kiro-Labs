# Advanced specs

Go beyond the basic requirements, design, tasks flow. You will pick the right workflow, tighten requirements before design, add property-based tests, and let independent tasks run in parallel.

**Prerequisites:** lab 03 and a project with some existing code.

Reference: [Specs](https://kiro.dev/docs/specs/), [Feature specs](https://kiro.dev/docs/specs/feature-specs/), [Correctness](https://kiro.dev/docs/specs/correctness/).

## Task 1: Choose the right workflow

Kiro offers Requirements-First (behavior first, then design), Design-First (architecture or pseudocode first, then requirements), Quick Spec (all three files without approval gates), and Bugfix specs (`bugfix.md`, `design.md`, `tasks.md`).

Use Design-First when you have strict non-functional needs such as latency or compliance. Use Quick Spec for small, well-understood work. Use a Bugfix spec for defects.

::: track-ide
Click **+** under Specs, then choose **Feature** or **Bug**. For a feature, pick **Requirements-First** or **Design-First**. You can set a default workflow in settings to skip the question.
:::

::: track-cli
Spec mode is available in Kiro CLI V3. Check the [CLI docs](https://kiro.dev/docs/cli/) for how to start a spec session in your version.
:::

::: track-specs
Pick a small feature in your project and write one sentence on why you chose its workflow. Keep it in your notes for the checkpoint.
:::

## Task 2: Tighten requirements before design

Requirements use EARS notation, for example `WHEN a user submits invalid data THE SYSTEM SHALL show errors next to the fields`. Each line should be testable.

::: track-ide
After requirements are generated, choose **Analyze Requirements** from the chat options or the **Continue** dropdown. Kiro looks for inconsistencies, ambiguities, conflicting constraints, and gaps. Resolve each finding, then continue to design.

On any document, use the floating **Review** button to open Markdown Review, comment on exact passages, and send all comments to Kiro at once.
:::

::: track-specs
Open `requirements.md` and check that every requirement has a trigger and a measurable outcome. Replace vague words such as "fast" with a number.
:::

## Task 3: Add property-based tests

A property is a rule that must hold for any valid input. Kiro derives properties from your EARS requirements and can generate many random inputs to look for counter-examples. Property-based testing is available in the IDE. It is evidence of correctness, not a proof, and a weak property can pass while behavior is still wrong.

::: track-ide
In the design phase, review the properties Kiro lists. Hover a property to see the requirement and task it links to. Property tests are optional by default. Run one, and if it fails, ask Kiro whether to fix the implementation, the test, or the requirement.
:::

::: track-specs
For one requirement, write the property in your own words: "For any X where Y holds, Z is true." If you cannot, the requirement is probably too vague.
:::

## Task 4: Run tasks in parallel and iterate

When you run all tasks, Kiro builds a dependency graph from `tasks.md` and runs independent tasks concurrently in waves. Tasks in a wave run together, and waves run in order.

::: track-ide
Run all tasks on a spec and watch the status updates. If requirements change mid-way, edit `requirements.md`, then ask Kiro to update the design and tasks instead of starting a new spec.
:::

::: track-hooks-mcp
Hooks can attach to spec tasks with the Pre Task Execution and Post Task Execution triggers. See lab 12 for a test-after-task hook.
:::

### Checkpoint

- [ ] I chose a spec workflow on purpose and can say why
- [ ] I resolved at least one finding from Analyze Requirements or a manual review
- [ ] I wrote or reviewed one property for a requirement
- [ ] I ran a task list and saw which tasks could run in parallel

## Clean up

Delete the practice spec folder under `.kiro/specs/` if you do not want to keep it.

## Troubleshooting

- If Analyze Requirements or property testing is missing, check your version. Property-based testing is IDE only.
- If tasks run in the wrong order, add the dependency explicitly in the task description and regenerate the task list.
- If a property test always passes, the property may be too weak. Tighten the rule.

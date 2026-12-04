# SDD governance at scale

Keep specs and steering consistent across many repositories and teams: who owns them, how they get reviewed, and how changes reach every repo.

**Prerequisites:** labs 03 and 04. Labs 10 and 11 help but are not required.

Reference: [Specs](https://kiro.dev/docs/specs/), [Steering](https://kiro.dev/docs/steering/).

Kiro stores specs in `.kiro/specs/` and steering in `.kiro/steering/`, so both are ordinary files in your repository. That means your existing code review, branch protection, and ownership tools can govern them. The kiro.dev docs do not describe an enterprise-specific spec governance feature, so this lab uses standard Git practices around those files.

## Task 1: Assign ownership

Decide who owns each kind of file, and write it down.

| File | Suggested owner | Review bar |
| --- | --- | --- |
| `.kiro/specs/<feature>/` | The team delivering the feature | Normal PR review |
| `.kiro/steering/` in a repo | The repo's maintainers | Maintainer approval |
| Org-wide steering | A platform or architecture group | Group approval |

::: track-ide
Open the Specs panel and list the specs in a repository you own. Note which ones are finished and which are still drafts.
:::

::: track-specs
Add a `CODEOWNERS` entry so changes to Kiro configuration need the right reviewers. Adjust the paths and team names:

```text
/.kiro/steering/  @your-org/platform-team
/.kiro/specs/     @your-org/feature-leads
```
:::

## Task 2: Review specs in pull requests

Review the spec before the code. A reviewer should be able to read `requirements.md`, `design.md`, and `tasks.md` and approve the intent first.

Write a short review checklist for your org. For example:

- Each requirement has acceptance criteria that can be tested.
- The design names the components and data it touches.
- Tasks are small enough to review one at a time.
- Nothing in the spec conflicts with steering.

::: track-cli
Start a spec from the terminal and commit the generated files on a branch. Open the PR so reviewers see the spec files as a separate commit from the code.
:::

## Task 3: Understand the steering hierarchy

Steering comes from several places. Know which one wins before you distribute anything.

- Global steering in `~/.kiro/steering/` applies to all workspaces.
- Workspace steering in `.kiro/steering/` applies to one project. If it conflicts with global steering, workspace steering wins.
- `AGENTS.md` is supported at the workspace root, in subdirectories, and in `~/.kiro/steering/`. It has no inclusion modes and is always included.

Put org-wide rules in global steering and project-specific rules in workspace steering. Keep each rule in one place.

::: track-specs
Create a table for your org that lists each rule and the one level where it lives. Remove any rule that appears at two levels.
:::

## Task 4: Distribute shared steering

The steering docs describe distributing global steering files from a central repository, or with MDM or Group Policy, into `~/.kiro/steering/`. Pick one approach for your org.

1. Create a central repository, for example `org-kiro-steering`, that holds the shared steering files.
2. Decide how files reach developer machines: a sync script, MDM, or Group Policy.
3. Document the install step in your onboarding guide.

::: track-cli
Custom agents do not load steering automatically. If your org uses shared custom agents, add the steering files to each agent's `resources` list.
:::

## Task 5: Control change

Treat shared steering like a shared library.

- Use pull requests and required reviewers on the central repository.
- Tag releases and keep a short changelog of rule changes.
- Announce breaking changes before they reach developer machines.
- Keep a way to roll back to the previous tag.

### Checkpoint

- [ ] I wrote down who owns specs, repo steering, and org-wide steering
- [ ] I have a PR review checklist for specs
- [ ] I can explain the order of global steering, workspace steering, and AGENTS.md
- [ ] I chose a distribution method for shared steering and a change process for it

## Clean up

Remove any practice `CODEOWNERS` lines and sample steering files you do not intend to keep.

## Troubleshooting

- If steering seems ignored, check that the file is in the right folder and that its front matter is valid. See lab 11.
- If two levels give conflicting advice, remove the rule from one level instead of adding more words.
- Do not put secrets in steering or specs. Both are committed to the repository.

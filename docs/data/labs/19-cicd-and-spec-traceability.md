# CI/CD and spec traceability

Link specs to pull requests and tests, and add checks that keep that link in place.

**Prerequisites:** labs 03, 05, and 09. Lab 14 helps for the CLI task.

Reference: [Specs](https://kiro.dev/docs/specs/), [Headless mode](https://kiro.dev/docs/cli/headless/), [Hooks](https://kiro.dev/docs/hooks/).

## Task 1: Link each PR to a spec

Make the connection visible so a reviewer can follow it.

- Name spec folders after the work item, for example `.kiro/specs/PROJ-123-export-report/`.
- Add a PR template that asks for the spec path and the requirement numbers that the PR covers.

```markdown
## Spec
Path: .kiro/specs/<name>/
Requirements covered: R1, R2

## Tests
List the tests that check each acceptance criterion.
```

::: track-specs
Add the template to `.github/pull_request_template.md` in a practice repository.
:::

## Task 2: Turn acceptance criteria into tests

Each acceptance criterion in `requirements.md` should map to at least one test.

1. Number the requirements and criteria.
2. Put the number in the test name or a comment, for example `R2.1`.
3. Ask Kiro to list any criteria with no matching test.

::: track-ide
Open a finished spec and ask: "List each acceptance criterion in requirements.md and the test that covers it. Show the ones with no test."
:::

## Task 3: Check for a spec in CI

Add a simple check that fails when a feature PR has no spec change. A shell script run by your CI system is enough, and it needs no Kiro tooling.

```bash
# Fail when a PR changes source files but no spec files.
base="${BASE_REF:-origin/main}"
changed=$(git diff --name-only "$base"...HEAD)
if echo "$changed" | grep -q '^src/' && ! echo "$changed" | grep -q '^\.kiro/specs/'; then
  echo "Source changed without a spec update" >&2
  exit 1
fi
```

Allow an escape hatch, such as a PR label, for small fixes and chores.

## Task 4: Run Kiro in CI

The [headless docs](https://kiro.dev/docs/cli/headless/) describe running kiro-cli without a terminal for jobs such as code review or test generation. Key points from that page:

- Use `kiro-cli chat --no-interactive` with a prompt.
- Authenticate with an API key stored as a CI secret in `KIRO_API_KEY`. Never commit it. An administrator must allow API key generation first.
- Name the harness with `--v3` or `--v2` in every command.
- Trust only the tools the job needs with `--trust-tools`.

::: track-cli
Read the example workflow in the headless docs, then write your own job that asks Kiro to compare a PR against its spec and report gaps. Run it first on a practice repository, with read-only tools such as `read_file` and `grep_search`.
:::

Treat the output as advice for the reviewer, not as an approval.

## Task 5: Hooks for local checks

Hooks can run checks before work reaches CI. Pick a few that fit your team, such as a reminder to update the spec's `tasks.md` or to run tests after code changes. See lab 05 and lab 12.

::: track-hooks-mcp
Create a hook that runs your test command after source files change, then confirm it triggers.
:::

### Checkpoint

- [ ] My PR template asks for the spec path and requirement numbers
- [ ] I can map each acceptance criterion in one spec to a test
- [ ] I have a CI check for PRs that change source without a spec
- [ ] I know how to run kiro-cli headless with an API key and limited tool trust
- [ ] I set up at least one local hook that checks work early

## Clean up

Remove practice PR templates, CI jobs, and hooks. Revoke any API key you created for practice.

## Troubleshooting

- If a headless run is denied a tool call, add the specific tool ID to `--trust-tools`. Prefer that to `--trust-all-tools`.
- If the CI job cannot authenticate, check that `KIRO_API_KEY` is set as a secret and that your administrator enabled API key generation. See [API keys](https://kiro.dev/docs/enterprise/governance/api-keys/).
- If the spec check blocks too many PRs, narrow the source paths or add a label bypass.

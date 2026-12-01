# Steering files

Steering files give Kiro lasting knowledge about your project: stack, conventions, and rules. They are markdown files in `.kiro/steering/`.

**Prerequisites:** lab 01.

## Task 1: Create a steering file

::: track-ide
In the Kiro panel, open **Steering** and use the generate option to create the foundation files (product, tech, structure) for your workspace. You can also create files by hand.
:::

::: track-cli
Create the file by hand in your project:

```bash
mkdir -p .kiro/steering
```
:::

::: track-specs
Create `.kiro/steering/conventions.md`:

```markdown
# Conventions

- Use TypeScript strict mode.
- Name test files `*.test.ts` next to the source file.
- Never commit secrets; read them from environment variables.
```
:::

## Task 2: Prove it is used

Ask Kiro: "Add a function that reads an API key and a test for it." Check that the answer follows your conventions.

## Task 3: Scope a file

Steering files can be included always, only for matching files, or only when you reference them. Add front matter to scope a file to matching paths:

```markdown
---
inclusion: fileMatch
fileMatchPattern: "**/*.test.ts"
---
Use table-driven tests.
```

::: track-hooks-mcp
Steering can tell Kiro which MCP tools to prefer. Add a line such as "Use the docs MCP server for API questions" once you finish lab 06.
:::

### Checkpoint

- [ ] `.kiro/steering/` contains at least one markdown file
- [ ] Kiro's output followed a rule from that file
- [ ] I scoped one file with `inclusion` front matter

## Clean up

Remove files you created with `rm .kiro/steering/conventions.md`.

## Troubleshooting

- If a rule is ignored, make it short and specific, and check the file is saved in `.kiro/steering/`.
- If a scoped file never applies, check the glob in `fileMatchPattern`.

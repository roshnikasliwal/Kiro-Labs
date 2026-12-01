# First chat and vibe session

Use Kiro in conversation to build a small thing, and learn how to give context.

**Prerequisites:** lab 01.

## Task 1: Create a scratch project

```bash
mkdir kiro-scratch && cd kiro-scratch
git init
```

::: track-ide
Open the `kiro-scratch` folder in Kiro (File > Open Folder).
:::

::: track-cli
Start the CLI in the folder with `kiro-cli`.
:::

## Task 2: Ask for a small app

Send this prompt:

```text
Create a single-file HTML page with a button that shows a random joke from a hard-coded list. Keep it under 60 lines.
```

Review the change Kiro proposes before you accept it, then open the file in a browser.

## Task 3: Add context and iterate

::: track-ide
Type `#` in chat to attach a file or folder as context, then ask: "Add a second button that copies the joke to the clipboard."
:::

::: track-cli
Mention the file path in your prompt, then ask: "Add a second button that copies the joke to the clipboard." Approve the tool calls Kiro asks to run.
:::

::: track-specs
Vibe chat is best for small, exploratory changes. For larger features, lab 03 shows the spec workflow.
:::

::: track-hooks-mcp
Notice which actions Kiro asks permission for. Lab 05 and 06 show how hooks and MCP add to those actions.
:::

### Checkpoint

- [ ] The page opens and shows a joke
- [ ] The copy button works after my follow-up request
- [ ] I reviewed Kiro's changes before accepting them

## Clean up

```bash
cd .. && rm -rf kiro-scratch
```

## Troubleshooting

- If Kiro edits the wrong file, attach the exact file as context and repeat the request.
- If the result is far off, restate the goal in one sentence and list constraints as bullets.

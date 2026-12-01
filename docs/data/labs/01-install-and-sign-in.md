# Install Kiro and sign in

Install Kiro and authenticate so you can chat with the agent. This is the 5 minute start.

**Prerequisites:** a computer running macOS, Linux, or Windows, and an account you can sign in with.

## Task 1: Install

::: track-ide
Download the installer for your OS from [kiro.dev](https://kiro.dev/downloads/), run it, and launch Kiro. Choose a sign-in method when prompted and complete the browser login.
:::

::: track-cli
Install the CLI on macOS or Linux, then confirm it runs. See the [CLI install docs](https://kiro.dev/docs/getting-started/installation/) for Windows and other options.

```bash
curl -fsSL https://cli.kiro.dev/install | bash
kiro-cli --version
```

Then start it in a project folder and sign in when prompted:

```bash
cd my-project
kiro-cli
```
:::

::: track-specs
Specs and steering need no extra install. Complete the IDE or CLI install first, then continue.
:::

::: track-hooks-mcp
Hooks and MCP need no extra install. Complete the IDE or CLI install first. MCP servers that run through `npx` or `uvx` need Node.js or `uv` on your machine.
:::

## Task 2: Say hello

Open a project folder and send this message:

```text
Give me a two sentence summary of this project.
```

### Checkpoint

- [ ] Kiro is installed and I am signed in
- [ ] Kiro answered a question about my project

## Clean up

Nothing to clean up. To sign out, use the account menu in the IDE or the sign-out command in the CLI.

## Troubleshooting

- If the login page does not open, copy the URL from the app into your browser.
- If `kiro-cli` is not found, restart your terminal so your PATH refreshes.
- Behind a proxy, check your network settings against the install docs.

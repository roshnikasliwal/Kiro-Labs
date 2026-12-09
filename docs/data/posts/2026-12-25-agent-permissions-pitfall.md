# Agent permissions: pitfall

A common mistake: broad shell access lets a mistaken command run against real data.

The fix is simple. Grant read access first and add write access only when a task needs it. Restrict shell commands to an explicit allow list.

Context: Permissions decide what an agent can read, write, and run.

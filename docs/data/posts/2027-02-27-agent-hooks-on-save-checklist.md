# Agent hooks on save: checklist

Use this before you move on.

- [ ] Start with one hook that runs a check on files you save.
- [ ] Write the hook prompt as a clear instruction with a clear success condition.
- [ ] Watch for this: a hook that fires on every file change can be noisy and slow.

Background: A hook runs an agent action when an event fires, such as saving a file.

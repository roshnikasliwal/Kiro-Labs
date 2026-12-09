# Scoped steering files: pitfall

A common mistake: always-on rules for niche areas waste context on unrelated work.

The fix is simple. Use file matching for rules that only apply to tests or infrastructure code. Keep always-on steering short and move detail into scoped files.

Context: Steering can apply always, only for matching files, or only when you reference it manually.

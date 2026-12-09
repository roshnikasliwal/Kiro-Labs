# Monorepo workflows: pitfall

A common mistake: unscoped requests in a monorepo wander across unrelated packages.

The fix is simple. Open the package you are working on, or reference its folder explicitly. Put shared rules in root steering and package rules in scoped files.

Context: Large repositories need clear boundaries for what Kiro should look at.

# Monorepo workflows: checklist

Use this before you move on.

- [ ] Open the package you are working on, or reference its folder explicitly.
- [ ] Put shared rules in root steering and package rules in scoped files.
- [ ] Watch for this: unscoped requests in a monorepo wander across unrelated packages.

Background: Large repositories need clear boundaries for what Kiro should look at.

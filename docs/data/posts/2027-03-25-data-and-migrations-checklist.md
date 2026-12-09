# Data and migrations: checklist

Use this before you move on.

- [ ] Ask Kiro for a migration and a rollback together.
- [ ] Run migrations on a copy of the data first.
- [ ] Watch for this: a migration that works on empty tables may fail on real rows.

Background: Database changes are hard to undo, so slow down.

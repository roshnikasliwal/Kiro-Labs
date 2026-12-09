# Data and migrations: pitfall

A common mistake: a migration that works on empty tables may fail on real rows.

The fix is simple. Ask Kiro for a migration and a rollback together. Run migrations on a copy of the data first.

Context: Database changes are hard to undo, so slow down.

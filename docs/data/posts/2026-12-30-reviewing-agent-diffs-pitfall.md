# Reviewing agent diffs: pitfall

A common mistake: accepting a large diff unread moves risk to production.

The fix is simple. Read every changed file, including tests and config. Run the tests yourself before accepting.

Context: Agent output is a proposal, and the diff is where you decide.

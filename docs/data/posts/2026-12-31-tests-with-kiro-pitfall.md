# Tests with Kiro: pitfall

A common mistake: tests generated to match current behavior lock in bugs.

The fix is simple. Ask for tests that cover edge cases and error paths. Break the code on purpose to confirm a test fails.

Context: Kiro can write tests, but tests are only useful if they can fail.

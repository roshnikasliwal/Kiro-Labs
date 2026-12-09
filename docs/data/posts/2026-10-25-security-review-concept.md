# Security review: concept

Treat Kiro output as untrusted until you have reviewed it.

Why it matters: once you know this, the rest of your workflow gets easier to reason about.

Ask Kiro to look for injection, unsafe deserialization, and exposed secrets. Run your normal scanners as well.

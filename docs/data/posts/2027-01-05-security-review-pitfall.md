# Security review: pitfall

A common mistake: trusting generated code because it looks tidy skips the review it needs.

The fix is simple. Ask Kiro to look for injection, unsafe deserialization, and exposed secrets. Run your normal scanners as well.

Context: Treat Kiro output as untrusted until you have reviewed it.

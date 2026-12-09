# Security review: team habit

One habit worth adopting: keep security checks in CI so they do not depend on memory.

How to start. Ask Kiro to look for injection, unsafe deserialization, and exposed secrets. Run your normal scanners as well.

Why: trusting generated code because it looks tidy skips the review it needs.

# Security review: checklist

Use this before you move on.

- [ ] Ask Kiro to look for injection, unsafe deserialization, and exposed secrets.
- [ ] Run your normal scanners as well.
- [ ] Watch for this: trusting generated code because it looks tidy skips the review it needs.

Background: Treat Kiro output as untrusted until you have reviewed it.

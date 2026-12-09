# Agent permissions: team habit

One habit worth adopting: treat permissions like IAM: least privilege, reviewed regularly.

How to start. Grant read access first and add write access only when a task needs it. Restrict shell commands to an explicit allow list.

Why: broad shell access lets a mistaken command run against real data.

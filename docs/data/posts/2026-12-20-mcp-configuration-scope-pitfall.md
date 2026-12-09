# MCP configuration scope: pitfall

A common mistake: secrets pasted into a shared config file end up in version control.

The fix is simple. Put project-specific servers in the workspace configuration so they travel with the repo. Keep personal tools in your user configuration.

Context: MCP settings can live at the workspace level or at the user level.

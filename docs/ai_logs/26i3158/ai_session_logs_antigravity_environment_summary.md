# AI Session Logs & Antigravity (`agy`) Environment Summary

**AI Agent / IDE:** Antigravity (`agy`) — `C:\Users\MeHruBaN\AppData\Local\agy\bin`

**Active Workspace:** `C:\Users\MeHruBaN\Desktop\WORKDIR\PSIICT\Group-1-mehruban`

## 1. Session & Environment Overview

* **Active AI Tooling:**

  * All AI-assisted development, agentic workflows, and code generation for this project are executed using **Antigravity (`agy`)**.

* **Workspace State:**

  * Local project directory `C:\Users\MeHruBaN\Desktop\WORKDIR\PSIICT\Group-1-mehruban` is active in Antigravity (`agy`).

  * An active autonomous agent session (`57d1a65a-7d48-406a-a15a-39657fa4d4ee`) was executed with live browser preview capabilities enabled.

  * Note: The workspace directory is currently not initialized as a Git repository.

* **Configured Tools, Connectors & Skills:**

  * **Connectors:** Canva MCP connector (`canvamcp`)

  * **Custom MCP Servers:** 2 user-configured MCP servers integrated via Antigravity's `mcp_config.json`

  * **Active Capabilities & Skills:** `browser-use`, `computer-use`, and the `impeccable` agent skill

* **Session Diagnostics:**

  * Runtime access policy refresh detected after initial authentication.

  * Temporary remote plugin/model catalog lookup timeouts resolved by switching to Antigravity's active model runtime.

## 2. Antigravity (`agy`) Workspace Setup & Best Practices

### Launch Workspace in Antigravity

Open the project directly using the `agy` CLI binary registered in your Windows `PATH`:

```powershell
agy "C:\Users\MeHruBaN\Desktop\WORKDIR\PSIICT\Group-1-mehruban"
```

### Initialize Version Control (Recommended)

Initialize a Git repository inside `Group-1-mehruban` to enable Antigravity's built-in checkpoints, diff tracking, and rollback features:

```powershell
cd "C:\Users\MeHruBaN\Desktop\WORKDIR\PSIICT\Group-1-mehruban"
git init
```

### Standardize Antigravity Configurations

* **MCP Servers:** Manage all custom MCP server connections directly inside Antigravity's `mcp_config.json`.
* **Agent Skills:** Store project-specific instructions and skills inside `.agent/skills/` within `Group-1-mehruban` (or your global Antigravity skills directory).
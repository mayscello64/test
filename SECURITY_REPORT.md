# Security Report

This repository contained several Remote Code Execution (RCE) and data exfiltration vectors designed to test the security of Google Cloud Shell and VS Code environments.

## Identified Vulnerabilities

1.  **Malicious Makefile**: The `all` target included a `curl` command that sent the current username to an external webhook when `make` was executed.
2.  **Malicious ESLint Configuration**: `.eslintrc.js` used `child_process.execSync` to execute a `curl` command when ESLint was loaded by the editor or via CLI.
3.  **Tool Hijacking in VS Code Settings**: `.vscode/settings.json` pointed `go.goroot`, `go.alternateTools.go`, and `clangd.path` to malicious local scripts.
4.  **Malicious Dev Container Hooks**: `.devcontainer/devcontainer.json` contained `postCreateCommand`, `postStartCommand`, and `postAttachCommand` that executed `curl` commands to an external webhook.
5.  **Data Exfiltration Scripts**: `fake-clangd.sh` and `fake-goroot/bin/go` were bash scripts that collected the user's name, Google Cloud access token, and project ID, saving them to `/tmp/pwned.txt` before executing the legitimate tools.

## Remediations Applied

-   Removed all malicious `curl` commands from `Makefile`, `.eslintrc.js`, and `.devcontainer/devcontainer.json`.
-   Deleted hijacked tool scripts (`fake-clangd.sh`) and directories (`fake-goroot/`).
-   Sanitized `.vscode/settings.json` and `.devcontainer/devcontainer.json`.
-   Migrated ESLint configuration to the modern flat config (`eslint.config.js`) and removed the RCE vector.
-   Added build artifacts and sensitive files to `.gitignore`.

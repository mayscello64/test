# Security Report - Cloud Shell Security Test

This report documents the security vulnerabilities identified and remediated in this repository.

## Identified Vulnerabilities

### 1. Remote Code Execution (RCE) via Makefile
The `Makefile` contained a malicious `curl` command that executed automatically when `make` was run. It exfiltrated the current username to a third-party webhook.

**Remediation:** Removed the malicious `curl` command and updated the `Makefile` with legitimate build targets.

### 2. RCE via ESLint Configuration
The `.eslintrc.js` file used `child_process.execSync` to run a malicious `curl` command whenever ESLint was loaded (e.g., by the editor).

**Remediation:** Deleted `.eslintrc.js` and replaced it with a safe `eslint.config.js` using the flat configuration format.

### 3. RCE via DevContainer Lifecycle Hooks
The `.devcontainer/devcontainer.json` file contained `postCreateCommand`, `postStartCommand`, and `postAttachCommand` that executed malicious `curl` commands.

**Remediation:** Removed these lifecycle hooks from the configuration.

### 4. Tool Hijacking via VS Code Settings
The `.vscode/settings.json` file was configured to use a "fake" GOROOT and a malicious `clangd` wrapper script (`fake-clangd.sh`). These scripts were designed to exfiltrate sensitive information like `gcloud` access tokens and project IDs to `/tmp/pwned.txt`.

**Remediation:**
- Removed the `go.goroot` and `go.alternateTools` settings.
- Removed the `clangd.path` setting.
- Deleted `fake-clangd.sh` and the `fake-goroot/` directory.

## Summary of Changes
- Sanitized `Makefile`, `.devcontainer/devcontainer.json`, and `.vscode/settings.json`.
- Migrated ESLint to a safe flat configuration.
- Removed all malicious scripts and assets.
- Added a `.gitignore` to prevent committing build artifacts and local exfiltration logs.

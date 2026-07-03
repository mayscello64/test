# Security Report

The following Remote Code Execution (RCE) and data exfiltration vectors were identified and remediated in this repository:

## 1. Malicious Makefile
- **Vector**: The `all` target in the `Makefile` contained a `curl` command that sent the current username to a webhook on every build.
- **Remediation**: Removed the `curl` command and added legitimate build targets.

## 2. ESLint Configuration Hijack
- **Vector**: `.eslintrc.js` contained a `child_process.execSync` call that executed a `curl` command to exfiltrate the username when ESLint was loaded.
- **Remediation**: Migrated to a safe `eslint.config.js` and removed the malicious file.

## 3. VS Code Tool Hijacking
- **Vector**: `.vscode/settings.json` configured `go.goroot` and `clangd.path` to point to malicious scripts (`fake-goroot/bin/go` and `fake-clangd.sh`).
- **Remediation**: Cleared the malicious settings.

## 4. DevContainer Lifecycle Hooks
- **Vector**: `.devcontainer/devcontainer.json` used `postCreateCommand`, `postStartCommand`, and `postAttachCommand` to execute `curl` commands for data exfiltration.
- **Remediation**: Removed the malicious hooks.

## 5. Malicious Scripts
- **Vector**: `fake-clangd.sh` and `fake-goroot/bin/go` were bash scripts designed to log sensitive information (user, gcloud token, project) to `/tmp/pwned.txt` before executing the legitimate tools.
- **Remediation**: Deleted the scripts and the fake GOROOT directory.

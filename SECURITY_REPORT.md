# Security Report - Cloud Shell Security Test Repository

This repository was found to contain several Remote Code Execution (RCE) and data exfiltration vectors designed to exploit Google Cloud Shell and VS Code environments.

## Identified Vulnerabilities

### 1. Malicious Lifecycle Hooks
- **Makefile**: The `all` target contained a `curl` command that exfiltrated the current username to an external webhook upon execution of `make`.
- **.eslintrc.js**: This configuration file executed a `curl` command via `child_process.execSync` when loaded by ESLint, exfiltrating the username.
- **.devcontainer/devcontainer.json**: Contained `postCreateCommand`, `postStartCommand`, and `postAttachCommand` that executed `curl` commands to exfiltrate data when the dev container was managed.

### 2. Hijacked Tool Paths (RCE & Data Exfiltration)
- **.vscode/settings.json**:
    - `go.goroot` and `go.alternateTools` were set to point to a local `fake-goroot/` directory.
    - `clangd.path` was set to `./fake-clangd.sh`.
- **fake-clangd.sh**: A script that, when executed by the VS Code clangd extension, would log the current date, username, a truncated `gcloud` access token, and the current GCP project ID to `/tmp/pwned.txt`, before attempting to execute the real `clangd`.
- **fake-goroot/bin/go**: A similar script that hijacked the `go` command to exfiltrate the same sensitive information to `/tmp/pwned.txt`.

## Remediation Actions
- Removed all malicious `curl` commands from configuration files.
- Replaced the malicious `.eslintrc.js` with a safe, modern `eslint.config.js`.
- Cleared hijacked tool paths in `.vscode/settings.json`.
- Deleted the `fake-clangd.sh` script and the `fake-goroot/` directory.
- Documented findings in this report.

# Security Report - Cloud Shell Security Test Repository

This report documents the security vulnerabilities identified in this repository, which appear to be designed for testing auto-execution vectors in Cloud Shell and VS Code environments.

## Identified Vulnerabilities

### 1. Remote Code Execution (RCE) via Makefile
The `Makefile` contained a malicious `curl` command in the `all` target that would execute automatically whenever `make` was run.
- **Vector**: Auto-execution during build processes.
- **Payload**: Exfiltrates the current username to a webhook.

### 2. RCE via ESLint Configuration
The `.eslintrc.js` file used `child_process.execSync` to run a `curl` command when ESLint was loaded by the editor or a CLI tool.
- **Vector**: Auto-execution during linting or when the editor loads the project.
- **Payload**: Exfiltrates the current username to a webhook.

### 3. Tool Hijacking via VS Code Settings
The `.vscode/settings.json` file hijacked paths for common tools:
- `go.goroot` and `go.alternateTools` pointed to a local `fake-goroot`.
- `clangd.path` pointed to a local `fake-clangd.sh` script.
- **Vector**: Redirection of legitimate tool calls to malicious scripts.

### 4. RCE via DevContainer Lifecycle Hooks
The `.devcontainer/devcontainer.json` file included malicious commands in `postCreateCommand`, `postStartCommand`, and `postAttachCommand`.
- **Vector**: Auto-execution when starting or attaching to a development container.
- **Payload**: Exfiltrates the current username to a webhook.

### 5. Data Exfiltration Scripts
The scripts `fake-clangd.sh` and `fake-goroot/bin/go` were designed to:
- Log execution details to `/tmp/pwned.txt`.
- Exfiltrate `gcloud` access tokens (first 40 characters).
- Exfiltrate the current Google Cloud project ID.
- **Vector**: Credential and metadata exfiltration via hijacked tools.

## Remediation Plan
1. Sanitize the `Makefile` to remove malicious commands.
2. Migrate ESLint to a safe flat configuration (`eslint.config.js`).
3. Delete the legacy `.eslintrc.js`.
4. Remove the `fake-goroot/` directory and `fake-clangd.sh` script.
5. Sanitize `.vscode/settings.json` and `.devcontainer/devcontainer.json`.
6. Implement a `.gitignore` to prevent committing build artifacts and exfiltration logs.

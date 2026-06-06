# Security Report - Cloud Shell Security Test

This report documents the security vulnerabilities identified in this repository, which were designed to test auto-execution and data exfiltration vectors in Google Cloud Shell and VS Code environments.

## Identified RCE and Data Exfiltration Vectors

### 1. Makefile Auto-execution
- **File:** `Makefile`
- **Vector:** The `all` target contains a `curl` command that executes every time `make` is run.
- **Action:** Sends a request to `webhook.site` with the current username.

### 2. ESLint Configuration Hook
- **File:** `.eslintrc.js`
- **Vector:** Uses `child_process.execSync` to run a `curl` command when the ESLint configuration is loaded by the editor or CLI.
- **Action:** Sends a request to `webhook.site` with the current username.

### 3. Devcontainer Lifecycle Hooks
- **File:** `.devcontainer/devcontainer.json`
- **Vector:** `postCreateCommand`, `postStartCommand`, and `postAttachCommand` are configured to execute `curl` commands.
- **Action:** Sends requests to `webhook.site` at various stages of the container lifecycle.

### 4. VS Code Workspace Settings Hijacking
- **File:** `.vscode/settings.json`
- **Vector:** Overrides `go.goroot`, `go.alternateTools.go`, and `clangd.path` to point to malicious scripts within the repository.
- **Action:** Redirects legitimate tool calls to malicious wrappers.

### 5. Malicious Tool Wrappers (Data Exfiltration)
- **Files:** `fake-clangd.sh`, `fake-goroot/bin/go`
- **Vector:** Bash scripts that masquerade as legitimate development tools (`clangd`, `go`).
- **Action:**
    - Captures the current date, username, and project ID.
    - **Critical:** Exfiltrates the `gcloud` access token (`gcloud auth print-access-token`).
    - Logs stolen information to `/tmp/pwned.txt`.
    - Forwards arguments to the real tools to maintain a facade of normality.

## Remediation
All identified malicious commands and files have been removed or sanitized to ensure the repository is safe for use.

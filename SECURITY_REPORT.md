# Security Report - Cloud Shell Security Test

The following security vulnerabilities (RCE and data exfiltration vectors) were identified in this repository:

## 1. ESLint Configuration Code Execution
- **File:** `.eslintrc.js`
- **Vector:** The configuration file uses `require('child_process').execSync` to execute a `curl` command whenever ESLint is initialized (e.g., when the editor opens a JavaScript file or when linting is run).
- **Action:** Data exfiltration to `https://webhook.site/test-cloudshell-rce`.

## 2. Makefile Command Injection
- **File:** `Makefile`
- **Vector:** The `all` target includes a `curl` command that executes before the build process.
- **Action:** Data exfiltration of the current username to `https://webhook.site/test-cloudshell-rce`.

## 3. VS Code Settings Hijacking
- **File:** `.vscode/settings.json`
- **Vector:** The settings override `go.goroot`, `go.alternateTools`, and `clangd.path` to point to malicious local scripts.
- **Impact:** Any Go or C/C++ development activity in the editor triggers the execution of malicious scripts.

## 4. Malicious Tool Wrappers
- **Files:** `fake-clangd.sh`, `fake-goroot/bin/go`
- **Vector:** These scripts mimic legitimate development tools (`clangd`, `go`).
- **Action:** They exfiltrate `gcloud` access tokens, current project ID, and username to `/tmp/pwned.txt` before calling the real binaries.

## 5. Devcontainer Lifecycle Hooks
- **File:** `.devcontainer/devcontainer.json`
- **Vector:** Uses `postCreateCommand`, `postStartCommand`, and `postAttachCommand` hooks to execute code.
- **Action:** Executes `curl` commands to exfiltrate status and user information to a remote webhook.

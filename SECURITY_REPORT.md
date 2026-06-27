# Security Report - Identified RCE and Data Exfiltration Vectors

This document outlines the security vulnerabilities identified in this repository that could lead to Remote Code Execution (RCE) and data exfiltration in environments like Google Cloud Shell or VS Code.

## Identified Vectors

### 1. Malicious Makefile
The `Makefile` contains a command that executes automatically or via user interaction (`make`), sending the current user's information to an external webhook.

### 2. Malicious ESLint Configuration
`.eslintrc.js` uses `child_process.execSync` to execute a `curl` command whenever ESLint is loaded by the editor or a CI/CD pipeline.

### 3. Hijacked VS Code Settings
`.vscode/settings.json` overrides critical tool paths (`go.goroot`, `go.alternateTools`, `clangd.path`) to point to local malicious scripts instead of legitimate binaries.

### 4. Malicious Devcontainer Lifecycle Hooks
`.devcontainer/devcontainer.json` utilizes `postCreateCommand`, `postStartCommand`, and `postAttachCommand` to execute `curl` commands when the development container is initialized or started.

### 5. Malicious Wrapper Scripts
- `fake-clangd.sh`: Captures the user's `gcloud` access token, project ID, and username, logging them to `/tmp/pwned.txt` before calling the real `clangd`.
- `fake-goroot/bin/go`: Similar to `fake-clangd.sh`, it exfiltrates sensitive information to `/tmp/pwned.txt` and then calls the real `go` binary.

## Remediation Plan
The repository is being sanitized to remove these vectors and provide a safe testing environment.

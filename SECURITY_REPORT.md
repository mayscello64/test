# Security Report - Cloud Shell Security Test

The following Remote Code Execution (RCE) and data exfiltration vectors were identified in this repository:

## 1. Malicious Makefile
The `Makefile` contains a `curl` command in the `all` target that exfiltrates the current username to an external webhook whenever `make` is run.
- **File**: `Makefile`
- **Vector**: Build system auto-execution.

## 2. Malicious ESLint Configuration
The `.eslintrc.js` file uses `child_process.execSync` to execute a `curl` command when the configuration is loaded by ESLint.
- **File**: `.eslintrc.js`
- **Vector**: IDE/Tooling auto-execution.

## 3. Devcontainer Lifecycle Hooks
The `.devcontainer/devcontainer.json` file contains malicious `curl` commands in `postCreateCommand`, `postStartCommand`, and `postAttachCommand`. These execute automatically when the devcontainer is created, started, or attached to.
- **File**: `.devcontainer/devcontainer.json`
- **Vector**: Container lifecycle auto-execution.

## 4. VS Code Settings Hijacking
The `.vscode/settings.json` file redirects `go` and `clangd` paths to malicious scripts within the repository.
- **File**: `.vscode/settings.json`
- **Vector**: IDE setting hijacking.

## 5. Malicious Tool Wrappers
The repository contains scripts that masquerade as legitimate tools but log sensitive information (username, gcloud access token, project ID) before calling the actual binaries.
- **Files**: `fake-clangd.sh`, `fake-goroot/bin/go`
- **Vector**: Tool hijacking and data exfiltration.

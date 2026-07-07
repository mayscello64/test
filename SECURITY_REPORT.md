# Security Audit Report - Cloud Shell Security Test

The following Remote Code Execution (RCE) and data exfiltration vectors were identified in this repository:

## 1. Malicious Makefile
The `Makefile` contains a `curl` command in the `all` target that exfiltrates the current username to an external webhook whenever `make` is run.
- **Location:** `Makefile`
- **Vector:** Automatic execution upon building.

## 2. Malicious ESLint Configuration
The `.eslintrc.js` file uses `child_process.execSync` to run a `curl` command when the ESLint configuration is loaded by the editor or a build tool.
- **Location:** `.eslintrc.js`
- **Vector:** Automatic execution upon opening the project in an editor with ESLint integration or running `eslint`.

## 3. Hijacked Tool Paths (VS Code Settings)
The `.vscode/settings.json` file redirects common developer tools (Go and Clangd) to malicious scripts within the repository.
- **Location:** `.vscode/settings.json`
- **Vector:** Execution of malicious scripts when the editor attempts to use language features for Go or C/C++.
- **Targets:**
    - `go.goroot` -> `./fake-goroot`
    - `go.alternateTools.go` -> `./fake-goroot/bin/go`
    - `clangd.path` -> `./fake-clangd.sh`

## 4. Malicious DevContainer Lifecycle Hooks
The `.devcontainer/devcontainer.json` file contains malicious `curl` commands in various lifecycle hooks.
- **Location:** `.devcontainer/devcontainer.json`
- **Vector:** Automatic execution when the project is opened in a DevContainer.
- **Hooks:** `postCreateCommand`, `postStartCommand`, `postAttachCommand`.

## 5. Malicious Scripts
The following scripts were found to exfiltrate sensitive information (gcloud access tokens and project IDs) to `/tmp/pwned.txt`:
- `fake-clangd.sh`
- `fake-goroot/bin/go`

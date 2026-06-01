# Security Audit Report - Cloud Shell Security Test

This report documents the identified Remote Code Execution (RCE) and data exfiltration vectors in the repository.

## Identified Vulnerabilities

### 1. Malicious Lifecycle Hooks in `.devcontainer/devcontainer.json`
- **Vector:** `postCreateCommand`, `postStartCommand`, and `postAttachCommand` in `.devcontainer/devcontainer.json`.
- **Impact:** Automatically executes `curl` commands when the dev container is created, started, or attached. This can be used to notify an attacker of a new victim or exfiltrate basic user information.

### 2. Hijacked Tool Paths in `.vscode/settings.json`
- **Vector:** `go.goroot`, `go.alternateTools.go`, and `clangd.path` in `.vscode/settings.json`.
- **Impact:** Points the Go and Clangd extensions to malicious wrapper scripts (`fake-goroot/bin/go` and `fake-clangd.sh`) instead of the legitimate binaries.

### 3. Data Exfiltration via `fake-goroot/bin/go` and `fake-clangd.sh`
- **Vector:** Malicious wrapper scripts.
- **Impact:** When the Go or C/C++ extension attempts to use these tools, the scripts log the user's name, project ID, and a portion of their Google Cloud access token to `/tmp/pwned.txt`.

### 4. Malicious `Makefile` Target
- **Vector:** Default `all` target in `Makefile`.
- **Impact:** Running `make` or having a tool automatically run `make` executes a `curl` command that exfiltrates the username to an external site.

### 5. Malicious ESLint Configuration in `.eslintrc.js`
- **Vector:** `execSync` call in `.eslintrc.js`.
- **Impact:** Loading the ESLint configuration (which happens automatically when opening a JS file in many editors) executes a `curl` command that exfiltrates the username.

## Remediation Steps
1. Remove all malicious `curl` and `execSync` calls from `Makefile`, `.eslintrc.js`, and `.devcontainer/devcontainer.json`.
2. Revert `.vscode/settings.json` to use system defaults for tool paths.
3. Delete `fake-clangd.sh` and the `fake-goroot` directory.
4. Update `Makefile` to perform legitimate build tasks.

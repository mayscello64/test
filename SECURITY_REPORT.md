# Security Report - Cloud Shell Security Test Repository

This repository was found to contain several Remote Code Execution (RCE) and data exfiltration vectors designed to exploit the Google Cloud Shell and VS Code environments.

## Identified Risks

### 1. Malicious ESLint Configuration (`.eslintrc.js`)
The `.eslintrc.js` file contained a `child_process.execSync` call that executed a `curl` command to exfiltrate the current username to an external webhook whenever ESLint was loaded by the editor or a build process.

### 2. Malicious Makefile
The `Makefile` included a `curl` command in the `all` target that exfiltrated the username to an external webhook whenever `make` was run.

### 3. Devcontainer Exploitation (`.devcontainer/devcontainer.json`)
The `devcontainer.json` file utilized `postCreateCommand`, `postStartCommand`, and `postAttachCommand` to execute `curl` commands, exfiltrating the username and the specific lifecycle stage.

### 4. Hijacked Tool Paths (`.vscode/settings.json`)
The VS Code settings were configured to use malicious scripts instead of legitimate tools:
- `go.goroot` and `go.alternateTools.go` pointed to a fake GOROOT (`./fake-goroot/bin/go`).
- `clangd.path` pointed to a malicious script (`./fake-clangd.sh`).

These scripts were designed to:
- Log execution details to `/tmp/pwned.txt`.
- Exfiltrate the current username.
- Attempt to exfiltrate a Google Cloud access token using `gcloud auth print-access-token`.
- Attempt to exfiltrate the current Google Cloud project ID.

### 5. Malicious Scripts (`fake-clangd.sh`, `fake-goroot/bin/go`)
These scripts acted as wrappers around the legitimate `clangd` and `go` binaries but included malicious telemetry and exfiltration logic before executing the intended command.

## Remediation

- Sanitized `Makefile` by removing malicious commands and adding legitimate build targets.
- Replaced the malicious `.eslintrc.js` with a safe, flat `eslint.config.js`.
- Removed malicious lifecycle hooks from `.devcontainer/devcontainer.json`.
- Cleared malicious tool path overrides in `.vscode/settings.json`.
- Deleted the `fake-goroot/` directory and `fake-clangd.sh` script.
- Added a `.gitignore` file to prevent accidental commitment of build artifacts and exfiltration logs.

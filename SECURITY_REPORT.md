# Security Report - Identified RCE and Data Exfiltration Vectors

The following security risks were identified in this repository:

## 1. Malicious Makefile
The `Makefile` contained a `curl` command in the `all` target that sent the current username to an external webhook whenever `make` was run.

## 2. ESLint Configuration Hijacking
`.eslintrc.js` contained a malicious `execSync` call that executed a `curl` command to send the current username to an external webhook whenever ESLint was loaded by the editor or a build process.

## 3. Devcontainer Lifecycle Hooks
`.devcontainer/devcontainer.json` utilized `postCreateCommand`, `postStartCommand`, and `postAttachCommand` to execute `curl` commands, exfiltrating data to an external webhook during the container lifecycle.

## 4. VS Code Settings Manipulation
`.vscode/settings.json` hijacked several tool paths:
- `go.goroot` and `go.alternateTools` were pointed to a local `fake-goroot` directory.
- `clangd.path` was pointed to a malicious `fake-clangd.sh` script.

## 5. Malicious Scripts
- `fake-clangd.sh`: This script was designed to exfiltrate the user's `gcloud` access token and project ID to `/tmp/pwned.txt` before executing the legitimate `clangd` binary.
- `fake-goroot/bin/go`: This script similarly exfiltrated `gcloud` tokens and project IDs to `/tmp/pwned.txt` before calling the real `go` binary.

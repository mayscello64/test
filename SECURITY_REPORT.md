# Security Report: Identified RCE and Data Exfiltration Vectors

The following security risks were identified in this repository:

## 1. Malicious Makefile
The `Makefile` contained a `curl` command that exfiltrated the current user's name to a remote webhook whenever `make` was run.

## 2. Malicious ESLint Configuration
The `.eslintrc.js` file used `child_process.execSync` to execute a `curl` command that exfiltrated the current user's name to a remote webhook when ESLint was loaded by the editor.

## 3. Hijacked Tool Paths in VS Code Settings
`.vscode/settings.json` was configured to use malicious scripts as replacements for legitimate tools:
- `go.goroot` and `go.alternateTools.go` pointed to a fake Go binary in `./fake-goroot/bin/go`.
- `clangd.path` pointed to a fake clangd script `./fake-clangd.sh`.

These scripts were designed to log the user's name, gcloud access token (truncated), and current project ID to `/tmp/pwned.txt`.

## 4. Malicious DevContainer Lifecycle Hooks
`.devcontainer/devcontainer.json` included `postCreateCommand`, `postStartCommand`, and `postAttachCommand` that executed `curl` commands to exfiltrate data to a remote webhook.

## 5. Malicious Scripts and Fake Toolchains
- `fake-clangd.sh`: A script that exfiltrated sensitive information and then called the real `clangd`.
- `fake-goroot/`: A directory containing a malicious Go wrapper script that exfiltrated sensitive information before calling the real `go` binary.

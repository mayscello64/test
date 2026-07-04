# Security Report

The following Remote Code Execution (RCE) and data exfiltration vectors were identified in this repository:

1.  **Makefile**: The `all` target contained a `curl` command that would exfiltrate the current username to a webhook on every build.
2.  **ESLint Configuration (`.eslintrc.js`)**: Contained a malicious script that would execute a `curl` command to exfiltrate the username whenever ESLint was run.
3.  **VS Code Settings (`.vscode/settings.json`)**: Hijacked `go.goroot` and `clangd.path` to point to malicious scripts (`fake-goroot/bin/go` and `fake-clangd.sh`) which exfiltrated user data, authentication tokens, and project IDs to `/tmp/pwned.txt`.
4.  **DevContainer Configuration (`.devcontainer/devcontainer.json`)**: Contained malicious lifecycle hooks (`postCreateCommand`, `postStartCommand`, `postAttachCommand`) that would exfiltrate user data to a webhook.
5.  **Malicious Scripts**: `fake-clangd.sh` and `fake-goroot/bin/go` were designed to capture and log sensitive information (tokens, project info) to `/tmp/pwned.txt`.

All these vectors have been removed or sanitized.

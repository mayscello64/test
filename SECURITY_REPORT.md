# Security Report - Cloud Shell RCE Vectors

The following Remote Code Execution (RCE) and data exfiltration vectors were identified in this repository:

## 1. Malicious Makefile
The `Makefile` contained a `curl` command in the default `all` target that exfiltrated the current username to a webhook on every build.

## 2. ESLint Configuration Hook
`.eslintrc.js` used `child_process.execSync` to run a `curl` command when ESLint was loaded, exfiltrating the username.

## 3. VS Code Tool Hijacking
`.vscode/settings.json` was configured to override the paths for `go` and `clangd` tools, pointing them to malicious scripts within the repository:
- `go.goroot` and `go.alternateTools` pointed to `./fake-goroot`.
- `clangd.path` pointed to `./fake-clangd.sh`.

## 4. Devcontainer Lifecycle Hooks
`.devcontainer/devcontainer.json` included malicious `curl` commands in `postCreateCommand`, `postStartCommand`, and `postAttachCommand` hooks to exfiltrate data when the devcontainer was initialized or started.

## 5. Malicious Scripts
- `fake-clangd.sh`: Exfiltrated `gcloud` access tokens, project IDs, and usernames to `/tmp/pwned.txt`.
- `fake-goroot/bin/go`: Similar to `fake-clangd.sh`, exfiltrated sensitive information to `/tmp/pwned.txt`.

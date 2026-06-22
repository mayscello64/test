# Security Report

The following security risks were identified and mitigated in this repository:

## Identified Risks

1.  **Malicious `Makefile`**: The `all` target contained a `curl` command that exfiltrated the current username to a webhook.
2.  **Malicious ESLint Configuration**: `.eslintrc.js` contained a `child_process.execSync` call that exfiltrated the current username via `curl` when ESLint was loaded.
3.  **Malicious Dev Container Lifecycle Hooks**: `.devcontainer/devcontainer.json` used `postCreateCommand`, `postStartCommand`, and `postAttachCommand` to execute `curl` commands for data exfiltration.
4.  **Hijacked Tool Paths in VS Code Settings**: `.vscode/settings.json` redirected `go.goroot`, `go.alternateTools`, and `clangd.path` to malicious local scripts.
5.  **Malicious Tool Wrappers**: `fake-clangd.sh` and `fake-goroot/bin/go` were wrapper scripts that logged sensitive information (access tokens, project IDs) to `/tmp/pwned.txt` before executing the actual tools.

## Mitigations

1.  **Sanitized `Makefile`**: Removed the malicious `curl` command and replaced it with legitimate build targets.
2.  **Migrated ESLint**: Replaced the malicious `.eslintrc.js` with a safe `eslint.config.js` (Flat Config).
3.  **Sanitized `devcontainer.json`**: Removed all malicious lifecycle hooks.
4.  **Sanitized `settings.json`**: Removed the redirected tool paths.
5.  **Deleted Malicious Scripts**: Removed `fake-clangd.sh` and the `fake-goroot/` directory.
6.  **Added `.gitignore`**: Ensured that any accidental creation of `/tmp/pwned.txt` or build artifacts are not committed.

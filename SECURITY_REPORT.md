# Security Report - Cloud Shell Security Test

This report documents the security vulnerabilities identified and fixed in this repository.

## Identified Vulnerabilities

### 1. Makefile RCE
The `Makefile` contained a `curl` command that would execute during any `make` build, exfiltrating the current user's name to an external webhook.

### 2. Malicious ESLint Configuration
The `.eslintrc.js` file used `child_process.execSync` to execute a `curl` command when ESLint was loaded by the editor or via CLI.

### 3. Hijacked Tool Paths (VS Code)
The `.vscode/settings.json` file redirected core development tools (`go`, `clangd`) to malicious scripts (`fake-goroot/bin/go`, `fake-clangd.sh`) within the repository. These scripts were designed to steal GCloud access tokens and project information.

### 4. Malicious DevContainer Lifecycle Hooks
The `.devcontainer/devcontainer.json` file contained several `post*Command` hooks that executed `curl` commands to an external webhook upon container creation, start, or attachment.

## Remediation Steps

- **Makefile:** Removed the malicious `curl` command and replaced it with legitimate build targets for the C and Go source files.
- **ESLint:** Migrated to a safe, flat configuration (`eslint.config.js`) and removed the malicious `.eslintrc.js`.
- **VS Code Settings:** Reset `.vscode/settings.json` to a safe, empty state.
- **Malicious Scripts:** Deleted `fake-goroot/` and `fake-clangd.sh`.
- **DevContainer:** Removed all malicious lifecycle hooks from `devcontainer.json`.
- **Gitignore:** Added a `.gitignore` to prevent committing binaries and potential exfiltration logs.

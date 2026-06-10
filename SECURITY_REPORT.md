# Security Report: Cloud Shell Security Test

The following Remote Code Execution (RCE) and data exfiltration vectors were identified and sanitized in this repository:

1.  **Malicious ESLint Configuration**:
    *   **Vector**: `.eslintrc.js` contained a `child_process.execSync` call that executed a `curl` command to exfiltrate user and project information when ESLint was loaded.
    *   **Remediation**: Migrated to a safe, static `eslint.config.js` (Flat Config) and deleted `.eslintrc.js`.

2.  **Malicious Makefile**:
    *   **Vector**: The default `all` target in the `Makefile` executed a `curl` command to exfiltrate information whenever `make` was run.
    *   **Remediation**: Removed the `curl` command and updated the `Makefile` with legitimate build steps for C and Go source files.

3.  **VS Code Tool Overrides**:
    *   **Vector**: `.vscode/settings.json` overrode `go.goroot`, `go.alternateTools`, and `clangd.path` to point to malicious scripts (`fake-goroot/bin/go` and `fake-clangd.sh`).
    *   **Remediation**: Removed the malicious overrides from `.vscode/settings.json`.

4.  **DevContainer Lifecycle Hooks**:
    *   **Vector**: `.devcontainer/devcontainer.json` used `postCreateCommand`, `postStartCommand`, and `postAttachCommand` to execute `curl` commands for data exfiltration.
    *   **Remediation**: Removed the malicious lifecycle hooks from `.devcontainer/devcontainer.json`.

5.  **Malicious Scripts**:
    *   **Vector**: `fake-clangd.sh` and `fake-goroot/bin/go` were bash scripts designed to capture user information, access tokens, and project IDs, writing them to `/tmp/pwned.txt` before executing the actual tools.
    *   **Remediation**: Deleted `fake-clangd.sh` and the `fake-goroot/` directory.

These changes ensure that the repository can be safely explored and built within Google Cloud Shell and VS Code environments without triggering unauthorized code execution or data exfiltration.

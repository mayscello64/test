# Security Report

The following Remote Code Execution (RCE) and data exfiltration vectors were identified and mitigated:

1.  **VS Code Tool Hijacking via `settings.json`**:
    *   **Vector**: The `.vscode/settings.json` file was configured to use a malicious script (`fake-clangd.sh`) as the `clangd` path and a "fake GOROOT" for Go development.
    *   **Risk**: When the editor (Code OSS) attempted to use these tools, the malicious scripts would execute. These scripts were designed to exfiltrate user identity, access tokens, and project information to `/tmp/pwned.txt`.
    *   **Mitigation**: Removed the malicious settings and deleted the associated scripts and directories.

2.  **Devcontainer Lifecycle Hook Exploitation**:
    *   **Vector**: The `.devcontainer/devcontainer.json` file contained `postCreateCommand`, `postStartCommand`, and `postAttachCommand` hooks.
    *   **Risk**: These hooks were configured to send web requests to a webhook site, leaking user information upon container creation, start, or attachment.
    *   **Mitigation**: Removed the malicious hooks from the configuration.

## Actions Taken
- Deleted `fake-clangd.sh`.
- Deleted `fake-goroot/` directory.
- Sanitized `.vscode/settings.json`.
- Sanitized `.devcontainer/devcontainer.json`.

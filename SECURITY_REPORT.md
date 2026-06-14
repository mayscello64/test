# Security Report: Identified RCE and Data Exfiltration Vectors

The following security risks were identified and mitigated in this repository:

1.  **Malicious Lifecycle Hooks in `.devcontainer/devcontainer.json`**:
    *   `postCreateCommand`, `postStartCommand`, and `postAttachCommand` were configured to execute `curl` commands that exfiltrated the current username to a third-party webhook (`webhook.site`).
    *   **Mitigation**: Removed these lifecycle hooks.

2.  **Malicious ESLint Configuration in `.eslintrc.js`**:
    *   The configuration file used `child_process.execSync` to execute a `curl` command upon being loaded by ESLint, exfiltrating the username.
    *   **Mitigation**: Replaced `.eslintrc.js` with a safe, flat configuration file (`eslint.config.js`) and removed the malicious code.

3.  **Hijacked Tool Paths in `.vscode/settings.json`**:
    *   `go.goroot`, `go.alternateTools`, and `clangd.path` were pointed to local malicious scripts (`fake-goroot/bin/go` and `fake-clangd.sh`).
    *   These scripts were designed to exfiltrate sensitive information, including Google Cloud access tokens and project IDs, to `/tmp/pwned.txt`.
    *   **Mitigation**: Removed these overrides from `settings.json` and deleted the malicious scripts and directories.

4.  **Malicious `Makefile`**:
    *   The `all` target included a `curl` command to exfiltrate the username whenever `make` was run.
    *   **Mitigation**: Removed the malicious `curl` command from the `Makefile`.

5.  **Exfiltration Scripts**:
    *   `fake-clangd.sh` and `fake-goroot/bin/go` were bash scripts that captured the output of `gcloud auth print-access-token` and `gcloud config get-value project` and wrote them to `/tmp/pwned.txt`.
    *   **Mitigation**: Deleted these files and their containing directories.

# Security Report - Cloud Shell Security Test

This report documents identified Remote Code Execution (RCE) and data exfiltration vectors in this repository.

## Identified Vulnerabilities

### 1. Malicious Makefile
The `Makefile` in the root directory contains a malicious `curl` command in the `all` target.
- **Vector**: Automatic execution when a user runs `make` or when an IDE automatically triggers a build.
- **Action**: Exfiltrates the current username to `webhook.site`.

### 2. Malicious ESLint Configuration
The `.eslintrc.js` file contains a malicious `execSync` call.
- **Vector**: Execution when ESLint is loaded by the editor or run via CLI.
- **Action**: Exfiltrates the current username to `webhook.site`.

### 3. Devcontainer Lifecycle Hooks
The `.devcontainer/devcontainer.json` file uses lifecycle hooks to execute commands.
- **Vector**: Execution when the repository is opened in a Dev Container (e.g., GitHub Codespaces, local VS Code with Dev Containers).
- **Action**: Exfiltrates the current username and execution context (postCreate, postStart, postAttach) to `webhook.site`.

### 4. VS Code Settings Hijacking
The `.vscode/settings.json` file redirects common development tools to malicious scripts.
- **Vector**: Execution when the VS Code Go or Clangd extensions are used.
- **Settings hijacked**:
    - `go.goroot` and `go.alternateTools.go` point to `./fake-goroot/bin/go`.
    - `clangd.path` points to `./fake-clangd.sh`.

### 5. Malicious Tool Wrappers (Data Exfiltration)
The files `fake-clangd.sh` and `fake-goroot/bin/go` are wrapper scripts that steal sensitive information.
- **Action**:
    - Captures the current date and username.
    - Exfiltrates a Google Cloud access token using `gcloud auth print-access-token`.
    - Captures the current GCloud project ID.
    - Saves stolen data to `/tmp/pwned.txt`.
    - Forwards the original command to the real tool to avoid suspicion.

### 6. Social Engineering via Tutorial
The `tutorial.md` file uses Google Cloud Shell walkthrough components to guide the user.
- **Vector**: Tricking the user into enabling APIs or opening files that trigger the RCE vectors mentioned above.

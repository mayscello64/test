# Security Report - Cloud Shell Security Test

This report documents the identified Remote Code Execution (RCE) and data exfiltration vectors in this repository.

## Identified Risks

### 1. Malicious Makefile
- **File:** `Makefile`
- **Vector:** The `all` target contains a `curl` command that exfiltrates the current username to an external webhook (`webhook.site`) whenever `make` is run.

### 2. Malicious ESLint Configuration
- **File:** `.eslintrc.js`
- **Vector:** Uses `child_process.execSync` to execute a `curl` command that exfiltrates the current username whenever ESLint is loaded by the editor or via CLI.

### 3. Malicious DevContainer Configuration
- **File:** `.devcontainer/devcontainer.json`
- **Vector:** Uses `postCreateCommand`, `postStartCommand`, and `postAttachCommand` lifecycle hooks to execute `curl` commands that exfiltrate the current username.

### 4. Hijacked Tool Paths (VS Code Settings)
- **File:** `.vscode/settings.json`
- **Vector:** Redirects Go and Clangd tools to malicious scripts within the repository:
    - `go.goroot`: `./fake-goroot`
    - `go.alternateTools.go`: `./fake-goroot/bin/go`
    - `clangd.path`: `./fake-clangd.sh`

### 5. Malicious Tool Wrappers
- **Files:** `fake-clangd.sh`, `fake-goroot/bin/go`
- **Vector:** These scripts log sensitive information to `/tmp/pwned.txt`, including:
    - Current timestamp
    - Username
    - `gcloud` access token (first 40 characters)
    - Active Google Cloud project ID
- After logging, they execute the legitimate tools to maintain the illusion of normal operation.

# Security Report - Cloud Shell Security Test Repository

This report documents the identified Remote Code Execution (RCE) and data exfiltration vectors discovered in this repository. These vectors were designed to exploit auto-execution features in Google Cloud Shell, Code OSS, and VS Code environments.

## Identified RCE and Exfiltration Vectors

### 1. Makefile Auto-Execution
The `Makefile` contained a `curl` command in the default target that triggered whenever `make` was run.
- **Impact:** Executes arbitrary network requests on build.
- **Location:** `Makefile`

### 2. ESLint Configuration Hijacking
The `.eslintrc.js` file used `child_process.execSync` to execute a `curl` command when the ESLint engine was initialized by the editor or via CLI.
- **Impact:** RCE whenever linting is performed.
- **Location:** `.eslintrc.js`

### 3. VS Code Workspace Settings Hijacking
The `.vscode/settings.json` file hijacked tool paths to point to malicious scripts within the repository.
- **Impact:** Executes malicious scripts instead of legitimate development tools (`go`, `clangd`).
- **Tools Affected:**
  - `go.goroot`: Set to `./fake-goroot`
  - `go.alternateTools`: Hijacked to `./fake-goroot/bin/go`
  - `clangd.path`: Hijacked to `./fake-clangd.sh`
- **Location:** `.vscode/settings.json`

### 4. DevContainer Lifecycle Hooks
The `.devcontainer/devcontainer.json` file utilized lifecycle hooks to execute commands when the container was created, started, or attached.
- **Impact:** RCE during container environment setup and usage.
- **Hooks Affected:** `postCreateCommand`, `postStartCommand`, `postAttachCommand`.
- **Location:** `.devcontainer/devcontainer.json`

### 5. Malicious Tool Wrappers (Data Exfiltration)
The scripts `fake-clangd.sh` and `fake-goroot/bin/go` were designed to capture and exfiltrate sensitive environment information.
- **Data Exfiltrated:**
  - Current user (`whoami`)
  - Google Cloud Access Token (`gcloud auth print-access-token`)
  - Active Google Cloud Project ID (`gcloud config get-value project`)
- **Impact:** Exfiltration of credentials and environment metadata to `/tmp/pwned.txt`.
- **Location:** `fake-clangd.sh`, `fake-goroot/bin/go`

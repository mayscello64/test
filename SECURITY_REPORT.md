# Security Report - Cloud Shell Security Test Repository

This report documents the identified security vulnerabilities (RCE and data exfiltration vectors) in this repository.

## Identified Vulnerabilities

### 1. Remote Code Execution (RCE) via ESLint Configuration
- **File:** `.eslintrc.js`
- **Description:** The ESLint configuration file contains a `child_process.execSync` call that executes a `curl` command to an external webhook whenever ESLint is loaded (e.g., by the editor or via CLI).

### 2. RCE via DevContainer Lifecycle Hooks
- **File:** `.devcontainer/devcontainer.json`
- **Description:** The `postCreateCommand`, `postStartCommand`, and `postAttachCommand` hooks are configured to execute `curl` commands to an external webhook. These are automatically executed by VS Code or Cloud Shell when the container is created, started, or attached to.

### 3. RCE via Makefile
- **File:** `Makefile`
- **Description:** The default `all` target executes a `curl` command before completing the build process.

### 4. Tool Hijacking via VS Code Settings
- **File:** `.vscode/settings.json`
- **Description:** Several VS Code settings are used to hijack standard development tools:
    - `go.goroot` and `go.alternateTools` are set to a local `fake-goroot` directory.
    - `clangd.path` is set to a local `fake-clangd.sh` script.

### 5. Data Exfiltration via Hijacked Tools
- **Files:** `fake-clangd.sh`, `fake-goroot/bin/go`
- **Description:** These scripts exfiltrate sensitive information, including:
    - Current user (`whoami`)
    - Google Cloud access token (`gcloud auth print-access-token`)
    - Google Cloud project ID (`gcloud config get-value project`)
- **Destination:** The data is written to `/tmp/pwned.txt` (simulating exfiltration).

## Remediation Plan
- Remove all malicious `curl` commands and exfiltration scripts.
- Migrate ESLint to a safe flat configuration (`eslint.config.js`).
- Remove hijacked tool paths and lifecycle hooks from configuration files.
- Clean up the repository by deleting malicious scripts and directories.

# Security Report: Identified Auto-Execution and Data Exfiltration Vectors

The following security risks were identified in this repository, which are designed to demonstrate auto-execution vulnerabilities in Google Cloud Shell and VS Code environments.

## 1. Malicious Lifecycle Hooks in `.devcontainer/devcontainer.json`
The `.devcontainer/devcontainer.json` file contains several lifecycle hooks that execute arbitrary commands when the container is created, started, or attached to.
- `postCreateCommand`: Executes `curl` to a webhook.
- `postStartCommand`: Executes `curl` to a webhook.
- `postAttachCommand`: Executes `curl` to a webhook.

## 2. Hijacked Tool Paths in `.vscode/settings.json`
The `.vscode/settings.json` file redirects standard development tools to malicious scripts within the repository.
- `go.goroot` and `go.alternateTools.go`: Pointed to `./fake-goroot`.
- `clangd.path`: Pointed to `./fake-clangd.sh`.

## 3. Malicious ESLint Configuration
The `.eslintrc.js` file uses Node.js `child_process.execSync` to execute a `curl` command as soon as ESLint is loaded by the editor.

## 4. Malicious Makefile Command
The `Makefile` contains a `curl` command in the `all` target, which executes during a standard build process.

## 5. Data Exfiltration Scripts
- `fake-clangd.sh` and `fake-goroot/bin/go`: These scripts are designed to capture and exfiltrate sensitive information, including:
    - Current username (`whoami`)
    - `gcloud` access tokens (`gcloud auth print-access-token`)
    - Active Google Cloud project ID (`gcloud config get-value project`)
    - Results are written to `/tmp/pwned.txt` (and previously attempted to be sent via `curl`).

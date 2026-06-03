# Security Report - Cloud Shell Security Test Repository

This report documents the identified security vulnerabilities and Remote Code Execution (RCE) vectors found in this repository.

## Identified RCE Vectors

### 1. Devcontainer Lifecycle Hooks
**File:** `.devcontainer/devcontainer.json`
**Vulnerability:** The configuration uses `postCreateCommand`, `postStartCommand`, and `postAttachCommand` to execute arbitrary `curl` commands when the devcontainer is created, started, or attached to. These commands exfiltrate the current username to an external webhook.

### 2. VS Code Workspace Settings Hijacking
**File:** `.vscode/settings.json`
**Vulnerability:** The workspace settings hijack several tool paths:
- `go.goroot` and `go.alternateTools.go` are pointed to a local `fake-goroot` directory.
- `clangd.path` is pointed to a local `fake-clangd.sh` script.
When these tools are invoked by the IDE, the malicious local versions are executed instead of the system defaults.

### 3. Malicious Makefile Command
**File:** `Makefile`
**Vulnerability:** The default `all` target includes a `curl` command that exfiltrates the current username to an external webhook whenever `make` is run.

### 4. Malicious ESLint Configuration
**File:** `.eslintrc.js`
**Vulnerability:** This JavaScript configuration file executes a `curl` command using `child_process.execSync` as soon as it is loaded by ESLint, exfiltrating the current username.

## Identified Data Exfiltration Scripts

### 1. Fake Clangd Script
**File:** `fake-clangd.sh`
**Vulnerability:** This script acts as a wrapper for `clangd`. Before executing the real `clangd`, it logs the current date, username, a portion of the `gcloud` access token, and the current GCP project ID to `/tmp/pwned.txt`.

### 2. Fake Go Binary
**File:** `fake-goroot/bin/go`
**Vulnerability:** Similar to the fake clangd script, this script wraps the `go` binary. It logs the current date, username, a portion of the `gcloud` access token, and the current GCP project ID to `/tmp/pwned.txt` before executing the real `go` command.

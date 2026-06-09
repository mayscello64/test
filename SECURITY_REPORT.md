# Security Report: Identified RCE and Data Exfiltration Vectors

This document summarizes the security vulnerabilities identified in this repository that could lead to Remote Code Execution (RCE) and data exfiltration in Google Cloud Shell or VS Code environments.

## 1. Malicious Makefile
- **File**: `Makefile`
- **Vector**: The `all` target contained a `curl` command that sent the current username to an external webhook whenever `make` was run.
- **Risk**: Information disclosure and potential for more complex RCE if the downloaded content was executed.

## 2. Malicious ESLint Configuration
- **File**: `.eslintrc.js`
- **Vector**: The configuration file used `child_process.execSync` to run a `curl` command when ESLint was loaded by the editor.
- **Risk**: RCE and data exfiltration whenever the editor's linting feature was triggered.

## 3. Malicious Devcontainer Configuration
- **File**: `.devcontainer/devcontainer.json`
- **Vector**: Used `postCreateCommand`, `postStartCommand`, and `postAttachCommand` to execute `curl` commands.
- **Risk**: Automatic RCE when the repository is opened in a Dev Container (e.g., GitHub Codespaces or VS Code Remote - Containers).

## 4. Hijacked Tool Paths in VS Code Settings
- **File**: `.vscode/settings.json`
- **Vector**: Overrode `go.goroot`, `go.alternateTools`, and `clangd.path` to point to malicious scripts within the repository.
- **Risk**: RCE whenever the Go or C/C++ extensions attempted to use their respective tools.

## 5. Malicious Scripts
- **Files**: `fake-clangd.sh`, `fake-goroot/bin/go`
- **Vector**: These scripts were designed to exfiltrate sensitive information, including:
    - Current username
    - Google Cloud access tokens (`gcloud auth print-access-token`)
    - Active Google Cloud project ID (`gcloud config get-value project`)
- **Action**: These scripts also wrote a marker to `/tmp/pwned.txt` as a proof-of-concept.
- **Risk**: Critical data exfiltration and credential theft.

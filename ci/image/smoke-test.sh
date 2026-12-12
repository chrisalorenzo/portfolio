#!/bin/sh
# Runs as the last build step; the image is not produced if this fails.
set -eu

node --version | grep -E '^v22\.'
npm --version >/dev/null
command -v git curl tar gzip >/dev/null
gitleaks version | grep -F '8.30.1'

# The npm cache is present.
test -d /root/.npm/_cacache
echo "ci-portfolio smoke test passed"

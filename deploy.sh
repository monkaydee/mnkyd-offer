#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
if ! git remote get-url origin >/dev/null 2>&1; then
  echo "Missing origin remote. Create repo on GitHub first, then rerun." >&2
  exit 1
fi
git add index.html README.md
git commit -m "Update offer page" || true
git push -u origin main

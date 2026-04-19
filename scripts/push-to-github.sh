#!/usr/bin/env bash
# Create github.com/<you>/packt (if missing) and push main. Requires: brew install gh && gh auth login
set -euo pipefail
cd "$(dirname "$0")/.."

if ! command -v gh >/dev/null 2>&1; then
  echo "Install GitHub CLI: brew install gh"
  exit 1
fi
if ! gh auth status >/dev/null 2>&1; then
  echo "Run once: gh auth login"
  exit 1
fi

LOGIN="$(gh api user -q .login)"
echo "Using GitHub account: ${LOGIN}"

if gh repo view "${LOGIN}/packt" >/dev/null 2>&1; then
  git remote remove origin 2>/dev/null || true
  git remote add origin "git@github.com:${LOGIN}/packt.git"
  git push -u origin main
else
  git remote remove origin 2>/dev/null || true
  gh repo create packt --public --source=. --remote=origin --push
fi
echo "Repository: https://github.com/${LOGIN}/packt"

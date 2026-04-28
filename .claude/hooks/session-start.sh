#!/bin/bash
set -euo pipefail

# Only run in Claude Code on the web (remote) environment.
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

cd "${CLAUDE_PROJECT_DIR:-$(pwd)}"

# Install Node.js dependencies for the React (CRA) app.
# `npm install` is preferred over `npm ci` so the cached container state
# can be reused across sessions.
npm install --no-audit --no-fund --loglevel=error

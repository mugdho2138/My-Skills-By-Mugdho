#!/usr/bin/env bash
# Opens a NEW window in the user's running Brave (same profile, same logins)
# and attaches playwright-cli to it via the Playwright extension.
# Usage: bash scripts/playwright/brave-attach.sh [session-name]
# Needs env: PLAYWRIGHT_MCP_EXTENSION_TOKEN
set -e
SESSION="${1:-mybrave}"
BRAVE='C:\Program Files\BraveSoftware\Brave-Browser\Application\brave.exe'

if [ -z "$PLAYWRIGHT_MCP_EXTENSION_TOKEN" ]; then
  PLAYWRIGHT_MCP_EXTENSION_TOKEN="$(powershell.exe -NoProfile -Command "[Environment]::GetEnvironmentVariable('PLAYWRIGHT_MCP_EXTENSION_TOKEN','User')" | tr -d '\r')"
fi
[ -z "$PLAYWRIGHT_MCP_EXTENSION_TOKEN" ] && { echo "PLAYWRIGHT_MCP_EXTENSION_TOKEN not set"; exit 1; }

export MSYS_NO_PATHCONV=1 PLAYWRIGHT_MCP_EXECUTABLE_PATH="$BRAVE" PLAYWRIGHT_MCP_EXTENSION_TOKEN

# Drop any old session so the new tab lands in the new window
playwright-cli -s="$SESSION" detach >/dev/null 2>&1 || true

# New window gets focus, so the extension's connect tab opens inside it
"$BRAVE" --new-window "about:blank" >/dev/null 2>&1 &
sleep 3

playwright-cli -s="$SESSION" attach --extension=chrome | grep -E "Session|Error" || true

#!/usr/bin/env bash
# macOS/Linux/Git Bash setup: ./setup.sh [target-project-folder]
set -e
SRC="$(cd "$(dirname "$0")" && pwd)"; TARGET="${1:-$PWD}"
if [ "$TARGET" != "$SRC" ]; then
  cp -r "$SRC"/.claude "$SRC"/scripts "$SRC"/library "$SRC"/.playwright "$SRC"/projects "$SRC"/.mcp.json "$TARGET"/
  [ -f "$TARGET/.env" ] || cp "$SRC/.env.example" "$TARGET/.env"
fi
(cd "$TARGET/scripts/ui-design" && npm install && npx playwright install chromium)
npm install -g @playwright/cli
python3 -m pip install -r "$SRC/requirements.txt" || python -m pip install -r "$SRC/requirements.txt"
echo "Done. Fill in $TARGET/.env, then open Claude Code in $TARGET"

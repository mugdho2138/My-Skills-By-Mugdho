#!/usr/bin/env bash
# Measure the real content bounds of an SVG (after its web font loads) with Edge
# headless, and print a padded viewBox to use. Stops guessing text widths.
# Usage: bbox.sh <file.svg> [padding=12]
# Output: BBOX x y w h  and  VIEWBOX "x y w h" (padded)
set -euo pipefail

SVG="$1"; PAD="${2:-12}"
[ -f "$SVG" ] || { echo "ERROR: not found: $SVG" >&2; exit 3; }

EDGE=""
for p in "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
         "/c/Program Files/Microsoft/Edge/Application/msedge.exe"; do
  [ -f "$p" ] && EDGE="$p" && break
done
[ -n "$EDGE" ] || { echo "ERROR: Microsoft Edge not found" >&2; exit 2; }

WORK="$(mktemp -d "${TEMP:-/tmp}/logo-builder-bbox.XXXXXX")"
trap 'rm -rf "$WORK"' EXIT

# Wrap the SVG in a page; the SVG's own <style>@import loads the font.
{
  echo '<!doctype html><html><head><meta charset="utf-8"></head><body style="margin:0">'
  sed 's/<!--.*-->//' "$SVG"
  echo '<pre id="out">PENDING</pre><script>'
  echo 'document.fonts.ready.then(function(){var b=document.querySelector("svg").getBBox();'
  echo 'document.getElementById("out").textContent="BBOX "+[b.x,b.y,b.width,b.height].map(function(v){return v.toFixed(1)}).join(" ");});'
  echo '</script></body></html>'
} > "$WORK/page.html"

URL="file:///$(cygpath -m "$WORK/page.html" | sed 's/ /%20/g')"
DOM="$(MSYS_NO_PATHCONV=1 timeout 60 "$EDGE" --headless=new --disable-gpu --no-first-run \
  --user-data-dir="$(cygpath -w "$WORK/profile")" --virtual-time-budget=5000 \
  --dump-dom "$URL" 2>/dev/null || true)"

LINE="$(echo "$DOM" | grep -o 'BBOX [-0-9. ]*' | head -1)"
if [ -z "$LINE" ]; then
  echo "ERROR: could not measure $SVG" >&2
  exit 4
fi
echo "$LINE"
echo "$LINE" | awk -v p="$PAD" '{printf "VIEWBOX \"%d %d %d %d\"\n", int($2-p), int($3-p), int($4+2*p+0.999), int($5+2*p+0.999)}'

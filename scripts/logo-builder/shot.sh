#!/usr/bin/env bash
# Screenshot an HTML/SVG file to PNG with Windows' built-in Edge (headless). No installs.
# Small outputs (<512px) need a viewport-sized page (svg width/height 100vw/100vh).
# Usage: shot.sh <input.html|input.svg> <output.png> <width> <height> [transparent]
set -euo pipefail

if [ $# -lt 4 ]; then
  echo "Usage: shot.sh <input.html|svg> <output.png> <width> <height> [transparent]" >&2
  exit 1
fi

IN="$1"; OUT="$2"; W="$3"; H="$4"; MODE="${5:-}"

EDGE=""
for p in "/c/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" \
         "/c/Program Files/Microsoft/Edge/Application/msedge.exe"; do
  [ -f "$p" ] && EDGE="$p" && break
done
if [ -z "$EDGE" ]; then
  echo "ERROR: Microsoft Edge not found" >&2
  exit 2
fi

[ -f "$IN" ] || { echo "ERROR: input not found: $IN" >&2; exit 3; }
mkdir -p "$(dirname "$OUT")"

# Absolute Windows paths (forward slashes) for Edge.
IN_ABS="$(cd "$(dirname "$IN")" && pwd)/$(basename "$IN")"
OUT_ABS="$(cd "$(dirname "$OUT")" && pwd)/$(basename "$OUT")"
OUT_WIN="$(cygpath -w "$OUT_ABS")"
URL="file:///$(cygpath -m "$IN_ABS" | sed 's/ /%20/g')"

# Fresh throwaway profile per run: never touches the user's Edge, no profile-lock hangs.
PROFILE="$(mktemp -d "${TEMP:-/tmp}/logo-builder-edge.XXXXXX")"
LOG="$PROFILE.log"
trap 'rm -rf "$PROFILE" "$LOG" "$PROFILE.big.png"' EXIT

# Edge hangs or clips on small windows (min width ~500px). For outputs under
# 512px, render k times bigger, then box-downscale with downscale_png.py
# (stdlib Python). Such pages must size content with 100vw/100vh, not fixed px.
K=1
MIN=$(( W < H ? W : H ))
if [ "$MIN" -lt 512 ]; then K=$(( (512 + MIN - 1) / MIN )); fi
WIN_W=$(( W * K )); WIN_H=$(( H * K ))
SHOT="$OUT_ABS"
[ "$K" -gt 1 ] && SHOT="$PROFILE.big.png"

ARGS=(--headless=new --disable-gpu --hide-scrollbars --no-first-run
      --user-data-dir="$(cygpath -w "$PROFILE")"
      --window-size="$WIN_W,$WIN_H" --virtual-time-budget=5000
      --screenshot="$(cygpath -w "$SHOT")")
[ "$MODE" = "transparent" ] && ARGS+=(--default-background-color=00000000)

rm -f "$OUT"
MSYS_NO_PATHCONV=1 timeout 60 "$EDGE" "${ARGS[@]}" "$URL" >"$LOG" 2>&1 || true

if [ "$K" -gt 1 ] && [ -s "$SHOT" ]; then
  SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
  python "$(cygpath -w "$SCRIPT_DIR/downscale_png.py")" "$(cygpath -w "$SHOT")" "$OUT_WIN" "$K" >/dev/null
fi

if [ -s "$OUT" ]; then
  echo "OK $OUT (${W}x${H}${MODE:+, $MODE})"
else
  echo "ERROR: screenshot failed for $IN" >&2
  grep -E "ERROR" "$LOG" | grep -v task_provider | head -5 >&2 || true
  exit 4
fi

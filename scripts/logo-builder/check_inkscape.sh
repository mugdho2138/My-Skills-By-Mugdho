#!/usr/bin/env bash
# Prints the Inkscape CLI path, or MISSING. Used before making outlined SVGs.
for p in "$(command -v inkscape 2>/dev/null)" \
         "/c/Program Files/Inkscape/bin/inkscape.exe" \
         "/c/Program Files (x86)/Inkscape/bin/inkscape.exe"; do
  if [ -n "$p" ] && [ -f "$p" ]; then echo "$p"; exit 0; fi
done
echo "MISSING"

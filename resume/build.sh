#!/bin/sh
# Rebuilds public/David-Ogik-Resume.pdf from resume.html using Google Chrome.
set -e
cd "$(dirname "$0")"
CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
PROFILE="$(mktemp -d)"
trap 'rm -rf "$PROFILE"' EXIT
"$CHROME" --headless --disable-gpu --user-data-dir="$PROFILE" \
  --no-pdf-header-footer --virtual-time-budget=10000 \
  --print-to-pdf="$PWD/../public/David-Ogik-Resume.pdf" "file://$PWD/resume.html"

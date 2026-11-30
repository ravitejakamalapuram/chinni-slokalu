#!/bin/bash
# usage: build_japa.sh <workdir>   -> index.html for the Sitaram 108 JAPA reel: the same song and counts as the
# Sitaram 108 reel, but one still scene (the crowning) for all 108 counts, a mala ring around it and a comment prompt.
set -e
: "${REEL_ROOT:=$(cd "$(dirname "$0")/.." && pwd)}"; export REEL_ROOT
"$REEL_ROOT/reel" fetch sitaram
bash "$REEL_ROOT/sitaram/build_sitaram.sh" "$1"
python3 "$REEL_ROOT/sitaram/japa.py" "$1/index.html"

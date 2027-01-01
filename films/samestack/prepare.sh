#!/usr/bin/env bash
# Collects the film's assets from the site, so nothing is kept twice. Run from anywhere.
set -euo pipefail
cd "$(dirname "$0")"
R=../..
DEMO=$R/public/demos/samestack
mkdir -p assets
cp $R/node_modules/gsap/dist/gsap.min.js $DEMO/geist.woff2 assets/
cp $DEMO/logo.svg assets/logo-mask.svg
# The site's own app icons.
python3 - "$DEMO/index.html" > assets/icons.js <<'PY'
import json, re, sys
html = open(sys.argv[1]).read()
names = ["slack", "notion", "googledrive", "hubspot", "gmail", "airtable", "zapier", "git-branch", "googlecalendar", "mail", "file-text", "tick"]
icon = lambda n: re.sub(r'^<symbol id="[^"]+"', "<svg", re.search(rf'<symbol id="i-{n}".*?</symbol>', html, re.S)[0]).replace("</symbol>", "</svg>")
print("window.ICONS =", json.dumps({n: icon(n) for n in names}))
PY

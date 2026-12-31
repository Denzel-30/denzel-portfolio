#!/usr/bin/env bash
# Collects the film's assets from the site, so nothing is kept twice. Run from anywhere.
set -euo pipefail
cd "$(dirname "$0")"
R=../..
DEMO=$R/public/demos/samestack
mkdir -p assets
cp $R/node_modules/gsap/dist/gsap.min.js $DEMO/{glide.webp,geist.woff2} assets/
cp $R/public/images/work/samestack/service-{digitize,automate}.webp assets/
# The live site's own bird rig; it reads a helper that flight.js normally defines.
{ cat $DEMO/kingfisher.js; echo 'function easeRange(t,a,b){const k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*(3-2*k)}'; } > assets/kingfisher.js
# The bird enlarged for the macro shots, and the logo as masks for light to move through.
ffmpeg -v error -y -i $DEMO/glide.webp -vf "scale=3840:-1:flags=lanczos,unsharp=7:7:0.9" -q:v 2 assets/plate.jpg
cp $DEMO/logo.svg assets/logo-mask.svg
sed -e 's/width="2140" height="456" viewBox="0 0 2140 456"/viewBox="0 0 440 456" preserveAspectRatio="none"/' $DEMO/logo.svg > assets/mark.svg
# three.js is only used by films, so it is fetched here instead of being a dependency.
[ -d assets/three ] || { mkdir assets/three && (cd assets && tar xzf "$(npm pack --silent three@0.185.1)" -C three --strip-components=1 && rm three-*.tgz); }
$R/node_modules/.bin/esbuild stage.js --bundle --minify --format=iife --alias:three=./assets/three/build/three.module.js --outfile=assets/stage.js --log-level=warning
[ -f assets/sim/f_197.png ] || node capture.mjs "$PWD/assets/sim"
# The site's own app icons, for the studio and rhythm cuts.
python3 - "$DEMO/index.html" > assets/icons.js <<'PY'
import json, re, sys
html = open(sys.argv[1]).read()
names = ["slack", "notion", "googledrive", "hubspot", "gmail", "airtable", "zapier", "git-branch", "googlecalendar", "mail", "file-text", "tick"]
icon = lambda n: re.sub(r'^<symbol id="[^"]+"', "<svg", re.search(rf'<symbol id="i-{n}".*?</symbol>', html, re.S)[0]).replace("</symbol>", "</svg>")
print("window.ICONS =", json.dumps({n: icon(n) for n in names}))
PY
# The phone site as one long page for the studio cut: hero, services, the automation card, the simulator.
W=$R/public/images/work/samestack
ffmpeg -v error -y -i $W/home-hero.webp -i $W/home-services.webp -i $W/service-automate.webp -i $W/simulator-route.webp -filter_complex \
  "[1]crop=780:1150:0:0[b];[2]crop=780:1240:0:440[c];[3]scale=780:-1[d];[0][b][c][d]vstack=4" assets/page.png

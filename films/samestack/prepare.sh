#!/usr/bin/env bash
# Collects the film's assets from the site, so nothing is kept twice. Run from anywhere.
set -euo pipefail
cd "$(dirname "$0")"
R=../..
mkdir -p assets
cp $R/node_modules/gsap/dist/gsap.min.js $R/public/demos/samestack/{glide.webp,geist.woff2,mono.woff2} assets/
cp $R/public/images/work/samestack/service-{digitize,automate}.webp assets/
# The live site's own bird rig; it reads two globals that flight.js and app.js normally set.
{ cat $R/public/demos/samestack/kingfisher.js; echo 'function easeRange(t,a,b){const k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*(3-2*k)}'; } > assets/kingfisher.js
[ -f assets/sim/f_098.png ] || node capture.mjs "$PWD/assets/sim"

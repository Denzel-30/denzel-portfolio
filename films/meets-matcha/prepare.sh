#!/usr/bin/env bash
# Collects the film's assets, so nothing is kept twice. Run from anywhere.
set -euo pipefail
cd "$(dirname "$0")"
R=../..
mkdir -p assets
cp $R/node_modules/gsap/dist/gsap.min.js assets/
# The site's two typefaces, as files.
G=https://raw.githubusercontent.com/google/fonts/main/ofl
[ -s assets/schibsted.ttf ] || curl -sSfo assets/schibsted.ttf "$G/schibstedgrotesk/SchibstedGrotesk%5Bwght%5D.ttf"
[ -s assets/youngserif.ttf ] || curl -sSfo assets/youngserif.ttf "$G/youngserif/YoungSerif-Regular.ttf"
# The drinks, cut from the case study's menu screenshot by pixel position: re-measure if it changes.
i=0
for x in 112 588 1066; do
  i=$((i + 1))
  ffmpeg -v error -y -i $R/public/images/work/meetsmatcha/desktop-home-menu.webp -vf "crop=422:422:$x:365" assets/drink-$i.png
done

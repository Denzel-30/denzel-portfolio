#!/usr/bin/env bash
# Run `node film.cjs a`, b and c here first (about 4 s a frame without a GPU), then this.
# Joins the menu shot, the drive and the delivery, fading through black so the loop has no seam.
set -euo pipefail
cd "$(dirname "$0")"
out=../../public/images/work/coffeerun
in() { echo "-framerate 30 -i frames/$1/%04d.jpg"; }
ffmpeg -v error -y $(in a) $(in b) $(in c) -filter_complex "\
[0]format=gbrp,fade=in:0:12,fade=out:57:12[a];[1]format=gbrp,fade=in:0:8[b];[2]format=gbrp,fade=out:175:14[c];\
[a][b][c]concat=n=3,scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 23 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -movflags +faststart $out/film.mp4
ffmpeg -v error -y -i $out/film.mp4 -vf scale=960:-2:flags=lanczos \
  -c:v libx264 -preset slow -crf 29 -profile:v high -movflags +faststart $out/film-card.mp4

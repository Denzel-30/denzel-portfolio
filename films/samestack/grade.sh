#!/usr/bin/env bash
# Grade: highlights bloom, a gentle S-curve that keeps black at black, fine grain so dark gradients never band.
# grade.sh [master] [output] [bloom]; bloom goes to 0 on light grounds, where it would wash out the type.
set -euo pipefail
cd "$(dirname "$0")"
ffmpeg -v error -y -i "${1:-assets/master.mp4}" -an -filter_complex "\
[0:v]format=gbrp,split[a][b];\
[b]scale=400:250,curves=all='0/0 0.62/0 1/1',gblur=sigma=9,scale=1600:1000:flags=bicubic[glow];\
[a][glow]blend=all_mode=screen:all_opacity=${3:-0.2},curves=all='0/0 0.25/0.235 0.75/0.77 1/1',eq=saturation=1.06,\
scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,noise=c0s=3:c0f=t+u" \
  -c:v libx264 -preset slow -crf 23 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -movflags +faststart "${2:-../../public/images/work/samestack/film.mp4}"

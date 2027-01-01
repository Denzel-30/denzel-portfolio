#!/usr/bin/env bash
# Grade: a gentle S-curve, a touch of saturation, and fine grain so the soft gradients never band.
set -euo pipefail
cd "$(dirname "$0")"
# The mixer is saturation 1.06 as a matrix; ffmpeg's eq filter tints neutrals green.
ffmpeg -v error -y -i assets/master.mp4 -an -vf "\
format=gbrp,curves=all='0/0 0.25/0.235 0.75/0.77 1/1',colorchannelmixer=1.0472:-0.0429:-0.0043:0:-0.0128:1.0171:-0.0043:0:-0.0128:-0.0429:1.0557,\
scale=out_color_matrix=bt709:out_range=tv,format=yuv420p,noise=c0s=3:c0f=t+u" \
  -c:v libx264 -preset slow -crf 23 -profile:v high -colorspace bt709 -color_primaries bt709 -color_trc bt709 \
  -movflags +faststart ../../public/images/work/meetsmatcha/film.mp4
# The Works card plays a smaller copy.
ffmpeg -v error -y -i ../../public/images/work/meetsmatcha/film.mp4 -an -vf scale=960:-2:flags=lanczos \
  -c:v libx264 -preset slow -crf 27 -profile:v high -movflags +faststart ../../public/images/work/meetsmatcha/film-card.mp4

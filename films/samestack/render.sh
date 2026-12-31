#!/usr/bin/env bash
# Renders the film and publishes it next to the project's other images.
set -euo pipefail
cd "$(dirname "$0")"
./prepare.sh
npx --yes hyperframes@0.10.84 render --quality high --workers 3 --output assets/master.mp4
ffmpeg -v error -y -i assets/master.mp4 -an -vf scale=1360:850:flags=lanczos \
  -c:v libx264 -preset slow -crf 24 -pix_fmt yuv420p -movflags +faststart ../../public/images/work/samestack/film.mp4

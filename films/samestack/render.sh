#!/usr/bin/env bash
# Renders the film, grades it and publishes it next to the project's other images.
# With a cut name (studio, rhythm) it renders that alternative to assets/<cut>.mp4 instead.
set -euo pipefail
cd "$(dirname "$0")"
./prepare.sh
if [ -n "${1:-}" ]; then
  npx --yes hyperframes@0.10.84 render -c "$1.html" --fps 60 --quality high --workers 4 --output "assets/$1-master.mp4"
  ./grade.sh "assets/$1-master.mp4" "assets/$1.mp4" 0
  exit
fi
npx --yes hyperframes@0.10.84 render --fps 60 --quality high --workers 4 --output assets/master.mp4
./grade.sh

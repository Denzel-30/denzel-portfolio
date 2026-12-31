#!/usr/bin/env bash
# Renders the film, grades it and publishes it next to the project's other images.
set -euo pipefail
cd "$(dirname "$0")"
./prepare.sh
npx --yes hyperframes@0.10.84 render --fps 60 --quality high --workers 4 --output assets/master.mp4
./grade.sh

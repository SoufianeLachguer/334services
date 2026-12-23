#!/bin/sh
# Full build. ESBUILD = path of esbuild, NODE_PATH = folder holding three and lenis.
cd "$(dirname "$0")/.." || exit 1
for f in main:app sub:sub chat:chat sims/index:sims sims3d/index:sims3d; do "${ESBUILD:-esbuild}" "immersive/src/${f%%:*}.js" --bundle --minify --format=iife --outfile="${f##*:}.js" || exit 1; done
python3 immersive/gen_pages.py && python3 i18n/build.py

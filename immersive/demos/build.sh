#!/bin/sh
# Builds the trade demonstrations into demos/restaurant, demos/stadium, demos/estate and demos/tables. ESBUILD, NODE_PATH: as in immersive/build.sh (plus qrcode-generator).
cd "$(dirname "$0")" || exit 1
for n in restaurant stadium estate tables atelier care load route stay clause; do [ -f $n.js ] || continue
"${ESBUILD:-esbuild}" $n.js --bundle --minify --format=iife --outfile=../../demos/$n/app.js && "${ESBUILD:-esbuild}" $n.css --bundle --minify --external:*.woff2 --external:*.webp --outfile=../../demos/$n/app.css || exit 1; done

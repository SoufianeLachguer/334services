#!/bin/sh
# Builds the demonstration site into demos/334-drink. MODULES = a node_modules folder with the packages of package.json (default: here).
cd "$(dirname "$0")" || exit 1
M="${MODULES:-$PWD/node_modules}"; OUT=../../demos/334-drink
mkdir -p $OUT && cp -r public/. $OUT/ && cp index.html LICENSE NOTICE $OUT/ || exit 1
NODE_PATH="$M" "$M/.bin/esbuild" main.tsx --bundle --minify --format=iife --define:process.env.NODE_ENV='"production"' --outfile=$OUT/app.js || exit 1
NODE_PATH="$M" "$M/.bin/tailwindcss" -c tailwind.config.js -i app.css -o $OUT/app.css --minify

#!/usr/bin/env sh
set -eu
mkdir -p dist
cp -r public/* dist/
cp contact.html dist/contact.html
cp intake.html dist/intake.html
cp offer.js dist/offer.js
cp onefile.html dist/onefile.html

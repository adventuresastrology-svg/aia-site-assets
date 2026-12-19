#!/bin/sh
# Builds the two station files from their sources. Run from the sky folder: sh build.sh
set -e
cat skycore-source.js skyui-source.js eclipse-source.js > eclipse-station.js
cat skycore-source.js skyui-source.js impact-source.js > activation-station.js
node --check eclipse-station.js && node --check activation-station.js
wc -c eclipse-station.js activation-station.js

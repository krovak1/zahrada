#!/bin/sh
# Sestaví deb a rpm. Hotové soubory budou ve složce vystup.
set -e
cd "$(dirname "$0")"
rm -rf web; mkdir web
cp -r ../index.html ../styl.css ../rpg.css ../js ../vendor ../assets web/
npm install
npx electron-builder --publish never --linux deb rpm --x64
echo "Hotovo: $(pwd)/vystup"

#!/bin/sh
# HU Facebook post images, 1080 wide for phones, all at the C38 at Namutoni (asphalt to gravel):
# the Mapillary pair without its labels, then one image per app the HU riders use.
# Run from the repo root: sh scripts/fb-hu-apps.sh
set -e
src=research/examples/screenshots/namibia
out=social/facebook
font=/System/Library/Fonts/Helvetica.ttc
magick research/examples/images/sheets/transitions/11.jpg -gravity north -chop 0x26 -resize 1080x +repage -quality 90 "$out/hu-1-ground.jpg"
app() { # number, screenshot, label
  magick "$src/$2" -resize 1080x \
    \( -size 1080x80 xc:'#f7f5f0' -font "$font" -pointsize 40 -fill '#333' -gravity west -annotate +30+0 "$3" \) \
    +swap -append +repage -depth 8 "$out/hu-$1.png"
}
app 2-gaia gaia-gps.png 'Gaia GPS'
app 3-locus locus.png 'Locus Map'
app 4-osmand osmand-desktop-default.png 'OsmAnd'
ls "$out"/hu-*

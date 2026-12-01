#!/bin/sh
# HU Facebook post images, 1080 wide for phones, all at the C48 near Bagani, Namibia (-18.12805, 21.64435),
# where the asphalt ends and 19 km of gravel begin:
# 1. Mapillary frame at the transition (tallguy, 2017, CC BY-SA 4.0), car roof and bonnet cropped off;
# 2-5. Google Maps, then one image per OSM app the HU riders use, same scale, "asphalt ends" marked at the centre.
# Screenshots (2026-12-01): Google Maps at z15 (APPS="google-maps"), Gaia GPS at ZOOM=14 (512 px tiles, so the same scale as the others at z15),
# Locus with CENTER=-18.12805,21.6530 (its web map draws the point right of centre):
#   ZOOM=14 APPS="gaia-gps" node examples/screenshots.ts c48
#   CENTER=-18.12805,21.6530 APPS="locus" node examples/screenshots.ts c48
#   OsmAnd: examples/osmand-desktop.sh (view c48)
# Run from the repo root: sh scripts/fb-hu-apps.sh
set -e
shots=research/examples/screenshots
out=social/facebook
font=/System/Library/Fonts/Helvetica.ttc
rm -f "$out"/hu-*.png
magick research/examples/images/mapillary/466546434445970.jpg -crop 2048x1100+0+400 +repage -resize 1080x -quality 90 "$out/hu-1-c48.jpg"
app() { # name, screenshot, label
  magick "$shots/$2" -resize 1080x \
    -fill none -stroke '#222' -strokewidth 5 -draw 'circle 540,360 540,322' \
    -stroke none -fill white -draw 'roundrectangle 590,330 820,390 10,10' \
    -font "$font" -pointsize 30 -fill '#222' -annotate +605+371 'asphalt ends' \
    \( -size 1080x80 xc:'#f7f5f0' -font "$font" -pointsize 40 -fill '#333' -gravity west -annotate +30+0 "$3" \) \
    -gravity northwest +swap -append +repage -depth 8 "$out/hu-$1.png"
}
app 2-google c48/google-maps.png 'Google Maps'
app 3-gaia c48-z14/gaia-gps.png 'Gaia GPS'
app 4-locus c48/locus.png 'Locus Map'
app 5-osmand c48/osmand-desktop-default.png 'OsmAnd'
ls "$out"/hu-*

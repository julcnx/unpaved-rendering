#!/bin/sh
# HU Facebook post image: the C38 at Namutoni (asphalt to gravel) in OsmAnd (default map) and Gaia GPS,
# stacked, 1080 wide for phones. Run from the repo root: sh scripts/fb-hu-apps.sh
set -e
src=research/examples/screenshots/namibia
font=/System/Library/Fonts/Helvetica.ttc
magick \
  \( "$src/osmand-desktop-default.png" -resize 1080x \( -size 1080x80 xc:'#f7f5f0' -font "$font" -pointsize 40 -fill '#333' -gravity west -annotate +30+0 'OsmAnd (default map)' \) +swap -append \) \
  \( "$src/gaia-gps.png" -resize 1080x \( -size 1080x80 xc:'#f7f5f0' -font "$font" -pointsize 40 -fill '#333' -gravity west -annotate +30+0 'Gaia GPS' \) +swap -append \) \
  -append +repage -depth 8 social/facebook/hu-apps.png
echo social/facebook/hu-apps.png

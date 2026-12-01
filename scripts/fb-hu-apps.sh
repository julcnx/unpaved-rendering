#!/bin/sh
# HU Facebook post images, portrait 1080x1350 (4:5) for phones. Five images:
# 1. the C48 near Bagani, Namibia (-18.12805, 21.64435): Mapillary frame where the asphalt ends (tallguy, 2017, CC BY-SA 4.0);
# 2. the same spot in six apps, 2x3 grid, same scale (about 4.7 m/px, shown 2x), the asphalt end circled;
# 3. Today/Proposed slider at the same spot and scale (GIF, 864x1080);
# 4. main roads tagged unpaved in 12 countries (1-photos.png from scripts/fb-images.mjs, fitted to 4:5);
# 5. share of each road class unpaved (4-table.png from scripts/fb-images.mjs, padded to 4:5 with a title).
# App screenshots (2026-12-01), 1080x1270:
#   SIZE=1080x1270 APPS="google-maps" node examples/screenshots.ts c48
#   ZOOM=14 SIZE=1080x1270 APPS="gaia-gps" node examples/screenshots.ts c48     (512 px tiles: z14 = the others' z15)
#   CENTER=-18.12805,21.65313 SIZE=1080x1270 APPS="locus" node examples/screenshots.ts c48   (its map draws the point ~200 px right of centre)
#   KURVIGER_ZOOM_IN=6.5 SIZE=1080x1270 APPS="kurviger" node examples/screenshots.ts c48   (point under its pin, right of centre)
#   OsmAnd: osmand-render with a c48 waypoint, zoom 15, 1080x1270, default style
#   Organic Maps: Julien's iPhone screenshot (1 km scale bar), cropped; a phone is narrower, so its scale is ~4.0 m/px
# Slider frames: node scripts/shots.mjs --spots c48 --styles none,dashed-casing --bgs terrain --zooms 15 --portrait
#   --attribution, with the demo served on :8765 (the demo has 512 px tiles and no water: z15 = same area).
# Run from the repo root: sh scripts/fb-hu-apps.sh
set -e
shots=research/examples/screenshots
p=$shots/c48-z15-1080x1270
out=social/facebook
font=/System/Library/Fonts/Helvetica.ttc
paper='rgb(250,248,244)'
tmp=$(mktemp -d)
rm -f "$out"/hu-*

# 1. Photo
magick research/examples/images/mapillary/466546434445970.jpg -crop 880x1100+466+400 +repage -resize 1080x1350 -quality 90 "$out/hu-1-c48.jpg"

# 2. Apps grid: each tile is a 540x450 cut of a 1080x1270 shot around the point (x, y), at full resolution
# (a 2x zoom on the shot, so the road lines stay thick enough to see on a phone).
magick $shots/c48/organic-maps-phone-1km.png -crop 1170x1376+0+760 +repage -resize 1080x1270! "$tmp/organic.png"
tile() { # n, image, label, point x, point y
  x0=$(($4 - 270)); [ $x0 -lt 0 ] && x0=0; [ $x0 -gt 540 ] && x0=540
  y0=$(($5 - 225)); [ $y0 -lt 0 ] && y0=0; [ $y0 -gt 820 ] && y0=820
  cx=$(($4 - x0)); cy=$(($5 - y0))
  magick "$2" -crop 540x450+$x0+$y0 +repage \
    -fill none -stroke '#222' -strokewidth 5 -draw "circle $cx,$cy $cx,$(($cy - 32))" \
    -stroke none -fill 'rgba(255,255,255,0.92)' -draw 'roundrectangle 12,12 250,58 8,8' \
    -font "$font" -pointsize 28 -fill '#222' -annotate +24+46 "$3" \
    -shave 2x2 -bordercolor white -border 2 "$tmp/t$1.png"
}
tile 1 "$p/google-maps.png" 'Google Maps' 540 635
tile 2 $shots/c48-z14-1080x1270/gaia-gps.png 'Gaia GPS' 540 635
tile 3 "$p/locus.png" 'Locus Map' 540 635
tile 4 "$p/osmand-desktop-default.png" 'OsmAnd' 540 635
tile 5 "$tmp/organic.png" 'Organic Maps' 830 530
tile 6 "$p/kurviger.png" 'Kurviger' 672 631
magick \( "$tmp/t1.png" "$tmp/t2.png" +append \) \( "$tmp/t3.png" "$tmp/t4.png" +append \) \( "$tmp/t5.png" "$tmp/t6.png" +append \) -append -depth 8 "$out/hu-2-apps.png"

# 3. Slider, same wipe as scripts/fb-images.mjs
demo=$shots/c48-demo-z15-portrait
lbl() { echo "drawtext=fontfile=$font:text='$1':fontsize=44:fontcolor=0x222222:box=1:boxcolor=white@0.92:boxborderw=14:x=(w-tw)/2:y=36"; }
ease() { echo "(0.5-0.5*cos(PI*(T-$1)/($2-$1)))"; }
# Today 0.4 s, wipe to Proposed by 1.9 s, hold to 4.4 s, wipe back by 5.9 s, then loop: no end hold, so every cycle pauses 0.4 s on Today, as the first.
pp="if(lt(T,0.4),1,if(lt(T,1.9),1-$(ease 0.4 1.9),if(lt(T,4.4),0,if(lt(T,5.9),$(ease 4.4 5.9),1))))"
ffmpeg -y -loglevel error -loop 1 -t 5.9 -framerate 15 -i "$demo/today.png" -loop 1 -t 5.9 -framerate 15 -i "$demo/proposed.png" \
  -filter_complex "[0:v]scale=864:1080:flags=lanczos,$(lbl Today),format=gbrp[a];[1:v]scale=864:1080:flags=lanczos,$(lbl Proposed),format=gbrp[b];[a][b]blend=all_expr='if(lt(abs(X-W*$pp),3),255,if(lt(X,W*$pp),A,B))',fps=15,split[x][y];[x]palettegen=max_colors=128[pal];[y][pal]paletteuse=dither=bayer:bayer_scale=4" \
  -loop 0 "$out/hu-3-slider.gif"

# 4. World photos, fitted into 4:5
magick "$out/1-photos.png" -resize 1080x1350 -background "$paper" -gravity center -extent 1080x1350 "$out/hu-4-photos.png"

# 5. Table, padded to 4:5 with a title
magick "$out/4-table.png" -background "$paper" -gravity north -splice 0x230 -extent 1080x1350 \
  -gravity northwest -font "$font" -pointsize 44 -fill '#222' -annotate +36+90 'How much of each road class is unpaved' \
  -pointsize 30 -fill '#666' -annotate +36+150 'Share of length, OpenStreetMap, November 2026 (minimums)' "$out/hu-5-table.png"

rm -r "$tmp"
ls "$out"/hu-*

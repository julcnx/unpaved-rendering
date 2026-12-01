#!/bin/sh
# HU Facebook post images, portrait 1080x1350 (4:5) for phones, all at the C48 near Bagani, Namibia
# (-18.12805, 21.64435), where the asphalt ends and 19 km of gravel begin:
# 1. Mapillary frame at the transition (tallguy, 2017, CC BY-SA 4.0), car roof and bonnet cropped off;
# 2-6. Google Maps, then the OSM apps the HU riders use, same scale (about 4.7 m/px), "asphalt ends" circled.
# Screenshots (2026-12-01), map area 1080x1270 under an 80 px label bar:
#   SIZE=1080x1270 APPS="google-maps" node examples/screenshots.ts c48
#   ZOOM=14 SIZE=1080x1270 APPS="gaia-gps" node examples/screenshots.ts c48     (512 px tiles: z14 = the others' z15)
#   CENTER=-18.12805,21.65313 SIZE=1080x1270 APPS="locus" node examples/screenshots.ts c48   (its map draws the point ~200 px right of centre)
#   OsmAnd: osmand-render with a c48 waypoint, zoom 15, 1080x1270, default style
#   Organic Maps: Julien's iPhone screenshot (1 km scale bar), cropped to 4:5; a phone is narrower, so its scale is ~4.0 m/px
# Run from the repo root: sh scripts/fb-hu-apps.sh
set -e
shots=research/examples/screenshots
p=$shots/c48-z15-1080x1270
out=social/facebook
font=/System/Library/Fonts/Helvetica.ttc
rm -f "$out"/hu-*.png "$out"/hu-*.jpg
magick research/examples/images/mapillary/466546434445970.jpg -crop 880x1100+466+400 +repage -resize 1080x1350 -quality 90 "$out/hu-1-c48.jpg"
app() { # name, image, label, circle x, circle y, label side (r or l)
  if [ "$6" = l ]; then bx=$(($4 - 280)); else bx=$(($4 + 50)); fi
  magick "$2" \
    -fill none -stroke '#222' -strokewidth 5 -draw "circle $4,$5 $4,$(($5 - 38))" \
    -stroke none -fill white -draw "roundrectangle $bx,$(($5 - 30)) $(($bx + 230)),$(($5 + 30)) 10,10" \
    -font "$font" -pointsize 30 -fill '#222' -annotate +$(($bx + 15))+$(($5 + 11)) 'asphalt ends' \
    \( -size 1080x80 xc:'#f7f5f0' -font "$font" -pointsize 40 -fill '#333' -gravity west -annotate +30+0 "$3" \) \
    -gravity northwest +swap -append +repage -depth 8 "$out/hu-$1.png"
}
organic=$(mktemp).png
magick $shots/c48/organic-maps-phone-1km.png -crop 1170x1376+0+760 +repage -resize 1080x1270! "$organic"
app 2-google "$p/google-maps.png" 'Google Maps' 540 635 r
app 3-gaia $shots/c48-z14-1080x1270/gaia-gps.png 'Gaia GPS' 540 635 r
app 4-locus "$p/locus.png" 'Locus Map' 540 635 r
app 5-osmand "$p/osmand-desktop-default.png" 'OsmAnd' 540 635 r
app 6-organic "$organic" 'Organic Maps' 830 530 l
rm "$organic"
ls "$out"/hu-*

# 7. Today/Proposed slider at the same spot, from the demo (terrain background, style 4 "dashed casing", z15 = same
# area as the app shots; frames by: node scripts/shots.mjs --spots c48 --styles none,dashed-casing --bgs terrain
# --zooms 15 --portrait --attribution, with the demo served on :8765). Same wipe as scripts/fb-images.mjs.
demo=$shots/c48-demo-z15-portrait
lbl() { echo "drawtext=fontfile=$font:text='$1':fontsize=44:fontcolor=0x222222:box=1:boxcolor=white@0.92:boxborderw=14:x=(w-tw)/2:y=36"; }
ease() { echo "(0.5-0.5*cos(PI*(T-$1)/($2-$1)))"; }
pp="if(lt(T,1.2),1,if(lt(T,2.7),1-$(ease 1.2 2.7),if(lt(T,5.2),0,if(lt(T,6.7),$(ease 5.2 6.7),1))))"
ffmpeg -y -loglevel error -loop 1 -t 7 -framerate 15 -i "$demo/today.png" -loop 1 -t 7 -framerate 15 -i "$demo/proposed.png" \
  -filter_complex "[0:v]scale=864:1080:flags=lanczos,$(lbl Today),format=gbrp[a];[1:v]scale=864:1080:flags=lanczos,$(lbl Proposed),format=gbrp[b];[a][b]blend=all_expr='if(lt(abs(X-W*$pp),3),255,if(lt(X,W*$pp),A,B))',fps=15,split[x][y];[x]palettegen=max_colors=128[pal];[y][pal]paletteuse=dither=bayer:bayer_scale=4" \
  -loop 0 "$out/hu-7-slider.gif"
echo "$out/hu-7-slider.gif"

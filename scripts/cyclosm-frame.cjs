#!/usr/bin/env node
// Render one CyclOSM frame (centre, zoom, size) to PNG with node-mapnik.
// Runs inside CyclOSM's kosmtik:v1 Docker image, from a local clone of
// cyclosm-cartocss-style with an imported database (see research/outreach/issues/1-cyclosm.md):
//   docker compose --profile static run --rm -v <this repo>/scripts:/work -e NODE_PATH=/opt/kosmtik/node_modules \
//     --entrypoint node render /work/cyclosm-frame.cjs <lat> <lon> <zoom> <width> <height> <out.png> [scale]
// Uses MAPNIK_XML and MAPNIK_BASE like scripts/render-tiles.js there.
'use strict';
const mapnik = require('@mapnik/mapnik');

const [lat, lon, zoom, w, h] = process.argv.slice(2, 7).map(Number);
const out = process.argv[7];
const scale = Number(process.argv[8] || 1);

mapnik.register_default_input_plugins();
mapnik.registerFonts('/usr/share/fonts', { recurse: true });

// Web Mercator by hand: Projection.forward() is broken in this Mapnik build.
const R = 6378137;
const mx = lon * Math.PI / 180 * R;
const my = R * Math.log(Math.tan(Math.PI / 4 + lat * Math.PI / 360));
const res = 2 * Math.PI * R / 256 / Math.pow(2, zoom); // metres per CSS pixel
const hw = w / 2 * res, hh = h / 2 * res;

const map = new mapnik.Map(w * scale, h * scale);
map.loadSync(process.env.MAPNIK_XML || '/cyclosm/docker/static/mapnik.xml',
  { strict: false, base: process.env.MAPNIK_BASE || '/cyclosm' });
map.zoomToBox([mx - hw, my - hh, mx + hw, my + hh]);
const img = new mapnik.Image(w * scale, h * scale);
map.render(img, { scale, scale_denominator: 559082264.028 / Math.pow(2, zoom) }, (err, im) => {
  if (err) { console.error(err); process.exit(1); }
  im.encodeSync('png');
  im.save(out, 'png');
  console.log('wrote ' + out);
});

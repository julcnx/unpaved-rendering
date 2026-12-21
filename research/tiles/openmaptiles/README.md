# Cost of keeping surface from zoom 7

Compared [Planetiler 0.11.2](https://github.com/onthegomap/planetiler/releases/tag/v0.11.2)
with the same OpenMapTiles profile after changing the road surface minimum zoom
from 12 to 7. No change to road visibility, surface classification or merging rules.
This tests Planetiler, not the PostGIS implementation.

Inputs were Geofabrik extracts of Namibia, Bolivia and Alberta from 2026-12-08
at 21:21:32 UTC, © OpenStreetMap contributors, ODbL.

[Results](results.csv) sum gzip-compressed transportation tile payloads per zoom,
counting each tile coordinate once, before MBTiles deduplication. Feature counts
include fragments repeated across tiles. The last two columns count features
with a surface attribute. Zoom 12 is a control, excluded from the comparison.
The percentage change applies only to transportation. Other layers and archive
overhead are excluded.

## Reproduce

In a fresh directory, copy the three scripts, put the extracts in pbf/ and
download planetiler.jar from the release above. Use JDK 25 and Python with
mapbox-vector-tile installed. The patch overrides one class on the classpath
and leaves the original jar intact. Its byte offsets and method references
are specific to this release.

```sh
set -e
echo 'ef972d7ce4688c182fe05399dbebc877cb23ea38467f91454f61c9d95fb32248  planetiler.jar' | shasum -a 256 -c -
javac -sourcepath . -cp planetiler.jar Roads.java
python3 patch.py
for area in namibia bolivia alberta; do
  for variant in base z7; do
    java -Xmx4g -cp "$variant:.:planetiler.jar" Roads \
      --osm-path="pbf/$area-latest.osm.pbf" --only-layers=transportation \
      --minzoom=7 --maxzoom=12 --output="$area-$variant.mbtiles" \
      --threads=4 --fetch-wikidata=false
  done
done
python3 measure.py namibia bolivia alberta > results.csv
```

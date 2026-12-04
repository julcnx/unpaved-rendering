# How apps grade tracks and unpaved roads

Research for Julien's own renderer, not for the article (todo: "Track grading round"). Step 1, 2026-12-04: the rules read from style code, for the styles whose code or style file is open or public. Step 2, screenshots of closed apps, is still to do.

Scope: `highway=track` and unpaved roads. Paths only where a style mixes them into the same grading.

## The matrix

| App | Tags read on tracks | Levels | Visual channel | Untagged track | Roads graded too? |
|---|---|---|---|---|---|
| OSM Carto | `tracktype`; `access` (pale fill when no) | 5 + ungraded | Dash rhythm, one brown (#996600): grade1 solid, grade2 long dashes, down to grade5 dots | Dash-dot (5,4,2,4) | No: unpaved roads get the grain, no grading |
| OsmAnd (default) | `tracktype`; overlays: `smoothness`, `surface` | 5 + ungraded; overlay 8 | Dash rhythm, one green (#628F59), solid below z14. "Road quality" overlay (off by default): a coloured halo by `smoothness`, 8 colours, from z14 | Dash-dot (5_2_2_2) | Only with the overlays, same 8 colours on roads |
| OsmAnd Motorcycle styles (third-party) | `smoothness`, `tracktype`, `surface`, `mtb:scale`, in that order of priority | 4 + asphalt | Colour, width and dashes together: "piste" (drivable, tan) solid or dashed, "chemin" (rough, green #00bb55) solid or dashed, "sentier" (grey dots) | Drawn as rough ("chemin"), or hidden with the "hide undefined ways" option | Roads: unpaved ones drawn like tracks |
| CyclOSM | `smoothness`, then `tracktype`, then `surface` | 3 + unknown (road, cyclocross, mtb) | Dash rhythm, one dark green (#114021): road solid, cyclocross 5,2, mtb 2,2 | Almost solid (10,1) | Yes, the same 3 levels as a dashed overlay on roads from z14 |
| OpenTopoMap | `tracktype` | 4 | Width, all black: grade1 like a small road (cased), grade2 1.5 px, grade3 and 4 1 px, grade5 dashed 0.9 px | As grade2 (1.5 px solid) | No |
| HOT (Humanitarian) | `smoothness` (bad or worse) | 2 | Short gaps (5,0.5) in the line when `smoothness` is bad or worse | Unpaved fill, dashed | Yes, the same rule on every road |
| Organic Maps | none | 1 | Olive dashes (#635730) from z14 | Same | No |
| Americana | paved or not (OpenMapTiles `surface`) | 2 | Two thin brown lines: dashed, solid when paved | Dashed | No grading; unpaved roads get lighter dashes |
| Stegra | `tracktype` (its own tile field `grade`); paths `mtb:scale` | 5 + ungraded | Colour, two-tone dashes: grade1 blue, grade2 green, grade3 tan, grade4 brown, grade5 red | Grey-green two-tone dashes | No: unpaved roads all get the same grey dashes |
| DMD2 (closed; rules stated by its admin, 2026-12-03) | `smoothness`; `tracktype` likely (D3646 at Namutoni) | 4 + unknown | Colour of the dashes: green when unknown, then yellow, orange, red | Green | Yes, same colours on unpaved roads |

Gaia GPS (closed, 31 sampled roads, [gaia-tracks.json](examples/gaia-tracks.json)) does not grade tracks it draws, but turns tertiary and minor roads into tracks when `smoothness` is very_bad or worse or `4wd_only=yes`: the only style seen reading `4wd_only`.

## Tile schemas set the limit

What a vector style can grade depends on its tiles:

- **OpenMapTiles** (Americana, MapTiler, Stadia): `surface` as paved or unpaved, `mtb_scale`, `access` (no, private). No `tracktype`, no `smoothness`: tracks cannot be graded, which is why Americana has two levels.
- **Stegra**: OpenMapTiles-style tiles from its own server, with a `grade` field added for `tracktype`.
- **Shortbread** (vector.openstreetmap.org): `tracktype` and the full `surface` value, no `smoothness`. The Spirit style does not use them for tracks.
- **OsmAnd maps (.obf)**: `tracktype`, `smoothness`, `surface`, `mtb:scale` and `dirtbike:scale` all kept; `4wd_only` kept for routing only.

## Tags nobody draws

- **`4wd_only`**: no open style reads it. OsmAnd keeps it for routing; Gaia GPS uses it to draw a road as a track.
- **`dirtbike:scale`**: drawn only by OsmAnd, in the "Dirtbike trails" layer of its routes add-on (off by default): any way with `dirtbike:scale` gets a wide coloured line from z13, 0 light green, 1 green, 2 orange, 3 red, 4 purple, 5 maroon, grey when unknown. The OsmAnd Motorcycle styles use it in their routing profile, not in the map.
- **`motorcycle`** access: no style reads it on tracks. OSM Carto reads only plain `access` there (pale fill when no); `motorcar`, `motor_vehicle` and `vehicle` count only on roads.

## What stands out

1. **Two families.** Dash rhythm in one colour for `tracktype` (OSM Carto, OsmAnd, CyclOSM, OpenTopoMap with width) reads as "how firm", and stays calm. Colour scales (DMD2, Stegra, OsmAnd's overlay, the Motorcycle styles) read as "how hard", like ski runs, and stand out more.
2. **Smoothness wins when both are there.** CyclOSM and the Motorcycle styles both take `smoothness` first, then `tracktype`, then `surface`. Nobody does the reverse.
3. **Ungraded tracks get their own look** almost everywhere: a dash-dot (OSM Carto, OsmAnd), a near-solid line (CyclOSM), a separate colour (Stegra grey-green, DMD2 green). Only OpenTopoMap and the Motorcycle styles fold them into a grade.
4. **Few grade roads with the same scale.** CyclOSM, HOT, DMD2 and the OsmAnd overlay do; OSM Carto, Americana and Stegra keep track grading for tracks only.
5. **Levels are 2 to 6**, with 4 the most common once ungraded is counted; 8 only in OsmAnd's optional overlay.

## Sources

Code read on 2026-12-04, shallow clones in `research/work/styles/` (not committed):

- OSM Carto `3bbbf13` (2026-12-03): `style/roads.mss` 1610-1670 (track dashes), `line-widths.yaml` 125 (widths), `functions.sql` 48 (access).
- OsmAnd-resources `c6417ee` (2026-11-26, local checkout): `rendering_styles/default.render.xml` 1235 (track colour), 10717-10740 (track dashes), 10943-10953 (smoothness overlay); `routes.addon.render.xml` 1273-1284 (dirtbike); `obf_creation/rendering_types.xml` 3131 (dirtbike), 7678 (`4wd_only`).
- OsmAnd Motorcycle styles `f0676ed` (2026-09-05, local checkout): `enduro.render.xml` 3798-3990, `legend_EN.md`.
- CyclOSM `844dc7d` (2026-12-01): `views.sql` 150-172 (`surface_type`), `roads.mss` 2517-2545 (roads), 3314-3360 (tracks), `road-colors.mss` 52.
- OpenTopoMap `60c50cb` (2026-01-29): `mapnik/styles-otm/roads-casing.xml` 370-400, `roads-fill.xml`.
- HOT (HDM-CartoCSS) `ff2bb32` (2021-06-16, inactive): `project.yml` 340-366, `roads.mss` 221-252.
- Organic Maps `5ebf4f9` (2026-12-02): `data/styles/default/include/Roads.mapcss` 658-661, 861-872; `light/colors.mapcss` 120.
- Americana `5775d69` (2026-12-03): `src/layer/track.js`, `src/constants/color.js` 89.
- OpenMapTiles `6c11838` (2026-07-29): `layers/transportation/transportation.yaml` 161-214.
- Shortbread: `shortbread.yaml` 195 in the local Spirit checkout `e9f3c1e` (2026-11-27).
- Stegra: public style file `https://stegra.io/stegrarust.json`, read 2026-12-04 (layers `road_service_track_grade1_first` to `grade5_second`, `road_path_mtb_scale_0` to `5`, `road_unpaved`).
- DMD2: its admin's answer in the "DMD Navigation - User Group" on Facebook, 2026-12-03, and Julien's planner screenshot of 2026-12-04 ([dmd2-2026-12-04.png](examples/screenshots/namibia/dmd2-2026-12-04.png)).

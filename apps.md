# App reports

*How OpenStreetMap-based maps draw unpaved roads, November 2026 to January 2027*

<!--
Built into apps/index.html by scripts/build-article.py. Keep it fair and factual: app makers will read their own row.
Sources, code links and screenshots: research/A-providers.md and research/examples/screenshots/.
-->

How each map draws a road that changes from paved to unpaved. Biking Network was checked in December near Walvis Bay and on Namibia C38 and Bolivia RN3 at zoom 15. For OpenFreeMap and OSM Liberty, I checked the style files, inspected the tiles on C38 and RN3 and rendered both Liberty styles at Namutoni. The other web maps were compared on six such roads (Namibia C38, Bolivia RN3, Nepal NH48, Iceland 54, Australia 27, Alberta 40, zoom 15); the phone apps were checked by hand. The proposal and the five styles are in the [article](../).

**Data** says what the map's data or tiles know about the surface, so whether a change is a style change only. **Tracks and paths** says how the map draws `highway=track` and paths, which an Unpaved signal on roads is best kept distinct from; they were compared on seven more views full of them (Thailand and Switzerland, zoom 15 and 14). **Styles that fit** lists the article's five styles (1 grain fill, 2 dashed centre line, 3 dashed fill, 4 dashed casing, 5 dashed fill full width) that look like none of the map's tracks, paths or tunnels; "4 on main roads" means the dashed outline only on red, orange and yellow roads. "To check" means not verified yet; corrections are welcome as a [GitHub issue](https://github.com/julcnx/unpaved-rendering/issues).

## Show it, keep the class

| Map | Open source | Unpaved on main roads | Data | Tracks and paths | Styles that fit | Where to ask |
|---|---|---|---|---|---|---|
| OSM Carto (openstreetmap.org) | yes | Every class from zoom 6: a fine grain in the class colour | Full `surface`; explicit lists of unpaved values, so unknown values such as `laterite` are drawn as paved | Brown dashes, rhythm by `tracktype`; paths salmon dots | 1 (in use) | [GitHub](https://github.com/openstreetmap-carto/openstreetmap-carto/issues) |
| Americana | yes | Every class from zoom 12: lighter dashes of the class colour. On white minor roads the dashes are light grey and barely show below zoom 17 | Paved or unpaved, from OpenMapTiles, only from zoom 12 | Since November 2026: two thin brown dashed lines with no fill (solid when paved); paths not drawn | Any; 5 in use | [GitHub](https://github.com/osm-americana/openstreetmap-americana/issues) |
| DMD2 | no | Every class seen: the class colour as an outline, white inside with coloured dashes, green when the road has no `smoothness`, yellow, orange or red from `bad` to `impassable` (dark inside until November 2026) | Reads `smoothness` for the dash colour; counts `laterite` as unpaved (seen on test roads in its web planner) | Coloured dashes inside the line, like its unpaved roads | 3 in use | [Contact](https://www.dmdnavigation.com/contact/) |
| Stegra | no | Every class: long grey dashes in a band along the middle of the fill, class colour kept around them | Paved or unpaved, in its own OpenMapTiles-style tiles | Two-tone dashes coloured by `tracktype` (blue for grade1 to red for grade5, grey-green when ungraded); paths dark dashes coloured by `mtb:scale` | 3 (in use) | [stegra.io](https://stegra.io) |
| CyclOSM | yes | From zoom 14, primary and below, as cycling surface dashes. `surface=unpaved` is in none of its lists (75% of unpaved km) and trunks get no surface rule | Full `surface` and `smoothness` (explicit lists) | Dark green dashes by bike type; paths teal dots | Its own dashes, in the road colour | [PR #734](https://github.com/cyclosm/cyclosm-cartocss-style/pull/734) (open): adds `unpaved` and trunk, slightly darker dashes |
| Tracestrack Topo | partly | Secondary and below get a dashed centre line. No change on primary C38 or trunk RN3 | A list of unpaved values that includes `laterite`; a value it does not know is drawn as paved (seen on test roads) | Brown dashes; its unpaved minor roads look close to them | 2 already used on secondary roads. Also 1, 3 or 4 on main roads | [Request #77](https://github.com/tracestrack/tracestrack-topo-map/issues/77) |
| cycle.travel | no (built with its maker's open tilemaker and glug) | A dashed dark outline; a secondary keeps its yellow (Canada), a tertiary turns from cream to white on its unpaved section (Switzerland): the European raster database drops the class on unpaved roads, the North American one keeps it, and so do the vector maps of the app (the site will move to them, its maker says). Map data in Europe and North America only | A list of unpaved values: `rock`, `cement` and `asphalt_lanes` drawn as paved (seen on test roads); `tracktype` counts | Brown dashed and dotted lines, no outline; paved tracks drawn as minor roads; paths green dots | 4 in use (tunnels are a pale see-through road with a thin solid outline, no dashes) | [OSM forum](https://community.openstreetmap.org/t/draft-for-feedback-showing-unpaved-roads-on-osm-based-maps-without-losing-the-road-class/150052) |
| iD editor (openstreetmap.org; an editor, not a map for riders) | yes | Every road class, from zoom 16 where it shows data: a dashed outline, class colour kept. Paved stone surfaces (`sett`, `paving_stones`, `bricks`, `wood` and others) get a denser dashed outline | Full `surface` and `tracktype`; a paved whitelist, so unknown values such as `laterite` are drawn as unpaved. On roads `tracktype` can overrule `surface` (`asphalt` with `grade2` drawn as unpaved). `smoothness` is not used | Tracks: tan fill with a light grey dashed outline, rhythm by `tracktype`. Paths: no surface styling | 4 in use, without the tan fill (tunnels are see-through with a solid outline) | [GitHub](https://github.com/openstreetmap/iD/issues) |

## Show it, partly

| Map | Open source | Unpaved on main roads | Data | Tracks and paths | Styles that fit | Where to ask |
|---|---|---|---|---|---|---|
| Biking Network | no | Bike paths keeps the pink main-road colour on both C38 (primary) and RN3 (trunk), adding brown dashes on unpaved sections. Both classes share one colour. Surface replaces it with surface colours. Clean shows no surface change | OpenMapTiles via OpenFreeMap. The Surface legend also distinguishes paving, cobbles and gravel | Clean draws tracks and paths with thin tan dashes. Bike paths adds the same brown dashes to unpaved tracks, paths and roads. Only the roads have a white or pink line underneath. Surface uses thinner lines in the same surface colours | Bike paths looks like 3 on narrow white roads and 2 on wider main roads. Try 1 on Clean to keep roads distinct from tracks | [Maker’s notes](https://github.com/julcnx/unpaved-rendering/issues/1) |
| OsmAnd | yes | Only with the "Road surface" or "Road quality" overlay, off by default, from zoom 14 | Full `surface`, `smoothness` and `tracktype` | Default style: grey-green dashes by `tracktype`; paths dark grey dashes. Off-road style: black dashes on a tan underlay, paths dark red dashes; its "Road surface integrity" option recolours roads by surface, replacing the class colour. The OsmAnd web map uses the OSM Carto style instead | 1, 3, 4 | [GitHub](https://github.com/osmandapp/OsmAnd/issues) ([#9465](https://github.com/osmandapp/OsmAnd/issues/9465), [commented](https://github.com/osmandapp/OsmAnd/issues/9465#issuecomment-7209920065) 2026-11-27) |
| Locus Map | no | Depends on the map theme; not on the LoMaps web map | To check | Web map: thin dark dashes, tracks and paths alike | 1, 3, 4 | [Helpdesk ideas](https://help.locusmap.eu) |

## Show it, lose the class

| Map | Open source | Unpaved on main roads | Data | Tracks and paths | Styles that fit | Where to ask |
|---|---|---|---|---|---|---|
| Humanitarian (HOT) | yes | Every class from zoom 11, but the road takes the residential colour, so an unpaved primary looks like a minor street | Paved whitelist; untagged unclassified and residential roads count as unpaved | Same fill as its unpaved roads, plus dashes; paths dots | Keep the class colour; then 1, 2, or 4 on main roads | None: the repository is archived (read-only, last change 2021), so no new issues; [#104](https://github.com/hotosm/HDM-CartoCSS/issues/104) asked for this in 2014 |
| Ride with GPS | no | Drawn as dashed brown lines, like tracks | Paved or unpaved, from zoom 10; untagged roads and values it does not know, such as `laterite`, count as paved | Two brown dashed lines on a pale fill, like its unpaved roads | 1, 3; 4 on main roads | [Help center](https://support.ridewithgps.com) |
| OsmAnd Motorcycle styles (third-party plugin, not by OsmAnd) | yes | Primary to residential with a gravel or dirt surface drawn like tracks; motorway and trunk never | Full `surface` and `tracktype` | Five colour categories by surface and track type: green dashes for dirt and tracks without a grade, brown for easier ones; paths red dashes. Unpaved roads below trunk take the track colour and width | 1, 3, 4, on the road's own class colour instead of the track look | [GitHub discussion #22](https://github.com/OsmAnd-Rendering/Motorcycle/discussions/22) |
| AdvOSM (Garmin maps) | no: style rules not published (the TYP file can be read from any map) | Every class except service, as one yellow dashed line, so an unpaved trunk looks like an unpaved minor road; its route number shield (T8) still shows. Done for routing: on Garmin the line also sets the travel speed, so unpaved roads get realistic times (51 km/h on a Tanzania test route, against 87 km/h on maps that only add a mark) | `surface`, `smoothness`, `tracktype` and width; warning icons for bad `smoothness`, low `tracktype` grades and narrow roads | Tracks white dashes between grey edges, thinner than roads; closed tracks red dashes; footpaths red dashes | 1, 2, 3, 4 in the class colour | Contact form on [the site](https://rex8475.wixsite.com/advosm) |
| Gaia GPS (Gaia Topo) | no | `surface` is not used. Tertiary, unclassified and residential roads with `smoothness` very_bad or worse, or `4wd_only=yes`, are drawn as tracks; trunk, primary and secondary never. The premium Overland layer shows surfaces | `smoothness` (very_bad or worse) and `4wd_only`, only to turn a minor road into a track | Light brown-yellow fill with a dashed outline; paths dark grey dashes | 1, 3; 4 on main roads | [Community forum](https://help.gaiagps.com/hc/en-us/community/topics) |

## Do not show it

| Map | Open source | Unpaved on main roads | Data | Tracks and paths | Styles that fit | Where to ask |
|---|---|---|---|---|---|---|
| Organic Maps, CoMaps | yes | No | Paved or unpaved, with good or bad, already in the map data (used for routing only) | Olive dashes, the same for every track; paths brown dashes; footways white dashes | 1, 3; 4 below primary (tunnels have a dashed outline) | [GitHub](https://github.com/organicmaps/organicmaps/issues) ([#8485](https://github.com/organicmaps/organicmaps/issues/8485), [commented](https://github.com/organicmaps/organicmaps/issues/8485#issuecomment-7209920458) 2026-11-27) |
| OSMF Shortbread (vector.openstreetmap.org) | yes | No | Full `surface` in the tiles from zoom 11 | None in the Spirit style; thin black dots on osm.org | 1, 3 (tunnels have a dashed outline) | [Spirit PR #93](https://github.com/pnorman/spirit/pull/93) (open) |
| MapTiler (Streets, Outdoor) | no | No | Paved or unpaved, from OpenMapTiles, from zoom 12 | Thin plain lines; tan dashes in the layer on osm.org | 1, 3, 5 | [MapTiler support](https://www.maptiler.com/support/) |
| Komoot | no | No; surfaces only in the route summary | No surface in the map tiles, only `tracktype`; surfaces come from its routing data | Own "Track" category: cream with a brown edge | 1, 2, 3 | [Help center](https://support.komoot.com) |
| Mapy.com (basic map) | no | No | Surface classes for minor ways only (asphalt, hardened road, field track); none on main roads | Thin dark grey dashes | 1, 3, 4 | [Community forum, ideas](https://community.mapy.com/category/4/ideas-for-new-features-nápady-na-nové-vychytávky) |
| Kurviger | no | Only on the planned route, not on the map | To check | Faint thin grey lines | Any | [Forum](https://forum.kurviger.com/t/different-colours-for-sealed-and-unsealed-roads/18588) |
| AllTrails | no | No | Tiles not checked; the map draws `laterite`, `unpaved` and gravel roads alike | Dashed double line; paths grey dots | 1, 3; 4 on main roads | [Help center](https://support.alltrails.com) |
| Maps.me | no | No | To check | Dark olive dashes, the same for every track; paths brown dashes; footways white dashes (as Organic Maps) | 1, 3 | [Help center](https://support.maps.me) |
| Guru Maps | no | No | To check | Brown dashes, no grade difference seen; paths thin light grey dashes | 1, 3, 4 (tunnels not checked) | [Documentation](https://gurumaps.app/docs/intro), support in the app |
| OpenTopoMap | yes | No; surface only on paths | Full `surface` | Thin solid black lines by `tracktype`; paths black dots | 1, 3, 4 | [GitHub](https://github.com/der-stefan/OpenTopoMap/issues) |
| Thunderforest (OpenCycleMap, Transport, Outdoors) | no | No | No surface on roads; `surface` only on paths (Outdoors tiles) | White line with a dashed grey outline (Transport: faint grey lines) | 1, 3; 4 on main roads | [Contact](https://www.thunderforest.com/contact/) |
| Stadia Maps (Alidade Smooth, Outdoors) | no | No | Paved or unpaved, OpenMapTiles-compatible tiles, from zoom 12 | Thin plain lines | Any | [Support](https://docs.stadiamaps.com/support/) |
| Strava | no | No | Paved or unpaved on roads from zoom 12, finer values on tracks; untagged roads and values it does not know, such as `laterite`, get none | Cream with a brown edge; paths dark green dashes | 1, 2, 3 | [Community Hub ideas](https://communityhub.strava.com) |
| CalTopo | no | No | To check | Heavy black dashes; paths red dashes | 1 | [Feature requests](https://help.caltopo.com/hc/en-us/community/topics/4416797631899-Feature-Requests) |
| OpenFreeMap (Liberty, Bright, Positron) | yes | None of the three styles uses the surface field | Paved and unpaved in the same road class on C38 and RN3 at tile zoom 14 | Liberty draws tracks as thin solid lines and paths as white dashes | 2 on Liberty | [Request #31 and Liberty comparison](https://github.com/hyperknot/openfreemap-styles/issues/31) |
| OSM Liberty (upstream) | yes | No change where asphalt meets gravel on C38 | Tested with the same OpenFreeMap tiles | Solid tracks and dashed paths | 2, keeping the road outline continuous | [Request #184 and comparison](https://github.com/maputnik/osm-liberty/issues/184) |
| Protomaps basemap | yes | No | No surface in the tiles: a schema change comes first | Thin plain lines | Any, after a schema change | [Request #654](https://github.com/protomaps/basemaps/issues/654) |

## Where the classifier goes

For open-source maps: where the surface is classified today, and which ready-made version of the paved whitelist fits. All versions pass the same [109 test cases](https://github.com/julcnx/unpaved-rendering/blob/master/research/classifier/test-cases.json).

| Map | Where the surface is classified | Version to use |
|---|---|---|
| OSM Carto | SQL lists in `project.mml` | [SQL](https://github.com/julcnx/unpaved-rendering/blob/master/research/classifier/classify.sql) |
| CyclOSM | SQL in `views.sql` | [SQL](https://github.com/julcnx/unpaved-rendering/blob/master/research/classifier/classify.sql) |
| Humanitarian (HOT) | SQL `CASE` in `project.yml` (repository archived in March 2025) | [SQL](https://github.com/julcnx/unpaved-rendering/blob/master/research/classifier/classify.sql) |
| Any osm2pgsql flex or tilemaker pipeline | Lua import script | [Lua](https://github.com/julcnx/unpaved-rendering/blob/master/research/classifier/classify.lua) |
| OSMF Shortbread (Spirit) | The style itself: tiles carry the raw `surface` | A whitelist expression in the style; [JavaScript](https://github.com/julcnx/unpaved-rendering/blob/master/js/classify.js) as reference |
| Americana, MapTiler, Stadia, OpenFreeMap | Upstream in OpenMapTiles (SQL) and Planetiler (Java) | Whitelist upstream; [SQL](https://github.com/julcnx/unpaved-rendering/blob/master/research/classifier/classify.sql) as reference |
| OsmAnd | Rendering style rules (the map files carry `surface`) | Rules in the rendering style |
| Organic Maps, CoMaps | The map generator already has a paved whitelist | Nothing: style change only |
| iD editor | `osmPavedTags` in `modules/osm/tags.ts` is already a paved whitelist | Nothing for two levels |
| Protomaps | No surface in the tiles | Schema change first |

## Tile schemas

A style can only draw what its tiles carry.

| Schema | Used by | Surface | From zoom |
|---|---|---|---|
| OpenMapTiles | Americana, MapTiler, Stadia, OpenFreeMap | Paved or unpaved | 12 |
| Shortbread | OSMF vector tiles | Full `surface` and `tracktype` | 11 |
| OsmAnd (OBF) | OsmAnd | Full `surface`, `smoothness` and `tracktype` | 13 (`tracktype` from 12) |
| Organic Maps (MWM) | Organic Maps, CoMaps | Paved or unpaved, good or bad | with the road |
| Protomaps | Protomaps basemap | None | |
| Mapbox Streets v8 | Mapbox-based maps | Paved or unpaved, where OSM has it | not documented |

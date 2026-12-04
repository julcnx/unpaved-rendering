# Facebook post (Horizons Unlimited group)

Draft, 2026-12-01, rewritten from the wall post ([post.md](post.md)) for a global overland audience. Post fresh, not shared from the wall. Facebook ranks posts with both images and a link lower, so **no link in the post**: put it in the first comment, right after posting.

Famous roads checked first (Pamir Highway, Carretera Austral, Dempster, Ruta 40, Road of Bones): the data supports none of them. Tajikistan and Russia are not in the stats, Canada is on hold, and Chile and Argentina only have country totals, no per-road figures or app screenshots. Country figures instead, one per continent (Julien, 2026-12-01: not two from the same continent): Bolivia, Mongolia, Namibia ([key-numbers.md](../../research/stats/key-numbers.md)).

Apps named: the ones HU riders use, per Julien (2026-12-01): Gaia GPS, Locus Map, Maps.me, OsmAnd. Results in [A-providers.md](../../research/A-providers.md): Gaia Topo no split (app and web); Locus no split on the LoMaps web map, in the app it depends on the theme (Voluntary shows surfaces); Maps.me no split (phone, 2026-11-09); OsmAnd no split on the default map, surface overlay off by default. Google Maps added as image 2 (Julien, 2026-12-01): it draws its own data and the proposal cannot change it, but it is the app most readers use; same line both sides at the C48. Kurviger and Calimoto checked by Julien at the C48 (2026-12-01): one solid line on both sides in each; left out of the images. Figures kept: Bolivia, Mongolia, Namibia (Julien).

## Text

**Map myth: a solid line means tarmac. My proposal to fix it is ready.**

It started on the Pai to Wiang Haeng route in northern Thailand, where map apps draw dirt and gravel as a confident solid line.

Turns out it's not only a Thailand problem. I contribute to the OpenStreetMap ecosystem, so I checked the data: across 20 million km of roads in 54 countries, at least a quarter of the length is unpaved. That includes 58% of primary roads in Bolivia, 61% of secondary roads in Mongolia and 95% of secondary roads in Namibia. Mappers already tagged it in OpenStreetMap, the free map database most apps are built on. Most of them just don't show it.

The first three images show one spot: the C48 near Bagani in Namibia. The asphalt ends and 19 km of gravel begin. Google Maps, Gaia GPS, Locus Map, OsmAnd, Organic Maps and Kurviger draw it all as one solid line, and Maps.me doesn't show the difference either.

On a bike, that matters. Many unpaved main roads are fine on road tyres, but some, especially the small links between villages, can be in very rough condition. You want to know before you commit to the route.

The proposal is called Mind the Surface (link in the first comment). The idea: keep each road's colour and add a simple pattern, like dashes, on the unpaved parts. It comes with data, mockups, a live demo and a review of about 30 apps. I'm now sending it to app makers one by one.

👉 Where has the map lied to you? Share the road, and the spot where the tarmac ran out if you remember it.
👉 Know someone who works on a map or navigation app? Please pass it on.

## First comment

The full proposal, with the data, mockups and live demo: https://julcnx.github.io/unpaved-rendering

## Prepared reply: "DMD2 does it"

DMD2 left out of the post (2026-12-01): in the planner today the C48 is solid, and the dashes seen on 2026-11-09 are gone everywhere (paid or removed, asked in their group; answered 2026-12-03: a temporary glitch, now fixed, so the reply below is out of date, see [research/outreach/issues/11-dmd2.md](../../research/outreach/issues/11-dmd2.md)). If someone comments that DMD2 shows it:

Good point, DMD2 is one of the few that marked gravel with dashes, and it's the kind of thing I'm asking other apps for. But on this road the DMD2 planner shows one solid line too, at least for me today, and a few weeks ago I saw the dashes on other roads. Has it changed, or is it in the paid version now? DMD2 users, what do you see at -18.12805, 21.64435?

## Photos

All at the same spot, the C48 near Bagani (-18.12805, 21.64435; [transitions.md](../../research/examples/transitions.md)). Namutoni dropped (2026-12-01): motorcycles are not allowed in Etosha. The asphalt end is still there on Google satellite (2026, checked by Julien). Mohembo not mentioned in the text (Julien, 2026-12-01). Upload in this order. Rendered by `sh scripts/fb-hu-apps.sh` (the screenshot commands are in the script).

Five images, so Facebook shows them all in the feed without a "+N" tile: one road, every app, the fix, the world, the numbers.

1. [hu-1-c48.jpg](hu-1-c48.jpg): one frame where the asphalt ends and the gravel starts. Caption: "C48 near Bagani, Namibia: the asphalt ends here, 19 km of gravel ahead. Photo: tallguy, Mapillary, 2017, CC BY-SA 4.0." ([Mapillary 466546434445970](https://www.mapillary.com/app/?pKey=466546434445970))
2. [hu-2-apps.png](hu-2-apps.png): the same spot in six apps at the same scale, the asphalt end circled: Google Maps (own data), Gaia GPS, Locus Map (LoMaps web), OsmAnd (default map), Organic Maps (Julien's iPhone, slightly closer), Kurviger. Caption: "The same spot in six apps. The asphalt ends in the circle. Can you see it anywhere? Map data © OpenStreetMap contributors (Google: own data)."
3. [hu-3-slider.gif](hu-3-slider.gif): Today/Proposed wipe at the same spot and scale (demo, style 4 dashed casing). Caption: "The fix: same map, same colours, and a dashed edge where the tarmac ends. © OpenStreetMap contributors."
4. [hu-4-photos.png](hu-4-photos.png): main roads tagged unpaved in 12 countries. Caption: "It's not just Namibia: main roads tagged unpaved, from Morocco to Kyrgyzstan to Bolivia. Photos: Mapillary contributors (names on the images), CC BY-SA 4.0."
5. [hu-5-table.png](hu-5-table.png): share of each road class unpaved, 11 countries and Denmark. Caption: "How much of each road class is unpaved. Untagged roads counted as paved, so these are minimums. Source: OpenStreetMap, November 2026."

All images portrait 1080x1350 (4:5) for phones, rendered by `sh scripts/fb-hu-apps.sh`.

Figures: [research/stats/report.md](../../research/stats/report.md) (all km, untagged counted as paved, so minimums), November 2026.

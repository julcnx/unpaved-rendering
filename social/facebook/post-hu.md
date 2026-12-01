# Facebook post (Horizons Unlimited group)

Draft, 2026-12-01, rewritten from the wall post ([post.md](post.md)) for a global overland audience. Post fresh, not shared from the wall. Facebook ranks posts with both images and a link lower, so **no link in the post**: put it in the first comment, right after posting.

Famous roads checked first (Pamir Highway, Carretera Austral, Dempster, Ruta 40, Road of Bones): the data supports none of them. Tajikistan and Russia are not in the stats, Canada is on hold, and Chile and Argentina only have country totals, no per-road figures or app screenshots. So the Gabon and Namibia figures stay.

Apps named: the ones common among overland riders (assumption, no HU data in the workspace): OsmAnd, Organic Maps / Maps.me, Gaia GPS, plus DMD2 as one that already shows it ([A-providers.md](../../research/A-providers.md)). Komoot dropped (more cyclists and hikers). Google Maps left out: it draws its own data, not checked, and this proposal cannot change it.

## Text

**Map myth: a solid line means tarmac. My proposal to fix it is ready.**

It started on the Pai to Wiang Haeng route in northern Thailand, where map apps draw dirt and gravel as a confident solid line.

Turns out it's not a Thai problem. Across 20 million km of roads in 54 countries, at least a quarter of the length is unpaved. That includes 87% of primary roads in Gabon and 95% of secondary roads in Namibia. Mappers already tagged it. Most apps just don't show it.

The photos show one spot: the C38 at Namutoni, by Etosha in Namibia. Tarmac, then gravel. OsmAnd and Gaia GPS draw both sides as the same orange line. Organic Maps and Maps.me don't show the difference either. A few apps, like DMD2, already do.

The proposal is called Mind the Surface. The idea: keep each road's colour and add a simple pattern, like dashes, on the unpaved parts. It comes with data, mockups, a live demo and a review of about 30 apps. I'm now sending it to app makers one by one.

👉 Where has the map lied to you? Share the road, and the spot where the tarmac ran out if you remember it.
👉 Know someone who works on a map or navigation app? Please pass the proposal on. Link in the first comment.

## First comment

The full proposal, with the data, mockups and live demo: https://julcnx.github.io/unpaved-rendering

## Photos

Same spot in all three, so they read as one story. Upload in this order.

1. [research/examples/images/sheets/transitions/11.jpg](../../research/examples/images/sheets/transitions/11.jpg): the C38 on the ground, asphalt then gravel. Crop off the "11 C38 paved/unpaved" labels before posting. Caption: "C38 at Namutoni, Namibia: where the tarmac ends. Photos: Mapillary contributors, CC BY-SA 4.0." (Mapillary images [paved side](https://www.mapillary.com/app/?pKey=319565122947004) and [gravel side](https://www.mapillary.com/app/?pKey=684848622263848): add the uploader's name from there.)
2. [hu-apps.png](hu-apps.png): the same junction in OsmAnd (default map, no surface overlay) and Gaia GPS (Gaia Topo), the C38 one solid orange line on both sides in each. Rendered by `sh scripts/fb-hu-apps.sh` from the 2026-11-09 screenshots. Caption: "The same spot in OsmAnd and Gaia GPS. Can you tell which side is gravel? © OpenStreetMap contributors." Optional: a phone screenshot of Organic Maps or Maps.me at the same point (`geo:-18.81068,16.9415?z=15`) as a fourth image.
3. [2-slider.gif](2-slider.gif): the Today/Proposed wipe, also at Namutoni. Caption: "Same map, same colours. The dashed edge just tells you where the tarmac ends. © OpenStreetMap contributors."

Figures: [research/stats/report.md](../../research/stats/report.md) (all km, untagged counted as paved, so minimums), November 2026. Spot: [screenshot-locations.md](../../research/examples/screenshot-locations.md#1-africa-namibia-c38-near-etosha-asphalt-to-gravel).

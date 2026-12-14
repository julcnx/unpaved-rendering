# LinkedIn post

Draft, 2026-12-14. Same voice and layout as Julien's previous LinkedIn post (Strava Heatmap extension, early December 2026): first person, short paragraphs, "Why it matters", bullets, a skills line, the freelance line, links in the first comment, four hashtags. Audience: people in maps, mobility, outdoor and logistics products, plus recruiters and clients, not only OSM mappers.

Figures from [key-numbers.md](../../research/stats/key-numbers.md), one country per continent: Bolivia, Mongolia, Namibia.

## Text

Most map apps draw a gravel road exactly like a motorway-grade asphalt one. I spent the last few weeks on a proposal to fix that.

Why it matters: in large parts of the world, the main road between two towns is dirt or gravel. A rental car, a delivery van or a cyclist on road tyres finds out on the ground, because the map shows one solid line.

I checked the OpenStreetMap data, the free map database most of these apps are built on: across 20 million km of roads in 54 countries, at least a quarter is unpaved. That includes 58% of primary roads in Bolivia, 61% of secondary roads in Mongolia and 95% of secondary roads in Namibia. Mappers already tagged it. Most apps just don't show it.

The proposal, Mind the Surface: keep each road's colour and add one subtle signal, like dashes, on the unpaved parts.

• Data analysis of 54 countries, checked against official statistics and street-level photos
• Five map styles, a reader test with real users, and a redesign based on what they missed
• A live demo, a ready-made classifier (Lua, SQL, JavaScript) and a review of about 30 apps
• First results: one app maker has already applied it, and a change is under review for CyclOSM

It's a side project, but it brings together what I enjoy most: data, maps and UI that makes complex information easy to read.

If you work on maps, outdoor or mobility products, I'm available for short freelance frontend and UX projects from January 2027.

Links in the comments 👇

#OpenStreetMap #DataVisualization #Cartography #UX

## First comment

The full proposal, with the data, mockups and live demo: https://julcnx.github.io/unpaved-rendering
App reports, where each map stands: https://julcnx.github.io/unpaved-rendering/apps/

## Images

Reuse the Facebook images in [social/facebook/](../facebook/), in this order (1080 px wide, portrait):

1. `3-apps.png`: one road in Namibia in six apps (the problem, as the cover)
2. `1-photos.png`: main roads, all unpaved
3. `4-table.png`: share of each road class tagged unpaved
4. `5-styles.png`: the five styles tested

`2-slider.gif` (Today/Proposed): LinkedIn may not animate a GIF inside a multi-image post. Leave it out, or post it alone as a reply in the comments.

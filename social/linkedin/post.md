# LinkedIn post

Draft, 2026-12-14. Same voice and layout as Julien's previous LinkedIn post (Strava Heatmap extension, early December 2026): first person, short paragraphs, bullets, a skills line, a soft closing invitation (no "available for work": the previous post had it; no small numbers such as the reader count), links in the first comment, four hashtags. Audience: a professional showcase of Julien's work (data analysis, design, UX research, frontend), for possible clients in maps, mobility and outdoor products; the cause comes second.

Figures from [key-numbers.md](../../research/stats/key-numbers.md), one country per continent: Bolivia, Mongolia, Namibia.

## Text

Most map apps draw a gravel road exactly like an asphalt one. This year I designed, built and tested a fix: Mind the Surface.

Across 20 million km of roads in 54 countries, at least a quarter is unpaved: 58% of primary roads in Bolivia, 61% of secondary roads in Mongolia, 95% of secondary roads in Namibia. The data is already in OpenStreetMap. The apps don't show it.

What I built, end to end:

• Data analysis: a pipeline that classifies every road in 54 countries, validated against official statistics and street-level photos
• Design: five map styles that keep each road's usual colour and add one subtle unpaved signal
• UX research: a reader test showed that people missed more than half of the unpaved main roads, so I reworked the styles around that finding
• Frontend: an interactive demo with its own canvas map renderer, to compare the styles on real roads
• Engineering: a classifier in Lua, SQL and JavaScript with shared tests, so any map can adopt it
• Market review: about 30 map and navigation apps assessed, and changes proposed to the open-source ones

First result: a change based on it is under review for CyclOSM, a popular cycling map.

This is the kind of work I enjoy most: turning a large dataset into a clear visual answer, then testing it with real users.

If you're building a map, outdoor or mobility product and want a second pair of eyes on how it shows data, I'm happy to talk.

Links in the comments 👇

#OpenStreetMap #DataVisualization #UXResearch #Frontend

## First comment

The full proposal, with the data, mockups and live demo: https://julcnx.github.io/unpaved-rendering
App reports, where each map stands: https://julcnx.github.io/unpaved-rendering/apps/

## Images

In this folder, 1080 x 1350 (4:5), re-rendered 2026-12-14 from the current article (styles after the 2026-12-07 fixes, Stegra in the app figure): `node scripts/fb-images.mjs` (writes to social/facebook/; the Facebook files were restored to the posted versions), then each centred on a 1080 x 1350 canvas in the page colour #faf8f4, scaled down only when taller. Posted 2026-12-14 with `2-styles.png` first: LinkedIn shows the first image large in a narrower frame (about 2:3), which cut the sheet's left edge and showed its blank band. `0-before-after.png` (Today above, Proposed below, Namutoni, from article/img/slider-*.jpg; labels centred so a 2:3 crop keeps them) made the same day as the better first image for a repost.

Reposted 2026-12-14 with 4 images: `0-before-after.png`, `2-styles.png`, `1-apps.png`, `3-table.png` (LinkedIn shows 4 tiles, a 5th becomes "+1"; photos dropped as the only image not of Julien's own work).

Original order:

1. `1-apps.png`: one road in Namibia in six apps (the problem, matches the hook; fills the frame, so the cover)
2. `2-styles.png`: the five styles designed (wide, so blank space above and below)
3. `3-table.png`: share of each road class tagged unpaved (the analysis)
4. `4-photos.png`: main roads, all unpaved (the validation)

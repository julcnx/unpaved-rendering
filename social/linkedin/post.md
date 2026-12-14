# LinkedIn post

Draft, 2026-12-14. Same voice and layout as Julien's previous LinkedIn post (Strava Heatmap extension, early December 2026): first person, short paragraphs, bullets, a skills line, a soft closing invitation (no "available for work": the previous post had it; no small numbers such as the reader count), links in the first comment, four hashtags. Audience: a professional showcase of Julien's work (data analysis, design, UX research, frontend), for possible clients in maps, mobility and outdoor products; the cause comes second.

Figures from [key-numbers.md](../../research/stats/key-numbers.md), one country per continent: Bolivia, Mongolia, Namibia.

## Text

Over the past weeks I designed, built and tested a proposal for how map apps should show unpaved roads. It's called Mind the Surface.

The problem: most map apps draw a gravel main road exactly like an asphalt one. Yet across 20 million km of roads in 54 countries, at least a quarter is unpaved: 58% of primary roads in Bolivia, 61% of secondary roads in Mongolia, 95% of secondary roads in Namibia. The data is already in OpenStreetMap. The apps don't show it.

What I built, end to end:

• Data analysis: a pipeline that classifies every road in 54 countries, validated against official statistics and street-level photos
• Design: five map styles that keep each road's class colour and add one subtle Unpaved signal
• UX research: a reader test showed that people missed more than half of the unpaved main roads, so I reworked the styles around that finding
• Frontend: an interactive demo with its own canvas map renderer, to compare the styles on real roads
• A classifier in Lua, SQL and JavaScript with shared tests, so any map can adopt it
• A review of about 30 map and navigation apps, and changes proposed to the open-source ones

First result: a change based on it is under review for CyclOSM, a popular cycling map.

This is the kind of work I enjoy most: turning a large dataset into a clear visual answer, then testing it with real users.

If you're building a map, outdoor or mobility product and want a second pair of eyes on how it shows data, I'm happy to talk.

Links in the comments 👇

#OpenStreetMap #DataVisualization #UXResearch #Frontend

## First comment

The full proposal, with the data, mockups and live demo: https://julcnx.github.io/unpaved-rendering
App reports, where each map stands: https://julcnx.github.io/unpaved-rendering/apps/

## Images

Reuse the Facebook images in [social/facebook/](../facebook/), in this order (1080 px wide, portrait):

1. `5-styles.png`: the five styles designed (the work, as the cover)
2. `3-apps.png`: one road in Namibia in six apps (the problem)
3. `4-table.png`: share of each road class tagged unpaved (the analysis)
4. `1-photos.png`: main roads, all unpaved (the validation)

`2-slider.gif` (Today/Proposed): LinkedIn may not animate a GIF inside a multi-image post. Leave it out, or post it alone as a reply in the comments.

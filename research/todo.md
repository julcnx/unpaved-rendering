# To do

Updated 2026-11-30 (Cambodia dbst: 7 ways retagged, other 15 ready to upload; Facebook post live, MotoMozo app adopting the proposal; CyclOSM and OpenMapTiles texts cut short; Facebook post drafted with images; gdt replied on OsmAnd #9465, answered; OsmAnd #9465 and Organic Maps #8485 commented 2026-11-27; Spirit PR #93 reworked and rendered; link preview card redone with the title; forum, wiki and PR 717 last checked online on 2026-11-22). Only what is still open. Settled decisions are in [decisions.md](decisions.md); finished work is in the task files (A to D), [LOG.md](../LOG.md), [outreach/](outreach/) and git history. The OsmAnd style (Overland) has its own repo and todo, osmand-overland.

## Next, in this order

1. **CyclOSM** ([1-cyclosm.md](outreach/issues/1-cyclosm.md)): local render first. **OpenMapTiles** ([4-openmaptiles.md](outreach/issues/4-openmaptiles.md)): size test first, or post as is (the text offers to measure). Both texts checked against upstream 2026-11-27: still accurate, nothing changed in the code they cite.
2. **Wiki page, diary entry, Facebook post** (under Article, wiki and posts).

## Waiting on feedback

- **OsmAnd #9465 and Organic Maps #8485**: commented 2026-11-27 ([OsmAnd](https://github.com/osmandapp/OsmAnd/issues/9465#issuecomment-7209920065), [Organic Maps](https://github.com/organicmaps/organicmaps/issues/8485#issuecomment-7209920458)), checked against the final styles first; the OsmAnd image is linked from the repo (commit 7310548). Both offer a PR for the default style if the maintainers agree. **OsmAnd:** gdt replied 2026-11-27 (two comments): agrees on substance (paved road, unpaved road, track as three things; dashed casing) but called our comment "too much AI text that I didn't read". Short reply posted 2026-11-28 ([comment](https://github.com/osmandapp/OsmAnd/issues/9465#issuecomment-7233634360), text in [2-osmand.md](outreach/issues/2-osmand.md#replies)). Still no OsmAnd team reply. CyclOSM and OpenMapTiles drafts cut to about 100 and 130 words on 2026-11-28 (rule for all GitHub texts: concise, key details only, a link to the article when the issue comes from it, as in the CyclOSM and OpenMapTiles drafts). For CoMaps, the same text later as a new issue on Codeberg, adapted.
- **Spirit PR #93** ([pnorman/spirit#93](https://github.com/pnorman/spirit/pull/93)): pushed and commented 2026-11-27 ([comment](https://github.com/pnorman/spirit/pull/93#issuecomment-7209660026), figures hosted in [outreach/spirit-pr93/](outreach/spirit-pr93/)); waiting for the maintainer. Retitled "Unpaved roads: dashes inside the fill" the same day.
- **Forum thread** ([150052](https://community.openstreetmap.org/t/draft-for-feedback-showing-unpaved-roads-on-osm-based-maps-without-losing-the-road-class/150052)): round over (Julien, 2026-11-22); last posts are our replies #14 and #15 of 2026-11-16, answer only if someone writes. Americana's [PR 717](https://github.com/osm-americana/openstreetmap-americana/pull/717) merged 2026-11-23: tracks as double dashed lines (solid when `surface=paved`); checked 2026-11-24 ([A-providers](A-providers.md), style 5 note): tracks and unpaved roads stay distinct, but the grey dashes on white minor roads barely show below z17. Americana request drafted 2026-11-28, not posted: [outreach/issues/10-americana.md](outreach/issues/10-americana.md) (darker, warmer dash on white roads; today 1.6:1 contrast). Mock-ups 2026-11-28 by `node scripts/americana-dash.mjs` (live style, dash colour swapped in the page): [Karon](examples/screenshots/americana-dash/karon-grid.png) and [Iowa gravel grid](examples/screenshots/americana-dash/iowa-grid.png), today vs tan `hsl(35, 40%, 65%)` vs grey `hsl(0, 0%, 60%)`. Tan picked (Julien, 2026-11-28): same hue as tracks says unpaved, white fill and casing keep it a road; grey only as fallback if maintainers want neutral. Draft now uses the Iowa example (W Avenue, way 15833248) and [iowa-issue-grid.png](examples/screenshots/americana-dash/iowa-issue-grid.png) (today vs tan).
- **Bot proposals** `cement` → `concrete`, `brick` → `bricks` ([outreach/bot-cement-brick.md](outreach/bot-cement-brick.md)): **waiting for comments.** Merged topic posted 2026-11-23: https://community.openstreetmap.org/t/proposed-bot-edits-surface-cement-to-concrete-and-surface-brick-to-bricks-on-highways-worldwide-recurring/150534 (Mateusz pinged; he OK'd the pages in [post 15](https://community.openstreetmap.org/t/proposed-bot-edit-automatic-replacement-of-surface-values-where-it-is-safe/105361/15)). Both wiki pages have the topic as `discussion_url` and in Discussion, link posted in 105361 (post 16). Replies: post 2 jimkats OK for Greece, noted iD still offers `cement` (reply drafted 2026-11-24). Next: answer comments; Mateusz runs only after an explicit OK in the topic, not silence; then an id-tagging-schema issue to deprecate both values (iD offers them), and see whether `chipseal` can be found there by "DBST", "BST" or "surface dressing".
- **Local values** `dbst`, `ottaseal`, `Blacktopped` ([outreach/local-values-mappers.md](outreach/local-values-mappers.md#answers)): 4 of 18 mappers answered on 2026-11-19, all retagged (check for new answers). 2026-11-30: no answer from the 4 other Cambodian mappers; 7 ways in their changesets retagged by Julien the same day ([answers](outreach/local-values-mappers.md#answers)); follow-up comments posted. The other 15 `dbst`-family ways (thebMeta's and Somony's other changesets, found with Postpass): 3 retag files ready, **Julien uploads**. Left after that: Somony's 2 mixed values need a split, not a retag. `ottaseal` and `Blacktopped` only with an answer. [Nepal topic](https://community.openstreetmap.org/t/surface-values-ottaseal-and-blacktopped-in-nepal/150053): no reply. 2026-11-26: adiatmad (on Bimalpokhrel's changeset) suggests the [Map Kathmandu Facebook group](https://www.facebook.com/groups/mapkathmandu): thanks posted on the changeset; Facebook post posted by Julien 2026-11-27, no answer yet (checked 2026-11-28).
- **AdvOSM** ([outreach/advosm.md](outreach/advosm.md)): nothing came out of the meeting planned for 2026-11-18 (Julien, 2026-11-28). Closed.

## Styles and demo

- Open points from the mockup review (LOG.md): style 5 in towns and on short ways, white caramel dash against orange, yellow Off-road hue, dark mode steps.
- Zoom behaviour: where each style starts working, and how it looks on thin roads.
- Demo: refetch the spot data with way ids (postponed while Overpass is off, decision 11).

## Article, wiki and posts

- App reports page, checked 2026-11-24 before the requests: Americana tracks and faint white-road dashes, DMD2 contact link, 109 test cases, OsmAnd surface zoom 13, cycle.travel A0 row done. cycle.travel tunnels checked by hand: no dashes, no collision.
- OsmAnd Motorcycle styles marked as a third-party plugin in the App reports row and the app figure label too (2026-11-27; article text and caption already said so). Kept in the article on purpose, Overland stays unnamed until it is ready (decision 18).
- Legend or wiki text: one line saying broken pavement is drawn as Unpaved on purpose (decision 15). Support if asked: Gaia GPS does the same (30 of 31 sampled paved minor roads with `smoothness` very_bad or worse drawn as tracks).
- Link preview card (og:image) redone 2026-11-27 as the article header and hero (title, Komoot map, pins A and B, both photos): [article/og.html](../article/og.html), rendered by `node scripts/og-image.mjs` into [article/img/og.jpg](../article/img/og.jpg). Once pushed, check it in the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/) (Scrape Again clears the old cached image).
- **Facebook post** drafted 2026-11-28 with 5 portrait images (photos, Today/Proposed GIF, apps, table, styles) and captions: [social/facebook/post.md](../social/facebook/post.md), images by `node scripts/fb-images.mjs`. Posted on his wall 2026-11-29 (links to the article, not the diary). 2026-11-30: Moritz Moto (building the MotoMozo app, own tiles for Thailand) applied the proposal to his tiles and now sees paved/unpaved differences he hadn't seen before; reply drafted (thanks, ask how the roads look on the ground, keep posted on MotoMozo). Left: follow up on his answer. HU group version drafted: [post-hu.md](../social/facebook/post-hu.md), to post fresh on Tuesday evening 2026-12-01 (his Kyrgyzstan post did well at that time); laterite as a separate HU post a couple of weeks later. Optional: a survey detail (number of readers, or one change it led to) in the text.
- A short OSM wiki page for the tag mapping only, linking to the repo; an OSM diary entry.

## Research left

- Contacts for the late-added countries (B).
- Wiki table and sample countries (C).
- Western contrast countries: is `surface=unpaved` used there for roads a city car can drive?

## Outreach (drafts only, send nothing)

- **Spirit PR #93**: done, see Waiting on feedback. Optional separate upstream issues: dead glyph URL (blank map), `tracktype = object.tags.oneway` in `roads.lua`.
- **Issue drafts**, one per provider, adapted to its current rendering and tile schema, using the per-provider table of styles to avoid under A0. Open apps first (Organic Maps, OsmAnd, Americana), issue before PR, small first PR. A3 order: CyclOSM, OsmAnd #9465, Organic Maps #8485, OpenMapTiles whitelist, Kurviger forum, Tracestrack.
- **Commercial apps** through support or product teams: Komoot, Gaia GPS, Guru Maps, Ride with GPS and the others.
  - Ride with GPS (request #296036): developers queuing `laterite` as unpaved; tiles still `paved` on 2026-11-23 (built 2026-11-19). Recheck tile `rwgps/14/12720/7267` with `research/tiles/tile-match.mjs` (spot A).
- **Allies**: HOT, local mapping communities, the laterite-discussion contacts.

## Low priority

- Dark mode: a variant per style, the style 4 tan fill (decision 16) and the primary that looks brown in the demo (LOG.md).
- Track rows for the remaining phone-only apps; closed apps can wait for the support contacts above. Track shots: [examples/track-spots.md](examples/track-spots.md), `examples/screenshots/track-<view>/` (local only).
- Paved `highway=track` (`tracktype=grade1` or a paved surface) drawn as a continuous line in styles 1 to 5, matching the track rhythms now used by the centre line (OSM Carto already draws grade1 solid). For the future-work section, after the road classes.
- **GmapTool** (gmaptool.eu Garmin maps): A0 row lacks secondary and tertiary, the current TYP (not published; read it from an IMG or ask AdvOSM) and tracks.

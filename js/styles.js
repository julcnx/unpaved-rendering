// Road palettes and the unpaved styles. Each style is one small function that says how to draw
// one road: its casing, its fill, and optional overlays. The map draws all casings first, then
// all fills, then the overlays, so crossings look right.
import { GRAIN_D } from './grain.js';
import SPEC from './style-spec.js';

// Light palette and style values: from the osm-wiki mockups (js/style-spec.js, synced by scripts/sync-styles.mjs).
// Per class: fill and casing (OSM Carto), grain background and dots, dash colour. Dark mode: our own darker variants.
const { motorway, trunk, primary, secondary, minor } = SPEC.classes;
const S = SPEC.styles;
// Dashed casing: a darker outline where the normal casing is too close to the fill (red, orange, white).
// On the darker Off-road fill the outline and the centre line are darker too (offGapCasing, offLine), so they keep their contrast.
// unpavedFill: the darker fill of Unpaved roads in the dashed casing, light tan on white roads (light mode only).
// main: a main road (SPEC.mainRoads), drawn with the stronger mark of each style's `main` block; mainLine, mainDash and
// mainFullDash: its centre line and dash colours in the dashed fill and the full width, [Unpaved, Off-road]; lowMain: its
// low-zoom tints. Dark mode takes these colours from SPEC.dark.main.
// dirt, dirtDots (solid dirt, class dots): [Unpaved, Off-road].
const DD = S['dirt-dots'];
const dirtCore = (key) => ({ dirtCore: key === 'minor' ? DD.lowCoreMinor : DD.lowCore });
const dirtLight = (key) => ({ ...dirtCore(key), dirt: [DD.unpaved, DD.offroad], dirtDots: [DD.dots[key], DD.dots[key]] });
const dirtDark = (key) => ({ ...dirtCore(key), dirt: [DD.dark.unpaved, DD.dark.offroad], dirtDots: [DD.dots[key], DD.dark.offDots[key]] });
const isMain = (key) => SPEC.mainRoads?.includes(key) ?? false;
const pair = (m, key) => [m.dash[key], m.offDash[key]];
const mainOf = (key, m) => isMain(key) && { main: true, mainLine: [m['centre-line'].color, m['centre-line'].offColor],
  mainDash: pair(m['dashed-fill'], key), mainFullGap: m['dashed-fill-full'].gap?.[key], mainFullDash: pair(m['dashed-fill-full'], key), lowMain: [m.lowZoom.unpaved[key], m.lowZoom.offroad[key]] };
const LIGHT_MAIN = { lowZoom: SPEC.lowZoom.main, 'centre-line': S['centre-line'].main, 'dashed-fill': S['dashed-fill'].main, 'dashed-fill-full': S['dashed-fill-full'].main };
const withGapCasing = (key, c) => ({ ...c, gapCasing: S['dashed-casing'].casing[key], offGapCasing: S['dashed-casing'].offCasing[key], offLine: S['centre-line'].offColor, unpavedFill: S['dashed-casing'].unpavedFill?.[key], ...dirtLight(key),
  ...mainOf(key, LIGHT_MAIN) });
const LIGHT = {
  motorway: withGapCasing('motorway', motorway), trunk: withGapCasing('trunk', trunk), primary: withGapCasing('primary', primary),
  secondary: withGapCasing('secondary', secondary), minor: withGapCasing('minor', minor),
  brown: S['centre-line'].color,
};
// Dark palette from the mockups too (SPEC.dark): on a dark map Off-road is the lighter step; the dashed outline uses the
// class casing, already lighter than the fill.
const DARK = {
  ...Object.fromEntries(Object.entries(SPEC.dark.classes).map(([k, c]) => [k, { ...c, gapCasing: c.casing, offGapCasing: SPEC.dark.offCasing[k], offLine: SPEC.dark.centreLineOff, ...dirtDark(k), ...mainOf(k, SPEC.dark.main) }])),
  brown: SPEC.dark.centreLine,
};
export const palette = (dark) => (dark ? DARK : LIGHT);

// highway=* to palette class, and fill width in px at z15 (close to OSM Carto).
const ROAD = {
  motorway: ['motorway', 10], trunk: ['trunk', 10], primary: ['primary', 10], secondary: ['secondary', 9],
  tertiary: ['minor', 8], unclassified: ['minor', 6], residential: ['minor', 6], living_street: ['minor', 5],
  road: ['minor', 5], service: ['minor', 3.5],
};
export const roadInfo = (highway) => ROAD[highway?.replace(/_link$/, '')] ?? null;
export const RANK = ['service', 'road', 'living_street', 'residential', 'unclassified', 'tertiary', 'secondary', 'primary', 'trunk', 'motorway'];
export const LOW_BELOW = SPEC.lowZoom.below; // px of fill width under which every style is a plain tint
export const widthAt = (base, z) => base * 2 ** (0.55 * (z - 15));

// Grain patterns are built once per colour pair and scale: the same 64 px OSM Carto tile, two colours.
const grainCache = new Map();
function grain(ctx, bg, dot, scale, shift = [0, 0]) {
  const key = `${bg}|${dot}|${scale}|${shift}`;
  if (!grainCache.has(key)) {
    const c = new OffscreenCanvas(64, 64);
    const g = c.getContext('2d');
    if (bg) { g.fillStyle = bg; g.fillRect(0, 0, 64, 64); }
    g.fillStyle = dot;
    g.fill(new Path2D(GRAIN_D));
    const p = ctx.createPattern(c, 'repeat');
    p.setTransform(new DOMMatrix().translate(...shift).scale(scale));
    p.grain = { shift, scale }; // the map re-anchors the pattern to map coordinates on every frame (map.js)
    grainCache.set(key, p);
  }
  return grainCache.get(key);
}

// Dots of one way, spread evenly with half a gap at each end: [[x, y], ...]. `placed` holds the dots already on the map; a dot
// closer than 0.6 x the spacing to one of them is left out, so two dots never sit side by side where ways meet
// (Julien, 2026-11-22). A way shorter than half the spacing gets none.
export function dotPoints(pts, every, placed) {
  const seg = pts.slice(1).map(([x, y], i) => Math.hypot(x - pts[i][0], y - pts[i][1]));
  const length = seg.reduce((a, b) => a + b, 0), n = Math.round(length / every), out = [];
  for (let k = 0, i = 0, before = 0; k < n; k++) {
    const at = (k + 0.5) * length / n;
    while (i < seg.length - 1 && before + seg[i] < at) before += seg[i++];
    const t = seg[i] ? (at - before) / seg[i] : 0;
    const p = [pts[i][0] + t * (pts[i + 1][0] - pts[i][0]), pts[i][1] + t * (pts[i + 1][1] - pts[i][1])];
    if (placed.some(([x, y]) => Math.hypot(x - p[0], y - p[1]) < 0.6 * every)) continue;
    placed.push(p); out.push(p);
  }
  return out;
}

const off = (level) => level === 'offroad' || level === 'specialized';

// Each style: (level, class colours, fill width w, brown, ctx) -> { casing, fill, over[] }.
// A layer is { color, width, dash?, cap? }. Paved roads are the same in every style.
const CL = S['centre-line'], GR = S.grain, DA = S['dashed-fill'], GA = S['dashed-casing'], DF = S['dashed-fill-full'];
// Off-road (official, 2026-11-10): the Unpaved pattern, only darker. Darker fill (offTint) in the grain fill, centre line and
// casing; darker dashes (offDash) in the two dashed fills. Dark mode has no measured tints yet: falls back to the dash colour.
const offTint = (c) => c.offTint ?? c.dash;
const offDash = (c) => c.offDash ?? c.casing;
// #rrggbb mix: t = 0 gives a, t = 1 gives b.
const mix = (a, b, t) => '#' + [1, 3, 5].map((i) =>
  Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('');
// Styles 3 and 5 on wide roads: the dash moves toward the fill, gradually from SPEC.highZoom.from to .to px (weight grows with width).
const HZ = SPEC.highZoom;
const ease = (dash, c, w) => mix(dash, c.fill, HZ.toFill * Math.min(1, Math.max(0, (w - HZ.from) / (HZ.to - HZ.from))));
// Style 3 band as a share of the fill: full width at DA.bandFrom[0] px, narrowing to DA.band at DA.bandFrom[1].
const bandOf = (w) => { const [a, b] = DA.bandFrom; return w <= a ? 1 : w >= b ? DA.band : 1 - (1 - DA.band) * (w - a) / (b - a); };
export const STYLES = {
  grain: {
    name: GR.name, note: GR.note, minWidth: 6,
    // Main roads: bigger grain on the centre-line background.
    draw: (level, c, w, brown, ctx) => level === 'paved' ? {} : {
      fill: { color: grain(ctx, off(level) ? offTint(c) : c.main ? (c.markBg ?? c.lowTint) : c.grainBg, c.grainDot, c.main ? GR.main.scale : GR.scale) },
      // Off-road: the same grain once more, shifted, so the dots are twice as dense.
      over: off(level) ? [{ color: grain(ctx, null, c.grainDot, c.main ? GR.main.scale : GR.scale, GR.denseShift), width: w, cap: 'butt' }] : [],
    },
  },
  'centre-line': {
    name: CL.name, note: CL.note, minWidth: 5,
    draw: (level, c, w, brown) => level === 'paved' ? {} : {
      fill: off(level) ? { color: offTint(c) } : c.markBg ? { color: c.markBg } : undefined,
      // Main roads: a wider line (CL.main, at most maxWidth px), darker on Off-road.
      over: [c.main ? { color: c.mainLine[off(level) ? 1 : 0], width: Math.min(CL.main.maxWidth, CL.main.xWidth * w), dash: CL.unpavedDash, cap: 'butt' }
        : { color: off(level) ? (c.offLine ?? brown) : brown, width: w < CL.narrowBelow ? CL.narrowWidth : CL.width, dash: CL.unpavedDash, cap: 'butt' }],
    },
  },
  'dashed-fill': {
    name: DA.name, note: DA.note, minWidth: 3,
    draw: (level, c, w) => ({
      fill: level !== 'paved' && !off(level) && c.bandBg ? { color: c.bandBg } : undefined,
      over: level === 'paved' ? [] : [{ color: ease(c.main ? c.mainDash[off(level) ? 1 : 0] : off(level) ? offDash(c) : c.dash, c, w), width: w * bandOf(w), dash: DA.unpavedXWidth.map((x) => x * w), cap: 'butt' }],
    }),
  },
  'dashed-casing': {
    name: GA.name, note: GA.note, minWidth: 3,
    // Dashes in px up to GA.dashScaleFrom px of fill, then growing with the road.
    draw: (level, c, w) => level === 'paved' ? {} : {
      casing: { dash: (c.main ? GA.main.dash : GA.unpaved).map((x) => x * Math.max(1, w / GA.dashScaleFrom)), cap: 'butt', color: off(level) ? (c.offGapCasing ?? c.gapCasing) : c.gapCasing },
      fill: off(level) ? { color: offTint(c) } : c.unpavedFill ? { color: c.unpavedFill } : undefined,
    },
  },
  'dashed-fill-full': {
    name: DF.name, note: DF.note, minWidth: 3,
    draw: (level, c, w) => ({
      fill: level !== 'paved' && !off(level) && c.mainFullGap ? { color: c.mainFullGap } : undefined,
      // White roads: the tan dashes cover most of the road, so the casing is the darker tintCasing, as for a tan fill.
      casing: level !== 'paved' && c.tintCasing ? { color: c.tintCasing } : undefined,
      over: level === 'paved' ? [] : [{ color: ease(c.main ? c.mainFullDash[off(level) ? 1 : 0] : off(level) ? offDash(c) : (c.fullDash ?? c.dash), c, w), width: w, dash: DF.unpavedXWidth.map((x) => x * w), cap: 'butt' }],
    }),
  },
  // Surface first, class second: for off-road maps. Dirt over fill and casing, class-colour dots; below the low-zoom limit a
  // dirt core inside the class colours instead of the plain tint.
  'dirt-dots': {
    name: DD.name, note: DD.note, minWidth: 3,
    draw: (level, c, w) => level === 'paved' ? {} : {
      casing: { color: c.dirt[off(level) ? 1 : 0] }, fill: { color: c.dirt[off(level) ? 1 : 0] },
      over: [{ color: c.dirtDots[off(level) ? 1 : 0], width: w * DD.dotXWidth, every: w * DD.dotEveryXWidth, cap: 'round' }],
    },
    // Tracks as plain solid lines: strokes to draw, outer first (paved tracks: the white road's casing and fill).
    track: (level, c, z) => {
      const w = Math.max(DD.trackMin, widthAt(DD.trackWidth, z));
      return level === 'paved' ? [{ color: c.casing, width: w + 1.4 }, { color: c.fill, width: w - 0.6 }] : [{ color: c.dirt[off(level) ? 1 : 0], width: w }];
    },
    low: (level, c, w) => ({ over: [{ color: c.dirt[off(level) ? 1 : 0], width: w * c.dirtCore, cap: 'butt' }] }),
  },
};

// Styles the demo offers: style 6 is hidden (decision 23).
export const STYLE_KEYS = Object.keys(STYLES).filter((k) => k !== 'dirt-dots');

// Below SPEC.lowZoom.below px of fill width every style is a plain tint (patterns blur there): lowTint for Unpaved,
// offTint for Off-road. Dark mode has no measured tints yet: falls back to the dash colour.
for (const st of Object.values(STYLES)) {
  const draw = st.draw;
  st.draw = (level, c, w, brown, ctx) => {
    const low = level !== 'paved' && w < SPEC.lowZoom.below;
    if (low && st.low) return st.low(level, c, w);
    // Main roads: stronger tints (lowMain), the old ones were hard to see.
    const d = low ? { fill: { color: c.lowMain ? c.lowMain[off(level) ? 1 : 0] : off(level) ? offTint(c) : (c.lowTint ?? c.dash) } } : draw(level, c, w, brown, ctx);
    // White roads with a tan tint as fill get a darker casing (tintCasing), or they lose their outline and vanish on sand.
    return c.tintCasing && (low || off(level)) && d.fill && !d.casing ? { ...d, casing: { color: c.tintCasing } } : d;
  };
}

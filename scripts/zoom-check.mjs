// Styles 3 to 5 per zoom, light mode: fill width, whether the road is a low-zoom tint or the pattern, dash length,
// and the contrast (WCAG luminance ratio) of the mark against the road and of the road against the land.
// Usage: node scripts/zoom-check.mjs [land colour, default #f2efe9]   (checks the Americana #1549 lessons, research/todo.md)
import { STYLES, palette, roadInfo, widthAt, LOW_BELOW } from '../js/styles.js';

const land = process.argv[2] ?? '#f2efe9';
const lum = (hex) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return ((x + 0.05) / (y + 0.05)).toFixed(2); };

const pal = palette(false);
const roads = ['primary', 'secondary', 'tertiary', 'unclassified', 'service'];
const styles = ['dashed-fill', 'dashed-casing', 'dashed-fill-full'];
console.log(`land ${land}\nstyle\thighway\tz\tw px\tmode\tlevel\tmark\tmark/road\troad/land\tdash px`);
for (const s of styles) for (const hw of roads) for (let z = 12; z <= 18; z++) for (const level of ['unpaved', 'offroad']) {
  const [key, base] = roadInfo(hw), c = pal[key], w = widthAt(base, z);
  const d = STYLES[s].draw(level, c, w, pal.brown, null);
  const fill = d.fill?.color ?? c.fill, low = w < LOW_BELOW;
  // The mark: the dash over the fill (3, 5), the dashed outline (4), or the whole tint at low zoom (against the paved fill).
  const over = d.over?.[0], cas = d.casing;
  const [mark, against] = low ? [fill, c.fill] : over ? [over.color, fill] : [cas.color ?? c.casing, land]; // no outline colour: the class casing, as map.js draws it
  const dash = low ? '' : (over?.dash ?? cas?.dash ?? []).map((x) => x.toFixed(0)).join('/');
  console.log([s, hw, z, w.toFixed(1), low ? 'tint' : 'pattern', level, mark, ratio(mark, against), ratio(fill, land), dash].join('\t'));
}

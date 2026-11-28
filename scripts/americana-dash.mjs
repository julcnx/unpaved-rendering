// Americana unpaved dashes on white roads: live style vs a darker, warmer dash, for the request in research/outreach/issues/10-americana.md.
// Usage: node scripts/americana-dash.mjs  → research/examples/screenshots/americana-dash/{current,proposed}-z{15,16}.png
//   and grid.png (close-ups, current vs proposed, z15 and z16).
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'research/examples/screenshots/americana-dash');
fs.mkdirSync(out, { recursive: true });
const center = '7.85262/98.29573'; // Karon, Phuket: way 136704357, residential, surface=ground
const OLD = 'hsl(0, 0%, 80%)', NEW = 'hsl(35, 40%, 65%)';

const W = 440, H = 300, shots = {};
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
for (const z of [15, 16]) for (const variant of ['current', 'proposed']) {
  const page = await browser.newPage();
  await page.setViewport({ width: 1200, height: 800, deviceScaleFactor: 2 });
  await page.goto(`https://americanamap.org/#map=${z}/${center}`, { waitUntil: 'networkidle2', timeout: 60000 });
  await page.evaluate(async (variant, OLD, NEW) => {
    const map = window.map;
    if (variant === 'proposed') for (const l of map.getStyle().layers)
      if (l.id.startsWith('road_surface_')) map.setPaintProperty(l.id, 'line-color',
        JSON.parse(JSON.stringify(map.getPaintProperty(l.id, 'line-color')).replaceAll(JSON.stringify(OLD), JSON.stringify(NEW))));
    await new Promise(r => map.loaded() && variant === 'current' ? r() : map.once('idle', r));
  }, variant, OLD, NEW);
  const file = path.join(out, `${variant}-z${z}.png`);
  await page.screenshot({ path: file });
  shots[`${variant}-z${z}`] = fs.readFileSync(file).toString('base64');
  console.log(path.relative(root, file));
  await page.close();
}
// Close-up: the centre W x H of each 1200 x 800 shot.
const cell = (k, label) => `<figure><div style="background:url(data:image/png;base64,${shots[k]}) ${(W - 1200) / 2}px ${(H - 800) / 2}px / 1200px 800px"></div><figcaption>${label}</figcaption></figure>`;
const grid = await browser.newPage();
await grid.setViewport({ width: 2 * W + 30, height: 2 * H + 90, deviceScaleFactor: 2 });
await grid.setContent(`<style>body{margin:0;padding:10px;display:grid;grid-template-columns:${W}px ${W}px;gap:10px;font:14px system-ui;background:#fff}
figure{margin:0}div{width:${W}px;height:${H}px;border:1px solid #ccc}figcaption{padding:4px 0}</style>
${cell('current-z15', 'Today, z15: ' + OLD)}${cell('proposed-z15', 'Proposed, z15: ' + NEW)}
${cell('current-z16', 'Today, z16')}${cell('proposed-z16', 'Proposed, z16')}`);
await new Promise(r => setTimeout(r, 500));
await grid.screenshot({ path: path.join(out, 'grid.png'), fullPage: true });
console.log(path.relative(root, path.join(out, 'grid.png')));
await browser.close();

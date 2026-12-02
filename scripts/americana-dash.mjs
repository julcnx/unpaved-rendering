// Americana unpaved dashes on white roads: live style vs other dash colours, for the request in research/outreach/issues/10-americana.md.
// Usage: node scripts/americana-dash.mjs [--name karon] [--center 7.85262/98.29573] [--colors "hsl(35, 40%, 65%)|hsl(0, 0%, 60%)"] [--zooms 15,16] [--labels "a|b"]
//   A colour may also be a style expression in JSON, or a zoom step "step:C0;15;C1" (C0 below z15, C1 from z15); --labels then names the columns.
//   → research/examples/screenshots/americana-dash/<name>-<variant>-z{15,16}.png and <name>-grid.png
//   (close-ups, one column per colour, one row per zoom). Colours are swapped in the page (live style, live tiles).
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'research/examples/screenshots/americana-dash');
fs.mkdirSync(out, { recursive: true });
const name = arg('name', 'karon'); // default: Karon, Phuket, way 136704357, residential, surface=ground
const center = arg('center', '7.85262/98.29573');
const OLD = 'hsl(0, 0%, 80%)';
const colors = [OLD, ...arg('colors', 'hsl(35, 40%, 65%)').split('|')];
const zooms = arg('zooms', '15,16').split(',').map(Number);
const labels = [OLD, ...arg('labels', '').split('|')].map((l, i) => l || colors[i]);
const W = 600, H = 400, shots = {};

const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const page = await browser.newPage(); // one tab: background tabs do not render
await page.setViewport({ width: 1200, height: 800, deviceScaleFactor: 2 });
for (const z of zooms) {
  await page.goto(`https://americanamap.org/#map=${z}/${center}`, { waitUntil: 'networkidle2', timeout: 120000 });
  await page.reload({ waitUntil: 'networkidle2', timeout: 120000 }); // a hash change alone does not reload
  colors.forEach((c, i) => { shots[`${i}-${z}`] = null; });
  for (const [i, color] of colors.entries()) {
    await page.evaluate(async (OLD, color) => {
      const map = window.map;
      for (const l of map.getStyle().layers) if (l.id.startsWith('road_surface_')) {
        window.orig ??= {}; window.orig[l.id] ??= JSON.stringify(map.getPaintProperty(l.id, 'line-color'));
        const swap = c => JSON.parse(window.orig[l.id].replaceAll(JSON.stringify(OLD), c.startsWith('[') ? c : JSON.stringify(c)));
        // "step:C0;15;C1": zoom step, built at the top level (["zoom"] is not allowed inside the class match)
        const value = color.startsWith('step:') ? ['step', ['zoom'], ...color.slice(5).split(';').map((s, i) => i % 2 ? Number(s) : swap(s))] : swap(color);
        map.setPaintProperty(l.id, 'line-color', value);
      }
      await new Promise(r => { map.triggerRepaint(); map.once('idle', r); });
      await new Promise(r => setTimeout(r, 1500));
    }, OLD, color);
    const file = path.join(out, `${name}-${i ? 'color' + i : 'current'}-z${z}.png`);
    await page.screenshot({ path: file });
    shots[`${i}-${z}`] = fs.readFileSync(file).toString('base64');
    console.log(path.relative(root, file));
  }
}

// Close-up: the centre W x H of each 1200 x 800 shot (clipped captures of the map canvas come out blank).
const cell = (k, label) => `<figure><div style="background:url(data:image/png;base64,${shots[k]}) ${(W - 1200) / 2}px ${(H - 800) / 2}px / 1200px 800px"></div><figcaption>${label}</figcaption></figure>`;
const grid = await browser.newPage();
await grid.setViewport({ width: colors.length * (W + 10) + 10, height: 100, deviceScaleFactor: 2 });
await grid.setContent(`<style>body{margin:0;padding:10px;display:grid;grid-template-columns:repeat(${colors.length},${W}px);gap:10px;font:14px system-ui;background:#fff}
figure{margin:0}div{width:${W}px;height:${H}px;border:1px solid #ccc}figcaption{padding:4px 0}</style>
${zooms.map(z => colors.map((c, i) => cell(`${i}-${z}`, `${i ? 'Proposed' : 'Today'}, z${z}: ${labels[i]}`)).join('')).join('')}`);
await new Promise(r => setTimeout(r, 500));
const gridFile = path.join(out, `${name}-grid.png`);
await grid.screenshot({ path: gridFile, fullPage: true });
console.log(path.relative(root, gridFile));
await browser.close();

// iD editor rendering of unpaved roads, from the public iD build (no login, browse mode).
// Usage: node scripts/id-shots.mjs [--name namutoni] [--center -18.81068/16.9415] [--zooms 16,17] [--background none|Bing|EsriWorldImagery]
//   → research/examples/screenshots/id/<name>[-<background>]-z<zoom>.png (no suffix for none)
import puppeteer from 'puppeteer-core';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import fs from 'node:fs';

const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const out = path.join(root, 'research/examples/screenshots/id');
fs.mkdirSync(out, { recursive: true });
const name = arg('name', 'namutoni'); // Namibia C38 at Namutoni: asphalt to gravel on a primary, tracks around
const center = arg('center', '-18.81068/16.9415');
const zooms = arg('zooms', '16,17').split(',').map(Number);
const bg = arg('background', 'none');

const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome' });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 800, deviceScaleFactor: 2 });
for (const z of zooms) {
  await page.goto(`https://ideditor-release.netlify.app/#background=${bg}&map=${z}.00/${center}`, { waitUntil: 'networkidle2', timeout: 120000 });
  await new Promise((r) => setTimeout(r, 6000)); // OSM data loads after the map
  await page.evaluate(() => document.querySelectorAll('.modal, .shaded').forEach((e) => e.remove())); // splash screen
  const file = `${name}${bg === 'none' ? '' : '-' + bg}-z${z}.png`;
  await (await page.$('.main-map')).screenshot({ path: path.join(out, file) });
  console.log(file);
}
await browser.close();

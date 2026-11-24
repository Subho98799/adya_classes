import { chromium } from 'playwright';
import sharp from 'sharp';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const svg = path.join(root, 'art/hero-desk.svg');
const png = path.join(root, '.candidates/hero-1400.png');
const webp = path.join(root, 'public/hero-desk.webp');

const b = await chromium.launch({ channel: 'chrome' });
// The SVG is 1000x1250 at 1x. Render at 1.4x so the canvas is exactly 1400x1750
// with the artwork filling it, instead of a 1000x1250 drawing inside a larger frame.
const p = await b.newPage({
  viewport: { width: 1000, height: 1250 },
  deviceScaleFactor: 1.4,
});
await p.goto(`file://${svg.replace(/\\/g, '/')}`, { waitUntil: 'load' });
await p.waitForTimeout(600);
await p.screenshot({ path: png });
await b.close();

await sharp(png).resize(1400, 1750).webp({ quality: 84, effort: 6 }).toFile(webp);
console.log('wrote', webp);

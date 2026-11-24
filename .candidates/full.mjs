import { chromium } from 'playwright';
const b = await chromium.launch({ channel: 'chrome' });
for (const [name, w, h, dpr] of [['full-desktop', 1440, 900, 1], ['full-mobile', 390, 844, 2]]) {
  const p = await b.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, isMobile: name.includes('mobile'), hasTouch: name.includes('mobile') });
  await p.goto('http://127.0.0.1:4400/', { waitUntil: 'networkidle' });
  await p.waitForTimeout(800);
  await p.screenshot({ path: `.shots/${name}.png`, fullPage: true });
  await p.close();
}
await b.close();

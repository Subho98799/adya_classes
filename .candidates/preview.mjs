import { chromium } from 'playwright';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1000, height: 1250 }, deviceScaleFactor: 1 });
await p.goto(pathToFileURL(path.resolve('art/hero-desk.svg')).href, { waitUntil: 'load' });
await p.waitForTimeout(400);
await p.screenshot({ path: '.candidates/hero-preview.png' });
await b.close();

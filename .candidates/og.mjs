import { chromium } from 'playwright';
import path from 'node:path';

const b = await chromium.launch({ channel: 'chrome' });
const p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
await p.goto('http://127.0.0.1:4400/', { waitUntil: 'networkidle' });

await p.evaluate(() => {
  document.body.innerHTML = `
    <div id="og">
      <div class="og-left">
        <div>
          <p class="og-brand">Adya Classes<span class="dot">.</span><span class="sub">Jharkhand</span></p>
        </div>
        <div>
          <p class="og-eyebrow">1-on-1 home tuition &bull; CBSE / ICSE / JAC</p>
          <h1 class="og-title">Stop pretending you understood it in class.<br /><em>Actually get it.</em></h1>
        </div>
        <div class="og-foot">
          <span>420+ students &bull; 4.9/5 rated &bull; 8 cities</span>
          <span>adyaclasses.in</span>
        </div>
      </div>
      <figure class="og-media">
        <img src="/hero-desk.webp" alt="" />
        <figcaption>Sheet 02 / Ch. 4 &mdash; marked in pen</figcaption>
      </figure>
    </div>
    <style>
      * { margin: 0; box-sizing: border-box; }
      html, body { background: #faf8f5; }
      #og {
        width: 1200px; height: 630px; display: grid;
        grid-template-columns: 1fr 360px; gap: 56px;
        padding: 56px 64px; background: #faf8f5; color: #18181b;
        font-family: var(--f-body);
      }
      .og-left { display: flex; flex-direction: column; justify-content: space-between; min-width: 0; }
      .og-brand { font-family: var(--f-display); font-size: 30px; font-weight: 600; letter-spacing: -0.025em; }
      .og-brand .dot { color: #d95d39; }
      .og-brand .sub {
        font-family: var(--f-mono); font-size: 11px; letter-spacing: 0.2em;
        color: #52525b; text-transform: uppercase; margin-left: 12px;
        border-left: 1px solid #e5e0d8; padding-left: 12px;
      }
      .og-eyebrow {
        font-family: var(--f-mono); font-size: 11px; letter-spacing: 0.14em;
        text-transform: uppercase; color: #52525b; display: flex; align-items: center; gap: 12px;
      }
      .og-eyebrow::before { content: ""; width: 28px; height: 1px; background: #d95d39; }
      .og-title {
        font-family: var(--f-display); font-weight: 500; font-size: 54px; line-height: 1.0;
        letter-spacing: -0.035em; margin-top: 22px;
      }
      .og-title em {
        font-style: italic; position: relative; display: inline-block;
        text-decoration: underline; text-decoration-color: #d95d39;
        text-decoration-thickness: 3px; text-underline-offset: 8px;
      }
      .og-foot {
        display: flex; justify-content: space-between; gap: 24px;
        border-top: 1px solid #e5e0d8; padding-top: 16px;
        font-family: var(--f-mono); font-size: 11px; letter-spacing: 0.1em;
        text-transform: uppercase; color: #52525b;
      }
      .og-media { display: flex; flex-direction: column; }
      .og-media img {
        width: 360px; height: 450px; object-fit: cover; object-position: 42% center;
        border: 1px solid #e5e0d8; display: block;
      }
      .og-media figcaption {
        margin-top: 10px; padding-top: 10px; border-top: 1px solid #e5e0d8;
        font-family: var(--f-mono); font-size: 10px; letter-spacing: 0.12em;
        text-transform: uppercase; color: #c04f2b;
      }
    </style>`;
});

await p.waitForTimeout(400);
await p.screenshot({ path: path.resolve('public/og.png') });
await b.close();
console.log('wrote public/og.png');

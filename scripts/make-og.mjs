// Regenerates app/opengraph-image.png (1200×630) with Mona Sans. Run after changing the hero headline:
//   node scripts/make-og.mjs
// The text mirrors content/site.ts → hero. Requires `npx playwright install chromium`.
import { chromium } from '@playwright/test';
import { readFileSync } from 'node:fs';

const font = readFileSync('app/fonts/MonaSans-Bold.woff2').toString('base64');
const regular = readFileSync('app/fonts/MonaSans-Regular.woff2').toString('base64');
const html = `<!doctype html><html><head><style>
@font-face{font-family:M;src:url(data:font/woff2;base64,${regular});font-weight:400}
@font-face{font-family:M;src:url(data:font/woff2;base64,${font});font-weight:700}
body{margin:0;width:1200px;height:630px;background:#000;color:#f2f2f0;font-family:M;display:flex;flex-direction:column;justify-content:center;padding:0 96px;box-sizing:border-box}
.a{font-size:76px;font-weight:700;letter-spacing:-.045em;line-height:1.02}
.a em{font-style:italic;text-decoration:underline;text-decoration-thickness:.06em;text-underline-offset:.12em}.w{margin-top:56px;font-size:28px;color:#b3b3ae}
</style></head><body>
<div class="a">Trabalho real vira <em>evidência</em>.<br>Evidência vira <em>evolução</em>.</div>
<div class="w">CodeRats</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'app/opengraph-image.png' });
await browser.close();
console.log('Wrote app/opengraph-image.png');

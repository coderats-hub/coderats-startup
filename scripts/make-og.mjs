// Regenerates app/opengraph-image.png (1200×630) with Mona Sans. Run after changing the hero claim:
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
.r{font-size:34px;color:#aa76f9;display:flex;gap:28px}.r s{text-decoration-thickness:2px}
.a{font-size:96px;font-weight:700;letter-spacing:-.045em;line-height:1;display:flex;gap:24px;margin-top:28px}
.a span{font-weight:400;color:#8c8c88}.w{margin-top:56px;font-size:28px;color:#b3b3ae}
</style></head><body>
<div class="r"><span>−</span><s>Esta é a versão final.</s></div>
<div class="a"><span>+</span><div>Nenhuma versão<br>é definitiva.</div></div>
<div class="w">CodeRats</div></body></html>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: 'app/opengraph-image.png' });
await browser.close();
console.log('Wrote app/opengraph-image.png');

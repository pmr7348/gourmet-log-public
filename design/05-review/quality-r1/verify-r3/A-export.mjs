import { createRequire } from "module";
const require = createRequire("~/Downloads/Gourmet Log/package.json");
const { chromium } = require("playwright");
const OUT = "~/Downloads/Gourmet Log/design/05-review/quality-r1/verify-r3/evidence/";
const browser = await chromium.launch();
const out = {};
for (const [vn, vp] of [["mobile", { width: 390, height: 844 }], ["mobile-min", { width: 360, height: 800 }]]) {
  const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, acceptDownloads: true });
  const page = await ctx.newPage();
  await page.goto("http://localhost:5279/home?state=error", { waitUntil: "networkidle" });
  await page.waitForTimeout(600);
  const geo = await page.evaluate(() => {
    const r = (s) => { const e = document.querySelector(s); if (!e) return null; const b = e.getBoundingClientRect(); return { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), bottom: +b.bottom.toFixed(1) }; };
    const link = document.querySelector('[data-testid="error-banner-link"]');
    const range = document.createRange(); if (link) range.selectNodeContents(link);
    const lt = link ? range.getBoundingClientRect() : null;
    return { banner: r('[data-testid="blocked-banner"]'), title: r('[data-testid="blocked-title"]'), body: r('[data-testid="blocked-body"]'), help: r('[data-testid="blocked-help"]'), link: r('[data-testid="error-banner-link"]'), linkText: lt ? { x: +lt.x.toFixed(1), y: +lt.y.toFixed(1), h: +lt.height.toFixed(1), bottom: +lt.bottom.toFixed(1) } : null, titleColor: getComputedStyle(document.querySelector('[data-testid="blocked-title"]')).color, bodyColor: getComputedStyle(document.querySelector('[data-testid="blocked-body"]')).color, helpColor: getComputedStyle(document.querySelector('[data-testid="blocked-help"]')).color };
  });
  const p = page.waitForEvent("download", { timeout: 5000 }).catch(() => null);
  await page.locator('[data-testid="error-banner-link"]').click();
  const d = await p;
  await page.waitForTimeout(1500);
  const after = { url: page.url(), download: d ? d.suggestedFilename() : null, toast: await page.evaluate(() => Array.from(document.querySelectorAll('[data-testid="export-toast"]')).map((e) => e.textContent.trim()).filter(Boolean)) };
  await page.screenshot({ path: `${OUT}V3A-export-link--home-error@${vn}.png` });
  out[vn] = { geo, after };
  await ctx.close();
}
await browser.close();
console.log(JSON.stringify(out, null, 1));

// A 묶음 3라운드 검증: 상단 고정 스크롤 · 저장 불가 링크 동작 (읽기만 — 앱 상태는 브라우저 안에서만)
import { createRequire } from "module";
const require = createRequire("~/Downloads/Gourmet Log/package.json");
const { chromium } = require("playwright");
const BASE = "http://localhost:5279";
const OUT = "~/Downloads/Gourmet Log/design/05-review/quality-r1/verify-r3/evidence/";
const sizes = { mobile: { width: 390, height: 844 }, "mobile-min": { width: 360, height: 800 } };
const res = {};
const browser = await chromium.launch();
async function probe(page) {
  return page.evaluate(() => {
    const bar = document.querySelector(".screen-top-bar");
    const band = document.querySelector(".demo-banner");
    const after = bar ? getComputedStyle(bar, "::after").backgroundColor : null;
    let sc = bar; while (sc && sc !== document.body) { const s = getComputedStyle(sc); if (/(auto|scroll)/.test(s.overflowY) && sc.scrollHeight > sc.clientHeight) break; sc = sc.parentElement; }
    const r = (e) => e ? (({ x, y, width, height }) => ({ x: +x.toFixed(1), y: +y.toFixed(1), w: +width.toFixed(1), h: +height.toFixed(1) }))(e.getBoundingClientRect()) : null;
    const bottom = document.querySelector(".bottom-bar");
    return { bar: r(bar), row: r(bar?.querySelector(".screen-top-bar__row")), scrolledAttr: bar?.getAttribute("data-scrolled"), after, band: r(band), bottom: r(bottom), scroller: sc === document.body || !sc ? "document" : sc.className, scrollTop: sc && sc !== document.body ? sc.scrollTop : document.scrollingElement.scrollTop, vh: innerHeight };
  });
}
async function scrollBy(page, y) {
  await page.evaluate((y) => {
    const bar = document.querySelector(".screen-top-bar");
    let sc = bar; while (sc && sc !== document.body) { const s = getComputedStyle(sc); if (/(auto|scroll)/.test(s.overflowY) && sc.scrollHeight > sc.clientHeight) break; sc = sc.parentElement; }
    if (sc && sc !== document.body) sc.scrollTop = y; else window.scrollTo(0, y);
  }, y);
  await page.waitForTimeout(300);
}
for (const [vn, vp] of Object.entries(sizes)) {
  for (const [name, url] of [["home-default", "/home?state=default"], ["home-demo-edited", "/home?state=demo-edited&demo=1"], ["home-error", "/home?state=error"], ["home-needs-check", "/home?state=needs-check"], ["home-empty", "/home?state=empty"]]) {
    const ctx = await browser.newContext({ viewport: vp, deviceScaleFactor: 2, acceptDownloads: true });
    const page = await ctx.newPage();
    await page.goto(BASE + url, { waitUntil: "networkidle" });
    await page.waitForTimeout(600);
    const top = await probe(page);
    await scrollBy(page, 400);
    const mid = await probe(page);
    await page.screenshot({ path: `${OUT}V3A-scroll--${name}@${vn}.png` });
    await scrollBy(page, 5000);
    const end = await probe(page);
    await page.screenshot({ path: `${OUT}V3A-scroll-end--${name}@${vn}.png` });
    await scrollBy(page, 0);
    const back = await probe(page);
    res[`${name}@${vn}`] = { top, mid, end, back };
    if (name === "home-error") {
      await scrollBy(page, 0);
      const link = page.locator('[data-testid="error-export-link"]');
      const cnt = await link.count();
      let dl = null, url2 = null, toast = null;
      if (cnt) {
        const p = page.waitForEvent("download", { timeout: 4000 }).catch(() => null);
        await link.first().click();
        const d = await p; dl = d ? d.suggestedFilename() : null;
        await page.waitForTimeout(500);
        url2 = page.url();
        toast = await page.evaluate(() => Array.from(document.querySelectorAll('[role="status"],[data-testid*="toast"]')).map((e) => e.textContent.trim()).filter(Boolean));
        await page.screenshot({ path: `${OUT}V3A-export-link--home-error@${vn}.png` });
      }
      res[`home-error-export@${vn}`] = { linkCount: cnt, download: dl, urlAfter: url2, toast };
    }
    await ctx.close();
  }
}
await browser.close();
console.log(JSON.stringify(res, null, 1));

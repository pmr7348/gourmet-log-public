import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { writeFileSync } from "node:fs";
const req = createRequire("~/Downloads/Gourmet Log/package.json");
const _pw = await import(pathToFileURL(req.resolve("playwright")).href); const chromium = _pw.chromium ?? _pw.default.chromium;
const BASE = "http://localhost:5279";
const OUT = "~/Downloads/Gourmet Log/design/05-review/quality-r2/verify/evidence/";
const VPS = { mobile: { width: 390, height: 844 }, "mobile-min": { width: 360, height: 800 } };
const browser = await chromium.launch();
const res = {};
for (const url of ["/place-detail?state=default", "/visit-detail/v1?state=default"]) for (const vp of Object.keys(VPS)) {
  const ctx = await browser.newContext({ viewport: VPS[vp], deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto(BASE + "/home?state=default"); await p.waitForTimeout(1200);
  await p.goto(BASE + url); await p.waitForTimeout(1500);
  await p.evaluate(() => { const b = document.querySelector(".app-frame__body"); b.scrollTop = b.scrollHeight; }); await p.waitForTimeout(800);
  const s = await p.evaluate(() => {
    const bar = document.querySelector("[data-testid=screen-top-bar]");
    const svg = bar.querySelector(".top-btn--first svg"); const b = svg.getBoundingClientRect();
    const hit = document.elementFromPoint(b.x + b.width / 2, b.y + b.height / 2);
    const bg = bar.querySelector(".screen-top-bar__bg"); const row = bar.querySelector(".screen-top-bar__row");
    const cs = (e) => e ? { z: getComputedStyle(e).zIndex, pos: getComputedStyle(e).position, op: getComputedStyle(e).opacity, pe: getComputedStyle(e).pointerEvents, bgc: getComputedStyle(e).backgroundColor } : null;
    const title = bar.querySelector("[data-testid=top-bar-title]");
    return { scrollTop: document.querySelector(".app-frame__body").scrollTop, past: bar.dataset.past, icon: [b.x, b.y], svgColor: getComputedStyle(svg).color, svgOpacity: getComputedStyle(svg).opacity, hit: hit ? hit.tagName + "." + (hit.className?.baseVal ?? hit.className) : null, hitInsideBtn: !!hit?.closest(".top-btn--first"), bg: cs(bg), row: cs(row), title: title ? [title.textContent, title.getBoundingClientRect().x] : null };
  });
  await p.screenshot({ path: `${OUT}V5C-probe3--${url.split("?")[0].replace(/\//g, "_")}-end@${vp}.png`, clip: { x: 0, y: 0, width: VPS[vp].width, height: 160 } });
  let backWorks = null;
  try { await p.click(".top-btn--first", { timeout: 2000 }); await p.waitForTimeout(800); backWorks = p.url(); } catch (e) { backWorks = "click failed: " + String(e).slice(0, 120); }
  res[url + " " + vp] = { ...s, backWorks };
  await ctx.close();
}
await browser.close();
writeFileSync(OUT + "V5C-probe3.json", JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 1));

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
for (const vp of Object.keys(VPS)) {
  const ctx = await browser.newContext({ viewport: VPS[vp], deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto(BASE + "/place-detail?state=default"); await p.waitForTimeout(1500);
  const info = await p.evaluate(() => {
    const out = [];
    for (const e of document.querySelectorAll("*")) { const cs = getComputedStyle(e); if (/(auto|scroll)/.test(cs.overflowY) && e.scrollHeight > e.clientHeight + 2) out.push({ tag: e.tagName, cls: e.className?.toString?.().slice(0, 80), sh: e.scrollHeight, ch: e.clientHeight }); }
    return { out, doc: [document.documentElement.scrollHeight, innerHeight, document.body.scrollHeight, getComputedStyle(document.documentElement).overflowY, getComputedStyle(document.body).overflowY] };
  });
  res[vp] = { info, steps: [] };
  // 휠로 스크롤
  await p.mouse.move(195, 500);
  for (let i = 0; i < 12; i++) {
    await p.mouse.wheel(0, 40); await p.waitForTimeout(250);
    const s = await p.evaluate(() => {
      const bar = document.querySelector("[data-testid=screen-top-bar]");
      const r = (e) => { if (!e) return null; const b = e.getBoundingClientRect(); return [Math.round(b.x*10)/10, Math.round(b.y*10)/10, Math.round(b.bottom*10)/10]; };
      const title = bar.querySelector("[data-testid=top-bar-title]");
      const sc = document.scrollingElement;
      return { sy: window.scrollY, past: bar.dataset.past, scrolled: bar.dataset.scrolled, icon: r(bar.querySelector(".top-btn--first svg")), title: title ? [title.textContent, r(title), getComputedStyle(title).opacity] : null, bg: getComputedStyle(bar.querySelector(".screen-top-bar__bg") ?? bar).opacity, circ: getComputedStyle(bar.querySelector(".top-circle")).backgroundColor, name: r(document.querySelector("[data-testid=place-name]")), bar: r(bar) };
    });
    res[vp].steps.push(s);
    if ([3, 5, 6, 7, 11].includes(i)) await p.screenshot({ path: `${OUT}V5C-probe2--place-detail-wheel${i}@${vp}.png`, clip: { x: 0, y: 0, width: VPS[vp].width, height: 200 } });
  }
  await ctx.close();
}
await browser.close();
writeFileSync(OUT + "V5C-probe2.json", JSON.stringify(res, null, 1));
console.log(JSON.stringify(res, null, 0));

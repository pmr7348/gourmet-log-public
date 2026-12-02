import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import { writeFileSync } from "node:fs";
const req = createRequire("~/Downloads/Gourmet Log/package.json");
const _pw = await import(pathToFileURL(req.resolve("playwright")).href); const chromium = _pw.chromium ?? _pw.default.chromium;
const OUT = "~/Downloads/Gourmet Log/design/05-review/quality-r2/verify/evidence/";
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 360, height: 800 }, deviceScaleFactor: 2 });
const p = await ctx.newPage();
await p.goto("http://localhost:5279/place-detail?state=default"); await p.waitForTimeout(1500);
await p.evaluate(() => { const b = document.querySelector(".app-frame__body"); b.scrollTop = b.scrollHeight; }); await p.waitForTimeout(1500);
const chain = await p.evaluate(() => {
  const svg = document.querySelector("[data-testid=screen-top-bar] .top-btn--first svg");
  const out = []; let e = svg;
  while (e && e !== document.body) { const cs = getComputedStyle(e); out.push({ tag: e.tagName, cls: (e.className?.baseVal ?? e.className)?.toString().slice(0, 60), op: cs.opacity, vis: cs.visibility, z: cs.zIndex, pos: cs.position, color: cs.color, fill: cs.fill, stroke: cs.stroke, transform: cs.transform, filter: cs.filter, mix: cs.mixBlendMode, clip: cs.clipPath }); e = e.parentElement; }
  const bg = document.querySelector(".screen-top-bar__bg"); const bcs = getComputedStyle(bg);
  const all = [...document.querySelector("[data-testid=screen-top-bar]").children].map((c) => ({ cls: c.className, z: getComputedStyle(c).zIndex, pos: getComputedStyle(c).position }));
  return { out, bg: { z: bcs.zIndex, inset: bcs.inset, transform: bcs.transform, isolation: bcs.isolation }, children: all };
});
await p.screenshot({ path: OUT + "V5C-probe4--place-detail-end-full@mobile-min.png" });
writeFileSync(OUT + "V5C-probe4.json", JSON.stringify(chain, null, 1));
console.log(JSON.stringify(chain, null, 0));
await browser.close();

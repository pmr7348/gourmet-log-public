import { createRequire } from "node:module";
import { mkdirSync } from "node:fs";
const req = createRequire("~/Downloads/Gourmet Log/package.json");
const { chromium } = req("playwright");
const OUT = "~/AppData/Local/Temp/claude/6f651ad35f5d26f5/f96b21f4-2136-4e37-9949-6004ae7c8a87/scratchpad/live/";
mkdirSync(OUT, { recursive: true });
const B = "http://localhost:5279";
const browser = await chromium.launch();
const res = {};
const ctx = (reduced = false) => browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: reduced ? "reduce" : "no-preference" });

// (a) revisit rating
{
  const c = await ctx(); const p = await c.newPage();
  await p.goto(B + "/revisit-notification?state=default"); await p.waitForSelector("[data-testid=notification-expand]"); await p.waitForTimeout(800);
  await p.click("[data-testid=notification-expand]"); await p.waitForSelector("[data-testid=notification-actions]"); await p.waitForTimeout(500);
  await p.evaluate(() => {
    window.__log = []; let t0 = 0;
    const snap = () => {
      const root = document.querySelector("#root");
      window.__log.push({ t: Math.round(performance.now() - t0), skel: document.querySelectorAll(".seed-skeleton").length, rated: !!document.querySelector("[data-testid=rated-note]"), actions: !!document.querySelector("[data-testid=notification-actions]"), empty: !root || root.innerText.trim().length < 5 });
      if (performance.now() - t0 < 1500) requestAnimationFrame(snap);
    };
    window.__go = () => { t0 = performance.now(); document.querySelector("[data-testid=rate-good]").click(); snap(); };
  });
  await p.evaluate(() => window.__go());
  for (const ms of [0, 50, 120, 250, 500]) { await p.screenshot({ path: OUT + `rate-${String(ms).padStart(3, "0")}.png` }); await p.waitForTimeout(60); }
  await p.waitForTimeout(1200);
  const log = await p.evaluate(() => window.__log);
  const changes = []; let prev = null;
  for (const l of log) { const k = JSON.stringify({ s: l.skel, r: l.rated, a: l.actions, e: l.empty }); if (k !== prev) { changes.push(l); prev = k; } }
  res.rate = changes;
  await c.close();
}
// (b) pin sheet
{
  const c = await ctx(); const p = await c.newPage();
  await p.goto(B + "/map?state=default"); await p.waitForSelector("[data-testid=map-pin-first]"); await p.waitForTimeout(600);
  await p.click("[data-testid=map-pin-first]"); await p.waitForSelector("[data-testid=pin-sheet]"); await p.waitForTimeout(600);
  const backdrop = await p.evaluate(() => [...document.querySelectorAll("[class*=backdrop]")].map((e) => e.className + " " + getComputedStyle(e).display));
  const sheetTop = async () => p.evaluate(() => { const e = document.querySelector("[data-testid=pin-sheet]"); return e ? Math.round(e.getBoundingClientRect().top) : null; });
  const before = await sheetTop();
  await p.mouse.click(60, 450); await p.waitForTimeout(700);
  const afterTap = await sheetTop();
  await p.screenshot({ path: OUT + "pin-after-maptap.png" });
  await p.keyboard.press("Escape"); await p.waitForTimeout(700);
  const afterEsc = await sheetTop();
  await p.screenshot({ path: OUT + "pin-after-esc.png" });
  const closeBtn = await p.evaluate(() => !!document.querySelector("[data-testid=pin-sheet] [class*=close], [data-testid=pin-sheet] button[aria-label]"));
  res.pin = { backdrop, before, afterTap, afterEsc, closeBtn, vh: 844 };
  await c.close();
}
// (c) nearby concentric
for (const reduced of [false, true]) {
  const c = await ctx(reduced); const p = await c.newPage();
  await p.goto(B + "/nearby?state=ask-location");
  const img = await p.waitForSelector("img[src*=radar]", { state: "visible" });
  const t0 = Date.now();
  for (const ms of [0, 80, 160, 260, 400, 700, 1500, 3000]) {
    const wait = ms - (Date.now() - t0); if (wait > 0) await p.waitForTimeout(wait);
    const box = await img.boundingBox();
    await p.screenshot({ path: OUT + `radar${reduced ? "-reduced" : ""}-${String(ms).padStart(4, "0")}.png`, clip: box || undefined });
  }
  res["radar" + (reduced ? "Reduced" : "")] = "ok";
  await c.close();
}
await browser.close();
console.log(JSON.stringify(res, null, 1));

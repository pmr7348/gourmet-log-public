import { createRequire } from "node:module";
const req = createRequire("~/Downloads/Gourmet Log/package.json");
const { chromium } = req("playwright");
const OUT = "~/AppData/Local/Temp/claude/6f651ad35f5d26f5/f96b21f4-2136-4e37-9949-6004ae7c8a87/scratchpad/live/";
const B = "http://localhost:5279";
const browser = await chromium.launch();
const res = {};
const ctx = (reduced = false) => browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, reducedMotion: reduced ? "reduce" : "no-preference" });

// expand: are rating icons decoded when actions appear?
{
  const c = await ctx(); const p = await c.newPage();
  await p.goto(B + "/revisit-notification?state=default"); await p.waitForSelector("[data-testid=notification-expand]"); await p.waitForTimeout(1000);
  await p.evaluate(() => {
    window.__log = []; let t0 = 0;
    const snap = () => {
      const imgs = [...document.querySelectorAll("[data-testid=notification-actions] img")];
      window.__log.push({ t: Math.round(performance.now() - t0), n: imgs.length, done: imgs.filter((i) => i.complete && i.naturalWidth > 0).length });
      if (performance.now() - t0 < 1000) requestAnimationFrame(snap);
    };
    window.__go = () => { t0 = performance.now(); document.querySelector("[data-testid=notification-expand]").click(); snap(); };
  });
  await p.evaluate(() => window.__go());
  await p.waitForTimeout(1300);
  const log = await p.evaluate(() => window.__log);
  const ch = []; let prev = null; for (const l of log) { const k = l.n + "/" + l.done; if (k !== prev) { ch.push(l); prev = k; } }
  res.expandIcons = ch;
  // rated seal decode timing
  await p.evaluate(() => {
    window.__log2 = []; let t0 = 0;
    const snap = () => {
      const img = document.querySelector("[data-testid=rated-note] img");
      window.__log2.push({ t: Math.round(performance.now() - t0), has: !!img, done: !!img && img.complete && img.naturalWidth > 0 });
      if (performance.now() - t0 < 1000) requestAnimationFrame(snap);
    };
    window.__go2 = () => { t0 = performance.now(); document.querySelector("[data-testid=rate-good]").click(); snap(); };
  });
  await p.evaluate(() => window.__go2());
  await p.waitForTimeout(1300);
  const log2 = await p.evaluate(() => window.__log2);
  const ch2 = []; let prev2 = null; for (const l of log2) { const k = l.has + "/" + l.done; if (k !== prev2) { ch2.push(l); prev2 = k; } }
  res.sealDecode = ch2;
  await c.close();
}
// nearby default first load: skeleton shown?
{
  const c = await ctx(); const p = await c.newPage();
  await p.addInitScript(() => {
    window.__nl = []; const t0 = performance.now();
    const snap = () => { window.__nl.push({ t: Math.round(performance.now() - t0), sk: document.querySelectorAll(".seed-skeleton").length, rows: document.querySelectorAll("[data-testid^=nearby-row], [data-testid=place-row], button[data-testid*=place]").length }); if (performance.now() - t0 < 3000) requestAnimationFrame(snap); };
    requestAnimationFrame(snap);
  });
  await p.goto(B + "/nearby?state=default"); await p.waitForTimeout(3200);
  const log = await p.evaluate(() => window.__nl);
  const ch = []; let prev = null; for (const l of log) { const k = l.sk + "/" + l.rows; if (k !== prev) { ch.push(l); prev = k; } }
  res.nearbyLoad = ch;
  await c.close();
}
// nearby.loading in reduced: skeleton animation stopped?
{
  const c = await ctx(true); const p = await c.newPage();
  await p.goto(B + "/nearby?state=loading"); await p.waitForSelector(".seed-skeleton"); await p.waitForTimeout(800);
  res.reducedSkeleton = await p.evaluate(() => [...document.querySelectorAll(".seed-skeleton")].slice(0, 2).map((e) => { const cs = getComputedStyle(e); const a = getComputedStyle(e, "::after"); const b = getComputedStyle(e, "::before"); return { anim: cs.animationName + " " + cs.animationIterationCount, after: a.animationName + " " + a.animationIterationCount + " " + a.animationDuration, before: b.animationName + " " + b.animationIterationCount }; }));
  await c.close();
}
await browser.close();
console.log(JSON.stringify(res, null, 1));

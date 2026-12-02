import { createRequire } from "node:module";
const req = createRequire("~/Downloads/Gourmet Log/package.json");
const { chromium } = req("playwright");
const B = "http://localhost:5279";
const browser = await chromium.launch();
const out = [];
const c = await browser.newContext({ viewport: { width: 390, height: 844 } });
for (const [label, url] of [["nearby-direct", "/nearby?state=default"], ["nearby-direct2", "/nearby?state=default"], ["map-direct", "/map?state=default"]]) {
  const p = await c.newPage();
  await p.addInitScript(() => {
    window.__nl = []; const t0 = performance.now();
    const snap = () => {
      const sk = [...document.querySelectorAll(".seed-skeleton")].filter((e) => e.getBoundingClientRect().height > 0 && getComputedStyle(e).visibility !== "hidden").length;
      const op = (() => { const e = document.querySelector(".seed-skeleton"); let o = 1; for (let n = e; n; n = n.parentElement) o *= parseFloat(getComputedStyle(n).opacity || "1"); return e ? Math.round(o * 100) / 100 : null; })();
      window.__nl.push({ t: Math.round(performance.now() - t0), sk, op, txt: (document.querySelector("#root")?.innerText || "").length, wait: document.documentElement.hasAttribute("data-skeleton-wait") });
      if (performance.now() - t0 < 4000) requestAnimationFrame(snap);
    };
    requestAnimationFrame(snap);
  });
  await p.goto(B + url); await p.waitForTimeout(4200);
  const log = await p.evaluate(() => window.__nl);
  const ch = []; let prev = null; for (const l of log) { const k = `${l.sk}/${l.op}/${l.txt > 30}/${l.wait}`; if (k !== prev) { ch.push(l); prev = k; } }
  out.push({ label, ch });
  await p.close();
}
await browser.close();
console.log(JSON.stringify(out, null, 1));

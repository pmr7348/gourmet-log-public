import { createRequire } from "module";
import fs from "fs";
const root = "~/Downloads/Gourmet Log";
const require = createRequire(root + "/package.json");
const { chromium } = require("playwright");
const routes = JSON.parse(fs.readFileSync(root + "/design/04-build/routes.json", "utf8")).routes;
const vps = { mobile: { width: 390, height: 844 }, "mobile-min": { width: 360, height: 800 } };
const out = [];
const browser = await chromium.launch();
const probe = () => {
  const roots = Array.from(document.querySelectorAll(".seed-callout__root, .seed-inline-banner__root"));
  return roots.map((r) => {
    const rb = r.getBoundingClientRect();
    const kids = Array.from(r.querySelectorAll("[class*='seed-callout__'], [class*='seed-inline-banner__']")).filter((e) => e !== r);
    return {
      kind: r.className.includes("callout") ? "callout" : "banner",
      testid: r.getAttribute("data-testid") || (r.closest("[data-testid]")?.getAttribute("data-testid") ?? ""),
      inDialog: !!r.closest("[role=dialog], .seed-content-dialog__content, .seed-bottom-sheet__content"),
      box: [Math.round(rb.x * 10) / 10, Math.round(rb.y * 10) / 10, Math.round(rb.width * 10) / 10, Math.round(rb.height * 10) / 10],
      parts: kids.map((e) => {
        const b = e.getBoundingClientRect();
        const cs = getComputedStyle(e);
        const af = getComputedStyle(e, "::after").content;
        const lh = parseFloat(cs.lineHeight) || 0;
        const range = document.createRange(); range.selectNodeContents(e);
        const rects = Array.from(range.getClientRects()).filter((x) => x.width > 0.5);
        const lines = new Set(rects.map((x) => Math.round(x.top))).size;
        return { cls: e.className.split(" ").find((c) => c.startsWith("seed-")) , y: Math.round(b.y * 10) / 10, bottom: Math.round(b.bottom * 10) / 10, x: Math.round(b.x * 10) / 10, w: Math.round(b.width * 10) / 10, h: Math.round(b.height * 10) / 10, lh, lines, after: af, display: cs.display, text: (e.innerText || "").replace(/\n/g, " / ").slice(0, 90) };
      }),
    };
  });
};
for (const rt of routes) {
  const vlist = rt.viewport || ["mobile"];
  for (const vn of vlist) {
    const ctx = await browser.newContext({ viewport: vps[vn], deviceScaleFactor: 1 });
    const targets = [null, ...(rt.overlays || [])];
    for (const o of targets) {
      const page = await ctx.newPage();
      try {
        await page.goto("http://localhost:5279" + rt.url, { waitUntil: "load" });
        await page.waitForTimeout(700);
        if (o) {
          for (const s of o.open.steps || []) {
            if (s.click) await page.click(`[data-testid="${s.click}"]`, { timeout: 5000 });
            if (s.fill) await page.fill(`[data-testid="${s.fill}"]`, s.value ?? "");
            await page.waitForTimeout(150);
          }
          if (o.open.waitFor) await page.waitForSelector(`[data-testid="${o.open.waitFor}"]`, { timeout: 8000 });
          await page.waitForTimeout(400);
        }
        const res = await page.evaluate(probe);
        if (res.length) out.push({ key: `${rt.screen}.${rt.state}${o ? "." + o.id : ""}`, vp: vn, items: res });
      } catch (e) { out.push({ key: `${rt.screen}.${rt.state}${o ? "." + o.id : ""}`, vp: vn, error: String(e).slice(0, 200) }); }
      await page.close();
    }
    await ctx.close();
  }
}
await browser.close();
fs.writeFileSync(process.argv[2], JSON.stringify(out, null, 1));
console.log(out.length);

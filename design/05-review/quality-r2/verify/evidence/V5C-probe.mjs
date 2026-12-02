import { createRequire } from "node:module";
import { writeFileSync, mkdirSync } from "node:fs";
const req = createRequire("~/Downloads/Gourmet Log/package.json");
import { pathToFileURL } from "node:url"; const _pw = await import(pathToFileURL(req.resolve("playwright")).href); const chromium = _pw.chromium ?? _pw.default.chromium;
const BASE = "http://localhost:5279";
const OUT = "~/Downloads/Gourmet Log/design/05-review/quality-r2/verify/evidence/";
mkdirSync(OUT, { recursive: true });
const VPS = { mobile: { width: 390, height: 844 }, "mobile-min": { width: 360, height: 800 } };
const res = {};
const browser = await chromium.launch();
const wait = (p, ms) => p.waitForTimeout(ms);
async function page(vp, size) {
  const ctx = await browser.newContext({ viewport: size ?? VPS[vp], deviceScaleFactor: 2, acceptDownloads: true });
  const p = await ctx.newPage();
  const errs = [];
  p.on("pageerror", (e) => errs.push(String(e)));
  return { p, ctx, errs };
}
const rect = (p, sel) =>
  p.evaluate((s) => {
    const e = document.querySelector(s);
    if (!e) return null;
    const r = e.getBoundingClientRect();
    return { x: +r.x.toFixed(1), y: +r.y.toFixed(1), w: +r.width.toFixed(1), h: +r.height.toFixed(1), bottom: +r.bottom.toFixed(1) };
  }, sel);
const topbar = (p) =>
  p.evaluate(() => {
    const bar = document.querySelector("[data-testid=screen-top-bar]");
    if (!bar) return null;
    const btn = bar.querySelector(".top-btn--first svg");
    const last = bar.querySelector(".top-btn--last svg");
    const title = bar.querySelector("[data-testid=top-bar-title]");
    const bg = bar.querySelector(".screen-top-bar__bg");
    const circ = bar.querySelector(".top-circle");
    const r = (e) => {
      if (!e) return null;
      const b = e.getBoundingClientRect();
      return { x: +b.x.toFixed(1), y: +b.y.toFixed(1), w: +b.width.toFixed(1), h: +b.height.toFixed(1), right: +b.right.toFixed(1) };
    };
    return {
      past: bar.dataset.past,
      scrolled: bar.dataset.scrolled,
      bar: r(bar),
      icon: r(btn),
      lastIcon: r(last),
      title: title ? { ...r(title), text: title.textContent, opacity: getComputedStyle(title).opacity } : null,
      bgOpacity: bg ? getComputedStyle(bg).opacity : null,
      circleBg: circ ? getComputedStyle(circ).backgroundColor : null,
      scrollY: window.scrollY,
      maxScroll: document.documentElement.scrollHeight - innerHeight,
    };
  });
const lineStartsFn = () => {
  const out = [];
  for (const el of document.querySelectorAll(".doc-body .copy")) {
    const tn = [];
    const w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let n;
    while ((n = w.nextNode())) tn.push(n);
    let prevTop = null;
    for (const t of tn)
      for (let i = 0; i < t.length; i++) {
        const r = document.createRange();
        r.setStart(t, i);
        r.setEnd(t, i + 1);
        const rs = r.getClientRects();
        if (!rs.length) continue;
        const top = Math.round(rs[0].top);
        if (prevTop !== null && top > prevTop + 5) {
          const ch = t.data[i];
          if ("·,.)]".includes(ch)) out.push({ ch, ctx: t.data.slice(Math.max(0, i - 10), i + 10) });
        }
        prevTop = top;
      }
  }
  return out;
};
for (const vp of Object.keys(VPS)) {
  const R = (res[vp] = {});
  // 1. place-detail scroll
  {
    const { p, ctx, errs } = await page(vp);
    await p.goto(BASE + "/place-detail?state=default");
    await wait(p, 1500);
    R.placeDetailName0 = await rect(p, "[data-testid=place-name]");
    R.placeDetail = [];
    for (const y of [0, 150, 200, 230, 260, 290, 320, 400]) {
      await p.evaluate((y) => window.scrollTo(0, y), y);
      await wait(p, 350);
      const tb = await topbar(p);
      const nm = await rect(p, "[data-testid=place-name]");
      R.placeDetail.push({ y, actualY: tb?.scrollY, tb, name: nm });
      if ([0, 230, 290, 400].includes(y)) await p.screenshot({ path: `${OUT}V5C-probe--place-detail-scroll-${y}@${vp}.png`, clip: { x: 0, y: 0, width: VPS[vp].width, height: 240 } });
    }
    await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await wait(p, 400);
    R.placeDetailEnd = await topbar(p);
    R.placeDetailEndName = await rect(p, "[data-testid=place-name]");
    await p.screenshot({ path: `${OUT}V5C-probe--place-detail-scroll-end@${vp}.png` });
    R.placeDetailErrs = errs;
    await ctx.close();
  }
  // 2. policy-document
  for (const st of ["default", "terms"]) {
    const { p, ctx, errs } = await page(vp);
    await p.goto(BASE + `/policy-document?state=${st}`);
    await wait(p, 1500);
    const o = (R["policy-" + st] = {});
    o.top = await topbar(p);
    await p.screenshot({ path: `${OUT}V5C-probe--policy-${st}-top@${vp}.png` });
    o.punctLineStarts = await p.evaluate(lineStartsFn);
    await p.click("[data-testid=doc-toc-trigger]");
    await wait(p, 700);
    await p.screenshot({ path: `${OUT}V5C-probe--policy-${st}-toc-open@${vp}.png` });
    o.tocItems = await p.locator("[data-testid^=doc-toc-item-]").count();
    await p.click("[data-testid=doc-toc-item-5]");
    await wait(p, 1300);
    o.afterToc5 = { sec: await rect(p, "#doc-section-5"), tb: await topbar(p) };
    await p.screenshot({ path: `${OUT}V5C-probe--policy-${st}-toc-5@${vp}.png` });
    o.scroll = [];
    for (const y of [0, 20, 40, 60, 80, 120]) {
      await p.evaluate((y) => window.scrollTo(0, y), y);
      await wait(p, 300);
      const tb = await topbar(p);
      o.scroll.push({
        y,
        past: tb.past,
        title: tb.title?.text ?? null,
        titleOpacity: tb.title?.opacity ?? null,
        docTitle: await p.evaluate(() => {
          const e = document.querySelector("[data-testid=policy-document] .copy");
          const r = e.getBoundingClientRect();
          return { top: Math.round(r.top), bottom: Math.round(r.bottom) };
        }),
        barBottom: tb.bar.y + tb.bar.h,
      });
    }
    await p.evaluate(() => window.scrollTo(0, 60));
    await wait(p, 300);
    await p.screenshot({ path: `${OUT}V5C-probe--policy-${st}-scroll60@${vp}.png`, clip: { x: 0, y: 0, width: VPS[vp].width, height: 200 } });
    await p.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await wait(p, 400);
    await p.click("[data-testid=doc-back-to-top]");
    await wait(p, 1500);
    o.afterBackToTop = await p.evaluate(() => window.scrollY);
    o.errs = errs;
    await ctx.close();
  }
  // 3. search sticky (짧은 창으로 스크롤을 만든다)
  for (const st of ["default", "results"]) {
    const { p, ctx } = await page(vp, { width: VPS[vp].width, height: 480 });
    await p.goto(BASE + `/search?state=${st}`);
    await wait(p, 1500);
    const f0 = await rect(p, "[data-testid=query-input]");
    await p.evaluate(() => window.scrollTo(0, 300));
    await wait(p, 400);
    const f1 = await rect(p, "[data-testid=query-input]");
    const bar = await topbar(p);
    R["search-" + st] = { viewportH: 480, field0: f0, fieldAfterScroll300: f1, scrollY: bar?.scrollY, maxScroll: bar?.maxScroll, barRect: bar?.bar, scrolled: bar?.scrolled };
    await p.screenshot({ path: `${OUT}V5C-probe--search-${st}-scrolled-h480@${vp}.png` });
    await ctx.close();
  }
  // 4. settings: 제목 경계 · 로그인 모달 · 내보내기 실패
  {
    const { p, ctx, errs } = await page(vp);
    await p.goto(BASE + "/settings?state=default");
    await wait(p, 1500);
    R.settingsScroll = [];
    for (const y of [0, 20, 40, 60, 80]) {
      await p.evaluate((y) => window.scrollTo(0, y), y);
      await wait(p, 300);
      const tb = await topbar(p);
      R.settingsScroll.push({ y, actualY: tb.scrollY, past: tb.past, title: tb.title?.text ?? null, opacity: tb.title?.opacity ?? null, barBottom: tb.bar.y + tb.bar.h });
    }
    await p.evaluate(() => window.scrollTo(0, 0));
    await wait(p, 300);
    await p.click("[data-testid=account-row]");
    await wait(p, 1000);
    R.login = { url: p.url(), settingsExportButtons: await p.locator("[data-testid=export-button]").count(), topbar: await topbar(p) };
    await p.screenshot({ path: `${OUT}V5C-probe--settings-login-modal@${vp}.png` });
    await p.keyboard.press("Escape");
    await wait(p, 1000);
    R.loginClosed = { url: p.url(), settingsExportButtons: await p.locator("[data-testid=export-button]").count() };
    await p.screenshot({ path: `${OUT}V5C-probe--settings-login-closed@${vp}.png` });
    await p.evaluate(() => {
      const of = window.fetch;
      window.fetch = (u, o) => (String(u).includes("/api/export") ? Promise.resolve(new Response(null, { status: 500 })) : of(u, o));
    });
    await p.click("[data-testid=export-button]");
    try {
      await p.waitForSelector("[data-testid=export-failed-toast]", { timeout: 4000 });
      R.exportFail = { toast: await p.locator("[data-testid=export-failed-toast]").innerText(), rect: await rect(p, "[data-testid=export-failed-toast]") };
    } catch (e) {
      R.exportFail = { error: String(e).slice(0, 200) };
    }
    await p.mouse.move(5, 5);
    await wait(p, 300);
    await p.screenshot({ path: `${OUT}V5C-probe--settings-export-failed@${vp}.png` });
    R.settingsErrs = errs;
    await ctx.close();
  }
}
await browser.close();
writeFileSync(OUT + "V5C-probe.json", JSON.stringify(res, null, 1));
console.log("done");

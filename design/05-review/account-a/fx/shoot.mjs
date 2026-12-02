// account-a 검수용 임시 촬영 스크립트 — 픽스처(&fx=) 모양을 390 · 360 으로 찍고 몇 가지 DOM 값을 읽는다 (앱 코드는 건드리지 않음)
import { chromium } from "playwright";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = dirname(fileURLToPath(import.meta.url));
const BASE = "http://localhost:5279";
const VPS = { mobile: { width: 390, height: 844 }, "mobile-min": { width: 360, height: 800 } };
const SHOTS = [
  ["home.empty~signed-in-empty-kept", "/home?state=empty&fx=signed-in-empty-kept"],
  ["home.empty~logged-out-faint", "/home?state=empty&fx=logged-out-faint"],
  ["home.empty~account-deleted-empty", "/home?state=empty&fx=account-deleted-empty"],
  ["home.default~account-deleted", "/home?state=default&fx=account-deleted"],
  ["login.migrate~from-settings", "/login?state=migrate&fx=from-settings"],
  ["login.migrate~opened-from-home", "/login?state=migrate&fx=opened-from-home"],
  ["login.migrate~relogin-new", "/login?state=migrate&fx=relogin-new"],
  ["login.migrate-done~merged-menu", "/login?state=migrate-done&fx=merged-menu"],
  ["login.error~server", "/login?state=error&fx=server"],
  ["settings.default~hidden-account", "/settings?state=default&fx=hidden-account", [{ click: "delete-all-button" }], "delete-all-dialog"],
  ["settings.signed-in~deleted-bundle-remain", "/settings?state=signed-in&fx=deleted-bundle-remain"],
  ["visit-detail.default~signed-in", "/visit-detail?state=default&fx=signed-in", [{ click: "more-button" }, { click: "delete-menu-item" }], "delete-dialog"],
];
const tid = (id) => `[data-testid="${id}"]`;
const notes = {};

const browser = await chromium.launch();
for (const [vp, size] of Object.entries(VPS)) {
  const ctx = await browser.newContext({ viewport: size, deviceScaleFactor: 2 });
  for (const [name, url, steps, waitFor] of SHOTS) {
    const page = await ctx.newPage();
    await page.goto(BASE + url, { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    const base = `${name}@${vp}`;
    await page.screenshot({ path: join(OUT, `${base}.png`), fullPage: name.startsWith("settings") });
    if (steps) {
      for (const s of steps) {
        await page.click(tid(s.click));
        await page.waitForTimeout(350);
      }
      await page.waitForSelector(tid(waitFor), { state: "visible" });
      await page.waitForTimeout(700);
      await page.screenshot({ path: join(OUT, `${base}--${waitFor}.png`) });
    }
    await page.close();
  }
  // DOM 확인 ① 띠 닫기 버튼 안에 그려진 것
  {
    const page = await ctx.newPage();
    await page.goto(BASE + "/home?state=login-nudge", { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    const d = page.locator(tid("login-nudge-dismiss"));
    notes[`band-close@${vp}`] = await d.evaluate((el) => ({ html: el.innerHTML, children: el.children.length, rect: el.getBoundingClientRect().toJSON() }));
    await page.locator(tid("band")).screenshot({ path: join(OUT, `zoom-band-login-nudge@${vp}.png`) });
    await page.close();
  }
  // DOM 확인 ② 로그아웃 경고 펼친 뒤 Body 스크롤 · 흐림 마스크 · 체크 표시
  for (const st of ["signed-in", "signed-in-sync-pending"]) {
    const page = await ctx.newPage();
    await page.goto(BASE + `/settings?state=${st}`, { waitUntil: "networkidle" });
    await page.waitForTimeout(900);
    await page.click(tid("logout-button"));
    await page.waitForSelector(tid("logout-dialog"), { state: "visible" });
    await page.waitForTimeout(500);
    await page.click(tid("logout-erase-option"));
    await page.waitForTimeout(1200);
    notes[`erase-warning-body:${st}@${vp}`] = await page.evaluate(() => {
      const dlg = document.querySelector('[data-testid="logout-dialog"]');
      const body = dlg?.querySelector(".seed-content-dialog__body, [class*='body']");
      const link = document.querySelector('[data-testid="export-before-logout"]');
      const lr = link?.getBoundingClientRect();
      const br = body?.getBoundingClientRect();
      return {
        bodyClass: body?.className,
        scrollTop: body?.scrollTop,
        scrollHeight: body?.scrollHeight,
        clientHeight: body?.clientHeight,
        overflowAttr: body?.getAttribute("data-overflow"),
        scrolledAttr: body?.getAttribute("data-scrolled"),
        linkTop: lr?.top,
        linkBottom: lr?.bottom,
        bodyBottom: br?.bottom,
      };
    });
    await page.locator(tid("logout-erase-option")).screenshot({ path: join(OUT, `zoom-erase-option-checked--${st}@${vp}.png`) });
    await page.screenshot({ path: join(OUT, `logout-erase-warning-settled--${st}@${vp}.png`) });
    await page.close();
  }
  await ctx.close();
}
await browser.close();
writeFileSync(join(OUT, "dom-notes.json"), JSON.stringify(notes, null, 2));
console.log(JSON.stringify(notes, null, 2));

const { createRequire } = require("module");
const req = createRequire("~/Downloads/Gourmet Log/package.json");
const { chromium } = req("playwright");
const BASE = "http://localhost:5279";
const T = (id) => `[data-testid="${id}"]`;
const IMG = "~/Downloads/Gourmet Log/public/assets/photo/fixture-food-gomtang.webp";
(async () => {
  const browser = await chromium.launch({ args: ["--use-fake-ui-for-media-stream", "--use-fake-device-for-media-stream"] });
  const out = {};
  async function run(name, w, h, steps) {
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce", permissions: ["camera"] });
    const page = await ctx.newPage();
    const log = []; const errs = [];
    page.on("pageerror", (e) => errs.push(String(e).slice(0, 150)));
    for (const st of steps) {
      try {
        if (st.goto) { await page.goto(BASE + st.goto); await page.waitForTimeout(1200); }
        else if (st.click) {
          const loc = page.locator(T(st.click)).first(); await loc.waitFor({ state: "visible", timeout: 5000 });
          if (st.upload) { const [fc] = await Promise.all([page.waitForEvent("filechooser"), loc.click()]); await fc.setFiles(IMG); }
          else await loc.click();
          await page.waitForTimeout(st.wait ?? 900);
        } else if (st.back) { await page.goBack().catch(() => {}); await page.waitForTimeout(1000); }
        else if (st.key) { await page.keyboard.press(st.key); await page.waitForTimeout(900); }
        else if (st.waitFor) { await page.locator(T(st.waitFor)).first().waitFor({ state: "visible", timeout: 9000 }); await page.waitForTimeout(400); }
        const probe = await page.evaluate((ids) => ({ len: history.length, vis: ids.filter((i) => { const e = document.querySelector(`[data-testid="${i}"]`); return e && e.getClientRects().length > 0; }) }), ["take-receipt", "pick-receipt", "camera-shutter", "use-photo", "attach-receipt", "loading-leave", "retake-receipt", "upload-button", "receipt-add", "login-kakao", "account-row", "settings-button", "result-toast", "edit-line-delete", "save-edit-button", "date-sheet", "time-sheet", "date-sheet-confirm", "time-sheet-confirm", "edit-date-input", "edit-time-input"]);
        log.push({ step: st.label || JSON.stringify(st), url: page.url().replace(BASE, ""), ...probe });
        if (st.shot) await page.screenshot({ path: `${process.argv[2]}/${st.shot}.png` });
      } catch (e) { log.push({ step: st.label || JSON.stringify(st), blocked: String(e.message).split("\n")[0].slice(0, 160), url: page.url().replace(BASE, "") }); break; }
    }
    out[name + "@" + w] = { log, errs };
    await ctx.close();
  }
  const toReceipt = [{ goto: "/home?state=default" }, { click: "upload-button" }, { click: "upload-receipt" }];
  for (const [w, h] of [[390, 844], [360, 800]]) {
    await run("A-camera-use-result-back-back", w, h, [...toReceipt, { click: "take-receipt" }, { click: "camera-shutter" }, { click: "use-photo" }, { waitFor: "attach-receipt" }, { back: 1, label: "back1" }, { back: 1, label: "back2" }]);
    await run("B-camera-back", w, h, [...toReceipt, { click: "take-receipt" }, { back: 1, label: "back-from-camera" }, { back: 1, label: "back2" }]);
    await run("B2-camera-close", w, h, [...toReceipt, { click: "take-receipt" }, { click: "camera-close", label: "close" }, { back: 1, label: "back-after-close" }]);
    await run("C-review-back", w, h, [...toReceipt, { click: "take-receipt" }, { click: "camera-shutter" }, { back: 1, label: "back-from-review" }, { back: 1, label: "back2" }]);
    await run("D-loading-leave", w, h, [...toReceipt, { click: "take-receipt" }, { click: "camera-shutter" }, { click: "use-photo", wait: 150 }, { click: "loading-leave", wait: 900, label: "leave" }, { back: 1, label: "back-after-leave" }]);
    await run("E-error-retake-back", w, h, [{ goto: "/home?state=default" }, { goto: "/receipt?state=error" }, { click: "retake-receipt" }, { back: 1, label: "back-from-camera" }, { back: 1, label: "back2" }]);
    await run("F-visit-camera-result-back", w, h, [{ goto: "/visit-detail/v1?state=default" }, { click: "receipt-add" }, { click: "take-receipt" }, { click: "camera-shutter" }, { click: "use-photo" }, { waitFor: "attach-receipt" }, { back: 1, label: "back1" }, { back: 1, label: "back2" }]);
    await run("G-pick-result-back", w, h, [...toReceipt, { click: "pick-receipt", upload: 1 }, { waitFor: "attach-receipt" }, { back: 1, label: "back1" }, { back: 1, label: "back2" }]);
    await run("H-camera-pick-instead-back", w, h, [...toReceipt, { click: "take-receipt" }, { click: "camera-pick-instead", upload: 1 }, { waitFor: "attach-receipt" }, { back: 1, label: "back1" }]);
    await run("I-login-esc", w, h, [{ goto: "/home?state=default" }, { click: "settings-button" }, { click: "account-row" }, { key: "Escape", label: "esc" }, { back: 1, label: "back-after-esc" }]);
    await run("J-login-direct", w, h, [{ goto: "/login" , label: "direct"}, { key: "Escape", label: "esc" }, { back: 1, label: "back" }]);
  }
  console.log(JSON.stringify(out, null, 1));
  await browser.close();
})();

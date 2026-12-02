// 로그인 중 「기록 전체 삭제」가 서버에 닿지 못할 때 화면 (가짜 서버 offline 스위치)
import { chromium } from "playwright";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
const OUT = dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch();
for (const [vp, size] of [["mobile-min", { width: 360, height: 800 }], ["mobile", { width: 390, height: 844 }]]) {
  const ctx = await b.newContext({ viewport: size, deviceScaleFactor: 2 });
  const p = await ctx.newPage();
  await p.goto("http://localhost:5279/settings?state=signed-in", { waitUntil: "networkidle" });
  await p.waitForTimeout(800);
  await p.evaluate(() => localStorage.setItem("gl.fake.flags", JSON.stringify({ offline: true })));
  await p.click('[data-testid="delete-all-button"]'); await p.waitForTimeout(400);
  await p.click('[data-testid="delete-all-next"]'); await p.waitForTimeout(400);
  await p.click('[data-testid="delete-all-final-ok"]');
  await p.waitForTimeout(1500);
  await p.screenshot({ path: join(OUT, `settings.signed-in~delete-all-offline@${vp}.png`) });
  const toast = await p.locator('[data-testid="result-toast"]').allTextContents().catch(() => []);
  console.log(vp, JSON.stringify(toast));
  await p.evaluate(() => localStorage.removeItem("gl.fake.flags"));
  await ctx.close();
}
await b.close();

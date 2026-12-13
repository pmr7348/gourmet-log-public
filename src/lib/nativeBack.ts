import { Capacitor } from "@capacitor/core";
import { historyDepth } from "./router.tsx";

/**
 * 안드로이드 앱(Capacitor)의 하드웨어 뒤로 가기 — 네이티브에서만 켠다 (웹 번들 동작은 그대로).
 *  1) 열린 시트·다이얼로그가 있으면 닫는다 (SEED 가 Escape 로 닫는 것과 같은 길)
 *  2) 앱 안 이력이 있으면 브라우저 뒤로 가기와 같게 한 칸 뒤로 (popstate → 미저장 이탈 막기도 같은 길)
 *  3) 첫 화면이면 앱을 내린다
 */
export async function setupNativeBack() {
  if (!Capacitor.isNativePlatform()) return;
  const { App } = await import("@capacitor/app");
  await App.addListener("backButton", () => {
    const open = document.querySelector('[role="dialog"], [role="alertdialog"]');
    if (open) {
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", code: "Escape", bubbles: true, cancelable: true }));
      return;
    }
    if (historyDepth() > 0) window.history.back();
    else void App.minimizeApp();
  });
}

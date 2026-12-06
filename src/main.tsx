import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "./styles/brand.css";
import "./styles/app.css";
import "./styles/topbar.css";
import "./styles/motion.css";
import "./styles/found.css";
import "./styles/camera.css";
import "./styles/account.css";
import "./styles/intro.css";
import App from "./App.tsx";
import { setBeforeNavigate } from "./lib/router.tsx";
import { preloadIcons } from "./lib/preload.ts";

// msw 워커: 개발·운영 모두 켠다. 데이터 층(기록을 어디에 두는가)은 mocks/browser.ts 의 initStore 가 주소로 정한다.
//  - 개발 서버의 ?state= 는 시나리오(캡처·검수용), 운영 빌드는 ?state= 를 무시하고 항상 정상 흐름
//  - 워커 등록이 실패해도 앱은 그린다(빈 화면 방지)
async function enableMocking() {
  try {
    const mocks = await import("./mocks/browser.ts");
    const { devState } = await mocks.startMocking();
    // 처음 열 때 어느 화면으로 갈지 (루트 주소 첫 방문 판정 · 예시 모드 표지)
    const landing = mocks.resolveLanding(devState);
    if (landing) window.history.replaceState(null, "", landing);
    // 앱 안 이동 때마다 그 주소의 시나리오(?state= 가 있을 때만)를 건다 — 개발 서버에서만
    if (import.meta.env.DEV) setBeforeNavigate((screen, state, explicit) => mocks.applyScenario(screen, state, explicit));
  } catch (e) {
    console.error("[msw] 워커를 켜지 못했습니다", e);
  }
}

enableMocking().then(() => {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  );
  preloadIcons();
});

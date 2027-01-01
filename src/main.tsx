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
import "./styles/first-run.css";
import "./styles/location-tag.css";
import App from "./App.tsx";
import { AppErrorBoundary, DevCrash } from "./ui/AppError.tsx";
import { setBeforeNavigate } from "./lib/router.tsx";
import { preloadIcons } from "./lib/preload.ts";
import { setupNativeBack } from "./lib/nativeBack.ts";
import { setupNativeAuthReturn } from "./lib/auth/nativeAuth.ts";
import { initNativeStore, nativeSyncFailed } from "./lib/nativeStore.ts";
import { judgeFirstOpen } from "./lib/firstOpen.ts";
import { NOTICES } from "./lib/policy-notices.ts";
import { startNotifyWatcher } from "./lib/notify.ts";
import { Capacitor } from "@capacitor/core";
import { HomeBoot } from "./screens/home/index.tsx";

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

// 시작 준비(저장 되살림 · 사진 이전)가 끝날 때까지 빈 종이색 화면을 보이지 않는다 (design-rules 21-11 · ps-01)
//  - 앱: 시작 화면(스플래시)을 유지하다가 첫 화면을 그린 뒤 숨긴다 (@capacitor/splash-screen · launchAutoHide: false). 10초가 지나도 못 숨기면 안전하게 숨긴다
//  - 웹: 기록함으로 열리는 주소면 준비 중 첫 그림부터 home.loading 과 같은 뼈대(HomeBoot)를 그린다. 뼈대는 6-6 대로 200ms 뒤에 보인다
const native = Capacitor.isNativePlatform();
const rootEl = createRoot(document.getElementById("root")!);

function hideSplash() {
  if (!native) return;
  void import("@capacitor/splash-screen").then((m) => m.SplashScreen.hide({ fadeOutDuration: 0 })).catch((e) => console.error("[splash]", e));
}
if (native) window.setTimeout(hideSplash, 10_000);

function opensHome(): boolean {
  const { pathname, search } = window.location;
  const q = new URLSearchParams(search);
  if (q.has("state") || q.get("demo") === "1") return false;
  if (pathname === "/home") return true;
  if (pathname !== "/" && pathname !== "") return false;
  try {
    return Boolean(window.localStorage.getItem("gl.records.v1"));
  } catch {
    return false;
  }
}

let bootTimer = 0;
if (!native && opensHome()) {
  rootEl.render(<HomeBoot />);
  bootTimer = window.setTimeout(() => document.documentElement.removeAttribute("data-skeleton-wait"), 200);
}

// 앱(Capacitor)에서만: 네이티브 저장소 거울을 먼저 맞춘 뒤(기록 읽기 전에) msw · 첫 렌더를 시작한다
initNativeStore()
  .catch((e) => console.error("[nativeStore]", e))
  // 저장소에 무엇이든 쓰기 전에 — 처음 쓰는 사람 판정 (F26). 캡처 주소(개발 서버 ?state=)는 픽스처가 정한다
  .then(() => {
    if (!nativeSyncFailed && !(import.meta.env.DEV && new URLSearchParams(window.location.search).has("state"))) judgeFirstOpen(NOTICES.map((n) => n.id));
  })
  .then(enableMocking)
  .then(() => {
    window.clearTimeout(bootTimer);
    rootEl.render(
      <StrictMode>
        <AppErrorBoundary onShow={hideSplash}>
          <App />
          {import.meta.env.DEV ? <DevCrash /> : null}
        </AppErrorBoundary>
      </StrictMode>,
    );
    preloadIcons();
    void setupNativeBack();
    void setupNativeAuthReturn();
    // 재방문 · 근처 알림 — 앱에서만: 알림 문구를 넘기고 기록이 바뀌면 감시를 다시 건다 · 알림을 눌러 열리면 식당 상세로
    startNotifyWatcher();
    // 첫 그림이 그려진 뒤 시작 화면을 걷는다
    requestAnimationFrame(() => requestAnimationFrame(hideSplash));
  });

import type { RequestHandler } from "msw";
import { setupWorker } from "msw/browser";
import { db, hasDemoMark, loadStore, realRecordCount, startDemo } from "./data/db.ts";
import { fixtureSeeds } from "./data/fixtures.ts";
import { acc, autoSync, autoSyncHooks, autoSyncReady, isSyncing, loadAccountState, reconcile } from "./data/vault.ts";
import { loginOrigin } from "../lib/auth/fake.ts";
import { contentHash } from "../lib/merge.ts";
import { setRecentScope } from "../lib/recentWords.ts";
import { fixtureClock, resetSeen, setNoticeClock } from "../lib/policy-notices.ts";
import { refreshScreen } from "../lib/router.tsx";
import { handlers, scanHooks } from "./handlers.ts";
import { setFirstOpenFixture } from "../lib/firstOpen.ts";
import { setPhotoLocationFake } from "../lib/photoGate.ts";
import { scenarios } from "./scenarios.ts";

export const worker = setupWorker(...handlers);

/**
 * 화면 id + 상태 id 의 시나리오를 건다 (이전 시나리오는 걷는다).
 * 주소에 ?state= 가 없는 앱 안 이동(explicit=false)은 시나리오를 걸지 않고 기본 핸들러(실제 흐름)만 쓴다.
 * 없는 조합이면 콘솔 오류 + default
 */
export async function applyScenario(screen: string, state: string, explicit = true) {
  worker.resetHandlers();
  // 캡처 흉내는 걷고 시작한다 — 실제 흐름에는 남지 않는다
  setPhotoLocationFake(null);
  setFirstOpenFixture(undefined);
  if (!explicit) return;
  // ?state= 주소(개발 서버 캡처 · 검수)만 — 웹에서도 사진 위치 안내 시트를 열 수 있게 「앱 · 아직 허용 안 함」으로 흉내 낸다
  setPhotoLocationFake("askable");
  setFirstOpenFixture(null);
  const table: Partial<Record<string, Partial<Record<string, RequestHandler[]>>>> = scenarios;
  const byScreen = table[screen];
  if (!byScreen) return;
  let chosen = byScreen[state];
  if (!chosen) {
    console.error(`[msw] 시나리오 없음: ${screen}.${state} — default 로 엽니다`);
    chosen = byScreen.default ?? [];
  }
  worker.use(...chosen);
  // 변경 안내 고정 시계 — 기본은 공지 기간 밖(다른 상태에 띠가 새지 않게) · 읽음 표시도 비운다. 변경 안내 상태의 픽스처가 기간 안으로 옮긴다
  setNoticeClock(fixtureClock("outside"));
  resetSeen();
  // 가짜 세션 픽스처 — 응답보다 먼저 세워 둔다 (화면 코드에는 상태 이름 분기가 없다)
  fixtureSeeds[screen]?.[state]?.();
}

/**
 * 데이터 층 시작 — 이 페이지를 연 주소로 한 번 정한다.
 *   ?demo=1 (또는 이 탭의 예시 표지)  → demo     예시 11건 · 이 탭 sessionStorage · 실제 기록과 따로
 *   개발 서버의 ?state=…              → fixture  캡처·검수용 예시 11건 (저장 안 함)
 *   그 밖(공개본 기본)                  → real     빈 기록으로 시작 · localStorage
 * 운영 빌드는 ?state= 를 읽지 않는다 (주소만 바꿔 오류·빈 화면 상태로 빠지지 않게).
 */
export function initStore() {
  const params = new URLSearchParams(window.location.search);
  const devState = import.meta.env.DEV && params.has("state");
  if (params.get("demo") === "1") startDemo();
  else if (devState) loadStore("fixture");
  else if (hasDemoMark()) loadStore("demo");
  else loadStore("real");
  loadAccountState();
  setRecentScope(db.slot);
  return { devState };
}

/**
 * 처음 열 때 어느 화면으로 갈지 (첫 방문 판정) — 루트 주소(/)만 해당한다.
 * 예시 모드는 소개 없이 기록함. 공개본은 이 브라우저에 실제 기록이 1건 이상이면 기록함, 아니면 소개.
 * ?state= 주소(캡처·검수)는 예외 — 주소가 가리킨 화면을 그대로 연다.
 */
export function resolveLanding(devState: boolean): string | null {
  const { pathname, search } = window.location;
  const params = new URLSearchParams(search);
  const demo = params.get("demo") === "1";
  if (demo && !devState) params.delete("demo"); // 예시 모드는 표지로 이어 간다 — 주소에서 demo=1 을 걷어 뒤로 가기·새로고침으로 되살아나지 않게
  const rest = params.toString();
  const tail = rest ? `?${rest}` : "";
  // 옮기는 도중에 닫았던 앱을 다시 열면 로그인이 남아 있고 기록은 일부만 올라가 있다 — 말없이 숨기지 않고 이어 옮기기를 한 번 묻는다 (pc-73)
  if (!devState && !demo && db.mode === "real" && acc.session?.status === "active" && acc.meta.migrate && acc.meta.migrate.done < acc.meta.migrate.total && pathname !== "/login") {
    loginOrigin.set("home");
    return "/login";
  }
  if (pathname === "/" || pathname === "") {
    if (devState) return null;
    const target = demo || hasDemoMark() || realRecordCount() > 0 ? "/home" : "/onboarding";
    return target + tail;
  }
  return demo && !devState ? pathname + tail : null;
}

/** 워커를 켠다 — 개발·운영 모두 같은 워커 파일(public/mockServiceWorker.js) */
export async function startMocking() {
  // 실제 기록 모드(initStore 와 같은 판정)에서만: 사진 보관소를 열고 옛 기록의 사진 그림을 옮긴다 — 기록을 읽기 전에
  const q = new URLSearchParams(window.location.search);
  if (q.get("demo") !== "1" && !(import.meta.env.DEV && q.has("state")) && !hasDemoMark()) {
    const { startPhotos } = await import("./data/photoMigrate.ts");
    await startPhotos().catch((e) => console.error("[photoStore] 시작 실패", e));
  }
  const { devState } = initStore();
  autoSyncHooks.onSent = () => refreshScreen(); // 자동 올리기가 올린 뒤 계정 상태(설정 요약 · 기록함 띠)를 다시 읽는다 (b3-04)
  scanHooks.onFilled = () => refreshScreen(); // 정리에서 나간 뒤 채워진 식당이 지금 보는 화면에 보이게
  await worker.start({
    onUnhandledRequest: "bypass",
    quiet: true,
    serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` },
  });
  if (devState) {
    const screen = window.location.pathname.split("/").filter(Boolean)[0] ?? "onboarding";
    const params = new URLSearchParams(window.location.search);
    await applyScenario(screen, params.get("state") ?? "default", true);
  }
  // 로그인 중이면 서버와 맞추고 올리지 못한 기록을 올린다 (실제 기록 모드)
  if (!devState && db.mode === "real" && acc.session?.status === "active" && !(acc.meta.migrate && acc.meta.migrate.done < acc.meta.migrate.total)) {
    // 서버에서 바뀐 값을 받았으면 visibilitychange 쪽과 같은 스냅샷 비교로 화면을 다시 그린다 (b3-03)
    const before = snapshot();
    void reconcile()
      .then(() => autoSync())
      .then(() => {
        if (snapshot() !== before) refreshScreen();
      });
  }
  if (!devState && db.mode === "real") watchConnection();
  return { devState };
}

/** 앱 화면으로 돌아올 때 서버와 다시 맞추는 최소 간격 */
const RECONCILE_GAP = 30_000;
let watching = false;
let lastReconcile = Date.now();
const snapshot = () => db.visits.map((r) => `${r.id}:${contentHash(r)}`).join("|") + `#${db.tombs.length}`;

/**
 * 저장 직후 올리기는 vault 의 afterSave 가 한다. 여기서는 그 밖의 두 때를 챙긴다 (실제 기록 모드에서만 걸린다).
 *  - 연결이 돌아왔을 때(online) 올리지 못한 기록을 올린다
 *  - 앱 화면으로 돌아왔을 때(visible, 30초에 한 번) 서버와 맞추고 올린 뒤, 바뀐 것이 있으면 화면 데이터를 다시 받는다
 * 실패는 syncNow · reconcile 이 기존대로 처리한다 (expired · account-deleted · offline)
 */
function watchConnection() {
  if (watching) return;
  watching = true;
  window.addEventListener("online", () => {
    if (autoSyncReady()) void autoSync();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState !== "visible" || !autoSyncReady() || isSyncing()) return;
    if (Date.now() - lastReconcile < RECONCILE_GAP) return;
    lastReconcile = Date.now();
    const before = snapshot();
    void reconcile()
      .then(() => autoSync())
      .then(() => {
        if (snapshot() !== before) refreshScreen();
      });
  });
}

export class ApiError extends Error {
  status: number;
  constructor(status: number) {
    super(`api ${status}`);
    this.status = status;
  }
}

// 읽기 요청의 끊김 방지 — 앱이 오래 백그라운드에 있다 돌아오는 순간 보낸 첫 요청이 영영 끝나지 않는 일이 있다 (서비스 워커가 다시 뜨는 사이).
// 시간이 지나면 끊고 다시 보내고, 화면이 다시 보일 때 끝나지 않은 요청을 다시 보낸다. 쓰기 요청(POST 등)은 중복 위험이 있어 그대로 둔다.
const TIMEOUT_MS = 8000;
const MAX_TRIES = 3;
// 바깥 서비스(카카오 장소 검색)로 나가는 요청 — 서버 안쪽 제한(8초)보다 바깥 제한을 길게 두고 다시 보내지 않는다 (카카오 호출이 늘지 않게)
const OUTER_TIMEOUT_MS = 12000;
const isOuterSearch = (url: string) => /^\/api\/(candidates|places)(\?|$)/.test(url);
// 부수효과가 있는 읽기 — 읽을 때마다 진행률이 오르고 마지막 응답은 식당 조회까지 기다린다. 시간 초과로 다시 보내지 않는다 (화면 복귀 때만 다시 보낸다 — 가짜 서버가 같은 결과를 돌려준다)
const isSideEffectRead = (url: string) => url.startsWith("/api/scan/status");
const restarts = new Set<() => void>();
let listening = false;

function resumeAll() {
  if (document.visibilityState === "hidden") return;
  [...restarts].forEach((fn) => fn());
}
function listenResume() {
  if (listening) return;
  listening = true;
  document.addEventListener("visibilitychange", resumeAll);
  window.addEventListener("pageshow", resumeAll);
  // 앱(Capacitor)은 화면이 다시 보인다는 알림이 늦거나 없을 수 있어 앱 되돌아옴도 듣는다
  void import("@capacitor/core")
    .then(async ({ Capacitor }) => {
      if (!Capacitor.isNativePlatform()) return;
      const { App } = await import("@capacitor/app");
      void App.addListener("appStateChange", (s) => {
        if (s.isActive) resumeAll();
      });
    })
    .catch(() => undefined);
}

// 백그라운드에서 돌아온 뒤 서비스 워커(msw)가 요청을 가로채지 못하면 /api 요청이 앱의 index.html(text/html)로 돌아온다 — 홈이 로딩 뼈대에 멈춘다.
// JSON 이 아닌 HTML 이 오면 워커를 다시 켠 뒤 다시 보내고, 그래도 HTML 이면 한 번만 새로고침한다 (새로고침 반복 방지: 30초 안에는 다시 하지 않는다)
class WorkerMissed extends ApiError {
  constructor() {
    super(0);
  }
}
const RELOAD_KEY = "gl.api.reloadAt";
let recovering: Promise<void> | null = null;
function recoverWorker(): Promise<void> {
  recovering ??= (async () => {
    try {
      const { worker } = await import("../mocks/browser.ts");
      worker.stop();
      await worker.start({ onUnhandledRequest: "bypass", quiet: true, serviceWorker: { url: `${import.meta.env.BASE_URL}mockServiceWorker.js` } });
    } catch (e) {
      console.error("[api] 가짜 서버 워커를 다시 켜지 못했습니다", e);
    }
  })().finally(() => {
    recovering = null;
  });
  return recovering;
}
function reloadOnce() {
  try {
    const last = Number(window.sessionStorage.getItem(RELOAD_KEY) ?? 0);
    if (Date.now() - last < 30_000) return;
    window.sessionStorage.setItem(RELOAD_KEY, String(Date.now()));
  } catch {
    /* 저장 불가면 새로고침하지 않는다 */
    return;
  }
  window.location.reload();
}

async function readOnce<T>(url: string, signal: AbortSignal): Promise<T> {
  const res = await fetch(url, { method: "GET", signal });
  if (!res.ok) throw new ApiError(res.status);
  if ((res.headers.get("content-type") ?? "").includes("text/html")) throw new WorkerMissed();
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

function apiGet<T>(url: string): Promise<T> {
  listenResume();
  return new Promise<T>((resolve, reject) => {
    let tries = 0;
    const timeoutMs = isOuterSearch(url) ? OUTER_TIMEOUT_MS : TIMEOUT_MS;
    const maxTries = isOuterSearch(url) || isSideEffectRead(url) ? 1 : MAX_TRIES;
    let ctrl: AbortController | null = null;
    let timer = 0;
    let done = false;
    const stop = () => {
      done = true;
      window.clearTimeout(timer);
      restarts.delete(restart);
    };
    const start = () => {
      if (done) return;
      tries += 1;
      const mine = new AbortController();
      ctrl = mine;
      timer = window.setTimeout(() => {
        // 시간 초과 — 끊고 다시 (마지막 시도면 실패로)
        mine.abort();
        if (tries >= maxTries) {
          stop();
          reject(new ApiError(0));
        } else start();
      }, timeoutMs);
      readOnce<T>(url, mine.signal).then(
        (v) => {
          if (done || ctrl !== mine) return;
          stop();
          resolve(v);
        },
        (e: unknown) => {
          if (done || ctrl !== mine) return; // 우리가 끊은 시도의 오류는 무시
          if (e instanceof WorkerMissed) {
            // 워커가 요청을 못 가로챘다 — 워커를 다시 켜고 다시 보낸다. 마지막 시도면 새로고침 뒤 재시도
            window.clearTimeout(timer);
            if (tries >= maxTries) {
              stop();
              reloadOnce();
              reject(new ApiError(0));
              return;
            }
            void recoverWorker().then(() => start());
            return;
          }
          stop();
          reject(e instanceof ApiError ? e : new ApiError(0));
        },
      );
    };
    // 화면이 다시 보일 때 — 끝나지 않은 요청을 시도 횟수를 쓰지 않고 다시 보낸다
    const restart = () => {
      if (done) return;
      window.clearTimeout(timer);
      ctrl?.abort();
      tries = Math.max(0, tries - 1);
      start();
    };
    restarts.add(restart);
    start();
  });
}

// 방문을 지운 것을 알린다 — 지난 응답으로 먼저 그리는 곳이 지운 카드를 세우지 않게 (useApi)
const visitDeleted = new Set<(id: string) => void>();
export const onVisitDeleted = (fn: (id: string) => void) => void visitDeleted.add(fn);

export async function api<T>(url: string, init?: { method?: string; body?: unknown }): Promise<T> {
  const method = init?.method ?? "GET";
  if (method === "GET" && init?.body === undefined) return apiGet<T>(url);
  const res = await fetch(url, {
    method,
    headers: init?.body === undefined ? undefined : { "Content-Type": "application/json" },
    body: init?.body === undefined ? undefined : JSON.stringify(init.body),
  });
  if (!res.ok) throw new ApiError(res.status);
  const gone = method === "DELETE" ? /^\/api\/visits\/([^/?]+)$/.exec(url)?.[1] : undefined;
  if (gone) visitDeleted.forEach((fn) => fn(decodeURIComponent(gone)));
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

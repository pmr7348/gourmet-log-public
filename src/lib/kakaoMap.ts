// 카카오맵 JavaScript SDK 모듈 (3단계 D 묶음 · design-rules 19). 시간 · 수준 · 거리 값은 19-1 표가 정한 값이며 이 파일 한 곳에 둔다.
// 지도 위치는 기기 안에서만 쓴다 — 이 모듈은 위치를 어디로도 보내지 않는다 (지도 타일 요청이 받는 것은 지도 범위뿐).

/** 지도 SDK 불러오기 시간 초과(ms) — 스크립트를 부르기 시작한 순간부터 지도 객체를 만들 수 있을 때까지 (19-1) */
export const SDK_TIMEOUT_MS = 10_000;
/** 최대 확대 수준(숫자가 작을수록 확대) · 첫 범위가 들어가는 가장 가까운 수준 · 단일 점 · 현재 위치로 옮길 때 수준 · 서울 시청 수준 (19-1 · 실측은 build-log) */
export const MAX_ZOOM_LEVEL = 1;
export const FIT_MIN_LEVEL = 3;
export const SINGLE_LEVEL = 3;
export const HERE_LEVEL = 3;
/** 흩어짐 기준(25-6) — 핀이 있는 식당 전체를 한 화면에 맞춘 결과의 지도 수준이 이 값 이상이면(화면 폭 약 6km 이상) 가장 최근 방문한 식당 주변으로 연다. 사용자 확인 대기(llm-inferred) */
export const SCATTER_LEVEL = 7;
export const SEOUL_HALL = { lat: 37.5663, lng: 126.9779, level: 4 } as const;
/**
 * 풀리지 않는 묶음 기준 (19-1) — 수준 1 로 확대했을 때 묶음 안 모든 쌍의 화면 거리가 재합침 거리(`--seed-dimension-x14`)보다 가까우면 확대로 풀리지 않는다.
 * 미터 값은 쓰지 않고 토큰 한 곳(x14)을 따라 움직인다 — 지금 지도의 수준 1 m/px 로 환산한다(실측 1px ≈ 0.249m → x14 ≈ 13.9m).
 */
export const SAME_SPOT_TOKEN = "x14";
export const sameSpotMeters = (mppAtMaxZoom: number) => dim(SAME_SPOT_TOKEN) * mppAtMaxZoom;
/** 한국 안 판정(근사 사각형, 경계 포함) — 위도 33~39 · 경도 124~132 (19-1) */
export const inKorea = (lat: number, lng: number) => lat >= 33 && lat <= 39 && lng >= 124 && lng <= 132;
/** 현재 위치 얻기 — getCurrentPosition 옵션 (18-1 과 같은 값) */
export const HERE_OPTIONS = { timeout: 10_000, enableHighAccuracy: false, maximumAge: 60_000 } as const;

export type LatLng = { lat: number; lng: number };

// ── SEED 토큰 → 화면 px (지도 SDK 가 px 숫자를 받는 자리 — 값은 토큰에서 읽는다) ─────────────────────────────
const tokenCache = new Map<string, number>();
export function tokenPx(token: string): number {
  const hit = tokenCache.get(token);
  if (hit !== undefined) return hit;
  const probe = document.createElement("div");
  probe.style.cssText = `position:absolute;visibility:hidden;pointer-events:none;width:var(${token})`;
  document.body.appendChild(probe);
  const px = probe.getBoundingClientRect().width;
  probe.remove();
  if (px > 0) tokenCache.set(token, px);
  return px;
}
export const dim = (n: string) => tokenPx(`--seed-dimension-${n}`);

/** 두 점 사이 직선 거리(m) */
export function meters(a: LatLng, b: LatLng): number {
  const R = 6371008.8;
  const rad = Math.PI / 180;
  const dLat = (b.lat - a.lat) * rad;
  const dLng = (b.lng - a.lng) * rad;
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(a.lat * rad) * Math.cos(b.lat * rad) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(s)));
}

// ── SDK 타입(쓰는 부분만) ────────────────────────────────────────────────────────────────────────────────────
export type KLatLng = { getLat(): number; getLng(): number };
export type KPoint = { x: number; y: number };
export type KBounds = { extend(p: KLatLng): void; getSouthWest(): KLatLng; getNorthEast(): KLatLng };
export type KProjection = { containerPointFromCoords(c: KLatLng): KPoint; coordsFromContainerPoint(p: KPoint): KLatLng };
export type KMap = {
  setCenter(c: KLatLng): void;
  getCenter(): KLatLng;
  setLevel(level: number, opts?: { animate?: boolean | { duration: number }; anchor?: KLatLng }): void;
  getLevel(): number;
  setBounds(b: KBounds, top?: number, right?: number, bottom?: number, left?: number): void;
  getBounds(): KBounds;
  panTo(c: KLatLng): void;
  panBy(dx: number, dy: number): void;
  relayout(): void;
  getProjection(): KProjection;
  setDraggable(b: boolean): void;
};
export type KOverlay = { setMap(m: KMap | null): void; setPosition(c: KLatLng): void; setZIndex(z: number): void };
export type KakaoMaps = {
  load(cb: () => void): void;
  Map: new (el: HTMLElement, opts: { center: KLatLng; level: number }) => KMap;
  LatLng: new (lat: number, lng: number) => KLatLng;
  LatLngBounds: new () => KBounds;
  Point: new (x: number, y: number) => KPoint;
  CustomOverlay: new (opts: { position: KLatLng; content: HTMLElement; xAnchor?: number; yAnchor?: number; zIndex?: number; clickable?: boolean }) => KOverlay;
  event: { addListener(target: unknown, type: string, fn: (...a: unknown[]) => void): void; removeListener(target: unknown, type: string, fn: (...a: unknown[]) => void): void };
};
declare global {
  interface Window {
    kakao?: { maps?: KakaoMaps };
  }
}

/** SDK 를 못 불러온 원인 — 브라우저는 스크립트 실패의 원인을 알려 주지 않는 일이 많다. 가를 수 없으면 network(원인 모름 — 화면이 중립 문구를 쓰고, navigator.onLine 이 거짓일 때만 연결 문구 · 다시 시도가 실제로 다시 부른다, pc-112 · 19-9 ①). 실제 브라우저가 가르는 것은 키 없음(key) · 10초 초과(timeout)뿐이고 domain · quota 는 msw 시나리오(개발용)에서만 열린다 */
export type SdkCause = "network" | "key" | "domain" | "quota" | "timeout";
export class SdkError extends Error {
  cause_: SdkCause;
  constructor(cause: SdkCause) {
    super(cause);
    this.cause_ = cause;
  }
}
/** 다시 눌러도 낫지 않는 원인 — 누르면 서버를 다시 부르지 않고 안내만 갱신한다 (pc-107 · pc-112) */
export const staysBroken = (c: SdkCause) => c === "key" || c === "domain" || c === "quota";

/** 실패한 뒤의 다시 시도는 주소에 시도 번호를 붙인다 — 먼저 부른 요청이 아직 매달려 있어도 브라우저가 그 요청에 얹히지 않고 새로 부른다 */
let attempt = 0;
const sdkUrl = (key: string) => `https://dapi.kakao.com/v2/maps/sdk.js?appkey=${encodeURIComponent(key)}&autoload=false&libraries=clusterer${attempt > 0 ? `&r=${attempt}` : ""}`;

/** 실패한 SDK 요청을 한 번 더 읽어 원인을 가른다 — 응답을 읽을 수 없으면(교차 출처 · 끊김) 가르지 못한다 */
async function classify(url: string): Promise<SdkCause> {
  try {
    const res = await fetch(url, { mode: "cors", cache: "no-store" });
    const text = await res.text().catch(() => "");
    if (res.status === 429 || /quota|limit|exceed|-10\b/i.test(text)) return "quota";
    if (/domain/i.test(text)) return "domain";
    if (res.status === 401 || res.status === 403 || /appkey|app key|key/i.test(text)) return "key";
    return "network";
  } catch {
    return "network";
  }
}

let loading: Promise<KakaoMaps> | null = null;
/** SDK 를 불러와 지도 객체를 만들 수 있을 때까지 기다린다. 성공은 한 번만 불러오고, 실패는 다음 호출이 다시 부른다 */
export function loadKakao(): Promise<KakaoMaps> {
  if (window.kakao?.maps?.Map) return Promise.resolve(window.kakao.maps);
  if (loading) return loading;
  const key = (import.meta.env.VITE_KAKAO_JS_KEY as string | undefined)?.trim();
  if (!key) return Promise.reject(new SdkError("key"));
  const url = sdkUrl(key);
  loading = new Promise<KakaoMaps>((resolve, reject) => {
    const script = document.createElement("script");
    let done = false;
    const finish = (fn: () => void) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      fn();
    };
    const fail = (c: SdkCause) => {
      finish(() => {
        script.remove();
        loading = null;
        attempt += 1;
        reject(new SdkError(c));
      });
    };
    const timer = window.setTimeout(() => fail("timeout"), SDK_TIMEOUT_MS);
    script.src = url;
    script.async = true;
    script.onload = () => {
      const maps = window.kakao?.maps;
      if (!maps?.load) return fail("network");
      try {
        maps.load(() => finish(() => resolve(window.kakao!.maps!)));
      } catch {
        fail("network");
      }
    };
    script.onerror = () => {
      void classify(url).then(fail);
    };
    document.head.appendChild(script);
  });
  return loading;
}

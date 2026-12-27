// 장소 모듈 (2단계 C 묶음) — 카카오 장소 검색(서버 함수 place-search)과 지금 위치 얻기.
// 실제 기록 모드(db.mode real + VITE_SUPABASE_URL · ANON 있음)에서만 진짜 함수를 부른다 (auth 와 같은 조건). 캡처 · 데모 · 픽스처는 가짜(msw)를 그대로 쓴다.
// 시간 · 횟수 값은 design-rules 18-1 이 정한 값이며 이 파일 한 곳에 둔다.
import { useRealServer } from "./auth/index.ts";

/** 이름 검색: 입력을 멈춘 뒤 기다리는 시간(ms) */
export const SEARCH_DEBOUNCE_MS = 350;
/** 이름 검색: 최소 글자 수(앞뒤 공백 뺀 길이) */
export const SEARCH_MIN_CHARS = 2;
/** 위치 허용 물음에 답이 없을 때 포기하는 시간(ms) — 누른 순간부터 */
export const LOCATE_PROMPT_MS = 15_000;
/** 허용된 뒤 위치를 받을 때까지(ms) */
export const LOCATE_FIX_MS = 10_000;
/** 지난 위치를 다시 써도 되는 나이(ms) */
export const LOCATE_MAX_AGE_MS = 60_000;
/** 후보 · 검색 응답 대기 상한(ms) — 넘으면 server 실패 */
export const PLACE_RESPONSE_MS = 8_000;
/** 서버가 기다릴 시간을 주지 않았을 때 기본 대기(초) */
export const DEFAULT_RATE_WAIT_S = 30;
/** 「방금 찍은 사진」 — 찍은 시각이 이 안이면 지금 위치로 찾기를 권한다(ms) */
export const RECENT_PHOTO_MS = 2 * 60 * 60 * 1000;
/** 후보 개수 · 사진 위치 후보 반경(m) — 계약의 후보 3개 · 50m 규칙(「가장 가까워요」) 은 화면이 따른다 */
export const NEARBY_LIMIT = 3;
export const NEARBY_RADIUS_M = 500;
/** 이름 검색이 없을 때 위치 주변 목록(찾기 화면 입력 전)의 크기 · 반경 */
export const AROUND_LIMIT = 15;
export const AROUND_RADIUS_M = 2000;

/** 사진 자동 정리(F1-f)의 「확실함」 기준 — 가장 가까운 후보가 이 거리(m) 안이고, 다음 후보보다 이만큼(m) 이상 더 가까울 때만 식당을 붙인다. 아니면 식당 미정 방문 */
export const AUTO_ASSIGN_MAX_M = 100;
export const AUTO_ASSIGN_GAP_M = 40;
/** 자동 정리가 후보를 찾는 반경(m) — 기준 거리 + 다음 후보를 볼 여유 */
export const AUTO_ASSIGN_SEARCH_M = 200;

export type Coords = { lat: number; lng: number };
export type KakaoPlace = { externalId: string; name: string; category: string; address: string; lat: number; lng: number; distance?: number };
export type PlaceFailReason = "offline" | "server" | "rate-limited";

export class PlaceSearchError extends Error {
  reason: PlaceFailReason;
  /** 요청 수 제한일 때 기다릴 초 */
  waitSec?: number;
  constructor(reason: PlaceFailReason, waitSec?: number) {
    super(reason);
    this.reason = reason;
    this.waitSec = waitSec;
  }
}

/** 이 화면이 진짜 장소 검색을 쓰는가 — 실제 기록 모드일 때만 */
export const useRealPlaces = () => useRealServer();

/** 카카오 장소 번호 → 이 앱의 식당 id. 같은 번호는 늘 같은 id 라 두 번 골라도 하나로 묶인다 */
export const kakaoPlaceId = (externalId: string) => `k-${externalId}`;

// ── 기기 표지 — 서버 함수의 요청 수 제한이 쓰는 무작위 값(사람을 알아보는 값이 아니다) ──────────────
const DEVICE_KEY = "gl.device.v1";
let memoryDevice: string | null = null;
/** 기기 표지 — 장소 검색 · 영수증 읽기 서버 함수가 함께 쓴다 */
export function deviceId(): string {
  try {
    let id = window.localStorage.getItem(DEVICE_KEY);
    if (!id) {
      id = crypto.randomUUID();
      window.localStorage.setItem(DEVICE_KEY, id);
    }
    return id;
  } catch {
    memoryDevice ??= crypto.randomUUID();
    return memoryDevice;
  }
}

// ── 요청 수 제한 중에는 서버를 부르지 않는다 ───────────────────────────────────────────────
let limitedUntil = 0;
/** 제한이 풀릴 때까지 남은 초(올림) — 제한 중이 아니면 0 */
export const rateWaitLeft = () => Math.max(0, Math.ceil((limitedUntil - Date.now()) / 1000));
const setLimited = (sec: number) => {
  limitedUntil = Date.now() + sec * 1000;
};

type FnBody = { places?: KakaoPlace[]; area?: string; error?: string; retryAfter?: number };

async function call(body: Record<string, unknown>): Promise<{ places: KakaoPlace[]; area?: string }> {
  const left = rateWaitLeft();
  if (left > 0) throw new PlaceSearchError("rate-limited", left);
  const ctl = new AbortController();
  const timer = window.setTimeout(() => ctl.abort(), PLACE_RESPONSE_MS);
  try {
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string;
    const res = await fetch(`${import.meta.env.VITE_SUPABASE_URL as string}/functions/v1/place-search`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
      body: JSON.stringify({ deviceId: deviceId(), ...body }),
      signal: ctl.signal,
    });
    const data = (await res.json().catch(() => null)) as FnBody | null;
    if (res.status === 429 || data?.error === "rate-limited") {
      const header = Number(res.headers.get("Retry-After"));
      const sec = Math.ceil(data?.retryAfter ?? (Number.isFinite(header) && header > 0 ? header : DEFAULT_RATE_WAIT_S));
      setLimited(sec);
      throw new PlaceSearchError("rate-limited", sec);
    }
    if (!res.ok || !data || !Array.isArray(data.places)) throw new PlaceSearchError(data?.error === "offline" ? "offline" : "server");
    return { places: data.places, area: data.area };
  } catch (e) {
    if (e instanceof PlaceSearchError) throw e;
    // 응답을 8초 안에 못 받음 → server · 연결 자체가 안 됨(브라우저가 오프라인이라고 알림) → offline
    if (ctl.signal.aborted) throw new PlaceSearchError("server");
    throw new PlaceSearchError(navigator.onLine ? "server" : "offline");
  } finally {
    window.clearTimeout(timer);
  }
}

/** 주변 후보 — 음식점 + 카페를 합쳐 가까운 순 */
export const searchNearby = (at: Coords, opts: { limit?: number; radius?: number } = {}) =>
  call({ mode: "nearby", x: at.lng, y: at.lat, limit: opts.limit ?? NEARBY_LIMIT, radius: opts.radius ?? NEARBY_RADIUS_M });

/** 이름 검색 — 위치가 있으면 가까운 순 */
export const searchByName = (query: string, at?: Coords | null) => call({ mode: "search", query, ...(at ? { x: at.lng, y: at.lat } : {}) });

// ── 지금 위치 얻기 ──────────────────────────────────────────────────────────────────────────
export type LocateReason = "blocked" | "dismissed" | "timeout" | "unsupported";
export class LocateError extends Error {
  reason: LocateReason;
  constructor(reason: LocateReason) {
    super(reason);
    this.reason = reason;
  }
}

/** 이 앱을 연 동안 위치가 막힌(차단 · 미지원) 적이 있는가 — 같은 이유로 누르게 하지 않는다(pc-101) */
let deniedMemory: "blocked" | "unsupported" | null = null;
export const rememberDenied = (r: LocateReason) => {
  if (r === "blocked" || r === "unsupported") deniedMemory = r;
};

/** 누르기 전에 위치를 못 쓴다고 알 수 있는가 — 위치 기능 없음 · 권한이 차단 · 앞서 막힌 적 */
export async function probeLocateDenied(): Promise<"blocked" | "unsupported" | null> {
  if (deniedMemory) return deniedMemory;
  if (!("geolocation" in navigator)) return "unsupported";
  try {
    const st = await navigator.permissions?.query({ name: "geolocation" });
    if (st?.state === "denied") return "blocked";
  } catch {
    /* 권한 조회를 못 하는 브라우저는 눌러 봐야 안다 */
  }
  return null;
}

/**
 * 지금 위치 한 번. 허용 물음에 15초 답이 없으면 timeout, 허용된 뒤 10초 안에 못 받아도 timeout (모두 25초 안에 끝난다 — pc-100).
 * 거절 · 닫음을 브라우저가 가르지 못하면 dismissed 로 둔다(눌러도 잃는 것 없음).
 */
export function locateNow(): Promise<Coords> {
  return new Promise((resolve, reject) => {
    if (!("geolocation" in navigator)) {
      reject(new LocateError("unsupported"));
      return;
    }
    let settled = false;
    let timer = 0;
    const finish = (fn: () => void) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      fn();
    };
    const arm = (ms: number) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => finish(() => reject(new LocateError("timeout"))), ms);
    };
    arm(LOCATE_PROMPT_MS);
    // 허용 물음이 끝나 허용되면 남은 시간을 위치 받기 시간으로 바꾼다 (브라우저 timeout 은 허용 뒤부터만 센다)
    void navigator.permissions
      ?.query({ name: "geolocation" })
      .then((st) => {
        if (st.state === "granted") arm(LOCATE_FIX_MS + 500);
        st.onchange = () => {
          if (st.state === "granted" && !settled) arm(LOCATE_FIX_MS + 500);
        };
      })
      .catch(() => undefined);
    navigator.geolocation.getCurrentPosition(
      (pos) => finish(() => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude })),
      (err) => {
        if (err.code !== err.PERMISSION_DENIED) {
          finish(() => reject(new LocateError("timeout")));
          return;
        }
        // 허용 안 함: 권한이 차단으로 바뀌었으면 blocked, 아직 묻기 상태면(창을 닫음) dismissed
        void (async () => {
          let reason: LocateReason = "dismissed";
          try {
            const st = await navigator.permissions?.query({ name: "geolocation" });
            if (st?.state === "denied") reason = "blocked";
          } catch {
            /* 가를 수 없으면 dismissed */
          }
          rememberDenied(reason);
          finish(() => reject(new LocateError(reason)));
        })();
      },
      { enableHighAccuracy: false, timeout: LOCATE_FIX_MS, maximumAge: LOCATE_MAX_AGE_MS },
    );
  });
}

/** 사진 찍은 시각이 지금부터 2시간 안인가 — 시각이 없거나 믿을 수 없거나 지금보다 뒤면 아니다 (pc-98) */
export function isRecentPhoto(takenAt: string | undefined, known: boolean | undefined, now = Date.now()): boolean {
  if (!takenAt || known === false) return false;
  const at = Date.parse(takenAt);
  if (!Number.isFinite(at)) return false;
  const age = now - at;
  return age >= 0 && age <= RECENT_PHOTO_MS;
}

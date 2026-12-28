// 식당을 찾는 사진 고르기의 「사진 속 위치 읽기」 흐름 (flows F27) — 안드로이드 앱에서만 안내 시트 · 권한이 선다. 웹은 늘 예전 그대로.
// 영수증 · 식당 상세 · 방문 상세의 사진 추가는 이 파일을 쓰지 않는다 (pickFiles 를 바로 부른다)
import { useEffect, useRef, useSyncExternalStore } from "react";
import { armLocationPick, getLastPick, getPhotoLocationState, isPhotoLocationApp, requestPhotoLocation } from "./photo-pick.ts";
import type { PhotoLocationAnswer, PhotoLocationState } from "./photo-pick.ts";
import { pickFiles } from "./upload.ts";

/** 사진 위치를 읽지 않고 고른 뒤의 사정 — askable 다시 물을 수 있음 · blocked 휴대폰 설정에서만 */
export type LocationOff = "askable" | "blocked";
export type SheetChoice = "continue" | "skip" | "cancel";

// ── 개발 서버 캡처 전용 흉내 (앱 · 권한 없음) — 배포 빌드에서는 아무 일도 하지 않아 실제 사용자 경로에 새지 않는다 ──
let fake: LocationOff | null = null;
export function setPhotoLocationFake(v: LocationOff | null) {
  if (import.meta.env.DEV) fake = v;
}

const isApp = () => fake !== null || isPhotoLocationApp();
const readState = (): Promise<{ state: PhotoLocationState; lastAnswer: PhotoLocationAnswer }> => (fake !== null ? Promise.resolve({ state: fake, lastAnswer: "none" }) : getPhotoLocationState());

// ── 안내 시트를 한 번 고른 적 (이 기기) — 「계속」 · 「위치 없이 고르기」 뒤에는 자동으로 다시 띄우지 않는다 ──
const SHEET_KEY = "gl.photo-sheet.v1";
function decided(): "continue" | "skip" | null {
  if (fake !== null) return null;
  try {
    const v = window.localStorage.getItem(SHEET_KEY);
    return v === "continue" || v === "skip" ? v : null;
  } catch {
    return null;
  }
}
function remember(v: "continue" | "skip") {
  if (fake !== null) return;
  try {
    window.localStorage.setItem(SHEET_KEY, v);
  } catch {
    /* 저장 못 하면 다음에도 한 번 더 보인다 */
  }
}

// ── 시트 요청 (화면은 ui/PhotoLocationSheet 하나) ──
type Request = { later: boolean; /** 앞 시트의 어둠을 이어받는다 (6-5) */ inherit: boolean; answer: (c: SheetChoice) => void };
let request: Request | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
export const useSheetRequest = () => useSyncExternalStore(subscribe, () => request);

function askSheet(later: boolean, inherit = false): Promise<SheetChoice> {
  request?.answer("cancel");
  return new Promise((resolve) => {
    request = {
      later,
      inherit,
      answer: (c) => {
        if (!request) return;
        request = null;
        emit();
        resolve(c);
      },
    };
    emit();
  });
}

/** 네이티브가 느리거나 실패해도 고르기는 이어진다 — 사용자 누름의 효력(5초) 안에서 input.click() 이 불려야 한다 */
const soon = <T>(p: Promise<T>, fallback: T, ms = 800): Promise<T> => Promise.race([p.catch(() => fallback), new Promise<T>((r) => window.setTimeout(() => r(fallback), ms))]);

type Plan = { sheet: boolean; arm: boolean };
async function plan(explicit: boolean): Promise<Plan> {
  if (!isApp()) return { sheet: false, arm: false };
  const { state, lastAnswer } = await soon(readState(), { state: "unsupported" as PhotoLocationState, lastAnswer: "none" as PhotoLocationAnswer });
  if (state === "granted") return { sheet: false, arm: true };
  if (state !== "askable") return { sheet: false, arm: false };
  if (explicit) return { sheet: true, arm: false };
  if (!decided()) return { sheet: true, arm: false };
  // 허용했다가 만료 — 시트 없이 시스템 요청부터. 「허용 안 함」 · 「위치 없이 고르기」 · 답 없이 닫음은 다시 묻지 않는다
  if (decided() === "continue" && (lastAnswer === "all" || lastAnswer === "limited")) return { sheet: false, arm: true };
  return { sheet: false, arm: false };
}

export type PlacePick = { files: File[]; locationOff: LocationOff | null };

/** 안내 시트를 띄울 때만 부른다 — 열려 있는 앞 겹침을 내린 뒤 돌아온다. 안내가 없으면 부르지 않아 고르기 창이 누른 자리에서 열린다 */
export type BeforeSheet = () => Promise<void>;

/** 식당을 찾는 사진 고르기 — 시트를 뒤로 · 바깥 누름으로 닫거나 고르기 창을 닫으면 null. explicit = 사용자가 「위치 읽기 허용」을 직접 눌렀다 */
export async function pickPlacePhotos({ explicit = false, beforeSheet }: { explicit?: boolean; beforeSheet?: BeforeSheet } = {}): Promise<PlacePick | null> {
  const p = await plan(explicit);
  let arm = p.arm;
  if (p.sheet) {
    await beforeSheet?.();
    const choice = await askSheet(false, Boolean(beforeSheet));
    if (choice === "cancel") return null;
    remember(choice);
    arm = choice === "continue";
  }
  if (arm) await soon(armLocationPick(), undefined);
  const files = await pickFiles(true);
  if (files.length === 0) return null;
  return { files, locationOff: await offNow() };
}

/** 방금 고른 사진의 위치를 읽었는가 — 읽지 않았고 앱이면 그 사정 */
async function offNow(): Promise<LocationOff | null> {
  if (!isApp()) return null;
  const last = await soon(getLastPick(), { readLocation: false, answer: "none" as PhotoLocationAnswer });
  if (last.readLocation) return null;
  const { state } = await soon(readState(), { state: "unsupported" as PhotoLocationState, lastAnswer: "none" as PhotoLocationAnswer });
  return state === "askable" || state === "blocked" ? state : null;
}

export type AllowResult = "allowed" | "limited" | "denied" | "cancel";

/** 결과 화면의 「위치 읽기 허용하기」 — 시트(둘째 버튼 「나중에」) 뒤 권한만 묻는다. 고르기 창은 열지 않는다 */
export async function allowFromResult(): Promise<{ result: AllowResult; state: LocationOff | null }> {
  const choice = await askSheet(true);
  if (choice !== "continue") return { result: "cancel", state: null };
  remember("continue");
  const answer = await requestPhotoLocation();
  if (answer === "all") return { result: "allowed", state: null };
  if (answer === "limited") return { result: "limited", state: null };
  // none = 창이 뜨지 않았다 — 거절이 아니다. 이미 허용돼 있으면 허용, 아니면 막힌 것이다
  const { state } = await readState();
  if (state === "granted") return { result: "allowed", state: null };
  return { result: "denied", state: state === "blocked" ? "blocked" : "askable" };
}

/**
 * 위치 안내가 선 화면 — 앱이 앞으로 돌아올 때마다 권한을 다시 읽는다 (flows F27). 읽기만 하고 시스템 창 · 고르기 창을 열지 않는다
 */
export function useLocationResume(active: boolean, onState: (state: PhotoLocationState) => void) {
  const latest = useRef(onState);
  latest.current = onState;
  useEffect(() => {
    if (!active || !isPhotoLocationApp()) return;
    let alive = true;
    let remove: (() => void) | undefined;
    const read = () => {
      if (document.visibilityState === "hidden") return;
      void getPhotoLocationState().then(({ state }) => alive && latest.current(state));
    };
    document.addEventListener("visibilitychange", read);
    // 앱은 화면이 다시 보인다는 알림이 늦거나 없을 수 있어 앱 되돌아옴도 듣는다
    void import("@capacitor/app").then(async ({ App }) => {
      const h = await App.addListener("appStateChange", (s) => {
        if (s.isActive) read();
      });
      if (alive) remove = () => void h.remove();
      else void h.remove();
    });
    return () => {
      alive = false;
      document.removeEventListener("visibilitychange", read);
      remove?.();
    };
  }, [active]);
}

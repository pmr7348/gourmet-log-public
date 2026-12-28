// 사진 속 위치 읽기 (안드로이드 앱 전용 · flows F27) — 네이티브 쪽은 android/…/PhotoPickPlugin · PhotoChromeClient · PhotoLocation.
// 웹에서는 모두 안전한 기본값(unsupported · none · 아무 일 없음)이다.
import { Capacitor, registerPlugin } from "@capacitor/core";

/** granted 지금 읽을 수 있음 · askable 시스템 창을 띄울 수 있음 · blocked 더 못 물음(설정으로) · unsupported 웹 또는 권한이 필요 없는 버전 */
export type PhotoLocationState = "granted" | "askable" | "blocked" | "unsupported";
/** none = 시스템 창을 띄우지 않음 */
export type PhotoLocationAnswer = "all" | "limited" | "denied" | "dismissed" | "none";

type PhotoPickPlugin = {
  getState(): Promise<{ state: PhotoLocationState; lastAnswer: PhotoLocationAnswer }>;
  arm(): Promise<void>;
  getLastPick(): Promise<{ readLocation: boolean; answer: PhotoLocationAnswer }>;
  requestLocation(): Promise<{ answer: PhotoLocationAnswer }>;
  openSettings(): Promise<void>;
};

const plugin = registerPlugin<PhotoPickPlugin>("PhotoPick");

export const isPhotoLocationApp = (): boolean => Capacitor.getPlatform() === "android";

/** 웹이거나 네이티브 호출이 실패하면 fallback — 고르기 자체는 막지 않는다 */
async function call<T>(run: () => Promise<T>, fallback: T): Promise<T> {
  if (!isPhotoLocationApp()) return fallback;
  try {
    return await run();
  } catch (e) {
    console.warn("PhotoPick", e);
    return fallback;
  }
}

export const getPhotoLocationState = (): Promise<{ state: PhotoLocationState; lastAnswer: PhotoLocationAnswer }> =>
  call(() => plugin.getState(), { state: "unsupported", lastAnswer: "none" });

/** 바로 다음 이미지 고르기 한 번만 위치 읽기 방식으로 연다 (5초 안에 열리지 않으면 풀린다). 기다린 뒤 곧바로 input.click() */
export const armLocationPick = (): Promise<void> => call(() => plugin.arm(), undefined);

/** 방금 이미지 고르기의 결과 — input 의 change · cancel 뒤에 부른다 */
export const getLastPick = (): Promise<{ readLocation: boolean; answer: PhotoLocationAnswer }> =>
  call(() => plugin.getLastPick(), { readLocation: false, answer: "none" });

/** 사진을 고르지 않고 권한만 묻는다 */
export const requestPhotoLocation = (): Promise<PhotoLocationAnswer> =>
  call(async () => (await plugin.requestLocation()).answer, "none");

/** 이 앱의 휴대폰 설정 열기 */
export const openPhotoSettings = (): Promise<void> => call(() => plugin.openSettings(), undefined);

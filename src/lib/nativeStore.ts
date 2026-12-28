// 앱(Capacitor) 저장 보강 — localStorage 쓰기를 네이티브 저장소(SharedPreferences · @capacitor/preferences)에 즉시 거울로 남긴다.
// 이유: 앱 WebView 의 localStorage 는 지연 기록이라 저장 직후(약 1초 안) 강제 종료하면 사라질 수 있다.
// 정본: 앱에서는 Preferences 가 정본이다 (시작 때 Preferences → localStorage 로 되살린다. 단, 처음 한 번은 localStorage → Preferences 로 옮긴다).
// 웹 · 예시(sessionStorage) · 캡처 모드는 이 파일이 아무것도 하지 않는다. 읽기는 그대로 동기(localStorage)다.
import { Capacitor } from "@capacitor/core";
import { Preferences } from "@capacitor/preferences";

const MARK = "gl.native.migrated.v1";
const ls = (): Storage | null => {
  try {
    return window.localStorage;
  } catch {
    return null;
  }
};

let ready = false;
/** 시작 동기화가 실패했다 — 저장값이 덜 되살아났을 수 있어 「처음 쓰는 사람」 판정을 하지 않는다 (F26) */
export let nativeSyncFailed = false;

/** 앱에서만 켠다 — 첫 렌더 · msw 시작 전에 부른다 (await) */
export async function initNativeStore(): Promise<void> {
  if (!Capacitor.isNativePlatform()) return;
  const st = ls();
  if (!st) return;
  // 원래 메서드를 잡아 둔다 (거울 덮어쓰기 전에 · 되살릴 때는 거울을 다시 부르지 않는다)
  const proto = Storage.prototype;
  const rawSet = proto.setItem;
  const rawRemove = proto.removeItem;
  const rawClear = proto.clear;
  try {
    const { keys } = await Preferences.keys();
    if (!keys.includes(MARK)) {
      // 처음 실행(이전) — localStorage 의 기존 값(로그인 세션 · 기록)을 Preferences 로 옮긴다. 로그인이 풀리지 않는다
      const jobs: Promise<void>[] = [];
      for (let i = 0; i < st.length; i++) {
        const k = st.key(i);
        const v = k === null ? null : st.getItem(k);
        if (k !== null && v !== null) jobs.push(Preferences.set({ key: k, value: v }));
      }
      await Promise.all(jobs);
      await Preferences.set({ key: MARK, value: "1" });
    } else {
      // 이후 — Preferences 가 정본: 다르거나 없는 값은 되살리고, Preferences 에 없는(지운) 키는 localStorage 에서도 지운다
      const want = keys.filter((k) => k !== MARK);
      const vals = await Promise.all(want.map(async (k) => [k, (await Preferences.get({ key: k })).value] as const));
      for (const [k, v] of vals) if (v !== null && st.getItem(k) !== v) rawSet.call(st, k, v);
      const stale: string[] = [];
      for (let i = 0; i < st.length; i++) {
        const k = st.key(i);
        if (k !== null && !want.includes(k)) stale.push(k);
      }
      for (const k of stale) rawRemove.call(st, k);
    }
  } catch (e) {
    // 거울을 못 읽으면 지금 localStorage 그대로 쓴다 (거울 쓰기는 켠다)
    nativeSyncFailed = true;
    console.error("[nativeStore] 시작 동기화 실패", e);
  }

  const mirror = (p: Promise<unknown>) => void p.catch((e) => console.error("[nativeStore] 거울 쓰기 실패", e));
  // 쓰기가 localStorage 에 성공했을 때만 거울에 남긴다 — 공간 부족 · 막힘 판정(예외)은 기존 그대로 호출자에게 간다
  proto.setItem = function (this: Storage, key: string, value: string) {
    rawSet.call(this, key, value);
    if (this === st) mirror(Preferences.set({ key: String(key), value: String(value) }));
  };
  proto.removeItem = function (this: Storage, key: string) {
    rawRemove.call(this, key);
    if (this === st) mirror(Preferences.remove({ key: String(key) }));
  };
  proto.clear = function (this: Storage) {
    rawClear.call(this);
    if (this === st) mirror(Preferences.clear().then(() => Preferences.set({ key: MARK, value: "1" })));
  };
  ready = true;

  // 백그라운드 · 닫힘 직전에 한 번 더 전체를 흘려 쓴다 (거울 쓰기가 빠진 것이 있어도 메운다)
  const flush = () => {
    if (!ready) return;
    for (let i = 0; i < st.length; i++) {
      const k = st.key(i);
      const v = k === null ? null : st.getItem(k);
      if (k !== null && v !== null) mirror(Preferences.set({ key: k, value: v }));
    }
  };
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") flush();
  });
  window.addEventListener("pagehide", flush);
  try {
    const { App } = await import("@capacitor/app");
    void App.addListener("pause", flush);
    void App.addListener("appStateChange", (s) => {
      if (!s.isActive) flush();
    });
  } catch {
    /* 앱 플러그인이 없으면 위 두 이벤트만 쓴다 */
  }
}

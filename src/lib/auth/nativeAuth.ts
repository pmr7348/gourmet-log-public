// 안드로이드 앱(Capacitor) 전용 카카오 로그인 길 — 웹 번들에서는 어디서도 부르지 않는다.
// 앱 origin 은 https://localhost 라 외부로 나간 뒤 그 주소로 돌아올 수 없다. 그래서 ① 맞춤 탭(Chrome Custom Tab)으로 수퍼베이스 → 카카오를 열고
// ② 돌아올 주소를 앱 전용 주소(com.refeat.app://login)로 두어, ③ 그 주소가 앱을 깨우면 웹과 같은 /login?code= 로 다시 열어 기존 처리를 그대로 탄다.
import { Capacitor } from "@capacitor/core";
import type { SupabaseClient } from "@supabase/supabase-js";

const APP_REDIRECT = "com.refeat.app://login";
/** 맞춤 탭이 닫힌 뒤 앱 주소가 늦게 올 수 있어 기다리는 시간(ms) */
const GRACE_MS = 1500;

let returned = false;
let graceTimer: number | null = null;

/** 수퍼베이스에서 카카오 로그인 주소를 받아 맞춤 탭으로 연다 */
export async function openNativeKakaoLogin(sb: SupabaseClient) {
  const { Browser } = await import("@capacitor/browser");
  returned = false;
  const { data, error } = await sb.auth.signInWithOAuth({ provider: "kakao", options: { redirectTo: APP_REDIRECT, skipBrowserRedirect: true } });
  if (error || !data.url) {
    // 주소를 못 받으면 결과 없이 돌아온 것과 같다 — /login 을 다시 열어 취소 상태로
    window.location.replace("/login");
    return;
  }
  await Browser.open({ url: data.url });
}

/** 앱 시작 때 한 번 — 앱 전용 주소로 돌아오는 결과 · 맞춤 탭 닫힘을 듣는다 (네이티브일 때만) */
export async function setupNativeAuthReturn() {
  if (!Capacitor.isNativePlatform()) return;
  const [{ App }, { Browser }] = await Promise.all([import("@capacitor/app"), import("@capacitor/browser")]);
  await App.addListener("appUrlOpen", ({ url }) => {
    if (!url.startsWith(APP_REDIRECT)) return;
    returned = true;
    if (graceTimer !== null) window.clearTimeout(graceTimer);
    void Browser.close().catch(() => undefined);
    const q = url.indexOf("?");
    // 웹이 카카오에서 돌아올 때와 같은 주소로 다시 연다 (확인값은 localStorage · 연 곳은 sessionStorage 에 있어 그대로 이어진다)
    window.location.replace(`/login${q >= 0 ? url.slice(q) : ""}`);
  });
  await Browser.addListener("browserFinished", () => {
    if (returned) return;
    // 사용자가 맞춤 탭을 닫았다 — 앱 주소가 곧 올 수도 있으니 잠깐 기다린 뒤에도 없으면 취소(결과 없이 돌아옴 = loginPending 이 취소로 본다)
    graceTimer = window.setTimeout(() => {
      if (!returned && window.location.pathname === "/login") window.location.replace("/login");
    }, GRACE_MS);
  });
}

// 인증 · 원격 저장 구현 고르기 — 앱 코드는 이 파일의 auth · remote 만 본다.
// 진짜(수퍼베이스 + 카카오)는 두 조건이 모두 맞을 때만: ① 실제 기록 모드(db.mode === "real") ② 환경 값 VITE_SUPABASE_URL · VITE_SUPABASE_ANON_KEY 가 있음.
// 하나라도 아니면 가짜(fake.ts · msw)를 그대로 쓴다 — 캡처 · 데모 · 픽스처(?state= · ?demo=1 · &fx=)는 서버 상태에 흔들리지 않는다.
// 고르는 때는 부를 때마다다(모드는 앱 시작 때 정해지지만 import 순서에 기대지 않는다).
import { db } from "../../mocks/data/db.ts";
import { fakeAuth, fakeRemote } from "./fake.ts";
import { supabaseAuth, supabaseRemote } from "./supabase.ts";
import type { AuthClient, RemoteStore } from "./types.ts";

const hasEnv = Boolean(import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY);
/** 확인용 스위치 — localStorage gl.auth.impl = "fake" 면 실제 기록 모드여도 가짜를 쓴다(눌러 확인 스크립트가 가짜 카카오로 흐름을 돌 때). 사용자 화면에는 없다 */
const forcedFake = () => {
  try {
    return window.localStorage.getItem("gl.auth.impl") === "fake";
  } catch {
    return false;
  }
};
export const useRealServer = () => hasEnv && db.mode === "real" && !forcedFake();

export const auth: AuthClient = {
  startLogin: () => (useRealServer() ? supabaseAuth : fakeAuth).startLogin(),
  readReturn: (search) => (useRealServer() ? supabaseAuth : fakeAuth).readReturn(search),
  exchange: (code) => (useRealServer() ? supabaseAuth : fakeAuth).exchange(code),
  deleteAccount: (id) => (useRealServer() ? supabaseAuth : fakeAuth).deleteAccount(id),
  signOut: () => (useRealServer() ? (supabaseAuth.signOut?.() ?? Promise.resolve()) : Promise.resolve()),
};
export const remote: RemoteStore = {
  pull: (id) => (useRealServer() ? supabaseRemote : fakeRemote).pull(id),
  push: (id, records, places) => (useRealServer() ? supabaseRemote : fakeRemote).push(id, records, places),
  deleteAll: (id) => (useRealServer() ? supabaseRemote : fakeRemote).deleteAll(id),
};
export * from "./types.ts";

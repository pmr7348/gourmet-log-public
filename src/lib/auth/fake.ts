// 가짜 구현 — 가짜 서버(msw `/api/fake-server/*`, src/mocks/fakeServer.ts)를 부른다.
// 카카오로 나갔다 돌아오는 흐름은 실제로 주소가 바뀐다: 앱 → /fake-kakao.html(가짜 카카오 화면) → /login?code=…
import type { AuthClient, LoginReturn, RemotePlace, RemoteRecord, RemoteStore } from "./types.ts";
import { AuthError } from "./types.ts";

const ORIGIN_KEY = "gl.login.origin";
const FINISHED_KEY = "gl.login.finished";
const PENDING_KEY = "gl.login.pending";
const RECEIPT_KEY = "gl.login.receipt";
const INTRO_KEY = "gl.login.from-intro";

async function call<T>(url: string, init?: { method?: string; body?: unknown }): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, { method: init?.method ?? "GET", headers: init?.body === undefined ? undefined : { "Content-Type": "application/json" }, body: init?.body === undefined ? undefined : JSON.stringify(init.body) });
  } catch {
    throw new AuthError("network");
  }
  if (res.status === 401) throw new AuthError("unauthorized");
  if (res.status === 410) throw new AuthError("account-deleted");
  if (res.status === 503) throw new AuthError("network");
  if (!res.ok) throw new AuthError("server");
  const text = await res.text();
  return (text ? JSON.parse(text) : undefined) as T;
}

/** 카카오로 나가기 전 연 곳을 기억해 두는 자리 (이력 규칙 ①) */
export type LoginOriginName = "settings" | "home" | "receipt";
export const loginOrigin = {
  /** 영수증에서 로그인으로 나갈 때 — 연 곳 = 영수증 + 방문 id(방문 상세에서 온 길이면). 카카오에 다녀온 뒤에도 같은 영수증으로 돌아오게 세션 저장소에 남긴다 (pc-119) */
  setReceipt: (visitId?: string) => {
    loginOrigin.set("receipt");
    try {
      window.sessionStorage.setItem(RECEIPT_KEY, visitId ?? "");
    } catch {
      /* 못 남기면 id 없는 영수증으로 돌아간다 */
    }
  },
  getReceiptId: (): string | undefined => {
    try {
      return window.sessionStorage.getItem(RECEIPT_KEY) || undefined;
    } catch {
      return undefined;
    }
  },
  /** 온보딩에서 「영수증으로 남기기」로 들어온 사람 — intro 는 들어온 것, login 은 거기서 로그인까지 나간 것. 로그인에 성공하면 그 영수증의 「뒤로」는 기록함이다 (F3-i · pc-259) */
  setIntro: (v: "intro" | "login" | null) => {
    try {
      if (v) window.sessionStorage.setItem(INTRO_KEY, v);
      else window.sessionStorage.removeItem(INTRO_KEY);
    } catch {
      /* 못 남기면 뒤로 가기는 이력 그대로 */
    }
  },
  getIntro: (): string | null => {
    try {
      return window.sessionStorage.getItem(INTRO_KEY);
    } catch {
      return null;
    }
  },
  set: (v: LoginOriginName) => {
    loginOrigin.clearFinished();
    try {
      window.sessionStorage.setItem(ORIGIN_KEY, v);
    } catch {
      /* 못 남기면 설정으로 돌아간다 */
    }
  },
  get: (): LoginOriginName => {
    try {
      const v = window.sessionStorage.getItem(ORIGIN_KEY);
      return v === "home" || v === "receipt" ? v : "settings";
    } catch {
      return "settings";
    }
  },
  /** 끝낸 곳 표지 — 로그인을 끝낸 칸이 연 곳을 남겨 둔다. 이력에 남은 낡은 /login 칸이 기본값(설정)이 아니라 이 곳으로 replace 한다 */
  finished: (v: "settings" | "home") => {
    try {
      window.sessionStorage.setItem(FINISHED_KEY, v);
    } catch {
      /* 못 남기면 설정으로 돌아간다 */
    }
  },
  getFinished: (): "settings" | "home" | null => {
    try {
      const v = window.sessionStorage.getItem(FINISHED_KEY);
      return v === "home" || v === "settings" ? v : null;
    } catch {
      return null;
    }
  },
  /** 새로 카카오로 나갈 때(set)나 다시 열 때 낡은 표지를 걷는다 */
  clearFinished: () => {
    try {
      window.sessionStorage.removeItem(FINISHED_KEY);
    } catch {
      /* 없으면 그대로 */
    }
  },
  clear: () => {
    try {
      window.sessionStorage.removeItem(ORIGIN_KEY);
    } catch {
      /* 없으면 그대로 */
    }
  },
};
/** 카카오로 나간 뒤 아직 결과를 처리하지 않았다 — 결과 없이 돌아오면(뒤로 가기) 취소로 본다 (이력 규칙 ④) */
export const loginPending = {
  set: () => {
    try {
      window.sessionStorage.setItem(PENDING_KEY, "1");
    } catch {
      /* 못 남기면 default 로 보인다 */
    }
  },
  has: () => {
    try {
      return window.sessionStorage.getItem(PENDING_KEY) === "1";
    } catch {
      return false;
    }
  },
  clear: () => {
    try {
      window.sessionStorage.removeItem(PENDING_KEY);
    } catch {
      /* 없으면 그대로 */
    }
  },
};
/** 이미 쓴 확인값 — 새로고침해도 다시 쓰지 않는다 (이력 규칙 ③) */
export const usedCodes = {
  has: (c: string) => {
    try {
      return window.sessionStorage.getItem("gl.login.used") === c;
    } catch {
      return false;
    }
  },
  add: (c: string) => {
    try {
      window.sessionStorage.setItem("gl.login.used", c);
    } catch {
      /* 못 남기면 한 번 더 쓸 수 있다 */
    }
  },
};

export const fakeAuth: AuthClient = {
  startLogin() {
    loginPending.set();
    // 가짜 카카오 화면 — 돌아올 주소는 /login (결과는 ?code= · ?error= 로 실린다)
    window.location.assign("/fake-kakao.html");
  },
  readReturn(search): LoginReturn {
    const p = new URLSearchParams(search);
    const code = p.get("code");
    if (code) return { kind: "success", code };
    const err = p.get("error");
    if (err === "access_denied") return { kind: "cancelled" };
    if (err) return { kind: "failed", reason: err === "network" ? "network" : "server" };
    return { kind: "none" };
  },
  exchange: (code) => call("/api/fake-server/token", { method: "POST", body: { code } }),
  deleteAccount: (accountId) => call(`/api/fake-server/account?account=${encodeURIComponent(accountId)}`, { method: "DELETE" }),
};

export const fakeRemote: RemoteStore = {
  pull: async (accountId) => {
    const r = await call<{ records: RemoteRecord[]; places?: RemotePlace[] }>(`/api/fake-server/records?account=${encodeURIComponent(accountId)}`);
    return { records: r.records, places: r.places ?? [] };
  },
  push: (accountId, records, places = []) => call(`/api/fake-server/records?account=${encodeURIComponent(accountId)}`, { method: "POST", body: { records, places } }),
  deleteAll: (accountId) => call(`/api/fake-server/records?account=${encodeURIComponent(accountId)}`, { method: "DELETE" }),
};

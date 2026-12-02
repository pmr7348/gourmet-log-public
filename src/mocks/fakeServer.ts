// 가짜 서버(msw) — A 묶음용. 실제 수퍼베이스 · 카카오 대신 `/api/fake-server/*` 가 답한다.
// 가짜 카카오 사용자 둘: 확인값 fake-kakao-1 = 먹보 · fake-kakao-2 = 미식가. 계정 id = acct-{카카오id}-{세대} (계정을 지우면 세대가 올라가 새 빈 계정이 생긴다).
// 서버 상태는 실제 기록 모드에서는 이 브라우저(localStorage `gl.fakeserver.v1`)에 남겨 새로고침 · 다른 계정 · 재로그인을 확인할 수 있게 한다. 사진은 서버에 없다(올리는 모양에 사진 필드가 없다).
// 확인용 스위치 `gl.fake.flags`(localStorage JSON): offline · exchange("network"|"server") · expired · failPushAfter(n) · deletedAccounts([id]).
import { HttpResponse, http } from "msw";
import type { RemotePlace, RemoteRecord } from "../lib/auth/types.ts";
import { db } from "./data/db.ts";

type Server = { users: Record<string, { nickname: string; gen: number }>; deleted: string[]; records: Record<string, Record<string, RemoteRecord>>; places?: Record<string, Record<string, RemotePlace>> };
const KEY = "gl.fakeserver.v1";
const FLAGS = "gl.fake.flags";
const KAKAO: Record<string, string> = { "fake-kakao-1": "먹보", "fake-kakao-2": "미식가" };

let mem: Server = { users: {}, deleted: [], records: {} };
let loaded = false;
let pushes = 0;

const persist = () => db.mode === "real";
function state(): Server {
  if (!loaded || persist()) {
    if (persist()) {
      try {
        const raw = window.localStorage.getItem(KEY);
        mem = raw ? (JSON.parse(raw) as Server) : { users: {}, deleted: [], records: {} };
      } catch {
        /* 읽지 못하면 빈 서버 */
      }
    }
    loaded = true;
  }
  return mem;
}
function commit() {
  if (!persist()) return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(mem));
  } catch {
    /* 저장 공간이 없으면 메모리에만 */
  }
}
const flags = (): { offline?: boolean; exchange?: "network" | "server"; expired?: boolean; failPushAfter?: number; deletedAccounts?: string[] } => {
  try {
    return JSON.parse(window.localStorage.getItem(FLAGS) ?? "{}") as ReturnType<typeof flags>;
  } catch {
    return {};
  }
};
const isDeleted = (s: Server, id: string) => s.deleted.includes(id) || (flags().deletedAccounts ?? []).includes(id);

/** 캡처 · 시험에서 서버 기록을 미리 채운다 (다른 기기에서 쓰던 계정) */
export function seedServer(accountId: string, nickname: string, records: RemoteRecord[]) {
  const s = state();
  const kakao = accountId.replace(/^acct-/, "").replace(/-\d+$/, "");
  s.users[kakao] = { nickname, gen: Number(accountId.split("-").pop()) || 1 };
  s.records[accountId] = Object.fromEntries(records.map((r) => [r.id, r]));
  commit();
}
export const serverCount = (accountId: string) => Object.values(state().records[accountId] ?? {}).filter((r) => !r.deletedAt).length;

const off = () => flags().offline;
const gate = (account: string | null) => {
  if (off()) return HttpResponse.error();
  if (flags().expired) return new HttpResponse(null, { status: 401 });
  if (account && isDeleted(state(), account)) return new HttpResponse(null, { status: 410 });
  return null;
};

export const fakeServerHandlers = [
  http.post("/api/fake-server/token", async ({ request }) => {
    const f = flags();
    if (f.exchange === "network") return HttpResponse.error();
    if (f.exchange === "server") return new HttpResponse(null, { status: 500 });
    // 확인값 = 「fake-kakao-N.일회용값」 — 실제 카카오처럼 로그인마다 다르다(같은 값을 두 번 쓰지 않는다)
    const { code: full } = (await request.json()) as { code: string };
    const code = full.split(".")[0];
    const nickname = KAKAO[code];
    if (!nickname) return new HttpResponse(null, { status: 400 });
    const s = state();
    const kakao = code.replace("fake-", "");
    const u = (s.users[kakao] ??= { nickname, gen: 1 });
    commit();
    const deletedAccountIds = Array.from({ length: u.gen - 1 }, (_, i) => `acct-${kakao}-${i + 1}`);
    return HttpResponse.json({ accountId: `acct-${kakao}-${u.gen}`, nickname: u.nickname, deletedAccountIds });
  }),
  http.get("/api/fake-server/records", ({ request }) => {
    const account = new URL(request.url).searchParams.get("account");
    const bad = gate(account);
    if (bad) return bad;
    return HttpResponse.json({ records: Object.values(state().records[account ?? ""] ?? {}), places: Object.values(state().places?.[account ?? ""] ?? {}) });
  }),
  http.post("/api/fake-server/records", async ({ request }) => {
    const account = new URL(request.url).searchParams.get("account") ?? "";
    const bad = gate(account);
    if (bad) return bad;
    const limit = flags().failPushAfter;
    pushes += 1;
    if (limit !== undefined && pushes > limit) return new HttpResponse(null, { status: 503 });
    const { records, places = [] } = (await request.json()) as { records: RemoteRecord[]; places?: RemotePlace[] };
    const s = state();
    const bucket = (s.records[account] ??= {});
    for (const r of records) bucket[r.id] = r;
    const pb = ((s.places ??= {})[account] ??= {});
    for (const p of places) pb[p.id] = p;
    commit();
    return HttpResponse.json({ ok: true });
  }),
  http.delete("/api/fake-server/records", ({ request }) => {
    const account = new URL(request.url).searchParams.get("account") ?? "";
    const bad = gate(account);
    if (bad) return bad;
    state().records[account] = {};
    if (state().places) state().places![account] = {};
    commit();
    return HttpResponse.json({ ok: true });
  }),
  http.delete("/api/fake-server/account", ({ request }) => {
    const account = new URL(request.url).searchParams.get("account") ?? "";
    if (off()) return HttpResponse.error();
    if (flags().expired) return new HttpResponse(null, { status: 401 });
    const s = state();
    // 서버 기록은 바로 완전 삭제 — 같은 카카오로 다시 가입하면 새 세대(빈 계정)
    const kakao = account.replace(/^acct-/, "").replace(/-\d+$/, "");
    if (s.users[kakao]) s.users[kakao].gen += 1;
    s.deleted.push(account);
    delete s.records[account];
    if (s.places) delete s.places[account];
    commit();
    return HttpResponse.json({ ok: true });
  }),
];

export const resetPushCounter = () => {
  pushes = 0;
};

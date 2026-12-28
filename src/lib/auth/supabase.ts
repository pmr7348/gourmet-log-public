// 진짜 구현 — 수퍼베이스(로그인 · 서버 저장) + 카카오. 실제 기록 모드 + 환경 값이 있을 때만 index.ts 가 고른다.
// - 브라우저에는 공개 키(anon/publishable)만 둔다. 비밀 키(service_role)는 어디에도 없다.
// - 로그인은 PKCE 흐름: 앱 → 수퍼베이스 → 카카오 → 앱(/login?code=…). 돌아온 확인값은 앱이 /login 에서 직접 처리한다(detectSessionInUrl: false).
// - 서버 표(visits · places · account_tombs)와 함수(delete_my_account · my_account_state)는 supabase/migrations/0001_account.sql 에 있다.
import { Capacitor } from "@capacitor/core";
import { createClient } from "@supabase/supabase-js";
import type { SupabaseClient, User } from "@supabase/supabase-js";
import { loginPending } from "./fake.ts";
import type { AuthClient, LoginReturn, RemotePlace, RemoteRecord, RemoteStore } from "./types.ts";
import { AuthError } from "./types.ts";
import { openNativeKakaoLogin } from "./nativeAuth.ts";

let client: SupabaseClient | null = null;
const sb = (): SupabaseClient => {
  client ??= createClient(import.meta.env.VITE_SUPABASE_URL as string, import.meta.env.VITE_SUPABASE_ANON_KEY as string, {
    auth: { flowType: "pkce", detectSessionInUrl: false, persistSession: true, autoRefreshToken: true },
  });
  return client;
};

/** 지금 로그인한 사용자의 접근 토큰 — 서버 함수(영수증 읽기)가 로그인 여부를 확인하는 데 쓴다. 없거나 갱신에 실패하면 null */
export async function accessToken(): Promise<string | null> {
  try {
    const { data } = await sb().auth.getSession();
    return data.session?.access_token ?? null;
  } catch {
    return null;
  }
}

type Failure = { message?: string; name?: string; code?: string | number; status?: number } | null | undefined;

/** 수퍼베이스 · 서버 오류를 앱이 아는 네 가지로 */
function classify(e: Failure): AuthError {
  if (!e) return new AuthError("server");
  const status = typeof e.status === "number" ? e.status : undefined;
  const code = String(e.code ?? "");
  const msg = String(e.message ?? "");
  if (code === "user_not_found") return new AuthError("account-deleted");
  if (status === 0 || e.name === "AuthRetryableFetchError" || /failed to fetch|network|load failed|fetch failed/i.test(msg)) return new AuthError("network");
  if (status === 502 || status === 503 || status === 504) return new AuthError("network");
  if (status === 401 || status === 403 || code === "PGRST301" || code === "PGRST303" || /jwt|not authenticated|session|refresh_token|invalid_token/i.test(code + msg)) return new AuthError("unauthorized");
  return new AuthError("server");
}

/** 지금 로그인된 사용자 — 세션이 없거나 갱신에 실패하면 unauthorized, 연결이 안 되면 network. 다른 계정이면 unauthorized */
async function currentUser(accountId: string): Promise<User> {
  const { data, error } = await sb().auth.getSession();
  if (error) throw classify(error);
  const user = data.session?.user;
  if (!user || user.id !== accountId) throw new AuthError("unauthorized");
  return user;
}

type AccountState = { deleted: boolean; oldAccountIds: string[] };
async function accountState(): Promise<AccountState> {
  const { data, error, status } = await sb().rpc("my_account_state");
  if (error) throw classify({ ...error, status });
  const s = (data ?? {}) as Partial<AccountState>;
  return { deleted: Boolean(s.deleted), oldAccountIds: Array.isArray(s.oldAccountIds) ? s.oldAccountIds : [] };
}

/** 카카오 닉네임 — 수퍼베이스가 user_metadata 에 담아 주는 이름 칸을 차례로 본다(이메일 · 사진은 읽지 않는다) */
function nicknameOf(user: User): string {
  const m = (user.user_metadata ?? {}) as Record<string, unknown>;
  for (const k of ["nickname", "name", "full_name", "preferred_username", "user_name"]) {
    const v = m[k];
    if (typeof v === "string" && v.trim()) return v.trim();
  }
  return "";
}

export const supabaseAuth: AuthClient = {
  startLogin() {
    loginPending.set();
    // 앱(Capacitor)은 맞춤 탭 + 앱 전용 돌아올 주소로 — nativeAuth.ts. 웹은 아래 그대로
    if (Capacitor.isNativePlatform()) {
      void openNativeKakaoLogin(sb());
      return;
    }
    // 브라우저가 수퍼베이스 → 카카오 화면으로 나간다. 돌아올 주소는 /login (결과는 ?code= · ?error= 로 실린다)
    void sb().auth.signInWithOAuth({ provider: "kakao", options: { redirectTo: `${window.location.origin}/login` } });
  },
  readReturn(search): LoginReturn {
    const p = new URLSearchParams(search);
    const code = p.get("code");
    if (code) return { kind: "success", code };
    const err = p.get("error");
    if (err === "access_denied") return { kind: "cancelled" };
    if (err) return { kind: "failed", reason: "server" };
    return { kind: "none" };
  },
  async exchange(code) {
    const { data, error } = await sb().auth.exchangeCodeForSession(code);
    if (error || !data.session) {
      const e = classify(error ?? undefined);
      throw new AuthError(e.kind === "network" ? "network" : "server");
    }
    const user = data.session.user;
    // 같은 카카오의 지워진 옛 계정 id — 못 받아도 로그인은 계속한다
    const state = await accountState().catch(() => ({ deleted: false, oldAccountIds: [] as string[] }));
    return { accountId: user.id, nickname: nicknameOf(user), deletedAccountIds: state.oldAccountIds, createdAt: user.created_at };
  },
  async deleteAccount(accountId) {
    await currentUser(accountId);
    const { error, status } = await sb().rpc("delete_my_account");
    if (error) throw classify({ ...error, status });
    await sb().auth.signOut({ scope: "local" }).catch(() => undefined);
  },
  async signOut() {
    // 이 기기의 로그인만 끝낸다 — 다른 기기의 로그인은 그대로(전체 로그아웃 아님)
    await sb().auth.signOut({ scope: "local" });
  },
};

const CHUNK = 200;
const PAGE = 1000;
type Row = { id: string; body: unknown; deleted_at: string | null };

async function readAll(table: "visits" | "places"): Promise<Row[]> {
  const rows: Row[] = [];
  for (let from = 0; ; from += PAGE) {
    const { data, error, status } = await sb()
      .from(table)
      .select(table === "visits" ? "id, body, deleted_at" : "id, body")
      .order("updated_at", { ascending: true })
      .order("id", { ascending: true })
      .range(from, from + PAGE - 1);
    if (error) throw classify({ ...error, status });
    const page = (data ?? []) as unknown as Row[];
    rows.push(...page);
    if (page.length < PAGE) return rows;
  }
}

async function upsertRows(table: "visits" | "places", rows: Record<string, unknown>[]) {
  for (let i = 0; i < rows.length; i += CHUNK) {
    const { error, status } = await sb()
      .from(table)
      .upsert(rows.slice(i, i + CHUNK), { onConflict: "user_id,id" });
    if (error) throw classify({ ...error, status });
  }
}

export const supabaseRemote: RemoteStore = {
  async pull(accountId) {
    await currentUser(accountId);
    const state = await accountState();
    if (state.deleted) {
      await sb().auth.signOut({ scope: "local" }).catch(() => undefined);
      throw new AuthError("account-deleted");
    }
    const [visitRows, placeRows] = await Promise.all([readAll("visits"), readAll("places")]);
    const records = visitRows.map((r): RemoteRecord => ({ ...(r.body as RemoteRecord), id: r.id, ...(r.deleted_at ? { deletedAt: r.deleted_at } : {}) }));
    const places = placeRows.map((r): RemotePlace => ({ ...(r.body as Omit<RemotePlace, "id">), id: r.id }));
    return { records, places };
  },
  async push(accountId, records, places = []) {
    const user = await currentUser(accountId);
    // 식당을 먼저 — 기록이 가리키는 식당 이름이 같은 때에 보이게
    await upsertRows(
      "places",
      places.map((p) => ({
        id: p.id,
        user_id: user.id,
        body: { name: p.name, category: p.category, ...(p.externalId ? { externalId: p.externalId } : {}), ...(p.address ? { address: p.address } : {}), ...(typeof p.lat === "number" && typeof p.lng === "number" ? { lat: p.lat, lng: p.lng } : {}) },
      })),
    );
    await upsertRows(
      "visits",
      records.map((r) => {
        const { deletedAt, ...body } = r;
        return { id: r.id, user_id: user.id, body, deleted_at: deletedAt ?? null };
      }),
    );
  },
  async deleteAll(accountId) {
    const user = await currentUser(accountId);
    for (const table of ["visits", "places"] as const) {
      const { error, status } = await sb().from(table).delete().eq("user_id", user.id);
      if (error) throw classify({ ...error, status });
    }
  },
};

// 계정 · 로그인 · 보관함 핸들러 — 화면은 이 응답만 보고 그린다 (상태 이름 분기 없음).
// 서버 · 카카오는 src/lib/auth 인터페이스로만 부른다(가짜 구현은 fakeServer.ts).
import { HttpResponse, http } from "msw";
import type { RequestHandler } from "msw";
import { AuthError } from "../lib/auth/index.ts";
import { cleanReasons } from "../lib/reasons.ts";
import { db, findPlace } from "./data/db.ts";
import { acc, accountStatus, completeLogin, deleteAccountNow, deletedRecords, dismissBand, doneInfo, eraseDeletedBundle, finishMigration, loginNext, logout, migrateErrorInfo, migrateInfo, migrateProgress, runMigration, skipMigration, startMigration, syncNow } from "./data/vault.ts";
import { fakeServerHandlers } from "./fakeServer.ts";

const failure = (e: unknown) => {
  if (e instanceof AuthError) {
    if (e.kind === "unauthorized") return new HttpResponse(JSON.stringify({ reason: "expired" }), { status: 401 });
    if (e.kind === "network") return new HttpResponse(JSON.stringify({ reason: "network" }), { status: 503 });
    if (e.kind === "account-deleted") return new HttpResponse(JSON.stringify({ reason: "deleted" }), { status: 410 });
  }
  return new HttpResponse(JSON.stringify({ reason: "server" }), { status: 500 });
};

/** 증거 샷용 실패 스위치 — 픽스처 주소(?state=…&fx=…-fail)에서만 켜진다. 화면은 응답(503)만 보고 실패를 그린다 */
export const failSwitch = (name: "delete-all" | "erase-deleted") => db.mode === "fixture" && new URLSearchParams(window.location.search).get("fx") === `${name}-fail`;

/** 지워진 계정의 기록을 내보내기용 모양으로 (사진 없이) */
export const exportBody = (scope: "deleted" | "visible") => {
  const list = scope === "deleted" ? deletedRecords() : db.visits;
  return { visits: list.map((v) => ({ ...v, ratingReasons: cleanReasons(v.rating, v.ratingReasons), photo: undefined, place: findPlace(v.placeId)?.name ?? null })) };
};

export const accountHandlers: RequestHandler[] = [
  ...fakeServerHandlers,
  http.get("/api/account", () => HttpResponse.json(accountStatus())),
  http.post("/api/account/dismiss", async ({ request }) => {
    const { band } = (await request.json()) as { band: "nudge" | "logged-out" | "upload-late" | "account-deleted" };
    dismissBand(band);
    return HttpResponse.json({ ok: true });
  }),
  http.post("/api/account/logout", async ({ request }) => {
    const { erase } = (await request.json().catch(() => ({ erase: false }))) as { erase?: boolean };
    logout(Boolean(erase));
    return HttpResponse.json({ ok: true });
  }),
  http.post("/api/account/delete", async () => {
    if (acc.session?.status === "expired") return new HttpResponse(JSON.stringify({ reason: "expired" }), { status: 401 });
    try {
      await deleteAccountNow();
      return HttpResponse.json({ ok: true });
    } catch (e) {
      return failure(e);
    }
  }),
  http.post("/api/account/sync", async () => HttpResponse.json(await syncNow())),
  http.post("/api/account/erase-deleted", () => {
    if (failSwitch("erase-deleted")) return new HttpResponse(JSON.stringify({ reason: "network" }), { status: 503 });
    eraseDeletedBundle();
    return HttpResponse.json({ ok: true });
  }),

  // 로그인 — 카카오에서 돌아온 확인값 처리 → 다음 단계
  http.post("/api/login/complete", async ({ request }) => {
    const { code } = (await request.json()) as { code: string };
    try {
      return HttpResponse.json({ next: await completeLogin(code) });
    } catch (e) {
      return failure(e);
    }
  }),
  http.get("/api/login/next", () => HttpResponse.json({ signedIn: Boolean(acc.session), expired: acc.session?.status === "expired", next: loginNext() })),
  http.get("/api/login/migrate", ({ request }) => HttpResponse.json(migrateInfo(new URL(request.url).searchParams.get("later") === "1"))),
  http.post("/api/login/migrate/start", async ({ request }) => {
    const { later } = (await request.json().catch(() => ({ later: false }))) as { later?: boolean };
    startMigration(Boolean(later));
    return HttpResponse.json({ ok: true });
  }),
  http.post("/api/login/migrate/retry", () => {
    void runMigration();
    return HttpResponse.json({ ok: true });
  }),
  http.get("/api/login/migrate/progress", () => HttpResponse.json({ ...migrateProgress })),
  http.get("/api/login/migrate/error", () => HttpResponse.json(migrateErrorInfo())),
  http.post("/api/login/migrate/skip", () => {
    skipMigration();
    return HttpResponse.json({ ok: true });
  }),
  http.get("/api/login/done", () => HttpResponse.json(doneInfo())),
  http.post("/api/login/finish", () => {
    finishMigration();
    return HttpResponse.json({ ok: true });
  }),
];

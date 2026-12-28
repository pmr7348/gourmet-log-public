// 이 기기 안 보관함 모델 (flows 「보관함 모델」)
//  - 「로그인 전 기록」 묶음(pre)과 「계정별 기록」 묶음(계정 id)을 따로 저장한다. db.visits 는 지금 보이는 묶음 하나다.
//  - 로그인 = 그 계정 묶음을 보고 서버와 맞춘다 · 로그아웃 = 계정 묶음을 가려 두고 로그인 전 기록을 본다(지우지 않는다)
//  - 세션 만료 = 가리지 않고 올리기만 멈춘다 · 계정이 지워짐 = 로그인이 끝난 것으로 보고 그 묶음은 설정의 그 줄에서만 다룬다
//  - 서버 · 카카오는 src/lib/auth 의 인터페이스로만 본다 (가짜 구현은 msw)
import { firstOpenIds, markExistingUser } from "../../lib/firstOpen.ts";
import { NOTICES, noticeStart } from "../../lib/policy-notices.ts";
import type { AccountStatus, MigrateDone, MigrateInfo } from "../../lib/accountTypes.ts";
import { AuthError, auth, remote } from "../../lib/auth/index.ts";
import type { RemotePlace, RemoteRecord, Session } from "../../lib/auth/types.ts";
import { contentHash, mergeInto, orPhoto, stamp } from "../../lib/merge.ts";
import type { MergeNotes } from "../../lib/merge.ts";
import { setRecentScope } from "../../lib/recentWords.ts";
import { ACCT_KEY, SESSION_KEY, activate, db, dropVault, findPlace, hooks, memVaults, peekVault, rememberRemotePlaces, storedAccountSlots, touch, writeVault } from "./db.ts";
import type { VisitRec } from "./db.ts";

export type Meta = {
  accounts: Record<string, { nickname: string; deleted?: boolean }>;
  /** 옮길지 이미 물은 로그인 전 기록 id (옮기지 않기 · 나중에 설정 줄로만) */
  asked: string[];
  loginEver: boolean;
  /** 옮기는 도중 상태 — 끝나지 않았으면 다시 열 때 이어 옮기기를 묻는다 (pc-73) */
  migrate: null | { accountId: string; ids: string[]; total: number; done: number; later: boolean };
  nudgeClosed: boolean;
  loggedOut: null | { at: number; dismissed: boolean };
  deletedBandDismissed: string[];
  uploadLateDismissed: number | null;
  splitNoteSeen: boolean;
  last: null | { moved: number; merged: number; notes: MergeNotes };
};
const freshMeta = (): Meta => ({ accounts: {}, asked: [], loginEver: false, migrate: null, nudgeClosed: false, loggedOut: null, deletedBandDismissed: [], uploadLateDismissed: null, splitNoteSeen: false, last: null });

export const acc = { session: null as Session | null, meta: freshMeta() };
const META_KEY = "gl.meta.v1";
const DAY = 24 * 3600 * 1000;
/** 로그아웃 안내가 큰 안내에서 약한 한 줄로 낮아지는 기간 */
const FAINT_AFTER = 7 * DAY;

function persistAcc() {
  if (db.mode !== "real") return;
  try {
    if (acc.session) window.localStorage.setItem(SESSION_KEY, JSON.stringify(acc.session));
    else window.localStorage.removeItem(SESSION_KEY);
    window.localStorage.setItem(META_KEY, JSON.stringify(acc.meta));
  } catch {
    /* 저장 공간이 없으면 이번 화면에서만 */
  }
}

/** 앱 시작 때 — 실제 기록이면 저장된 세션 · 메타를 읽고, 아니면 빈 상태 */
export function loadAccountState() {
  acc.session = null;
  acc.meta = freshMeta();
  if (db.mode !== "real") return;
  try {
    acc.session = JSON.parse(window.localStorage.getItem(SESSION_KEY) ?? "null") as Session | null;
    acc.meta = { ...freshMeta(), ...(JSON.parse(window.localStorage.getItem(META_KEY) ?? "{}") as Partial<Meta>) };
  } catch {
    /* 읽지 못하면 로그인 전 기록만 보인다 */
  }
  // 저장된 계정 묶음인데 메타에 없는 것은 이름 없는 계정으로 알아 둔다
  for (const id of storedAccountSlots()) acc.meta.accounts[id] ??= { nickname: "" };
}

export function resetAccountState() {
  acc.session = null;
  acc.meta = freshMeta();
  for (const k of Object.keys(memVaults)) delete memVaults[k];
}

const liveOf = (slot: string) => peekVault(slot).visits.length;
const accountSlots = () => Object.keys(acc.meta.accounts);

// ── 계정 상태 ────────────────────────────────────────────────
export function accountStatus(): AccountStatus {
  const now = Date.now();
  const s = acc.session;
  const demo = db.mode === "demo";
  const pre = liveOf("pre");
  const hiddenAccount = !s || demo ? accountSlots().filter((id) => !acc.meta.accounts[id].deleted).reduce((n, id) => n + liveOf(id), 0) : 0;
  const deletedIds = accountSlots().filter((id) => acc.meta.accounts[id].deleted && liveOf(id) > 0);
  const deletedBundle = demo ? 0 : deletedIds.reduce((n, id) => n + liveOf(id), 0);
  const signedIn = !demo && Boolean(s);
  const dirty = signedIn ? db.visits.filter((r) => r.sync !== contentHash(r)) : [];
  const unsentTombs = signedIn ? db.tombs.filter((t) => !t.sync) : [];
  const unsent = dirty.length + unsentTombs.length;
  const oldest = [...dirty.map((r) => r.dirtySince ?? now), ...unsentTombs.map((t) => new Date(t.deletedAt).getTime())].sort((a, b) => a - b)[0] ?? null;
  const loggedOutMeta = acc.meta.loggedOut;
  let loggedOut: AccountStatus["bands"]["loggedOut"] = null;
  if (!signedIn && !demo && hiddenAccount > 0) {
    const since = loggedOutMeta?.at ?? now;
    if (pre === 0) loggedOut = now - since > FAINT_AFTER ? "faint" : loggedOutMeta?.dismissed ? null : "notice";
    else loggedOut = loggedOutMeta?.dismissed ? null : "band";
  }
  const bands = {
    accountDeleted: !demo && deletedBundle > 0 && deletedIds.some((id) => !acc.meta.deletedBandDismissed.includes(id)),
    uploadLate: signedIn && unsent > 0 && oldest !== null && now - oldest > DAY && acc.meta.uploadLateDismissed !== oldest,
    loggedOut,
    nudge: !demo && !signedIn && !acc.meta.loginEver && !acc.meta.nudgeClosed && hiddenAccount === 0 && pre >= 3,
  };
  return {
    mode: db.mode,
    signedIn,
    expired: signedIn && s?.status === "expired",
    nickname: signedIn ? (s?.nickname ?? null) : null,
    accountCount: signedIn ? db.visits.length : 0,
    unsent,
    unsentOldest: oldest,
    // 아직 옮길지 묻지 않은(결정 전) 로그인 전 기록은 「남겨 둔 기록」이 아니다 — 묻는 시트가 떠 있는 동안 뒤 화면에 그 줄을 세우지 않는다
    localKept: signedIn ? Math.max(0, pre - pendingRecords().length) : 0,
    hiddenAccount,
    deletedBundle,
    visible: db.visits.length,
    firstRun: !demo && !signedIn && !acc.meta.loginEver && hiddenAccount === 0 && deletedBundle === 0 && (db.mode === "fixture" || pre === 0),
    bands,
  };
}

export function dismissBand(band: "nudge" | "logged-out" | "upload-late" | "account-deleted") {
  if (band === "nudge") acc.meta.nudgeClosed = true;
  else if (band === "logged-out") acc.meta.loggedOut = { at: acc.meta.loggedOut?.at ?? Date.now(), dismissed: true };
  else if (band === "upload-late") acc.meta.uploadLateDismissed = accountStatus().unsentOldest;
  else for (const id of accountSlots()) if (acc.meta.accounts[id].deleted && !acc.meta.deletedBandDismissed.includes(id)) acc.meta.deletedBandDismissed.push(id);
  persistAcc();
}

/** 로그아웃한 채 로그인 전 기록을 새로 남겼다 — 로그아웃 안내는 사라진다 (flows F16 단계 4-a) */
export function noteNewPreRecord() {
  if (acc.meta.loggedOut && !acc.session) acc.meta.loggedOut.dismissed = true;
  persistAcc();
}

// ── 값 묶음 지문 · 올리지 못한 기록 ───────────────────────────
hooks.beforeSave = () => {
  if (db.mode === "demo") return;
  const now = Date.now();
  const signed = db.slot !== "pre";
  for (const r of db.visits) {
    stamp(r, now);
    if (signed) {
      const dirty = r.sync !== contentHash(r);
      if (dirty && !r.dirtySince) r.dirtySince = now;
      if (!dirty) delete r.dirtySince;
    }
  }
};
// 저장하면 올린다 — 기록이 바뀐 뒤 잠깐(1.2초) 모아 한 번에 올린다. 실패하면 「올리지 못한 기록」으로 남는다 (flows F20)
const PUSH_DELAY = 1200;
let pushTimer = 0;
/** 자동으로 올려도 되는 때 — 실제 기록 모드 · 로그인 중(만료 아님) · 옮기기 진행 중이 아님. 가짜 모드(?state= · demo · fx)는 올리지 않는다 */
export function autoSyncReady(): boolean {
  if (db.mode !== "real" || db.slot === "pre" || acc.session?.status !== "active") return false;
  if (migrateProgress.status === "running") return false;
  const m = acc.meta.migrate;
  return !(m && m.done < m.total);
}
export function scheduleSync(delay = PUSH_DELAY) {
  if (!autoSyncReady()) return;
  window.clearTimeout(pushTimer);
  pushTimer = window.setTimeout(() => void autoSync(), delay);
}
/** 자동 올리기가 끝난 뒤 화면에 알리는 자리 — browser.ts 가 refreshScreen 을 건다 (b3-04) */
export const autoSyncHooks: { onSent?: () => void } = {};
/**
 * 자동 올리기(저장 직후 · 다시 연결 · 시작 · 앱 복귀)의 한 입구. 올린 것이 있으면(sent > 0) 설정 요약 · 기록함 띠가
 * 「아직 올리지 못한 기록」을 들고 있지 않게 화면 데이터를 다시 받게 알린다. 다시 받는 것은 useApi 데이터뿐이라 입력 중인 칸은 그대로다.
 * 설정의 「지금 올리기」는 자기 화면이 따로 갱신하므로 이 입구를 거치지 않는다
 */
export async function autoSync(): Promise<SyncResult> {
  const r = await syncNow();
  if (r.sent > 0) autoSyncHooks.onSent?.();
  return r;
}
hooks.afterSave = () => scheduleSync();
hooks.onActivate = (slot) => setRecentScope(slot);

/** 서버에 올리는 모양 — 사진 · 위치 · 올림 상태 같은 이 기기 값은 넣지 않는다 (사진 원본은 어떤 경우에도 서버로 넘기지 않는다) */
export function toRemote(r: VisitRec): RemoteRecord {
  return {
    id: r.id,
    placeId: r.placeId,
    at: r.at,
    lines: r.lines,
    total: r.total,
    ...(r.rating ? { rating: r.rating, ratingReasons: r.ratingReasons ?? [] } : {}),
    ...(r.kept ? { kept: true } : {}),
    ...(r.auto ? { auto: true } : {}),
    ...(r.timeUncertain ? { timeUncertain: true } : {}),
    ...(r.timeSource ? { timeSource: r.timeSource } : {}),
    ...(r.noLocation ? { noLocation: true } : {}),
    ...(r.hasPhoto ? { hasPhoto: true } : {}),
    b: { rating: r.b?.rating?.at, lines: r.b?.lines?.at, place: r.b?.place?.at, when: r.b?.when?.at },
  };
}
/** 올리는 기록이 가리키는 식당(이름 · 분류 · 카카오 장소면 번호 · 주소 · 위경도) — 다른 기기에서 식당 이름이 보이게 함께 올린다. 그림 지도 좌표 · 거리 · 사진 위치는 올리지 않는다 */
export function placesOf(records: { placeId: string | null }[]): RemotePlace[] {
  const out = new Map<string, RemotePlace>();
  for (const r of records) {
    const p = r.placeId ? findPlace(r.placeId) : null;
    if (p) out.set(p.id, { id: p.id, name: p.name, category: p.category, ...(p.externalId ? { externalId: p.externalId } : {}), ...(p.address ? { address: p.address } : {}), ...(typeof p.lat === "number" && typeof p.lng === "number" ? { lat: p.lat, lng: p.lng } : {}) });
  }
  return [...out.values()];
}
function fromRemote(rr: RemoteRecord): VisitRec {
  const rec: VisitRec = { id: rr.id, placeId: rr.placeId, at: rr.at, lines: rr.lines, total: rr.total, ...(rr.rating ? { rating: rr.rating, ratingReasons: rr.ratingReasons } : {}), ...(rr.kept ? { kept: true } : {}), ...(rr.auto ? { auto: true } : {}), ...(rr.timeUncertain ? { timeUncertain: true } : {}), ...(rr.timeSource ? { timeSource: rr.timeSource } : {}), ...(rr.noLocation ? { noLocation: true } : {}), ...(rr.hasPhoto ? { hasPhoto: true } : {}), elsewhere: true };
  stamp(rec, 0);
  for (const k of ["rating", "lines", "place", "when"] as const) if (rr.b?.[k] !== undefined) rec.b![k]!.at = rr.b[k]!;
  rec.sync = contentHash(rec);
  return rec;
}

function setExpired() {
  if (acc.session) acc.session = { ...acc.session, status: "expired" };
  persistAcc();
}
/** 서버가 계정이 지워졌다고 분명히 알림 — 로그인은 끝난 것으로 보고 기록함은 로그인 전 기록을 보인다 (pc-92). 이 기기 기록은 저절로 지우지 않는다 */
export function handleAccountDeleted(accountId = acc.session?.accountId) {
  if (!accountId) return;
  acc.meta.accounts[accountId] = { ...(acc.meta.accounts[accountId] ?? { nickname: "" }), deleted: true };
  if (acc.session?.accountId === accountId) {
    acc.session = null;
    activate("pre");
  }
  acc.meta.loggedOut = null;
  acc.meta.migrate = null;
  persistAcc();
}

export type SyncResult = { ok: boolean; sent: number; reason?: "expired" | "offline" | "deleted" };
let inFlight: Promise<SyncResult> | null = null;
let again = false;
/** 지금 올리는 중인가 (서버와 맞추기 · 두 번째 올리기가 겹치지 않게) */
export const isSyncing = () => inFlight !== null;
/** 올리지 못한 기록 올리기 — 같은 id 라 두 번 올려도 둘이 되지 않는다 (결정 10). 동시에 두 번 돌지 않는다: 도는 중에 부르면 끝난 뒤 한 번 더 */
export function syncNow(): Promise<SyncResult> {
  if (inFlight) {
    again = true;
    return inFlight;
  }
  const run = pushDirty().finally(() => {
    inFlight = null;
    if (again) {
      again = false;
      scheduleSync(0);
    }
  });
  inFlight = run;
  return run;
}

/** 사진을 넣은 직후 되돌리기 토스트가 서 있는 동안은 그 방문의 사진 표시를 계정에 올리지 않는다 — 올라간 참을 되돌려도 합칠 때 참이 이겨 남는 일이 없게(F23 · pc-149) */
const photoHold = new Map<string, number>();
export function holdPhotoSync(id: string, ms: number) {
  photoHold.set(id, Date.now() + ms);
  window.setTimeout(() => scheduleSync(0), ms + 50);
}
export function releasePhotoHold(id: string) {
  photoHold.delete(id);
}

async function pushDirty(): Promise<SyncResult> {
  const s = acc.session;
  if (!s || db.slot === "pre" || db.mode === "demo") return { ok: false, sent: 0, reason: "offline" };
  if (s.status === "expired") return { ok: false, sent: 0, reason: "expired" };
  const dirty = db.visits.filter((r) => r.sync !== contentHash(r) && !((photoHold.get(r.id) ?? 0) > Date.now()));
  const tombs = db.tombs.filter((t) => !t.sync);
  if (!dirty.length && !tombs.length) return { ok: true, sent: 0 };
  // 올리는 동안 또 고친 기록이 「올렸다」로 찍히지 않게 — 보낸 시점의 지문을 기억해 두었다가 그것만 표시한다
  const sent = new Map(dirty.map((r) => [r.id, contentHash(r)]));
  try {
    await remote.push(s.accountId, [...dirty.map(toRemote), ...tombs.map((t): RemoteRecord => ({ id: t.id, placeId: null, at: "", lines: [], total: null, deletedAt: t.deletedAt }))], placesOf(dirty));
  } catch (e) {
    if (e instanceof AuthError && e.kind === "unauthorized") {
      setExpired();
      return { ok: false, sent: 0, reason: "expired" };
    }
    if (e instanceof AuthError && e.kind === "account-deleted") {
      handleAccountDeleted();
      return { ok: false, sent: 0, reason: "deleted" };
    }
    return { ok: false, sent: 0, reason: "offline" };
  }
  for (const r of dirty) {
    const h = sent.get(r.id)!;
    r.sync = h;
    if (h === contentHash(r)) delete r.dirtySince;
  }
  for (const t of tombs) t.sync = true;
  touch();
  return { ok: true, sent: dirty.length + tombs.length };
}

/** 서버와 맞추기 — 다른 기기에서 만든 기록은 사진 없이 들어오고(elsewhere), 다른 기기에서 지운 기록은 따라 지운다 */
export async function reconcile(): Promise<"ok" | "expired" | "deleted" | "offline"> {
  const s = acc.session;
  if (!s || db.slot === "pre") return "offline";
  let recs: RemoteRecord[];
  try {
    const pulled = await remote.pull(s.accountId);
    recs = pulled.records;
    rememberRemotePlaces(pulled.places);
  } catch (e) {
    if (e instanceof AuthError && e.kind === "unauthorized") {
      setExpired();
      return "expired";
    }
    if (e instanceof AuthError && e.kind === "account-deleted") {
      handleAccountDeleted();
      return "deleted";
    }
    return "offline";
  }
  const byId = new Map(db.visits.map((r) => [r.id, r]));
  const remoteIds = new Set(recs.map((r) => r.id));
  let visits = [...db.visits];
  const localTombs = new Set(db.tombs.map((t) => t.id));
  for (const rr of recs) {
    const local = byId.get(rr.id);
    if (rr.deletedAt) {
      if (local && local.sync === contentHash(local)) visits = visits.filter((r) => r.id !== rr.id);
      continue;
    }
    if (localTombs.has(rr.id)) continue;
    if (!local) {
      visits.push(fromRemote(rr));
      continue;
    }
    const remoteRec = fromRemote(rr);
    if (local.sync === contentHash(local)) {
      if (contentHash(remoteRec) !== local.sync) visits = visits.map((r) => (r.id === rr.id ? { ...remoteRec, photo: local.photo, photoRemoved: local.photoRemoved, photoPrev: local.photoPrev, loc: local.loc, elsewhere: local.elsewhere, ...(orPhoto(remoteRec.hasPhoto, local.hasPhoto) ? { hasPhoto: true } : {}) } : r));
    } else {
      const m = mergeInto([remoteRec], [local]);
      visits = visits.map((r) => (r.id === rr.id ? { ...m.records[0], sync: undefined } : r));
    }
  }
  // 한 번 올라갔던 기록이 서버에 없으면 다른 기기에서 지워진 것
  visits = visits.filter((r) => !(r.sync && !remoteIds.has(r.id) && r.sync === contentHash(r)));
  db.visits = visits;
  touch();
  return "ok";
}

// ── 로그인 · 옮기기 ─────────────────────────────────────────
export type LoginNext = "close" | "migrate" | "migrate-done" | "migrate-error";

const preVault = () => peekVault("pre");
/** 옮길지 물을 로그인 전 기록 — 이미 물은(옮기지 않기로 남겨 둔) 기록은 빼고 새로 생긴 것만 (pc-83) */
export const pendingRecords = () => preVault().visits.filter((r) => !acc.meta.asked.includes(r.id));

function decideNext(): LoginNext {
  const m = acc.meta.migrate;
  if (m && m.accountId === acc.session?.accountId && m.done < m.total) return "migrate-error";
  if (pendingRecords().length > 0) return "migrate";
  if (!acc.meta.splitNoteSeen) return "migrate-done";
  return "close";
}
export const loginNext = decideNext;

/** 카카오에서 돌아온 확인값을 처리해 로그인한다. 확인값이 쓸모없거나 연결이 안 되면 AuthError */
export async function completeLogin(code: string): Promise<LoginNext> {
  const r = await auth.exchange(code);
  for (const id of r.deletedAccountIds) if (acc.meta.accounts[id]) acc.meta.accounts[id].deleted = true;
  acc.meta.accounts[r.accountId] = { nickname: r.nickname };
  acc.session = { accountId: r.accountId, nickname: r.nickname, status: "active" };
  acc.meta.loginEver = true;
  acc.meta.loggedOut = null;
  activate(r.accountId);
  persistAcc();
  const pulled = await reconcile();
  // 계정에 이미 기록이 있거나 · 공지 전에 만든 계정이거나 · 확인하지 못했으면 「기존」 — 새 휴대폰의 기존 이용자에게 고지가 빠지지 않게 (F26)
  const noticeFrom = NOTICES.filter((n) => firstOpenIds().includes(n.id)).map(noticeStart).sort().at(-1);
  if (pulled !== "ok" || db.visits.length > 0 || (noticeFrom && r.createdAt && r.createdAt.slice(0, 10) < noticeFrom)) markExistingUser();
  return decideNext();
}

export function migrateInfo(later: boolean): MigrateInfo {
  const targets = later ? preVault().visits : pendingRecords();
  const newest = [...targets].sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 3);
  return {
    count: targets.length,
    recent: newest.map((r) => ({ place: findPlace(r.placeId)?.name ?? null, at: r.at })),
    accountCount: db.slot === "pre" ? 0 : db.visits.length,
    oldKept: later ? 0 : preVault().visits.filter((r) => acc.meta.asked.includes(r.id)).length,
    later,
  };
}

export const migrateProgress = { status: "idle" as "idle" | "running" | "done" | "failed", total: 0, done: 0 };
const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));

/** 옮기기 시작 — later 면 이미 남겨 둔 기록까지 모두 대상 */
export function startMigration(later: boolean) {
  const s = acc.session;
  if (!s) return;
  const targets = later ? preVault().visits : pendingRecords();
  acc.meta.migrate = { accountId: s.accountId, ids: targets.map((r) => r.id), total: targets.length, done: 0, later };
  persistAcc();
  void runMigration();
}

/** 이어 옮기기 — 이미 올라간 기록은 다시 올리지 않는다(로그인 전 기록에서 이미 빠져 있다) */
export async function runMigration() {
  const m = acc.meta.migrate;
  const s = acc.session;
  if (!m || !s) return;
  migrateProgress.status = "running";
  migrateProgress.total = m.total;
  migrateProgress.done = m.done;
  const k0 = db.visits.length;
  let moved = 0;
  let merged = 0;
  const notes: MergeNotes = { menu: false, rating: false };
  const chunk = Math.max(1, Math.ceil(m.total / 6));
  try {
    for (;;) {
      const pre = preVault();
      const batch = pre.visits.filter((r) => m.ids.includes(r.id)).slice(0, chunk);
      if (!batch.length) break;
      const incoming = batch.map((r) => ({ ...r, sync: undefined, dirtySince: undefined, elsewhere: undefined }));
      const res = mergeInto(db.visits, incoming);
      await sleep(320);
      const touched = res.records.filter((r) => res.touchedIds.includes(r.id));
      await remote.push(s.accountId, touched.map(toRemote), placesOf(touched)); // 실패하면 이 묶음은 로그인 전 기록에 그대로 남는다
      for (const r of touched) {
        r.sync = contentHash(r);
        delete r.dirtySince;
      }
      db.visits = res.records;
      touch();
      writeVault("pre", { ...pre, visits: pre.visits.filter((r) => !batch.some((b) => b.id === r.id)) });
      m.done += batch.length;
      moved += batch.length;
      merged += res.merged;
      notes.menu ||= res.notes.menu;
      notes.rating ||= res.notes.rating;
      migrateProgress.done = m.done;
      persistAcc();
    }
  } catch (e) {
    if (e instanceof AuthError && e.kind === "unauthorized") setExpired();
    if (e instanceof AuthError && e.kind === "account-deleted") handleAccountDeleted();
    migrateProgress.status = "failed";
    return;
  }
  await sleep(300);
  acc.meta.last = { moved: m.total, merged, notes };
  void k0;
  acc.meta.migrate = null;
  persistAcc();
  migrateProgress.status = "done";
}

export function migrateErrorInfo() {
  const m = acc.meta.migrate;
  return { total: m?.total ?? 0, done: m?.done ?? 0, rest: (m?.total ?? 0) - (m?.done ?? 0) };
}

/** 옮기지 않기 — 지우지 않고 로그인 전 기록으로 남긴다. 다시 묻지 않는다(설정 줄로만) */
export function skipMigration() {
  const pre = preVault().visits.map((r) => r.id);
  const m = acc.meta.migrate;
  const rest = m ? m.ids.filter((id) => pre.includes(id)) : pendingRecords().map((r) => r.id);
  for (const id of rest) if (!acc.meta.asked.includes(id)) acc.meta.asked.push(id);
  acc.meta.migrate = null;
  persistAcc();
}

export function doneInfo(): MigrateDone {
  const l = acc.meta.last;
  return { moved: l?.moved ?? 0, merged: l?.merged ?? 0, menuMerged: l?.notes.menu ?? false, ratingChosen: l?.notes.rating ?? false, showSplitNote: !acc.meta.splitNoteSeen };
}
export function finishMigration() {
  acc.meta.splitNoteSeen = true;
  acc.meta.last = null;
  persistAcc();
}

// ── 로그아웃 · 지우기 ───────────────────────────────────────
/** 로그아웃 — 계정 묶음을 가려 두고(지우지 않는다) 로그인 전 기록을 본다. erase 면 사용자가 고른 대로 이 기기의 계정 묶음을 지운다 */
export function logout(erase: boolean) {
  const s = acc.session;
  if (!s) return;
  void auth.signOut?.().catch(() => undefined); // 진짜 서버: 이 기기의 로그인도 끝낸다(다른 기기는 그대로)
  activate("pre");
  if (erase) {
    dropVault(s.accountId);
    delete acc.meta.accounts[s.accountId];
  }
  acc.session = null;
  acc.meta.loggedOut = erase ? null : { at: Date.now(), dismissed: false };
  acc.meta.migrate = null;
  persistAcc();
}

/** 계정 지우기 — 서버 기록까지 바로 완전 삭제. 서버에 닿지 못하면 AuthError 로 멈춘다(이 기기만 지우는 반쪽 상태를 만들지 않는다) */
export async function deleteAccountNow() {
  const s = acc.session;
  if (!s) return;
  await auth.deleteAccount(s.accountId);
  activate("pre");
  dropVault(s.accountId);
  delete acc.meta.accounts[s.accountId];
  acc.session = null;
  acc.meta.loggedOut = null;
  persistAcc();
}

/** 지금 보이는 묶음의 기록 전체 삭제 — 로그인 중이면 서버 기록도(서버에 닿지 못하면 멈춘다) */
export async function deleteAllRecords() {
  if (db.slot !== "pre" && acc.session) await remote.deleteAll(acc.session.accountId);
  db.visits = [];
  db.tombs = [];
  touch();
  if (db.slot === "pre" && acc.meta.loggedOut) acc.meta.loggedOut.dismissed = true;
  persistAcc();
}

/** 지워진 계정의 이 기기 기록 (설정의 그 줄에서만 다룬다) */
export const deletedRecords = (): VisitRec[] =>
  accountSlots()
    .filter((id) => acc.meta.accounts[id].deleted)
    .flatMap((id) => peekVault(id).visits);

export function eraseDeletedBundle() {
  for (const id of accountSlots()) {
    if (!acc.meta.accounts[id].deleted) continue;
    dropVault(id);
    delete acc.meta.accounts[id];
  }
  persistAcc();
}

export { ACCT_KEY };

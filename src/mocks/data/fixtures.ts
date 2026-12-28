// 가짜 세션 픽스처 — `?state=` 주소(개발 서버)가 로그인된 모습 · 로그아웃한 모습을 직접 세운다 (flows 「캡처 시나리오」).
// 실제 카카오 · 서버 없이 메모리에만 둔다(저장하지 않는다). 주소 뒤 `&fx=이름` 으로 같은 상태의 다른 모양을 연다.
import { setFirstOpenFixture } from "../../lib/firstOpen.ts";
import { NOTICES } from "../../lib/policy-notices.ts";
import { contentHash, stamp } from "../../lib/merge.ts";
import { CANDIDATE_WAIT_MS, dropCandidate, startCandidate } from "../../lib/receiptCandidate.ts";
import { db, extraUnmatched, keptVisit, memVaults, placeRecs, setSource, visitRecs } from "./db.ts";
import { RECEIPT_STORE } from "../handlers.ts";
import { fixtureClock, setNoticeClock } from "../../lib/policy-notices.ts";
import type { VisitRec } from "./db.ts";
import { acc, resetAccountState } from "./vault.ts";

const ACCT = "acct-kakao-1-1";
const NICK = "먹보";
const HOUR = 3600 * 1000;

const clone = (ids: string[]): VisitRec[] => ids.map((id) => structuredClone(visitRecs.find((v) => v.id === id)!));
/** 서버에 올라가 있는(올리지 못한 것이 없는) 기록으로 만든다 */
const synced = (list: VisitRec[]): VisitRec[] =>
  list.map((r) => {
    const x = { ...r };
    stamp(x, Date.parse(x.at) || 0);
    x.sync = contentHash(x);
    return x;
  });
/** 올리지 못한 기록 — 마지막 값을 올린 뒤 고친 것 */
const unsent = (list: VisitRec[], hoursAgo: number): VisitRec[] =>
  list.map((r) => {
    const x = { ...r };
    stamp(x, Date.parse(x.at) || 0);
    x.sync = "old";
    x.dirtySince = Date.now() - hoursAgo * HOUR;
    return x;
  });

const ALL = visitRecs.map((v) => v.id);
/** 미확인(식당 빈) 방문을 뺀 기록 — 띠가 첫 화면에 서는지 보는 기록함 */
const NO_UNMATCHED = ALL.filter((id) => id !== "v3");
const THREE = ["v1", "v6", "v9"];
const FOUR = ["v1", "v2", "v6", "v9"];
const FIVE = ["v1", "v2", "v4", "v5", "v6"];

export type Preset = {
  /** 로그인 중 · 세션 만료 · 로그아웃 */
  session?: "active" | "expired" | null;
  /** 지금 계정 묶음 기록 (로그인 중) */
  account?: VisitRec[];
  /** 로그인 전 기록 (로그아웃 중이면 보이는 묶음 · 로그인 중이면 남겨 둔 것) */
  pre?: VisitRec[];
  /** 로그인 전 기록 중 이미 물은(옮기지 않기로 남긴) 기록 id — 로그인 중 남겨 둔 기록 */
  askedAll?: boolean;
  /** 로그아웃해 가려 둔 계정 기록 · 로그아웃한 지 지난 시간 */
  hidden?: VisitRec[];
  hiddenHoursAgo?: number;
  /** 지워진 계정의 이 기기 기록 */
  deleted?: VisitRec[];
  /** 방문 목록에서 쓸 처음 보이는 묶음 */
  split?: boolean;
};

export function seedFixture(p: Preset) {
  resetAccountState();
  db.slot = "pre";
  db.tombs = [];
  const pre = p.pre ?? [];
  const account = p.account ?? [];
  memVaults.pre = { visits: pre, tombs: [], nextId: 40 };
  memVaults[ACCT] = { visits: account, tombs: [], nextId: 40 };
  acc.meta.accounts[ACCT] = { nickname: NICK };
  if (p.hidden) memVaults[ACCT] = { visits: p.hidden, tombs: [], nextId: 40 };
  if (p.deleted) {
    memVaults["acct-kakao-2-1"] = { visits: p.deleted, tombs: [], nextId: 40 };
    acc.meta.accounts["acct-kakao-2-1"] = { nickname: "미식가", deleted: true };
  }
  if (p.session) {
    acc.session = { accountId: ACCT, nickname: NICK, status: p.session };
    acc.meta.loginEver = true;
    if (p.askedAll) acc.meta.asked = pre.map((r) => r.id);
    db.slot = ACCT;
    db.visits = account;
    db.tombs = [];
    db.nextId = 40;
  } else {
    db.slot = "pre";
    db.visits = pre;
    db.nextId = 40;
    if (p.hidden) {
      acc.meta.loginEver = true;
      acc.meta.loggedOut = { at: Date.now() - (p.hiddenHoursAgo ?? 1) * HOUR, dismissed: false };
    }
  }
}

const fx = () => new URLSearchParams(window.location.search).get("fx") ?? "";

// ── F-8 묶음 — 영수증 속 식당 후보 · 결제 시각 (flows 「캡처 시나리오 — F-8 묶음」)
/** 식당 빈 방문 — 후보 칸이 서는 방문 · 시각 출처가 영수증인 방문 */
const RECEIPT_VISIT = "v3";
/** 후보 검색이 끝나지 않는 상태를 캡처 동안 지키려는 큰 기다림 상한(ms) — 읽기 화면의 느린 안내 · 기다림 상한 시나리오 값과 같은 방식 */
const SEARCH_HOLD_MS = 3_600_000;
/** 가짜 검색에서 0곳이 나오는 식당 — 영수증 속 이름이 카카오에 없다 */
const STORE_NO_HIT = { name: "없는식당 어딘가점", address: "서울 종로구 삼청로 123" };
/** 방문 시각 · 출처를 정한다 — 일시 줄 · 카드의 라벨을 가르는 값 (20-17) */
function setTime(id: string, at: string, source: "photo" | "receipt" | "unknown" | "manual") {
  const rec = db.visits.find((v) => v.id === id);
  if (!rec) return;
  rec.at = at;
  setSource(rec, source);
}
/** fx 이름으로 받은 시각 출처 픽스처 — receipt-time(날짜 + 시 · 분 + 결제) · receipt-time-edited(고쳐서 manual) · receipt-no-time(날짜만 · 정오 12:00 은 정렬에만) */
function seedTimeSource(id: string) {
  const f = fx();
  if (f === "receipt-time") setTime(id, "2026-08-08T18:45", "receipt");
  else if (f === "receipt-time-edited") setTime(id, "2026-08-08T19:20", "manual");
  else if (f === "receipt-no-time") setTime(id, "2026-08-08T12:00", "unknown");
  // 시각 모름 방문의 날짜만 고쳐 저장함 — 시각 칸이 비어 있어 출처는 unknown 그대로(고른 적 없는 12:00 이 보이지 않는다)
  else if (f === "receipt-no-time-date-edited") setTime(id, "2026-08-10T12:00", "unknown");
}

/** 변경 안내(f8-07) 픽스처 — 고정 시계를 공지 기간 안으로 옮긴다. fx=after-effective 면 시행 뒤 7일 안, 그 밖에는 시행 전 */
function noticeClock() {
  setNoticeClock(fixtureClock(fx() === "after-effective" ? "after" : "before"));
}
/** 빈 기록함의 여러 모양 — empty · policy-notice-empty 가 같은 가짜 세션을 쓴다 */
function emptyFixture() {
  const f = fx();
  // 로그인했고 계정에도 이 기기에도 기록이 0건
  if (f === "signed-in") seedFixture({ session: "active", account: [], pre: [], askedAll: true });
  else if (f === "signed-in-empty-kept") seedFixture({ session: "active", account: [], pre: synced(clone(THREE)), askedAll: true });
  else if (f === "logged-out-faint") seedFixture({ pre: [], hidden: synced(clone(ALL)), hiddenHoursAgo: 24 * 10 });
  else if (f === "account-deleted-empty") seedFixture({ pre: [], deleted: synced(clone(FOUR)) });
}

/** 화면 · 상태별 처음 모습 — scenarios 의 seeds 가 부른다 */
export const fixtureSeeds: Record<string, Record<string, () => void>> = {
  onboarding: {
    "page-3": () => {
      if (fx() === "signed-in") seedFixture({ session: "active", account: [], pre: [], askedAll: true });
    },
  },
  home: {
    "login-nudge": () => seedFixture({ pre: clone(NO_UNMATCHED) }),
    "signed-in": () => seedFixture({ session: "active", account: synced(clone(ALL)) }),
    "logged-out": () => seedFixture({ pre: [], hidden: synced(clone(ALL)) }),
    "logged-out-list": () => seedFixture({ pre: clone(THREE), hidden: synced(clone(ALL)) }),
    // 식당 미정이 있으면 그 띠가 올리지 못한 기록 띠를 가린다(27-3) — 이 상태는 식당 미정 0건이어야 자기 띠가 선다
    "upload-late": () => seedFixture({ session: "active", account: [...unsent(clone(["v1", "v2"]), 30), ...synced(clone(NO_UNMATCHED.filter((i) => !["v1", "v2"].includes(i))))] }),
    // 빈 기록함의 여러 모양 — 가짜 세션 픽스처 (flows 캡처 시나리오)
    empty: () => {
      // 처음 쓰기 시작한 기기 · 공지 기간 — 띠가 없다 (F26)
      if (fx() === "first-run-no-notice") {
        noticeClock();
        setFirstOpenFixture({ kind: "first", ids: NOTICES.map((n) => n.id) });
      }
      emptyFixture();
    },
    // 처리방침 변경 안내 (f8-07 · flows F21) — 시계는 고정 시계 한 곳. fx: after-effective · before-effective-stack · before-effective-no-fold
    "policy-notice": () => {
      noticeClock();
      const f = fx();
      // 360 조합 — 확인 필요 묶음 + 근처 진입 + 다른 띠 한 개(권유) + 변경 안내 띠
      if (f === "before-effective-stack") seedFixture({ pre: clone(ALL) });
      // 계정 지워짐 한 줄 + 변경 안내 + 확인 필요 묶음 + 근처 진입
      else if (f === "before-effective-no-fold") seedFixture({ pre: clone(ALL), deleted: synced(clone(FOUR)) });
    },
    "policy-notice-empty": () => {
      noticeClock();
      // 공지 시작 뒤, 그 변경 건이 없는 옛 판으로 처음 쓰기 시작한 기기 — 띠가 선다 (F26 · pc-256)
      if (fx() === "started-after-notice-old-build") setFirstOpenFixture({ kind: "first", ids: [] });
      emptyFixture();
    },
    // 묶음 B — 띠 하나 (27-3 · flows 새 상태): 조건이 여럿 겹쳐도 한 가지만 선다
    // 로그인 중 + 식당 미정 2건 + 처리방침 변경 기간(닫기 전) + 올리지 못한 기록(하루 넘음) → 처리방침 띠 하나
    "band-stack-needs": () => {
      noticeClock();
      seedFixture({ session: "active", account: [...unsent(clone(["v1", "v2"]), 30), ...synced(clone(ALL.filter((i) => !["v1", "v2"].includes(i)))), ...synced([structuredClone(extraUnmatched)])] });
    },
    // 게스트(로그인한 적 없음) + 로그인 전 기록 3건 이상 + 식당 미정 0건 + 처리방침 변경 기간 + 권유 조건 → 처리방침 띠 하나
    "band-stack-policy": () => {
      noticeClock();
      seedFixture({ pre: clone(NO_UNMATCHED) });
    },
    // 「식당 없이 둔 방문」만 있는 목록 — 식당 정해진 방문도 식당 미정도 없다 → 근처만 흐림 · 띠 없음
    "kept-only": () => seedFixture({ pre: [structuredClone(keptVisit)] }),
    // 확인 필요 보기는 식당 빈 방문 둘(v3 · v13)로 연다 — 「전체 보기」로 기록함에 돌아가도 같은 두 건이 남는다 (rv-r2-40)
    "needs-check": () => {
      seedTimeSource(RECEIPT_VISIT);
      if (!db.visits.some((v) => v.id === extraUnmatched.id)) db.visits.push({ ...extraUnmatched });
    },
    default: () => {
      if (fx() === "receipt-no-time" || fx() === "receipt-time" || fx() === "receipt-no-time-date-edited") seedTimeSource(RECEIPT_VISIT);
      if (fx() === "account-deleted") seedFixture({ pre: clone(NO_UNMATCHED), deleted: synced(clone(FOUR)) });
      // 찍은 시각을 믿을 수 없는 사진으로 저장된 방문 몇 건 — 카드의 일시는 날짜만 (pl-06)
      if (fx() === "no-taken-at") for (const v of db.visits) if (["v1", "v2", "v4"].includes(v.id)) v.timeUncertain = true;
    },
  },
  // 지도 (3단계 D 묶음) — 캡처 · 검수가 보는 모양을 세운다. 지도 자료는 응답이 주고 화면은 상태 이름을 모른다
  map: {
    // 식당은 있으나 실제 좌표가 있는 식당이 하나도 없다 — 방문 있는 식당 모두의 좌표를 걷는다(좌표 있는 식당은 방문 없는 카페 하나만 남아 「식당 바꾸기」 후보가 된다)
    "all-unplaced": () => {
      for (const p of placeRecs) {
        if (p.id === "p-cafe") continue;
        delete p.lat;
        delete p.lng;
      }
    },
    // 지도 시트의 「식당 바꾸기」 식당의 방문에 사진 위치가 없는 모양 — 식당 찾기가 바로 열린다 (pc-116)
    default: () => {
      if (fx() === "move-visits-no-geo") for (const v of db.visits) if (v.placeId === "p-deul") v.noLocation = true;
    },
  },
  settings: {
    "policy-notice": noticeClock,
    default: () => {
      if (fx() === "hidden-account") seedFixture({ pre: clone(THREE), hidden: synced(clone(ALL)) });
    },
    "signed-in": () => {
      if (fx() === "deleted-bundle-remain") seedFixture({ session: "active", account: synced(clone(ALL)), deleted: synced(clone(FOUR)) });
      else seedFixture({ session: "active", account: synced(clone(ALL)) });
    },
    // 가장 빽빽한 모양(dense): 닉네임 줄 · 남겨 둔 기록 줄 · 올리지 못한 기록 줄이 모두 (pc-90)
    "signed-in-sync-pending": () => seedFixture({ session: "active", account: [...unsent(clone(["v1", "v2", "v6"]), 5), ...synced(clone(["v4", "v5", "v9", "v10"]))], pre: synced(clone(THREE)), askedAll: true }),
    "signed-in-expired": () => seedFixture({ session: "expired", account: [...unsent(clone(["v1", "v2"]), 2), ...synced(clone(["v4", "v5", "v6", "v9"]))] }),
    "account-deleted": () => seedFixture({ pre: clone(THREE), deleted: synced(clone(FOUR)) }),
    "signed-in-delete-failed": () => seedFixture({ session: "active", account: synced(clone(ALL)) }),
  },
  "policy-document": {
    // 처리방침 요약 — 알림용 위치 변경 건(privacy-notify)이 시행 전으로 서는 날 (앞 건은 시행된 뒤)
    notice: () => setNoticeClock(fixtureClock("notify-before")),
  },
  login: {
    default: () => seedFixture({ pre: [] }),
    cancelled: () => seedFixture({ pre: [] }),
    error: () => seedFixture({ pre: [] }),
    loading: () => seedFixture({ pre: [] }),
    // 가짜 세션: 방금 로그인했다 — 옮길 로그인 전 기록 5건. fx = from-settings · opened-from-home · relogin-new
    migrate: () => {
      const f = fx();
      if (f === "from-settings") seedFixture({ session: "active", account: synced(clone(ALL)), pre: synced(clone(FIVE)), askedAll: true });
      else if (f === "relogin-new") {
        seedFixture({ session: "active", account: synced(clone(ALL)), pre: [...synced(clone(["v4", "v5"])), ...clone(["v9", "v10"])], askedAll: false });
        acc.meta.asked = ["v4", "v5"];
      } else seedFixture({ session: "active", account: synced(clone(["v7", "v8", "v11"])), pre: clone(FIVE) });
    },
    // 옮기는 중도 migrate 와 같은 모양에서 시작한다(계정에 기록 3건 — 합침 미리 알림 줄이 있어 시트 높이가 이어진다 · 17-5)
    migrating: () => seedFixture({ session: "active", account: synced(clone(["v7", "v8", "v11"])), pre: clone(FIVE) }),
    "migrate-error": () => {
      seedFixture({ session: "active", account: synced(clone(["v7", "v8"])), pre: clone(["v4", "v5", "v6"]) });
      acc.meta.migrate = { accountId: ACCT, ids: ["v1", "v2", "v4", "v5", "v6"], total: 5, done: 2, later: false };
    },
    "migrate-done": () => {
      seedFixture({ session: "active", account: synced(clone(ALL)), pre: [] });
      acc.meta.last = fx() === "merged-menu" ? { moved: 5, merged: 2, notes: { menu: true, rating: true } } : { moved: 5, merged: 0, notes: { menu: false, rating: false } };
    },
  },
  "register-confirm": {
    // 영수증 속 식당 후보가 도착해 있는 모양(기본) — 같은 검색 길(가짜 카카오 응답)을 한 번 타서 세운다
    "find-place-receipt": () => startCandidate(RECEIPT_VISIT, RECEIPT_STORE),
    // 검색이 끝나지 않는 모양 — 기다림 상한을 캡처 동안 지킨다
    "find-place-receipt-loading": () => startCandidate(RECEIPT_VISIT, RECEIPT_STORE, { limitMs: SEARCH_HOLD_MS }),
    // 후보 없음 갈래 둘 — receipt-no-candidate(검색 0곳) · receipt-candidate-timeout(검색이 5초 상한을 넘김: 시작한 지 5초가 지난 모양으로 세운다)
    "find-place": () => {
      if (fx() === "receipt-no-candidate") startCandidate(RECEIPT_VISIT, STORE_NO_HIT);
      else if (fx() === "receipt-candidate-timeout") startCandidate(RECEIPT_VISIT, RECEIPT_STORE, { elapsedMs: CANDIDATE_WAIT_MS });
    },
    // 식당이 이미 있는 방문 — 영수증 속 가게가 달라도 검색 · 전송 · 후보 칸이 없다 (받은 검색 수는 window.__receiptSearchCalls)
    default: () => {
      if (fx() === "receipt-other-place") {
        dropCandidate("v1");
        (window as unknown as { __receiptSearchCalls?: string[] }).__receiptSearchCalls = [];
      }
    },
  },
  "visit-detail": {
    // 식당 빈 방문의 시각 출처 — 영수증 시각 · 날짜만
    unmatched: () => seedTimeSource(RECEIPT_VISIT),
    // 다른 기기에서 사진을 넣은 기록 — 사진을 넣었다는 표시(hasPhoto 참)는 있고 이 기기에는 파일이 없다 (F23 · pc-149). 서버에서 내려온 기록이라 표시가 올라가 있다
    "photo-unavailable": () => {
      const list = synced(clone(ALL).map((r) => (r.id === "v1" ? { ...r, photo: undefined, hasPhoto: true, elsewhere: true } : r)));
      seedFixture({ session: "active", account: list });
    },
    default: () => {
      if (fx() === "signed-in") seedFixture({ session: "active", account: synced(clone(ALL)) });
      // 영수증 시각으로 만든 방문 · 그 시각을 고쳐 저장한 방문 (v1)
      seedTimeSource("v1");
    },
    // 찍은 시각을 믿을 수 없는 방문의 고치기 — 시각 칸이 비어 「시각 넣기」 자리 글이 보인다 (pl-06 · time-placeholder)
    editing: () => {
      if (fx() === "no-taken-at") for (const v of db.visits) if (v.id === "v1") v.timeUncertain = true;
    },
  },
};

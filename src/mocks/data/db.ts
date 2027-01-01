import { cleanReasons } from "../../lib/reasons.ts";
import { photoRefId, photoUrl, schedulePhotoGc } from "../../lib/photoStore.ts";
import type { MenuLine, PlaceView, Rating, ReasonId, TimeSource, VisitDetail, VisitView } from "../../lib/types.ts";

const P = "/assets/photo/";

export type PlaceRec = { id: string; name: string; category: string; x: number; y: number; distance: number; /** 카카오 장소로 만든 식당의 장소 번호 · 주소 · 실제 위경도 (그림 지도용 x · y 와 따로 둔다) */ externalId?: string; address?: string; lat?: number; lng?: number };
/** loc = 사진이 찍힌 곳(지도 칸 % 좌표) — 없으면 식당 자리 근처 · 식당도 없으면 업로드 예시 위치 */
/** 값 묶음(평가+이유 · 메뉴 줄 · 식당 · 날짜 시각)마다 "내용 지문(h)"과 "고친 때(at, epoch ms)"를 따로 둔다 — 합치기가 묶음 단위로 최근 쪽을 고른다 (flows pc-96) */
export type BundleKey = "rating" | "lines" | "place" | "when";
export type Bundle = { h: string; at: number };
export type VisitRec = { /** 이 기기에서 사진을 뺐다는 표시(F23-e · 판정 ⓑ) — 사진 파일과 같은 기기 저장소에만 둔다. 서버 · 합치기 · 지문에 들어가지 않는다 */ photoRemoved?: boolean; /** 이 기기의 「이전 사진」(바꾸기 · 빼기 직전 사진 1장 · F23-e) — 방문마다 최대 1장, 기록과 함께 지워진다. 서버에 올리지 않는다 */ photoPrev?: string; /** 사진을 넣은 적이 있다는 표시(F23 · pc-149) — 사진 파일은 이 기기에만 있고 서버에는 이 표시 하나만 올라간다. 참 · 거짓 · 값 없음(옛 기록 = 거짓으로 읽음) */ hasPhoto?: boolean; b?: Partial<Record<BundleKey, Bundle>>; /** 마지막으로 계정에 올린 내용 지문 — 지금 지문과 다르면 올리지 못한 기록 */ sync?: string; /** 올리지 못한 채가 된 때(epoch ms) */ dirtySince?: number; /** 다른 기기에서 온 기록 — 이 기기에 사진 원본이 없다 */ elsewhere?: boolean; loc?: { x: number; y: number }; /** 사진 속 실제 위치(있을 때) — 이 기기 안에서만 쓴다(식당 바꾸기 후보). 서버에 올리지 않는다 */ gps?: { lat: number; lng: number }; id: string; placeId: string | null; at: string; photo?: string; lines: MenuLine[]; total: number | null; rating?: Rating; ratingReasons?: ReasonId[]; auto?: boolean; timeUncertain?: boolean; /** 시각 출처(F-8) — 없으면 timeUncertain 으로 photo / unknown */ timeSource?: TimeSource; kept?: boolean; noLocation?: boolean };

// 식당: 긴 이름(본점 별관) · 방문 없는 식당(카페)을 섞는다 (PRD §8)
// 핀 좌표 표 — 정본. 지도 판(390×900) % 좌표이고 모두 그 동네의 길 아닌 블록 안이다 (rv-q34 · rv-q61).
// distance(m)는 아래에서 기준점(내 위치 목업)과 이 좌표로 계산해 채운다 — 지도와 근처 목록이 같은 사실이 되게 한다 (rv-q74)
// 말풍선 · 라벨 · 핀 겹침 검사 기준: 삼청수제비(2회) 핀 · 들기름막국수(3회) 말풍선이 「북촌」 라벨(330,178)을 덮지 않는다
export const placeRecs: PlaceRec[] = [
  { id: "p-eulji", name: "을지면옥", category: "한식 · 냉면", x: 72, y: 46.5, distance: 0, lat: 37.5856, lng: 126.9863 },
  { id: "p-bucheon", name: "부촌육회", category: "한식 · 육회", x: 43.6, y: 68.4, distance: 0, lat: 37.5821, lng: 126.9801 },
  { id: "p-hadong", name: "하동관", category: "한식 · 곰탕", x: 65.6, y: 54.1, distance: 0, lat: 37.5851, lng: 126.9823 },
  { id: "p-goseong", name: "고성막국수", category: "한식 · 막국수", x: 43.6, y: 17.3, distance: 0, lat: 37.5821, lng: 126.9801 },
  { id: "p-deul", name: "삼청동 들기름막국수 전문점 본점 별관", category: "한식 · 막국수", x: 65.6, y: 29.4, distance: 0 },
  { id: "p-bukchon", name: "북촌손만두 삼청동 본점 별관", category: "한식 · 만두", x: 84.4, y: 29.4, distance: 0, lat: 37.5845, lng: 126.9829 },
  { id: "p-sujebi", name: "삼청수제비", category: "한식 · 수제비", x: 60, y: 18, distance: 0, lat: 37.5857, lng: 126.9826 },
  { id: "p-cafe", name: "삼청동 카페 온", category: "카페", x: 62, y: 16, distance: 0, lat: 37.5865, lng: 126.9816 },
  // 이름만 적은 식당(좌표 없음) — 지도에는 핀 없이 「지도에 없는 식당」 줄로만 나온다 (들기름막국수 · 광장시장 식당)
  { id: "p-gwangjang", name: "광장시장 육회 골목 명인 본점 별관", category: "한식 · 육회", x: 70, y: 40, distance: 0 },
];

const line = (name: string, qty: number, price: number, low?: boolean): MenuLine => ({ name, qty, price, ...(low ? { low } : {}) });

// 평가 이유 예시(quality-r3): v1 · v9 는 근처 줄이 N 개를 넘는 줄, v6 은 평가만 있는 줄, v11 은 가장 긴 이유 문구(입맛 안 맞음)가 든 줄 — 근처 default · no-location 첫 화면 안에 셋이 다 든다
// 방문: 사진 없는 방문(v4 · v7 · v8 · v10 · v11) · 메뉴 없는 방문(v2 · v3) · 식당 빈 방문(v3) · 긴 이름(v6)을 섞는다
export const visitRecs: VisitRec[] = [
  { id: "v1", placeId: "p-eulji", at: "2026-08-19T12:20", photo: `${P}fixture-food-naengmyeon.webp`, lines: [line("평양냉면", 2, 15000), line("편육", 1, 24000)], total: 54000, rating: "good", ratingReasons: ["value", "mood"] },
  { id: "v2", placeId: "p-bucheon", at: "2026-08-12T19:05", photo: `${P}fixture-food-yukhoe.webp`, lines: [], total: 18000 },
  { id: "v3", placeId: null, at: "2026-08-08T20:40", photo: `${P}fixture-food-sujebi.webp`, lines: [], total: null, timeUncertain: true, noLocation: true },
  { id: "v4", placeId: "p-hadong", at: "2026-07-30T12:10", lines: [line("곰탕", 1, 12000), line("수육", 1, 28000)], total: 40000 },
  { id: "v5", placeId: "p-goseong", at: "2026-07-21T13:00", photo: `${P}fixture-food-makguksu.webp`, lines: [line("물막국수", 2, 11000), line("수육", 1, 25000)], total: 47000, auto: true },
  { id: "v6", placeId: "p-deul", at: "2026-07-14T18:30", gps: { lat: 37.5852, lng: 126.9822 }, photo: `${P}fixture-food-deulgireum.webp`, lines: [line("들기름막국수", 2, 14000), line("감자전", 1, 13000)], total: 41000, rating: "good", ratingReasons: [] },
  { id: "v7", placeId: "p-eulji", at: "2026-03-05T12:30", lines: [line("평양냉면", 1, 15000)], total: 15000 },
  { id: "v8", placeId: "p-eulji", at: "2025-11-12T12:15", photo: `${P}fixture-food-missing.webp`, lines: [line("평양냉면", 1, 14000)], total: 14000, rating: "so-so", ratingReasons: ["waited"] },
  { id: "v9", placeId: "p-bukchon", at: "2026-06-09T19:20", photo: `${P}fixture-food-mandu.webp`, lines: [line("만두", 1, 9000)], total: 9000, rating: "so-so", ratingReasons: ["so-so", "price-meh", "waited"] },
  { id: "v10", placeId: "p-sujebi", at: "2026-05-20T12:05", lines: [line("수제비", 1, 11000)], total: 11000 },
  // 들기름막국수 집의 지난 방문 둘 — 알림 「3번째」 · 방문 상세 · 근처 「3번 방문」이 같은 사실이 되게 한다 (Q-044)
  { id: "v15", placeId: "p-deul", at: "2026-02-10T18:40", lines: [line("들기름막국수", 1, 14000)], total: 14000 },
  { id: "v16", placeId: "p-deul", at: "2025-12-03T19:10", lines: [line("들기름막국수", 2, 14000)], total: 28000, rating: "good", ratingReasons: ["revisit"] },
  { id: "v11", placeId: "p-sujebi", at: "2026-04-11T12:40", lines: [line("수제비", 1, 11000)], total: 11000, rating: "bad", ratingReasons: ["taste-meh"] },
  { id: "v17", placeId: "p-gwangjang", at: "2026-06-02T15:20", lines: [line("육회", 1, 18000)], total: 18000 },
];

/** 캡처 상태(확인 필요 보기)에서만 더해지는 식당 빈 방문 한 건 */
export const extraUnmatched: VisitRec = { id: "v13", placeId: null, at: "2026-08-02T21:10", photo: `${P}fixture-food-gomtang.webp`, lines: [], total: null, noLocation: true };

/** 캡처 상태(unmatched-kept)에서만 쓰는 「식당 없이 두기」 방문 */
export const keptVisit: VisitRec = { id: "v14", placeId: null, at: "2026-08-03T20:10", photo: `${P}fixture-food-tteokbokki.webp`, lines: [], total: null, kept: true, noLocation: true };

export const UPLOAD = { photo: `${P}fixture-food-sujebi.webp`, takenAt: "2026-08-20T12:40", location: "서울 종로구 삼청동 근처" };
export const NOTIFICATION = { photo: `${P}fixture-food-deulgireum.webp`, placeId: "p-deul", nth: 3, lockAt: "2026-11-03T11:52" };

/** 데이터 층 방식 (웹 배포 라운드)
 * - fixture: 개발 서버의 ?state= 캡처·검수 주소 — 예시 11건을 메모리에만 두고 저장하지 않는다
 * - demo   : 사용성 테스트 링크 ?demo=1 — 예시 11건을 이 탭의 sessionStorage 에 따로 저장 (실제 기록과 섞이지 않음)
 * - real   : 공개본 기본 — 빈 기록으로 시작하고 localStorage 에 저장 (첫 방문 판정은 이 기록 수로 한다)
 */
export type Mode = "fixture" | "demo" | "real";

export const REAL_KEY = "gl.records.v1";
const DEMO_KEY = "gl.demo.v1";
const DEMO_MARK = "gl.demo.active";

type Persisted = { visits: VisitRec[]; nextId: number; edited?: boolean };
export type ScanItem = { takenAt: string; /** 사진 속 촬영 시각을 읽었는가 — 거짓이면 takenAt 은 파일 날짜다 */ takenAtKnown?: boolean; photo?: string; gps?: { lat: number; lng: number } };
type Scan = { started: boolean; percent: number; items: ScanItem[]; created: boolean; photos: number; visits: number; places: number; firstSaved: boolean; ids: string[]; needsCheck: number };
const freshScan = (): Scan => ({ started: false, percent: 0, items: [], created: false, photos: 0, visits: 0, places: 0, firstSaved: false, ids: [], needsCheck: 0 });

export const db = {
  mode: "fixture" as Mode,
  visits: structuredClone(visitRecs) as VisitRec[],
  nextId: 20,
  locationAllowed: false,
  scan: freshScan(),
  notifiedRating: undefined as Rating | undefined,
  /** 저장소를 쓸 수 없거나 가득 차서 새로고침하면 사라지는 상태 (EX-13) */
  blocked: false,
  /** 예시 모드에서 참가자가 만들거나 고친 것이 있는가 (끝내기 확인 창 조건) */
  demoEdited: false,
  /** 지금 보이는 묶음 — "pre" = 로그인 전 기록, 그 밖 = 계정 id (db.visits 는 항상 이 묶음 하나다) */
  slot: "pre" as string,
  /** 지금 보이는 계정 묶음에서 지운 기록의 지운 표시 (다른 기기에 따라가게 서버에 올린다) */
  tombs: [] as Tomb[],
};

/** 지운 표시 — 서버에는 지운 표시를 남겨 다른 기기에 따라가게 한다 (결정 11) */
export type Tomb = { id: string; deletedAt: string; sync?: boolean };

/** 저장 앞뒤 훅 — 계정 층(vault.ts)이 건다. db.ts 는 계정을 모른다 */
export const hooks: { beforeSave?: () => void; afterSave?: () => void; onActivate?: (slot: string) => void } = {};

export const ACCT_KEY = (id: string) => `gl.acct.v1.${id}`;
export const SESSION_KEY = "gl.session.v1";
/** 기록이 가리키는 사진 참조 id 전부 — 지금 묶음(메모리) + 이 기기에 저장된 모든 묶음. 저장소를 못 읽으면 null (이때는 파일을 지우지 않는다) */
export function referencedPhotoIds(): Set<string> | null {
  const out = new Set<string>();
  for (const v of db.visits) for (const r of [v.photo, v.photoPrev]) {
    const id = photoRefId(r);
    if (id) out.add(id);
  }
  try {
    const st = window.localStorage;
    for (let i = 0; i < st.length; i++) {
      const k = st.key(i);
      if (k !== REAL_KEY && !k?.startsWith("gl.acct.v1.")) continue;
      const raw = st.getItem(k!);
      if (raw) for (const m of raw.matchAll(/"ph:([0-9a-f-]{36})"/gi)) out.add(m[1]);
    }
  } catch {
    return null;
  }
  return out;
}
const gcLater = () => {
  if (db.mode === "real") schedulePhotoGc(referencedPhotoIds);
};

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** 새 기록 id — 실제 기록은 기기가 만드는 UUID(결정 10), 예시 · 캡처 모드는 v + 번호 */
export const newVisitId = () => (db.mode === "real" && typeof crypto?.randomUUID === "function" ? crypto.randomUUID() : `v${db.nextId++}`);

const area = (m: Mode): Storage | null => {
  try {
    if (m === "real") return window.localStorage;
    if (m === "demo") return window.sessionStorage;
  } catch {
    return null;
  }
  return null;
};

export const hasDemoMark = () => {
  try {
    return window.sessionStorage.getItem(DEMO_MARK) === "1";
  } catch {
    return false;
  }
};
const setDemoMark = () => {
  try {
    window.sessionStorage.setItem(DEMO_MARK, "1");
  } catch {
    /* 표지를 못 남기면 새로고침 때 예시 모드가 풀린다 */
  }
};
const clearDemoMark = () => {
  try {
    window.sessionStorage.removeItem(DEMO_MARK);
    window.sessionStorage.removeItem(DEMO_KEY);
  } catch {
    /* 없으면 그대로 */
  }
};

/** 마지막 저장이 되지 않은 이유 — 저장소를 못 쓰면 blocked · 공간이 모자라면 full (사진 넣기가 실패 이유로 읽는다 · F23) */
export const saveState: { failure?: "blocked" | "full" } = {};
const isQuota = (e: unknown) => e instanceof DOMException && (e.name === "QuotaExceededError" || e.name === "NS_ERROR_DOM_QUOTA_REACHED" || e.code === 22 || e.code === 1014);

function save() {
  saveNow();
  gcLater();
}
function saveNow() {
  saveState.failure = undefined;
  if (db.mode === "fixture") {
    memVaults[db.slot] = { visits: db.visits, tombs: db.tombs, nextId: db.nextId };
    return;
  }
  const st = area(db.mode);
  if (!st) {
    db.blocked = true;
    saveState.failure = "blocked";
    return;
  }
  try {
    if (db.mode === "real" && db.slot !== "pre") {
      st.setItem(ACCT_KEY(db.slot), JSON.stringify({ visits: db.visits, tombs: db.tombs, nextId: db.nextId }));
      return;
    }
    const body: Persisted = { visits: db.visits, nextId: db.nextId, ...(db.mode === "demo" ? { edited: db.demoEdited } : {}) };
    st.setItem(db.mode === "real" ? REAL_KEY : DEMO_KEY, JSON.stringify(body));
  } catch (e) {
    // 저장 공간이 없다 — 메모리에만 남고 새로고침하면 사라진다
    db.blocked = true;
    saveState.failure = isQuota(e) ? "full" : "blocked";
  }
}

/** 「이 기기에만 저장돼요」 안내를 본 적이 있는가 — 「사진 고르기」를 눌렀을 때만 본 것으로 남는다(F23 · pc-152). 실제 기록은 이 기기 저장소에, 캡처 · 예시는 메모리에만 */
const NOTE_KEY = "gl.photo-note.v1";
let noteSeenMem = false;
export const photoNoteSeen = (): boolean => {
  if (noteSeenMem) return true;
  const st = area(db.mode);
  try {
    return st?.getItem(NOTE_KEY) === "1";
  } catch {
    return false;
  }
};
export const markPhotoNoteSeen = () => {
  noteSeenMem = true;
  try {
    area(db.mode)?.setItem(NOTE_KEY, "1");
  } catch {
    /* 못 남기면 이번 화면 동안만 본 것으로 둔다 */
  }
};

/** 이유가 생기기 전에 저장된 기록(필드 없음)은 빈 배열로 읽고, 지금 평가에 없는 이유는 걸러 낸다 (옮김 처리) */
const migrateReasons = (v: VisitRec): VisitRec => ({ ...v, ratingReasons: cleanReasons(v.rating, v.ratingReasons) });

/** 기록 읽기 — reset 이면(예시 모드를 새로 시작) 처음 11건으로 되돌린다 */
export function loadStore(mode: Mode, reset = false) {
  db.mode = mode;
  db.blocked = false;
  db.demoEdited = false;
  db.nextId = 20;
  db.scan = freshScan();
  db.slot = "pre";
  db.tombs = [];
  for (const k of Object.keys(memVaults)) delete memVaults[k];
  const seed = () => (mode === "real" ? [] : (structuredClone(visitRecs) as VisitRec[]));
  db.visits = seed();
  if (mode === "fixture") return;
  // 실제 기록: 로그인 중이면(세션이 남아 있으면) 그 계정 묶음을, 아니면 로그인 전 기록을 보인다
  if (mode === "real" && !reset) {
    try {
      const sess = JSON.parse(window.localStorage.getItem(SESSION_KEY) ?? "null") as { accountId?: string } | null;
      if (sess?.accountId) {
        const v = peekVault(sess.accountId);
        db.slot = sess.accountId;
        db.visits = v.visits;
        db.tombs = v.tombs;
        db.nextId = v.nextId;
        return;
      }
    } catch {
      /* 세션을 못 읽으면 로그인 전 기록을 보인다 */
    }
  }
  const st = area(mode);
  if (!st) {
    db.blocked = true;
    return;
  }
  if (reset) {
    save();
    return;
  }
  try {
    const raw = st.getItem(mode === "real" ? REAL_KEY : DEMO_KEY);
    if (raw) {
      const p = JSON.parse(raw) as Persisted;
      db.visits = (p.visits ?? seed()).map(migrateReasons);
      // 옮김 처리: 예전에 쌓은 기록의 id(v21 처럼 번호)는 기기마다 겹칠 수 있어 UUID 로 바꾼다 (결정 10 · 기록은 그대로)
      if (mode === "real") {
        let changed = false;
        db.visits = db.visits.map((v) => {
          if (UUID.test(v.id)) return v;
          changed = true;
          return { ...v, id: crypto.randomUUID() };
        });
        if (changed) save();
      }
      db.nextId = p.nextId ?? 20;
      db.demoEdited = Boolean(p.edited);
    } else if (mode === "demo") save();
  } catch {
    db.blocked = true;
  }
}

/** 기록이 바뀐 뒤 부른다 — 저장하고, 예시 모드면 「만든·고친 것이 있음」 표시 */
export function touch() {
  if (db.mode === "demo") db.demoEdited = true;
  hooks.beforeSave?.();
  save();
  hooks.afterSave?.();
}

/** 캡처 · 예시 모드에서 묶음을 메모리에만 두는 자리 (저장하지 않는다) */
export type VaultBody = { visits: VisitRec[]; tombs: Tomb[]; nextId: number };
export const memVaults: Record<string, VaultBody> = {};

/** 묶음 읽기 — 지금 보이는 묶음이면 db 의 것, 아니면 저장소(실제 기록) · 메모리(캡처) */
export function peekVault(slot: string): VaultBody {
  if (slot === db.slot) return { visits: db.visits, tombs: db.tombs, nextId: db.nextId };
  if (db.mode !== "real") return memVaults[slot] ?? { visits: [], tombs: [], nextId: 20 };
  try {
    const raw = window.localStorage.getItem(slot === "pre" ? REAL_KEY : ACCT_KEY(slot));
    if (!raw) return { visits: [], tombs: [], nextId: 20 };
    const p = JSON.parse(raw) as Partial<VaultBody>;
    return { visits: (p.visits ?? []).map(migrateReasons), tombs: p.tombs ?? [], nextId: p.nextId ?? 20 };
  } catch {
    return { visits: [], tombs: [], nextId: 20 };
  }
}

/** 보이지 않는 묶음에 쓰기 — 지금 보이는 묶음이면 db 에 반영한다 */
export function writeVault(slot: string, v: VaultBody) {
  if (slot === db.slot) {
    db.visits = v.visits;
    db.tombs = v.tombs;
    db.nextId = v.nextId;
    touch();
    return;
  }
  if (db.mode !== "real") {
    memVaults[slot] = v;
    return;
  }
  try {
    window.localStorage.setItem(slot === "pre" ? REAL_KEY : ACCT_KEY(slot), JSON.stringify(slot === "pre" ? { visits: v.visits, nextId: v.nextId } : v));
  } catch {
    db.blocked = true;
  }
  gcLater();
}

/** 묶음 지우기 (이 기기에서 지우기 · 계정 지우기) — 사용자가 직접 고른 때만 부른다 */
export function dropVault(slot: string) {
  gcLater();
  if (slot === db.slot) {
    db.visits = [];
    db.tombs = [];
    if (db.mode === "real" && slot !== "pre")
      try {
        window.localStorage.removeItem(ACCT_KEY(slot));
      } catch {
        /* 없으면 그대로 */
      }
    return;
  }
  delete memVaults[slot];
  if (db.mode === "real")
    try {
      window.localStorage.removeItem(slot === "pre" ? REAL_KEY : ACCT_KEY(slot));
    } catch {
      /* 없으면 그대로 */
    }
}

/** 보이는 묶음을 바꾼다 — 지금 것은 그대로 두고(지우지 않는다) 다른 묶음을 연다 */
export function activate(slot: string) {
  if (slot === db.slot) return;
  if (db.mode !== "real") memVaults[db.slot] = { visits: db.visits, tombs: db.tombs, nextId: db.nextId };
  const next = peekVault(slot);
  db.slot = slot;
  db.visits = next.visits;
  db.tombs = next.tombs;
  db.nextId = next.nextId;
  hooks.onActivate?.(slot);
}

/** 이 기기에 저장된 계정 묶음 id 들 (실제 기록) */
export function storedAccountSlots(): string[] {
  const out: string[] = [];
  try {
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k?.startsWith("gl.acct.v1.")) out.push(k.slice("gl.acct.v1.".length));
    }
  } catch {
    /* 읽을 수 없으면 없는 것으로 */
  }
  return out;
}

/** 예시 모드 시작: 이 탭에 표지가 없을 때만 11건으로 되돌린다 (표지가 있으면 새로고침·앱 안 이동으로 보고 유지) */
export function startDemo() {
  const fresh = !hasDemoMark();
  setDemoMark();
  loadStore("demo", fresh);
}

/** 예시 끝내기 — 예시 기록과 표지를 지우고 실제 기록(공개본 기본)으로 돌아간다. 실제 기록은 건드리지 않는다 */
export function endDemo() {
  clearDemoMark();
  loadStore("real");
}

/** 이 브라우저의 실제 기록 수 — 첫 방문 판정에 쓴다 (예시 기록은 세지 않는다) */
export function realRecordCount(): number {
  // 첫 실행(온보딩) 판정은 이 기기의 모든 묶음을 본다 — 어느 묶음에든 기록이 있으면 첫 실행이 아니다 (flows 세는 규칙 예외 ①)
  const count = (key: string) => {
    try {
      const raw = window.localStorage.getItem(key);
      return raw ? (((JSON.parse(raw) as Persisted).visits ?? []).length as number) : 0;
    } catch {
      return 0;
    }
  };
  return [REAL_KEY, ...storedAccountSlots().map(ACCT_KEY)].reduce((n, k) => n + count(k), 0);
}

export const resetScan = () => {
  db.scan = freshScan();
};

/** 다른 기기에서 내려받았거나 카카오 장소로 고른 식당 — 이름 · 분류 · (카카오 장소면) 번호 · 주소 · 위경도. 지도 좌표가 없어 지도 핀에는 나오지 않고 기록 줄의 식당 이름 · 식당 상세로만 쓴다 */
const REMOTE_PLACES_KEY = "gl.places.remote.v1";
export type SavedPlace = { id: string; name: string; category: string; externalId?: string; address?: string; lat?: number; lng?: number };
let remotePlaces: Record<string, SavedPlace> | null = null;
const loadRemotePlaces = () => {
  if (remotePlaces) return remotePlaces;
  remotePlaces = {};
  if (db.mode !== "real") return remotePlaces;
  try {
    remotePlaces = JSON.parse(window.localStorage.getItem(REMOTE_PLACES_KEY) ?? "{}") as typeof remotePlaces;
  } catch {
    /* 읽지 못하면 식당 이름 없이 보인다 */
  }
  return remotePlaces!;
};
const pickSaved = (p: SavedPlace): SavedPlace => ({
  id: p.id,
  name: p.name,
  category: p.category,
  ...(p.externalId ? { externalId: p.externalId } : {}),
  ...(p.address ? { address: p.address } : {}),
  ...(typeof p.lat === "number" && typeof p.lng === "number" ? { lat: p.lat, lng: p.lng } : {}),
});
export function rememberRemotePlaces(list: SavedPlace[]) {
  if (db.mode !== "real" || !list.length) return;
  const m = loadRemotePlaces();
  for (const p of list) m[p.id] = pickSaved(p);
  try {
    window.localStorage.setItem(REMOTE_PLACES_KEY, JSON.stringify(m));
  } catch {
    /* 저장 공간이 없으면 이번 화면에서만 */
  }
}
/** 카카오 장소를 골랐을 때 식당 기록으로 담는다 — 같은 번호는 같은 id 라 하나로 묶인다. 실제 기록 모드에서만 저장한다 */
export function saveKakaoPlace(p: SavedPlace) {
  const m = loadRemotePlaces();
  m[p.id] = pickSaved(p);
  if (db.mode !== "real") return;
  try {
    window.localStorage.setItem(REMOTE_PLACES_KEY, JSON.stringify(m));
  } catch {
    /* 저장 공간이 없으면 이번 화면에서만 */
  }
}
/** 이 기기에 저장된 카카오 식당 목록 — 사진 위치 없는 새 사진의 「자주 간 곳」 · 목록에 쓴다 */
export const savedKakaoPlaces = (): SavedPlace[] => Object.values(loadRemotePlaces()).filter((p) => p.externalId);
/** 이 기기가 아는 모든 식당 — 내장 예시 식당 + 카카오 장소로 고르거나 다른 기기에서 받은 식당 */
export const knownPlaces = (): PlaceRec[] => [...placeRecs, ...Object.values(loadRemotePlaces()).filter((p) => !placeRecs.some((o) => o.id === p.id)).map((p) => ({ ...p, x: 50, y: 50, distance: 0 }) as PlaceRec)];
export const findPlace = (id: string | null): PlaceRec | null => {
  const own = placeRecs.find((p) => p.id === id);
  if (own || !id) return own ?? null;
  const far = loadRemotePlaces()[id];
  return far ? { ...far, x: 50, y: 50, distance: 0 } : null;
};

/** 방문의 시각 출처 — 저장된 값이 없는 예전 기록은 timeUncertain 으로 정한다 (참 → unknown · 아니면 photo) */
export const sourceOf = (v: Pick<VisitRec, "timeSource" | "timeUncertain">): TimeSource => v.timeSource ?? (v.timeUncertain ? "unknown" : "photo");
/** 시각 출처를 정한다 — unknown 이면 예전 표지(timeUncertain)도 함께 둔다(날짜만 보이는 기존 길이 같은 값을 읽는다) */
export function setSource(v: VisitRec, s: TimeSource) {
  v.timeSource = s;
  v.timeUncertain = s === "unknown" ? true : undefined;
}

function nthOf(v: VisitRec, all: VisitRec[]) {
  if (!v.placeId) return 0;
  return all.filter((o) => o.placeId === v.placeId && o.at <= v.at).length;
}

export function toView(v: VisitRec, all: VisitRec[] = db.visits): VisitView {
  const p = findPlace(v.placeId);
  return {
    id: v.id,
    placeId: v.placeId,
    placeName: p?.name ?? null,
    category: p?.category ?? "",
    at: v.at,
    photo: photoUrl(v.photo),
    menus: v.lines.map((l) => l.name),
    total: v.total,
    nth: nthOf(v, all),
    rating: v.rating,
    rating_reasons: cleanReasons(v.rating, v.ratingReasons),
    auto: v.auto,
    ...(v.kept ? { kept: true } : {}),
    ...(v.noLocation ? { noLocation: true } : {}),
    ...(v.timeUncertain || v.timeSource === "unknown" ? { timeUncertain: true } : {}),
    timeSource: sourceOf(v),
  };
}

export function toDetail(v: VisitRec, all: VisitRec[] = db.visits): VisitDetail {
  return { ...toView(v, all), menuLines: v.lines, timeUncertain: sourceOf(v) === "unknown" ? true : undefined, ...(v.hasPhoto ? { hasPhoto: true } : {}), ...(v.photoRemoved ? { photoRemoved: true } : {}), ...(v.photoPrev ? { hasPrevPhoto: true } : {}) };
}

export const sortedViews = (all: VisitRec[] = db.visits) => [...all].sort((a, b) => (a.at < b.at ? 1 : -1)).map((v) => toView(v, all));

export function placeView(p: PlaceRec, all: VisitRec[] = db.visits, withDistance = false): PlaceView {
  const mine = all.filter((v) => v.placeId === p.id).sort((a, b) => (a.at < b.at ? 1 : -1));
  const last = mine[0];
  // 평가 · 이유는 가장 최근에 평가가 있는 방문의 것 — 둘이 한 방문에서 같이 나온다
  const ratedVisit = mine.find((v) => v.rating);
  return {
    id: p.id,
    name: p.name,
    category: p.category,
    visits: mine.length,
    lastAt: last?.at,
    lastMenu: last?.lines[0]?.name,
    rating: ratedVisit?.rating,
    rating_reasons: cleanReasons(ratedVisit?.rating, ratedVisit?.ratingReasons),
    photo: mine.map((v) => photoUrl(v.photo)).find(Boolean),
    ...(p.address ? { address: p.address } : {}),
    ...(typeof p.lat === "number" && typeof p.lng === "number" ? { located: true } : {}),
    ...(withDistance ? { distance: p.distance } : {}),
  };
}

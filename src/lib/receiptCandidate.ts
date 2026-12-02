// 영수증 속 식당 → 식당 후보 (F-8 · 규칙 20-13 · flows F3-j)
// 영수증에서 읽은 식당 이름 + 주소로 카카오 장소 검색(기존 place-search · 이름 검색)을 해 「주소가 맞는 한 곳」만 후보로 낸다. 애매하면 후보 없음.
// 판정(이름 정리 · 주소 일치)은 이 파일 한 곳의 순수 함수이고, 앱 · 가짜 응답(msw)이 같은 함수를 쓴다.
// 식당 이름 · 주소는 검색 요청에만 쓰고 저장 · 로그 · 서버 보관을 하지 않는다 — 이 파일은 읽은 이름 · 주소를 어디에도 남기지 않고, 결과(카카오 장소 한 곳)만 이 세션 메모리에 방문 id 와 함께 둔다(pc-133).
import { useRealPlaces, kakaoPlaceId, searchByName } from "./places.ts";
import type { KakaoPlace } from "./places.ts";
import type { PlaceView } from "./types.ts";
import type { ReceiptStore } from "./receiptOcr.ts";

/** 후보 검색 기다림 상한(ms) — 후보 검색을 시작한 순간부터(검색 두 번까지 합쳐서). 넘으면 결과를 버리고 조용히 find-place (규칙 20-1 · pc-134) */
export const CANDIDATE_WAIT_MS = 5_000;
/** 이름 정리 뒤 최소 · 최대 글자 수 (20-13 ① 6) */
const NAME_MIN = 2;
const NAME_MAX = 30;

// ── ① 검색어(식당 이름) 정리 ────────────────────────────────────────────────────────────────
/** 1차 검색어. 정리한 길이가 2자 미만이면 빈 글자(검색하지 않는다) */
export function cleanStoreName(raw: string): string {
  let s = raw.normalize("NFKC").replace(/\s+/g, " ").trim(); // 1 전각 → 반각 · 공백
  s = s.replace(/\([^)]*\)|\[[^\]]*\]|<[^>]*>/g, ""); // 2 괄호와 그 안의 글자
  s = s.replace(/㈜|주식회사|유한회사/g, ""); // 3 법인 표기 (괄호 꼴은 위에서 이미 빠졌다)
  s = s.replace(/[*#★☆●■~_]/g, "").replace(/^[.\-·\s]+|[.\-·\s]+$/g, ""); // 4 장식 · 기호
  s = s.replace(/\d+(?:-\d+){2,}/g, "").replace(/\d{4,}/g, ""); // 5 전화번호 · 긴 숫자 꼴
  s = s.replace(/\s+/g, " ").replace(/^[.\-·\s]+|[.\-·\s]+$/g, "").trim();
  if (s.length < NAME_MIN) return "";
  return s.length > NAME_MAX ? s.slice(0, NAME_MAX).trim() : s;
}

/** 2차 검색어 — 마지막 낱말이 지점명(끝이 `점`)이고 앞에 낱말이 남으면 그 낱말을 뺀 것. 2자 미만이거나 1차와 같으면 없다 */
export function branchlessName(first: string): string | null {
  const words = first.split(" ");
  if (words.length < 2) return null;
  const last = words[words.length - 1];
  if (last.length < 2 || !/점$/.test(last)) return null;
  const rest = words.slice(0, -1).join(" ").trim();
  return rest.length >= NAME_MIN && rest !== first ? rest : null;
}

// ── ② 주소 일치 판정 ────────────────────────────────────────────────────────────────────────
/** no = 본번 · sub = 부번(없으면 빈 글자) — 본번과 부번이 모두 같아야 같은 번호다 */
type RoadKey = { road: string; no: string; sub: string };
type ParcelKey = { dong: string; no: string; sub: string };

/** 주소 정리 — 전각 → 반각(`~ – —` 는 번호 안에서 하이픈과 같게 읽는다) · 괄호 제거 · 층 · 호 · 동 꼬리 제거 */
function tidyAddress(raw: string): string {
  let s = raw.normalize("NFKC");
  s = s.replace(/\([^)]*\)|\[[^\]]*\]|<[^>]*>/g, " ");
  s = s.replace(/지하?\s*\d*\s*층|\bB\d+\b|\d+\s*층|\d+\s*호/g, " ");
  s = s.replace(/(?<=\d)\s+\d+\s*동(?=\s|$)/g, " "); // 건물번호 뒤의 `101동`
  return s.replace(/\s+/g, " ").trim();
}

/** 도로명 키 — 끝이 `로` · `길` 인 낱말(`34길` 같은 숫자길 포함) + 본번(-부번) */
export function roadKeyOf(raw: string): RoadKey | null {
  const s = tidyAddress(raw);
  const m = /([가-힣A-Za-z0-9]+(?:로|길))\s*(\d+번?길)?\s*(\d+)(?:[-~–—](\d+))?(?![\d가-힣])/.exec(s);
  if (!m) return null;
  const road = `${m[1]}${m[2] ?? ""}`;
  return { road, no: m[3], sub: m[4] ?? "" };
}

/** 지번 키 — `{동 · 리 · 가}{번지}` */
export function parcelKeyOf(raw: string): ParcelKey | null {
  const s = tidyAddress(raw);
  const m = /([가-힣]+(?:동|리|가))\s*(\d+)(?:[-~–—](\d+))?(?![\d])/.exec(s);
  if (!m) return null;
  return { dong: m[1], no: m[2], sub: m[3] ?? "" };
}

// 시 · 도 이름 — 낱말 전체가 이 꼴일 때만(「서울대로」 같은 도로명이 시 · 도로 읽히지 않게). 같은 시 · 도는 같은 순번이라 풀이름 ↔ 앞 두 글자를 같게 본다
const SIDO: RegExp[] = [
  /^서울(특별시|시)?$/,
  /^부산(광역시|시)?$/,
  /^대구(광역시|시)?$/,
  /^인천(광역시|시)?$/,
  /^광주(광역시)?$/,
  /^대전(광역시|시)?$/,
  /^울산(광역시|시)?$/,
  /^세종(특별자치시|시)?$/,
  /^경기(도)?$/,
  /^강원(특별자치도|도)?$/,
  /^(충북|충청북도)$/,
  /^(충남|충청남도)$/,
  /^(전북|전북특별자치도|전라북도)$/,
  /^(전남|전라남도)$/,
  /^(경북|경상북도)$/,
  /^(경남|경상남도)$/,
  /^제주(특별자치도|도)?$/,
];
const sidoOf = (word: string): number | null => {
  const i = SIDO.findIndex((re) => re.test(word));
  return i >= 0 ? i : null;
};

/** 시 · 도 · 시 · 군 · 구 확인 — R 에 있으면 K 의 주소에도 같은 낱말이 있어야 한다. R 에 없으면 비교하지 않는다 */
function regionOk(receiptAddr: string, kakaoAddr: string): boolean {
  const rWords = tidyAddress(receiptAddr).split(" ");
  const kWords = tidyAddress(kakaoAddr).split(" ");
  const kSido = kWords.map(sidoOf).find((x) => x !== null) ?? null;
  for (const w of rWords) {
    const sido = sidoOf(w);
    if (sido !== null) {
      if (kSido !== sido) return false; // 시 · 도 이름은 앞 두 글자로 비교
      continue;
    }
    if (/^[가-힣]{1,}(?:시|군|구)$/.test(w) && w.length >= 2 && !kWords.includes(w)) return false;
  }
  return true;
}

/** 영수증 주소 R 과 카카오 주소 K 가 같은 곳을 가리키는가 — 도로명(+번호 본번 · 부번까지 그대로) · R 에 도로명이 없을 때만 지번 */
export function addressMatches(receiptAddr: string, kakaoAddr: string): boolean {
  if (!kakaoAddr) return false;
  const rRoad = roadKeyOf(receiptAddr);
  if (rRoad) {
    const kRoad = roadKeyOf(kakaoAddr);
    if (!kRoad) return false; // K 쪽 도로명이 없으면 지번으로 되돌려 비교하지 않는다
    return rRoad.road === kRoad.road && rRoad.no === kRoad.no && rRoad.sub === kRoad.sub && regionOk(receiptAddr, kakaoAddr);
  }
  const rParcel = parcelKeyOf(receiptAddr);
  if (!rParcel) return false;
  const kParcel = parcelKeyOf(kakaoAddr);
  return Boolean(kParcel) && rParcel.dong === kParcel!.dong && rParcel.no === kParcel!.no && rParcel.sub === kParcel!.sub && regionOk(receiptAddr, kakaoAddr);
}

/** 영수증 주소에서 도로명 · 지번 어느 쪽 키도 못 뽑으면 판정할 수 없다 → 후보 없음(검색도 하지 않는다) */
export const addressUsable = (receiptAddr: string) => roadKeyOf(receiptAddr) !== null || parcelKeyOf(receiptAddr) !== null;

/** 한 번의 검색 결과 → 카카오 장소 번호가 같은 것끼리 한 곳으로 묶은 뒤 주소가 맞는 곳들 */
export function matchesOf(receiptAddr: string, places: KakaoPlace[]): KakaoPlace[] {
  const seen = new Map<string, KakaoPlace>();
  for (const p of places) if (!seen.has(p.externalId) && addressMatches(receiptAddr, p.address)) seen.set(p.externalId, p);
  return [...seen.values()];
}

export type Searcher = (query: string) => Promise<KakaoPlace[]>;

/**
 * 후보 한 곳을 찾는다 — 1차 검색 → 맞는 곳이 정확히 1곳이면 후보 · 0곳이면 2차(지점명 뺀 이름) 한 번 더 · 2곳 이상이면 후보 없음(2차도 하지 않는다).
 * 검색은 최대 2회. 실패(throw)는 호출한 쪽이 후보 없음으로 다룬다.
 */
export async function pickCandidate(store: ReceiptStore, search: Searcher): Promise<KakaoPlace | null> {
  if (!addressUsable(store.address)) return null;
  const first = cleanStoreName(store.name);
  if (!first) return null;
  const hit1 = matchesOf(store.address, await search(first));
  if (hit1.length === 1) return hit1[0];
  if (hit1.length >= 2) return null;
  const second = branchlessName(first);
  if (!second) return null;
  const hit2 = matchesOf(store.address, await search(second));
  return hit2.length === 1 ? hit2[0] : null;
}

/** 이름 검색 한 번 — 실제 기록 모드면 서버 함수(place-search), 아니면 가짜 응답(msw). 반경 · 좌표를 붙이지 않는다 */
export const searchPlaces: Searcher = async (query) => {
  if (useRealPlaces()) return (await searchByName(query, null)).places;
  const res = await fetch(`/api/receipt/place-search?q=${encodeURIComponent(query)}`);
  if (!res.ok) throw new Error("search");
  return ((await res.json()) as { places: KakaoPlace[] }).places;
};

// ── 세션 메모리 — 방문 id 로 후보를 들고 있는다 (pc-133 · 저장하지 않는다) ───────────────────────
type Entry = { status: "pending" | "found" | "none"; place?: KakaoPlace; startedAt: number; limitMs: number; timedOut?: boolean };
const entries = new Map<string, Entry>();
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((fn) => fn());

export const subscribeCandidates = (fn: () => void) => {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
};
/** 그 방문의 후보 칸 정보 — 없으면 후보 검색을 한 적이 없다(영수증 맥락 없음 · 식당 있는 방문 · 버림) */
export const candidateOf = (visitId: string | undefined | null): Entry | undefined => (visitId ? entries.get(visitId) : undefined);

/** 후보를 버린다 — 새로고침(메모리라 저절로) · 방문 삭제 · 영수증 붙이기 되돌리기 · 식당이 정해진 방문에 영수증을 붙임 */
export function dropCandidate(visitId: string | undefined | null) {
  if (visitId && entries.delete(visitId)) notify();
}

/** 후보의 카카오 장소를 식당 줄로 — 눌러서 식당을 정할 때 다른 줄과 같은 길(pick)을 탄다. 방문 수 같은 이 기기 값은 없다 */
export function candidateView(p: KakaoPlace): PlaceView {
  return { id: kakaoPlaceId(p.externalId), name: p.name, category: p.category, visits: 0, address: p.address, kakao: { externalId: p.externalId, address: p.address, lat: p.lat, lng: p.lng } };
}

/**
 * 식당 빈 방문에 영수증을 붙였을 때 후보 검색을 시작한다. 같은 방문에 다시 붙이면 마지막 영수증 기준으로 바꾼다(앞 후보를 남기지 않는다).
 * store 가 없으면(영수증에 식당 정보 없음) 후보를 버린다. 보이는 것은 없다 — 화면은 find-place 를 열 때 이 메모리를 본다.
 * opts.search · opts.limitMs 는 시험 · 캡처용(보통은 쓰지 않는다)
 */
export function startCandidate(visitId: string, store: ReceiptStore | null | undefined, opts: { search?: Searcher; limitMs?: number; elapsedMs?: number } = {}) {
  dropCandidate(visitId);
  if (!store) return;
  const limitMs = opts.limitMs ?? CANDIDATE_WAIT_MS;
  const entry: Entry = { status: "pending", startedAt: Date.now() - (opts.elapsedMs ?? 0), limitMs };
  entries.set(visitId, entry);
  const alive = () => entries.get(visitId) === entry && entry.status === "pending";
  const settle = (place: KakaoPlace | null, timedOut = false) => {
    if (!alive()) return; // 이미 버려졌거나 상한이 지나 정해졌다 — 늦은 결과는 버린다
    entry.status = place ? "found" : "none";
    if (place) entry.place = place;
    if (timedOut) entry.timedOut = true;
    notify();
  };
  const left = limitMs - (opts.elapsedMs ?? 0);
  const timer = window.setTimeout(() => settle(null, true), Math.max(0, left));
  void pickCandidate(store, opts.search ?? searchPlaces)
    .then((p) => settle(p))
    .catch(() => settle(null)) // 실패(연결 · 서버 · 요청 수 제한)는 조용히 후보 없음
    .finally(() => window.clearTimeout(timer));
  notify();
}

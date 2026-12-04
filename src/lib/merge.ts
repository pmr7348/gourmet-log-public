// 합치기 규칙 (순수 함수 — 화면 · 저장소와 상관없이 같은 입력이면 같은 결과)
// 같은 방문 = 같은 식당 · 같은 날 · 2시간 안 (결정 3). 합칠 때 버려지는 값이 없게 한다 (pc-85 · pc-96).
//  - 메뉴: 줄 단위. 같은 이름은 하나(수량 · 단가가 다르면 메뉴 줄을 더 최근에 고친 쪽 값), 나머지 줄은 모두 남긴다
//  - 평가 + 이유: 한 묶음. 한쪽만 비어 있지 않으면 그쪽, 둘 다 있으면 평가 묶음을 더 최근에 고친 쪽(다른 쪽 이유를 붙이지 않는다)
//  - 식당: 비어 있지 않은 쪽, 둘 다 있고 다르면 더 최근에 고친 쪽
//  - 날짜 시각: 날짜 시각 묶음을 더 최근에 고친 쪽
//  - 합계: 합친 줄에서 파생(줄이 없으면 비어 있지 않은 쪽 — 둘 다 있으면 메뉴 줄을 더 최근에 고친 쪽)
//  - 사진: 이 기기(들어오는 쪽)의 것 · 사진 표시(hasPhoto)는 한쪽이라도 참이면 참
// 「고친 때」는 기록 단위가 아니라 값 묶음 단위(BundleKey)다. 고친 때가 없으면 0(가장 오래됨), 같으면 계정 쪽(base)이 이긴다.
import type { Bundle, BundleKey, VisitRec } from "../mocks/data/db.ts";
import type { MenuLine } from "./types.ts";
import { cleanReasons } from "./reasons.ts";

export const TWO_HOURS = 2 * 3600 * 1000;
const ms = (iso: string) => new Date(iso).getTime();
const dayOf = (iso: string) => iso.slice(0, 10);

/** 같은 방문인가 — 같은 식당(둘 다 정해져 있고 같음) · 같은 날 · 2시간 안 */
export function sameVisit(a: Pick<VisitRec, "placeId" | "at">, b: Pick<VisitRec, "placeId" | "at">): boolean {
  if (!a.placeId || a.placeId !== b.placeId) return false;
  return dayOf(a.at) === dayOf(b.at) && Math.abs(ms(a.at) - ms(b.at)) <= TWO_HOURS;
}

// ── 값 묶음 지문 · 고친 때 ──────────────────────────────────────────
function hash(s: string): string {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

export function bundleHashes(r: VisitRec): Record<BundleKey, string> {
  return {
    rating: hash(JSON.stringify([r.rating ?? null, cleanReasons(r.rating, r.ratingReasons)])),
    lines: hash(JSON.stringify([r.lines, r.total])),
    place: hash(JSON.stringify([r.placeId, r.kept ?? false, r.auto ?? false])),
    when: hash(JSON.stringify(r.timeSource ? [r.at, r.timeUncertain ?? false, r.timeSource] : [r.at, r.timeUncertain ?? false])),
  };
}

// 사진 표시(hasPhoto)는 묶음이 아니라 「한쪽이라도 참이면 참」 하나다(F23 · pc-149). 참일 때만 지문 끝에 붙여, 표시가 없던 옛 기록의 지문은 그대로다
export const contentHash = (r: VisitRec): string => {
  const h = bundleHashes(r);
  return `${h.rating}.${h.lines}.${h.place}.${h.when}${r.hasPhoto ? ".p" : ""}`;
};

/** 사진 표시 합치기 — 한쪽이라도 참이면 참, 아니면 한쪽이라도 거짓이면 거짓, 둘 다 값 없음이면 값 없음 */
export const orPhoto = (a?: boolean, b?: boolean): boolean | undefined => (a || b ? true : a === false || b === false ? false : undefined);

const KEYS: BundleKey[] = ["rating", "lines", "place", "when"];

/** 묶음별 고친 때를 맞춘다 — 지문이 바뀐 묶음만 now 로. 새 기록은 모든 묶음이 now. 바뀐 게 있으면 true */
export function stamp(r: VisitRec, now: number): boolean {
  const h = bundleHashes(r);
  const b = (r.b ??= {});
  let changed = false;
  for (const k of KEYS) {
    if (!b[k]) {
      b[k] = { h: h[k], at: now };
      changed = true;
    } else if (b[k]!.h !== h[k]) {
      b[k] = { h: h[k], at: now };
      changed = true;
    }
  }
  return changed;
}

const atOf = (r: VisitRec, k: BundleKey) => r.b?.[k]?.at ?? 0;
const newer = (a: VisitRec, b: VisitRec, k: BundleKey) => (atOf(b, k) > atOf(a, k) ? b : a);

export type MergeNotes = { menu: boolean; rating: boolean };

/** 같은 방문 두 기록 → 하나. base = 계정에 있는 쪽 · inc = 들어오는(이 기기의) 쪽 */
export function mergeRecords(base: VisitRec, inc: VisitRec): { rec: VisitRec; notes: MergeNotes } {
  // 식당
  const placeWin = !base.placeId ? inc : !inc.placeId ? base : newer(base, inc, "place");
  // 날짜 시각
  const whenWin = newer(base, inc, "when");
  // 메뉴 줄 — 줄 단위
  const linesWin = newer(base, inc, "lines");
  const lines: MenuLine[] = [];
  const seen = new Map<string, number>();
  const take = (l: MenuLine) => {
    const i = seen.get(l.name);
    if (i === undefined) {
      seen.set(l.name, lines.length);
      lines.push({ ...l });
    } else if (linesWin.lines.includes(l)) lines[i] = { ...l };
  };
  for (const l of base.lines) take(l);
  for (const l of inc.lines) take(l);
  const menu = base.lines.length > 0 && inc.lines.length > 0;
  const sum = lines.reduce((n, l) => n + l.qty * l.price, 0);
  const total = lines.length ? sum : base.total !== null && inc.total !== null ? linesWin.total : (base.total ?? inc.total);
  // 평가 + 이유 — 한 묶음
  const ratingWin = !base.rating ? inc : !inc.rating ? base : newer(base, inc, "rating");
  const ratingBoth = Boolean(base.rating && inc.rating);

  const rec: VisitRec = {
    id: base.id,
    placeId: placeWin.placeId,
    at: whenWin.at,
    ...(inc.photo || base.photo ? { photo: inc.photo ?? base.photo } : {}),
    ...(orPhoto(base.hasPhoto, inc.hasPhoto) !== undefined ? { hasPhoto: orPhoto(base.hasPhoto, inc.hasPhoto) } : {}),
    // 이 기기에만 있는 사진 부속(뺌 표시 · 이전 사진 — F23-e)은 합쳐도 이 기기 것을 지킨다
    ...(inc.photoRemoved || base.photoRemoved ? { photoRemoved: true } : {}),
    ...(inc.photoPrev || base.photoPrev ? { photoPrev: inc.photoPrev ?? base.photoPrev } : {}),
    lines,
    total,
    ...(ratingWin.rating ? { rating: ratingWin.rating, ratingReasons: cleanReasons(ratingWin.rating, ratingWin.ratingReasons) } : {}),
    ...(placeWin.auto ? { auto: true } : {}),
    ...(whenWin.timeUncertain ? { timeUncertain: true } : {}),
    ...(whenWin.timeSource ? { timeSource: whenWin.timeSource } : {}),
    ...(placeWin.placeId ? {} : base.kept || inc.kept ? { kept: true } : {}),
    ...(base.noLocation && inc.noLocation ? { noLocation: true } : {}),
    ...((inc.loc ?? base.loc) ? { loc: inc.loc ?? base.loc } : {}),
  };
  if (!rec.photo) rec.elsewhere = true;
  const pick = (k: BundleKey, win: VisitRec): Bundle => win.b?.[k] ?? { h: "", at: 0 };
  rec.b = { rating: pick("rating", ratingWin), lines: pick("lines", linesWin), place: pick("place", placeWin), when: pick("when", whenWin) };
  // 합친 결과의 지문은 다시 맞춘다 (값이 바뀐 묶음은 고친 때를 이어 가고 지문만 새로)
  const h = bundleHashes(rec);
  for (const k of KEYS) rec.b[k] = { h: h[k], at: rec.b[k]!.at };
  return { rec, notes: { menu, rating: ratingBoth } };
}

export type MergeResult = { records: VisitRec[]; added: number; merged: number; notes: MergeNotes; /** 이번에 새로 들어왔거나 바뀐 기록 id (서버에 올릴 것) */ touchedIds: string[] };

/** 들어오는 기록들을 계정 기록에 합친다 — 같은 id 는 같은 기록(둘이 되지 않는다), 같은 방문(같은 식당 · 같은 날 · 2시간 안)은 하나로 */
export function mergeInto(account: VisitRec[], incoming: VisitRec[]): MergeResult {
  const out = account.map((r) => ({ ...r }));
  let added = 0;
  let merged = 0;
  const notes: MergeNotes = { menu: false, rating: false };
  const touchedIds: string[] = [];
  for (const inc of incoming) {
    const sameId = out.findIndex((r) => r.id === inc.id);
    if (sameId >= 0) {
      out[sameId] = mergeRecords(out[sameId], inc).rec;
      touchedIds.push(out[sameId].id);
      continue;
    }
    const i = out.findIndex((r) => sameVisit(r, inc));
    if (i >= 0) {
      const m = mergeRecords(out[i], inc);
      out[i] = m.rec;
      touchedIds.push(m.rec.id);
      merged += 1;
      notes.menu ||= m.notes.menu;
      notes.rating ||= m.notes.rating;
    } else {
      out.push({ ...inc });
      touchedIds.push(inc.id);
      added += 1;
    }
  }
  return { records: out, added, merged, notes, touchedIds };
}

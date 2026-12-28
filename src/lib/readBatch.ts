// 방금 고른 식당 사진 한 묶음의 사정 — 읽지 못한 것 · 거른 겹친 사진 · 위치를 읽지 않은 사정 (flows F27 · F28).
// 메모리에만 둔다: 파일 객체는 화면이 들고 있는 동안만 다시 읽을 수 있고, 새로고침 · 앱 재시작 뒤에는 없다. 저장 형식은 바꾸지 않는다.
import { useSyncExternalStore } from "react";
import { pickPlacePhotos } from "./photoGate.ts";
import type { BeforeSheet, LocationOff } from "./photoGate.ts";
import type { PhotoLocationState } from "./photo-pick.ts";
import { navigate } from "./router.tsx";
import { pickedKey, readPicked, setPending } from "./upload.ts";
import type { FailedRead, Picked } from "./upload.ts";

export type Batch = {
  /** 처음 고른 장수 — 회복 뒤 도착 화면이 이 값을 따른다 */
  total: number;
  failed: FailedRead[];
  /** 마지막으로 실패한 시도 — reread 「다시 읽기」가 실패 · repick 다시 고른 사진을 못 읽음. 두 안내는 함께 서지 않는다 (pc-279) */
  note: "reread" | "repick" | null;
  /** 방금 결과 화면에서 다시 골라 거른 겹친 사진 수 */
  duplicates: number;
  /** 이번 정리에서 이미 저장한 사진의 열쇠 */
  saved: string[];
  locationOff: LocationOff | null;
  /** 결과 화면에서 허용을 마친 뒤의 모양 */
  allow: "allowed" | "limited" | null;
};

let batch: Batch | null = null;
const listeners = new Set<() => void>();
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
export const getBatch = () => batch;
export const useBatch = () => useSyncExternalStore(subscribe, getBatch);
export function patchBatch(p: Partial<Batch>) {
  if (!batch) return;
  batch = { ...batch, ...p };
  listeners.forEach((l) => l());
}
function setBatch(b: Batch | null) {
  batch = b;
  listeners.forEach((l) => l());
}

const keysOf = (items: Picked[]) => items.flatMap((i) => pickedKey(i) ?? []);

let seq = 0;
/** 읽은 사진을 넘겨 다음 화면으로 — 모두 못 읽었거나 처음 한 장이면 등록 확인, 두 장 이상이면 사진첩 정리 (F28) */
function go(items: Picked[], total: number, replace: boolean) {
  setPending(items);
  const to = items.length === 0 || total === 1 ? "/register-confirm" : "/scan";
  // 같은 화면으로 다시 가면 이력 한 칸을 바꿔 연다 — 주소를 달리해 화면을 새로 그린다(새 사진 · 새 후보 · 이탈 막기)
  if (window.location.pathname === to) void navigate(`${to}?pick=${(seq += 1)}`, { replace: true });
  else void navigate(to, { replace });
}

/**
 * 기록하려고 사진 고르기 (F2-c · F27 · F28) — 한 장이면 등록 확인, 두 장 이상이면 사진첩 정리. 창 · 시트를 닫으면 그대로.
 * before = 화면을 옮기기 직전(나가기 막기 해제 등) · keepOnFail = 모두 못 읽으면 화면과 먼저 사진을 그대로 둔다(등록 확인의 다시 고르기 · pc-275)
 * again = 읽기 실패 화면의 다시 고르기 — 또 모두 못 읽으면 그 사실을 알린다 (pc-279)
 * beforeSheet = 시트 안에서 고를 때 위치 안내 시트가 서기 직전 앞 시트를 내린다 (6-5)
 */
export async function pickForRecord({ explicit = false, replace = false, before, keepOnFail = false, again = false, beforeSheet }: { explicit?: boolean; replace?: boolean; before?: () => void; keepOnFail?: boolean; again?: boolean; beforeSheet?: BeforeSheet } = {}): Promise<boolean> {
  const pick = await pickPlacePhotos({ explicit, beforeSheet });
  if (!pick) return false;
  const read = await readPicked(pick.files.map((file, i) => ({ file, order: i + 1 })));
  const total = pick.files.length;
  const none = read.items.length === 0;
  if (keepOnFail && none) {
    patchBatch({ note: "repick" });
    return false;
  }
  setBatch({ total, failed: read.failed, note: again && none ? "repick" : null, duplicates: 0, saved: keysOf(read.items), locationOff: pick.locationOff, allow: null });
  before?.();
  go(read.items, total, replace);
  return true;
}

/** 앱으로 돌아와 다시 읽은 권한을 묶음에 옮긴다 (F27 「허용을 다시 읽기」). 앱 안 창에서 답한 결과(제한된 접근 등)는 덮지 않는다 */
export function applyResumedState(state: PhotoLocationState) {
  if (!batch) return;
  if (state === "granted") {
    if (batch.allow === null) patchBatch({ allow: "allowed" });
  } else if (state === "askable" || state === "blocked") patchBatch({ locationOff: state, allow: batch.allow === "allowed" ? null : batch.allow });
}

/** 이미 결과 화면(또는 scan 의 첫 화면)에서 고른 사진 — 화면을 옮기지 않고 읽은 것만 돌려준다 */
export async function pickForScan(): Promise<Picked[] | "failed" | null> {
  const pick = await pickPlacePhotos();
  if (!pick) return null;
  const read = await readPicked(pick.files.map((file, i) => ({ file, order: i + 1 })));
  setBatch({ total: pick.files.length, failed: read.failed, note: null, duplicates: 0, saved: keysOf(read.items), locationOff: pick.locationOff, allow: null });
  if (read.items.length === 0) {
    go([], pick.files.length, false);
    return "failed";
  }
  return read.items;
}

/** 다시 읽기 — 들고 있는 같은 파일을 다시 읽는다. 읽힌 것을 돌려주고 남은 것은 묶음에 둔다 */
export async function rereadFailed(): Promise<Picked[]> {
  const cur = batch;
  if (!cur) return [];
  const read = await readPicked(cur.failed.flatMap((f) => (f.file ? [{ file: f.file, order: f.order }] : [])));
  const left = cur.failed.filter((f) => !f.file || read.failed.some((r) => r.order === f.order));
  patchBatch({ failed: left, note: left.length > 0 ? "reread" : null, saved: [...cur.saved, ...keysOf(read.items)] });
  return read.items;
}

/** 등록 확인(모두 못 읽음)의 다시 읽기 — 읽히면 평소 길로 */
export async function rereadAndGo(): Promise<void> {
  const total = batch?.total ?? 1;
  const items = await rereadFailed();
  if (items.length) go(items, total, true);
}

/**
 * 「같은 사진 짝」 (flows F28) — 이름 짝을 먼저 모두 맺고, 남은 것만 파일 크기로 맺는다. 크기 짝은 크기가 0 보다 크고,
 * 이름으로 짝지어지지 않은 빠진 사진 중 그 크기가 하나뿐이며, 이번에 고른 사진(겹쳐서 거른 것 포함) 중에도 하나뿐일 때만.
 * 거른 겹친 사진(pick 이 없음)은 짝을 맺지 않는다. 돌려주는 값은 고른 사진 → 빠진 사진
 */
function matchFailed(failed: FailedRead[], picks: { file: File; failed: boolean }[], chosen: File[]): Map<File, FailedRead> {
  const out = new Map<File, FailedRead>();
  const taken = new Set<FailedRead>();
  const read = new Set<FailedRead>();
  for (const p of picks) {
    const { name } = p.file;
    if (name === "") continue;
    // 읽힌 사진은 빠진 항목을 하나씩 가져간다(picks 는 읽힌 것이 앞). 또 못 읽은 같은 이름은 읽힌 것이 가져가지 않은 항목이면 같은 것을 가리켜도 된다
    const hit = failed.find((f) => f.name === name && !read.has(f));
    if (hit) {
      out.set(p.file, hit);
      taken.add(hit);
      if (!p.failed) read.add(hit);
    }
  }
  const rest = failed.filter((f) => !taken.has(f));
  for (const p of picks) {
    const { size } = p.file;
    if (out.has(p.file) || !(size > 0)) continue;
    const same = rest.filter((f) => f.file?.size === size);
    if (same.length === 1 && chosen.filter((c) => c.size === size).length === 1) out.set(p.file, same[0]);
  }
  return out;
}

/**
 * 결과 화면의 「빠진 사진 다시 고르기」 — 겹친 사진(파일 이름 · 크기 · 찍은 시각이 모두 같음)은 거르고,
 * 빠진 사진은 짝이 지어진 것이 읽혔을 때만 뺀다. 이번에 못 읽은 것도 버리지 않는다(F28) — 짝이 있으면 그 항목의 이름 · 순서를 두고
 * 파일만 새것으로, 짝 없는 새 이름이면 목록 · 장수에 더하고, 이름을 모르면 한 줄 알림만 둔다(pc-276). 새로 저장할 사진을 돌려준다 (고르기를 그만두면 null)
 */
export async function repickFailed(): Promise<Picked[] | null> {
  const pick = await pickPlacePhotos();
  if (!pick || !batch) return null;
  const read = await readPicked(pick.files.map((file, i) => ({ file, order: i + 1 })));
  const cur = batch;
  const fresh: Picked[] = [];
  const freshFiles: File[] = [];
  let duplicates = 0;
  read.items.forEach((item, i) => {
    const key = pickedKey(item);
    if (key && cur.saved.includes(key)) duplicates += 1;
    else {
      fresh.push(item);
      freshFiles.push(read.files[i]);
    }
  });
  const again = read.failed.flatMap((f) => (f.file ? [f.file] : []));
  const pairs = matchFailed(cur.failed, [...freshFiles.map((file) => ({ file, failed: false })), ...again.map((file) => ({ file, failed: true }))], pick.files);
  const done = new Set(freshFiles.flatMap((f) => pairs.get(f) ?? []));
  const retry = new Map(again.flatMap((f) => (pairs.has(f) ? [[pairs.get(f)!, f] as const] : [])));
  const left = cur.failed.filter((f) => !done.has(f)).map((f) => (retry.has(f) ? { ...f, file: retry.get(f) } : f));
  let last = Math.max(cur.total, ...left.map((f) => f.order));
  for (const f of read.failed) {
    if (f.name === "" || (f.file && pairs.has(f.file))) continue;
    const at = left.findIndex((l) => l.name === f.name);
    if (at >= 0) left[at] = { ...left[at], file: f.file };
    else left.push({ ...f, order: (last += 1), nameOnly: true });
  }
  const note = read.failed.length > 0 ? "repick" : cur.note === "reread" ? "reread" : null;
  patchBatch({ failed: left, note, duplicates: cur.duplicates + duplicates, saved: [...cur.saved, ...keysOf(fresh)] });
  return fresh;
}

// 묶음 핀 계산 (design-rules 19-1 · 19-4) — 화면 격자 + 재합침. 카카오 SDK 의 MarkerClusterer 는 마커 전용이고 격자 · 재합침 · 풀리지 않는 묶음 규칙을 못 맞춰 직접 계산한다.
import { MAX_ZOOM_LEVEL, meters } from "./kakaoMap.ts";
import type { LatLng } from "./kakaoMap.ts";

export type MapPin = { id: string; name: string; lat: number; lng: number; visits: number };
export type Pt = { x: number; y: number };
export type Group = { key: string; members: MapPin[]; lat: number; lng: number; x: number; y: number };

const mean = (xs: number[]) => xs.reduce((a, b) => a + b, 0) / xs.length;
const keyOf = (members: MapPin[]) => (members.length === 1 ? `p:${members[0].id}` : `c:${members.map((m) => m.id).sort().join("|")}`);

function make(members: MapPin[], pts: Pt[]): Group {
  return { key: keyOf(members), members, lat: mean(members.map((m) => m.lat)), lng: mean(members.map((m) => m.lng)), x: mean(pts.map((p) => p.x)), y: mean(pts.map((p) => p.y)) };
}

/**
 * 같은 격자 칸(화면 한 변 `grid`) 안의 핀은 한 묶음 → 묶음 중심끼리(낱개 포함) `mergeDist` 보다 가까우면 한 번 더 합친다(최대 2회).
 * 격자가 가장 큰 묶음 지름보다 크고 재합침이 인접 칸 겹침을 없애므로 핀끼리 · 묶음끼리 눌림 영역이 겹치지 않는다.
 */
export function clusterPins(pins: MapPin[], toPx: (p: LatLng) => Pt, grid: number, mergeDist: number): Group[] {
  const cells = new Map<string, { members: MapPin[]; pts: Pt[] }>();
  for (const pin of pins) {
    const pt = toPx(pin);
    const key = `${Math.floor(pt.x / grid)}:${Math.floor(pt.y / grid)}`;
    const cell = cells.get(key) ?? { members: [], pts: [] };
    cell.members.push(pin);
    cell.pts.push(pt);
    cells.set(key, cell);
  }
  let groups = [...cells.values()].map((c) => ({ g: make(c.members, c.pts), pts: c.pts }));
  for (let pass = 0; pass < 2; pass++) {
    const parent = groups.map((_, i) => i);
    const find = (i: number): number => (parent[i] === i ? i : (parent[i] = find(parent[i])));
    let joined = false;
    for (let i = 0; i < groups.length; i++)
      for (let j = i + 1; j < groups.length; j++) {
        if (Math.hypot(groups[i].g.x - groups[j].g.x, groups[i].g.y - groups[j].g.y) < mergeDist && find(i) !== find(j)) {
          parent[find(j)] = find(i);
          joined = true;
        }
      }
    if (!joined) break;
    const byRoot = new Map<number, { members: MapPin[]; pts: Pt[] }>();
    groups.forEach((it, i) => {
      const r = find(i);
      const acc = byRoot.get(r) ?? { members: [], pts: [] };
      acc.members.push(...it.g.members);
      acc.pts.push(...it.pts);
      byRoot.set(r, acc);
    });
    groups = [...byRoot.values()].map((c) => ({ g: make(c.members, c.pts), pts: c.pts }));
  }
  return groups.map((it) => it.g);
}

/** 묶음 안 모든 쌍 사이 가장 먼 직선 거리(m) */
export function maxPairMeters(members: MapPin[]): number {
  let max = 0;
  for (let i = 0; i < members.length; i++) for (let j = i + 1; j < members.length; j++) max = Math.max(max, meters(members[i], members[j]));
  return max;
}

/** 확대로 풀리지 않는 묶음인가 — 이미 최대 확대이거나, 모든 쌍이 수준 1 의 재합침 거리(x14)보다 가깝다 (19-1 · `sameSpotM` = sameSpotMeters(수준 1 의 m/px)) */
export const isSameSpot = (members: MapPin[], level: number, sameSpotM: number) => members.length > 1 && (level <= MAX_ZOOM_LEVEL || maxPairMeters(members) < sameSpotM);

/** 지도 가운데를 `center` 로 두고 1px 이 `mpp` m 인 화면을 흉내 내는 좌표 변환 — 다른 수준에서 묶임이 어떻게 될지 미리 본다 */
export function equirect(center: LatLng, mpp: number, w: number, h: number) {
  const cos = Math.cos((center.lat * Math.PI) / 180);
  return (p: LatLng): Pt => ({ x: w / 2 + ((p.lng - center.lng) * 111320 * cos) / mpp, y: h / 2 - ((p.lat - center.lat) * 110574) / mpp });
}

/** `members` 가 모두 낱개로 갈라지는 가장 낮은 확대(= 가장 큰 숫자) 수준 — from 보다 한 단계 확대된 수준부터 본다. 끝까지 안 갈라지면 최대 확대 */
export function separationLevel(members: MapPin[], from: number, mppAt: (level: number) => number, grid: number, merge: number, size: { w: number; h: number }): number {
  const center = { lat: mean(members.map((m) => m.lat)), lng: mean(members.map((m) => m.lng)) };
  for (let level = Math.max(MAX_ZOOM_LEVEL, from - 1); level >= MAX_ZOOM_LEVEL; level--) {
    const groups = clusterPins(members, equirect(center, mppAt(level), size.w, size.h), grid, merge);
    if (groups.every((g) => g.members.length === 1)) return level;
  }
  return MAX_ZOOM_LEVEL;
}

/** 그 식당이 낱개로 보이는 가장 낮은 확대 수준 — start 수준부터 최대 확대까지 본다. 끝까지 묶여 있으면 최대 확대 */
export function singleLevel(pin: MapPin, all: MapPin[], start: number, mppAt: (level: number) => number, grid: number, merge: number, size: { w: number; h: number }): number {
  for (let level = start; level >= MAX_ZOOM_LEVEL; level--) {
    const groups = clusterPins(all, equirect(pin, mppAt(level), size.w, size.h), grid, merge);
    const mine = groups.find((g) => g.members.some((m) => m.id === pin.id));
    if (mine && mine.members.length === 1) return level;
  }
  return MAX_ZOOM_LEVEL;
}

import { HttpResponse, delay, http } from "msw";
import type { RequestHandler } from "msw";
import { cleanReasons } from "../lib/reasons.ts";
import { isNative, readFacts, summaryOf } from "../lib/notify.ts";
import type { MenuLine, Rating, ReasonId, TimeSource } from "../lib/types.ts";
import { peekPending, takePending } from "../lib/upload.ts";
import { photoUrl, putPhoto } from "../lib/photoStore.ts";
import { AUTO_ASSIGN_GAP_M, AUTO_ASSIGN_MAX_M, AUTO_ASSIGN_SEARCH_M, kakaoPlaceId, searchNearby, useRealPlaces } from "../lib/places.ts";
import type { Coords, KakaoPlace } from "../lib/places.ts";
import { dropCandidate } from "../lib/receiptCandidate.ts";
import type { KakaoRef } from "../lib/types.ts";
import { NOTIFICATION, UPLOAD, db, endDemo, extraUnmatched, findPlace, knownPlaces, markPhotoNoteSeen, newVisitId, photoNoteSeen, placeRecs, placeView, realRecordCount, saveKakaoPlace, saveState, setSource, sortedViews, sourceOf, toDetail, toView, touch, visitRecs } from "./data/db.ts";
import { meters as geoMeters } from "../lib/kakaoMap.ts";
import type { VisitView } from "../lib/types.ts";
import { realCandidates, realPlaces } from "./realPlaces.ts";
import { acc, deleteAllRecords, holdPhotoSync, noteNewPreRecord, releasePhotoHold } from "./data/vault.ts";
import { AuthError } from "../lib/auth/index.ts";
import { readResult } from "../lib/scanResult.ts";
import { accountHandlers, exportFile, failSwitch } from "./accountHandlers.ts";
import type { ScanItem, VisitRec } from "./data/db.ts";

// ── 응답 만드는 함수 (시나리오도 같이 쓴다) ─────────────────────────
// 예시 데이터(캡처 · 검수 모드)에서 방문의 식당을 바꾸면 사진 · 메뉴도 새 식당의 예시로 맞춘다 — 국수집으로 바꿨는데 평양냉면 사진 · 메뉴가 남지 않게 (rv-r2-40).
// 실제 기록 · 예시 체험(demo)에서는 하지 않는다(사진 · 메뉴는 방문의 것). 원래 식당으로 되돌리면 처음 사진 · 메뉴로 돌아온다
const sampleStash = new Map<string, { placeId: string | null; photo?: string; lines: MenuLine[]; total: number | null }>();
function matchSample(rec: VisitRec, to: string | null) {
  if (db.mode !== "fixture" || !to || to === rec.placeId) return;
  const kept = sampleStash.get(rec.id);
  if (kept && kept.placeId === to) {
    rec.photo = kept.photo;
    rec.lines = kept.lines;
    rec.total = kept.total;
    sampleStash.delete(rec.id);
    return;
  }
  const own = visitRecs.filter((v) => v.placeId === to && v.id !== rec.id);
  const src = own.find((v) => v.photo && v.lines.length) ?? own.find((v) => v.photo) ?? own.find((v) => v.lines.length);
  if (!src) return;
  if (!kept) sampleStash.set(rec.id, { placeId: rec.placeId, photo: rec.photo, lines: rec.lines, total: rec.total });
  rec.photo = src.photo ?? own.find((v) => v.photo)?.photo;
  rec.lines = src.lines.map((l) => ({ ...l }));
  rec.total = src.total;
}

export const visitsBody = (all: VisitRec[] = db.visits, view?: string | null) => {
  const views = sortedViews(all);
  const needs = views.filter((v) => !v.placeId && !v.kept);
  return {
    visits: view === "needs-check" ? needs : views,
    total: views.length,
    needsCheck: needs.length,
    hasPlaces: views.some((v) => v.placeId),
  };
};

/** 사진 파일 · 표시 · 이전 사진 칸 — 바꾸기 · 빼기 · 되살리기의 되돌리기가 이 네 값을 함께 돌린다(F23-e) */
type PhotoSnap = Pick<VisitRec, "photo" | "hasPhoto" | "photoRemoved" | "photoPrev">;
const photoSnap = (r: PhotoSnap): PhotoSnap => ({ photo: r.photo, hasPhoto: r.hasPhoto, photoRemoved: r.photoRemoved, photoPrev: r.photoPrev });
const photoRestore = (r: VisitRec, s: PhotoSnap) => {
  for (const key of ["photo", "hasPhoto", "photoRemoved", "photoPrev"] as const) {
    if (s[key] === undefined) delete r[key];
    else (r as Record<string, unknown>)[key] = s[key];
  }
};

export const visitBody = (rec: VisitRec | undefined, all: VisitRec[] = db.visits) => {
  if (!rec) return new HttpResponse(null, { status: 404 });
  const detail = toDetail(rec, all);
  const history = sortedViews(all).filter((v) => v.placeId && v.placeId === rec.placeId && v.id !== rec.id);
  // signedIn: 로그인 중에만 방문 지우기 창에 「다른 기기에서도 사라져요」 한 줄이 선다
  return HttpResponse.json({ visit: detail, history, signedIn: db.slot !== "pre" });
};

/** 방금 고른 사진 (캡처용 ?state= 주소는 고른 적이 없으니 고정 예시 사진) */
const uploaded = () => {
  const p = peekPending()[0];
  return p ? { photo: p.photo, takenAt: p.takenAt, gps: p.gps, takenAtKnown: p.takenAtKnown } : { photo: UPLOAD.photo as string | undefined, takenAt: UPLOAD.takenAt, gps: undefined, takenAtKnown: undefined };
};

/** 실제 기록 모드에서는 사진 그림을 기기 보관소(photoStore)에 두고 기록에는 참조만 적는다. 예시 · 캡처 모드는 그대로.
 * 보관소가 막혀 있으면(full 이 아닌 이유) 예전 방식(기록 안 그림)으로 두고, 공간이 없으면 full 을 알린다 */
const keepPhotoFile = async (photo: string | undefined): Promise<{ photo: string | undefined } | { full: true }> => {
  if (!photo || db.mode !== "real" || !photo.startsWith("data:")) return { photo };
  const r = await putPhoto(photo);
  if (r.ok) return { photo: r.ref };
  return r.reason === "full" ? { full: true } : { photo };
};

/** 카카오 장소를 골랐으면 식당 기록으로 담는다(같은 장소 번호는 같은 id 라 하나로 묶인다) */
const keepKakao = (placeId: string | null | undefined, k: (KakaoRef & { name: string; category: string }) | undefined) => {
  if (!placeId || !k) return;
  saveKakaoPlace({ id: placeId, name: k.name, category: k.category, externalId: k.externalId, ...(k.address ? { address: k.address } : {}), lat: k.lat, lng: k.lng });
};

// ── 방문마다 찍힌 곳 (목업) — 지도 칸(390×900) % 좌표로 두고, 후보 · 식당 찾기 거리는 그 방문의 위치 기준으로 계산한다 (rv-q09)
type Pt = { x: number; y: number };
const AREAS: { name: string; x: number; y: number }[] = [
  { name: "서울 종로구 삼청동 근처", x: 62, y: 14 },
  { name: "서울 종로구 북촌 근처", x: 84, y: 22 },
  { name: "서울 종로구 광화문 근처", x: 24, y: 14 },
  { name: "서울 중구 을지로 근처", x: 72, y: 48 },
  { name: "서울 중구 명동 근처", x: 42, y: 62 },
];
const UPLOAD_PT: Pt = { x: 58, y: 17 };
/** 근처 후보가 0곳인 사진 위치 — 어떤 식당과도 50m 이상 떨어진 지도 모서리 밖 점 */
const FAR_PT: Pt = { x: -20, y: 105 };
/** 지도 칸 % 좌표 사이 거리(m) — 가로 1% ≈ 16m · 세로 1% ≈ 36m */
const meters = (a: Pt, b: Pt) => Math.round(Math.hypot((a.x - b.x) * 16, (a.y - b.y) * 36));
// 근처 목록의 거리 = 기준점(삼청동 안 내 위치 목업)에서 핀 좌표까지 — 지도 핀 좌표 표와 같은 좌표에서 계산한다 (rv-q74)
for (const p of placeRecs) p.distance = meters(UPLOAD_PT, p);
const ptOf = (rec: VisitRec): Pt | null => {
  if (rec.noLocation) return null;
  const p = findPlace(rec.placeId);
  return rec.loc ?? (p ? { x: p.x + 1.5, y: p.y + 1 } : UPLOAD_PT);
};
const areaOf = (pt: Pt) => AREAS.map((a) => ({ a, d: meters(pt, a) })).sort((m, n) => m.d - n.d)[0].a.name;

/** 실제 위경도가 있는 식당인가 — 없으면 지도에 핀이 없다 */
export const hasCoords = (p: { lat?: number; lng?: number }) => typeof p.lat === "number" && typeof p.lng === "number";

/** 등록 확인에 보일 사진 · 일시 · 위치 · 후보. visitId 가 있으면 그 방문의 값(위치 포함)으로 채운다 (Q-001) — 없으면 방금 고른 사진 */
export const candidatesBody = (empty: boolean | "no-candidates" = false, visitId?: string | null, scope?: string | null) => {
  const rec = visitId ? db.visits.find((v) => v.id === visitId) : undefined;
  if (rec) {
    const pt = empty === true ? null : ptOf(rec);
    // 지도 시트에서 연 식당 단위 길(scope=place)은 좌표 없는 식당을 후보로 내지 않는다 — 골라도 지도에 핀이 생기지 않으므로 (pc-116)
    const near = pt ? placeRecs.filter((p) => p.id !== rec.placeId && (scope !== "place" || hasCoords(p))).map((p) => ({ p, d: meters(pt, p) })).sort((a, b) => a.d - b.d).slice(0, 3) : [];
    return {
      photo: photoUrl(rec.photo),
      takenAt: rec.at,
      ...(sourceOf(rec) === "unknown" ? { timeUncertain: true } : {}),
      timeSource: sourceOf(rec),
      location: pt ? areaOf(pt) : null,
      candidates: near.map(({ p, d }) => ({ ...placeView(p, db.visits, true), distance: d })),
      // 이미 식당이 있는 방문이면 지금 식당 (식당 바꾸기 길의 「지금 식당」 줄)
      currentPlace: rec.placeId ? { id: rec.placeId, name: findPlace(rec.placeId)?.name ?? "" } : null,
    };
  }
  const cand = ["p-sujebi", "p-cafe", "p-bukchon"].map((id) => placeView(findPlace(id)!, db.visits, true));
  const up = uploaded();
  const noLoc = empty === true;
  return {
    photo: up.photo,
    takenAt: up.takenAt,
    // 근처 후보 0곳 사진은 삼청동 가게들과 실제로 멀리 떨어진 동네에서 찍은 것으로 둔다 — 3km 거리와 「삼청동 근처」가 어긋나지 않게 (rv-r2-50)
    location: noLoc ? null : empty === "no-candidates" ? "서울 마포구 연남동 근처" : UPLOAD.location,
    candidates: noLoc || empty === "no-candidates" ? [] : cand,
  };
};

/** 식당 찾기 목록 — 위치를 아는 방문(또는 새 사진)이면 그 위치에서 가까운 순 · 거리 포함, 모르면 방문 수 많은 순(거리 없음) */
export const placesBody = (q: string, visitId?: string | null, far = false, scope?: string | null) => {
  const key = q.trim();
  const rec = visitId ? db.visits.find((v) => v.id === visitId) : undefined;
  // 지도 시트에서 연 식당 단위 길(scope=place)은 좌표 없는 식당을 고르기 줄로 내지 않는다 — 입력 전 목록 · 검색 결과 모두 (pc-116)
  const matched = placeRecs.filter((p) => (key ? p.name.includes(key) || p.category.includes(key) : true) && (scope !== "place" || hasCoords(p)));
  if (rec) {
    const pt = ptOf(rec);
    if (!pt) return { places: matched.map((p) => placeView(p, db.visits)).sort((a, b) => b.visits - a.visits || a.name.localeCompare(b.name, "ko")) };
    return { places: matched.map((p) => ({ ...placeView(p, db.visits, true), distance: meters(pt, p) })).sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0)) };
  }
  // far: 사진 위치 주변 50m 안에 후보가 없던 경우 — 어느 식당도 반경 안이 아니도록 지도 모서리 밖 기준점에서 잰다 (rv-r2-33)
  if (far) return { places: matched.map((p) => ({ ...placeView(p, db.visits, true), distance: meters(FAR_PT, p) })).sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0)) };
  const list = matched.sort((a, b) => a.distance - b.distance).map((p) => placeView(p, db.visits, true));
  return { places: list };
};

export const placeBody = (id: string) => {
  const rec = findPlace(id);
  if (!rec) return new HttpResponse(null, { status: 404 });
  const visits = sortedViews().filter((v) => v.placeId === id);
  if (!visits.length) return new HttpResponse(null, { status: 404 });
  const counts = new Map<string, number>();
  for (const v of visits) for (const m of v.menus) counts.set(m, (counts.get(m) ?? 0) + 1);
  const menus = [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => b.count - a.count);
  return HttpResponse.json({ place: placeView(rec), visits, menus });
};

/** 방문이 있는 식당마다 — 실제 좌표가 있으면 핀, 없으면 「지도에 없는 식당」 줄 (가짜 위치에 핀을 꽂지 않는다 · 19-6) */
export const pinsBody = () => {
  const byPlace = new Map<string, VisitView[]>();
  for (const v of sortedViews()) if (v.placeId) byPlace.set(v.placeId, [...(byPlace.get(v.placeId) ?? []), v]);
  const pins: { id: string; name: string; lat: number; lng: number; visits: number; last: VisitView }[] = [];
  const unplaced: { id: string; name: string; visits: number }[] = [];
  for (const [id, vs] of byPlace) {
    const rec = findPlace(id);
    if (!rec) continue;
    if (typeof rec.lat === "number" && typeof rec.lng === "number") pins.push({ id, name: rec.name, lat: rec.lat, lng: rec.lng, visits: vs.length, last: vs[0] });
    else unplaced.push({ id, name: rec.name, visits: vs.length });
  }
  const order = (a: { visits: number; name: string }, b: { visits: number; name: string }) => b.visits - a.visits || a.name.localeCompare(b.name, "ko");
  return { pins: pins.sort(order), unplaced: unplaced.sort(order) };
};

/** 지도 「식당 바꾸기」 길 — 그 식당의 방문 중 사진 위치가 있는 가장 최근 방문이 후보의 기준이다. 없으면 가장 최근 방문(위치가 없으므로 식당 찾기가 바로 열린다) (F7-f) */
export const movePlanBody = (placeId: string) => {
  const mine = sortedViews().filter((v) => v.placeId === placeId);
  if (mine.length === 0) return new HttpResponse(null, { status: 404 });
  const withPhotoPlace = mine.find((v) => !db.visits.find((r) => r.id === v.id)?.noLocation);
  return HttpResponse.json({ visitId: (withPhotoPlace ?? mine[0]).id, count: mine.length });
};

/** 1km 밖 방문 식당 중 가장 가까운 곳 (1km 안 식당이 없다는 말과 어긋나지 않게) */
const farthestNearest = <T extends { distance?: number }>(visited: T[]): T | undefined =>
  [...visited].filter((p) => (p.distance ?? 0) > 1000).sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0))[0];

/** 근처 목록의 기준 위치 — 화면이 기기에서 받은 위치(?lat · lng). 없으면 삼청동 예시 위치 */
export const DEFAULT_HERE = { lat: 37.5855, lng: 126.9816 };

/**
 * 근처에서 가본 곳 — 실제 현재 위치에서 식당 위도 · 경도까지 직선 거리(m)로 가까운 순 (19-10). 이 계산은 기기 안에서만 한다(카카오를 부르지 않는다).
 * 좌표 없는 식당은 거리순에서 빼고 개수만 알린다(unplacedCount). 가본 식당이 모두 좌표가 없으면 noCoords — 자주 간 곳 순(거리 없음).
 * stripCoords: 시나리오(nearby.no-coords)가 식당 좌표를 모두 없는 것으로 보고 응답을 만든다
 */
export const nearbyBody = (mode: "located" | "no-location" | "empty" | "no-places", here: { lat: number; lng: number } = DEFAULT_HERE, stripCoords = false) => {
  // 갈래는 꼬리표 「식당 미정」 수(기록함 묶음 숫자와 같은 세는 법) — 식당 없이 둔 방문은 세지 않는다 (23-7 · pc-162)
  const needsCheck = sortedViews().filter((v) => !v.placeId && !v.kept).length;
  const visited = knownPlaces()
    .map((p) => ({ p: stripCoords ? { ...p, lat: undefined, lng: undefined } : p, v: placeView(p, db.visits) }))
    .filter((x) => x.v.visits > 0);
  const placed = visited.filter((x) => hasCoords(x.p)).map((x) => ({ ...x.v, distance: Math.round(geoMeters(here, x.p as { lat: number; lng: number })) }));
  const unplacedCount = visited.length - placed.length;
  if (mode === "no-places") return { located: true, places: [], nearest: null, needsCheck, unplacedCount: 0 };
  if (mode === "no-location") return { located: false, places: visited.map((x) => x.v).sort((a, b) => b.visits - a.visits), nearest: null, needsCheck, unplacedCount: 0 };
  // 가본 식당은 있는데 모두 좌표가 없다 — 거리순을 만들 수 없다
  if (visited.length > 0 && placed.length === 0) return { located: true, noCoords: true, places: visited.map((x) => x.v).sort((a, b) => b.visits - a.visits), nearest: null, needsCheck, unplacedCount };
  const within = placed.filter((p) => (p.distance ?? 0) <= 1000).sort((a, b) => (a.distance ?? 0) - (b.distance ?? 0));
  if (mode === "empty" || within.length === 0) return { located: true, places: [], nearest: farthestNearest(placed) ?? null, needsCheck, unplacedCount };
  return { located: true, places: within, nearest: null, needsCheck, unplacedCount };
};

/** 브라우저 위치 허용 상태 — 허용됨 · 아직 정하지 않음(ask) · 막힘(blocked) · 알 수 없음(unknown: 조회 못 함 · 지원 안 하는 브라우저 · 23-11).
 *  개발 캡처 주소는 고정 「쓸 때 물어요」이고 주소의 fx(location-granted · -prompt · -blocked · -unknown)가 네 모양을 세운다 */
export type LocationState = "allowed" | "ask" | "blocked" | "unknown";
const LOCATION_FX: Record<string, LocationState> = { "location-granted": "allowed", "location-prompt": "ask", "location-blocked": "blocked", "location-unknown": "unknown" };
export async function browserLocation(): Promise<LocationState> {
  if (db.mode === "fixture") return LOCATION_FX[new URLSearchParams(window.location.search).get("fx") ?? ""] ?? (db.locationAllowed ? "allowed" : "ask");
  try {
    if (!navigator.permissions?.query) return "unknown";
    const r = await navigator.permissions.query({ name: "geolocation" });
    return r.state === "granted" ? "allowed" : r.state === "denied" ? "blocked" : "ask";
  } catch {
    return "unknown";
  }
}

export const settingsBody = async () => ({
  locationState: await browserLocation(),
  visits: db.visits.length,
  photos: db.visits.filter((v) => v.photo).length,
  // 알림 줄 — 앱(안드로이드)에서만 알림 설정으로 가는 보통 이동 줄 + 요약 값. 웹은 값 없음 = 「준비중」 줄 그대로
  ...(isNative() ? { notify: { app: true, summary: summaryOf(await readFacts()) } } : {}),
});

/** 위치 사용 허용 — 브라우저 위치 물음을 띄운다 (캡처 주소는 묻지 않고 허용으로 본다) */
async function askLocation(): Promise<boolean> {
  if (db.mode === "fixture" || !("geolocation" in navigator)) return true;
  return new Promise((resolve) => {
    navigator.geolocation.getCurrentPosition(
      () => resolve(true),
      () => resolve(false),
      { timeout: 10000, maximumAge: 600000 },
    );
  });
}

/**
 * 실제 기록 모드의 식당 배정(F1-f) — 사진 위치에서 가장 가까운 실제 식당이 확실할 때만 돌려준다.
 * 확실함 = 가장 가까운 곳이 AUTO_ASSIGN_MAX_M 안 · 다음 후보와의 거리 차가 AUTO_ASSIGN_GAP_M 이상(후보가 하나뿐이면 거리만 본다).
 * 위치 없음 · 조회 실패 · 불확실이면 null → 식당 미정 방문
 */
async function surePlace(at: Coords | undefined): Promise<KakaoPlace | null> {
  if (!at || !useRealPlaces()) return null;
  try {
    const { places } = await searchNearby(at, { limit: 5, radius: AUTO_ASSIGN_SEARCH_M });
    const ranked = places
      .map((p) => ({ p, d: p.distance ?? geoMeters(at, p) }))
      .sort((a, b) => a.d - b.d);
    const [first, second] = ranked;
    if (!first || first.d > AUTO_ASSIGN_MAX_M) return null;
    if (second && second.d - first.d < AUTO_ASSIGN_GAP_M) return null;
    return first.p;
  } catch {
    return null;
  }
}

// 저장한 뒤에 도는 식당 조회 (방문 id → 끝나면 풀리는 약속) — 다시 읽기 · 다시 고르기는 조회를 기다리지 않고 답한다 (30-11)
const lookups = new Map<string, Promise<void>>();
/** 뒤에 바뀐 기록(채운 식당 · 나간 뒤 끝난 저장)을 화면에 알리는 자리 — browser.ts 가 refreshScreen 을 건다 */
export const scanHooks: { onFilled?: () => void } = {};
function findPlaceLater(id: string, gps: Coords) {
  const job = surePlace(gps)
    .then((sure) => {
      // 기다리는 사이 사용자가 정했거나 지운 방문은 건드리지 않는다 — 맞추기(reconcile)가 기록 객체를 바꿀 수 있어 id 로 다시 찾는다
      const v = db.visits.find((x) => x.id === id);
      if (!sure || !v || v.placeId || v.kept) return;
      v.placeId = kakaoPlaceId(sure.externalId);
      saveKakaoPlace({ id: v.placeId, name: sure.name, category: sure.category, externalId: sure.externalId, ...(sure.address ? { address: sure.address } : {}), lat: sure.lat, lng: sure.lng });
      touch();
      if (db.scan.started) countScan();
      scanHooks.onFilled?.();
    })
    .catch(() => undefined)
    .finally(() => lookups.delete(id));
  lookups.set(id, job);
  return job;
}
/** 저장이 끝나기 전에 정리 화면을 떠났으면 지금 보는 화면이 다시 읽게 알린다 — 머문 사람은 진행 · 완료 응답으로 받는다 */
const tellIfLeft = () => {
  if (window.location.pathname !== "/scan") scanHooks.onFilled?.();
};
/** 정리를 시작할 때 만든 방문의 식당을 한 곳씩 차례로 찾는다 (장소 검색을 한꺼번에 부르지 않는다) */
async function findPlacesInOrder(list: { id: string; gps: Coords }[]) {
  if (!useRealPlaces()) return;
  for (const { id, gps } of list) await findPlaceLater(id, gps);
}
/** 이번 정리의 식당 수 · 미정 수를 지금 기록에서 다시 센다 */
function countScan() {
  const now = db.visits.filter((v) => db.scan.ids.includes(v.id));
  db.scan.places = new Set(now.flatMap((v) => v.placeId ?? [])).size;
  db.scan.needsCheck = now.filter((v) => !v.placeId && !v.kept).length;
}

/** 사진첩 정리 결과를 기록으로 만든다 — 찍은 때가 3시간 안이면 한 방문으로 묶는다.
 * 실제 기록 모드는 식당 미정으로 저장하고 조회할 것을 later 에 담는다(저장 뒤에 채운다) · 그 밖은 식당을 자동으로 정한다 (목업 인식) */
async function createFromScan(items: ScanItem[], later: { id: string; gps: Coords }[]) {
  const sorted = [...items].sort((a, b) => (a.takenAt < b.takenAt ? -1 : 1));
  const groups: ScanItem[][] = [];
  for (const it of sorted) {
    const last = groups[groups.length - 1];
    const prev = last?.[last.length - 1];
    if (last && prev && new Date(it.takenAt).getTime() - new Date(prev.takenAt).getTime() < 3 * 3600 * 1000) last.push(it);
    else groups.push([it]);
  }
  const pool = placeRecs.filter((p) => p.id !== "p-cafe");
  // 첫 기록 안내는 로그인 전 첫 기록에만 (flows 세는 규칙 예외 ③)
  const wasEmpty = db.mode === "real" && db.slot === "pre" && db.visits.length === 0;
  const used = new Set<string>();
  const ids: string[] = [];
  const real = db.mode === "real";
  let unmatched = 0;
  for (const [i, g] of groups.entries()) {
    const gps = g.find((x) => x.gps)?.gps;
    // 일시는 촬영 시각을 아는 사진 가운데 가장 이른 것 — 하나도 없으면 파일 날짜를 두고 「시각 모름」(날짜만 · 19-11)
    const timed = g.find((x) => x.takenAtKnown !== false);
    const at = (timed ?? g[0]).takenAt;
    let placeId: string | null;
    if (real) {
      // 실제 기록 모드 — 데모 식당을 붙이지 않는다. 확실한 실제 식당은 저장한 뒤에 찾고, 그전까지는 식당 미정 방문
      placeId = null;
      unmatched += 1;
    } else {
      const seed = Number(g[0].takenAt.replace(/\D/g, "").slice(-6)) + i;
      const place = pool[seed % pool.length];
      used.add(place.id);
      placeId = place.id;
    }
    const id = newVisitId();
    ids.push(id);
    if (real && gps) later.push({ id, gps });
    const kept = await keepPhotoFile(g.find((x) => x.photo)?.photo);
    db.visits.unshift({ id, placeId, at, photo: "photo" in kept ? kept.photo : undefined, ...(g.some((x) => x.photo) ? { hasPhoto: true } : { hasPhoto: false }), lines: [], total: null, auto: true, ...(timed ? { timeSource: "photo" as const } : { timeSource: "unknown" as const, timeUncertain: true }), ...(real ? (gps ? { gps } : { noLocation: true }) : {}) });
    // 하나 만들 때마다 저장한다 — 도중에 앱이 꺼져도 만든 방문까지는 남는다
    touch();
  }
  // 이번 정리로 만든 방문 id 와 그 가운데 식당 빈 방문 수 — 결과 화면의 썸네일 띠 · 확인 필요 줄이 이것으로 그려진다 (rv-q03)
  return { photos: items.length, visits: groups.length, places: used.size, firstSaved: wasEmpty, ids: ids.reverse(), needsCheck: unmatched };
}

/** 읽은 영수증의 날짜 (고정 예시 — 실제 흐름은 고른 파일의 수정 시각을 넘겨 받는다) */
export const RECEIPT_AT = "2026-08-19T12:50";

/** 읽기 응답 한 줄 — 서버 함수 receipt-ocr 의 모양과 같다 (unitPrice = 한 개 값 · price = 줄 값 · low = 흐린 줄) */
export type ReadRow = { name: string; qty: number; unitPrice: number; price: number; low?: boolean };
export const readRow = (name: string, qty: number, unitPrice: number, low?: boolean, price = qty * unitPrice): ReadRow => ({ name, qty, unitPrice, price, ...(low ? { low: true } : {}) });

/** 읽은 영수증 속 식당(고정 예시) — 가짜 카카오 검색이 같은 이름 · 주소의 식당을 한 곳 준다 (F-8). 실제 CLOVA · 카카오는 부르지 않는다 */
export const RECEIPT_STORE = { name: "해뜨는식당 삼청점", address: "서울 종로구 삼청로 123" };

export const receiptBody = (at: string = RECEIPT_AT, rows: ReadRow[] = [readRow("물냉면", 1, 13000), readRow("편육", 1, 24000, true), readRow("만두", 1, 9000)], total: number | null = 46000, store: { name: string; address: string } | null = RECEIPT_STORE) => ({
  // 서버 함수 receipt-ocr 의 모양과 같다 — date 는 읽은 영수증 날짜 · at 은 날짜 + 결제 시각을 모두 읽었을 때만 (규칙 20-14)
  date: at.slice(0, 10),
  at,
  rows,
  total,
  store,
});

/** 가짜 카카오 이름 검색 — 영수증 속 식당 후보 시험용. 같은 이름의 다른 지점을 섞어 두어 주소 판정이 가려내게 한다 (실제 카카오 없음) */
export const FAKE_KAKAO: KakaoPlace[] = [
  { externalId: "91001", name: "해뜨는식당 삼청점", category: "한식 · 국수", address: "서울 종로구 삼청로 123", lat: 37.5858, lng: 126.9821 },
  { externalId: "91002", name: "해뜨는식당 북촌점", category: "한식 · 국수", address: "서울 종로구 북촌로 45", lat: 37.5822, lng: 126.9836 },
  { externalId: "91003", name: "해뜨는식당 강남점", category: "한식 · 국수", address: "서울 강남구 테헤란로 152", lat: 37.5005, lng: 127.0366 },
  { externalId: "91011", name: "달리는카페", category: "카페", address: "서울 중구 을지로 30", lat: 37.5663, lng: 126.9812 },
  { externalId: "91012", name: "달리는카페", category: "카페", address: "서울 중구 을지로 130", lat: 37.5661, lng: 126.9915 },
];
/** 이름에 질문 글자가 든 곳(공백 무시) — 가짜 검색 */
export const fakeKakaoSearch = (q: string, table: KakaoPlace[] = FAKE_KAKAO) => {
  const key = q.replace(/\s+/g, "");
  return table.filter((p) => key !== "" && (p.name.replace(/\s+/g, "").includes(key) || key.includes(p.name.replace(/\s+/g, ""))));
};

/**
 * 알림이 떠올리는 지난 방문 = 그 식당의 가장 최근 방문 (SCR-12 근처 목록이 보여 주는 지난 메뉴와 같은 방문 · pc-146).
 * 평가가 있으면 평가 · 첫째 이유(근처 목록과 같은 정해진 목록 순서 · pc-145)를 함께 준다. 더 옛 방문의 평가를 대신 주지 않는다
 */
export const notificationBody = (rated = false) => {
  const place = placeView(findPlace(NOTIFICATION.placeId)!);
  const last = db.visits.filter((v) => v.placeId === NOTIFICATION.placeId).sort((a, b) => (a.at < b.at ? 1 : -1))[0];
  const rating: Rating | null = db.notifiedRating ?? last?.rating ?? (rated ? "good" : null);
  return {
    place,
    nth: NOTIFICATION.nth,
    // 그 식당의 지난 방문 사진(이 기기에 넣은 사진 포함) — 방문이 없으면(실제 기록 모드의 예시 알림) 고정 예시 사진
    photo: last ? photoUrl(last.photo) : NOTIFICATION.photo,
    lockAt: NOTIFICATION.lockAt,
    visitId: last?.id ?? "v6",
    visitAt: last?.at ?? NOTIFICATION.lockAt,
    menu: last?.lines[0]?.name ?? null,
    rated: rated || Boolean(db.notifiedRating),
    rating,
    reason: cleanReasons(rating, last?.ratingReasons)[0] ?? null,
  };
};

// ── 기본 핸들러 (실제 흐름 · 상태는 db 에 쌓인다) ───────────────────
// 스캔 기억(db.scan)마다 — saved = 방문 · 사진 저장까지 · filled = 뒤에 도는 식당 조회까지
const scanJobs = new WeakMap<object, { saved: Promise<void>; filled: Promise<void> }>();

export const handlers: RequestHandler[] = [
  ...accountHandlers,
  http.get("/api/ui/:screen", async ({ params }) => {
    // 소개 장 번호는 상태 주소(?state=)일 때만 응답이 정한다 — 그 밖에는 화면이 주소의 ?page= 로 연다(F1-c)
    if (params.screen === "onboarding") return HttpResponse.json({});
    if (params.screen === "nearby") return HttpResponse.json({ mode: db.locationAllowed || (await browserLocation()) === "allowed" ? "located" : "ask" });
    // 저장소를 못 쓰면 「새로고침하면 사라져요」 안내를 보인다 (EX-13)
    if (params.screen === "home") return HttpResponse.json(db.blocked ? { blocked: true } : {});
    // 방문 상세 — 저장소 막힘 안내 + 「이 기기에만 저장돼요」 안내를 본 적이 있는가(F23 · 「사진 고르기」를 눌렀을 때만 본 것)
    if (params.screen === "visit-detail") return HttpResponse.json({ ...(db.blocked ? { blocked: true } : {}), ...(photoNoteSeen() ? { photoNoteSeen: true } : {}) });
    return HttpResponse.json({});
  }),

  // 지도 현재 위치 조회 (개발 ?state= 주소에서만 호출 — 상태가 조건을 고정한다. 정해 주지 않으면 실제 브라우저 위치)
  http.get("/api/location/probe", () => HttpResponse.json({ result: "real" })),

  // 예시 모드 — 띠를 세울지, 만든·고친 것이 있는지
  http.get("/api/demo/status", () => HttpResponse.json({ demo: db.mode === "demo", edited: db.demoEdited })),
  // 예시 끝내기: 예시 기록을 지우고 실제 기록으로 돌아가 첫 방문 규칙(기록이 있으면 기록함, 없으면 소개)을 따른다
  http.post("/api/demo/exit", () => {
    endDemo();
    return HttpResponse.json({ next: realRecordCount() > 0 ? "/home" : "/onboarding" });
  }),

  http.get("/api/visits", ({ request }) => HttpResponse.json(visitsBody(db.visits, new URL(request.url).searchParams.get("view")))),
  http.post("/api/visits/restore", async ({ request }) => {
    // 지운 방문 되돌리기 (flows 결과 토스트)
    const body = (await request.json()) as { rec: VisitRec };
    if (!db.visits.some((v) => v.id === body.rec.id)) db.visits.push(body.rec);
    // 지운 표시를 걷는다 (서버에 올리기 전이면 지웠던 일이 없던 것이 된다)
    db.tombs = db.tombs.filter((t) => t.id !== body.rec.id);
    touch();
    return HttpResponse.json({ ok: true });
  }),
  http.post("/api/visits", async ({ request }) => {
    const body = (await request.json()) as { placeId: string | null; kakao?: KakaoRef & { name: string; category: string }; at?: string };
    const id = newVisitId();
    // at 가 있으면 사진 없이 그 시각으로 만든 방문(영수증 「메뉴 직접 적기」의 새 방문 — 일시는 지금 시각 · pc-124)
    const up = body.at ? { photo: undefined as string | undefined, takenAt: body.at, gps: undefined, takenAtKnown: true as boolean | undefined } : uploaded();
    if (!body.at) takePending();
    keepKakao(body.placeId, body.kakao);
    // 이 브라우저의 첫 기록이면 방문 상세가 저장 위치 안내를 한 번 보인다 — 로그인 전 첫 기록에만 (예시 모드 · 캡처 주소 · 로그인 중은 제외)
    const firstSave = db.mode === "real" && db.slot === "pre" && db.visits.length === 0;
    // 실제 기록 모드: 사진 속 위치가 있으면 기기 안에만 담고(식당 바꾸기 후보에 쓴다), 없으면 위치 없는 방문으로 둔다
    const where = db.mode === "real" ? (up.gps ? { gps: up.gps } : { noLocation: true }) : {};
    // 찍은 시각을 읽지 못한 사진(파일 날짜)은 방문에 「시각 모름」을 남긴다 — 일시는 날짜만 보인다 (pl-06)
    // 시각 출처(F-8): at 를 받은 새 방문(지금 시각으로 사용자가 보고 저장하는 길 · pc-124)은 manual · 사진은 시각을 읽었으면 photo, 못 읽었으면 unknown
    const kept = await keepPhotoFile(up.photo);
    const rec: VisitRec = { id, placeId: body.placeId, at: up.takenAt, photo: "photo" in kept ? kept.photo : undefined, hasPhoto: Boolean(up.photo), lines: [], total: null, ...where };
    setSource(rec, body.at ? "manual" : up.takenAtKnown === false ? "unknown" : "photo");
    db.visits.unshift(rec);
    if (db.slot === "pre") noteNewPreRecord();
    touch();
    return HttpResponse.json({ id, firstSave });
  }),
  http.get("/api/visits/:id", ({ params }) => {
    const id = params.id === "default" ? "v1" : String(params.id);
    const rec = db.visits.find((v) => v.id === id);
    // 이 기기에 사진 파일이 있으면 표시가 거짓 · 값 없음이어도 큰 사진이고, 표시를 참으로 고쳐 올린다(F23 · pc-149 ⓐ) — 실제 기록만(예시 · 캡처는 건드리지 않는다)
    if (rec?.photo && rec.hasPhoto !== true && db.mode === "real") {
      rec.hasPhoto = true;
      touch();
    }
    return visitBody(rec);
  }),
  // 사진 넣기(F23) — 파일은 이 기기 저장소에만 두고 표시(hasPhoto)는 저장이 된 뒤에만 바꾼다. 저장이 안 되면 이유를 상태로 돌려주고 아무것도 바꾸지 않는다
  http.post("/api/visits/:id/photo", async ({ params, request }) => {
    const rec = db.visits.find((v) => v.id === (params.id === "default" ? "v1" : params.id));
    if (!rec) return new HttpResponse(null, { status: 404 });
    const { photo, replace } = (await request.json()) as { photo: string; replace?: boolean };
    const before = { ...photoSnap(rec), blocked: db.blocked };
    // 바꾸기(F23-e)는 지금 사진을 이전 칸으로 옮기고 새 사진을 넣는다 · 넣기는 이전 칸을 건드리지 않는다. 어느 쪽이든 「이 기기에서 뺌」 표시는 지운다
    // 실제 기록: 그림은 기기 보관소에 두고 기록에는 참조만 — 공간이 없으면 아무것도 바꾸지 않고 full(507)
    const kept = await keepPhotoFile(photo);
    if ("full" in kept) return new HttpResponse(JSON.stringify({ reason: "full" }), { status: 507 });
    if (replace && rec.photo) rec.photoPrev = rec.photo;
    rec.photo = kept.photo;
    rec.hasPhoto = true;
    delete rec.photoRemoved;
    // 되돌리기 토스트가 서 있는 동안은 표시를 계정에 올리지 않는다(올라간 참은 합칠 때 이겨 되돌릴 수 없다)
    if (db.mode === "real") holdPhotoSync(rec.id, 6500);
    touch();
    if (saveState.failure) {
      const reason = saveState.failure;
      photoRestore(rec, before);
      db.blocked = before.blocked;
      releasePhotoHold(rec.id);
      return new HttpResponse(JSON.stringify({ reason }), { status: reason === "full" ? 507 : 403 });
    }
    return HttpResponse.json({ ok: true, ...(replace ? { before: photoSnap(before) } : {}) });
  }),
  // 사진 빼기(F23-e) — 지금 사진을 이전 칸으로 옮기고 「이 기기에서 뺌」 표시를 세운다. 서버 · hasPhoto 는 그대로
  http.post("/api/visits/:id/photo/remove", async ({ params }) => {
    const rec = db.visits.find((v) => v.id === (params.id === "default" ? "v1" : params.id));
    if (!rec) return new HttpResponse(null, { status: 404 });
    if (!rec.photo) return new HttpResponse(null, { status: 409 });
    const before = photoSnap(rec);
    rec.photoPrev = rec.photo;
    rec.photo = undefined;
    rec.photoRemoved = true;
    touch();
    if (saveState.failure) {
      photoRestore(rec, before);
      return new HttpResponse(null, { status: 500 });
    }
    return HttpResponse.json({ ok: true, before });
  }),
  // 이전 사진 되살리기(F23-e) — 큰 사진이 있으면 이전 ↔ 지금 맞바꿈 · 없으면(뺌 표시로 접힌 방문) 이전 사진을 다시 넣고 표시를 지운다
  http.post("/api/visits/:id/photo/restore", async ({ params }) => {
    const rec = db.visits.find((v) => v.id === (params.id === "default" ? "v1" : params.id));
    if (!rec) return new HttpResponse(null, { status: 404 });
    if (!rec.photoPrev) return new HttpResponse(null, { status: 409 });
    const before = photoSnap(rec);
    const back = rec.photoPrev;
    rec.photoPrev = rec.photo;
    if (!rec.photo) delete rec.photoPrev;
    rec.photo = back;
    rec.hasPhoto = true;
    delete rec.photoRemoved;
    touch();
    if (saveState.failure) {
      photoRestore(rec, before);
      return new HttpResponse(null, { status: 500 });
    }
    return HttpResponse.json({ ok: true, photo: photoUrl(back), wasEmpty: !before.photo, before });
  }),
  // 토스트 되돌리기(F23-e) — 파일 · 표시 · 이전 사진 칸을 동작 전 모습으로 함께 돌린다
  http.put("/api/visits/:id/photo/state", async ({ params, request }) => {
    const rec = db.visits.find((v) => v.id === (params.id === "default" ? "v1" : params.id));
    if (!rec) return new HttpResponse(null, { status: 404 });
    const { snap } = (await request.json()) as { snap: PhotoSnap };
    photoRestore(rec, snap);
    releasePhotoHold(rec.id);
    touch();
    return HttpResponse.json({ ok: true });
  }),
  // 되돌리기 — 파일을 이 기기에서 지운다. 표시는 값이 아니라 넣기 직전에 보이던 갈래로: 직전이 ① no-photo 면 거짓(값이 없었어도) · ② unavailable 이면 참 그대로
  http.delete("/api/visits/:id/photo", async ({ params, request }) => {
    const rec = db.visits.find((v) => v.id === (params.id === "default" ? "v1" : params.id));
    if (!rec) return new HttpResponse(null, { status: 404 });
    const { before } = (await request.json().catch(() => ({ before: "none" }))) as { before?: "none" | "unavailable" | "removed" };
    rec.photo = undefined;
    // 직전이 뺌 표시로 접힌 모양이었으면 표시를 다시 세우고 hasPhoto 는 그대로 둔다(F23-d · 연쇄)
    if (before === "removed") rec.photoRemoved = true;
    else rec.hasPhoto = before === "unavailable";
    releasePhotoHold(rec.id);
    touch();
    return HttpResponse.json({ ok: true });
  }),
  http.post("/api/visits/photo-note-seen", () => {
    markPhotoNoteSeen();
    return HttpResponse.json({ ok: true });
  }),
  http.patch("/api/visits/:id", async ({ params, request }) => {
    const rec = db.visits.find((v) => v.id === params.id);
    if (!rec) return new HttpResponse(null, { status: 404 });
    const body = (await request.json()) as Partial<{ kakao: KakaoRef & { name: string; category: string }; rating: Rating | null; rating_reasons: ReasonId[]; placeId: string | null; confirmAuto: boolean; auto: boolean; kept: boolean; at: string; total: number | null; lines: MenuLine[]; timeUncertain: boolean; timeSource: TimeSource }>;
    // 평가 · 이유는 한 번에 저장한다 — 저장값은 항상 지금 켜진 평가의 이유만이고, 평가가 없으면 빈 배열이다 (quality-r3 · design-rules 16-5)
    if ("rating" in body || "rating_reasons" in body) {
      const prev = rec.rating;
      if ("rating" in body) rec.rating = body.rating ?? undefined;
      const given = "rating_reasons" in body ? body.rating_reasons : prev === rec.rating ? rec.ratingReasons : [];
      rec.ratingReasons = cleanReasons(rec.rating, given);
    }
    if ("placeId" in body) {
      keepKakao(body.placeId, body.kakao);
      matchSample(rec, body.placeId ?? null);
      rec.placeId = body.placeId ?? null;
      rec.auto = body.auto ?? false;
      if (body.placeId) rec.kept = false;
    }
    if (body.confirmAuto) rec.auto = false;
    if ("kept" in body) rec.kept = body.kept ? true : undefined;
    if (body.at) rec.at = body.at;
    if ("timeUncertain" in body) rec.timeUncertain = body.timeUncertain ? true : undefined;
    if (body.timeSource) setSource(rec, body.timeSource);
    if (body.lines) rec.lines = body.lines;
    if ("total" in body) rec.total = body.total ?? null;
    touch();
    return HttpResponse.json({ ok: true });
  }),
  http.delete("/api/visits/:id", ({ params }) => {
    const rec = db.visits.find((v) => v.id === params.id);
    db.visits = db.visits.filter((v) => v.id !== params.id);
    // 방문이 지워지면 그 방문의 영수증 후보도 버린다 (F-8 · pc-133)
    dropCandidate(String(params.id));
    // 로그인 중에는 지운 표시를 남겨 다른 기기에 따라가게 한다 (결정 11)
    if (rec && db.slot !== "pre") db.tombs.push({ id: rec.id, deletedAt: new Date().toISOString() });
    touch();
    return HttpResponse.json({ ok: true, rec });
  }),

  http.get("/api/candidates", async ({ request }) => {
    const q = new URL(request.url).searchParams;
    // 실제 기록 모드만 진짜 장소 검색 — 캡처 · 데모 · 픽스처는 가짜 그대로 (지금 위치로 찾기도 가짜 후보)
    if (useRealPlaces()) return HttpResponse.json(await realCandidates(q));
    if (q.get("src") === "current") {
      await delay(600);
      return HttpResponse.json({ ...candidatesBody(false), location: null, basis: "current" });
    }
    return HttpResponse.json(candidatesBody(false, q.get("visitId"), q.get("scope")));
  }),
  http.get("/api/places", async ({ request }) => {
    const q = new URL(request.url).searchParams;
    if (useRealPlaces()) return HttpResponse.json(await realPlaces(q));
    return HttpResponse.json(placesBody(q.get("q") ?? "", q.get("visitId"), q.get("far") === "1", q.get("scope")));
  }),
  http.get("/api/places/:id", ({ params }) => placeBody(params.id === "default" ? "p-eulji" : String(params.id))),
  http.get("/api/search", async ({ request }) => {
    const q = (new URL(request.url).searchParams.get("q") ?? "").trim();
    // 빈 검색어(처음 열기 — 최근 검색어 · 최근 기록)는 기다리지 않는다: 최근 검색어는 이 브라우저의 값이라 즉시 그려야 한다 (rv-r2-21). 글자를 넣은 검색은 응답이 걸리는 모양을 유지한다
    if (q !== "") await delay(120);
    const views = sortedViews();
    const visits = views.filter((v) => (v.placeName ?? "").includes(q) || v.menus.some((m) => m.includes(q)));
    const placeIds = [...new Set(visits.map((v) => v.placeId).filter((x): x is string => Boolean(x)))];
    const places = placeIds.map((id) => placeView(findPlace(id)!));
    // 자주 간 식당(U-07) — 방문이 2번 이상인 식당 중 방문 많은 순 상위 3 (같으면 최근 방문이 가까운 쪽). 지금 보이는 묶음의 기록만
    const frequentPlaces = [...new Set(views.map((x) => x.placeId).filter((x): x is string => Boolean(x)))]
      .map((id) => placeView(findPlace(id)!))
      .filter((p) => p.visits >= 2)
      .sort((a, b) => b.visits - a.visits || (a.lastAt! < b.lastAt! ? 1 : -1))
      .slice(0, 3)
      .map((p) => ({ id: p.id, name: p.name, category: p.category, visits: p.visits, photo: p.photo }));
    // 실제 기록 모드에서는 처음 최근 검색어가 비어 있다 (이 브라우저에서 찾은 말만 쌓인다)
    return HttpResponse.json({ visits, places, recent: views.slice(0, 3), frequentPlaces, recentWords: db.mode === "real" ? [] : ["냉면", "막국수", "수제비"], persist: db.mode === "real" });
  }),

  http.get("/api/scan/status", async () => {
    if (!db.scan.started) {
      // 새로고침으로 이 탭의 서버 기억이 비었어도 이번 정리의 결과는 탭 세션 저장소에서 이어 연다 (flows pc-200)
      const kept = readResult();
      if (kept && kept.key.endsWith("|")) return HttpResponse.json({ phase: "done", photos: kept.photos, visits: 0, places: 0, ids: kept.key.slice(0, -1).split(",").filter(Boolean), needsCheck: 0, ...(kept.firstSaved ? { firstSaved: true } : {}) });
      return HttpResponse.json({ phase: "idle" });
    }
    // 진행 화면은 방문이 저장된 뒤에만 선다 — 그 화면에서 나가거나 닫아도 남는다
    await scanJobs.get(db.scan)?.saved;
    db.scan.percent = Math.min(100, db.scan.percent + 26);
    if (db.scan.percent >= 100) {
      // 방문은 시작할 때 만들었다 — 결과는 식당 조회까지 기다려 알린다. 고른 사진이 없는 길만 여기서 지금 기록으로 채운다
      if (!db.scan.created) {
        db.scan.created = true;
        const all = sortedViews();
        Object.assign(db.scan, { photos: 42, visits: all.length, places: new Set(all.map((v) => v.placeId).filter(Boolean)).size, ids: all.map((v) => v.id), needsCheck: all.filter((v) => !v.placeId && !v.kept).length });
      }
      await scanJobs.get(db.scan)?.filled;
      const { photos, visits, places, firstSaved, ids, needsCheck } = db.scan;
      return HttpResponse.json({ phase: "done", photos, visits, places, ids, needsCheck, ...(firstSaved ? { firstSaved: true } : {}) });
    }
    const total = Math.max(1, db.scan.items.length || 42);
    return HttpResponse.json({ phase: "running", percent: db.scan.percent, found: Math.round((db.scan.percent / 100) * Math.max(1, db.scan.items.length || 11)), done: Math.round((db.scan.percent / 100) * total), total });
  }),
  http.post("/api/scan/start", async ({ request }) => {
    const body = (await request.json().catch(() => ({}))) as { items?: ScanItem[] };
    const scan = (db.scan = { started: true, percent: 0, items: body.items ?? [], created: Boolean(body.items?.length), photos: 0, visits: 0, places: 0, firstSaved: false, ids: [], needsCheck: 0 });
    if (scan.items.length) {
      // 방문 · 사진을 바로 만들어 저장한다(같은 정리는 여기 한 번만). 식당 조회는 기다리지 않는다 — 늦거나 실패해도 방문은 남는다
      const later: { id: string; gps: Coords }[] = [];
      const saved = createFromScan(scan.items, later).then((made) => void Object.assign(scan, made));
      scanJobs.set(scan, { saved, filled: saved.then(() => findPlacesInOrder(later)) });
      await saved;
      tellIfLeft();
    }
    return HttpResponse.json({ ok: true });
  }),

  // 다시 읽기 · 다시 고른 사진을 방금 정리에 잇는다 (flows F28) — 찍은 때가 가까운 방문이 있으면 그 방문에 합치고(사진이 없으면 채운다) 새 방문을 만들지 않는다
  // 위치를 읽고 다시 고른 사진이 위치 없는 식당 미정 방문에 합쳐지면 위치를 채우고, 식당은 처음 정리와 같은 기준으로만 정한다
  http.post("/api/scan/append", async ({ request }) => {
    const body = (await request.json()) as { ids: string[]; items: ScanItem[] };
    const near = (a: string, b: string) => Math.abs(new Date(a).getTime() - new Date(b).getTime()) < 3 * 3600 * 1000;
    // 앞서 이어 넣은 것이 아직 화면에 닿기 전에 또 와도 같은 방문에 합친다
    const known = [...new Set([...body.ids, ...(db.scan.started ? db.scan.ids : [])])];
    const mine = db.visits.filter((v) => known.includes(v.id));
    const rest: ScanItem[] = [];
    // 위치를 채울 방문 → 그 위치. 찍은 때가 이른 사진부터 보아 가장 이른 것이 남는다. 「식당 없이 두기」 · 정한 식당 · 있는 위치는 그대로
    const located = new Map<(typeof mine)[number], NonNullable<ScanItem["gps"]>>();
    for (const item of [...body.items].sort((a, b) => (a.takenAt < b.takenAt ? -1 : 1))) {
      const v = mine.find((x) => near(x.at, item.takenAt));
      if (!v) {
        rest.push(item);
        continue;
      }
      if (!v.photo && item.photo) {
        const kept = await keepPhotoFile(item.photo);
        if ("photo" in kept) v.photo = kept.photo;
        v.hasPhoto = true;
      }
      if (item.gps && v.noLocation && !v.gps && !v.placeId && !v.kept && !located.has(v)) located.set(v, item.gps);
    }
    for (const [v, gps] of located) {
      v.gps = gps;
      delete v.noLocation;
    }
    const later: { id: string; gps: Coords }[] = [];
    const made = rest.length ? await createFromScan(rest, later) : { ids: [] as string[] };
    // 사진 · 위치를 먼저 저장하고 답한다 — 식당 조회가 늦거나 실패해도 잃지 않는다
    touch();
    tellIfLeft();
    const ids = [...known, ...made.ids];
    if (db.scan.started) {
      db.scan.ids = ids;
      db.scan.photos += body.items.length;
      db.scan.visits = ids.length;
      countScan();
    }
    const locating: string[] = [];
    const find = (v: (typeof db.visits)[number] | undefined, gps: Coords) => {
      if (!v || !useRealPlaces()) return;
      locating.push(v.id);
      void findPlaceLater(v.id, gps);
    };
    located.forEach((gps, v) => find(v, gps));
    later.forEach(({ id, gps }) => find(db.visits.find((v) => v.id === id), gps));
    return HttpResponse.json({ ids, locating });
  }),
  // 미룬 식당 조회가 끝날 때까지 기다린다 — 조회 자체는 이 요청이 없어도 끝까지 돈다
  http.post("/api/scan/append/places", async ({ request }) => {
    const body = (await request.json()) as { ids: string[] };
    await Promise.all(body.ids.map((id) => lookups.get(id)));
    return HttpResponse.json({ ok: true });
  }),
  http.get("/api/settings", async () => HttpResponse.json(await settingsBody())),
  // 알림 설정이 읽는 사실 — 앱은 네이티브 권한 · 이 기기의 설정, 웹은 쓸 수 없음. 화면이 이 사실로 상태를 정한다
  http.get("/api/notification-settings", async () => HttpResponse.json(await readFacts())),
  // 내보내기: 기록을 파일로 받는다 (캡처 주소는 파일 없이 알림만)
  // 내보내기는 지금 보이는 묶음 하나만 — scope=deleted 면 지워진 계정의 이 기기 기록만 (flows 세는 규칙)
  http.post("/api/export", async ({ request }) => {
    const body = (await request.json().catch(() => ({}))) as { scope?: "deleted" };
    // 캡처 주소는 날짜를 고정하고 파일 없이 이름만
    const fixture = db.mode === "fixture";
    const file = exportFile(body.scope === "deleted" ? "deleted" : "visible", fixture ? new Date(2026, 11, 30) : new Date());
    return HttpResponse.json({ ok: true, name: file.name, content: fixture ? null : file.content });
  }),
  // 기록 전체 삭제 — 지금 보이는 묶음 하나만. 로그인 중이면 서버 기록도(서버에 닿지 못하면 멈춘다)
  http.delete("/api/records", async () => {
    if (failSwitch("delete-all")) return new HttpResponse(null, { status: 503 });
    if (db.slot !== "pre" && acc.session?.status === "expired") return new HttpResponse(JSON.stringify({ reason: "expired" }), { status: 401 });
    try {
      await deleteAllRecords();
    } catch (e) {
      return new HttpResponse(null, { status: e instanceof AuthError && e.kind === "unauthorized" ? 401 : 503 });
    }
    return HttpResponse.json({ ok: true });
  }),

  http.get("/api/map/pins", () => HttpResponse.json(pinsBody())),
  // 지도 처음 범위의 현재 위치 — 기본은 브라우저가 알려 주는 값을 화면이 직접 읽는다(source=browser). 시나리오가 권한 · 위치를 고정한다 (19-9 all-unplaced)
  http.get("/api/map/here", () => HttpResponse.json({ source: "browser" })),
  http.get("/api/places/:id/move-plan", ({ params }) => movePlanBody(String(params.id))),
  // 식당 단위로 옮기기 — 그 식당의 방문 모두를 한 번에 새 식당으로 (F7-f · pc-109). 되돌리기는 같은 방문들을 원래 식당으로
  http.post("/api/places/:id/move", async ({ params, request }) => {
    const body = (await request.json()) as { to: string; kakao?: KakaoRef & { name: string; category: string } };
    const from = String(params.id);
    keepKakao(body.to, body.kakao);
    const moved = db.visits.filter((v) => v.placeId === from).map((v) => v.id);
    if (body.to !== from)
      for (const v of db.visits) {
        if (v.placeId !== from) continue;
        v.placeId = body.to;
        v.auto = false;
        v.kept = undefined;
      }
    touch();
    return HttpResponse.json({ moved, count: moved.length });
  }),
  http.post("/api/places/move-back", async ({ request }) => {
    const body = (await request.json()) as { ids: string[]; placeId: string };
    for (const v of db.visits) if (body.ids.includes(v.id)) v.placeId = body.placeId;
    touch();
    return HttpResponse.json({ ok: true });
  }),
  http.get("/api/nearby", ({ request }) => {
    const q = new URL(request.url).searchParams;
    const lat = Number(q.get("lat"));
    const lng = Number(q.get("lng"));
    const here = q.has("lat") && q.has("lng") && Number.isFinite(lat) && Number.isFinite(lng) ? { lat, lng } : DEFAULT_HERE;
    return HttpResponse.json(nearbyBody(q.get("located") === "0" ? "no-location" : "located", here));
  }),
  http.post("/api/location/allow", async () => {
    const ok = await askLocation();
    db.locationAllowed = ok;
    return HttpResponse.json({ ok });
  }),

  // 영수증 속 식당 이름 검색(F-8) — 실제 기록 모드는 서버 함수 place-search 를 쓰고 이 가짜는 캡처 · 데모 · 픽스처만 쓴다. 호출 수를 세어 시험이 「검색 없음」을 확인한다
  http.get("/api/receipt/place-search", ({ request }) => {
    const w = window as unknown as { __receiptSearchCalls?: string[] };
    (w.__receiptSearchCalls ??= []).push("search");
    return HttpResponse.json({ places: fakeKakaoSearch(new URL(request.url).searchParams.get("q") ?? "") });
  }),
  http.get("/api/receipt/read", async ({ request }) => {
    await delay(1100);
    return HttpResponse.json(receiptBody(new URL(request.url).searchParams.get("at") ?? RECEIPT_AT));
  }),
  // 영수증 붙이기 (Q-002) — visitId 가 없거나 mode=new 면 새 방문, replace 는 메뉴를 바꾸고, add 는 메뉴를 더한다. 이전 값을 돌려줘 되돌릴 수 있게 한다
  http.post("/api/receipt/attach", async ({ request }) => {
    const body = (await request.json()) as { visitId?: string | null; mode: "replace" | "add" | "new"; rows: MenuLine[]; total: number | null; at?: string; timeSource?: TimeSource };
    const sumOf = (rows: MenuLine[]) => rows.reduce((n, r) => n + r.qty * r.price, 0);
    let rec = body.mode === "new" || !body.visitId ? undefined : db.visits.find((v) => v.id === body.visitId);
    if (!rec) {
      // 붙일 방문을 모르면 영수증으로 새 방문을 만든다 (식당은 나중에 정한다) — 다른 방문을 덮어쓰지 않는다
      // 영수증 사진에는 찍은 곳이 없다 — 식당 정하기가 거리순 후보를 거치지 않고 바로 식당 찾기(영수증 속 식당 후보 칸이 서는 곳)로 열린다 (Q-017 · F3-j)
      rec = { id: newVisitId(), placeId: null, at: body.at ?? UPLOAD.takenAt, hasPhoto: false, lines: body.rows, total: body.total ?? sumOf(body.rows), noLocation: true };
      // 시각 출처(F-8 · pc-130): 영수증 결제 시각 receipt · 날짜만 읽음 unknown(정오는 정렬에만 쓴다) · 못 읽음 = 영수증 사진 파일의 시각 규칙(photo · unknown)
      setSource(rec, body.timeSource ?? "photo");
      db.visits.unshift(rec);
      touch();
      return HttpResponse.json({ visitId: rec.id, created: true, previous: null });
    }
    const previous = { lines: rec.lines, total: rec.total };
    if (body.mode === "add") {
      rec.lines = [...rec.lines, ...body.rows];
      rec.total = sumOf(rec.lines);
    } else {
      // 합계는 화면이 정해 준 값(메뉴 줄 합 · 합계만 읽힌 영수증의 합계 · 원래 합계 유지)을 따른다 (pc-121 · pc-129)
      rec.lines = body.rows;
      rec.total = body.total ?? sumOf(body.rows);
    }
    touch();
    return HttpResponse.json({ visitId: rec.id, created: false, previous });
  }),

  http.get("/api/notification", () => HttpResponse.json(notificationBody())),
  http.post("/api/notification/rate", async ({ request }) => {
    const body = (await request.json()) as { rating: Rating | null };
    db.notifiedRating = body.rating ?? undefined;
    const rec = db.visits.find((v) => v.id === "v6");
    if (rec) {
      // 알림에서 평가가 바뀌면 이유는 비운다 — 이 목업에서는 이유를 고르지 않는다(범위 밖) · 같은 평가면 그대로
      if (rec.rating !== (body.rating ?? undefined)) rec.ratingReasons = [];
      rec.rating = body.rating ?? undefined;
    }
    return HttpResponse.json({ ok: true });
  }),

];

export { extraUnmatched, toView };

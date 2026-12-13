// 실제 기록 모드의 장소 응답 — 카카오 장소 검색(서버 함수)을 불러 가짜 서버와 같은 모양으로 돌려준다.
// 화면은 응답만 본다: 실패는 응답 안의 error(reason · waitSec)로 알리고, 위치가 없으면 location 이 null 이다.
// 캡처 · 데모 · 픽스처는 이 파일을 거치지 않는다(handlers.ts 의 가짜 응답을 그대로 쓴다).
import { AROUND_LIMIT, AROUND_RADIUS_M, NEARBY_LIMIT, NEARBY_RADIUS_M, PlaceSearchError, kakaoPlaceId, searchByName, searchNearby } from "../lib/places.ts";
import type { Coords, KakaoPlace } from "../lib/places.ts";
import type { PlaceView } from "../lib/types.ts";
import { peekPending } from "../lib/upload.ts";
import { photoUrl } from "../lib/photoStore.ts";
import { db, findPlace, placeView, savedKakaoPlaces, sourceOf } from "./data/db.ts";
import type { PlaceRec } from "./data/db.ts";

type Fail = { reason: "offline" | "server" | "rate-limited"; waitSec?: number };
const fail = (e: unknown): Fail => (e instanceof PlaceSearchError ? { reason: e.reason, ...(e.waitSec ? { waitSec: e.waitSec } : {}) } : { reason: "server" });

/** 카카오 한 곳 → 앱의 식당 줄. 이 기기의 기록(방문 수 · 마지막 방문)을 얹는다 */
export function toPlaceView(k: KakaoPlace, withDistance: boolean): PlaceView {
  const rec: PlaceRec = {
    id: kakaoPlaceId(k.externalId),
    name: k.name,
    category: k.category,
    x: 50,
    y: 50,
    distance: k.distance ?? 0,
    externalId: k.externalId,
    ...(k.address ? { address: k.address } : {}),
    lat: k.lat,
    lng: k.lng,
  };
  return { ...placeView(rec, db.visits, withDistance && k.distance !== undefined), kakao: { externalId: k.externalId, ...(k.address ? { address: k.address } : {}), lat: k.lat, lng: k.lng } };
}

const pend = () => peekPending()[0];

/** 이 요청이 쓰는 위치 — 지금 위치(src=current) · 방문의 사진 위치 · 방금 고른 사진의 위치 순 */
function originOf(q: URLSearchParams, visitId: string | null): Coords | null {
  if (q.get("src") === "current") {
    const lat = Number(q.get("lat"));
    const lng = Number(q.get("lng"));
    return Number.isFinite(lat) && Number.isFinite(lng) && q.has("lat") && q.has("lng") ? { lat, lng } : null;
  }
  if (visitId) return db.visits.find((v) => v.id === visitId)?.gps ?? null;
  return pend()?.gps ?? null;
}

export async function realCandidates(q: URLSearchParams) {
  const visitId = q.get("visitId");
  const rec = visitId ? db.visits.find((v) => v.id === visitId) : undefined;
  const up = pend();
  const photo = rec ? photoUrl(rec.photo) : up?.photo;
  const takenAt = rec ? rec.at : (up?.takenAt ?? "");
  const head = {
    photo,
    takenAt,
    ...(rec ? { timeSource: sourceOf(rec), ...(sourceOf(rec) === "unknown" ? { timeUncertain: true } : {}) } : { takenAtKnown: up?.takenAtKnown === true }),
    ...(rec?.placeId ? { currentPlace: { id: rec.placeId, name: findPlace(rec.placeId)?.name ?? "" } } : rec ? { currentPlace: null } : {}),
  };
  const current = q.get("src") === "current";
  const at = originOf(q, visitId);
  if (!at) return { ...head, location: null, candidates: [] as PlaceView[] };
  const coords = `${at.lat.toFixed(4)}, ${at.lng.toFixed(4)}`;
  try {
    // 바꾸기 길은 지금 식당을 뺀 근처를 조금 더 멀리까지 본다(50m 안에 다른 후보가 없는 길이 흔하다)
    const { places, area } = await searchNearby(at, { limit: NEARBY_LIMIT + (rec?.placeId ? 1 : 0), radius: rec ? NEARBY_RADIUS_M * 2 : NEARBY_RADIUS_M });
    const own = rec?.placeId ?? null;
    const candidates = places.filter((p) => kakaoPlaceId(p.externalId) !== own).slice(0, NEARBY_LIMIT).map((p) => toPlaceView(p, true));
    // 사진 위치의 이름 — 동네 이름을 못 구하면(근처 0곳) 좌표를 그대로 보인다(값이지 문구가 아니다)
    const location = current ? null : (area ?? coords);
    return { ...head, location, ...(current ? { basis: "current" as const } : {}), candidates };
  } catch (e) {
    // 조회가 실패했다 — 「근처에 없다」가 아니다. 사진 · 일시는 그대로 두고 이유만 알린다
    return { ...head, location: current ? null : coords, ...(current ? { basis: "current" as const } : {}), candidates: [] as PlaceView[], error: fail(e) };
  }
}

export async function realPlaces(q: URLSearchParams) {
  const visitId = q.get("visitId");
  const key = (q.get("q") ?? "").trim();
  const at = originOf(q, visitId);
  try {
    if (key.length >= 2) {
      const { places } = await searchByName(key, at);
      return { places: places.map((p) => toPlaceView(p, at !== null)) };
    }
    if (at) {
      // 입력 전 목록 — 위치 주변 가까운 순
      const { places } = await searchNearby(at, { limit: AROUND_LIMIT, radius: AROUND_RADIUS_M });
      return { places: places.map((p) => toPlaceView(p, true)) };
    }
    // 위치가 없으면 이 기기에서 자주 간 곳 순
    const mine = savedKakaoPlaces()
      .map((p) => placeView({ ...p, x: 50, y: 50, distance: 0 }, db.visits))
      .filter((p) => p.visits > 0)
      .sort((a, b) => b.visits - a.visits || a.name.localeCompare(b.name, "ko"));
    return { places: mine };
  } catch (e) {
    return { places: [] as PlaceView[], error: fail(e) };
  }
}

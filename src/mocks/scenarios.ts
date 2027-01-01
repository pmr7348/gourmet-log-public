import { HttpResponse, delay, http, passthrough } from "msw";
import type { Facts } from "../lib/notify.ts";
import { trackLookup } from "../lib/placeLookup.ts";
import type { RequestHandler } from "msw";
import { cleanReasons } from "../lib/reasons.ts";
import type { Rating, ReasonId } from "../lib/types.ts";
import { localIso } from "../lib/upload.ts";
import type { PlaceView } from "../lib/types.ts";
import { db, extraUnmatched, keptVisit, visitRecs } from "./data/db.ts";
import { DEFAULT_HERE, RECEIPT_AT, candidatesBody, nearbyBody, notificationBody, pinsBody, placeBody, placesBody, readRow, receiptBody, settingsBody, visitBody, visitsBody } from "./handlers.ts";
import type { ReadRow } from "./handlers.ts";

// screen id → state id → 그 상태를 만드는 msw 핸들러
// 모든 화면×필수 상태는 /{screen-id}?state={state-id} 로 열린다 (check-coverage · capture 가 이 주소로 들어온다)
// 화면은 응답(빈 목록 · 오류 코드 · 지연 · 처음 모습)만 보고 상태를 그린다 — 화면 코드에 상태 이름 분기를 두지 않는다

/** 화면의 처음 모습(몇째 장 · 고치는 중 …)을 응답으로 내려 준다 */
const ui = (screen: string, body: Record<string, unknown>) => http.get(`/api/ui/${screen}`, () => HttpResponse.json(body));
/** 응답이 끝나지 않는 요청 — 로딩 상태 */
const never = (url: string) =>
  http.get(url, async () => {
    await delay("infinite");
    return new HttpResponse(null, { status: 204 });
  });

/** 알림 설정이 읽는 사실 — 상태마다 이 값만 다르다 (화면이 사실로 상태를 정한다 · 앱 권한 · 이 기기의 켠 종류) */
const notifyFacts = (patch: Partial<Omit<Facts, "perm">> & { perm?: Partial<Facts["perm"]> } = {}): RequestHandler => {
  const base: Facts = { supported: true, error: false, revisit: true, nearby: true, consent: true, places: 12, perm: { notification: true, location: "always", precise: true, channelRevisit: true, channelNearby: true } };
  const body: Facts = { ...base, ...patch, perm: { ...base.perm, ...patch.perm } };
  return http.get("/api/notification-settings", () => HttpResponse.json(body));
};

/**
 * 지도 「현재 위치」 버튼의 위치 조건 — 브라우저 위치 조건(거부 · 미지원 · 지도 밖)은 캡처에서 바꿀 수 없어
 * 개발 서버의 ?state= 주소에서는 상태마다 조건을 하나로 고정해 준다 (map.locate-denied · -unsupported · -out-of-range).
 * 운영 빌드와 ?state= 없는 주소는 실제 브라우저 위치를 쓴다.
 */
const locationProbe = (result: "denied" | "unsupported" | "far") => http.get("/api/location/probe", () => HttpResponse.json({ result }));

/** 영수증 시나리오 사진 — 표(물냉면 · 편육 · 만두)와 같은 내용의 영수증 그림 (rv-q69) */
const RECEIPT_PHOTO = "/assets/2d-graphic/illustrations/receipt-sample-photo.svg";

const v = (id: string) => structuredClone(visitRecs.find((x) => x.id === id)!);

/** 이 기기의 「이전 사진」 칸을 그 상태의 처음 모습으로 맞춘다(F23-e) — 있음은 바꾸기 · 빼기 직전 사진 1장 */
const PREV_PHOTO = "/assets/photo/fixture-food-makguksu.webp";
const seedPrevPhoto = (rec: { photoPrev?: string }, has: boolean) => {
  if (has) rec.photoPrev = PREV_PHOTO;
  else delete rec.photoPrev;
};
/** 큰 사진이 있는 방문 v1 을 이전 사진 있음 · 없음으로 한 번만 맞춰 준다 (photo-replace-failed) */
const bigPhotoVisit = (hasPrev: boolean) => {
  let seeded = false;
  return http.get("/api/visits/:id", () => {
    const rec = db.visits.find((x) => x.id === "v1");
    if (rec && !seeded) {
      seeded = true;
      seedPrevPhoto(rec, hasPrev);
    }
    return visitBody(rec);
  });
};

/**
 * 방문 v1 의 평가 · 이유를 그 상태의 처음 모습으로 한 번만 맞춘다 (default 는 평가 없음 · rated 는 좋음 + 이유 0개 · rated-with-reasons 는 좋음 + 이유 2개).
 * 그 뒤 누름 · 저장은 db 로 이어져 다시 받아도 눌러 둔 값이 보인다 — 화면은 상태 이름을 모르고 응답만 본다.
 */
const seedV1 = (rating: Rating | undefined, reasons: ReasonId[]) => {
  let seeded = false;
  return http.get("/api/visits/:id", ({ params }) => {
    const rec = db.visits.find((x) => x.id === (params.id === "default" ? "v1" : String(params.id)));
    if (rec && rec.id === "v1" && !seeded) {
      seeded = true;
      rec.rating = rating;
      rec.ratingReasons = cleanReasons(rating, reasons);
      // fx no-taken-at: 찍은 시각을 믿을 수 없는 사진으로 저장된 방문 — 일시는 날짜만 (pl-06 · 19-11)
      if (new URLSearchParams(window.location.search).get("fx") === "no-taken-at") rec.timeUncertain = true;
      // 이 기기에 「이전 사진」이 1장 있는 방문이 기본 — fx no-previous-photo 는 처음 보는 방문(F23-e)
      seedPrevPhoto(rec, fxName() !== "no-previous-photo");
    }
    return visitBody(rec);
  });
};

/**
 * 방문 사진 표시 갈래(F23 · pc-149)를 그 상태의 처음 모습으로 한 번만 맞춘다 — 기록은 db 에 남아 사진을 넣은 뒤 다시 받아도 큰 사진이 보인다.
 *   none = 영수증으로 만든 방문(hasPhoto 거짓) · absent = 값 없음(옛 기록) · unavailable = 사진을 넣었다고 적혀 있는데 이 기기에 파일 없음(hasPhoto 참)
 * 화면은 응답(photo · hasPhoto)만 보고 큰 사진 · 접힌 자리를 그린다
 */
type PhotoKind = "none" | "absent" | "unavailable" | "removed" | "removed-prev";
const photoVisit = (pick: () => { id: string; kind: PhotoKind }) => {
  let seeded = false;
  return http.get("/api/visits/:id", () => {
    const { id, kind } = pick();
    const rec = db.visits.find((x) => x.id === id);
    if (rec && !seeded) {
      seeded = true;
      rec.photo = undefined;
      if (kind === "absent") delete rec.hasPhoto;
      else rec.hasPhoto = kind === "unavailable" || kind === "removed" || kind === "removed-prev";
      // 이 기기에서 뺌 표시(F23-e ⓑ) · 이전 사진 1장은 removed-with-previous 에만
      if (kind === "removed" || kind === "removed-prev") rec.photoRemoved = true;
      else delete rec.photoRemoved;
      seedPrevPhoto(rec, kind === "removed-prev");
    }
    return visitBody(rec);
  });
};
/** 캡처 전용 사진 고르기 단추가 쓰는 샘플 사진 — 캡처 시나리오 응답에만 있다(실제 서비스에는 없음) */
// 큰 사진(default 의 v1 = 냉면)과 다른 사진이어야 「사진 바꿨어요」 캡처에서 바뀐 것이 보인다
const PHOTO_SAMPLE = "/assets/photo/fixture-food-tteokbokki.webp";
/** 바꾸기 실패 줄의 이유 — fx 이름 → 이유 (없으면 unreadable) */
const REPLACE_FAILED_FX: Record<string, string> = { "storage-full": "full", "storage-blocked": "blocked" };
/** 사진을 넣다 실패한 모양 — 이유는 응답의 처음 모습으로 준다 (화면은 상태 이름을 모른다) */
const FAILED_FX: Record<string, { id: string; kind: PhotoKind; reason: string }> = {
  "": { id: "v7", kind: "none", reason: "unreadable" },
  "storage-full": { id: "v7", kind: "none", reason: "full" },
  "from-unavailable": { id: "v1", kind: "unavailable", reason: "not-image" },
  "from-unavailable-blocked": { id: "v1", kind: "unavailable", reason: "blocked" },
};
const NO_PHOTO_FX: Record<string, PhotoKind> = { "hasphoto-absent": "absent", "removed-on-device": "removed", "removed-with-previous": "removed-prev" };
const failedPick = () => FAILED_FX[fxName()] ?? FAILED_FX[""];

/**
 * 알림이 가리키는 지난 방문(그 식당의 가장 최근 방문 = v6)의 평가 · 이유 · 메뉴를 그 상태의 처음 모습으로 한 번만 맞춘다.
 * 주소의 fx 로 시험 방문을 고른다 — no-reason(이유 없음) · short-menu(짧은 메뉴 · 이유 하나) · no-photo(사진 없는 알림). 화면은 응답만 본다
 */
const NOTIFICATION_LONG_MENU = "들기름막국수 곱빼기와 감자전 점심 특선 세트 두 사람 한 상 차림";
const seedNotification = (rated: boolean, rating: Rating | undefined, reasons: ReasonId[], longMenu = false) => {
  let seeded = false;
  return http.get("/api/notification", () => {
    const fx = fxName().split(",");
    if (!seeded) {
      seeded = true;
      const rec = db.visits.find((x) => x.id === "v6");
      if (rec) {
        rec.rating = rating;
        rec.ratingReasons = cleanReasons(rating, fx.includes("no-reason") ? [] : fx.includes("short-menu") ? ["tasty"] : reasons);
        // 긴 메뉴는 default(두 줄 말줄임을 보이는 건)에만 — unrated · rated 는 원래 메뉴(들기름막국수)라 카드 · 방문 상세 · 확인 문장이 같은 메뉴를 말한다 (rn-01)
        if (longMenu && !fx.includes("short-menu")) rec.lines[0] = { ...rec.lines[0], name: NOTIFICATION_LONG_MENU };
        if (rated && fx.includes("long-menu")) rec.lines[0] = { ...rec.lines[0], name: NOTIFICATION_LONG_MENU };
        // 메뉴 기록이 없는 방문(공백뿐인 메뉴 포함) — fx no-menu (rn-03 · 22-7)
        if (fx.includes("no-menu")) rec.lines[0] = { ...rec.lines[0], name: "  " };
      }
    }
    const body = notificationBody(rated);
    return HttpResponse.json(fx.includes("no-photo") ? { ...body, photo: undefined } : body);
  });
};

const DONE_IDS = ["v1", "v2", "v5", "v6", "v9", "v3", "v4", "v7", "v8", "v10", "v11"];
/** 정리 끝 응답 — 숫자(visits · places · needsCheck)는 화면이 지금 기록에서 다시 읽으므로 자리만 채운다 */
function doneStatus(seed: string, o: { photos: number; ids: string[]; firstSaved?: boolean; expanded?: boolean; settled?: boolean }, more: () => Record<string, unknown> = () => ({})) {
  return http.get("/api/scan/status", () => HttpResponse.json({ phase: "done", photos: o.photos, visits: o.ids.length, places: 0, ids: o.ids, needsCheck: 0, seed, ...(o.firstSaved ? { firstSaved: true } : {}), ...(o.expanded ? { expanded: true } : {}), ...(o.settled ? { settled: true } : {}), ...more() }));
}

/** 읽지 못한 사진의 목록 (F28) — 고른 순서와 파일 이름 */
const failedFiles = (...orders: number[]) => orders.map((order) => ({ order, name: `IMG_204${order}.jpg` }));

/** 위치 없는 방문 두 건(v3 · v13)을 세운다 */
function seedNoLocation() {
  if (!db.visits.some((x) => x.id === extraUnmatched.id)) db.visits.push(structuredClone(extraUnmatched));
}

/** 빠진 사진이 있는 정리 결과의 모양 — 주소의 fx 이름이 정한다 (flows 「first-run 캡처 픽스처」) */
function partialFacts() {
  switch (new URLSearchParams(window.location.search).get("fx")) {
    // 5장 중 2장 실패 뒤 2장을 다시 골랐다 — 1장은 이미 넣은 것, 1장은 새 방문, 1장은 아직 빠짐
    case "duplicate":
      return { readFailed: failedFiles(4), duplicates: 1 };
    case "reread-failed-again":
      return { readFailed: failedFiles(2), rereadFailed: true };
    // 다시 고른 2장을 못 읽음 — 1장은 빠진 것과 같은 이름(그대로), 1장은 새 이름(이름만 더해 장수 +1)
    case "repick-failed-again":
      return { readFailed: [...failedFiles(2), { order: 5, name: "IMG_2047.jpg", nameOnly: true }], repickFailed: true };
    // 6장 중 4장 실패 · 로그인 전 첫 기록 · 위치를 읽지 않음 — 가장 빽빽한 모양
    // 읽지 못한 사진 + 저장된 방문 모두 위치 없음 · 첫 기록 (F29 location-missing)
    case "location-missing":
      seedNoLocation();
      return { readFailed: failedFiles(2), firstSaved: true, ids: ["v3", "v13"], visits: 2, photos: 2 };
    case "crowded":
      return { readFailed: failedFiles(2, 3, 5, 6), firstSaved: true, locationOff: "askable", ids: ["v9", "v3"], visits: 2, photos: 2 };
    default:
      return { readFailed: failedFiles(2) };
  }
}


/** 폴링할 때마다 한 걸음씩 — 읽는 중 45% → 90% → (100% 머묾) → 완료 (모션 캡처용) */
function scanProgress() {
  let n = 0;
  return http.get("/api/scan/status", () => {
    n += 1;
    if (n <= 2) return HttpResponse.json({ phase: "running", percent: n === 1 ? 45 : 90, found: n * 3, done: n * 16, total: 42 });
    return HttpResponse.json({ phase: "done", photos: 42, visits: 11, places: 7, ids: ["v1", "v2", "v5", "v6", "v9", "v3", "v4", "v7", "v8", "v10", "v11"], needsCheck: 1, seed: "loading-to-done" });
  });
}


// ── 2단계 C 묶음(장소 검색) 픽스처 — 주소 뒤 `&fx=이름` 으로 같은 상태의 다른 모양을 연다. 화면은 응답만 본다 (flows 「캡처 시나리오 — 2단계 C 묶음」)
const fxName = () => new URLSearchParams(window.location.search).get("fx") ?? "";
/** 응답의 처음 모습을 주소의 fx 이름으로 정한다 */
const uiFx = (screen: string, make: (fx: string) => Record<string, unknown>) => http.get(`/api/ui/${screen}`, () => HttpResponse.json(make(fxName())));
const minutesAgo = (m: number) => localIso(new Date(Date.now() - m * 60_000));
/** 지금 위치 길의 가짜 후보 — 위치(location)는 없고 지금 위치 기준(basis) 후보만 있다 */
const currentBody = (empty = false) => ({ ...candidatesBody(false), location: null, basis: "current" as const, ...(empty ? { candidates: [] } : {}) });
/** 후보 응답 — 「지금 위치로 찾기」가 부르면(src=current) 어느 상태 시나리오에서나 가짜 지금 위치 후보로 답한다 */
const candidates = (make: (q: URLSearchParams) => Record<string, unknown>) =>
  http.get("/api/candidates", async ({ request }) => {
    const q = new URL(request.url).searchParams;
    if (q.get("src") === "current") {
      await delay(600);
      return HttpResponse.json(currentBody());
    }
    return HttpResponse.json(make(q));
  });
const failOf = (fx: string) => ({ reason: fx === "offline" ? "offline" : fx === "rate-limited" ? "rate-limited" : "server", ...(fx === "rate-limited" ? { waitSec: 45 } : {}) });
const LONG_ADDRESS = "서울특별시 종로구 삼청로 아주긴도로이름 12길 34 삼청빌딩 지하 1층 일부 호";
/** 주소가 있는 모양(with-address) — 같은 이름의 분점 두 곳 · 주소가 긴 줄 · 주소 없는 옛 식당 줄 하나 */
const withAddress = (list: PlaceView[]): PlaceView[] =>
  list.map((p, i) => {
    if (i === 0) return { ...p, address: "서울 종로구 삼청로 101" };
    if (i === 1) return { ...p, address: LONG_ADDRESS };
    if (i === 2) return p;
    return { ...p, address: `서울 중구 을지로 ${i}길 ${i * 7}` };
  });
const branchPair = (): PlaceView[] => {
  const base = candidatesBody(false).candidates[0] as PlaceView;
  return [
    { ...base, id: "k-branch-1", address: "서울 종로구 삼청로 101" },
    { ...base, id: "k-branch-2", address: "서울 마포구 연남로 27" },
  ];
};

// ── F-8 묶음(영수증 속 식당 후보 · 결제 시각) — 같은 상태의 다른 모양은 주소 뒤 `&fx=이름` 으로 연다 (flows 「캡처 시나리오 — F-8 묶음」)
// 후보는 영수증을 붙일 때 시작한 검색 결과이고 이 세션 메모리에 방문 id 로 있다 — 캡처 주소에서는 fixtures.ts 가 같은 검색 길(가짜 카카오 응답)로 미리 세워 둔다
/** 후보 칸이 선 식당 빈 방문 */
export const RECEIPT_VISIT = "v3";
/** 이름 · 주소가 매우 긴 후보 — 360 에서 이름 · 주소 각 한 줄 말줄임 (long-address) */
const LONG_PLACE = {
  externalId: "91099",
  name: "해뜨는식당 삼청점 본점 별관 신관 프리미엄 라운지 앤 갤러리 카페 레스토랑",
  category: "한식 · 국수",
  address: "서울 종로구 삼청로 123 (삼청동, 삼청타워 오피스텔 및 근린생활시설 복합동 지하 1층 가장 안쪽 일부 호실 전체)",
  lat: 37.5858,
  lng: 126.9821,
};
/** 입력 전 목록에 같은 곳(카카오 장소 번호가 같은 줄)이 또 나와도 후보 칸이 선 동안은 빼는지 보려고 목록 맨 위에 한 줄을 더 둔다 */
const dupRow = (): PlaceView => ({ id: "k-91001", name: "해뜨는식당 삼청점", category: "한식 · 국수", visits: 0, address: "서울 종로구 삼청로 123", kakao: { externalId: "91001", address: "서울 종로구 삼청로 123", lat: 37.5858, lng: 126.9821 } });
/** 식당 빈 방문의 식당 정하기 — 후보 칸 시나리오들이 함께 쓰는 응답 (후보 자체는 fixtures.ts 가 세운다) */
const receiptFind = () => [
  uiFx("register-confirm", (fx) => ({ mode: "find-place", query: fx === "query-filled" ? "삼청" : "" })),
  candidates((q) => candidatesBody(true, q.get("visitId") ?? RECEIPT_VISIT)),
  http.get("/api/places", ({ request }) => {
    const q = new URL(request.url).searchParams;
    const fx = fxName();
    if (fx === "no-recent") return HttpResponse.json({ places: [] });
    const body = placesBody(q.get("q") ?? "", q.get("visitId") ?? RECEIPT_VISIT, false);
    return HttpResponse.json(q.get("q") ? body : { places: [dupRow(), ...body.places] });
  }),
  searchFx(),
];
/** 가짜 카카오 이름 검색의 fx — long-address 는 이름 · 주소가 매우 긴 한 곳 · receipt-candidate-timeout 은 끝나지 않는 검색. 그 밖은 기본 응답(handlers.ts)으로 넘긴다 */
const searchFx = () =>
  http.get("/api/receipt/place-search", async () => {
    const fx = fxName();
    if (fx === "long-address") return HttpResponse.json({ places: [LONG_PLACE] });
    if (fx === "receipt-candidate-timeout") {
      await delay("infinite");
      return new HttpResponse(null, { status: 204 });
    }
    return undefined;
  });
/** 후보 검색이 끝나지 않는 쪽 — 기다림 상한 안에서 아직 찾는 중 */
const searchNever = () =>
  http.get("/api/receipt/place-search", async () => {
    await delay("infinite");
    return new HttpResponse(null, { status: 204 });
  });

// ── 3단계 D 묶음(카카오맵) — 같은 상태의 다른 모양은 주소 뒤 `&fx=이름` 으로 연다 (flows 「캡처 시나리오 — 3단계 D 묶음」)
const SDK_URL = "https://dapi.kakao.com/v2/maps/sdk.js";
const CORS = { "Access-Control-Allow-Origin": "*" };
/** 지도 SDK 불러오기 실패 원인 고정 — 키 · 도메인 · 사용량 한도는 카카오가 돌려주는 응답 모양, 끊김 · 원인 모름은 응답을 읽을 수 없는 모양, 시간 초과는 응답이 오지 않는 모양 */
const sdkFailure = () =>
  http.get(SDK_URL, async () => {
    switch (fxName()) {
      case "sdk-domain":
        return HttpResponse.json({ errorType: "AccessDeniedError", message: "domain mismatched! caller=http://preview.example. check out registered web domains." }, { status: 401, headers: CORS });
      case "sdk-key":
        return HttpResponse.json({ errorType: "AccessDeniedError", message: "wrong appKey(xxxx) format" }, { status: 401, headers: CORS });
      case "sdk-quota":
        return HttpResponse.json({ errorType: "QuotaExceeded", message: "quota exceeded (-10)" }, { status: 429, headers: CORS });
      case "sdk-offline":
        return HttpResponse.error();
      case "sdk-unknown":
        return new HttpResponse("upstream error", { status: 500 });
      case "sdk-timeout":
        await delay("infinite");
        return new HttpResponse(null, { status: 204 });
      default:
        return passthrough();
    }
  });
/** 가까운 식당 쌍 · 묶음 모양 — 기본 픽스처의 핀 좌표를 fx 가 살짝 옮긴다 (cluster-meters: 몇 m 차이 · cluster-mixed: 같은 좌표 둘 + 가까운 다른 식당) */
const pinsFx = () => {
  const fx = fxName();
  const body = pinsBody();
  const shift = (id: string, lat: number, lng: number) => ({ ...body, pins: body.pins.map((p) => (p.id === id ? { ...p, lat, lng } : p)) });
  if (fx === "cluster-meters") return shift("p-goseong", 37.58216, 126.9801);
  if (fx === "cluster-12m") return shift("p-goseong", 37.5822085, 126.9801); // 부촌육회와 약 12m (수준 1 재합침 거리 x14 ≈ 13.9m 안 · md-04)
  if (fx === "cluster-mixed") return shift("p-hadong", 37.5823, 126.9801);
  return body;
};
/** 흩어진 지도(F-02) — 서울 4곳 + 경북 1곳. 가장 최근 방문한 식당(삼청동)은 서울이다. 좌표만 바꾼 응답이라 화면은 상태 이름을 모른다 */
const scatteredPins = () => {
  const body = pinsBody();
  const five = [...body.pins].sort((a, b) => (a.last.at < b.last.at ? 1 : -1)).slice(0, 5);
  const spots = [null, { lat: 37.4979, lng: 127.0276 }, { lat: 37.5446, lng: 127.0557 }, { lat: 37.5663, lng: 126.925 }, { lat: 35.8562, lng: 129.2247 }];
  return { ...body, pins: five.map((p, i) => (spots[i] ? { ...p, ...spots[i] } : p)) };
};
/** 위치 허용이 이미 된 것을 알 수 있는가 · 위치는 언제 오는가 — all-unplaced 의 처음 범위 (19-9 · pc-114) */
const hereFx = () => {
  const fx = fxName();
  if (fx === "location-granted") return { permission: "granted", lat: 37.5855, lng: 126.9816 };
  if (fx === "location-late") return { permission: "granted", lat: 37.5855, lng: 126.9816, delayMs: 2500 };
  if (fx === "location-late-fail") return { permission: "granted", delayMs: 2500, fail: true };
  if (fx === "permission-unknown") return { permission: "unknown" };
  return { permission: "prompt" };
};
/** 연남동 — 삼청동 식당 어디서도 1km 넘게 떨어진 위치 (nearby.empty) */
const FAR_HERE = { lat: 37.566, lng: 126.924 };

// ── 4단계 F 묶음(영수증 글자 읽기) — 같은 상태의 다른 읽기 결과는 주소 뒤 `&fx=이름` 으로 연다. 응답은 서버 함수 receipt-ocr 가 정리한 모양이다
/** 끝나지 않는 읽기에서 느린 안내 · 기다림 상한이 나타나지 않게 늦추는 값(ms) */
const LONG_WAIT_MS = 3_600_000;
const manyRows = (): ReadRow[] => Array.from({ length: 20 }, (_, i) => readRow(i % 4 === 0 ? "한우 특선 모둠 구이 세트 (2인 · 소금 간 · 생와사비 곁들임)" : `메뉴 ${i + 1}`, 1 + (i % 3), 8000 + i * 500, i % 7 === 3));
function readByFx() {
  return http.get("/api/receipt/read", async ({ request }) => {
    const at = new URL(request.url).searchParams.get("at") ?? RECEIPT_AT;
    switch (fxName()) {
      // 흐린 줄 셋 — 확신도 낮은 이름 · 글자와 값이 다른 가격(「1,145」 대 1445) · 수량 × 단가 ≠ 가격
      case "low-confidence":
        return HttpResponse.json(receiptBody(at, [readRow("물냉면", 1, 13000, true), readRow("사이다", 1, 1445, true), readRow("편육", 3, 8000, true, 25000), readRow("만두", 1, 9000), readRow("공기밥", 2, 1000)], 49445));
      // 메뉴 0줄 · 합계만 — fx no-rows-on-menu-visit · on-total-only-visit 도 같은 읽기 결과에서 붙일 방문만 다르게 고른다
      case "no-rows":
      case "no-rows-on-menu-visit":
      case "on-total-only-visit":
        return HttpResponse.json(receiptBody(at, [], 46000));
      // 줄 합(46,000) ≠ 영수증 합계(43,000) — 할인 줄은 메뉴 줄로 오지 않는다
      case "total-mismatch":
        return HttpResponse.json(receiptBody(at, undefined, 43000));
      case "no-date": {
        const { at: _drop, date: _date, ...rest } = receiptBody(at);
        void _drop;
        void _date;
        return HttpResponse.json(rest);
      }
      // 날짜만 읽고 결제 시각은 못 읽음 — at 없이 date 만 (F-8 · 새 방문은 날짜의 12:00 + 시각 출처 unknown)
      case "date-only": {
        const { at: _drop, ...rest } = receiptBody(at);
        void _drop;
        return HttpResponse.json(rest);
      }
      // 영수증에 식당 이름 · 주소가 없음 — store null (후보 칸 없음)
      case "no-store":
        return HttpResponse.json(receiptBody(at, undefined, 46000, null));
      case "many-rows":
        return HttpResponse.json(receiptBody(at, manyRows(), null));
      default:
        return HttpResponse.json(receiptBody(at));
    }
  });
}

type ScreenId = "onboarding" | "scan" | "home" | "register-confirm" | "visit-detail" | "receipt" | "search" | "place-detail" | "settings" | "map" | "revisit-notification" | "nearby" | "login" | "policy-document" | "notification-settings" | "notification-disclosure";
type StateId = string;

export const scenarios = {
  onboarding: {
    default: [ui("onboarding", { page: 0 })],
    "page-2": [ui("onboarding", { page: 1 })],
    "page-3": [ui("onboarding", { page: 2 })],
  },
  scan: {
    default: [http.get("/api/scan/status", () => HttpResponse.json({ phase: "idle" }))],
    loading: [http.get("/api/scan/status", () => HttpResponse.json({ phase: "running", percent: 64, found: 7, done: 27, total: 42 }))],
    // 모션 재캡처용(계약 상태 아님) — 읽는 중이 차오르다 완료로 이어진다: 45% → 90% → 완료
    "loading-to-done": [scanProgress()],
    // 정리 끝(done 계열) — 이번 정리로 만든 방문 id 목록(최근 날짜 순은 화면이 정한다)을 내리고, 화면이 지금 기록에서 카드 · 숫자 · 「다시 간 식당」을 다시 읽는다.
    // seed = 같은 정리인지 가르는 이름(탭 세션 저장소 열쇠) · settled = 연출을 이미 마친 모양으로 시작 · expanded = 「모두 보기」를 펼친 모양
    // done: 방문 11건 · 다시 간 식당 3곳(을지면옥 · 수제비 · 들기름막국수) · 식당 미정 1건 · 사진 없는 방문 4건
    done: [doneStatus("done", { photos: 42, ids: DONE_IDS })],
    // 이 브라우저의 첫 기록이 스캔으로 생긴 경우 — 저장 위치 안내 한 줄이 선다. 방문 3건 · 다시 간 0건 · 첫 기록 도장(합계 1)
    "done-first-saved": [doneStatus("done-first-saved", { photos: 9, ids: ["v9", "v5", "v2"], firstSaved: true })],
    // 첫 기록 + 같은 식당 2건(을지면옥 v7 · v8) — 도장이 가장 많이 설 수 있는 경우로 합계 1 (대표 도장만 · 「첫 기록」 도장 없음)
    "done-first-saved-revisit": [doneStatus("done-first-saved-revisit", { photos: 7, ids: ["v9", "v7", "v8"], firstSaved: true })],
    // 방문 1건 · 첫 방문 · 식당 정해짐 — 카드 1줄 · 도장 없음
    "done-one": [doneStatus("done-one", { photos: 2, ids: ["v9"] })],
    // 실제 기록 모드의 자동 정리가 식당을 하나도 못 정한 모양(F1-f) — 방문 2건(v3 + v13) 모두 식당 미정 · 다시 간 0건 · 도장 없음
    // 읽지 못한 사진이 있는 정리 결과 (F28)
    "done-read-partial": [doneStatus("done-read-partial", { photos: 3, ids: ["v9", "v5", "v2"] }, partialFacts)],
    "done-all-unmatched": [
      http.get("/api/scan/status", () => {
        if (!db.visits.some((x) => x.id === extraUnmatched.id)) db.visits.push(structuredClone(extraUnmatched));
        // 사진 속 위치를 읽지 않아 모두 식당 미정 — fx blocked · location-allowed · location-limited (F27)
        const f = new URLSearchParams(window.location.search).get("fx") ?? "";
        const result = f === "location-allowed" ? "allowed" : f === "location-limited" ? "limited" : undefined;
        return HttpResponse.json({ phase: "done", photos: 2, visits: 2, places: 0, ids: ["v3", "v13"], needsCheck: 2, seed: "done-all-unmatched", locationOff: f === "blocked" ? "blocked" : "askable", ...(result ? { locationResult: result } : {}) });
      }),
    ],
    // 모든 방문에 위치 없음 · 권한 안내 값 없음 (F29). fx first-saved · finding(위치 있는 방문 1건을 찾는 중) · has-location(위치는 있는데 미정)
    "done-location-missing": [
      http.get("/api/scan/status", () => {
        seedNoLocation();
        const f = fxName();
        const located = f === "has-location" ? ["v3", "v13"] : f === "finding" ? ["v3"] : [];
        for (const v of db.visits) if (located.includes(v.id)) delete v.noLocation;
        if (f === "finding") trackLookup(["v3"], delay(1500));
        return HttpResponse.json({ phase: "done", photos: 2, visits: 2, places: 0, ids: ["v3", "v13"], needsCheck: 2, seed: "done-location-missing", ...(f === "first-saved" ? { firstSaved: true } : {}) });
      }),
    ],
    // 방문 3건 · 모두 그 식당의 첫 방문 — 도장 없음 · 「다시 간 식당」 줄 없음 · 사진 없는 방문 1건
    "done-no-revisit": [doneStatus("done-no-revisit", { photos: 8, ids: ["v9", "v5", "v4"] })],
    // done 과 같은 11건 · 「11건 모두 보기」를 펼친 뒤 모양 — 연출 없이 최종 모양
    "done-expanded": [doneStatus("done-expanded", { photos: 42, ids: DONE_IDS, expanded: true, settled: true })],
    empty: [http.get("/api/scan/status", () => HttpResponse.json({ phase: "empty" }))],
  },
  home: {
    // fx kept-only: 식당 없이 둔 방문만 있는 기록함(근처 진입이 서지 않는다 · pc-170) · fx with-kept: 식당 미정 방문 옆에 식당 없이 둔 방문도 있는 기록함(꼬리표는 식당 미정에만 · pc-162)
    default: [
      ui("home", {}),
      http.get("/api/visits", () => {
        const f = fxName();
        if (f === "kept-only") return HttpResponse.json(visitsBody([structuredClone(keptVisit)], new URLSearchParams(window.location.search).get("view")));
        if (f === "with-kept" && !db.visits.some((x) => x.id === keptVisit.id)) db.visits.push(structuredClone(keptVisit));
        return undefined;
      }),
    ],
    // 예시 모드(?demo=1)에서 만든·고친 것이 있는 쪽 — 띠의 「예시 끝내고 내 기록 시작」이 확인 창을 거친다
    // 스크롤 숨김(qs) — 같은 목록 · 화면이 정해진 자리까지 내려 바를 숨긴 채 연다
    "scrolled-down": [ui("home", {})],
    "demo-edited": [ui("home", {}), http.get("/api/demo/status", () => HttpResponse.json({ demo: true, edited: true }))],
    "needs-check": [ui("home", { view: "needs-check" }), http.get("/api/visits", ({ request }) => HttpResponse.json(visitsBody(db.visits, new URL(request.url).searchParams.get("view") ?? "needs-check")))],
    loading: [never("/api/visits")],
    empty: [http.get("/api/visits", () => HttpResponse.json({ visits: [], total: 0, needsCheck: 0, hasPlaces: false }))],
    error: [ui("home", { blocked: true })],
    // 계정 · 서버 보관(백엔드 1단계) — 가짜 세션 픽스처는 fixtures.ts 가 세운다 (응답은 기본 핸들러가 준다)
    "login-nudge": [ui("home", {})],
    "signed-in": [ui("home", {})],
    "logged-out": [ui("home", {})],
    "logged-out-list": [ui("home", {})],
    "upload-late": [ui("home", {})],
    // 처리방침 변경 안내(f8-07) — 고정 시계는 fixtures.ts 가 세운다
    "policy-notice": [ui("home", {})],
    "policy-notice-empty": [http.get("/api/visits", () => HttpResponse.json({ visits: [], total: 0, needsCheck: 0, hasPlaces: false }))],    // 묶음 B — 띠 하나 · 근처만 흐림 (가짜 세션 픽스처는 fixtures.ts)
    "band-stack-needs": [ui("home", {})],
    "band-stack-policy": [ui("home", {})],
    "kept-only": [ui("home", {})],
  },
  "register-confirm": {
    default: [
      uiFx("register-confirm", () => ({})),
      candidates((q) => {
        const fx = fxName();
        if (fx === "current-location") return currentBody();
        const body = candidatesBody(false, q.get("visitId"));
        return fx === "with-address" ? { ...body, candidates: withAddress(body.candidates as PlaceView[]) } : body;
      }),
    ],
    // 지금 위치 길(fx current-location)은 사진 · 일시를 그대로 두고 후보 자리만 뼈대 — 위치를 구하는 중의 모습
    loading: [
      uiFx("register-confirm", (fx) => (fx === "current-location" ? { phase: "loading", basis: "current", hasLocation: true } : fx === "no-location" || fx === "no-location-blocked" ? { basis: "photo", hasLocation: false, takenAt: minutesAgo(30), ...(fx === "no-location-blocked" ? { locationOff: "blocked" } : {}) } : { basis: "photo", hasLocation: true })),
      http.get("/api/candidates", async ({ request }) => {
        if (fxName() === "current-location") return HttpResponse.json(candidatesBody(true, new URL(request.url).searchParams.get("visitId")));
        await delay("infinite");
        return new HttpResponse(null, { status: 204 });
      }),
    ],
    // 사진에 위치가 없음 — 찍은 지 2시간을 넘김 (empty) / 2시간 안(empty-recent). no-taken-at: 찍은 시각을 믿을 수 없어 방금 찍은 사진으로 치지 않는다 (pc-98)
    empty: [
      // fx guide-iphone — 아이폰 브라우저로 판정한 모양 (F29-b)
      uiFx("register-confirm", (fx) => (fx === "guide-iphone" ? { guideIphone: true } : {})),
      candidates(() => {
        const body = candidatesBody(true);
        return fxName() === "no-taken-at" ? { ...body, takenAt: minutesAgo(1), takenAtKnown: false } : body;
      }),
    ],
    // fx photo-location-off-recent — 사진 속 위치를 읽지 않은 방금 찍은 사진 (F27)
    "empty-recent": [
      uiFx("register-confirm", (fx) => ({ hasLocation: false, takenAt: minutesAgo(30), ...(fx === "photo-location-off-recent" ? { locationOff: "askable" } : fx === "photo-location-off-blocked" ? { locationOff: "blocked" } : fx === "photo-location-off-allowed" ? { locationOff: "blocked", locationAllowed: true } : {}) })),
      candidates(() => ({ ...candidatesBody(true), takenAt: minutesAgo(30), takenAtKnown: true })),
    ],
    // 사진 속 위치를 읽지 않음 (F27) — fx blocked 면 설정으로 안내
    // location-allowed = 설정에서 허용하고 돌아옴 · repick-failed-again = 다시 고른 사진을 모두 못 읽음
    "photo-location-off": [uiFx("register-confirm", (fx) => ({ locationOff: fx === "blocked" || fx === "location-allowed" ? "blocked" : "askable", ...(fx === "location-allowed" ? { locationAllowed: true } : {}), ...(fx === "repick-failed-again" ? { repickFailed: true } : {}) })), candidates(() => candidatesBody(true))],
    // 고른 사진을 읽지 못함 (F28) — fx reread-failed-again 은 「다시 읽기」까지 실패한 뒤
    "read-failed": [uiFx("register-confirm", (fx) => ({ readFailed: { failed: fx === "multi" ? failedFiles(1, 2, 3) : failedFiles(1), ...(fx === "reread-failed-again" ? { retried: true } : {}) }, ...(fx === "repick-failed-again" ? { repickFailed: true } : {}) }))],
    // 위치를 못 씀 — 이유 4가지(blocked · blocked-known · dismissed · unsupported · timeout)는 픽스처. blocked-known · unsupported 는 누르기 전에 알고 바로 연 첫 칸
    "locate-denied": [
      uiFx("register-confirm", (fx) => ({ phase: "locate-denied", reason: fx === "blocked-known" ? "blocked" : fx || "blocked", first: fx === "blocked-known" || fx === "unsupported" })),
      candidates(() => ({ ...candidatesBody(true), takenAt: minutesAgo(30), takenAtKnown: true })),
    ],
    // 위치는 있는데 근처 0곳 (사진 위치 기준 · fx current-location 은 지금 위치 기준) — 조회는 성공 (Q-025)
    "no-candidates": [candidates(() => (fxName() === "current-location" ? currentBody(true) : candidatesBody("no-candidates")))],
    // 조회가 실패함 — 이유(offline · server · rate-limited)는 픽스처. 사진 · 일시는 그대로이고 「근처에 없다」가 아니다
    error: [candidates(() => ({ ...candidatesBody(false), candidates: [], error: failOf(fxName()) }))],
    // 지금 식당만 남은 식당 바꾸기 길 (pc-54) — 주소는 /register-confirm/v1
    "change-no-others": [candidates(() => ({ ...candidatesBody(false, "v1"), candidates: [] }))],
    "find-place": [
      // F-8: receipt-no-candidate(검색 0곳) · receipt-candidate-timeout(검색이 상한을 넘김) — 식당 빈 방문 v3 에서 열며 후보 칸 · 안내 · 오류 없이 지금의 find-place 모양이다
      searchFx(),
      uiFx("register-confirm", (fx) => ({ mode: "find-place", query: "", ...(fx === "with-current-location" ? { fromCurrent: true } : {}) })),
      candidates((q) => (fxName() === "no-history" || fxName() === "with-current-location" ? candidatesBody(true) : candidatesBody(false, q.get("visitId")))),
      http.get("/api/places", ({ request }) => {
        const q = new URL(request.url).searchParams;
        const fx = fxName();
        if (fx === "no-history") return HttpResponse.json({ places: [] });
        const body = placesBody(q.get("q") ?? "", q.get("visitId"), q.get("far") === "1");
        if (fx === "with-address") return HttpResponse.json({ places: [...branchPair(), ...withAddress(body.places.filter((p) => p.id !== "p-sujebi").slice(0, 4))] });
        return HttpResponse.json(body);
      }),
    ],
    // 입력칸에 글자가 든 채 결과를 불러오는 중 — 입력칸 · 고정 자리는 그대로 (query-filled)
    "find-place-loading": [ui("register-confirm", { mode: "find-place", query: "삼청" }), never("/api/places")],
    // 검색이 실패함 — 입력한 글자는 그대로. 이유(offline · server · rate-limited)는 픽스처
    "find-place-error": [ui("register-confirm", { mode: "find-place", query: "삼청" }), http.get("/api/places", () => HttpResponse.json({ places: [], error: failOf(fxName()) }))],
    "find-place-empty": [ui("register-confirm", { mode: "find-place", query: "없는글자" })],
    // 영수증 속 식당 후보 칸 (F-8) — 식당 빈 방문 v3 · 주소 /register-confirm/v3. fx long-address · no-recent · query-filled
    "find-place-receipt": [...receiptFind()],
    // 후보를 찾는 중 — 검색이 끝나지 않는다(상한 안) · 후보 칸 높이만큼 자리를 잡고 뼈대 · 입력칸 · 아래 목록은 그대로 눌림
    "find-place-receipt-loading": [...receiptFind(), searchNever()],
  },
  "visit-detail": {
    // 평가가 없는 방문 — 이유 줄은 서지 않는다 (flows F8-d 1)
    default: [ui("visit-detail", { photoSample: PHOTO_SAMPLE }), seedV1(undefined, [])],
    // 좋음 · 이유 0개 / 좋음 · 이유 5개 중 2개(가장 긴 문구 「가성비 좋았어요」 포함 · v1 픽스처 이유와 같음 — rv-r3-06) — 같은 읽기 화면의 변형 (quality-r3)
    rated: [ui("visit-detail", { photoSample: PHOTO_SAMPLE }), seedV1("good", [])],
    "rated-with-reasons": [ui("visit-detail", { photoSample: PHOTO_SAMPLE }), seedV1("good", ["value", "mood"])],
    "auto-decided": [http.get("/api/visits/:id", () => visitBody({ ...v("v5"), auto: true }))],
    // 「식당 없이 두기」(PATCH kept) 뒤에는 같은 방문이 kept 로 돌아온다 — 토스트가 선 뒤 화면이 「식당 미정」으로 바뀌어 보이게 (rv-q19)
    // fx no-photo — 식당 없는 방문 · 사진 없음: 주 행동 set-place 가 「사진 추가」보다 강한가 (F23)
    unmatched: [
      http.get("/api/visits/:id", () => {
        const rec = db.visits.find((x) => x.id === "v3") ?? v("v3");
        if (fxName() === "no-photo" && rec.photo) {
          rec.photo = undefined;
          rec.hasPhoto = false;
        }
        return visitBody(rec);
      }),
    ],
    // 이 브라우저의 첫 기록 직후 — 저장 위치 안내 한 줄 (식당 없는 방문이면 unmatched-first-saved)
    // 첫 기록 직후라 그 식당의 첫 방문(1번째)이어야 한다 — 방문이 하나뿐인 식당의 방문을 보인다 (Q-044)
    "first-saved": [ui("visit-detail", { firstSaved: true }), http.get("/api/visits/:id", () => visitBody(v("v9")))],
    "unmatched-first-saved": [ui("visit-detail", { firstSaved: true }), http.get("/api/visits/:id", () => visitBody(v("v3")))],
    // 「식당 없이 두기」로 확인 필요에서 뺀 식당 미정 방문 (Q-005)
    "unmatched-kept": [http.get("/api/visits/:id", () => visitBody(structuredClone(keptVisit)))],
    // 사진을 넣었다고 적혀 있는데 이 기기에 파일이 없다 — 접힌 자리에 「이 기기에는 사진이 없어요」 + 「이 기기에 넣기」 (F23-b)
    "photo-unavailable": [ui("visit-detail", { photoSample: PHOTO_SAMPLE })],
    // 영수증으로 만든 방문(hasPhoto 거짓) — 큰 칸 없이 접히고 「사진 추가」 하나 (F23-a). fx hasphoto-absent = 값 없는 옛 기록도 같은 모양
    // fx removed-on-device = 이 기기에서 뺌 표시(hasPhoto 참) · removed-with-previous = 거기에 이전 사진 1장 (F23-e)
    "no-photo": [ui("visit-detail", { photoSample: PHOTO_SAMPLE }), photoVisit(() => ({ id: "v7", kind: NO_PHOTO_FX[fxName()] ?? "none" }))],
    // 큰 사진은 그대로 두고 바꾸기에서 넣지 못했다 — 이유는 응답의 처음 모습(fx 없음 unreadable · storage-full full · storage-blocked blocked) (F23-e)
    "photo-replace-failed": [uiFx("visit-detail", () => ({ photoFailed: REPLACE_FAILED_FX[fxName()] ?? "unreadable", photoSample: PHOTO_SAMPLE })), bigPhotoVisit(false)],
    // 사진을 넣지 못했다 — 이유 넷(fx 없음 unreadable · storage-full · from-unavailable not-image · from-unavailable-blocked blocked) (F23-c)
    "photo-add-failed": [uiFx("visit-detail", () => ({ photoFailed: failedPick().reason })), photoVisit(() => failedPick())],
    "save-blocked": [ui("visit-detail", { blocked: true })],
    // 내려받기가 실패하는 쪽 — 「지금 내보내기」를 누르면 실패 토스트 (pc-61 · 링크는 그대로)
    "save-blocked-export-failed": [ui("visit-detail", { blocked: true }), http.post("/api/export", () => new HttpResponse(null, { status: 500 }))],
    loading: [never("/api/visits/:id")],
    empty: [http.get("/api/visits/:id", () => new HttpResponse(null, { status: 404 }))],
    editing: [ui("visit-detail", { mode: "editing" })],
    // 메뉴가 0줄인 방문 — 합계만 직접 입력 (Q-009)
    "editing-no-menu": [ui("visit-detail", { mode: "editing" }), http.get("/api/visits/:id", () => visitBody(v("v2")))],
    "editing-invalid": [ui("visit-detail", { mode: "editing", validate: true, draft: { names: ["평양냉면", ""], qtys: ["0", "1"] } })],
  },
  receipt: {
    default: [uiFx("receipt", (fx) => (fx === "for-visit-hidden" ? { visitId: "v-hidden" } : {}))],
    // 영수증 찍기 — 개발 서버의 ?state= 주소에서는 고정 영수증 영상을 영상 칸에 흘린다 (운영 빌드는 실제 카메라)
    camera: [ui("receipt", { step: "camera", camera: "ok" })],
    "camera-starting": [ui("receipt", { step: "camera", camera: "pending" })],
    "camera-review": [ui("receipt", { step: "review", shot: RECEIPT_PHOTO })],
    "camera-unavailable": [ui("receipt", { step: "unavail", why: "blocked" })],
    "camera-dismissed": [ui("receipt", { step: "unavail", why: "dismissed" })],
    "camera-unavailable-no-device": [ui("receipt", { step: "unavail", why: "no-device" })],
    "camera-unavailable-unsupported": [ui("receipt", { step: "unavail", why: "unsupported" })],
    // 읽는 중 — 기본은 끝나지 않는다(느린 안내 · 기다림 상한을 시나리오가 늦춰 캡처가 흔들리지 않게). fx slow = 안내가 바로 보임 · slow-late = 1.5초 뒤 (밀림 측정용)
    loading: [uiFx("receipt", (fx) => ({ phase: "read", photo: RECEIPT_PHOTO, slowAfterMs: fx === "slow" ? 0 : fx === "slow-late" ? 1500 : LONG_WAIT_MS, timeoutMs: LONG_WAIT_MS })), never("/api/receipt/read")],
    // 기록함에서 온 영수증 — 붙일 방문을 시트에서 고른다 (맨 위 후보는 메뉴 있는 방문). fx 로 같은 상태의 다른 읽기 결과를 세운다 (flows 「캡처 시나리오 — 4단계 F 묶음」)
    result: [
      uiFx("receipt", (fx) => ({ phase: "read", photo: RECEIPT_PHOTO, ...(fx === "no-date" ? { takenAt: "2026-08-12T19:00" } : {}) })),
      readByFx(),
      // fx first-record — 로그인했지만 붙일 방문이 0건 (F1-g)
      http.get("/api/visits", () => (fxName() === "first-record" ? HttpResponse.json({ visits: [], total: 0, needsCheck: 0, hasPlaces: false }) : undefined)),
    ],
    // 방문 상세에서 온 영수증 — 붙일 방문이 정해져 있다 (메뉴가 있는 방문이라 붙일 때 확인 창)
    "result-for-visit": [ui("receipt", { phase: "read", visitId: "v1", photo: RECEIPT_PHOTO }), http.get("/api/receipt/read", () => HttpResponse.json(receiptBody()))],
    // 줄을 눌러 이름 · 수량 · 단가를 고치는 중 — fx edit-name-empty = 이름을 비운 줄(붙이기를 누르면 그 줄에 오류)
    "result-row-edit": [
      ui("receipt", { phase: "read", visitId: "v1", editRow: 1, photo: RECEIPT_PHOTO }),
      http.get("/api/receipt/read", () => HttpResponse.json(fxName() === "edit-name-empty" ? receiptBody(RECEIPT_AT, [readRow("물냉면", 1, 13000), readRow("", 1, 24000, true), readRow("만두", 1, 9000)]) : receiptBody())),
    ],
    // 영수증이 아니거나 너무 흐림 · 잘림 — 사진 탓 (F3-a)
    error: [ui("receipt", { phase: "read", photo: RECEIPT_PHOTO }), http.get("/api/receipt/read", () => HttpResponse.json({ error: "read-failed" }, { status: 422 }))],
    // 읽는 길이 막힘(사진은 멀쩡) — fx offline(기본) · server · timeout · rate-limited (F3-f)
    "error-connection": [
      ui("receipt", { phase: "read", photo: RECEIPT_PHOTO }),
      http.get("/api/receipt/read", () => {
        switch (fxName()) {
          case "server":
            return HttpResponse.json({ error: "server" }, { status: 502 });
          case "timeout":
            return HttpResponse.json({ error: "timeout" }, { status: 504 });
          case "rate-limited":
            return HttpResponse.json({ error: "rate-limited", retryAfter: 45 }, { status: 429, headers: { "Retry-After": "45" } });
          default:
            return HttpResponse.json({ error: "offline" }, { status: 503 });
        }
      }),
    ],
    // 이번 달 한도 — 기본 · remembered 는 열 때 판정으로 바로 열림(사진을 고르기 전), service = 읽다가 서버가 service-limit 로 답함, for-visit = 방문 상세에서 온 길
    "limit-reached": [
      uiFx("receipt", (fx) => (fx === "service" ? { phase: "read", photo: RECEIPT_PHOTO } : { gate: "limit-reached", ...(fx === "for-visit" ? { visitId: "v1" } : {}) })),
      http.get("/api/receipt/read", () => HttpResponse.json({ error: "service-limit" }, { status: 429 })),
      // fx zero-records — 붙일 방문이 0건이면 「메뉴 직접 적기」가 시트 없이 새 방문으로 (pc-271)
      http.get("/api/visits", () => (fxName() === "zero-records" ? HttpResponse.json({ visits: [], total: 0, needsCheck: 0, hasPlaces: false }) : undefined)),
    ],
    // 로그인 안 함 — 열 때 판정. fx for-visit = 방문 상세에서 온 길 · login-flow = 로그인 시트를 올려 봄(캡처가 누름) · session-expired = 읽는 도중 로그인이 풀림
    "login-required": [
      uiFx("receipt", (fx) => (fx === "session-expired" ? { phase: "read", photo: RECEIPT_PHOTO } : { gate: "login-required", ...(fx === "for-visit" ? { visitId: "v1" } : {}) })),
      http.get("/api/receipt/read", () => HttpResponse.json({ error: "login-required" }, { status: 401 })),
    ],
  },
  search: {
    default: [ui("search", {})],
    results: [ui("search", { query: "냉면" })],
    loading: [ui("search", { query: "냉면" }), never("/api/search")],
    empty: [ui("search", { query: "없는글자" })],
    // 최근 검색어 0 + 방문 2번 이상 식당 0 — 안내만 서고 길은 입력칸뿐이다 (U-07)
    "empty-no-suggestions": [
      ui("search", { query: "없는글자" }),
      http.get("/api/search", () => HttpResponse.json({ visits: [], places: [], recent: [], recentWords: [], frequentPlaces: [], persist: false })),
    ],
  },
  "place-detail": {
    default: [
      ui("place-detail", {}),
      // 카카오 장소로 고른 식당 — 주소 한 줄 (fx with-address: 긴 주소는 한 줄 말줄임)
      http.get("/api/places/:id", async ({ params }) => {
        // fx no-coords: 실제 좌표가 없는 식당 — 「지도에서 보기」가 없다 (19-10)
        const res = placeBody(params.id === "default" ? (fxName() === "no-coords" ? "p-deul" : "p-eulji") : String(params.id));
        if (res.status !== 200 || fxName() !== "with-address") return res;
        const json = (await res.clone().json()) as { place: PlaceView };
        return HttpResponse.json({ ...json, place: { ...json.place, address: LONG_ADDRESS } });
      }),
    ],
    loading: [never("/api/places/:id")],
    empty: [http.get("/api/places/:id", () => new HttpResponse(null, { status: 404 }))],
    "share-fallback": [ui("place-detail", { share: "fallback" })],
    // 알림이 가리킨 방문(방문 id)의 줄이 보이는 위치로 열리고 그 줄이 한 번 알려진다 (flows F25 2a) — 응답이 어느 방문인지 정한다
    "revisit-arrival": [ui("place-detail", { arrival: "v7", arrivalHold: true })],
  },
  settings: {
    default: [ui("settings", {})],
    "policy-notice": [ui("settings", {})],
    "signed-in": [ui("settings", {})],
    // 올리지 못한 기록이 있는 모양 — 「지금 올리기」가 못 올리는 쪽을 연다(실패 토스트)
    "signed-in-sync-pending": [ui("settings", {}), http.post("/api/account/sync", () => HttpResponse.json({ ok: false, sent: 0, reason: "offline" }))],
    "signed-in-expired": [ui("settings", {})],
    "account-deleted": [ui("settings", {})],
    // 계정 지우기 둘째 확인이 서버에 닿지 못하는 쪽
    "signed-in-delete-failed": [ui("settings", {}), http.post("/api/account/delete", () => new HttpResponse(null, { status: 503 }))],
    // 앱(안드로이드) — 알림 줄이 알림 설정으로 가는 이동 줄 + 요약 값 (웹은 「준비중」 줄 그대로)
    app: [ui("settings", {}), http.get("/api/settings", async () => HttpResponse.json({ ...(await settingsBody()), locationState: "allowed", notify: { app: true, summary: "both" } }))],
  },
  map: {
    default: [ui("map", {}), http.get("/api/map/pins", () => HttpResponse.json(pinsFx()))],
    scattered: [ui("map", {}), http.get("/api/map/pins", () => HttpResponse.json(scatteredPins()))],
    // 「모든 식당 보기」를 누른 뒤 — 흩어진 식당 그대로 지도 범위가 모두 보이게 맞춰진 모양(fitAll) · 「모든 식당 보기」 버튼은 서지 않는다 (26-8)
    "all-shown": [ui("map", {}), http.get("/api/map/pins", () => HttpResponse.json({ ...scatteredPins(), fitAll: true }))],
    "locate-denied": [ui("map", {}), locationProbe("denied")],
    "locate-unsupported": [ui("map", {}), locationProbe("unsupported")],
    "locate-out-of-range": [ui("map", {}), locationProbe("far")],
    // 식당은 있으나 실제 좌표가 있는 식당이 하나도 없다 — 좌표는 fixtures.ts 가 걷는다. 위치 허용 · 늦은 위치 · 권한 모름은 fx
    "all-unplaced": [ui("map", {}), http.get("/api/map/here", () => HttpResponse.json(hereFx()))],
    loading: [never("/api/map/pins")],
    empty: [http.get("/api/map/pins", () => HttpResponse.json({ pins: [], unplaced: [] }))],
    // 지도 SDK 를 못 불러온 원인 다섯(fx sdk-…) · fx 없음 = 핀 자료를 못 받음(네트워크 문구)
    error: [
      http.get("/api/map/pins", () => (fxName().startsWith("sdk-") ? HttpResponse.json(pinsBody()) : new HttpResponse(null, { status: 503 }))),
      sdkFailure(),
    ],
  },
  "revisit-notification": {
    // default = 지난 방문에 평가가 있음(이유 둘 · 첫째 이유가 가장 긴 문구 · 메뉴 10자 이상) · unrated = 지난 방문에 평가 없음 · rated = unrated 에서 눌러 저장된 뒤
    default: [ui("revisit-notification", {}), seedNotification(false, "bad", ["taste-meh", "long-wait"], true)],
    unrated: [ui("revisit-notification", {}), seedNotification(false, undefined, [])],
    rated: [ui("revisit-notification", {}), seedNotification(true, "good", [])],
    // 근처 알림(ENTER) — 식당 이름 + 지난 메뉴 한 문장. 평가가 있는 방문이면 같은 줄임 규칙으로 함께
    passing: [ui("revisit-notification", { kind: "passing" }), seedNotification(false, "bad", ["taste-meh", "long-wait"], true)],
  },
  // 알림 설정 (앱) — 토글 · 권한 · 식당 · 실패 · 기기 사실을 응답이 정한다
  "notification-settings": {
    default: [ui("notification-settings", {}), notifyFacts()],
    off: [ui("notification-settings", {}), notifyFacts({ revisit: false, nearby: false, consent: false })],
    // 알림 권한 꺼짐 · 「대략」 위치만 · 재방문 알림 채널 꺼짐
    "permission-denied": [ui("notification-settings", {}), notifyFacts({ perm: { notification: false, precise: false, channelRevisit: false } })],
    "location-while-in-use": [ui("notification-settings", {}), notifyFacts({ perm: { location: "while-in-use" } })],
    "no-places": [ui("notification-settings", {}), notifyFacts({ places: 0 })],
    // 위치 감시를 걸지 못함 — 실패한 근처 토글만 꺼진 채 (재방문은 그대로 켜짐)
    error: [ui("notification-settings", {}), notifyFacts({ error: true, nearby: false })],
    unsupported: [ui("notification-settings", {}), notifyFacts({ supported: false, revisit: false, nearby: false, consent: false })],
  },
  // 알림 켜기 사전 고지 — 어느 단계로 열지를 응답이 정한다
  "notification-disclosure": {
    default: [ui("notification-disclosure", {})],
    "always-guide": [ui("notification-disclosure", { phase: "always-guide" })],
  },
  nearby: {
    default: [ui("nearby", { mode: "located" })],
    "ask-location": [ui("nearby", { mode: "ask" })],
    loading: [ui("nearby", { mode: "located" }), never("/api/nearby")],
    // 반경 안에 가본 식당이 없고 먼 곳에는 좌표 있는 식당이 있다(좌표 없는 식당도 있어 맨 아래 읽기 줄이 선다)
    empty: [ui("nearby", { mode: "located" }), http.get("/api/nearby", () => HttpResponse.json(nearbyBody("empty", FAR_HERE)))],
    "no-location": [ui("nearby", { mode: "located" }), http.get("/api/nearby", () => HttpResponse.json(nearbyBody("no-location")))],
    // 위치는 구했으나 가본 식당이 모두 좌표가 없다 — 거리 없는 자주 간 곳 순
    "no-coords": [ui("nearby", { mode: "located" }), http.get("/api/nearby", () => HttpResponse.json(nearbyBody("located", DEFAULT_HERE, true)))],
    // 식당을 정하지 못한 방문이 2건(v3 + v13)인 모습 — 안내의 건수와 「확인 필요」 목록 건수가 같은 사실이 되게 방문 기록에 v13 을 함께 둔다 (rv-q79)
    // fx no-places-one: 식당 미정 1건(→ 식당 정하기로 바로) · no-places-many: 2건 이상(→ 식당 미정 보기) · no-places-mixed: 식당 미정 1건 + 식당 없이 둔 방문 1건(묶음 숫자는 1 — 둔 방문은 세지 않는다 · pc-170)
    "no-places": [
      ui("nearby", { mode: "located" }),
      http.get("/api/nearby", () => {
        const f = fxName();
        if (f === "no-places-mixed" && !db.visits.some((x) => x.id === keptVisit.id)) db.visits.push(structuredClone(keptVisit));
        else if (f !== "no-places-one" && f !== "no-places-mixed" && !db.visits.some((x) => x.id === extraUnmatched.id)) db.visits.push(structuredClone(extraUnmatched));
        return HttpResponse.json(nearbyBody("no-places"));
      }),
    ],
  },
  // 처리방침(default) · 이용약관(terms) — 어느 문서를 펼칠지를 응답이 정한다
  "policy-document": {
    default: [ui("policy-document", {})],
    terms: [ui("policy-document", { doc: "terms" })],
    notice: [ui("policy-document", {})],
  },
  // 로그인 시트 — init.phase 가 있으면 가짜 세션(?state=)이 그 상태를 직접 그린다. 없으면(운영 · 앱 안 이동) 화면이 실제 돌아온 결과를 처리한다
  login: {
    default: [ui("login", { phase: "default" })],
    loading: [ui("login", { phase: "loading" })],
    cancelled: [ui("login", { phase: "cancelled" })],
    error: [http.get("/api/ui/login", () => HttpResponse.json({ phase: "error", reason: new URLSearchParams(window.location.search).get("fx") === "server" ? "server" : "network" }))],
    migrate: [ui("login", { phase: "migrate" })],
    migrating: [ui("login", { phase: "migrating" }), http.get("/api/login/migrate/progress", () => HttpResponse.json({ status: "running", total: 5, done: 2 }))],
    "migrate-error": [ui("login", { phase: "migrate-error" })],
    "migrate-done": [ui("login", { phase: "migrate-done" })],
  },
} satisfies Record<ScreenId, Partial<Record<StateId, RequestHandler[]>>>;

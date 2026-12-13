// 장소 검색 서버 함수 — 카카오 로컬 API 를 대신 불러 준다 (2단계 C 묶음 · design/00-prd/backend/stage2-local-plan.md)
//
// 왜 서버에서 부르나: 카카오 REST API 키는 브라우저에 두면 남이 가져가 쿼터를 쓸 수 있다. 키는 수퍼베이스 Secrets(KAKAO_REST_API_KEY)에만 있다.
// 로그인 없이도 쓸 수 있다(앱은 로그인 없이 시작한다). 대신 요청 수 제한과 허용 주소(CORS) 로 남용을 막는다.
// 좌표 · 검색어는 로그에 남기지 않는다 — 이 파일에는 console.log 가 없다(오류도 종류만 응답으로 돌려준다).
//
// ── 요청 (POST, JSON) ─────────────────────────────────────────────────
//   { "deviceId": "무작위 기기 id", "mode": "nearby", "x": 경도, "y": 위도, "radius"?: m(기본 500 · 최대 20000), "limit"?: 개수(기본 3 · 최대 15) }
//        → 음식점(FD6) + 카페(CE7) 를 합쳐 가까운 순 상위 limit 곳
//   { "deviceId": "…", "mode": "search", "query": "상호명", "x"?: 경도, "y"?: 위도 }
//        → 이름 검색. x · y 가 있으면 가까운 순, 없으면 정확도순(음식점 먼저)
// ── 응답 ──────────────────────────────────────────────────────────────
//   200 { "places": [{ "externalId", "name", "category", "address", "lat", "lng", "distance"? }], "area"? }
//   429 { "error": "rate-limited", "retryAfter"?: 초 } + Retry-After 헤더 — 한 기기 60초 30회 넘음 (또는 카카오 쿼터)
//   503 { "error": "offline" }  카카오에 닿지 못함
//   502 { "error": "server" }   카카오 오류 · 키 없음 등
//   400 { "error": "bad-request" } · 403 { "error": "forbidden" }(허용하지 않은 주소)
//
// 요청 수 제한의 한계: 이 파일의 제한은 메모리 기반이라 함수 인스턴스마다 따로 센다(여러 인스턴스가 뜨면 합계가 더 클 수 있고, 인스턴스가
// 새로 뜨면 0 으로 돌아간다). 정확한 전역 제한이 필요하면 표(table)나 외부 저장소를 써야 한다. 기기 표지(deviceId)는 앱이 만든 무작위 값이라
// 마음먹으면 바꿀 수 있어서 IP 별 상한(기기 상한의 10배)을 함께 건다.

const ALLOWED_ORIGINS = new Set(["https://refeat-xi.vercel.app", "http://localhost:5279", "https://localhost"]);
const KAKAO = "https://dapi.kakao.com/v2/local/search";
const WINDOW_MS = 60_000;
const DEVICE_LIMIT = 30;
const IP_LIMIT = DEVICE_LIMIT * 10;
const KAKAO_TIMEOUT_MS = 6_000;
const GROUPS = ["FD6", "CE7"] as const; // 음식점 · 카페

type KakaoDoc = {
  id: string;
  place_name: string;
  category_name: string;
  category_group_code: string;
  address_name: string;
  road_address_name: string;
  x: string;
  y: string;
  distance?: string;
};
type Place = { externalId: string; name: string; category: string; address: string; lat: number; lng: number; distance?: number };
type Fail = "offline" | "server" | "rate-limited";

const hits = new Map<string, number[]>();

/** 창(60초) 안의 요청 시각만 남기고, 한도를 넘으면 기다릴 초를 돌려준다 */
function throttle(key: string, limit: number, now: number): number | null {
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= limit) {
    hits.set(key, list);
    return Math.max(1, Math.ceil((list[0] + WINDOW_MS - now) / 1000));
  }
  list.push(now);
  hits.set(key, list);
  // 메모리가 불어나지 않게 낡은 표지를 치운다
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  return null;
}

function cors(origin: string | null): Record<string, string> {
  return {
    "Access-Control-Allow-Origin": origin ?? "",
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Max-Age": "600",
    Vary: "Origin",
  };
}

const json = (body: unknown, status: number, origin: string | null, extra: Record<string, string> = {}) =>
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", ...cors(origin), ...extra } });

const num = (v: unknown, min: number, max: number): number | null => (typeof v === "number" && Number.isFinite(v) && v >= min && v <= max ? v : null);

class KakaoError extends Error {
  kind: Fail;
  retryAfter?: number;
  constructor(kind: Fail, retryAfter?: number) {
    super(kind);
    this.kind = kind;
    this.retryAfter = retryAfter;
  }
}

async function kakaoGet(path: "keyword" | "category", params: Record<string, string>, key: string): Promise<KakaoDoc[]> {
  let res: Response;
  try {
    res = await fetch(`${KAKAO}/${path}.json?${new URLSearchParams(params)}`, { headers: { Authorization: `KakaoAK ${key}` }, signal: AbortSignal.timeout(KAKAO_TIMEOUT_MS) });
  } catch {
    throw new KakaoError("offline");
  }
  if (res.status === 429) {
    const wait = Number(res.headers.get("Retry-After"));
    throw new KakaoError("rate-limited", Number.isFinite(wait) && wait > 0 ? Math.ceil(wait) : undefined);
  }
  if (!res.ok) {
    // 카카오가 쿼터 초과를 429 가 아닌 본문 코드(-10)로 알리는 경우도 같은 안내로
    const body = (await res.json().catch(() => null)) as { code?: number } | null;
    throw new KakaoError(body?.code === -10 ? "rate-limited" : "server");
  }
  const body = (await res.json().catch(() => null)) as { documents?: KakaoDoc[] } | null;
  if (!body || !Array.isArray(body.documents)) throw new KakaoError("server");
  return body.documents;
}

/** 「음식점 > 한식 > 냉면」 → 「한식 · 냉면」 (맨 앞 큰 갈래는 뺀다) */
const categoryOf = (name: string) =>
  name
    .split(">")
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(1, 3)
    .join(" · ");

function shape(d: KakaoDoc): Place | null {
  const lat = Number(d.y);
  const lng = Number(d.x);
  if (!d.id || !Number.isFinite(lat) || !Number.isFinite(lng)) return null;
  const distance = d.distance !== undefined && d.distance !== "" ? Number(d.distance) : NaN;
  return {
    externalId: String(d.id),
    name: d.place_name,
    category: categoryOf(d.category_name),
    address: d.road_address_name || d.address_name || "",
    lat,
    lng,
    ...(Number.isFinite(distance) ? { distance } : {}),
  };
}

/** 두 갈래(음식점 · 카페)를 합친다 — 같은 번호는 하나로, 거리가 있으면 가까운 순 */
function merge(lists: KakaoDoc[][], byDistance: boolean): { places: Place[]; first?: KakaoDoc } {
  const seen = new Set<string>();
  const docs = lists.flat().filter((d) => (seen.has(d.id) ? false : (seen.add(d.id), true)));
  if (byDistance) docs.sort((a, b) => Number(a.distance ?? Infinity) - Number(b.distance ?? Infinity));
  const places = docs.map(shape).filter((p): p is Place => p !== null);
  return { places, first: docs[0] };
}

Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (origin !== null && !ALLOWED_ORIGINS.has(origin)) return json({ error: "forbidden" }, 403, null);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return json({ error: "bad-request" }, 400, origin);

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return json({ error: "bad-request" }, 400, origin);
  }

  // 요청 수 제한 — 한 기기 60초 30회 (기기 표지 + IP). 넘으면 429 + 기다릴 초
  const device = typeof body.deviceId === "string" ? body.deviceId.slice(0, 64) : "";
  const ip = (req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
  if (!device) return json({ error: "bad-request" }, 400, origin);
  const now = Date.now();
  const waitDevice = throttle(`d:${device}|${ip}`, DEVICE_LIMIT, now);
  const waitIp = waitDevice === null ? throttle(`i:${ip}`, IP_LIMIT, now) : null;
  const wait = waitDevice ?? waitIp;
  if (wait !== null) return json({ error: "rate-limited", retryAfter: wait }, 429, origin, { "Retry-After": String(wait) });

  const key = Deno.env.get("KAKAO_REST_API_KEY");
  if (!key) return json({ error: "server" }, 502, origin);

  const x = num(body.x, -180, 180);
  const y = num(body.y, -90, 90);
  const mode = body.mode;

  try {
    if (mode === "nearby") {
      if (x === null || y === null) return json({ error: "bad-request" }, 400, origin);
      const radius = Math.round(num(body.radius, 1, 20000) ?? 500);
      const limit = Math.round(num(body.limit, 1, 15) ?? 3);
      const lists = await Promise.all(
        GROUPS.map((g) => kakaoGet("category", { category_group_code: g, x: String(x), y: String(y), radius: String(radius), sort: "distance", size: "15", page: "1" }, key)),
      );
      const { places, first } = merge(lists, true);
      // 사진 위치의 동네 이름 — 가장 가까운 곳 주소의 앞 세 칸(시 · 구 · 동)
      const area = first ? (first.address_name || "").split(" ").slice(0, 3).join(" ") : "";
      return json({ places: places.slice(0, limit), ...(area ? { area } : {}) }, 200, origin);
    }
    if (mode === "search") {
      const query = typeof body.query === "string" ? body.query.trim() : "";
      if (query.length < 1 || query.length > 50) return json({ error: "bad-request" }, 400, origin);
      const near = x !== null && y !== null;
      const lists = await Promise.all(
        GROUPS.map((g) => kakaoGet("keyword", { query, category_group_code: g, size: "15", page: "1", ...(near ? { x: String(x), y: String(y), sort: "distance" } : {}) }, key)),
      );
      const { places } = merge(lists, near);
      return json({ places: places.slice(0, 15) }, 200, origin);
    }
    return json({ error: "bad-request" }, 400, origin);
  } catch (e) {
    const kind: Fail = e instanceof KakaoError ? e.kind : "server";
    if (kind === "rate-limited") {
      const retryAfter = e instanceof KakaoError ? e.retryAfter : undefined;
      return json({ error: "rate-limited", ...(retryAfter ? { retryAfter } : {}) }, 429, origin, retryAfter ? { "Retry-After": String(retryAfter) } : {});
    }
    return json({ error: kind }, kind === "offline" ? 503 : 502, origin);
  }
});

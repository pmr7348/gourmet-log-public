// 영수증 글자 읽기 서버 함수 — 네이버 CLOVA OCR(영수증 특화 모델)을 대신 불러 준다 (4단계 F 묶음 · F-4 · design/00-prd/backend/stage4-ocr-plan.md)
//
// 지키는 것
//  - 로그인한 사용자만(Authorization 의 수퍼베이스 사용자 토큰을 확인한다). 아니면 login-required.
//  - 네이버로 보내기 **전에** 이번 달 호출 수를 1 올리고(표 ocr_usage · RPC ocr_count_call · 0003_ocr_usage.sql) 300건을 넘으면 보내지 않는다(service-limit).
//    보낸 호출은 성공 · 실패 · 그만둠 모두 센다. 「한 달」 = 한국 시각 달력 월.
//  - 이번 달 수가 240 · 300 에 처음 닿을 때 운영자에게 메일 한 번씩(Resend). 메일에는 월 · 건수 · 날짜만 — 사용자 · 사진 정보 없음. 키가 없으면 조용히 건너뛴다.
//  - 한 기기 60초 5회(메모리 기반 · 인스턴스마다 따로 센다 — place-search 와 같은 방식과 한계).
//  - 앱에 보내는 것은 메뉴 줄(이름 · 수량 · 단가 · 가격 · 흐림 여부) · 영수증 합계 · 날짜 · (읽었으면) 결제 시각 · 식당 이름 · 주소뿐이다.
//    식당 이름 · 주소는 앱이 카카오 장소 검색에만 쓰고 저장하지 않는다(F-8). 사업자번호 · 전화 · 카드 · 적립 번호는 읽자마자 버린다.
//    할인 · 봉사료 · 세금 줄은 메뉴 줄로 올리지 않는다.
//  - 사진 · 읽은 결과 · 사용자 id 를 로그에 남기지 않는다 — 이 파일에는 console 호출이 없다(오류도 종류만 응답으로 돌려준다).
//
// Secrets(수퍼베이스 금고): CLOVA_OCR_INVOKE_URL · CLOVA_OCR_SECRET · RESEND_API_KEY · OPS_ALERT_EMAIL (선택: OPS_ALERT_FROM)
//   SUPABASE_URL · SUPABASE_ANON_KEY · SUPABASE_SERVICE_ROLE_KEY 는 수퍼베이스가 함수에 자동으로 넣어 준다.
//
// ── 요청 (POST, JSON · Authorization: Bearer <로그인한 사용자 토큰>) ────────────────────────
//   { "deviceId": "무작위 기기 id", "format": "jpg" | "jpeg" | "png", "image": "<이미지 base64 (data: 머리 없이)>" }
// ── 응답 ────────────────────────────────────────────────────────────────────────────────────
//   200 { "rows": [{ "name", "qty", "unitPrice", "price", "low" }], "total": 영수증 합계 | null, "date": "YYYY-MM-DD" | null,
//          "at"?: "YYYY-MM-DDTHH:mm", "store": { "name", "address" } | null }
//        unitPrice = 한 개 값 · price = 줄 값(수량 포함) · low = 흐린 줄(확신도 0.8 미만 · 글자≠값 · 수량×단가≠가격)
//        at = 결제 시각(한국 시각 · 시간대 변환 없음). 날짜와 시각을 모두 읽었고 시 · 분이 0~23 · 0~59 정수이며 확신도가 0.8 이상일 때만 담는다.
//             아니면 이 값 없이 date 만 보낸다(앱이 날짜만 보이게 다룬다 — 정오를 지어 붙이지 않는다).
//        store = 영수증 속 식당 이름(지점명 포함) · 주소. 둘 중 하나라도 없으면 null. 사업자번호 · 전화 · 카드는 담지 않는다.
//   이유 코드(오류) { "error": 코드, "retryAfter"?: 초 }
//     login-required 401  로그인하지 않았거나 로그인이 풀림
//     rate-limited   429  한 기기 60초 5회 넘음(+ retryAfter · Retry-After 헤더) 또는 네이버 쪽 429
//     service-limit  429  서비스 전체 이번 달 300건을 다 씀(네이버로 보내지 않았다)
//     read-failed    422  영수증이 아니거나 너무 흐림 · 잘림(네이버가 읽지 못함 · 사진 탓)
//     offline        503  네이버에 닿지 못함
//     timeout        504  20초 안에 응답이 없음
//     server         502  네이버 오류 · 설정(Secrets) 없음 · 호출 수 세기 실패 등
//     bad-request    400  요청 모양이 틀림(사진이 너무 큼 포함)
//     forbidden      403  허용하지 않은 주소(CORS)

const ALLOWED_ORIGINS = new Set(["https://refeat-xi.vercel.app", "http://localhost:5279", "https://localhost"]);
const WINDOW_MS = 60_000;
const DEVICE_LIMIT = 5; // 규칙 20-1: 한 기기 60초 5회
const IP_LIMIT = DEVICE_LIMIT * 10;
const USER_LIMIT = DEVICE_LIMIT * 2;
const MONTH_LIMIT = 300; // 네이버 Basic 포함 건수
const CLOVA_TIMEOUT_MS = 20_000; // 규칙 20-1: 서버가 CLOVA 를 기다리는 시간
const LOW_CONFIDENCE = 0.8; // 규칙 20-1: 흐린 줄 확신도 기준 (이 값 한 곳)
const MAX_IMAGE_CHARS = 9_000_000; // base64 문자 수 — 원본 약 6.5MB
const DEFAULT_RATE_WAIT_S = 30;

type Reason = "login-required" | "rate-limited" | "service-limit" | "read-failed" | "offline" | "timeout" | "server" | "bad-request" | "forbidden";
const STATUS: Record<Reason, number> = {
  "login-required": 401,
  "rate-limited": 429,
  "service-limit": 429,
  "read-failed": 422,
  offline: 503,
  timeout: 504,
  server: 502,
  "bad-request": 400,
  forbidden: 403,
};

class Fail extends Error {
  reason: Reason;
  retryAfter?: number;
  constructor(reason: Reason, retryAfter?: number) {
    super(reason);
    this.reason = reason;
    this.retryAfter = retryAfter;
  }
}

// ── 요청 수 제한 (place-search 와 같은 방식) ───────────────────────────────────────────────────
const hits = new Map<string, number[]>();
function throttle(key: string, limit: number, now: number): number | null {
  const list = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (list.length >= limit) {
    hits.set(key, list);
    return Math.max(1, Math.ceil((list[0] + WINDOW_MS - now) / 1000));
  }
  list.push(now);
  hits.set(key, list);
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
  new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json", "Cache-Control": "no-store", ...cors(origin), ...extra } });
const fail = (reason: Reason, origin: string | null, retryAfter?: number) =>
  json({ error: reason, ...(retryAfter ? { retryAfter } : {}) }, STATUS[reason], origin, retryAfter ? { "Retry-After": String(retryAfter) } : {});

// ── 한국 시각 ───────────────────────────────────────────────────────────────────────────────────
const kstDate = (now = Date.now()) => new Date(now + 9 * 3600_000).toISOString().slice(0, 10);

// ── 로그인 확인 — 수퍼베이스에 사용자 토큰을 물어본다 ─────────────────────────────────────────
async function requireUser(req: Request): Promise<string> {
  const auth = req.headers.get("authorization") ?? "";
  const token = /^Bearer\s+(.+)$/i.exec(auth)?.[1]?.trim();
  const base = Deno.env.get("SUPABASE_URL");
  const apikey = Deno.env.get("SUPABASE_ANON_KEY") ?? req.headers.get("apikey") ?? "";
  if (!token || !base) throw new Fail(base ? "login-required" : "server");
  // 앱의 공개 키(anon)만 든 요청은 사용자 토큰이 아니다 — 공개 키 문자열이면 곧바로 거절
  if (token === apikey || token === req.headers.get("apikey")) throw new Fail("login-required");
  let res: Response;
  try {
    res = await fetch(`${base}/auth/v1/user`, { headers: { Authorization: `Bearer ${token}`, apikey }, signal: AbortSignal.timeout(6_000) });
  } catch {
    throw new Fail("server");
  }
  if (res.status === 401 || res.status === 403) throw new Fail("login-required");
  if (!res.ok) throw new Fail("server");
  const user = (await res.json().catch(() => null)) as { id?: string } | null;
  if (!user?.id) throw new Fail("login-required");
  return user.id;
}

// ── 월 호출 수 세기 (0003_ocr_usage.sql) ───────────────────────────────────────────────────────
type Count = { allowed: boolean; month: string; calls: number; alert: "240" | "300" | null };
async function rpc<T>(name: string, args: Record<string, unknown>): Promise<T> {
  const base = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!base || !key) throw new Fail("server");
  let res: Response;
  try {
    res = await fetch(`${base}/rest/v1/rpc/${name}`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
      body: JSON.stringify(args),
      signal: AbortSignal.timeout(6_000),
    });
  } catch {
    throw new Fail("server");
  }
  if (!res.ok) throw new Fail("server");
  const text = await res.text();
  return (text ? JSON.parse(text) : null) as T;
}

// ── 운영자 메일 (Resend) — 키가 없으면 조용히 건너뛴다 ─────────────────────────────────────────
async function sendAlert(kind: "240" | "300", month: string, calls: number): Promise<void> {
  const key = Deno.env.get("RESEND_API_KEY");
  const to = Deno.env.get("OPS_ALERT_EMAIL");
  if (!key || !to) return; // 설정이 없으면 보내지 않는다 — 표시도 되돌리지 않는다(없는 설정은 다시 시도해도 같다)
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        from: Deno.env.get("OPS_ALERT_FROM") ?? "Gourmet Log <onboarding@resend.dev>",
        to: [to],
        subject: `[Gourmet Log] OCR ${month} ${kind}`,
        text: `month: ${month}\ncalls: ${calls} / ${MONTH_LIMIT}\ndate: ${kstDate()}\nthreshold: ${kind}`,
      }),
      signal: AbortSignal.timeout(8_000),
    });
    if (!res.ok) throw new Error("mail");
  } catch {
    // 보내지 못했으면 표시를 되돌려 다음 호출이 다시 시도하게 한다(실패해도 읽기는 그대로)
    await rpc("ocr_release_alert", { p_month: month, p_kind: kind }).catch(() => undefined);
  }
}

// ── CLOVA 호출 ──────────────────────────────────────────────────────────────────────────────────
/** Invoke URL 끝을 보고 영수증 경로를 맞춘다 (…/document/receipt 로 끝나게) */
function receiptUrl(raw: string): string {
  const url = raw.trim().replace(/\/+$/, "");
  if (/\/document\/receipt$/.test(url)) return url;
  if (/\/document$/.test(url)) return `${url}/receipt`;
  if (/\/receipt$/.test(url)) return url;
  return `${url}/document/receipt`;
}

type Field = { text?: string; formatted?: { value?: string; year?: string; month?: string; day?: string; hour?: string; minute?: string; second?: string }; confidenceScore?: number };
type Item = { name?: Field; count?: Field; price?: { price?: Field; unitPrice?: Field } };
type Clova = {
  images?: {
    inferResult?: string;
    receipt?: {
      result?: {
        paymentInfo?: { date?: Field; time?: Field };
        storeInfo?: { name?: Field; subName?: Field; addresses?: Field[] | Field };
        subResults?: { items?: Item[] }[];
        totalPrice?: { price?: Field };
      };
    };
  }[];
};

async function callClova(image: string, format: string): Promise<Clova> {
  const invoke = Deno.env.get("CLOVA_OCR_INVOKE_URL");
  const secret = Deno.env.get("CLOVA_OCR_SECRET");
  if (!invoke || !secret) throw new Fail("server");
  let res: Response;
  try {
    res = await fetch(receiptUrl(invoke), {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-OCR-SECRET": secret },
      body: JSON.stringify({
        version: "V2",
        requestId: crypto.randomUUID(),
        timestamp: Date.now(),
        images: [{ format, name: "receipt", data: image }],
      }),
      signal: AbortSignal.timeout(CLOVA_TIMEOUT_MS),
    });
  } catch (e) {
    throw new Fail(e instanceof DOMException && (e.name === "TimeoutError" || e.name === "AbortError") ? "timeout" : "offline");
  }
  if (res.status === 429) {
    const wait = Number(res.headers.get("Retry-After"));
    throw new Fail("rate-limited", Number.isFinite(wait) && wait > 0 ? Math.ceil(wait) : DEFAULT_RATE_WAIT_S);
  }
  if (res.status === 400 || res.status === 413) throw new Fail("read-failed"); // 이미지 자체를 받지 못함 — 사진 탓
  if (!res.ok) throw new Fail("server");
  const body = (await res.json().catch(() => null)) as Clova | null;
  if (!body) throw new Fail("server");
  return body;
}

// ── 응답 정리 ───────────────────────────────────────────────────────────────────────────────────
const digits = (s: string | undefined) => (s ?? "").replace(/[^\d-]/g, "");
const flat = (s: string | undefined) => (s ?? "").replace(/\s+/g, "");
const valueOf = (f?: Field) => (f?.formatted?.value ?? f?.text ?? "").trim();
const amountOf = (f?: Field): number | null => {
  const raw = digits(f?.formatted?.value ?? f?.text);
  if (!raw || raw === "-") return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
};
/** 값 하나가 흐린가 — 확신도가 기준보다 낮거나, 읽은 글자(text)와 정리된 값(formatted)이 다르다 */
function blurry(f: Field | undefined, kind: "text" | "number"): boolean {
  if (!f) return false;
  if (typeof f.confidenceScore === "number" && f.confidenceScore < LOW_CONFIDENCE) return true;
  const a = f.text;
  const b = f.formatted?.value;
  if (a === undefined || b === undefined) return false;
  return kind === "number" ? digits(a) !== digits(b) : flat(a) !== flat(b);
}

/** 할인 · 봉사료 · 세금 · 쿠폰 줄은 메뉴가 아니다 */
const NOT_MENU = /(할인|봉사료|서비스\s*료|부가세|세금|VAT|쿠폰|포인트|적립|거스름|잔돈)/i;

type Row = { name: string; qty: number; unitPrice: number; price: number; low: boolean };

function shapeRows(items: Item[]): Row[] {
  const rows: Row[] = [];
  for (const it of items) {
    const name = valueOf(it.name);
    if (!name || NOT_MENU.test(name)) continue;
    let low = blurry(it.name, "text") || blurry(it.count, "number") || blurry(it.price?.unitPrice, "number") || blurry(it.price?.price, "number");
    let qty = amountOf(it.count);
    if (qty === null || qty < 1 || !Number.isInteger(qty)) {
      if (qty !== null) low = true;
      qty = qty !== null && qty >= 1 ? Math.round(qty) : 1;
    }
    let unit = amountOf(it.price?.unitPrice);
    let line = amountOf(it.price?.price);
    if ((line !== null && line < 0) || (unit !== null && unit < 0)) continue; // 음수 줄(할인)은 메뉴가 아니다
    if (unit === null && line === null) continue; // 값이 하나도 없는 줄은 메뉴로 올릴 수 없다
    if (unit === null && line !== null) {
      unit = Math.round(line / qty);
      if (unit * qty !== line) low = true;
    } else if (line === null && unit !== null) {
      line = unit * qty;
    } else if (unit !== null && line !== null && unit * qty !== line) {
      low = true; // 수량 × 단가 ≠ 가격
    }
    rows.push({ name, qty, unitPrice: unit ?? 0, price: line ?? 0, low });
  }
  return rows;
}

function dateOf(f?: Field): string | null {
  const y = Number(f?.formatted?.year);
  const m = Number(f?.formatted?.month);
  const d = Number(f?.formatted?.day);
  if (!Number.isInteger(y) || !Number.isInteger(m) || !Number.isInteger(d)) return null;
  if (y < 2000 || y > new Date().getFullYear() + 1 || m < 1 || m > 12 || d < 1 || d > 31) return null;
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

/** 결제 시각(F-8 · 규칙 20-1) — 날짜를 읽었고, 시 · 분이 0~23 · 0~59 정수이며 확신도가 기준(0.8) 이상일 때만 `YYYY-MM-DDTHH:mm`. 아니면 null */
function atOf(date: string | null, f?: Field): string | null {
  if (!date) return null; // 날짜 없이 시각만 읽혀도 쓰지 않는다
  const hourText = f?.formatted?.hour;
  const minuteText = f?.formatted?.minute;
  if (typeof hourText !== "string" || typeof minuteText !== "string" || !/^\d{1,2}$/.test(hourText.trim()) || !/^\d{1,2}$/.test(minuteText.trim())) return null;
  const hour = Number(hourText);
  const minute = Number(minuteText);
  if (!Number.isInteger(hour) || !Number.isInteger(minute) || hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  if (typeof f?.confidenceScore !== "number" || f.confidenceScore < LOW_CONFIDENCE) return null;
  return `${date}T${String(hour).padStart(2, "0")}:${String(minute).padStart(2, "0")}`;
}

/** 식당 이름(지점명 포함) · 주소만 — 어느 하나라도 없으면 null. 사업자번호 · 전화 · 카드는 읽지 않는다 */
function storeOf(info?: { name?: Field; subName?: Field; addresses?: Field[] | Field }): { name: string; address: string } | null {
  if (!info) return null;
  const name = valueOf(info.name).replace(/\s+/g, " ");
  const sub = valueOf(info.subName).replace(/\s+/g, " ");
  const full = name && sub && !name.includes(sub) ? `${name} ${sub}` : name || sub;
  const list = Array.isArray(info.addresses) ? info.addresses : info.addresses ? [info.addresses] : [];
  const address = list.map((a) => valueOf(a).replace(/\s+/g, " ")).find((a) => a.length > 0) ?? "";
  if (!full || !address) return null;
  return { name: full.slice(0, 80), address: address.slice(0, 160) };
}

function shape(body: Clova) {
  const img = body.images?.[0];
  if (!img) throw new Fail("server");
  if (img.inferResult === "ERROR") throw new Fail("server");
  if (img.inferResult !== "SUCCESS") throw new Fail("read-failed");
  const result = img.receipt?.result;
  const items = (result?.subResults ?? []).flatMap((s) => s.items ?? []);
  const rows = shapeRows(items);
  const total = amountOf(result?.totalPrice?.price);
  if (rows.length === 0 && (total === null || total <= 0)) throw new Fail("read-failed"); // 읽은 것이 하나도 없다 — 영수증이 아니거나 너무 흐림
  // 사업자번호 · 전화 · 카드 · 적립 번호는 여기서 읽지 않는다 — 앱에 보내지 않는다. 식당 이름 · 주소만 store 로 보낸다
  const date = dateOf(result?.paymentInfo?.date);
  const at = atOf(date, result?.paymentInfo?.time);
  return { rows, total: total !== null && total > 0 ? total : null, date, ...(at ? { at } : {}), store: storeOf(result?.storeInfo) };
}

// ── 진입점 ──────────────────────────────────────────────────────────────────────────────────────
Deno.serve(async (req) => {
  const origin = req.headers.get("origin");
  if (origin !== null && !ALLOWED_ORIGINS.has(origin)) return json({ error: "forbidden" }, 403, null);
  if (req.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(origin) });
  if (req.method !== "POST") return fail("bad-request", origin);

  try {
    // 1) 로그인한 사용자만
    const userId = await requireUser(req);

    // 2) 요청 모양
    let body: Record<string, unknown>;
    try {
      body = (await req.json()) as Record<string, unknown>;
    } catch {
      throw new Fail("bad-request");
    }
    const device = typeof body.deviceId === "string" ? body.deviceId.slice(0, 64) : "";
    const format = typeof body.format === "string" ? body.format.toLowerCase() : "";
    const image = typeof body.image === "string" ? body.image : "";
    if (!device || !["jpg", "jpeg", "png"].includes(format) || !image || image.length > MAX_IMAGE_CHARS || !/^[A-Za-z0-9+/=\s]+$/.test(image.slice(0, 256))) throw new Fail("bad-request");

    // 3) 한 기기 요청 수 제한 — 네이버로 보내기 전, 수를 세기 전에 (제한에 걸린 요청은 한도를 쓰지 않는다)
    const ip = (req.headers.get("cf-connecting-ip") ?? req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "unknown";
    const now = Date.now();
    const wait = throttle(`d:${device}|${ip}`, DEVICE_LIMIT, now) ?? throttle(`i:${ip}`, IP_LIMIT, now) ?? throttle(`u:${userId}`, USER_LIMIT, now);
    if (wait !== null) throw new Fail("rate-limited", wait);

    // 4) 설정이 없으면 세지 않고 멈춘다(보내지 못하는 호출로 한도를 쓰지 않게)
    if (!Deno.env.get("CLOVA_OCR_INVOKE_URL") || !Deno.env.get("CLOVA_OCR_SECRET")) throw new Fail("server");

    // 5) 월 한도 — 보내기 전에 1 올린다. 세지 못하면(표 없음 · 연결 실패) 보내지 않는다
    const count = await rpc<Count>("ocr_count_call", { p_limit: MONTH_LIMIT });
    if (!count || typeof count.allowed !== "boolean") throw new Fail("server");
    if (!count.allowed) throw new Fail("service-limit");
    if (count.alert) {
      const p = sendAlert(count.alert, count.month, count.calls);
      // 메일을 기다리느라 응답이 늦어지지 않게 — 함수가 끝난 뒤에도 마저 보낸다
      const rt = (globalThis as { EdgeRuntime?: { waitUntil?: (p: Promise<unknown>) => void } }).EdgeRuntime;
      if (rt?.waitUntil) rt.waitUntil(p);
      else await p;
    }

    // 6) 네이버 호출 · 정리
    const clova = await callClova(image.replace(/\s+/g, ""), format === "jpeg" ? "jpg" : format);
    return json(shape(clova), 200, origin);
  } catch (e) {
    if (e instanceof Fail) return fail(e.reason, origin, e.retryAfter);
    return fail("server", origin);
  }
});

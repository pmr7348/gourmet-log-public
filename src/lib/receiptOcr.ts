// 영수증 읽기 모듈 (4단계 F 묶음) — 서버 함수 receipt-ocr(네이버 CLOVA 영수증 모델)를 부른다.
// 실제 기록 모드(db.mode real + VITE_SUPABASE_URL · ANON 있음)에서만 진짜 함수를 부르고, 캡처 · 데모 · 픽스처는 가짜(msw) 응답을 그대로 쓴다 (auth · places 와 같은 조건).
// 두 길 모두 같은 이유 코드로 정리해 화면은 이유만 본다. 값(시간 · 기억 기간)은 design-rules 20-1 이 정한 값이며 이 파일 한 곳에 둔다.
// 흐림 판정(확신도 0.8 · 글자≠값 · 수량×단가≠가격)은 서버 함수가 하고, 앱은 받은 `low` 만 따른다.
import { accessToken } from "./auth/supabase.ts";
import { useRealServer } from "./auth/index.ts";
import { DEFAULT_RATE_WAIT_S, deviceId } from "./places.ts";
import type { MenuLine, TimeSource } from "./types.ts";

/** 읽기를 시작하고 이 시간이 지나면 「조금 더 걸려요」 안내가 더해진다(ms) */
export const SLOW_NOTE_MS = 6_000;
/** 읽기 기다림 상한(ms) — 넘으면 error-connection timeout. 서버 20초 + 전송 여유 5초 */
export const READ_TIMEOUT_MS = 25_000;
/**
 * 영수증 사진을 읽으러 보낼 크기 · 화질 (규칙 20-1 · 20-14 — 이 값들은 이 한 곳에서만 고친다).
 * 긴 변이 아니라 짧은 변을 지킨다: 짧은 변 하한 · 긴 변 상한 · 극단적으로 긴 사진의 긴 변 한도.
 */
export const OCR_SHORT_MIN = 1000;
export const OCR_LONG_MAX = 3200;
export const OCR_LONG_CAP = 6000;
/** 인코딩 결과(base64 문자 수) 목표 — 서버 상한 9,000,000자의 2/3 */
export const OCR_MAX_CHARS = 6_000_000;
export const OCR_QUALITY = 0.85;
export const OCR_QUALITY_LOW = 0.7;
/** 목표를 넘을 때 가로 세로를 줄이는 배율 · 최대 횟수 */
export const OCR_SHRINK = 0.8;
export const OCR_SHRINK_MAX = 2;

/** 보낼 크기 — `배율 = min(1, max(3200 ÷ 긴 변, 1000 ÷ 짧은 변))`, 그래도 긴 변이 6000 을 넘으면 `6000 ÷ 긴 변`. 늘리지 않는다 */
export function ocrSize(width: number, height: number): { width: number; height: number } {
  const long = Math.max(width, height);
  const short = Math.min(width, height);
  let scale = Math.min(1, Math.max(OCR_LONG_MAX / long, OCR_SHORT_MIN / short));
  if (long * scale > OCR_LONG_CAP) scale = OCR_LONG_CAP / long;
  return { width: Math.max(1, Math.round(width * scale)), height: Math.max(1, Math.round(height * scale)) };
}

/**
 * 크기 안전 — 인코딩 결과가 목표를 넘으면 품질 0.7 → 그래도 넘으면 0.8배 줄여 최대 2번 다시 인코딩한다.
 * 그래도 넘으면 마지막 시도 결과를 그대로 낸다(서버가 상한으로 막으면 기존 read-failed 길). encode 는 (가로, 세로, 품질) → 글자(data URL)
 */
export function fitOcrImage(size: { width: number; height: number }, encode: (w: number, h: number, quality: number) => string): { dataUrl: string; width: number; height: number; attempts: number } {
  let { width, height } = size;
  let attempts = 1;
  let out = encode(width, height, OCR_QUALITY);
  if (out.length <= OCR_MAX_CHARS) return { dataUrl: out, width, height, attempts };
  attempts += 1;
  out = encode(width, height, OCR_QUALITY_LOW);
  for (let i = 0; i < OCR_SHRINK_MAX && out.length > OCR_MAX_CHARS; i++) {
    width = Math.max(1, Math.round(width * OCR_SHRINK));
    height = Math.max(1, Math.round(height * OCR_SHRINK));
    attempts += 1;
    out = encode(width, height, OCR_QUALITY_LOW);
  }
  return { dataUrl: out, width, height, attempts };
}

/** 이유 코드 — 서버 함수 receipt-ocr 의 응답 코드와 같다 */
export type ReadFailReason = "login-required" | "rate-limited" | "service-limit" | "read-failed" | "offline" | "timeout" | "server";

export class ReceiptReadError extends Error {
  reason: ReadFailReason;
  /** rate-limited 일 때 기다릴 초 */
  waitSec?: number;
  constructor(reason: ReadFailReason, waitSec?: number) {
    super(reason);
    this.reason = reason;
    this.waitSec = waitSec;
  }
}

/** 영수증 속 식당 — 이름(지점명 포함) · 주소. 장소 검색에만 쓰고 저장하지 않는다 (F-8) */
export type ReceiptStore = { name: string; address: string };

/**
 * 읽은 결과 — 메뉴 줄(한 개 값 price) · 영수증 합계(없으면 null) ·
 * date = 읽은 영수증 날짜(YYYY-MM-DD) · at = 날짜와 결제 시각을 모두 읽었을 때만(YYYY-MM-DDTHH:mm, 한국 시각) · store = 영수증 속 식당(없으면 null)
 */
export type ReceiptRead = { rows: MenuLine[]; receiptTotal: number | null; date?: string; at?: string; store: ReceiptStore | null };

/** 새로 만드는 방문의 일시와 시각 출처 (flows F3-j 네 경우 표 · 규칙 20-14) */
export type ReceiptTime = { at: string; source: TimeSource };
/**
 * 날짜 · 시각 모두 읽음 → 그 값 + receipt / 날짜만 읽음 → 그 날짜의 12:00(정렬에만 쓰는 값) + unknown /
 * 날짜를 못 읽음(시각만 읽혀도 쓰지 않는다) → 영수증 사진 파일의 시각 + photo(시각을 읽은 사진) 또는 unknown
 */
export function receiptTimeOf(r: Pick<ReceiptRead, "date" | "at">, file?: { takenAt?: string; takenAtKnown?: boolean }): ReceiptTime | undefined {
  if (r.at) return { at: r.at, source: "receipt" };
  if (r.date) return { at: `${r.date}T12:00`, source: "unknown" };
  if (file?.takenAt) return { at: file.takenAt, source: file.takenAtKnown === false ? "unknown" : "photo" };
  return undefined;
}

/** 이 읽기가 진짜 서버를 쓰는가 — 실제 기록 모드일 때만 */
export const useRealOcr = () => useRealServer();

// ── 한 기기 요청 수 제한 중에는 서버를 부르지 않는다 (pc-107 과 같은 규칙) ───────────────────────────
let limitedUntil = 0;
export const rateWaitLeft = () => Math.max(0, Math.ceil((limitedUntil - Date.now()) / 1000));
const setLimited = (sec: number) => {
  limitedUntil = Date.now() + sec * 1000;
};

// ── 이번 달 한도를 기억한다 — service-limit 로 답받으면 다음 달 1일 0시(한국 시각)까지 (pc-123) ─────────
const LIMIT_KEY = "gl.ocr.limit.v1";
let memoryLimit = 0;
/** 다음 달 1일 0시(한국 시각)의 epoch ms */
export function nextMonthStartKst(now = Date.now()): number {
  const k = new Date(now + 9 * 3600_000);
  return Date.UTC(k.getUTCFullYear(), k.getUTCMonth() + 1, 1) - 9 * 3600_000;
}
export function rememberServiceLimit(now = Date.now()) {
  const until = nextMonthStartKst(now);
  memoryLimit = until;
  try {
    window.localStorage.setItem(LIMIT_KEY, String(until));
  } catch {
    /* 저장하지 못하면 이번 화면 동안만 기억한다 */
  }
}
/** 이 기기가 이번 달 한도를 기억 중인가 — 다음 달이 되었으면 기억을 버린다 */
export function serviceLimitRemembered(now = Date.now()): boolean {
  let until = memoryLimit;
  try {
    until = Math.max(until, Number(window.localStorage.getItem(LIMIT_KEY) ?? 0));
  } catch {
    /* 읽지 못하면 메모리 값만 */
  }
  if (until > now) return true;
  memoryLimit = 0;
  try {
    window.localStorage.removeItem(LIMIT_KEY);
  } catch {
    /* 없으면 그대로 */
  }
  return false;
}

type Body = { rows?: { name?: string; qty?: number; unitPrice?: number; price?: number; low?: boolean }[]; total?: number | null; date?: string | null; at?: string; store?: { name?: string; address?: string } | null; error?: string; retryAfter?: number };

function failOf(status: number, body: Body | null, header: string | null): ReceiptReadError {
  const code = body?.error;
  if (code === "service-limit") return new ReceiptReadError("service-limit");
  if (code === "login-required" || status === 401) return new ReceiptReadError("login-required");
  if (code === "rate-limited" || status === 429) {
    const h = Number(header);
    const sec = Math.ceil(body?.retryAfter ?? (Number.isFinite(h) && h > 0 ? h : DEFAULT_RATE_WAIT_S));
    setLimited(sec);
    return new ReceiptReadError("rate-limited", sec);
  }
  if (code === "read-failed" || status === 422) return new ReceiptReadError("read-failed");
  if (code === "timeout" || status === 504) return new ReceiptReadError("timeout");
  if (code === "offline" || status === 503) return new ReceiptReadError("offline");
  return new ReceiptReadError("server");
}

const AT_FORM = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/;
const DATE_FORM = /^\d{4}-\d{2}-\d{2}$/;
const toRead = (b: Body): ReceiptRead => {
  const at = typeof b.at === "string" && AT_FORM.test(b.at) ? b.at : undefined;
  const date = typeof b.date === "string" && DATE_FORM.test(b.date) ? b.date : at?.slice(0, 10);
  const name = b.store?.name?.trim();
  const address = b.store?.address?.trim();
  return {
    rows: (b.rows ?? []).map((r) => ({ name: r.name ?? "", qty: r.qty ?? 1, price: r.unitPrice ?? r.price ?? 0, ...(r.low ? { low: true } : {}) })),
    receiptTotal: typeof b.total === "number" ? b.total : null,
    ...(date ? { date } : {}),
    ...(at ? { at } : {}),
    store: name && address ? { name, address } : null,
  };
};

/**
 * 영수증 읽기. 실제 기록 모드면 서버 함수 receipt-ocr, 아니면 가짜 응답(msw `/api/receipt/read`).
 * 요청 수 제한 중이면 서버를 부르지 않고 같은 이유로 바로 던진다. 실패는 ReceiptReadError(이유 코드).
 */
export async function readReceipt(p: { at?: string; image?: string; timeoutMs?: number }): Promise<ReceiptRead> {
  const left = rateWaitLeft();
  if (left > 0) throw new ReceiptReadError("rate-limited", left);
  const ctl = new AbortController();
  const timer = window.setTimeout(() => ctl.abort(), p.timeoutMs ?? READ_TIMEOUT_MS);
  try {
    let res: Response;
    if (useRealServer()) {
      const token = await accessToken();
      if (!token) throw new ReceiptReadError("login-required");
      const data = p.image?.split(",")[1];
      if (!data) throw new ReceiptReadError("read-failed");
      res = await fetch(`${import.meta.env.VITE_SUPABASE_URL as string}/functions/v1/receipt-ocr`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: import.meta.env.VITE_SUPABASE_ANON_KEY as string, Authorization: `Bearer ${token}` },
        body: JSON.stringify({ deviceId: deviceId(), format: "jpg", image: data }),
        signal: ctl.signal,
      });
    } else {
      res = await fetch(`/api/receipt/read${p.at ? `?at=${encodeURIComponent(p.at)}` : ""}`, { signal: ctl.signal });
    }
    const body = (await res.json().catch(() => null)) as Body | null;
    if (!res.ok || !body) throw failOf(res.status, body, res.headers.get("Retry-After"));
    return toRead(body);
  } catch (e) {
    if (e instanceof ReceiptReadError) throw e;
    // 기다림 상한을 넘김 → timeout · 연결 자체가 안 됨(브라우저가 오프라인이라고 알림) → offline · 그 밖 → server
    if (ctl.signal.aborted) throw new ReceiptReadError("timeout");
    throw new ReceiptReadError(navigator.onLine ? "server" : "offline");
  } finally {
    window.clearTimeout(timer);
  }
}

/** 고른 사진 파일을 읽으러 보낼 크기로 줄인다(JPEG data URL) — 기록에 남기는 작은 사진과 따로, 메모리에만 둔다 (크기 · 화질은 위 상수 · 규칙 20-14) */
export async function ocrImageOf(file: File): Promise<string | undefined> {
  try {
    const bmp = await createImageBitmap(file);
    const size = ocrSize(bmp.width, bmp.height);
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      bmp.close();
      return undefined;
    }
    const out = fitOcrImage(size, (w, h, q) => {
      canvas.width = w;
      canvas.height = h;
      ctx.drawImage(bmp, 0, 0, w, h);
      return canvas.toDataURL("image/jpeg", q);
    });
    bmp.close();
    return out.dataUrl;
  } catch {
    return undefined;
  }
}

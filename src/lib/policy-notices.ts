// 처리방침 · 이용약관 변경 안내 — 변경 건 데이터 한 곳 (design-rules 21-7)
// 앱(기록함 띠 · 설정 보조 문구 · 처리방침 요약 · 문서 시행일 줄) · 가짜 응답 · 캡처 픽스처가 모두 이 파일의 값을 읽는다.
// 시행일은 아래 `effectiveDate` 한 칸이 유일한 출처다 — 배포가 미뤄지면 이 한 칸만 고친다(공지 시작일도 함께 밀린다).
import { t } from "./content.ts";
import { hiddenForNewUser } from "./firstOpen.ts";

export type PolicyDocument = "privacy" | "terms";
export type NoticePhase = "before" | "after";

export type PolicyNotice = {
  /** 변경 건 하나의 이름 — 새 건은 새 id (닫음 저장 키 = `policy-notice-seen:` + id) */
  id: string;
  document: PolicyDocument;
  /** 시행일 — YYYY-MM-DD (한국 날짜). 날짜의 유일한 출처 */
  effectiveDate: string;
  /** 공지 일수 — 불리한 변경은 30 */
  noticeDays: 7 | 30;
  /** content.json 문구 묶음 이름 */
  copyKey: string;
};

/**
 * 안드로이드 업데이트(versionCode 2) 배포일 — 알림용 위치 처리방침 변경 건(privacy-notify)의 기준일.
 * 시행일 = 배포일 + 7일(사용자 결정 2026-12-17 · 배포일 2026-12-24 로 확정 2026-12-24 · 공지 7일). 빌드 시각이 아니라 상수로 둔다 — 다시 빌드할 때마다 시행일이 밀리면 안 되기 때문.
 * 배포가 미뤄지면 이 한 칸만 고친다 (시행일 · 공지 시작일 · 문서 시행일 줄이 함께 움직인다).
 */
export const NOTIFY_RELEASE_DATE = "2026-12-24";

// policy-2026-12-21 — 처리방침 · 이용약관 두 건 (같은 시행일). 옛 `privacy-2026-12` 는 끝난 건이라 뺐다 (21-7)
export const NOTICES: PolicyNotice[] = [
  { id: "privacy-2026-12-21", document: "privacy", effectiveDate: "2026-12-21", noticeDays: 7, copyKey: "privacy-2026-12-21" },
  { id: "terms-2026-12-21", document: "terms", effectiveDate: "2026-12-21", noticeDays: 7, copyKey: "terms-2026-12-21" },
  // 알림용 위치 — 처리방침 1 · 2 · 7절 (rn-r1-01). 시행일은 배포일 + 7일
  { id: "privacy-notify", document: "privacy", effectiveDate: addDays(NOTIFY_RELEASE_DATE, 7), noticeDays: 7, copyKey: "privacy-notify" },
  // 안드로이드 앱의 사진 접근 권한 설명 추가 (21-7) — 웹 배포일 2026-12-29 + 7일. 배포가 미뤄지면 effectiveDate 한 칸만 고친다
  { id: "privacy-photo-access", document: "privacy", effectiveDate: "2027-01-05", noticeDays: 7, copyKey: "privacy-photo-access" },
];

/** 시행일 뒤에도 보이는 날 수(포함) */
export const NOTICE_AFTER_DAYS = 7;

const SEEN_PREFIX = "policy-notice-seen:";

// ── 날짜 (모두 한국 시각의 달력 날짜 — 시각을 섞지 않는다) ─────────────
const kstFormat = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Seoul", year: "numeric", month: "2-digit", day: "2-digit" });
let clock: string | null = null;

/** 캡처 픽스처의 고정 시계 — 이 한 함수만 바꾼다 (null 이면 실제 시계) */
export function setNoticeClock(ymd: string | null) {
  clock = ymd;
}

/** 오늘(한국 시각) — YYYY-MM-DD */
export function nowKst(): string {
  return clock ?? kstFormat.format(new Date());
}

function parse(ymd: string) {
  const [y, m, d] = ymd.split(/\D/).map(Number);
  return { year: y, month: m, day: d };
}

export function addDays(ymd: string, n: number): string {
  const { year, month, day } = parse(ymd);
  const dt = new Date(Date.UTC(year, month - 1, day + n));
  return dt.toISOString().slice(0, 10);
}

export const noticeStart = (n: PolicyNotice) => addDays(n.effectiveDate, -n.noticeDays);
export const noticeEnd = (n: PolicyNotice) => addDays(n.effectiveDate, NOTICE_AFTER_DAYS);

/** 단계 — 기간 밖이면 null (ISO 날짜 문자열은 사전순 비교가 날짜 순서와 같다) */
export function phaseOf(n: PolicyNotice, today: string): NoticePhase | null {
  if (today < noticeStart(n) || today > noticeEnd(n)) return null;
  return today < n.effectiveDate ? "before" : "after";
}

// ── 문구에 채우는 날짜 말 ─────────────────────────────────
/** 「○월 ○일」 — 띠 · 보조 문구 · 요약 */
export function dateShort(ymd: string): string {
  const { month, day } = parse(ymd);
  return t("common.format.date-short", { month, day });
}

/** 「○○○○년 ○월 ○일」 — 문서 시행일 줄 */
export function dateFull(ymd: string): string {
  return t("common.format.date-full", parse(ymd));
}

/** 그 문서의 시행일 줄에 채울 날짜 — 그 문서의 변경 건 중 가장 늦은 시행일. 건이 없으면 null(문구 그대로) */
export function documentEffectiveDate(doc: PolicyDocument): string | null {
  const dates = NOTICES.filter((n) => n.document === doc).map((n) => n.effectiveDate);
  return dates.length ? dates.sort().at(-1)! : null;
}

// ── 읽음(닫음) 저장 — 브라우저 설정값. 기록이 아니라 삭제가 지우지 않는다 ──
const seenThisOpen = new Set<string>();

export function isSeen(id: string): boolean {
  if (seenThisOpen.has(id)) return true;
  try {
    return window.localStorage.getItem(SEEN_PREFIX + id) === "1";
  } catch {
    return false;
  }
}

/** 접음 · 「보기」 — 저장이 안 돼도 오류 없이 그 열기 동안만 접힌다 */
export function markSeen(id: string) {
  seenThisOpen.add(id);
  try {
    window.localStorage.setItem(SEEN_PREFIX + id, "1");
  } catch {
    /* 저장 실패 — 그 열기 동안만 접힌다 */
  }
}

/** 캡처 · 검수 픽스처용 — 읽음 표시를 모두 지운다 */
export function resetSeen() {
  seenThisOpen.clear();
  try {
    for (const n of NOTICES) window.localStorage.removeItem(SEEN_PREFIX + n.id);
  } catch {
    /* 저장소를 못 쓰는 브라우저 */
  }
}

// ── 대상 건 고르기 (pc-140) ───────────────────────────────
export type NoticeView = { notice: PolicyNotice; phase: NoticePhase };

function choose(views: NoticeView[]): NoticeView | null {
  const upcoming = views.filter((v) => v.phase === "before").sort((a, b) => a.notice.effectiveDate.localeCompare(b.notice.effectiveDate));
  if (upcoming.length) return upcoming[0];
  const done = views.filter((v) => v.phase === "after").sort((a, b) => b.notice.effectiveDate.localeCompare(a.notice.effectiveDate));
  return done[0] ?? null;
}

const active = (today: string, only?: PolicyDocument): NoticeView[] =>
  NOTICES.filter((n) => !only || n.document === only).flatMap((n) => {
    const phase = phaseOf(n, today);
    return phase ? [{ notice: n, phase }] : [];
  });

/** 기록함 띠 — 접지 않은 건 중 아직 시행되지 않은 건의 시행일이 가장 이른 건 → 없으면 시행된 건 중 가장 늦은 건 */
export function pickBandNotice(today = nowKst()): NoticeView | null {
  // 처음 쓰기 시작한 사람에게는 그때 앱에 들어 있던 변경 건을 띄우지 않는다 (F26)
  return choose(active(today).filter((v) => !isSeen(v.notice.id) && !hiddenForNewUser(v.notice.id)));
}

/** 처리방침 요약 — 그 문서의 기간 안 건 전부, 시행일이 이른 것부터 (21-6 · 접음과 무관) */
export function documentNotices(doc: PolicyDocument, today = nowKst()): NoticeView[] {
  return active(today, doc).sort((a, b) => a.notice.effectiveDate.localeCompare(b.notice.effectiveDate));
}

/** 설정 보조 문구 — 같은 문서의 건 중 같은 규칙의 한 건 (접음과 무관) */
export function pickDocumentNotice(doc: PolicyDocument, today = nowKst()): NoticeView | null {
  return choose(active(today, doc));
}

/** 그 건의 문서 화면 주소 */
export const documentPath = (doc: PolicyDocument) => (doc === "terms" ? "/policy-document?doc=terms" : "/policy-document");

/** 캡처 · 검수 픽스처의 고정 시계 값 — 시행일에서 셈해 시행일이 바뀌어도 단계가 유지된다 */
export function fixtureClock(kind: "before" | "after" | "outside" | "notify-before"): string {
  if (kind === "notify-before") return addDays(NOTICES.find((n) => n.id === "privacy-notify")!.effectiveDate, -3);
  const first = NOTICES.map((n) => n.effectiveDate).sort()[0];
  if (kind === "before") return addDays(first, -3);
  if (kind === "after") return addDays(first, 2);
  return addDays(first, -60);
}

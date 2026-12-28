// 처음 쓰는 사람 판정 (flows F26 · 변경 건 id 방식).
// 앱을 열 때, 이번 열기가 저장소에 무엇이든 쓰기 전에 한 번만 판정해 남긴다. 「처음」인 사람에게는 그 순간 이 앱에 들어 있던 변경 건의 띠만 숨긴다.
// 판정이 없거나 · 못 읽거나 · 애매하면 띄운다(기존 이용자에게 고지가 빠지지 않는 쪽).

const KEY = "gl.first-open.v1";
/** 이 앱이 남기는 저장값의 앞머리 — 하나라도 있으면 「기존」(기록 · 세션 · 계정 메타 · 최근 검색어 · 기기 식별값 · 띠 닫음 · 알림 설정 …) */
const TRACE = /^(gl\.|policy-notice-seen:|sb-)/;

export type FirstOpen = { kind: "first"; ids: string[] } | { kind: "existing" };

let fixture: FirstOpen | null | undefined;

/** 캡처 · 검수 픽스처 전용 (개발 서버) — null 이면 판정 없음(띠를 숨기지 않는다) */
export function setFirstOpenFixture(v: FirstOpen | null | undefined) {
  if (import.meta.env.DEV) fixture = v;
}

function read(): FirstOpen | null {
  if (fixture !== undefined) return fixture;
  try {
    const v = JSON.parse(window.localStorage.getItem(KEY) ?? "null") as FirstOpen | null;
    if (v?.kind === "existing") return v;
    if (v?.kind === "first" && Array.isArray(v.ids)) return v;
    return null;
  } catch {
    return null;
  }
}

function write(v: FirstOpen) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(v));
  } catch {
    /* 못 남기면 다음 열기에서 흔적으로 다시 판정한다 */
  }
}

/** 앱 시작 때 한 번 — 이미 남긴 판정은 다시 하지 않는다 */
export function judgeFirstOpen(noticeIds: string[]) {
  try {
    const st = window.localStorage;
    if (st.getItem(KEY) !== null) return;
    let traced = false;
    for (let i = 0; i < st.length; i++) if (TRACE.test(st.key(i) ?? "")) traced = true;
    write(traced ? { kind: "existing" } : { kind: "first", ids: noticeIds });
  } catch {
    /* 저장소를 못 읽으면 판정하지 않는다 → 띠를 띄운다 */
  }
}

/** 로그인해 보니 계정에 이미 기록이 있거나 계정이 공지 전에 만들어졌다 — 「기존」으로 바꾼다 */
export function markExistingUser() {
  if (read()?.kind === "first") write({ kind: "existing" });
}

export function hiddenForNewUser(noticeId: string): boolean {
  const v = read();
  return v?.kind === "first" && v.ids.includes(noticeId);
}

export function firstOpenIds(): string[] {
  const v = read();
  return v?.kind === "first" ? v.ids : [];
}

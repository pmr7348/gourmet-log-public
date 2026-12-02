// 최근 검색어 — 찾아서 결과를 연 말만 남긴다 (Q-022 · Q-070). 실제 기록 모드에서는 이 브라우저(localStorage)에, 예시 · 캡처 모드에서는 메모리에만 둔다.
const BASE_KEY = "gl.recent-words.v1";
let KEY = BASE_KEY;

/** 최근 검색어는 묶음마다 따로 둔다 — 로그아웃해도 지워지지 않고 그 묶음을 다시 볼 때 돌아온다 (flows 세는 규칙 pc-82) */
export function setRecentScope(slot: string) {
  KEY = slot === "pre" ? BASE_KEY : `${BASE_KEY}.${slot}`;
  words = null;
}
const MAX = 8;

let words: string[] | null = null;
let persist = false;

function read(): string[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function write() {
  if (!persist || !words) return;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(words));
  } catch {
    /* 저장 공간이 없으면 이번 화면에서만 */
  }
}

/** 응답을 기다리지 않고 지금 알 수 있는 최근 검색어 — 이미 불러왔거나 이 브라우저에 저장된 것이 있으면 바로 (rv-r2-21). 모르면 null */
export function peekRecent(): string[] | null {
  if (words !== null) return [...words];
  try {
    return window.localStorage.getItem(KEY) !== null ? read() : null;
  } catch {
    return null;
  }
}

/** 처음 한 번 — base 는 서버(목업)가 내려 준 처음 목록, shouldPersist 는 실제 기록 모드인지 */
export function loadRecent(base: string[], shouldPersist: boolean): string[] {
  if (words === null) {
    persist = shouldPersist;
    words = shouldPersist ? read() : [...base];
  }
  return [...words];
}

export function addRecent(w: string): string[] {
  const word = w.trim();
  if (!word) return [...(words ?? [])];
  words = [word, ...(words ?? []).filter((x) => x !== word)].slice(0, MAX);
  write();
  return [...words];
}

export function removeRecent(w: string): string[] {
  words = (words ?? []).filter((x) => x !== w);
  write();
  return [...words];
}

export function clearRecent(): string[] {
  words = [];
  write();
  return [];
}

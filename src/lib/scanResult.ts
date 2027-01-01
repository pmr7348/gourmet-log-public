// 사진첩 정리 결과의 「탭 세션」 기억 (flows 「도장 쿵 1회 기준 · 표시의 수명」 · design-rules 26-3 · 26-4 · 26-5)
//  - 정리 결과: 이번 정리로 생긴 방문 id 목록 · 펼침 여부 · 대표 도장 아직 안 찍음 표시 · 카드 올라옴 아직 안 함 표시
//  - 방문 표시: 그 방문 상세에서 처음 보일 때 작은 쿵을 한 번 찍을 방문 id 목록
// 탭 세션 저장소(sessionStorage)에만 둔다 — 며칠 뒤 엉뚱한 자리에서 찍히지 않는다. 결과 화면을 떠나 기록함에 닿으면 모두 지운다.

const RESULT_KEY = "gl.scan.result";
const MARKS_KEY = "gl.visit.marks";

export type ScanResult = {
  /** 이번 정리로 생긴 방문 id 를 쉼표로 이은 값(+ 시나리오 이름) — 같은 정리인지 가르는 열쇠 */
  key: string;
  photos: number;
  firstSaved: boolean;
  /** 「n건 모두 보기」를 펼쳤는가 */
  expanded: boolean;
  /** 대표 도장(정리 단위)을 아직 안 찍었는가 */
  stampPending: boolean;
  /** 카드 올라옴을 아직 안 했는가 */
  risePending: boolean;
  /** 본문 스크롤 위치 — 상세에서 돌아오면 이어서 본다 */
  scrollTop: number;
  /** 이번 정리의 방문 표시를 이미 두었는가 */
  marked?: boolean;
  /** 위치 태그 안내를 세우는가 — 처음 정리가 끝났을 때 정하고 그 뒤에는 꺼지기만 한다 (flows F29-a) */
  tagNote?: boolean;
};

const store = (): Storage | null => {
  try {
    return window.sessionStorage;
  } catch {
    return null;
  }
};

export function readResult(): ScanResult | null {
  const raw = store()?.getItem(RESULT_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as ScanResult;
  } catch {
    return null;
  }
}

export function writeResult(r: ScanResult) {
  store()?.setItem(RESULT_KEY, JSON.stringify(r));
}

export function patchResult(p: Partial<ScanResult>) {
  const cur = readResult();
  if (cur) writeResult({ ...cur, ...p });
}

/** 같은 정리면 그대로 이어 쓰고, 새 정리(또는 시나리오가 새로 켠 값)면 새로 만든다. 읽기만 하고 소비하지 않는다 — 소비는 효과에서 */
export function openResult(init: Omit<ScanResult, "scrollTop">): ScanResult {
  const cur = readResult();
  if (cur && cur.key === init.key) return cur;
  // 같은 정리에 사진이 더해져 열쇠가 바뀐 것이면 위치 태그 안내의 답은 잇는다 — 다시 켜지 않는다
  const [ids, seed] = init.key.split("|");
  const [curIds, curSeed] = cur?.key.split("|") ?? [];
  const same = seed === curSeed && ids.split(",").some((id) => id && curIds?.split(",").includes(id));
  const made: ScanResult = { ...init, scrollTop: 0, ...(same ? { tagNote: cur?.tagNote } : {}) };
  writeResult(made);
  return made;
}

/** 결과 화면을 떠나 기록함에 닿으면 그 정리의 남은 표시를 모두 지운다 */
export function clearScanResult() {
  const s = store();
  s?.removeItem(RESULT_KEY);
  s?.removeItem(MARKS_KEY);
}

// ── 방문 단위 「아직 안 찍음」 표시 ─────────────────────────────

function readMarks(): string[] {
  try {
    return JSON.parse(store()?.getItem(MARKS_KEY) ?? "[]") as string[];
  } catch {
    return [];
  }
}

export function addVisitMarks(ids: string[]) {
  const set = new Set([...readMarks(), ...ids]);
  store()?.setItem(MARKS_KEY, JSON.stringify([...set]));
}

export const hasVisitMark = (id: string) => readMarks().includes(id);

export function consumeVisitMark(id: string) {
  const next = readMarks().filter((x) => x !== id);
  store()?.setItem(MARKS_KEY, JSON.stringify(next));
}

/** 움직임 줄이기 설정 */
export const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

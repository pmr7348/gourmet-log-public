// 저장한 뒤에 도는 식당 조회의 화면 표시 (design-rules 30-11 · 6-6) — d4 안에 끝나면 뼈대 없이, 한 번 보인 뼈대는 d6 이상 둔다.
// 화면을 떠났다 돌아와도 이어지도록 화면 밖에 둔다
import { useSyncExternalStore } from "react";
import { sleep, tokenMs } from "./tokenMs.ts";

export type Lookup = "waiting" | "skeleton";

let marks: ReadonlyMap<string, Lookup> = new Map();
const listeners = new Set<() => void>();
function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}
/** 식당을 찾는 중인 방문 id → 모양 */
export const useLookups = () => useSyncExternalStore(subscribe, () => marks);

function set(ids: string[], v: Lookup | null) {
  const next = new Map(marks);
  for (const id of ids) {
    if (v) next.set(id, v);
    else next.delete(id);
  }
  marks = next;
  listeners.forEach((l) => l());
}

/** done 이 끝날 때까지(실패 포함) 그 방문들을 찾는 중으로 둔다 */
export function trackLookup(ids: string[], done: Promise<unknown>) {
  let shownAt: number | null = null;
  set(ids, "waiting");
  const show = window.setTimeout(() => {
    shownAt = performance.now();
    set(ids, "skeleton");
  }, tokenMs("--seed-duration-d4"));
  const finish = async () => {
    window.clearTimeout(show);
    if (shownAt !== null) await sleep(Math.max(0, tokenMs("--seed-duration-d6") - (performance.now() - shownAt)));
    set(ids, null);
  };
  void done.then(finish, finish);
}

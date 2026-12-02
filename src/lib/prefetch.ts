import { api } from "./api.ts";

// 화면 전환을 먼저 시작하고 데이터는 전환 중에 받는다 (6-4 「전환 중 데이터」 · rv-r2-22).
// 이동을 정하는 순간(주소가 바뀐 직후) 도착 화면의 처음 모습(/api/ui/{screen})을 미리 불러 둔다 —
// 전환 첫 프레임에 도착 화면이 빈 종이로 서지 않는다. 방금 부른 응답만 쓴다(1.5초) · 한 번 쓰고 버리지 않아도 오래되면 쓰지 않는다.
type Entry = { at: number; promise: Promise<unknown>; done: boolean; data?: unknown };
const cache = new Map<string, Entry>();
const FRESH = 1500;

const UI_SCREENS = new Set(["home", "login", "nearby", "onboarding", "place-detail", "policy-document", "receipt", "register-confirm", "search", "visit-detail"]);

/** 화면 처음 모습 말고 같이 미리 받는 것 — 검색은 최근 검색어 · 최근 기록(빈 검색어 응답) */
const EXTRA: Record<string, string[]> = { search: ["/api/search?q="] };

export function prefetchUi(screen: string) {
  if (!UI_SCREENS.has(screen)) return;
  for (const url of [`/api/ui/${screen}`, ...(EXTRA[screen] ?? [])]) start(url);
}

function start(url: string) {
  const entry: Entry = { at: performance.now(), done: false, promise: Promise.resolve() };
  entry.promise = api<unknown>(url).then(
    (data) => {
      entry.done = true;
      entry.data = data;
      return data;
    },
    (e: unknown) => {
      if (cache.get(url) === entry) cache.delete(url);
      throw e;
    },
  );
  entry.promise.catch(() => undefined);
  cache.set(url, entry);
}

/** 방금 미리 부른 응답이 있으면 돌려준다 (오래됐으면 없는 것으로) */
export function peekPrefetched(url: string): Entry | undefined {
  const e = cache.get(url);
  if (!e) return undefined;
  if (performance.now() - e.at > FRESH) {
    cache.delete(url);
    return undefined;
  }
  return e;
}

/** 전환이 시작되기 전 아주 잠깐(최대 30ms)만 응답을 기다린다 — 도착 화면이 첫 프레임부터 그려지게. 넘으면 기다리지 않는다 */
export function waitPrefetched(screen: string, cap = 30): Promise<void> {
  const open = [`/api/ui/${screen}`, ...(EXTRA[screen] ?? [])].map((u) => peekPrefetched(u)).filter((e): e is Entry => Boolean(e && !e.done));
  if (!open.length) return Promise.resolve();
  return Promise.race([Promise.all(open.map((e) => e.promise.then(() => undefined, () => undefined))).then(() => undefined), new Promise<void>((r) => window.setTimeout(r, cap))]);
}

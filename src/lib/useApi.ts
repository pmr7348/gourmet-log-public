import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { api, ApiError, onVisitDeleted } from "./api.ts";
import { crossfade } from "./crossfade.ts";
import { peekPrefetched } from "./prefetch.ts";
import { poppingToScrolled, screenEpoch, subscribeScreen } from "./router.tsx";

// 돌아가기로 스크롤이 저장된 화면에 다시 올 때, 지난번 응답으로 첫 프레임부터 본문을 그린다 (스크롤 복원 · rv-r2-51). 새 응답이 오면 바로 갱신한다
const lastData = new Map<string, unknown>();
// 지운 방문은 지난 응답의 목록에서도 뺀다 — 돌아온 첫 프레임에 지운 카드가 비치고 눌리지 않게 (gx-06)
onVisitDeleted((id) => {
  lastData.forEach((data, url) => {
    const d = data as { visits?: unknown; total?: unknown } | null;
    if (!d || !Array.isArray(d.visits)) return;
    const visits = (d.visits as { id?: string }[]).filter((v) => v.id !== id);
    if (visits.length !== d.visits.length) lastData.set(url, { ...d, visits, ...(typeof d.total === "number" ? { total: d.total - 1 } : {}) });
  });
});

export type Remote<T> = { status: "loading" } | { status: "ready"; data: T } | { status: "missing" } | { status: "failed" };

// 로딩 표시 규칙 (design-rules 6-6 · 6-7) — 뼈대는 데이터 요청이 시작된 뒤 200ms 안에 응답이 오면 보이지 않고, 한 번 보이면 300ms 이상 둔 뒤 본문 d3 페이드로 바꾼다.
// 뼈대 요소는 CSS 가 html[data-skeleton-wait] 동안 숨긴다 (화면마다 뼈대 코드를 손대지 않는다). 속성은 index.html 에서 첫 렌더 전부터 켜 두고
// 처음 받는 요청이 하나도 없다고 알려지면(settleSkeletonWait) 끈다 (rv-r2-03).
// 한 화면의 요청은 여러 개(처음 모습 · 데이터 · 계정)일 수 있어 「한 판」으로 묶는다 — 판 하나에 200ms 시계 하나 · 보인 시각 하나.
const SKELETON_DELAY = 200;
const SKELETON_MIN = 300;
const root = () => document.documentElement;

let pending = 0; // 처음 받는 중인 요청 수 (한 판)
let visibleAt = 0; // 뼈대가 실제로 보이기 시작한 시각 (0 = 아직 숨김)
let showTimer = 0;
let faded = false; // 이 판의 본문 페이드는 한 번만
const hide = (on: boolean) => root().toggleAttribute("data-skeleton-wait", on);

/** 처음 받기 시작 — init 은 화면의 처음 모습(그릴 뼈대가 없다)이라 200ms 시계를 세우지 않는다 */
function beginHold(init: boolean) {
  pending += 1;
  if (pending === 1 && visibleAt === 0) hide(true);
  if (init) return;
  if (visibleAt > 0) {
    // 뼈대가 이미 보이는 판에 늦게 들어온 요청 — 이 요청의 뼈대는 지금 그려진다
    visibleAt = performance.now();
    return;
  }
  if (showTimer === 0) {
    showTimer = window.setTimeout(() => {
      showTimer = 0;
      if (pending > 0) {
        visibleAt = performance.now();
        hide(false);
      }
    }, SKELETON_DELAY);
  }
}
function endHold() {
  pending = Math.max(0, pending - 1);
  if (pending > 0) return;
  // 같은 커밋 안에서 한 요청이 끝나고 다음 요청이 시작되는 이어짐(위치 → 데이터 · 처음 모습 → 데이터)은 한 판으로 본다 — 효과가 다 돈 뒤에 판을 닫는다
  queueMicrotask(() => {
    if (pending > 0) return;
    window.clearTimeout(showTimer);
    showTimer = 0;
    visibleAt = 0;
    faded = false;
    hide(false);
  });
}
/** 요청 말고 기다리는 일(예: 현재 위치 찾기)도 로딩 한 판에 넣는다 — active 인 동안 뼈대 규칙(200ms · 300ms)이 이어진다 */
export function useHold(active: boolean) {
  useLayoutEffect(() => {
    if (!active) return;
    beginHold(false);
    return endHold;
  }, [active]);
}

/** 앱을 처음 그린 뒤 — 처음 받는 요청이 없으면 숨김 속성을 끈다 (index.html 이 켜 둔 것) */
export function settleSkeletonWait() {
  if (pending === 0) hide(false);
}

/** 본문 d3 페이드를 한 번 건다 — 처음 받은 본문이 나타날 때 */
export function fadeBody() {
  root().setAttribute("data-body-fade", "");
  window.setTimeout(() => root().removeAttribute("data-body-fade"), 200);
}

/** 이번 화면에서 처음 받는 중에만 뼈대 규칙을 건다. 다시 받을 때(reload · 되돌리기)는 지금 화면을 그대로 둔다 */
export function useRemote<T>(url: string | null, reload: number | string = 0, opts: { init?: boolean; swapWhen?: (prev: T, next: T) => boolean } = {}): Remote<T> {
  const isInit = Boolean(opts.init);
  const [state, setState] = useState<Remote<T>>(() => {
    // 이동을 정하는 순간 미리 불러 둔 처음 모습이 이미 와 있으면 첫 프레임부터 그린다 (rv-r2-22)
    const pre = isInit && url ? peekPrefetched(url) : undefined;
    return pre?.done ? { status: "ready", data: pre.data as T } : { status: "loading" };
  });
  const last = useRef<string | null>(null);
  const shown = useRef(state);
  shown.current = state;
  const [epoch, setEpoch] = useState(screenEpoch());
  useEffect(() => subscribeScreen(() => setEpoch(screenEpoch())), []);
  // 첫 그리기 전에 뼈대 숨김을 켠다 (useLayoutEffect) — 한 프레임 보였다 사라지지 않게 (rv-r2-03)
  useLayoutEffect(() => {
    if (url === null) return;
    let alive = true;
    // 「처음 받는 중」은 첫 응답이 자리 잡을 때까지 이어진다 — 개발 서버가 효과를 두 번 돌려도(StrictMode) 두 번째가 뼈대 규칙을 건너뛰지 않게 (rv-r2-03)
    const first = last.current !== url;
    const pre = first && isInit ? peekPrefetched(url) : undefined;
    let held = false;
    const release = () => {
      if (held) {
        held = false;
        endHold();
      }
    };
    let seeded = false;
    if (first && pre?.done) {
      seeded = true;
      last.current = url;
      lastData.set(url, pre.data);
      setState({ status: "ready", data: pre.data as T });
    } else if (first && lastData.has(url) && poppingToScrolled()) {
      setState({ status: "ready", data: lastData.get(url) as T });
    } else if (first) {
      setState({ status: "loading" });
      held = true;
      beginHold(isInit);
    }
    const settle = (next: Remote<T>) => {
      if (!alive) return;
      const finish = () => {
        if (!alive) return;
        // 본문을 먼저 그린 뒤 뼈대 규칙을 푼다 — 뼈대가 본문 앞에서 한 프레임 비치지 않게
        const fade = first && !isInit && held && !faded;
        if (fade) faded = true;
        last.current = url;
        const prev = shown.current;
        // 같은 화면에서 다시 받은 값이 화면 덩어리를 바꿀 때(식당 없이 두기 · 되돌리기)는 바뀐 덩어리를 앞 · 뒤 겹쳐 d3 로, 하단 바 높이는 d4 로 바꾼다 (6-7 ③ · rv-r2-23)
        if (!first && opts.swapWhen && prev.status === "ready" && next.status === "ready" && opts.swapWhen(prev.data, next.data)) crossfade(() => setState(next), "bar");
        else flushSync(() => setState(next));
        if (fade) fadeBody();
        release();
      };
      const rest = !isInit && held && visibleAt > 0 ? SKELETON_MIN - (performance.now() - visibleAt) : 0;
      if (rest > 0) window.setTimeout(finish, rest);
      else finish();
    };
    if (!seeded) {
      (first && pre ? (pre.promise as Promise<T>) : api<T>(url))
        .then((data) => {
          lastData.set(url, data);
          settle({ status: "ready", data });
        })
        .catch((e: unknown) => settle({ status: e instanceof ApiError && e.status === 404 ? "missing" : "failed" }));
    }
    return () => {
      alive = false;
      release();
    };
  }, [url, reload, epoch]);
  return state;
}

/** 화면의 처음 모습(몇째 장 · 고치는 중 …)을 응답으로 받는다 — /api/ui/{screen} */
export function useUiInit<T extends Record<string, unknown>>(screen: string): Remote<T> {
  return useRemote<T>(`/api/ui/${screen}`, 0, { init: true });
}

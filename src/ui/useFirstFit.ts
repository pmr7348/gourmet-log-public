import { useLayoutEffect, useRef } from "react";

/** 배치를 다시 재야 할 때 알리는 이름 — 안쪽 부품이 스스로 줄 수를 바꾼 뒤 보낸다 (30-8 「자세히」 자리) */
export const FIT_CHANGE = "harness:fit-change";

/** 본문 스크롤 영역에서 넘치는 높이 — 하단 바가 있는 틀은 본문이, 그 밖은 문서가 스크롤한다 */
export function overflowOf(frame: HTMLElement): number {
  const body = frame.querySelector<HTMLElement>(":scope > .app-frame__body");
  const scroller = body && getComputedStyle(body).overflowY === "auto" ? body : document.documentElement;
  return scroller.scrollHeight - scroller.clientHeight;
}

/** 한 단계씩 건다 — from 단계부터, 넘치지 않을 때까지. 건 단계를 돌려준다 */
export function fitSteps(el: HTMLElement, steps: number, from: number, apply: ((el: HTMLElement, step: number) => void) | undefined, overflow: (next: number) => number): number {
  const set = (s: number) => {
    if (s === 0) delete el.dataset.fit;
    else el.dataset.fit = Array.from({ length: s }, (_, i) => i + 1).join(" ");
    apply?.(el, s);
  };
  let step = Math.min(from, steps);
  set(step);
  while (step < steps && overflow(step + 1) > 1) set(++step);
  return step;
}

type Options = {
  enabled: boolean | ((frame: HTMLElement) => boolean);
  /** 잴 화면 틀 */
  frame: () => HTMLElement | null;
  /** 줄이는 단계 수 — data-fit 이 1 … steps */
  steps: number;
  /** 단계를 건 뒤 값으로 정해야 하는 것이 있을 때 (사진 높이) */
  apply?: (frame: HTMLElement, step: number) => void;
  /** 이 틀에서 쓰는 마지막 단계 (없으면 steps) */
  limit?: (frame: HTMLElement) => number;
  /** 다음 단계를 걸지 정하는 넘침 — 단계마다 재는 대상이 다를 때 (없으면 틀 전체) */
  overflow?: (frame: HTMLElement, next: number) => number;
  /** 단계를 다 정한 뒤 — 잴 때마다 다시 부른다 (단계를 거는 apply 가 값을 지우므로) */
  after?: (frame: HTMLElement) => void;
  /** 바뀌면 처음부터 다시 잰다 (띠 상태 등). 창 크기가 바뀔 때도 처음부터 */
  resetKey?: string;
};

/**
 * 첫 화면에 다 들지 않을 때만 한 단계씩 줄인다 (design-rules 30-7 · 30-10). 실제로 재서 정하고 첫 그리기 전에 끝낸다.
 * 한 번 줄인 것은 같은 방문 중에 다시 키우지 않는다. 「자세히」를 펼쳐 넘치는 것은 재지 않는다.
 */
export function useFirstFit({ enabled, frame, steps, apply, limit, overflow, after, resetKey = "" }: Options) {
  const step = useRef(0);
  const key = useRef(resetKey);
  const opts = useRef({ enabled, frame, steps, apply, limit, overflow, after });
  opts.current = { enabled, frame, steps, apply, limit, overflow, after };

  const run = useRef(() => {
    const o = opts.current;
    const el = o.frame();
    if (!el) return;
    if (!(typeof o.enabled === "function" ? o.enabled(el) : o.enabled)) {
      // 같은 틀이 다른 갈래로 바뀌면 줄인 것을 모두 되돌린다
      delete el.dataset.fit;
      delete el.dataset.fitWait;
      o.apply?.(el, 0);
      return;
    }
    if (el.querySelector('[aria-expanded="true"]')) return;
    if (document.fonts.status === "loaded") delete el.dataset.fitWait;
    else el.dataset.fitWait = "";
    step.current = fitSteps(el, o.limit?.(el) ?? o.steps, step.current, o.apply, (next) => o.overflow?.(el, next) ?? overflowOf(el));
    o.after?.(el);
  }).current;

  useLayoutEffect(() => {
    if (key.current !== resetKey) {
      key.current = resetKey;
      step.current = 0;
    }
    run();
  });

  useLayoutEffect(() => {
    const again = () => {
      step.current = 0;
      run();
    };
    window.addEventListener("resize", again);
    window.addEventListener(FIT_CHANGE, run);
    let alive = true;
    void document.fonts.ready.then(() => alive && again());
    return () => {
      alive = false;
      window.removeEventListener("resize", again);
      window.removeEventListener(FIT_CHANGE, run);
    };
  }, [run]);
}

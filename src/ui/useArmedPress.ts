import { useLayoutEffect, useRef } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { tokenMs } from "../lib/tokenMs.ts";

/** 버튼이 보인 뒤 0.3초(--seed-duration-d6) 안에 시작한 누름(손가락 · 키)은 나중에 떼어도 받지 않는다 (design-rules 30-2) */
export function useArmedPress(visible: boolean) {
  const armedAt = useRef(0);
  const startedAt = useRef<number | null>(null);
  useLayoutEffect(() => {
    if (visible) armedAt.current = performance.now() + tokenMs("--seed-duration-d6");
    startedAt.current = null;
  }, [visible]);
  const begin = () => {
    startedAt.current = performance.now();
  };
  return {
    handlers: (run: () => void) => ({
      onPointerDown: (_e: PointerEvent) => begin(),
      onKeyDown: (e: KeyboardEvent) => {
        if (!e.repeat) begin();
      },
      onClick: () => {
        const at = startedAt.current ?? performance.now();
        startedAt.current = null;
        if (at >= armedAt.current) run();
      },
    }),
  };
}

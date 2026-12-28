import { useLayoutEffect, useRef } from "react";
import type { RefObject } from "react";
import { OB_FIT } from "../../components/custom/JournalSheet/index.tsx";

/**
 * 온보딩 낮은 화면 (design-rules 30-1 · 30-4) — 세 쪽 중 하나라도 가운데가 넘칠 때만.
 * 쪽마다 (그 쪽의 점 줄 위까지의 높이 − 그 쪽 글 높이)를 재고 가장 작은 값을 세 쪽 그림 틀에 쓴다.
 * 모자라면 ① 틀 최소(x16×2.5) ② 글 간격 x2 ③ 세 쪽 그림 생략 ④ 가운데 스크롤. 첫 그리기 전에 정하고 창 크기 · 글꼴이 바뀔 때만 다시 잰다.
 */
export function useLowScreen(anchor: RefObject<HTMLElement | null>, resetKey: unknown, page: number) {
  const stage = useRef<number | null>(null);
  /** 그림을 뺀 때 글 묶음의 위 여백 */
  const gap = useRef(0);
  // 쪽을 넘기면 가운데가 새로 그려진다 — 정해 둔 틀 높이를 그리기 전에 다시 적는다
  useLayoutEffect(() => {
    const el = anchor.current?.closest<HTMLElement>(".ob-frame")?.querySelector<HTMLElement>(".ob-stage");
    if (!el || stage.current === null) return;
    el.style.height = `${stage.current}px`;
    const text = el.parentElement?.querySelector<HTMLElement>(".ob-text");
    if (text && gap.current) text.style.marginTop = `${gap.current}px`;
    window.dispatchEvent(new Event(OB_FIT));
  }, [anchor, page]);

  useLayoutEffect(() => {
    const frame = anchor.current?.closest<HTMLElement>(".ob-frame");
    if (!frame) return;
    const one = <T extends HTMLElement>(s: string) => frame.querySelector<T>(s)!;
    const measure = () => {
      delete frame.dataset.low;
      delete frame.dataset.measure;
      stage.current = null;
      gap.current = 0;
      one(".ob-stage").style.height = "";
      one(".ob-text").style.marginTop = "";
      window.dispatchEvent(new Event(OB_FIT));
      const mid = one(".ob-mid");
      if (mid.scrollHeight - mid.clientHeight <= 1) return;

      const bottom = one(".ob-bottom");
      const full = one(".ob-bottom > .ob-stack__item[aria-hidden]:not(.ob-size12)").offsetHeight;
      const short = one(".ob-size12").offsetHeight;
      const style = getComputedStyle(bottom);
      const pad = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
      // 점 줄 위까지의 높이 — 1 · 2쪽과 3쪽이 다르다. 아래 묶음의 위 여백은 남는다
      const total = mid.clientHeight + bottom.offsetHeight - pad;
      const rooms = [total - short, total - short, total - full];
      const x16 = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--seed-dimension-x16")) || 0;
      const stageHeight = () => {
        const text = one(".ob-text");
        const style = getComputedStyle(text);
        const own = parseFloat(style.paddingTop) + parseFloat(style.paddingBottom);
        const items = Array.from(text.children) as HTMLElement[];
        return Math.floor(Math.min(x16 * 7, ...items.map((item, i) => rooms[i] - own - item.offsetHeight)));
      };
      const apply = (level: "1" | "2" | "3", height: number) => {
        frame.dataset.low = level;
        stage.current = Math.max(0, height);
        one(".ob-stage").style.height = `${stage.current}px`;
        window.dispatchEvent(new Event(OB_FIT));
      };
      // 2쪽 그림이 틀 안에 온전히 서는가 (30-4 ①~④ 뒤에도)
      const inputsFit = () => {
        const sheet = frame.querySelector<HTMLElement>(".ob-stage .js--inputs .js-sheet");
        const flow = sheet?.querySelector<HTMLElement>(".js-flow");
        if (!sheet || !flow) return true;
        const pad = parseFloat(getComputedStyle(flow).paddingTop) * 2;
        if (sheet.clientHeight <= 0) return false;
        return Math.max(...Array.from(flow.querySelectorAll<HTMLElement>(".js-col"), (c) => c.offsetHeight)) + pad <= sheet.clientHeight;
      };
      const floor = Math.ceil(x16 * 2.5);
      // 재는 동안은 세 쪽 글이 모두 자리를 가진다
      frame.dataset.measure = "";
      frame.dataset.low = "1";
      // 틀이 바닥보다 낮거나 2쪽 그림이 들지 않으면 글 간격을 줄여(②) 다시 재고 2쪽을 다시 맞춘 뒤에야 그림을 뺀다
      for (const level of ["1", "2"] as const) {
        frame.dataset.low = level;
        const height = stageHeight();
        if (height < floor) continue;
        apply(level, height);
        if (inputsFit()) {
          delete frame.dataset.measure;
          return;
        }
      }
      apply("3", 0);
      // 그림이 빠진 글 묶음은 가운데 영역의 세로 가운데 — 위 여백은 세 쪽 중 가장 작은 값 하나(제목 y 가 같게)
      const text = one(".ob-text");
      const style3 = getComputedStyle(text);
      const own = parseFloat(style3.paddingTop) + parseFloat(style3.paddingBottom);
      const items = Array.from(text.children) as HTMLElement[];
      gap.current = Math.max(0, Math.floor(Math.min(...items.map((item, i) => (rooms[i] - own - item.offsetHeight) / 2))));
      text.style.marginTop = `${gap.current}px`;
      delete frame.dataset.measure;
    };
    measure();
    window.addEventListener("resize", measure);
    let alive = true;
    if (document.fonts.status !== "loaded") {
      frame.dataset.fitWait = "";
      void document.fonts.ready.then(() => {
        if (!alive) return;
        delete frame.dataset.fitWait;
        measure();
      });
    }
    return () => {
      alive = false;
      window.removeEventListener("resize", measure);
    };
  }, [anchor, resetKey]);
}

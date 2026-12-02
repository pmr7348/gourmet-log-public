import { flushSync } from "react-dom";

type Doc = Document & { startViewTransition?: (cb: () => void | Promise<void>) => { finished: Promise<void> } };

/** 한 화면 안 본문 교체 — 지난 모습을 남겨 둔 채 d3 로 겹쳐 바꾼다(움직임 줄이기는 d2). 빈 프레임이 끼지 않는다 (6-7 · rv-r2-26).
 *  View Transition 이 없으면 그냥 바꾼다. */
export function crossfade(update: () => void, kind: "swap" | "page" | "bar" = "swap") {
  const doc = document as Doc;
  const el = document.documentElement;
  if (!doc.startViewTransition || el.hasAttribute("data-nav")) {
    update();
    return;
  }
  el.setAttribute("data-nav", "replace");
  // 소개 쪽 넘김은 들어오는 쪽이 d5 · enter, 나가는 쪽 d3 (6-12 · rv-r2-62) — CSS 가 data-vt="page" 로 가른다
  if (kind === "page") el.setAttribute("data-vt", "page");
  // 하단 바 높이가 바뀌는 교체는 바에 이름을 붙여 높이를 d4 · exit 로 접고 펼친다 — 메뉴 구역 · 토스트가 한 프레임에 옮겨 가지 않게 (6-7 ③ · rv-r2-23)
  const bars = kind === "bar" ? document.querySelectorAll<HTMLElement>(".bottom-bar") : [];
  if (bars.length === 1) {
    el.setAttribute("data-vt", "bar");
    bars[0].style.setProperty("view-transition-name", "vt-bottom-bar");
  }
  const tr = doc.startViewTransition(() => {
    flushSync(update);
  });
  const tt = tr as unknown as { ready?: Promise<void>; updateCallbackDone?: Promise<void> };
  tt.ready?.catch(() => undefined);
  tt.updateCallbackDone?.catch(() => undefined);
  void tr.finished.catch(() => undefined).then(() => {
    el.removeAttribute("data-nav");
    el.removeAttribute("data-vt");
    bars.forEach((b) => b.style.removeProperty("view-transition-name"));
  });
}

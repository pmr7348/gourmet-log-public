import { useEffect } from "react";
import type { RefObject } from "react";
import { dim } from "./kakaoMap.ts";

/**
 * 홈 하단 버튼 바 스크롤 숨김 (design-rules 28절). 판정은 body 스크롤 위치(scrollTop)의 변화로만 한다.
 * 거리는 SEED 토큰에서 읽고(64 = x16 · 12 = x3 · 끝 = x4), 시간(ms)은 판정 값이라 이 모듈 한 곳에 둔다.
 */
export const BAR_HIDE = {
  /** 아래로 누적 이만큼 내리면 숨는다 */
  downToken: "x16",
  /** 위로 이만큼 올리면 보인다(미만은 무시) */
  upToken: "x3",
  /** 맨 끝으로 보는 여유 */
  endToken: "x4",
  /** 스크롤이 끝난 뒤 이만큼 조용하면 다시 보인다 */
  settleMs: 700,
  /** scrollend 가 없는 브라우저의 「스크롤 끝」 판정 */
  debounceMs: 100,
} as const;

// ── 토스트가 떠 있는 동안 판정을 멈춘다 (28-5) ─────────────────────────────
let holdUntil = 0;
let holdTimer: number | null = null;
const holdListeners = new Set<(on: boolean) => void>();
const isHeld = () => performance.now() < holdUntil;

/** 토스트를 세우기 시작할 때 부른다 — 나타남 · 머무는 시간 · 사라짐(d2)까지 판정을 멈춘다 */
export function holdBarForToast(ms: number) {
  holdUntil = Math.max(holdUntil, performance.now() + ms);
  holdListeners.forEach((l) => l(true));
  if (holdTimer !== null) window.clearTimeout(holdTimer);
  holdTimer = window.setTimeout(() => {
    holdTimer = null;
    holdListeners.forEach((l) => l(false));
  }, holdUntil - performance.now() + 20);
}

// ── 숨어 있는 바를 먼저 올린다 (토스트보다 앞) ─────────────────────────────
let activeShow: (() => Promise<void>) | null = null;

/** 숨은 바가 있으면 올리고 올라온 다음 프레임에 run 을 부른다. 숨은 바가 없으면 바로 부른다 */
export function afterBarShown(run: () => void) {
  if (!activeShow) return run();
  const bar = document.querySelector<HTMLElement>(".bottom-bar[data-autohide][data-hidden]");
  if (!bar) return run();
  void activeShow().then(() => window.requestAnimationFrame(run));
}

/** 바의 레이아웃 윗면 보정값 — 숨김 transform 만큼 되돌려 토스트가 바 높이 기준 자리에 서게 한다 */
export function barShiftY(el: HTMLElement): number {
  if (!el.hasAttribute("data-autohide")) return 0;
  const m = getComputedStyle(el).transform;
  if (!m || m === "none") return 0;
  return new DOMMatrixReadOnly(m).m42;
}

type Opts = {
  barRef: RefObject<HTMLElement | null>;
  /** 목록이 그려진 상태에서만 판정한다 */
  enabled: boolean;
  /** 시트 · 확인 창이 열린 동안 — 닫히면 보인 상태로 시작 */
  paused: boolean;
  /** 보기가 바뀌면(전체 ↔ 식당 미정) 보인 상태로 시작 */
  resetKey: string;
  /** ?state=scrolled-down — 정해진 자리까지 내려 숨긴 채 판정을 멈춘다 (캡처용 주소 · 앱 흐름에는 없다) */
  frozen: boolean;
};

export function useBarAutoHide({ barRef, enabled, paused, resetKey, frozen }: Opts) {
  useEffect(() => {
    const bar = barRef.current;
    const scroller = bar?.parentElement?.querySelector<HTMLElement>(":scope > .app-frame__body") ?? null;
    const frame = bar?.parentElement ?? null;
    // 시트 · 확인 창이 열린 동안은 판정하지 않고(보인 상태), 닫히면 보인 상태 · 누적 0 으로 다시 시작한다
    if (!bar || !scroller || !frame || !enabled || paused) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const DOWN = dim(BAR_HIDE.downToken);
    const UP = dim(BAR_HIDE.upToken);
    const END = dim(BAR_HIDE.endToken);
    const canScrollEnd = "onscrollend" in window;

    let hidden = false;
    let down = 0; // 보인 뒤 아래로 쌓은 양
    let up = 0; // 아래로 간 뒤 이어서 올린 양
    let last = scroller.scrollTop;
    let touching = false;
    let focused = false;
    let ready = false; // 되살린 스크롤 위치가 자리 잡은 뒤부터 센다
    let settleTimer: number | null = null;
    let debTimer: number | null = null;
    const clearTimers = () => {
      if (settleTimer !== null) window.clearTimeout(settleTimer);
      if (debTimer !== null) window.clearTimeout(debTimer);
      settleTimer = debTimer = null;
    };
    const off = () => mq.matches || isHeld() || focused;

    const setHidden = (h: boolean) => {
      if (h === hidden) return;
      hidden = h;
      if (h) bar.setAttribute("data-hidden", "");
      else bar.removeAttribute("data-hidden");
    };
    const show = () => {
      clearTimers();
      down = 0;
      up = 0;
      last = scroller.scrollTop;
      setHidden(false);
    };
    const hide = () => {
      down = 0;
      up = 0;
      setHidden(true);
    };
    const startSettle = () => {
      clearTimers();
      if (!hidden || touching || off()) return;
      settleTimer = window.setTimeout(() => {
        settleTimer = null;
        if (!touching && !off()) show();
      }, BAR_HIDE.settleMs);
    };
    const armDebounce = () => {
      if (debTimer !== null) window.clearTimeout(debTimer);
      debTimer = window.setTimeout(() => {
        debTimer = null;
        startSettle();
      }, BAR_HIDE.debounceMs);
    };

    const alwaysShown = () => {
      const top = scroller.scrollTop;
      const room = scroller.scrollHeight - scroller.clientHeight;
      return top <= 0 || top + scroller.clientHeight >= scroller.scrollHeight - END || room < DOWN + bar.offsetHeight;
    };

    const onScroll = () => {
      const top = scroller.scrollTop;
      const delta = top - last;
      last = top;
      if (!ready) return;
      if (settleTimer !== null) {
        window.clearTimeout(settleTimer);
        settleTimer = null;
      }
      if (off()) {
        down = 0;
        up = 0;
        return;
      }
      if (alwaysShown()) {
        show();
        return;
      }
      if (delta > 0) {
        up = 0;
        down += delta;
        if (!hidden && down >= DOWN) hide();
      } else if (delta < 0) {
        up += -delta;
        if (up >= UP) {
          show();
          return;
        }
      }
      if (hidden) {
        if (canScrollEnd) {
          /* scrollend 가 오면 시작 */
        } else armDebounce();
      }
    };
    const onScrollEnd = () => {
      if (ready && hidden) startSettle();
    };
    const onTouchStart = () => {
      touching = true;
      clearTimers();
    };
    const onTouchEnd = () => {
      touching = false;
      // 손을 뗀 뒤에도 관성이 남는다 — 스크롤이 100ms 없을 때에야 끝으로 본다
      if (hidden) armDebounce();
    };
    const onFocusIn = () => {
      focused = true;
      show();
    };
    const onFocusOut = (e: FocusEvent) => {
      if (e.relatedTarget instanceof Node && bar.contains(e.relatedTarget)) return;
      focused = false;
      show();
    };
    const onMq = () => show();
    const onToastHold = (on: boolean) => {
      if (on) clearTimers();
      else show();
    };

    // 시작 — 보인 상태 · 누적 0 · 복원이 끝난 다음 프레임부터 센다
    setHidden(false);
    frame.setAttribute("data-autohide-frame", "");
    bar.setAttribute("data-autohide", "");
    let r1 = 0;
    let r2 = 0;
    let cleanupFrozen: (() => void) | null = null;

    if (frozen && !mq.matches) {
      // 캡처용 — 다섯 번째 카드가 머리 아래에 오는 자리까지 내려 숨기고 판정을 멈춘다
      const place = () => {
        const cards = scroller.querySelectorAll<HTMLElement>('[data-testid^="visit-"]');
        const card = cards[4] ?? cards[cards.length - 1];
        const head = scroller.querySelector<HTMLElement>(".screen-top-bar");
        if (!card || !head) return;
        scroller.scrollTop += card.getBoundingClientRect().top - head.getBoundingClientRect().bottom;
        last = scroller.scrollTop;
        down = 0;
        setHidden(true);
      };
      r1 = window.requestAnimationFrame(() => {
        place();
        r2 = window.requestAnimationFrame(place);
      });
      const fontTimer = window.setTimeout(place, 400);
      cleanupFrozen = () => window.clearTimeout(fontTimer);
    } else {
      r1 = window.requestAnimationFrame(() => {
        r2 = window.requestAnimationFrame(() => {
          last = scroller.scrollTop;
          ready = true;
        });
      });
      scroller.addEventListener("scroll", onScroll, { passive: true });
      scroller.addEventListener("scrollend", onScrollEnd);
      scroller.addEventListener("touchstart", onTouchStart, { passive: true });
      scroller.addEventListener("touchend", onTouchEnd, { passive: true });
      scroller.addEventListener("touchcancel", onTouchEnd, { passive: true });
      bar.addEventListener("focusin", onFocusIn);
      bar.addEventListener("focusout", onFocusOut);
      mq.addEventListener("change", onMq);
      holdListeners.add(onToastHold);
      activeShow = () =>
        new Promise<void>((resolve) => {
          show();
          let done = false;
          const fin = () => {
            if (done) return;
            done = true;
            bar.removeEventListener("transitionend", fin);
            resolve();
          };
          bar.addEventListener("transitionend", fin);
          window.setTimeout(fin, 320);
        });
    }

    return () => {
      window.cancelAnimationFrame(r1);
      window.cancelAnimationFrame(r2);
      cleanupFrozen?.();
      clearTimers();
      scroller.removeEventListener("scroll", onScroll);
      scroller.removeEventListener("scrollend", onScrollEnd);
      scroller.removeEventListener("touchstart", onTouchStart);
      scroller.removeEventListener("touchend", onTouchEnd);
      scroller.removeEventListener("touchcancel", onTouchEnd);
      bar.removeEventListener("focusin", onFocusIn);
      bar.removeEventListener("focusout", onFocusOut);
      mq.removeEventListener("change", onMq);
      holdListeners.delete(onToastHold);
      activeShow = null;
      bar.removeAttribute("data-hidden");
      bar.removeAttribute("data-autohide");
      frame.removeAttribute("data-autohide-frame");
    };
  }, [barRef, enabled, paused, frozen, resetKey]);
}

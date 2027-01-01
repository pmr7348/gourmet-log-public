import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { flushSync } from "react-dom";
import type { MouseEvent, ReactNode } from "react";
import { attachNote } from "./attachNote.ts";
import { firstSave } from "./firstSave.ts";
import { prefetchUi, waitPrefetched } from "./prefetch.ts";

export type Loc = { screen: string; id?: string; state: string; key: string; search: string };

export function parseHref(pathname: string, search: string): Loc {
  const parts = pathname.split("/").filter(Boolean);
  const screen = parts[0] ?? "onboarding";
  const id = parts[1] ? decodeURIComponent(parts[1]) : undefined;
  const state = new URLSearchParams(search).get("state") ?? "default";
  return { screen, id, state, key: pathname + search, search };
}

/** 이동하기 전에 그 주소의 msw 시나리오를 거는 훅 (개발 · 캡처 모드에서 main.tsx 가 등록) */
type Before = (screen: string, state: string, explicit: boolean) => Promise<void>;
let before: Before | null = null;
export function setBeforeNavigate(fn: Before) {
  before = fn;
}

/** 마지막 이동의 종류 — 이력 동작이 정한다 (push 들어가기 · pop 돌아가기 · replace 바꿔치기, 6-4) */
let navKind: "push" | "pop" | "replace" = "replace";
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

// ── 앱 안 이력 (flows.md 「화면 이력 규칙」) ───────────────────────────
// history.state.i 에 이력 칸 번호를 싣고, stack[i] 에 그 칸의 주소를 둔다. 새로고침하면 앞 칸은 모른다(undefined).
const stack: (Loc | undefined)[] = [];
let cur = 0;
(() => {
  const st = window.history.state as { i?: number } | null;
  cur = typeof st?.i === "number" ? st.i : 0;
  stack[cur] = parseHref(window.location.pathname, window.location.search);
  window.history.replaceState({ ...(st ?? {}), i: cur }, "");
})();

// 이력 칸마다 스크롤을 저장해 돌아가기 첫 프레임부터 복원한다 (6-7 ① · rv-r2-51)
// 스크롤하는 곳은 화면마다 다르다 — 본문 칸(.app-frame__body)이 스크롤하면 그것, 아니면 문서 (gx-06)
const scrolls = new Map<number, number>();
if ("scrollRestoration" in window.history) window.history.scrollRestoration = "manual";
const scrollBox = () => Array.from(document.querySelectorAll<HTMLElement>(".app-frame__body")).find((e) => getComputedStyle(e).overflowY === "auto");
const scrollPos = () => scrollBox()?.scrollTop ?? window.scrollY;
/** 돌아가는 칸에 저장된 스크롤이 있나 — 있으면 본문을 첫 프레임부터 그려야 그 자리로 갈 수 있다 */
export const poppingToScrolled = () => navKind === "pop" && (scrolls.get(cur) ?? 0) > 0;
/** 저장한 자리로 옮긴다. 내용이 모자라 끝에서 멈췄으면 false */
function putScroll(y: number) {
  const box = scrollBox();
  if (!box) {
    window.scrollTo(0, y);
    return window.scrollY >= y - 1;
  }
  window.scrollTo(0, 0);
  box.scrollTop = y;
  return box.scrollTop >= y - 1;
}
const USER_SCROLLS = ["wheel", "touchstart", "pointerdown", "keydown"] as const;
let stopRestore = () => {};
function restoreScroll() {
  stopRestore();
  const y = scrolls.get(cur) ?? 0;
  if (putScroll(y)) return;
  // 본문이 늦게 그려지면(데이터 받는 중) 높이가 차는 첫 프레임에 맞춘다 — 사용자가 먼저 손대면 그만둔다.
  // 그 사이 목록이 줄었으면 800ms 뒤에는 끝에서 멈춘 채로 둔다
  const t0 = performance.now();
  const key = cur;
  let raf = 0;
  const stop = () => {
    window.cancelAnimationFrame(raf);
    USER_SCROLLS.forEach((n) => window.removeEventListener(n, stop, true));
  };
  const step = () => {
    if (key !== cur || putScroll(y) || performance.now() - t0 > 800) stop();
    else raf = window.requestAnimationFrame(step);
  };
  USER_SCROLLS.forEach((n) => window.addEventListener(n, stop, { capture: true, passive: true }));
  stopRestore = stop;
  raf = window.requestAnimationFrame(step);
}

/** 지금 이력 칸 번호(앱 첫 칸 = 0) */
export const historyDepth = () => cur;
const stackAt = (i: number) => stack[i];
/** 바로 앞 칸의 주소 (모르면 undefined) */
export const prevLoc = () => (cur > 0 ? stackAt(cur - 1) : undefined);

/**
 * 지금 화면 아래에 한 칸을 깐다 — 바깥 화면을 다녀와 앱 안의 앞 칸이 없을 때, 뒤로 가기가 바깥이 아니라 그 화면으로 가게 한다 (F3-i · pc-259).
 * 앞 칸이 이미 있으면 아무것도 하지 않는다. 브라우저에 따라 누름 없이 쌓은 칸은 건너뛸 수 있다
 */
export function putUnder(path: string) {
  if (cur !== 0) return;
  const here = window.location.pathname + window.location.search;
  const top = parseHref(window.location.pathname, window.location.search);
  window.history.replaceState({ i: 0 }, "", path);
  stack[0] = parseHref(path, "");
  cur = 1;
  window.history.pushState({ i: cur }, "", here);
  stack[cur] = top;
}

/** 같은 주소의 화면을 다시 불러온다 (되돌리기로 데이터가 바뀐 뒤) */
let epoch = 0;
export const screenEpoch = () => epoch;
export function refreshScreen() {
  epoch += 1;
  screenListeners.forEach((l) => l());
}
/** 같은 화면의 데이터만 다시 받게 알린다 — 화면을 다시 그리지 않는다 (6-7 제자리 갱신) */
const screenListeners = new Set<() => void>();
export function subscribeScreen(fn: () => void) {
  screenListeners.add(fn);
  return () => {
    screenListeners.delete(fn);
  };
}

// ── 창(시트)의 뒤로 가기 (flows F29-b) ─────────────────────────────
// 창이 열려 있는 동안 같은 주소의 이력 한 칸을 쌓는다. 그 칸이 빠지는 뒤로 가기는 이탈 막기보다 먼저 창 닫기가 되고,
// 다른 방법으로 닫으면 그 칸을 걷는다. 앞으로 가기로 그 칸에 닿으면 곧바로 되돌린다(창은 다시 열리지 않는다)
type SheetState = { i?: number; sheet?: number } | null;
let held: { id: number; close: () => void } | null = null;
let heldSeq = 0;
// 창을 연 채 새로 고쳤으면 남은 창 칸에서 물러난다. 표시는 그대로 둔다 — 앞으로 가기로 다시 닿으면 아래 onPop 이 곧바로 되돌린다
if ((window.history.state as SheetState)?.sheet !== undefined) window.history.back();
/** 우리가 칸을 걷는 중 — 그 popstate 는 이동이 아니다 */
let retreating: Promise<void> | null = null;
let retreated = () => {};
function retreat() {
  retreating = new Promise((resolve) => (retreated = resolve));
  window.history.back();
}
/** 창을 열 때 부른다. 돌려준 함수는 뒤로 가기가 아닌 방법으로 닫을 때(화면에서 사라질 때 포함) 부른다 */
export function holdBack(close: () => void) {
  const mine = { id: ++heldSeq, close };
  held = mine;
  const push = () => {
    if (held === mine) window.history.pushState({ i: cur, sheet: mine.id }, "");
  };
  if (retreating) void retreating.then(push);
  else push();
  return () => {
    if (held !== mine) return;
    held = null;
    if ((window.history.state as SheetState)?.sheet === mine.id) retreat();
  };
}
/** 열린 창이 있으면 닫고 그 칸이 빠질 때까지 기다린다 — 다른 곳으로 옮기기 전에 */
async function dropSheet() {
  if (held) {
    const { close } = held;
    held = null;
    close();
    if ((window.history.state as SheetState)?.sheet !== undefined) retreat();
  }
  if (retreating) await retreating;
}

// ── 미저장 이탈 막기 (Q-021) — 브라우저·제스처 뒤로 가기도 상단 <와 같은 확인을 거친다 ─────────
let blocker: (() => void) | null = null;
let skipPops = 0;
/** 막는 동안 호출된다 — 뒤로 가기(popstate)가 오면 이동을 되돌리고 fn 을 부른다. null 이면 풀기 */
export function setBlocker(fn: (() => void) | null) {
  blocker = fn;
}
/** 막기를 풀고 한 칸 뒤로 */
export function leaveBlocked() {
  blocker = null;
  goBack();
}

/** 앱 안 이동 — ?state= 를 붙이지 않는다 (정상 흐름은 기본 시나리오) */
export async function navigate(to: string, opts: { replace?: boolean; rewound?: boolean } = {}) {
  const url = new URL(to, window.location.origin);
  const next = parseHref(url.pathname, url.search);
  // 첫 기록 저장 안내는 그 방문 상세에서만 — 다른 화면으로 가면 사라진다
  if (firstSave.visitId && !(next.screen === "visit-detail" && next.id === firstSave.visitId)) firstSave.visitId = null;
  if (attachNote.visitId && !(next.screen === "visit-detail" && next.id === attachNote.visitId)) attachNote.visitId = null;
  if (held || retreating) await dropSheet();
  if (before) await before(next.screen, next.state, new URLSearchParams(url.search).has("state"));
  stopRestore();
  navKind = opts.replace ? "replace" : "push";
  // 이력을 되감은 뒤의 이동은 저장하지 않는다 — 지금 문서는 떠나온 칸의 것이라, 적으면 되감은 칸의 자리를 덮는다
  if (!opts.rewound) scrolls.set(cur, scrollPos());
  if (opts.replace) {
    window.history.replaceState({ i: cur }, "", url.pathname + url.search);
    stack[cur] = next;
  } else {
    cur += 1;
    stack.length = cur;
    window.history.pushState({ i: cur }, "", url.pathname + url.search);
    stack[cur] = next;
  }
  // 주소가 바뀐 바로 지금, 도착 화면의 처음 모습을 미리 부른다 — 전환을 먼저 시작하고 데이터는 전환 중에 받는다 (6-4 · rv-r2-22)
  prefetchUi(next.screen);
  notify();
}

/** 한 칸 뒤로. 앞 칸이 없으면(주소로 바로 연 화면) fallback 을 replace 로 연다 (pc-50) */
export function goBack(fallback = "/home") {
  if (cur > 0) window.history.back();
  else void navigate(fallback, { replace: true });
}

/** 기록함(`/home`, 확인 필요 보기 제외) 칸까지 돌아가서 거기를 연다 — 못 찾으면 앱 첫 칸까지 돌아가 기록함으로 replace (F13 · Q-045 · pc-49) */
export function goToLibrary() {
  for (let j = cur - 1; j >= 0; j--) {
    const s = stackAt(j);
    if (!s) break;
    if (s.screen === "home" && !new URLSearchParams(s.search).has("view")) {
      window.history.go(j - cur);
      return;
    }
  }
  if (cur === 0) {
    void navigate("/home", { replace: true });
    return;
  }
  // 앞 칸에 기록함이 없다 — 앱 첫 칸까지 돌아간 뒤 그 칸을 기록함으로 바꾼다
  pendingReplace = "/home";
  window.history.go(-cur);
}
let pendingReplace: string | null = null;
/** 이력을 n 칸 되감은 뒤 그 칸 위에 새 칸을 쌓는다 (영수증 촬영의 이력 규칙 pc-55). 되감을 칸이 없으면(주소로 바로 연 화면) 그냥 쌓는다 */
let pendingPush: string | null = null;
export function rewindThenPush(n: number, to: string) {
  if (n <= 0 || cur < n) {
    void navigate(to);
    return;
  }
  pendingPush = to;
  window.history.go(-n);
}
/** 마지막 이동의 종류 (push · pop · replace) */
export const lastNavKind = () => navKind;

/** 이력에서 조건에 맞는 앞 칸까지 돌아간다 — 없으면 fallback 을 replace 로 연다 (식당을 정한 뒤 원래 방문 상세로 · pc-47) */
export function goBackTo(match: (l: Loc) => boolean, fallback: string) {
  for (let j = cur - 1; j >= 0; j--) {
    const s = stackAt(j);
    if (!s) break;
    if (match(s)) {
      window.history.go(j - cur);
      return;
    }
  }
  void navigate(fallback, { replace: true });
}

/** 상단 · 하단 바는 화면 전환 중 제자리에 둔다 — 바에 view-transition-name 을 따로 준다 (6-4 · rv-r2-29). 바가 하나일 때만(이름이 겹치면 전환이 취소된다) */
const BAR_NAMES: [string, string][] = [
  [".screen-top-bar", "vt-top-bar"],
  [".bottom-bar", "vt-bottom-bar"],
];
/** 바의 「종류」 — 모양이 같은 바끼리만 전환 중 제자리에 둔다 (rv-r2-46). 상단은 variant, 하단은 변형 클래스 + 버튼 수 */
function barSig(sel: string, el: HTMLElement) {
  return sel === ".screen-top-bar" ? `${el.dataset.variant}|${el.querySelector(".screen-top-bar__search") ? "s" : ""}` : `${el.className}|${el.querySelectorAll("button").length}`;
}
/** old: 떠나는 화면의 바에 이름을 먼저 준다. 도착 화면(new)에서는 종류가 같을 때만 이름을 주고, 다르면 떠나는 쪽 이름도 풀어 본문과 함께 움직이게 한다 */
const oldSigs = new Map<string, string>();
function nameBars(phase: "old" | "new") {
  for (const [sel, name] of BAR_NAMES) {
    const found = document.querySelectorAll<HTMLElement>(sel);
    if (found.length !== 1) continue;
    const sig = barSig(sel, found[0]);
    if (phase === "old") {
      oldSigs.set(sel, sig);
      found[0].style.setProperty("view-transition-name", name);
    } else if (oldSigs.get(sel) === sig) found[0].style.setProperty("view-transition-name", name);
  }
}
function unnameBars() {
  for (const [sel] of BAR_NAMES) document.querySelectorAll<HTMLElement>(sel).forEach((b) => b.style.removeProperty("view-transition-name"));
}

let lastKey = window.location.pathname + window.location.search;
let lastScreen = parseHref(window.location.pathname, window.location.search).screen;

const Ctx = createContext<Loc>(parseHref("/home", ""));

export function Router({ children }: { children: (loc: Loc) => ReactNode }) {
  const [loc, setLoc] = useState<Loc>(() => parseHref(window.location.pathname, window.location.search));
  useEffect(() => {
    const apply = () => {
      setLoc(parseHref(window.location.pathname, window.location.search));
    };
    // 새 화면으로 들어가면(push · replace · 앞으로 가기) 첫 프레임부터 맨 위 (gx-05) — 도착 화면을 그리기 전에 올려, 화면이 스스로 옮기는 자리는 덮지 않는다.
    // 돌아가기의 자리는 도착 화면을 그린 뒤에 되살린다 — 떠나는 화면에서 먼저 옮기면 브라우저의 스크롤 고정(anchoring)이 자리를 밀 수 있다
    const enter = () => {
      if (navKind !== "pop") window.scrollTo(0, 0);
      flushSync(apply);
      if (navKind === "pop") restoreScroll();
    };
    // 화면 전환 — View Transition 으로 방향(들어가기 · 돌아가기 · 바꿔치기)을 보인다. 미지원이면 d3 페이드(CSS 의 .screen-fade)
    const sync = () => {
      const next = parseHref(window.location.pathname, window.location.search);
      const doc = document as Document & { startViewTransition?: (cb: () => void | Promise<void>) => { finished: Promise<void> } };
      if (next.key === lastKey) {
        apply();
        return;
      }
      const modalMove = (lastScreen === "login" && (next.screen === "settings" || next.screen === "home" || next.screen === "receipt" || next.screen === "login")) || (next.screen === "login" && (lastScreen === "settings" || lastScreen === "home" || lastScreen === "receipt"));
      lastScreen = next.screen;
      lastKey = next.key;
      const el = document.documentElement;
      if (modalMove) {
        apply(); // 로그인 시트는 화면 전환이 아니다 (모달 라우트)
      } else if (el.hasAttribute("data-nav")) {
        queueMicrotask(enter); // 앞 전환이 도는 중에 주소가 한 번 더 바뀌면(단계 바꿈) 전환을 겹쳐 걸지 않고 바로 바꾼다 (rv-r2-49)
      } else if (doc.startViewTransition) {
        el.setAttribute("data-nav", navKind);
        oldSigs.clear();
        nameBars("old");
        const tr = doc.startViewTransition(() => {
          enter();
          nameBars("new");
          // 도착 화면의 처음 모습(미리 부른 응답)이 이미 왔거나 30ms 안에 오면 첫 프레임부터 그린다 — 그 밖에는 기다리지 않고 전환을 시작한다 (rv-r2-22)
          return waitPrefetched(next.screen);
        });
        // 건너뛰어진 전환(AbortError)은 오류로 남기지 않는다 (rv-r2-49)
        const tt = tr as unknown as { ready?: Promise<void>; updateCallbackDone?: Promise<void> };
        tt.ready?.catch(() => undefined);
        tt.updateCallbackDone?.catch(() => undefined);
        void tr.finished
          .catch(() => undefined)
          .then(() => {
            el.removeAttribute("data-nav");
            unnameBars();
          });
      } else {
        queueMicrotask(enter); // 화면 효과 안에서 불린 이동일 수 있어 다음 마이크로태스크에서 한 번에 그린다
        el.setAttribute("data-fallback-fade", "");
        window.setTimeout(() => el.removeAttribute("data-fallback-fade"), 200);
      }
    };
    listeners.add(sync);
    const onPop = async () => {
      const st = window.history.state as SheetState;
      const to = typeof st?.i === "number" ? st.i : 0;
      if (retreating) {
        retreating = null;
        retreated();
        return;
      }
      if (held) {
        const { close } = held;
        held = null;
        close();
        if (to === cur) return;
      } else if (st?.sheet !== undefined) {
        // 닫은 창의 칸에 앞으로 가기로 닿았다 — 같은 화면이면 말없이, 다른 화면에서 건너왔으면 아래 칸으로 옮겨 평소대로 처리한다
        if (to === cur) retreat();
        else window.history.back();
        return;
      }
      if (skipPops > 0) {
        skipPops -= 1;
        cur = to;
        return;
      }
      if (blocker) {
        // 이동을 도로 물리고 확인 창을 연다
        const back = cur - to;
        skipPops += 1;
        window.history.go(back);
        blocker();
        return;
      }
      navKind = to < cur ? "pop" : "push";
      scrolls.set(cur, scrollPos());
      cur = to;
      if (!stack[cur]) stack[cur] = parseHref(window.location.pathname, window.location.search);
      if (pendingReplace) {
        const target = pendingReplace;
        pendingReplace = null;
        await navigate(target, { replace: true, rewound: true });
        return;
      }
      if (pendingPush) {
        const target = pendingPush;
        pendingPush = null;
        await navigate(target, { rewound: true });
        return;
      }
      const next = parseHref(window.location.pathname, window.location.search);
      if (before) await before(next.screen, next.state, new URLSearchParams(window.location.search).has("state"));
      prefetchUi(next.screen);
      sync();
    };
    window.addEventListener("popstate", onPop);
    return () => {
      listeners.delete(sync);
      window.removeEventListener("popstate", onPop);
    };
  }, []);
  const value = useMemo(() => loc, [loc]);
  return <Ctx.Provider value={value}>{children(value)}</Ctx.Provider>;
}

export const useLoc = () => useContext(Ctx);

/** 누르면 앱 안에서 이동하는 링크 모양 요소용 핸들러 */
export function go(to: string, replace = false) {
  return (e?: MouseEvent) => {
    e?.preventDefault();
    void navigate(to, { replace });
  };
}

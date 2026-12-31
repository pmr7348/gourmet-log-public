import { Snackbar, useSnackbarAdapter } from "@seed-design/react";
import type { UseSnackbarAdapterReturn } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { t } from "../lib/content.ts";
import { lastNavKind } from "../lib/router.tsx";
import { exportRecords } from "../lib/exportRecords.ts";
import { dim } from "../lib/kakaoMap.ts";
import { afterBarShown, barShiftY, holdBarForToast } from "../lib/barAutoHide.ts";

// 결과 토스트 (design-rules 13-4) — 앱 전역 하나. 한 번에 하나, 새 토스트가 이전 것을 바꾼다. 이동해도 이어서 선다.
let adapter: UseSnackbarAdapterReturn | null = null;
let lastBar: number | null = null;
let lastIsMap = false; // 마지막으로 잰 자리가 지도 갈래인가 — 종이색 띠는 하단 바 위 토스트에만 (pe-05)
const regionListeners = new Set<(barHeight: number | null, isMap: boolean) => void>();

/** 하단 고정 바의 실제 높이(화면 아래 ~ 바 윗면, 바 안 보조 줄 · 안내 줄 포함). 바가 없으면 null (13-4 · rv-q02) */
function measureBar(): number | null {
  lastIsMap = false;
  // 지도 화면 — 토스트 아래 끝은 지도 칸 아래 끝 + x8 (카카오 로고 · 저작권 띠를 가리지 않는다). 현재 위치 버튼은 잠깐 덮일 수 있다 (19-8)
  const mapCol = document.querySelector<HTMLElement>("[data-toast-map]");
  if (mapCol) {
    const r = mapCol.getBoundingClientRect();
    if (r.height > 0) {
      lastIsMap = true;
      return Math.max(0, Math.round(window.innerHeight - r.bottom + dim("x8") - dim("x3")));
    }
  }
  // 하단 바 · (지도) 토스트가 피해야 할 떠 있는 버튼(data-toast-avoid) 중 가장 높은 윗면
  const bars = Array.from(document.querySelectorAll<HTMLElement>(".bottom-bar, [data-toast-avoid]")).filter((b) => {
    const r = b.getBoundingClientRect();
    const y = barShiftY(b); // 스크롤 숨김의 이동분은 뺀다 — 토스트는 바 높이(레이아웃) 기준 자리에 선다 (28-5)
    return r.height > 0 && r.top - y < window.innerHeight && r.bottom - y > 0;
  });
  if (bars.length === 0) return null;
  return Math.max(0, Math.round(window.innerHeight - Math.min(...bars.map((b) => b.getBoundingClientRect().top - barShiftY(b)))));
}

function syncBar() {
  const h = measureBar();
  lastBar = h;
  regionListeners.forEach((l) => l(h, lastIsMap));
}

type ToastOpts = {
  message: ReactNode;
  /** 되돌리기 — 있으면 오른쪽 끝 「되돌리기」 버튼과 6초, 없으면 4초 */
  undo?: () => void | Promise<void>;
  /** (옛 표시 — 이제 실제 바 높이를 재서 정한다) */
  bar?: boolean;
  testId?: string;
  timeout?: number;
  /** 토스트가 서면 이 요소(선택자)의 아랫면이 토스트 위에 보이도록 본문을 스크롤한다 — 방금 바뀐 줄을 토스트가 덮지 않게 (13-4 ④) */
  keepVisible?: string;
  /** dialog = 확인 창 위 토스트 층 (13-4b 의 유일한 예외 — 열린 창을 닫지 않는다) */
  layer?: "dialog";
  /** 파일 이름처럼 긴 낱말이 든 문장 — 줄 균형 대신 앞 줄을 채운다 (rv-r2-18) */
  pretty?: boolean;
};

/** 결과 한 줄을 알린다 (예: 「고친 내용을 저장했어요」) */
export function showResultToast({ message, undo, bar = false, testId = "result-toast", timeout, keepVisible, pretty }: ToastOpts) {
  if (!adapter) return;
  void bar;
  const a = adapter;
  // 토스트가 떠 있는 동안 홈 하단 바의 숨김 판정을 멈추고, 숨은 바는 먼저 올린 뒤 토스트를 세운다 (28-5)
  holdBarForToast((timeout ?? (undo ? 6000 : 4000)) + 700);
  afterBarShown(() => {
  // 하단 바 배치가 끝난 다음 프레임에 높이를 한 번 재서 토스트를 바 위에 세운다 — 자리 잡은 뒤 다시 움직이지 않는다 (6-11 ②)
  a.dismiss();
  window.requestAnimationFrame(() => {
    syncBar();
    // 토스트를 세우기 전에 스크롤을 먼저 시작한다 — 실제 하단 바 높이(세 행동 바 포함)와 지난번에 잰 토스트 높이(처음엔 한 줄 높이)로 계산 (6-11 ⑦ · rv-r2-28)
    if (keepVisible) keepAboveToast(keepVisible, null);
    window.requestAnimationFrame(() => {
    a.create({
      timeout: timeout ?? (undo ? 6000 : 4000),
      strategy: "immediate",
      render: () => (
        <Snackbar.Root variant="default" data-testid={testId} style={{ pointerEvents: "auto" }}>
          <Snackbar.Content>
            <Snackbar.Message className={pretty ? "copy copy--pretty" : "copy"}>{message}</Snackbar.Message>
          </Snackbar.Content>
          {undo ? (
            <Snackbar.ActionButton
              data-testid="result-toast-undo"
              className="toast-undo"
              onClick={() => {
                // 토스트를 먼저 내리고(d2) 그 뒤에 상태를 바꾼다 — 사라지는 토스트가 새 버튼을 덮지 않게 (6-7 ④)
                a.dismiss();
                window.setTimeout(() => void undo(), 100);
              }}
            >
              {t("common.toast-undo")}
            </Snackbar.ActionButton>
          ) : null}
        </Snackbar.Root>
      ),
    });
    // 바 높이는 토스트가 서는 순간의 실제 값으로 다시 잰다 — 세 행동 바처럼 높은 바도 맞춘다. 목록이 늦게 그려지는 화면을 위해 한 번 더 (rv-r2-28 · 56)
    if (keepVisible) {
      window.setTimeout(() => keepAboveToast(keepVisible, testId), 80);
      window.setTimeout(() => keepAboveToast(keepVisible, testId), 420);
    }
    });
  });
  });
}

/** 선택자의 요소 아랫면이 토스트(바 위 x3)보다 위에 오도록 본문 스크롤 — 토스트 자리는 바뀌지 않는다 */
let lastToastH: number | null = null;
function keepAboveToast(selector: string, testId: string | null) {
  const el = document.querySelector<HTMLElement>(selector);
  const toast = testId ? document.querySelector<HTMLElement>(`[data-testid="${testId}"]`) : null;
  if (!el || (testId && !toast)) return;
  if (toast) lastToastH = toast.getBoundingClientRect().height;
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;visibility:hidden;width:var(--seed-dimension-x3)";
  document.body.appendChild(probe);
  const gap = probe.getBoundingClientRect().width;
  probe.remove();
  const box = document.querySelector<HTMLElement>(".app-frame__body");
  const scroller = box && box.scrollHeight > box.clientHeight ? box : null;
  const now = scroller ? scroller.scrollTop : window.scrollY;
  // 이미 시작한 스크롤이 있으면 그 끝 위치를 기준으로 남은 만큼만 더한다 — 두 번 재도 같은 곳에서 멈춘다
  const pendingBy = scrollTarget !== null ? scrollTarget - now : 0;
  const toastTop = window.innerHeight - (measureBar() ?? lastBar ?? 0) - gap - (lastToastH ?? dim("x12"));
  const over = el.getBoundingClientRect().bottom - pendingBy + gap - toastTop;
  if (over <= 0) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = now + pendingBy + over;
  scrollTarget = top;
  window.setTimeout(() => {
    if (scrollTarget === top) scrollTarget = null;
  }, 900);
  // 내용이 화면보다 짧아 스크롤할 길이가 모자라면 본문 아래에 모자란 만큼 여백을 더해 길을 만든다 — 하단 바가 높은 화면(세 행동)에서 합계 줄이 토스트에 가리는 것을 막는다 (rv-r2-28).
  // 화면이 바뀌면 이 여백도 함께 사라진다(본문이 다시 그려진다)
  const host = box ?? document.querySelector<HTMLElement>(".app-frame");
  const room = scroller ? scroller.scrollHeight - scroller.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
  if (host && top > room + 0.5) {
    const cur = parseFloat(getComputedStyle(host).paddingBottom) || 0;
    host.style.paddingBottom = `${Math.ceil(cur + (top - room))}px`;
  }
  // 닿을 수 있는 끝까지만 — 목표가 끝을 넘어 남아 있으면 다음 재계산이 이미 다 올린 줄 안다
  const roomNow = scroller ? scroller.scrollHeight - scroller.clientHeight : document.documentElement.scrollHeight - window.innerHeight;
  if (scrollTarget !== null) scrollTarget = Math.min(scrollTarget, Math.max(roomNow, now));
  const to = { top: Math.min(top, Math.max(roomNow, now)), behavior: (reduced ? "auto" : "smooth") as ScrollBehavior };
  if (scroller) scroller.scrollTo(to);
  else window.scrollTo(to);
}
let scrollTarget: number | null = null;

/** 되돌리기로 방문이 없어진 뒤 도착 화면에 서는 한 줄 알림 「되돌렸어요」 (13-4a · 되돌리기 없음) */
export function showUndoneNote(bar = true) {
  showResultToast({ message: t("common.toast-undone"), bar, testId: "result-note" });
}

/** 확인 창 · 시트가 열리면 토스트를 닫는다 (13-1 겹침 · Q-090) */
export function dismissResultToast() {
  adapter?.dismiss();
}

/** 화면 이동 뒤 바로 토스트를 세울 때 쓰는 대기열 — 도착 화면이 그려진 뒤 한 번 꺼낸다 */
let queued: ToastOpts | null = null;
export function queueResultToast(opts: ToastOpts) {
  queued = opts;
}
export function flushQueuedToast() {
  if (!queued) return;
  const q = queued;
  queued = null;
  // 전환 → 내용 → 토스트 (6-11 ①): 전환이 끝나고 약 100ms 뒤, 도착 화면 본문이 그려진 다음에 세운다
  const kind = lastNavKind();
  const wait = (kind === "push" ? 250 : kind === "pop" ? 200 : 150) + 100;
  window.setTimeout(() => showResultToast(q), wait);
}

function Bridge() {
  adapter = useSnackbarAdapter();
  return null;
}

/** 앱 맨 위에 한 번 — children 은 그 안에서 토스트를 쓴다 */
export function ResultToastProvider({ children }: { children: ReactNode }) {
  return (
    <Snackbar.RootProvider>
      <Bridge />
      <SheetWatcher />
      <Region />
      {children}
    </Snackbar.RootProvider>
  );
}


/** 시트 · 확인 창이 열리면 토스트를 닫는다 — 여는 자리마다 부르지 않아도 되게 DOM 에 시트 · 창이 생기는 순간을 본다 (13-4 · rv-q08) */
function SheetWatcher() {
  useEffect(() => {
    const isOverlay = (n: Node) => n instanceof HTMLElement && (n.matches('[class*="seed-bottom-sheet__"], [class*="seed-content-dialog__"]') || n.querySelector('[class*="seed-bottom-sheet__content"], [class*="seed-content-dialog__content"]') !== null);
    const hasBar = (n: Node) => n instanceof HTMLElement && (n.matches(".bottom-bar") || n.querySelector(".bottom-bar") !== null);
    // 바가 그대로인 채 안이 바뀌어 높이만 달라질 때(식당 없이 두기 → 바 한 줄로 줄어듦)도 토스트를 다시 세운다 (rv-r2-13)
    const ro = new ResizeObserver(() => window.requestAnimationFrame(syncBar));
    const watchBars = () => document.querySelectorAll(".bottom-bar").forEach((b) => ro.observe(b));
    watchBars();
    const mo = new MutationObserver((list) => {
      watchBars();
      for (const m of list) {
        // 하단 바가 생기거나 없어지면(화면 다시 불러오기 · 바 모양 바뀜) 토스트 자리를 다시 잰다
        if (Array.from(m.addedNodes).some(hasBar) || Array.from(m.removedNodes).some(hasBar)) window.requestAnimationFrame(syncBar);
        for (const n of Array.from(m.addedNodes)) {
          if (isOverlay(n)) {
            dismissResultToast();
            return;
          }
        }
      }
    });
    mo.observe(document.body, { childList: true, subtree: true });
    const onResize = () => syncBar();
    window.addEventListener("resize", onResize);
    return () => {
      mo.disconnect();
      ro.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, []);
  return null;
}

function Region() {
  const [barH, setBarH] = useState<number | null>(lastBar);
  const [isMap, setIsMap] = useState(lastIsMap);
  const ref = useRef<HTMLDivElement>(null);
  // 바 윗면 + x3 (SEED Snackbar 바깥 아래 여백 x2 를 빼서 토스트 면 자체가 바에서 x3 떠 있게 · important 로 직접 건다)
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (barH === null) el.style.removeProperty("bottom");
    else el.style.setProperty("bottom", `calc(${barH}px + var(--seed-dimension-x3) - var(--seed-dimension-x2))`, "important");
  }, [barH]);
  useEffect(() => {
    const l = (h: number | null, m: boolean) => {
      setBarH(h);
      setIsMap(m);
    };
    regionListeners.add(l);
    return () => {
      regionListeners.delete(l);
    };
  }, []);
  return (
    <Snackbar.Region
      ref={ref}
      className={barH !== null ? (isMap ? "toast-region toast-region--bar toast-region--map" : "toast-region toast-region--bar") : "toast-region"}
      aria-live="polite"
      role="status"
    >
      <Snackbar.Renderer />
    </Snackbar.Region>
  );
}

/** 괄호 속 파일 이름은 한 상자 — 남은 자리에 안 들어가면 통째로 다음 줄로 넘어가고, 한 줄보다 길 때만 이름 안의 낱말 사이에서 갈린다 */
function keepFileTogether(message: string) {
  const at = message.lastIndexOf("(");
  if (at < 0) return message;
  return (
    <>
      {message.slice(0, at)}
      <span style={{ display: "inline-block" }}>{message.slice(at)}</span>
    </>
  );
}

/** 모든 「기록 내보내기」 링크가 하는 한 가지 일 — 그 자리에서 바로 내려받고 성공 · 실패 토스트 한 종류씩 (13-4b) */
export async function exportWithToast(scope?: "deleted"): Promise<boolean> {
  try {
    const name = await exportRecords(scope);
    if (name === null) return false; // 앱 공유 창을 닫기만 함 — 조용히
    showResultToast({ message: keepFileTogether(t("common.toast.exported", { file: name.replace(/-/g, "-\u2060") })), testId: "export-toast", layer: "dialog", pretty: true });
    return true;
  } catch {
    showResultToast({ message: t("common.toast.export-failed"), testId: "export-failed-toast", timeout: 6000, layer: "dialog" });
    return false;
  }
}

import { Callout, Text } from "@seed-design/react";
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { t } from "../../../lib/content.ts";
import { Sentences } from "../../../ui/Copy.tsx";
import { svgs } from "../../../ui/icons.tsx";
import { FIT_CHANGE } from "../../../ui/useFirstFit.ts";

type Props = {
  /** box: 안내 상자(Callout tone=neutral 틀) · line: 면 없는 한 줄 */
  form: "box" | "line" | "dialog";
  /** 한 줄 요약 문구 키 */
  summaryKey: string;
  toggleKey: string;
  detailKey?: string;
  /** dialog: 이미 채운 결과 한 줄 글자(summaryKey 대신) */
  summaryText?: string;
  /** dialog: 펼침 칸 안 — 기존 틀(지워지는 것 · 남는 것 · 되돌릴 수 있나) */
  detail?: ReactNode;
  /** 바깥 요소 testid — 옛 고지 testid 를 그대로 잇는다 */
  testId: string;
  /** dialog: 펼침 여부가 바뀔 때 알린다 — 펼친 동안 바깥 한 줄을 펼침 안으로 합치는 창이 쓴다 (26-11 qc-06). 닫히면 false 로 돌아온다 */
  onOpenChange?: (open: boolean) => void;
  /** 한 덩어리로 둘 두 낱말 — 「자세히」가 옆에 선 채 두 줄로 갈리면 토글을 아래 오른쪽으로 내리고 묶는다 (30-8 뒤) */
  pair?: [string, string];
};

/** 낱말이 선 줄의 높이 — 없으면 null */
function topOf(root: HTMLElement, word: string): number | null {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  let n: Node | null;
  while ((n = walker.nextNode())) {
    const at = n.textContent?.indexOf(word) ?? -1;
    if (at < 0) continue;
    const range = document.createRange();
    range.setStart(n, at);
    range.setEnd(n, at + word.length);
    return range.getClientRects()[0]?.top ?? null;
  }
  return null;
}

/**
 * 개인정보 고지 접힘 (design-rules 23-10) — 한 줄 요약 + 같은 줄 오른쪽 끝 「자세히」 토글 + 같은 자리 안 펼침.
 * 시트 · 팝업이 아니다(겹침 화면 아님). 처음엔 접힘 · 상태가 바뀌면 접힌 채로 돌아간다(화면이 새로 그려진다).
 */
export function PrivacyNote({ form, summaryKey, toggleKey, detailKey, summaryText, detail, testId, onOpenChange, pair }: Props) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    onOpenChange?.(open);
    return () => onOpenChange?.(false);
  }, [open]);
  const panelId = useId();
  // 실제 줄을 재서 첫 그리기 전에 정한다. 창 크기 · 글꼴이 바뀌면 옆에 둔 모양부터 다시 잰다
  const summaryRef = useRef<HTMLElement>(null);
  const [below, setBelow] = useState(false);
  const [tick, setTick] = useState(0);
  useLayoutEffect(() => {
    if (!pair) return;
    const again = () => {
      setBelow(false);
      setTick((n) => n + 1);
    };
    window.addEventListener("resize", again);
    let alive = true;
    if (document.fonts.status !== "loaded") void document.fonts.ready.then(() => alive && again());
    return () => {
      alive = false;
      window.removeEventListener("resize", again);
    };
  }, []);
  useLayoutEffect(() => {
    if (!pair || below || !summaryRef.current) return;
    const tops = pair.map((word) => topOf(summaryRef.current!, word));
    if (tops[0] !== null && tops[1] !== null && Math.abs(tops[0] - tops[1]) > 2) setBelow(true);
  }, [below, tick]);
  useLayoutEffect(() => {
    if (pair) window.dispatchEvent(new Event(FIT_CHANGE));
  }, [below]);
  if (form === "dialog") {
    // 확인 창 첫째 확인 (25-8 ③) — 결과 한 줄 → 토글(아래 왼쪽 · 높이 x12) → 펼침. 창이 열릴 때마다 접힌 채(상태가 새로 만들어진다)
    return (
      <div className="privacy privacy--dialog" data-testid={testId}>
        <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="delete-summary">
          <Sentences text={summaryText ?? t(summaryKey)} />
        </Text>
        <button type="button" className="privacy__toggle privacy__toggle--below focusable" data-testid="delete-detail-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="nowrap">
            {t(toggleKey)}
          </Text>
          <span className="privacy__chevron" aria-hidden>
            {svgs.chevronDown}
          </span>
        </button>
        <div className="privacy__panel" id={panelId} data-open={open ? "" : undefined} aria-hidden={!open} inert={!open}>
          <div className="privacy__panel-inner">
            <div className="privacy__detail privacy__detail--dialog" data-testid="delete-detail">
              {detail}
            </div>
          </div>
        </div>
      </div>
    );
  }
  const body: ReactNode = (
    <>
      <div className="privacy__row" data-below={below ? "" : undefined}>
        <Text ref={summaryRef} textStyle="t3Regular" color="fg.neutral" className="copy privacy__summary" data-testid="privacy-summary">
          <Sentences text={below && pair ? t(summaryKey).replace(pair.join(" "), pair.join("\u00a0")) : t(summaryKey)} />
        </Text>
        <button type="button" className="privacy__toggle focusable" data-testid="privacy-detail-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="nowrap">
            {t(toggleKey)}
          </Text>
          <span className="privacy__chevron" aria-hidden>
            {svgs.chevronDown}
          </span>
        </button>
      </div>
      <div className="privacy__panel" id={panelId} data-open={open ? "" : undefined} aria-hidden={!open} inert={!open}>
        <div className="privacy__panel-inner">
          <Text textStyle="t3Regular" color="fg.neutral" className="copy privacy__detail" data-testid="privacy-detail">
            <Sentences text={t(detailKey ?? "")} />
          </Text>
        </div>
      </div>
    </>
  );
  if (form === "line") {
    return (
      <div className="privacy privacy--line" data-testid={testId}>
        {body}
      </div>
    );
  }
  return (
    <Callout.Root tone="neutral" data-testid={testId} className="privacy privacy--box" style={{ borderRadius: "var(--seed-radius-r3)" }}>
      <Callout.Content className="privacy__content">{body}</Callout.Content>
    </Callout.Root>
  );
}

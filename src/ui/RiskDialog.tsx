import { ActionButton, Callout, Checkbox, ContentDialog, HStack, Text } from "@seed-design/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { t } from "../lib/content.ts";
import { Sentences } from "./Copy.tsx";
import { svgs } from "./icons.tsx";
import { dismissResultToast } from "./ResultToast.tsx";

/** 위험 행동 창의 공통 틀 (design-rules 17-3) — 세 줄 틀(지워지는 것 · 남는 것 · 되돌릴 수 있나) + 한 줄 더 + 보조 행동 + 가로 두 칸 버튼.
 *  부품은 SEED ContentDialog(설치본에 AlertDialog 는 없다). 틀 · 한 줄 더 · 체크 · 경고는 모두 Body(스크롤) 안이고 Header · Footer 는 고정이다 */
export type FrameRow = { kind: "gone" | "kept" | "undo"; value: string | string[]; testId: string; bold?: boolean };

/** small — 확인 창 「자세히」 펼침 안(26-11): 값 글자 t3Regular · 결과 한 줄(t4Regular)보다 한 단계 작게 */
export function RiskFrame({ rows, compact = false, small = false }: { rows: FrameRow[]; compact?: boolean; small?: boolean }) {
  return (
    <div className={`risk-frame${compact ? " risk-frame--compact" : ""}`}>
      {rows.map((r) => (
        <div key={r.kind} className="risk-frame__row" data-testid={r.testId}>
          <Text textStyle="t3Bold" color="fg.neutralMuted" className="risk-frame__label">
            {t(`common.frame.${r.kind}`)}
          </Text>
          <Text textStyle={r.bold ? "t4Bold" : small ? "t3Regular" : "t4Regular"} color="fg.neutral" className="copy risk-frame__value">
            {(Array.isArray(r.value) ? r.value : [r.value]).map((v, i) => (
              <span key={i} className="risk-frame__line">
                <Sentences text={v} />
              </span>
            ))}
          </Text>
        </div>
      ))}
    </div>
  );
}

/** 한 줄 더 — 틀 아래 t3Regular 보조 색, 최대 두 개 */
export function RiskNotes({ notes }: { notes: { text: string; testId: string }[] }) {
  if (!notes.length) return null;
  return (
    <div className="risk-notes">
      {notes.map((n) => (
        <Text key={n.testId} textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid={n.testId}>
          <Sentences text={n.text} />
        </Text>
      ))}
    </div>
  );
}

/** 보조 행동 한 줄 상자 — Callout tone=neutral 안 Callout.Link (13-1 보조 링크 · 눌림 x12) */
export function RiskAction({ label, testId, onPress, busy = false }: { label: string; testId: string; onPress: () => void; busy?: boolean }) {
  return (
    <Callout.Root tone="neutral" className="risk-action" data-testid={`${testId}-note`}>
      <Callout.Content>
        <Callout.Link data-testid={testId} data-hit="x12" onClick={busy ? undefined : onPress} aria-busy={busy || undefined}>
          {label}
        </Callout.Link>
      </Callout.Content>
    </Callout.Root>
  );
}

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  testId: string;
  title: string;
  /** Body 안 내용 — RiskFrame · 한 문장 본문 · RiskNotes · RiskAction · 체크 줄 */
  children: ReactNode;
  safeLabel: string;
  safeTestId: string;
  onSafe: () => void;
  actionLabel: string;
  actionTestId: string;
  onAction: () => void;
  /** 지우는 행동만 criticalSolid — 기본 로그아웃은 brandSolid */
  destructive?: boolean;
  /** 서버를 거치는 확정 — 확정 버튼 loading, 취소 · 바깥 누름 · Esc 는 무시 */
  loading?: boolean;
  /** 취소 : 확정 = 2 : 3 (라벨이 긴 「지우고 로그아웃」 창 하나) */
  weighted?: boolean;
  /** 로그아웃 창 — 체크 줄 눌림 영역과 버튼 윗면 사이를 x6 으로 늘린다 */
  erase?: boolean;
};

/** 위험 행동 창 한 틀 */
export function RiskDialog({ open, onOpenChange, testId, title, children, safeLabel, safeTestId, onSafe, actionLabel, actionTestId, onAction, destructive, loading = false, weighted = false, erase = false }: Props) {
  useEffect(() => {
    if (open) dismissResultToast();
  }, [open]);
  // 로그아웃 창: 경고가 펼쳐진 뒤의 창 높이로 아랫면 자리를 미리 잡아, 펼쳐도 버튼 줄이 움직이지 않게 한다 (위쪽으로만 자란다)
  const pinBottom = useCallback(
    (el: HTMLDivElement | null) => {
      if (!el || !erase) return;
      const host = el.parentElement;
      const inner = el.querySelector<HTMLElement>(".risk-erase__warn-inner");
      if (!host || !inner) return;
      const cs = getComputedStyle(host);
      const room = host.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const full = Math.min(el.offsetHeight + inner.scrollHeight, 0.8 * window.innerHeight, room);
      el.style.setProperty("margin-bottom", `${Math.max(0, (room - full) / 2)}px`);
    },
    [erase],
  );
  return (
    <ContentDialog.Root open={open} onOpenChange={(o) => (loading ? undefined : onOpenChange(o))}>
      <ContentDialog.Positioner>
        <ContentDialog.Backdrop />
        <ContentDialog.Content ref={pinBottom} data-testid={testId} className={`confirm-dialog risk-dialog${erase ? " risk-dialog--erase" : ""}`}>
          <ContentDialog.Header>
            <ContentDialog.Title className="confirm-dialog__title">{title}</ContentDialog.Title>
          </ContentDialog.Header>
          <ContentDialog.Body className="risk-dialog__body">{children}</ContentDialog.Body>
          <ContentDialog.Footer className="confirm-dialog__footer risk-dialog__footer">
            <HStack gap="x2" width="full" style={{ display: "grid", gridTemplateColumns: weighted ? "minmax(0, 2fr) minmax(0, 3fr)" : "repeat(2, minmax(0, 1fr))" }}>
              <ActionButton variant="neutralOutline" size="large" data-testid={safeTestId} onClick={loading ? undefined : onSafe} aria-disabled={loading || undefined} className="confirm-dialog__btn">
                {safeLabel}
              </ActionButton>
              <ActionButton variant={destructive ? "criticalSolid" : "brandSolid"} size="large" data-testid={actionTestId} onClick={onAction} loading={loading} className="confirm-dialog__btn risk-dialog__action">
                {actionLabel}
              </ActionButton>
            </HStack>
          </ContentDialog.Footer>
        </ContentDialog.Content>
      </ContentDialog.Positioner>
    </ContentDialog.Root>
  );
}

/** 로그아웃 창의 「이 기기에서 기록도 지우기」 체크 줄 + 켜면 펼쳐지는 경고 (17-3a). 창을 열 때마다 꺼진 채로 시작한다 — 상태를 창 안에서만 둔다 */
export function EraseOption({ label, body, warning, onChange }: { label: string; body: string; warning: ReactNode; onChange: (on: boolean) => void }) {
  const [on, setOn] = useState(false);
  const warnRef = useRef<HTMLDivElement>(null);
  const change = (v: boolean) => {
    setOn(v);
    onChange(v);
  };
  // 경고 펼침이 끝난 뒤 경고 아랫면이 보이게 Body 를 스크롤한다 (d5). Body 가 넘치면 SEED 가 아래 흐림 여백을 더하므로, 그 여백까지 들어간 끝으로 한 번 더 맞춘다 (aa-03)
  useEffect(() => {
    if (!on) return;
    const toEnd = () => {
      const box = warnRef.current?.closest<HTMLElement>(".risk-dialog__body");
      if (!box || box.scrollHeight <= box.clientHeight) return;
      if (box.scrollTop + box.clientHeight >= box.scrollHeight - 1) return;
      box.scrollTo({ top: box.scrollHeight, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
    };
    const first = window.setTimeout(toEnd, 220);
    const second = window.setTimeout(toEnd, 640);
    return () => {
      window.clearTimeout(first);
      window.clearTimeout(second);
    };
  }, [on]);
  return (
    <div className="risk-erase">
      <Checkbox.Root variant="square" tone="neutral" size="medium" checked={on} onCheckedChange={change} className="risk-erase__check" data-testid="logout-erase-option" aria-controls="logout-erase-warning-box">
        <Checkbox.HiddenInput />
        <Checkbox.Control>
          <Checkbox.Indicator checked={svgs.check} />
        </Checkbox.Control>
        <Checkbox.Label>
          <span className="risk-erase__label">{label}</span>
          <span className="risk-erase__body">{body}</span>
        </Checkbox.Label>
      </Checkbox.Root>
      <div className="risk-erase__warn" data-open={on ? "" : undefined} aria-live="polite" id="logout-erase-warning-box">
        <div className="risk-erase__warn-inner" ref={warnRef}>
          {warning}
        </div>
      </div>
    </div>
  );
}

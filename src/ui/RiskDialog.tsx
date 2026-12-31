import { ActionButton, Callout, Checkbox, ContentDialog, HStack, Text } from "@seed-design/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { t } from "../lib/content.ts";
import { Sentences } from "./Copy.tsx";
import { svgs } from "./icons.tsx";
import { dismissResultToast } from "./ResultToast.tsx";

/** 위험 행동 창의 공통 틀 (design-rules 17-3) — 세 줄 틀(지워지는 것 · 남는 것 · 되돌릴 수 있나) + 한 줄 더 + 보조 행동 + 가로 두 칸 버튼(글이 안 들어가면 세로).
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

/** 창 내용이 창 최대 높이보다 긴가를 Body 에 data-tall 로 남긴다 (ec-r2-01).
 *  머리 · 바닥 높이 + 내용 높이(아래 여백 빼고)를 SEED 확인 창 최대 높이 min(80vh, 100%) 와 견준다 — 지금 창 높이 · 여백과 무관해 되풀이가 없다 */
function watchTall(body: HTMLDivElement | null) {
  const dialog = body?.parentElement;
  const host = dialog?.parentElement;
  if (!body || !dialog || !host) return;
  let frame = 0;
  const check = () => {
    frame = 0;
    const last = body.lastElementChild as HTMLElement | null;
    if (!last) return;
    const content = last.offsetTop + last.offsetHeight - body.offsetTop + (parseFloat(getComputedStyle(last).marginBottom) || 0);
    const cs = getComputedStyle(host);
    const max = Math.min(0.8 * window.innerHeight, host.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom));
    body.toggleAttribute("data-tall", dialog.offsetHeight - body.offsetHeight + content > max + 0.5);
  };
  const later = () => {
    frame ||= window.requestAnimationFrame(check);
  };
  const sizes = new ResizeObserver(later);
  const watch = () => {
    sizes.disconnect();
    for (const el of [body, ...body.children]) sizes.observe(el);
    later();
  };
  const children = new MutationObserver(watch);
  children.observe(body, { childList: true });
  window.addEventListener("resize", later);
  watch();
  return () => {
    window.cancelAnimationFrame(frame);
    sizes.disconnect();
    children.disconnect();
    window.removeEventListener("resize", later);
  };
}

/** 같은 글자 모양으로 다른 글을 썼을 때의 본래 폭 — 재고 바로 걷어 낸다 (화면 · 읽기에 남지 않는다) */
function widthOf(label: HTMLElement, text: string | undefined) {
  if (!text) return 0;
  const probe = label.cloneNode(false) as HTMLElement;
  probe.textContent = text;
  probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap";
  label.after(probe);
  const width = probe.offsetWidth;
  probe.remove();
  return width;
}

/** 버튼 글이 한 줄로 제 칸에 안 들어가면 두 버튼을 세로로 쌓는다 (17-3 라벨 길이) — 위 확정 · 아래 취소.
 *  창이 열린 동안 글이 바뀌는 버튼(data-widest — 로그아웃 → 지우고 로그아웃)은 긴 글로 미리 정해, 눌러도 배치가 바뀌지 않는다 (ec-r3-01).
 *  버튼 줄 안쪽 폭과 글의 본래 폭(+ 버튼 좌우 여백)만 견줘 지금 배치 · 등장 움직임의 확대와 무관하다. 첫 그림 전에 정하고, 글이 바뀌면 ResizeObserver 가 그리기 전에 다시 정한다 */
function watchStack(footer: HTMLDivElement | null) {
  const row = footer?.firstElementChild as HTMLElement | null | undefined;
  if (!row) return;
  const labels = [...row.querySelectorAll<HTMLElement>(".risk-label")];
  const check = () => {
    const room = row.clientWidth - (parseFloat(getComputedStyle(row).columnGap) || 0);
    const shares = row.hasAttribute("data-weighted") ? [0.4, 0.6] : [0.5, 0.5];
    const over = labels.some((label, i) => {
      const button = getComputedStyle(label.closest("button") ?? row);
      return Math.max(label.offsetWidth, widthOf(label, label.dataset.widest)) + parseFloat(button.paddingLeft) + parseFloat(button.paddingRight) > room * shares[i] + 0.5;
    });
    row.toggleAttribute("data-stack", over);
  };
  check();
  const sizes = new ResizeObserver(check);
  for (const label of labels) sizes.observe(label);
  window.addEventListener("resize", check);
  return () => {
    sizes.disconnect();
    window.removeEventListener("resize", check);
  };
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
  /** 창이 열린 동안 확정 글이 바뀌는 창(로그아웃) — 가장 긴 글. 가로 · 세로를 이 글로 정한다 */
  widestActionLabel?: string;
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
export function RiskDialog({ open, onOpenChange, testId, title, children, safeLabel, safeTestId, onSafe, actionLabel, actionTestId, onAction, widestActionLabel, destructive, loading = false, weighted = false, erase = false }: Props) {
  useEffect(() => {
    if (open) dismissResultToast();
  }, [open]);
  // 로그아웃 창: 경고가 펼쳐진 뒤의 창 높이로 아랫면 자리를 미리 잡아, 펼쳐도 버튼 줄이 움직이지 않게 한다 (위쪽으로만 자란다).
  // 열린 채 화면 · 글씨 크기가 바뀌면 다시 잡는다 — 이미 펼친 경고는 두 번 세지 않는다
  const pinBottom = useCallback(
    (el: HTMLDivElement | null) => {
      if (!el || !erase) return;
      const place = () => {
        const host = el.parentElement;
        const inner = el.querySelector<HTMLElement>(".risk-erase__warn-inner");
        if (!host || !inner) return;
        const cs = getComputedStyle(host);
        const room = host.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
        const full = Math.min(el.offsetHeight - inner.offsetHeight + inner.scrollHeight, 0.8 * window.innerHeight, room);
        el.style.setProperty("margin-bottom", `${Math.max(0, (room - full) / 2)}px`);
      };
      place();
      window.addEventListener("resize", place);
      const title = el.querySelector(".confirm-dialog__title");
      const sizes = new ResizeObserver(place);
      if (title) sizes.observe(title);
      return () => {
        window.removeEventListener("resize", place);
        sizes.disconnect();
      };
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
          <ContentDialog.Body ref={watchTall} className="risk-dialog__body">{children}</ContentDialog.Body>
          <ContentDialog.Footer ref={watchStack} className="confirm-dialog__footer risk-dialog__footer">
            {/* 쌓여도 문서 · 초점 순서는 취소 먼저 그대로 — 화면에서만 확정이 위 (CSS order) */}
            <HStack gap="x2" width="full" className="risk-buttons" data-weighted={weighted ? "" : undefined}>
              <ActionButton variant="neutralOutline" size="large" data-testid={safeTestId} onClick={loading ? undefined : onSafe} aria-disabled={loading || undefined} className="confirm-dialog__btn">
                <span className="risk-label">{safeLabel}</span>
              </ActionButton>
              <ActionButton variant={destructive ? "criticalSolid" : "brandSolid"} size="large" data-testid={actionTestId} onClick={onAction} loading={loading} className="confirm-dialog__btn risk-dialog__action">
                <span className="risk-label" data-widest={widestActionLabel}>
                  {actionLabel}
                </span>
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

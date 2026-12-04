import { ActionButton, ContentDialog, HStack, VStack } from "@seed-design/react";
import { useEffect } from "react";
import type { ReactNode } from "react";
import { Sentences } from "./Copy.tsx";
import { dismissResultToast } from "./ResultToast.tsx";

type Variant = "brandSolid" | "neutralOutline" | "criticalSolid" | "ghost";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  body?: string;
  /** 왼쪽 = 안전 행동 */
  safeLabel: string;
  safeTestId: string;
  onSafe: () => void;
  /** 오른쪽 = 이 창이 묻는 행동 */
  actionLabel: string;
  actionTestId: string;
  onAction: () => void;
  /** 실제 기록을 지우는 창만 criticalSolid (13-1) */
  destructive?: boolean;
  testId: string;
  /** 설명 아래 보조(내보내기 링크 상자 등) */
  extra?: ReactNode;
  /** 앞 시트의 어둠을 이어받아 나타남 모션을 건너뛴다 (6-5 겹침 바꿔 띄우기) */
  scrimInherit?: boolean;
};

/** 창 틀 — 제목 · 설명 · (보조) · 푸터. 푸터 안 배치는 SEED HStack / VStack 으로 건다 (13-1 구현 규칙 ①) */
function DialogShell({ open, onOpenChange, title, body, testId, extra, scrimInherit, children }: { scrimInherit?: boolean; open: boolean; onOpenChange: (o: boolean) => void; title: string; body?: string; testId: string; extra?: ReactNode; children: ReactNode }) {
  useEffect(() => {
    if (open) dismissResultToast();
  }, [open]);
  return (
    <ContentDialog.Root open={open} onOpenChange={onOpenChange}>
      <ContentDialog.Positioner>
        <ContentDialog.Backdrop data-scrim-inherit={scrimInherit ? "" : undefined} />
        <ContentDialog.Content data-testid={testId} className="confirm-dialog">
          <ContentDialog.Header>
            <ContentDialog.Title className="confirm-dialog__title">{title}</ContentDialog.Title>
            {body ? (
              <ContentDialog.Description className="confirm-dialog__body">
                <Sentences text={body} />
              </ContentDialog.Description>
            ) : null}
          </ContentDialog.Header>
          {extra}
          <ContentDialog.Footer className="confirm-dialog__footer">{children}</ContentDialog.Footer>
        </ContentDialog.Content>
      </ContentDialog.Positioner>
    </ContentDialog.Root>
  );
}

/** 확인 창 한 규칙 (design-rules 13-1) — 가로 두 칸 같은 너비 · 왼쪽 안전 neutralOutline · 오른쪽 묻는 행동 */
export function ConfirmDialog({ open, onOpenChange, title, body, safeLabel, safeTestId, onSafe, actionLabel, actionTestId, onAction, destructive, testId, extra, scrimInherit }: Props) {
  return (
    <DialogShell open={open} onOpenChange={onOpenChange} title={title} body={body} testId={testId} extra={extra} scrimInherit={scrimInherit}>
      <HStack gap="x2" width="full" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))" }}>
        <ActionButton variant="neutralOutline" size="large" flexGrow={1} style={{ flexBasis: 0 }} data-testid={safeTestId} onClick={onSafe} className="confirm-dialog__btn">
          {safeLabel}
        </ActionButton>
        <ActionButton variant={destructive ? "criticalSolid" : "brandSolid"} size="large" flexGrow={1} style={{ flexBasis: 0 }} data-testid={actionTestId} onClick={onAction} className="confirm-dialog__btn">
          {actionLabel}
        </ActionButton>
      </HStack>
    </DialogShell>
  );
}

export type Choice = { label: string; testId: string; onClick: () => void; variant: Variant };

/** 선택지 셋 확인 창 (replace-confirm · total-mismatch-confirm) — 세로, 위 → 아래 brandSolid → neutralOutline → ghost (13-1) */
export function StackConfirmDialog({ open, onOpenChange, title, body, testId, choices }: { open: boolean; onOpenChange: (o: boolean) => void; title: string; body?: string; testId: string; choices: Choice[] }) {
  return (
    <DialogShell open={open} onOpenChange={onOpenChange} title={title} body={body} testId={testId}>
      <VStack gap="x2" width="full">
        {choices.map((c) => (
          <ActionButton key={c.testId} variant={c.variant} size="large" data-testid={c.testId} onClick={c.onClick} className="confirm-dialog__btn">
            {c.label}
          </ActionButton>
        ))}
      </VStack>
    </DialogShell>
  );
}

/** 한 버튼 안내 창 (12-1 모양) — brandSolid large 전폭 닫기 하나. 되돌릴 수 없는 막힘을 알릴 때(위치 거부가 굳음 등) */
export function NoticeDialog({ open, onOpenChange, title, body, closeLabel, closeTestId, testId }: { open: boolean; onOpenChange: (o: boolean) => void; title: string; body: string; closeLabel: string; closeTestId: string; testId: string }) {
  return (
    <DialogShell open={open} onOpenChange={onOpenChange} title={title} body={body} testId={testId}>
      <ActionButton variant="brandSolid" size="large" data-testid={closeTestId} onClick={() => onOpenChange(false)} className="confirm-dialog__btn">
        {closeLabel}
      </ActionButton>
    </DialogShell>
  );
}

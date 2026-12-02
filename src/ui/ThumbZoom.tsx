import { ActionButton, ContentDialog } from "@seed-design/react";
import { useState } from "react";
import type { ReactNode } from "react";
import { Ico, svgs } from "./icons.tsx";
import { dismissResultToast } from "./ResultToast.tsx";

/**
 * 작은 영수증 사진을 눌러 크게 본다 (rv-q28 · design-rules 13-15) — 결과 3상태에서만 쓴다(읽는 중에는 누를 수 없다).
 * 썸네일 오른쪽 아래 안쪽 x1 에 확대 아이콘 원(보이기만 · 읽어 주지 않음), 눌림은 썸네일 전체.
 * 창 제목 = 대상 이름(title), 썸네일의 접근성 이름 = 행동 이름(label).
 */
export function ThumbZoom({ src, label, title, closeLabel, children }: { src?: string; label: string; title: string; closeLabel: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  if (!src) return <>{children}</>;
  return (
    <>
      <button
        type="button"
        className="press focusable thumb-zoom-trigger"
        aria-label={label}
        data-testid="receipt-thumb-zoom"
        onClick={() => {
          dismissResultToast();
          setOpen(true);
        }}
        style={{ width: "auto", minHeight: 0 }}
      >
        {children}
        <span className="thumb-zoom-badge" aria-hidden>
          <Ico svg={svgs.zoom} size="x4" color="fg.neutralInverted" />
        </span>
      </button>
      <ContentDialog.Root open={open} onOpenChange={setOpen}>
        <ContentDialog.Positioner>
          <ContentDialog.Backdrop />
          <ContentDialog.Content data-testid="thumb-zoom-dialog" className="confirm-dialog">
            <ContentDialog.Header>
              <ContentDialog.Title className="confirm-dialog__title">{title}</ContentDialog.Title>
            </ContentDialog.Header>
            <div className="thumb-zoom-photo">
              <img src={src} alt={""} />
            </div>
            <ContentDialog.Footer className="confirm-dialog__footer">
              <ActionButton variant="neutralOutline" size="large" data-testid="thumb-zoom-close" onClick={() => setOpen(false)} className="confirm-dialog__btn">
                {closeLabel}
              </ActionButton>
            </ContentDialog.Footer>
          </ContentDialog.Content>
        </ContentDialog.Positioner>
      </ContentDialog.Root>
    </>
  );
}

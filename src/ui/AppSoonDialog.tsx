import { ActionButton, ContentDialog } from "@seed-design/react";
import { t } from "../lib/content.ts";
import { Sentences } from "./Copy.tsx";

export type SoonFeature = "notification" | "scan-all";

/** 공통 「앱 출시 준비중」 안내 (design-rules 12-1 · 13-3) — 아이콘 없이 글자만, 닫기 한 가지.
 *  설명은 두 문장 이내: 앞 = 안 되는 일, 뒤 = 지금 되는 일. 로그인은 백엔드 1단계로 준비중에서 빠졌다(17절) */
export function AppSoonDialog({ feature, onClose }: { feature: SoonFeature | null; onClose: () => void }) {
  return (
    <ContentDialog.Root open={feature !== null} onOpenChange={(open) => (open ? undefined : onClose())}>
      <ContentDialog.Positioner>
        <ContentDialog.Backdrop />
        <ContentDialog.Content data-testid="app-soon-dialog" className="confirm-dialog">
          <ContentDialog.Header>
            <ContentDialog.Title className="confirm-dialog__title">{t("common.app-soon.title")}</ContentDialog.Title>
            {feature ? (
              <ContentDialog.Description className="confirm-dialog__body">
                <Sentences text={t(`common.app-soon.body-${feature}`)} />
              </ContentDialog.Description>
            ) : null}
          </ContentDialog.Header>
          <ContentDialog.Footer className="confirm-dialog__footer">
            <ActionButton variant="brandSolid" size="large" data-testid="app-soon-close" onClick={onClose} className="confirm-dialog__btn">
              {t("common.app-soon.close")}
            </ActionButton>
          </ContentDialog.Footer>
        </ContentDialog.Content>
      </ContentDialog.Positioner>
    </ContentDialog.Root>
  );
}

import { BottomSheet, Icon } from "@seed-design/react";
import { t } from "../lib/content.ts";
import { svgs } from "./icons.tsx";

/** 시트 머리 오른쪽 닫기(×) — SEED BottomSheet.CloseButton (눌림 영역 44, 13-6) */
export function SheetClose({ label, testId = "sheet-close" }: { label?: string; testId?: string }) {
  return (
    <BottomSheet.CloseButton aria-label={label ?? t("common.app-soon.close")} data-testid={testId}>
      <Icon svg={svgs.close} />
    </BottomSheet.CloseButton>
  );
}

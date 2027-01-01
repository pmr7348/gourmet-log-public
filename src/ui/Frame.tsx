import { ActionButton, Box, HStack, Text } from "@seed-design/react";
import type { CSSProperties, ReactNode } from "react";
import { goBack } from "../lib/router.tsx";
import { t } from "../lib/content.ts";
import { Ico, svgs } from "./icons.tsx";

/** 화면 한 장 — 구현 폭 360~480 유동 · 100dvh. 좌우 여백은 자식 구역이 한 번씩 (모든 섹션 같은 왼쪽 선) */
export function Frame({ children, bottom, className, dataFirst, firstFit, pending }: { children: ReactNode; bottom?: ReactNode; className?: string; dataFirst?: boolean; /** 첫 화면에 다 들게 줄일 수 있는 갈래 (30-10) — 글이면 그 값을 표시에 싣는다 */ firstFit?: boolean | string; /** 결과를 모르는 갈래 */ pending?: string }) {
  return (
    <div className={`app-frame${bottom ? " app-frame--bar" : ""}${className ? ` ${className}` : ""}`} data-first={dataFirst ? "" : undefined} data-first-fit={firstFit ? (firstFit === true ? "" : firstFit) : undefined} data-pending={pending}>
      <div className="app-frame__body">{children}</div>
      {bottom}
    </div>
  );
}

/** 좌우 여백 한 번 — 최상위 구역 */
export function Gutter({ children, style, className }: { children: ReactNode; style?: CSSProperties; className?: string }) {
  return (
    <Box paddingX="spacingX.globalGutter" className={className} style={style}>
      {children}
    </Box>
  );
}

/** 하위 화면 상단 — 뒤로 가기 + 제목 (t5Bold). 누르는 영역 x12 */
export function TopBar({ title, onBack, right, backTestId = "back-button", backLabel }: { title?: string; onBack?: () => void; right?: ReactNode; backTestId?: string; backLabel?: string }) {
  return (
    <HStack align="center" gap="x1" paddingX="x2" paddingTop="x2" style={{ minHeight: "var(--seed-dimension-x14)" }}>
      <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label={backLabel ?? t("common.back")} data-testid={backTestId} onClick={onBack ?? (() => goBack())} style={{ minWidth: "var(--seed-dimension-x12)", minHeight: "var(--seed-dimension-x12)" }}>
        <Ico svg={svgs.back} size="x6" />
      </ActionButton>
      {title ? (
        <Box flexGrow={1} style={{ minWidth: 0 }}>
          <Text textStyle="t5Bold" color="fg.neutral" maxLines={1}>
            {title}
          </Text>
        </Box>
      ) : (
        <Box flexGrow={1} />
      )}
      {right}
    </HStack>
  );
}

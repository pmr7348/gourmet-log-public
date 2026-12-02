import { ActionButton, Box, HStack, Text, VStack } from "@seed-design/react";
import type { ReactNode } from "react";
import { splitLead } from "../../../lib/content.ts";
import { Ico, svgs } from "../../../ui/icons.tsx";
import { SealStamp } from "../SealStamp/index.tsx";

type Props = {
  place: string;
  /** 「3번째」 */
  nthLabel: string;
  /** 첫 마디에 지난 메뉴가 들어간 한 문장 */
  sentence: string;
  photo?: string;
  appName: string;
  clock: string;
  dateLine: string;
  expanded: boolean;
  expandLabel: string;
  onToggle: () => void;
  onOpen: () => void;
  /** 카드 아래(평가 버튼 줄 · 안내) */
  children?: ReactNode;
};

/**
 * 잠금화면 알림 목업 틀 — 잠금화면(시계 · 날짜 + 어두운 배경) 위에 알림 카드 1장.
 * 카드 안은 B 순간(사진 가득 · 스크림 · 큰 n번째) + A 색(종이 · 먹 · 인주 도장). 사진이 없으면 종이 면 + 그릇 + 도장
 */
export function NotificationPreview({ place, nthLabel, sentence, photo, appName, clock, dateLine, expanded, expandLabel, onToggle, onOpen, children }: Props) {
  const { lead, rest } = splitLead(nthLabel);
  const hasPhoto = Boolean(photo);
  const ink = hasPhoto ? "fg.neutralInverted" : "fg.neutral";
  return (
    <Box position="relative" className="clip" display="flex" flexDirection="column" flexGrow={1} background="bg.neutralInverted" style={{ minHeight: "100dvh" }}>
      {hasPhoto ? <div aria-hidden style={{ position: "absolute", inset: "calc(var(--seed-dimension-x6) * -1)", backgroundImage: `url(${photo})`, backgroundSize: "cover", backgroundPosition: "center", filter: "blur(var(--seed-dimension-x6))" }} /> : null}
      <div aria-hidden style={{ position: "absolute", inset: 0, background: "var(--seed-color-palette-static-black-alpha-700)" }} />
      <VStack align="center" gap="x1" style={{ position: "relative", paddingTop: "calc(var(--seed-dimension-x16) + var(--seed-safe-area-top, 0px))", paddingBottom: "var(--seed-dimension-x8)" }}>
        <Text textStyle="t4Medium" color="fg.neutralInverted">
          {dateLine}
        </Text>
        <Text textStyle="t10Bold" color="fg.neutralInverted" className="tnum" style={{ lineHeight: 1.1 }}>
          {clock}
        </Text>
      </VStack>
      <VStack gap="x4" style={{ position: "relative", paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", paddingBottom: "calc(var(--seed-dimension-spacing-y-screen-bottom) + var(--seed-safe-area-bottom, 0px))" }}>
        <Box className="clip" background="bg.layerFloating" style={{ borderRadius: "var(--seed-radius-r4)", boxShadow: "var(--seed-shadow-s3)" }}>
          <HStack align="center" gap="x2" paddingX="x4" style={{ minHeight: "var(--seed-dimension-x12)" }}>
            <img src="/assets/2d-graphic/logo/mark-a.svg" alt={""} style={{ display: "block", width: "var(--seed-dimension-x5)", height: "var(--seed-dimension-x5)", borderRadius: "var(--seed-radius-r1)" }} />
            <Box flexGrow={1}>
              <Text textStyle="t3Medium" color="fg.neutralMuted">
                {appName}
              </Text>
            </Box>
            <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label={expandLabel} aria-expanded={expanded} data-testid="notification-expand" className="notif-toggle" onClick={onToggle} style={{ minWidth: "var(--seed-dimension-x12)", minHeight: "var(--seed-dimension-x12)", marginInlineEnd: "calc(var(--seed-dimension-x2) * -1)" }}>
              <Box display="flex" style={{ transform: expanded ? "rotate(180deg)" : undefined }}>
                <Ico svg={svgs.chevronDown} size="x5" color="fg.neutralMuted" />
              </Box>
            </ActionButton>
          </HStack>
          <button type="button" onClick={onOpen} className="focusable" data-testid="notification-card" style={{ position: "relative", display: "block", width: "100%", padding: 0, border: 0, background: "transparent", textAlign: "start", cursor: "pointer", aspectRatio: expanded ? "4 / 5" : "1 / 1", transition: "aspect-ratio var(--seed-duration-d4) var(--seed-timing-function-enter)" }}>
            {hasPhoto ? (
              <>
                <img src={photo} alt={""} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                <div className="scrim" />
              </>
            ) : (
              <VStack align="center" justify="center" gap="x3" style={{ position: "absolute", inset: 0, paddingBottom: "calc(var(--seed-dimension-x16) * 2)" }}>
                <img src="/assets/2d-graphic/icons/bowl-a.svg" alt={""} style={{ display: "block", width: "var(--seed-dimension-x12)", height: "var(--seed-dimension-x12)" }} />
                <SealStamp label={nthLabel} size="x16" />
              </VStack>
            )}
            <VStack gap="x1" style={{ position: "absolute", left: "var(--seed-dimension-x4)", right: "var(--seed-dimension-x4)", bottom: "var(--seed-dimension-x4)" }}>
              <Box display="flex" style={{ alignItems: "baseline", gap: "var(--seed-dimension-x1)" }}>
                <Text textStyle="t12Bold" color={ink} className="tnum" style={{ lineHeight: 1 }}>
                  {lead}
                </Text>
                <Text textStyle="t5Bold" color={ink}>
                  {rest}
                </Text>
              </Box>
              <Text textStyle="t7Bold" color={ink} maxLines={2} className="copy">
                {place}
              </Text>
              <Text textStyle="t4Regular" color={ink} className="copy" style={{ paddingTop: "var(--seed-dimension-x1)" }}>
                {sentence}
              </Text>
            </VStack>
          </button>
        </Box>
        {children}
      </VStack>
    </Box>
  );
}

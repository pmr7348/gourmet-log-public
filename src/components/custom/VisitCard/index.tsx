import { Badge, Box, Text, VStack } from "@seed-design/react";
import type { ReactNode } from "react";
import { PhotoSlot } from "../PhotoSlot/index.tsx";
import { SealStamp } from "../SealStamp/index.tsx";

type Props = {
  place: string;
  day: string;
  dow: string;
  summary: string;
  /** 「3번째」 같은 도장 문구 — 재방문이면 오른쪽에 인주 도장 */
  nth?: string;
  photo?: string;
  /** 식당 미정 꼬리표 — undecided 일 때 오른쪽 Badge (none · needs-check 보기에는 없음 · 23-7) */
  unmatchedBadge?: string;
  /** 이름 자리 갈래 — named(상호) · undecided(식당 미정 · 흐린 안내) · none(식당 없이 둔 방문 · 흐린 「식당 없음」) */
  placeKind?: "named" | "undecided" | "none";
  /** 날짜 열 · 타임라인 점 (기록함 · 식당 이력) */
  rail?: boolean;
  /** 타임라인 점을 채울지 (재방문) */
  filled?: boolean;
  /** 오른쪽 곁 요소(평가 글자 등) */
  aside?: ReactNode;
  /** 도장 대신 글자로 (한 화면 도장 2곳 제한 · 목록형 화면) */
  nthAsText?: boolean;
  onPress?: () => void;
  testId?: string;
};

/**
 * 한 방문 = 날짜 열 + 타임라인 점 + 썸네일 + 상호(최대 두 줄) + 한 줄 요약 + 도장.
 * 줄 전체가 탭 영역(높이 x16). 상호는 낱말 가운데서 줄을 바꾸지 않는다 (keep-all).
 */
export function VisitCard({ place, day, dow, summary, nth, photo, unmatchedBadge, placeKind = "named", rail = true, filled = false, aside, nthAsText, onPress, testId }: Props) {
  return (
    <button
      type="button"
      className="press focusable"
      data-testid={testId}
      onClick={onPress}
      style={{ alignItems: "center", gap: "var(--seed-dimension-x3)", paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", minHeight: "var(--seed-dimension-x16)" }}
    >
      <VStack align="center" flexShrink={0} style={{ width: "var(--seed-dimension-x8)" }}>
        <Text textStyle="t6Bold" color="fg.neutral" className="tnum" style={{ lineHeight: 1.2 }}>
          {day}
        </Text>
        <Text textStyle="t2Regular" color="fg.neutralMuted">
          {dow}
        </Text>
      </VStack>
      {rail ? (
        <>
          <Box position="relative" flexShrink={0} alignSelf="stretch" aria-hidden style={{ width: "var(--seed-dimension-x3)" }}>
            <Box position="absolute" background="stroke.neutralMuted" style={{ top: 0, bottom: 0, left: "50%", width: "1px" }} />
            <Box
              position="absolute"
              background={filled ? "bg.neutralInverted" : "bg.layerDefault"}
              style={{ top: "50%", left: "50%", width: "var(--seed-dimension-x2_5)", height: "var(--seed-dimension-x2_5)", transform: "translate(-50%, -50%)", boxSizing: "border-box", borderRadius: "var(--seed-radius-full)", border: `1px solid ${filled ? "var(--seed-color-bg-neutral-inverted)" : "var(--seed-color-fg-neutral-subtle)"}` }}
            />
          </Box>
        </>
      ) : null}
      <PhotoSlot src={photo} alt={photo ? place : ""} width="var(--seed-dimension-x12)" radius="r1" />
      <VStack gap="x1" flexGrow={1} style={{ minWidth: 0, paddingBlock: "var(--seed-dimension-x2)" }}>
        {/* 흐린 안내(식당 미정 · 식당 없음)는 굵기 · 색 둘 다 상호와 다르다 — 가게 이름처럼 읽히지 않게 (23-7) */}
        {placeKind === "named" ? (
          <Text textStyle="t5Bold" color="fg.neutral" maxLines={2} className="copy">
            {place}
          </Text>
        ) : (
          <Text textStyle="t5Regular" color="fg.neutralMuted" maxLines={2} className="copy" data-place-kind={placeKind}>
            {place}
          </Text>
        )}
        {summary ? (
          <Text textStyle="t3Regular" color="fg.neutralMuted" maxLines={1}>
            {summary}
          </Text>
        ) : null}
      </VStack>
      {aside}
      {placeKind === "undecided" && unmatchedBadge ? (
        <Badge variant="weak" tone="neutral" size="medium" className="nowrap" style={{ flexShrink: 0 }}>
          {unmatchedBadge}
        </Badge>
      ) : nth && nthAsText ? (
        <Text textStyle="t3Bold" color="fg.neutralMuted" className="nowrap tnum" style={{ flexShrink: 0 }}>
          {nth}
        </Text>
      ) : nth ? (
        <SealStamp label={nth} />
      ) : null}
    </button>
  );
}

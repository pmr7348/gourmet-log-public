import { Badge, Box, Text, VStack, VisuallyHidden } from "@seed-design/react";
import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import { prefersReducedMotion, sleep, tokenMs } from "../../../lib/tokenMs.ts";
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
  /** 알림이 가리킨 방문 줄 — 이 줄 하나만 바탕이 켜졌다 머문 뒤 꺼진다 (29-12). 낭독 글은 줄 이름 앞에 붙는다 */
  highlight?: "arrival";
  arrivalLabel?: string;
  /** 켜진 채로 둔다 — 시안(캡처 · 검수) 주소에서만 응답이 준다. 실제 알림으로 열 때는 한 번 켜졌다 꺼진다 */
  arrivalHold?: boolean;
};

/** 강조가 켜진 채 머무는 시간(ms) — 판정 값(29-12) · 상수 한 곳 */
const ARRIVAL_HOLD_MS = 1500;

/** 켜짐(d3) → 머묾 → 꺼짐(d6) 한 번. 화면 전환(d5)이 끝난 뒤 시작한다 · 움직임 줄이기는 CSS 가 전환을 없앤다 */
function useArrival(on: boolean, hold: boolean): boolean {
  const [lit, setLit] = useState(false);
  useEffect(() => {
    if (!on) return;
    let alive = true;
    void (async () => {
      await sleep(prefersReducedMotion() ? 0 : tokenMs("--seed-duration-d5"));
      if (!alive) return;
      setLit(true);
      if (hold) return;
      await sleep(ARRIVAL_HOLD_MS);
      if (alive) setLit(false);
    })();
    return () => {
      alive = false;
    };
  }, [on, hold]);
  return lit;
}

/**
 * 한 방문 = 날짜 열 + 타임라인 점 + 썸네일 + 상호(최대 두 줄) + 한 줄 요약 + 도장.
 * 줄 전체가 탭 영역(높이 x16). 상호는 낱말 가운데서 줄을 바꾸지 않는다 (keep-all).
 */
export function VisitCard({ place, day, dow, summary, nth, photo, unmatchedBadge, placeKind = "named", rail = true, filled = false, aside, nthAsText, onPress, testId, highlight, arrivalLabel, arrivalHold }: Props) {
  const lit = useArrival(highlight === "arrival", Boolean(arrivalHold));
  return (
    <button
      type="button"
      className="press focusable visit-card"
      data-arrival={highlight === "arrival" ? (lit ? "on" : "off") : undefined}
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
        {highlight === "arrival" && arrivalLabel ? <VisuallyHidden>{arrivalLabel}</VisuallyHidden> : null}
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

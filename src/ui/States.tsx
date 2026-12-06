import { Box, ContentPlaceholder, HStack, InlineBanner, Skeleton, Text, VStack } from "@seed-design/react";
import type { ReactNode } from "react";
import { useState } from "react";
import { Sentences } from "./Copy.tsx";
import { Gutter } from "./Frame.tsx";

const ART = "/assets/2d-graphic/illustrations/";
export type Art = "empty-records" | "scan-photos" | "no-location" | "receipt";

/** 상태 그림 — 새 그림(image)을 먼저 보이고, 아직 파일이 없으면 예전 그림, 그것도 없으면 자리만 비운다 (깨진 이미지 없음) */
function StateArt({ art, image }: { art: Art; image?: string }) {
  const srcs = [...(image ? [`/assets/2d-graphic/${image}`] : []), `${ART}${art}-a.svg`];
  const [step, setStep] = useState(0);
  if (step >= srcs.length) return <span aria-hidden style={{ display: "block", width: "100%", height: "100%" }} />;
  return <img src={srcs[step]} alt={""} onError={() => setStep(step + 1)} style={{ height: "100%", width: "100%", maxWidth: "none", aspectRatio: "auto" }} />;
}

/** 빈 · 오류 상태 한 짜임 (13-12) — 그림 → 제목 t5Bold → 본문 t4Regular muted(balance) → 같은 하단 고정 바의 주 행동 */
export function EmptyState({ art, image, title, body, action, secondary, tid, extra, wideExtra, notice, noticeInline, compact, live, titleTid, bodyTid, bodyFlash, titleSentences, foldArt, foldBody, top, below }: { art: Art; image?: string; title?: string; body?: string; action?: ReactNode; secondary?: ReactNode; tid?: string; /** 본문 아래 한 줄 · 보조 행동(상태 안내) — 본문과 x4 */ extra?: ReactNode; /** 안내 상자 · 띠 — 화면 gutter 폭(x 17 · 폭 화면−34)으로 본문 아래 x4 에 선다(21-2 pn-04) */ wideExtra?: ReactNode; /** 본문 맨 아래 · 하단 바 바로 위에 붙는 한 줄(위 간격 x3) — 위치 전송 고지 */ notice?: ReactNode; /** notice 를 하단 바 위가 아니라 본문 바로 아래 x3 에 둔다(그림 · 제목 · 본문 · 상자를 한 묶음으로 가운데 정렬 — 20-20 ①) */ noticeInline?: boolean; /** 그림 · 위아래 여백을 줄여 고지 + 두 버튼 바까지 한 화면에 들어오게 한다(empty-recent) */ compact?: boolean; /** 제목 · 본문을 상태가 바뀔 때 한 번 읽히는 알림 영역으로 (role=status · aria-live=polite) */ live?: boolean; titleTid?: string; bodyTid?: string; /** 요청 수 제한 안내 — 숫자가 있으면 본문이 안내 줄 모양(rate-note)이 되고, 값이 바뀔 때마다 한 번 강조된다 */ bodyFlash?: number; /** 제목이 두 문장 이상이면 문장마다 한 줄로 (13-7a) */ titleSentences?: boolean; /** 360×800 에서 주 행동이 밀릴 때 그림을 줄이거나(shrink) 숨긴다(hide) — 빈 홈 (23-6) */ foldArt?: "" | "shrink" | "hide"; /** 본문 한 줄을 접는다 (23-6 ②) */ foldBody?: boolean; /** 위에서부터 쌓는다(세로 가운데 아님) — 위 x8 · 그림 compact (25-7) */ top?: boolean; /** 안내 묶음 아래 화면 폭 전체로 서는 구역들 (25-7) */ below?: ReactNode }) {
  return (
    <>
    <Gutter style={{ flex: top ? "none" : 1, display: "flex", flexDirection: "column" }}>
      <VStack align="center" justify={top ? "flex-start" : "center"} gap={compact ? "x4" : top ? "x3" : "x6"} data-testid={tid} data-fold-art={foldArt || undefined} data-fold-body={foldBody ? "" : undefined} style={{ flex: top ? "none" : 1, paddingBlock: top ? "var(--seed-dimension-x4) 0" : compact ? "var(--seed-dimension-x3)" : "var(--seed-dimension-x12)" }}>
        <ContentPlaceholder.Root className="state-art" style={{ width: compact || top ? "calc(var(--seed-dimension-x16) * 2.5)" : "calc(var(--seed-dimension-x16) * 3.5)", height: "auto", aspectRatio: "4 / 3", backgroundColor: "transparent" }}>
          <ContentPlaceholder.Asset>
            <StateArt art={art} image={image} />
          </ContentPlaceholder.Asset>
        </ContentPlaceholder.Root>
        <VStack gap="x2" align="center" role={live ? "status" : undefined} aria-live={live ? "polite" : undefined} style={{ textAlign: "center", maxWidth: "calc(var(--seed-dimension-x16) * 5)" }}>
          {title ? (
            <Text textStyle="t5Bold" color="fg.neutral" className="copy" data-testid={titleTid}>
              {titleSentences ? <Sentences text={title} /> : title}
            </Text>
          ) : null}
          {body ? (
            <div key={bodyFlash} className={`state-body${bodyFlash === undefined ? "" : ` rate-note${bodyFlash > 0 ? " rate-note--flash" : ""}`}`}>
              <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid={bodyTid}>
                <Sentences text={body} />
              </Text>
            </div>
          ) : null}
          {extra ? (
            <VStack gap="x2" align="stretch" style={{ width: "100%", marginTop: "var(--seed-dimension-x2)", textAlign: "start" }}>
              {extra}
            </VStack>
          ) : null}
        </VStack>
        {wideExtra ? <div style={{ width: "100%", marginTop: "calc(var(--seed-dimension-x4) - var(--seed-dimension-x6))" }}>{wideExtra}</div> : null}
        {notice && noticeInline ? <div style={{ width: "100%", marginTop: "calc(var(--seed-dimension-x3) - var(--seed-dimension-x6))" }}>{notice}</div> : null}
      </VStack>
      {notice && !noticeInline ? <div style={{ marginTop: "auto", paddingBottom: "var(--seed-dimension-x3)" }}>{notice}</div> : null}
    </Gutter>
    {below}
    {action || secondary ? (
      <div className="bottom-bar">
        <VStack gap="x2">
          {action}
          {secondary}
        </VStack>
      </div>
    ) : null}
    </>
  );
}

/** 목록 로딩 — 줄 구조(날짜 · 썸네일 · 이름 · 요약) 그대로의 Skeleton */
export function SkeletonRows({ count = 6, dateColumn = true }: { count?: number; dateColumn?: boolean }) {
  return (
    <VStack role="status" aria-busy="true">
      {Array.from({ length: count }, (_, i) => (
        <HStack key={i} gap="x3" align="center" paddingX="spacingX.globalGutter" style={{ minHeight: "var(--seed-dimension-x16)" }}>
          {dateColumn ? <Skeleton width="x8" height="x10" radius="8" /> : null}
          <Skeleton width="x12" height="x12" radius="8" />
          <VStack gap="x2" flexGrow={1}>
            <Skeleton width={i % 3 === 0 ? "calc(var(--seed-dimension-x16) * 3.5)" : "calc(var(--seed-dimension-x16) * 2.5)"} height="x4" radius="8" />
            <Skeleton width="calc(var(--seed-dimension-x16) * 1.5)" height="x3" radius="8" />
          </VStack>
        </HStack>
      ))}
    </VStack>
  );
}

/** 검색 결과의 식당 줄 뼈대 — 썸네일 없이 이름 · 분류 두 줄(왼쪽) + 「N번 방문 ›」 자리(오른쪽 짧은 막대 + ›) (rv-r2-20 · CandidateRow 와 같은 높이) */
function SkeletonPlaceLines({ count = 2 }: { count?: number }) {
  return (
    <VStack role="status" aria-busy="true">
      {Array.from({ length: count }, (_, i) => (
        <HStack key={i} gap="x3" align="center" paddingX="spacingX.globalGutter" style={{ minHeight: "var(--seed-dimension-x16)", paddingBlock: "var(--seed-dimension-x3)" }}>
          <VStack gap="x2" flexGrow={1}>
            <Skeleton width={i % 2 === 0 ? "calc(var(--seed-dimension-x16) * 3)" : "calc(var(--seed-dimension-x16) * 2.25)"} height="x4" radius="8" />
            <Skeleton width="calc(var(--seed-dimension-x16) * 1.25)" height="x3" radius="8" />
          </VStack>
          <Skeleton width="x12" height="x4" radius="8" />
          <Skeleton width="x5" height="x5" radius="8" />
        </HStack>
      ))}
    </VStack>
  );
}

/** 검색 결과 뼈대 — 필터 바 · 개수 줄 · 식당 구역(머리 + 두 줄) · 방문 구역(머리 + 월 머리 + 날짜 열 줄) 을 실제 순서대로 (rv-r2-20) */
export function SkeletonSearchResults() {
  return (
    <VStack gap="x4">
      <Gutter>
        <Skeleton width="100%" height="x10" radius="8" />
      </Gutter>
      <Gutter>
        <Skeleton width="calc(var(--seed-dimension-x16) * 2)" height="x3" radius="8" />
      </Gutter>
      <VStack gap="x2">
        <Gutter>
          <Skeleton width="x16" height="x4" radius="8" />
        </Gutter>
        <SkeletonPlaceLines count={2} />
      </VStack>
      <VStack gap="x2">
        <Gutter>
          <Skeleton width="x16" height="x4" radius="8" />
        </Gutter>
        <SkeletonVisitMonths rail={false} groups={[3]} />
      </VStack>
    </VStack>
  );
}

/** 근처 로딩 뼈대 — 기준 안내 줄(+ 다시 찾기 자리) · 구분선 · 썸네일(x14) / 이름 · 마지막 메뉴 · 방문 수 줄 / 거리 열 / › 를 실제 줄과 같게 (rv-r2-20) */
export function SkeletonPlaceRows({ count = 5 }: { count?: number }) {
  return (
    <>
      <HStack gap="x2" align="center" justify="space-between" paddingX="spacingX.globalGutter" style={{ minHeight: "var(--seed-dimension-x12)", paddingBottom: "var(--seed-dimension-x1)" }}>
        <Skeleton width="calc(var(--seed-dimension-x16) * 3)" height="x4" radius="8" />
        <Skeleton width="calc(var(--seed-dimension-x16) * 1.5)" height="x4" radius="8" />
      </HStack>
      <div style={{ borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" }} />
      <VStack>
        {Array.from({ length: count }, (_, i) => (
          <HStack key={i} gap="x3" align="center" paddingX="spacingX.globalGutter" style={{ minHeight: "var(--seed-dimension-x16)", paddingBlock: "var(--seed-dimension-x3)" }}>
            <Skeleton width="x14" height="x14" radius="8" />
            <VStack gap="x1" flexGrow={1}>
              <Skeleton width={i % 3 === 0 ? "calc(var(--seed-dimension-x16) * 2.5)" : "calc(var(--seed-dimension-x16) * 2)"} height="x5" radius="8" />
              <Skeleton width="calc(var(--seed-dimension-x16) * 2)" height="x3" radius="8" />
              <Skeleton width="calc(var(--seed-dimension-x16) * 1.25)" height="x6" radius="8" />
            </VStack>
            <Skeleton width="x12" height="x5" radius="8" />
            <Skeleton width="x5" height="x5" radius="8" />
          </HStack>
        ))}
      </VStack>
    </>
  );
}

/** 기록함 위쪽 두 자리 — 확인 필요 안내 상자(제목 + 두 줄 + 링크)와 「근처에서 가본 곳」 줄. 실제 순서 · 높이와 같게 둬 다 불러와도 목록이 밀리지 않는다 (rv-r2-20) */
export function SkeletonHomeHead() {
  return (
    <>
      <Gutter style={{ paddingBottom: "var(--seed-dimension-x3)" }}>
        <HStack gap="x3" align="center" style={{ borderRadius: "var(--seed-radius-r3)", background: "var(--seed-color-bg-neutral-weak)", padding: "var(--seed-dimension-x4)" }}>
          <VStack gap="x2" flexGrow={1}>
            <Skeleton width="calc(var(--seed-dimension-x16) * 2)" height="x4" radius="8" />
            <Skeleton width="calc(var(--seed-dimension-x16) * 3)" height="x3" radius="8" />
          </VStack>
          <Skeleton width="x12" height="x4" radius="8" />
        </HStack>
      </Gutter>
      <Box style={{ borderTop: "1px solid var(--seed-color-stroke-neutral-muted)", borderBottom: "1px solid var(--seed-color-stroke-neutral-muted)" }}>
        <Gutter>
          <HStack gap="x2" align="center" style={{ minHeight: "var(--seed-dimension-x12)" }}>
            <Skeleton width="x5" height="x5" radius="8" />
            <Skeleton width="calc(var(--seed-dimension-x16) * 2.5)" height="x4" radius="8" />
          </HStack>
        </Gutter>
      </Box>
    </>
  );
}

/** 기록함 로딩 뼈대 (13-7 Skeleton 일치 · rv-q14) — 월 머리 줄(글자 + 가는 선) · 날짜 열 · 타임라인 선과 점 · 썸네일 · 두 줄 글을 실제 목록과 같은 자리 · 같은 높이로 */
export function SkeletonVisitMonths({ rows = 3, rail = true, groups }: { rows?: number; rail?: boolean; groups?: number[] }) {
  return (
    <VStack gap="x6">
      {(groups ?? [rows, 2]).map((n, g) => (
        <VStack key={g}>
          <HStack gap="x3" align="center" paddingX="spacingX.globalGutter" paddingBottom="x1">
            <Skeleton width="x16" height="x4" radius="8" />
            <div style={{ flexGrow: 1, height: "1px", background: "var(--seed-color-stroke-neutral-muted)" }} />
          </HStack>
          {Array.from({ length: n }, (_, i) => (
            <HStack key={i} gap="x3" align="center" paddingX="spacingX.globalGutter" style={{ minHeight: "var(--seed-dimension-x16)" }}>
              <VStack align="center" gap="x1" flexShrink={0} style={{ width: "var(--seed-dimension-x8)" }}>
                <Skeleton width="x6" height="x5" radius="8" />
                <Skeleton width="x4" height="x2" radius="8" />
              </VStack>
              {rail ? (
              <Box position="relative" flexShrink={0} alignSelf="stretch" aria-hidden style={{ width: "var(--seed-dimension-x3)" }}>
                <Box position="absolute" background="stroke.neutralMuted" style={{ top: 0, bottom: 0, left: "50%", width: "1px" }} />
                <Box position="absolute" background="bg.layerDefault" style={{ top: "50%", left: "50%", width: "var(--seed-dimension-x2_5)", height: "var(--seed-dimension-x2_5)", transform: "translate(-50%, -50%)", boxSizing: "border-box", borderRadius: "var(--seed-radius-full)", border: "1px solid var(--seed-color-fg-neutral-subtle)" }} />
              </Box>
              ) : null}
              <Skeleton width="x12" height="x12" radius="8" />
              <VStack gap="x1" flexGrow={1} style={{ paddingBlock: "var(--seed-dimension-x2)" }}>
                <Skeleton width={i % 2 === 0 ? "calc(var(--seed-dimension-x16) * 2.5)" : "calc(var(--seed-dimension-x16) * 1.75)"} height="x5" radius="8" />
                <Skeleton width="calc(var(--seed-dimension-x16) * 1.5)" height="x3" radius="8" />
              </VStack>
            </HStack>
          ))}
        </VStack>
      ))}
    </VStack>
  );
}

/** 안내 줄 — 차분한 InlineBanner (사과 · 독촉 없음) */
export function Notice({ text, action, tid }: { text: string; action?: ReactNode; tid?: string }) {
  return (
    <Box paddingX="spacingX.globalGutter" data-testid={tid}>
      <InlineBanner.Root variant="neutralWeak" style={{ borderRadius: "var(--seed-radius-r3)" }}>
        <InlineBanner.Content>
          <InlineBanner.Description>{text}</InlineBanner.Description>
        </InlineBanner.Content>
        {action}
      </InlineBanner.Root>
    </Box>
  );
}

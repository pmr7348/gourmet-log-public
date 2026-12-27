import { ActionButton, Box, HStack, Text, VStack } from "@seed-design/react";
import { Fragment, type ReactNode } from "react";
import { Ico, svgs } from "../../../ui/icons.tsx";
import { SealStamp } from "../SealStamp/index.tsx";

type Props = {
  place: string;
  /** 「3번째」 — 알림이 떠올리는 지난 방문의 번째 (도장 안 말은 common.nth.ordinal 만 · 23-8) */
  nthLabel: string;
  /** 「지난 방문 {날짜}」 — 도장 오른쪽 줄. 키가 정해지기 전에는 비워 둔다(문구를 지어 넣지 않는다) */
  lastVisitLine?: string;
  /** 한 문장 — repeat 는 첫 마디에 지난 메뉴가 들어간 문장 · past-rating 은 자르지 않은 전체 문장(읽기 도구용) */
  sentence: string;
  /** repeat = 지금까지의 알림 문장 · past-rating = 지난 메뉴 + 평가(+ 이유 하나) 한 문장 (design-rules 22-2) */
  sentenceKind?: "repeat" | "past-rating";
  /** past-rating 의 문구 틀 — 메뉴 · 평가 · 이유 자리에 표지(MENU_MARK · RATING_MARK · REASON_MARK)를 넣어 만든 글 */
  sentenceTemplate?: string;
  menuText?: string;
  ratingText?: string;
  /** 첫째 이유의 짧은 이름 — 없으면 이유 조각이 통째로 빠진다 */
  reasonText?: string;
  photo?: string;
  appName: string;
  clock: string;
  dateLine: string;
  /** 펼침 단추를 둘지 — past-rating(default)은 펼칠 것이 없어 false */
  expandable?: boolean;
  expanded: boolean;
  expandLabel: string;
  onToggle: () => void;
  onOpen: () => void;
  /** 카드 머리 보조 글 — 「재방문 알림」 · 「근처 알림」 (앱 이름 오른쪽 · 채널 이름이 아니라 알림 안의 글 · 29-13) */
  kindLabel?: string;
  /** passing = 근처 알림 — 맨 위 도장 줄(도장 + 지난 방문 날짜)을 내지 않는다. 날짜 줄 없는 도장은 이번 방문 수로 읽히기 때문 (23-8 · pc-168) */
  variant?: "default" | "passing";
  /** 카드 아래(평가 버튼 줄 · 안내) */
  children?: ReactNode;
};

/**
 * 잠금화면 알림 목업 틀 — 잠금화면(시계 · 날짜 + 어두운 배경) 위에 알림 카드 1장.
 * 카드 안은 B 순간(사진 가득 · 스크림 · 큰 n번째) + A 색(종이 · 먹 · 인주 도장). 사진이 없으면 종이 면 + 그릇 + 도장
 */
export const MENU_MARK = "\u0001";
export const RATING_MARK = "\u0002";
export const REASON_MARK = "\u0003";

/** 문구 틀을 표지에서 나눠 평가 낱말만 굵게 그린다. 구분점 앞 공백은 줄 안 끊김 공백으로 바꿔 점이 줄 머리에 오지 않게 한다 (문구 값은 그대로) */
function pastSentence(template: string, menu: string, rating: string, reason: string | undefined): ReactNode {
  const drop = reason === undefined;
  let tpl = template;
  // 이유가 없으면 이유 자리와 그 앞 구분(공백 + 점 + 공백)이 통째로 빠진다 — 이유 없는 방문은 별도 문구 키를 쓰므로 방어용
  if (drop) tpl = tpl.replace(/\s*·\s*\u0003/, "");
  return tpl.split(/(\u0001|\u0002|\u0003)/).map((part, i) => {
    if (part === MENU_MARK) return <Fragment key={i}>{menu}</Fragment>;
    if (part === RATING_MARK)
      return (
        <Text key={i} as="span" textStyle="t4Bold" style={{ whiteSpace: "nowrap" }} data-testid="notification-rating">
          {rating}
        </Text>
      );
    if (part === REASON_MARK) return <Fragment key={i}>{reason}</Fragment>;
    return <Fragment key={i}>{part.replace(/\s·/g, "\u00A0·")}</Fragment>;
  });
}

export function NotificationPreview({ place, nthLabel, lastVisitLine, sentence, sentenceKind = "repeat", sentenceTemplate, menuText, ratingText, reasonText, photo, appName, clock, dateLine, expandable = true, expanded, expandLabel, onToggle, onOpen, kindLabel, variant = "default", children }: Props) {
  const hasPhoto = Boolean(photo);
  const past = sentenceKind === "past-rating" && sentenceTemplate !== undefined && menuText !== undefined && ratingText !== undefined;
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
            <HStack align="center" gap="x2" flexGrow={1} style={{ minWidth: 0 }}>
              <Text textStyle="t3Medium" color="fg.neutralMuted" className="notif-appname">
                {appName}
              </Text>
              {kindLabel ? (
                <>
                  <span aria-hidden className="notif-dot" />
                  <Text textStyle="t3Regular" color="fg.neutralMuted" className="nowrap" data-testid="notification-kind" style={{ flexShrink: 0 }}>
                    {kindLabel}
                  </Text>
                </>
              ) : null}
            </HStack>
            {expandable ? (
            <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label={expandLabel} aria-expanded={expanded} data-testid="notification-expand" className="notif-toggle" onClick={onToggle} style={{ minWidth: "var(--seed-dimension-x12)", minHeight: "var(--seed-dimension-x12)", marginInlineEnd: "calc(var(--seed-dimension-x2) * -1)" }}>
              <Box display="flex" style={{ transform: expanded ? "rotate(180deg)" : undefined }}>
                <Ico svg={svgs.chevronDown} size="x5" color="fg.neutralMuted" />
              </Box>
            </ActionButton>
            ) : null}
          </HStack>
          <button type="button" onClick={onOpen} className="focusable" data-testid="notification-card" aria-label={past ? [variant === "passing" ? "" : nthLabel, place, sentence].filter(Boolean).join(" ") : undefined} style={{ position: "relative", display: "block", width: "100%", padding: 0, border: 0, background: "transparent", textAlign: "start", cursor: "pointer", aspectRatio: expandable && expanded ? "4 / 5" : "1 / 1", transition: "aspect-ratio var(--seed-duration-d4) var(--seed-timing-function-enter)" }}>
            {hasPhoto ? (
              <>
                <img src={photo} alt={""} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
              </>
            ) : (
              <VStack align="center" justify="center" gap="x3" style={{ position: "absolute", inset: 0, paddingBottom: "calc(var(--seed-dimension-x16) * 2.5)" }}>
                <img src="/assets/2d-graphic/icons/bowl-a.svg" alt={""} style={{ display: "block", width: "var(--seed-dimension-x12)", height: "var(--seed-dimension-x12)" }} />
              </VStack>
            )}
            <VStack gap="x2" style={{ position: "absolute", left: 0, right: 0, bottom: 0, paddingInline: "var(--seed-dimension-x4)", paddingBottom: "var(--seed-dimension-x4)", paddingTop: "calc(var(--seed-dimension-x16) + var(--seed-dimension-x4))", isolation: "isolate" }}>
              {/* 사진 위 스크림(23-14 ⑦) — 글 묶음에 붙어 도장 묶음 윗면보다 x20 위에서 시작한다. 새 토큰 · 판 없음: 값은 4-1 의 alpha-900 → 300 → 투명(800 단계 없음 · ag-09). 글 묶음 윗 여백 x20 */}
              {hasPhoto ? <div aria-hidden style={{ position: "absolute", inset: 0, zIndex: -1, pointerEvents: "none", background: "linear-gradient(to bottom, transparent 0, var(--seed-color-palette-static-black-alpha-300) var(--seed-dimension-x4), var(--seed-color-palette-static-black-alpha-900) calc(var(--seed-dimension-x16) * 2), var(--seed-color-palette-static-black-alpha-900) 100%)" }} /> : null}
              {/* 맨 위 줄 — 도장 + 지난 방문 날짜 줄이 한 묶음 · 같은 가운데선 (23-8 · pc-168). 사진 위에서는 도장 뒤에 판을 깔아 스크림 위 대비를 지킨다 */}
              {variant === "passing" ? null : (
                <HStack align="center" gap="x3" data-testid="notification-stamp-row">
                  {hasPhoto ? (
                    <Box background="bg.layerDefault" style={{ borderRadius: "var(--seed-radius-r3)", padding: "var(--seed-dimension-x1)", flexShrink: 0 }}>
                      <SealStamp label={nthLabel} size="x12" />
                    </Box>
                  ) : (
                    <SealStamp label={nthLabel} size="x12" />
                  )}
                  {lastVisitLine ? (
                    <Text textStyle="t4Medium" color={ink} className="copy" data-testid="notification-last-visit">
                      {lastVisitLine}
                    </Text>
                  ) : null}
                </HStack>
              )}
              <Text textStyle="t7Bold" color={ink} maxLines={2} className="copy">
                {place}
              </Text>
              {past ? (
                <Text textStyle="t4Regular" color={ink} maxLines={2} className="copy" data-testid="notification-sentence" style={{ paddingTop: "var(--seed-dimension-x1)" }}>
                  {pastSentence(sentenceTemplate, menuText, ratingText, reasonText)}
                </Text>
              ) : (
                <Text textStyle="t4Regular" color={ink} className="copy" data-testid="notification-sentence" style={{ paddingTop: "var(--seed-dimension-x1)" }}>
                  {sentence}
                </Text>
              )}
            </VStack>
          </button>
        </Box>
        {children}
      </VStack>
    </Box>
  );
}

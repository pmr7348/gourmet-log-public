import { Box, Text, VStack } from "@seed-design/react";
import { useState } from "react";
import { splitLead } from "../../../lib/content.ts";

type Props = {
  place: string;
  /** 「3번 갔어요」 — 맨 앞 숫자는 크게 (도장이 아니라 글자 · 23-3) */
  visitsLabel: string;
  /** 먹은 메뉴 (금액은 넣지 않는다) */
  menus: string[];
  /** 평가 글자(좋음 · 보통 · 별로) */
  rating?: string;
  /** 마지막 방문 글자 */
  lastLabel?: string;
  photo?: string;
  brandName: string;
  /** full: 식당 상세 공유 카드 · mini: 소개 2쪽 축소판(높이 = 틀 높이 − x8 · 4:5 · 눌리지 않음 · role=img) */
  size?: "full" | "mini";
  /** mini 의 그림 이름 */
  alt?: string;
  testId?: string;
};

/**
 * 한 장 보여주기 카드 — B 순간(사진 비중 · 스크림 · 큰 숫자)에 A 색 · 글자. 4:5 세로.
 * 사진이 없으면 종이 면 + 그릇 아이콘만(도장 없음 — 식당 단위 카드라 「이 방문」이 없다).
 */
export function ShareCard({ place, visitsLabel, menus, rating, lastLabel, photo, brandName, size = "full", alt, testId }: Props) {
  const [failed, setFailed] = useState(false);
  const hasPhoto = Boolean(photo) && !failed;
  const { lead, rest } = splitLead(visitsLabel);
  const ink = hasPhoto ? "fg.neutralInverted" : "fg.neutral";
  const sub = hasPhoto ? "fg.neutralInverted" : "fg.neutralMuted";
  if (size === "mini") {
    // 소개 2쪽 축소판 (24-2 A 전체 축소) — 카드 전체가 틀 안에 · 글 크기는 횟수 t8 · 「번 갔어요」 t3 · 이름 t5 · 메뉴 t2 · 마지막 방문 · 평가 t1(이 아래로 내려가지 않는다)
    return (
      <Box
        position="relative"
        background="bg.layerFloating"
        data-testid={testId}
        className="clip share-mini"
        role={alt ? "img" : undefined}
        aria-label={alt}
        style={{ aspectRatio: "4 / 5", borderRadius: "var(--seed-radius-r3)", boxShadow: "var(--seed-shadow-s3)" }}
      >
        {hasPhoto ? (
          <>
            <img src={photo} alt={""} onError={() => setFailed(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            <div className="share-mini__scrim" />
          </>
        ) : null}
        <div className="share-mini__chip">
          <img src="/assets/2d-graphic/logo/lockup-a.svg" alt={brandName} />
        </div>
        <div className="share-mini__text">
          <Box display="flex" style={{ alignItems: "baseline", gap: 0 }}>
            <Text textStyle="t8Bold" color={ink} className="tnum" style={{ lineHeight: 1 }}>
              {lead}
            </Text>
            <Text textStyle="t3Bold" color={ink}>
              {rest}
            </Text>
          </Box>
          <Text textStyle="t5Bold" color={ink} maxLines={1}>
            {place}
          </Text>
          {menus.length ? (
            <Text textStyle="t2Regular" color={sub} maxLines={1}>
              {menus.join(" · ")}
            </Text>
          ) : null}
          {rating || lastLabel ? (
            <Text textStyle="t1Medium" color={sub} maxLines={2} className="copy" data-testid="share-card-meta">
              {lastLabel ? <span className="chunk">{lastLabel}</span> : null}
              {lastLabel && rating ? " " : null}
              {rating ? <span className="chunk">{rating}</span> : null}
            </Text>
          ) : null}
        </div>
      </Box>
    );
  }
  return (
    <Box
      position="relative"
      background="bg.layerFloating"
      data-testid={testId}
      className="clip share-full"
      style={{ aspectRatio: "4 / 5", borderRadius: "var(--seed-radius-r4)", boxShadow: "var(--seed-shadow-s3)", boxSizing: "border-box", border: hasPhoto ? "0" : "1px solid var(--seed-color-stroke-neutral-muted)" }}
    >
      {hasPhoto ? (
        <>
          <img src={photo} alt={""} onError={() => setFailed(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <div className="scrim" />
        </>
      ) : (
        <VStack align="center" justify="center" gap="x4" style={{ position: "absolute", inset: 0, paddingBottom: "calc(var(--seed-dimension-x16) * 2.5)" }}>
          <img src="/assets/2d-graphic/icons/bowl-a.svg" alt={""} style={{ display: "block", width: "var(--seed-dimension-x16)", height: "var(--seed-dimension-x16)" }} />
        </VStack>
      )}
      <Box position="absolute" style={{ top: "var(--seed-dimension-x4)", left: "var(--seed-dimension-x4)" }}>
        <Box display="flex" alignItems="center" background="bg.layerDefault" style={{ borderRadius: "var(--seed-radius-r2)", padding: "var(--seed-dimension-x1) var(--seed-dimension-x2)" }}>
          <img src="/assets/2d-graphic/logo/lockup-a.svg" alt={brandName} style={{ display: "block", height: "var(--seed-dimension-x6)", width: "auto" }} />
        </Box>
      </Box>
      <VStack position="absolute" gap="x2" style={{ left: "var(--seed-dimension-x5)", right: "var(--seed-dimension-x5)", bottom: "var(--seed-dimension-x5)" }}>
        <Box display="flex" style={{ alignItems: "baseline", gap: 0 }}>
          <Text textStyle="t12Bold" color={ink} className="tnum" style={{ lineHeight: 1 }}>
            {lead}
          </Text>
          <Text textStyle="t5Bold" color={ink}>
            {rest}
          </Text>
        </Box>
        <Text textStyle="t8Bold" color={ink} maxLines={2} className="copy">
          {place}
        </Text>
        {menus.length ? (
          <Text textStyle="t4Regular" color={sub} maxLines={2} className="copy">
            {menus.join(" · ")}
          </Text>
        ) : null}
        {rating || lastLabel ? (
          // 한 줄에 자르지 않고 최대 두 줄 — 평가 한 덩어리는 nowrap 으로 묶어 평가가 잘리지 않게 (23-3)
          <Text textStyle="t3Medium" color={sub} maxLines={2} className="copy" data-testid="share-card-meta">
            {lastLabel}
            {lastLabel && rating ? " · " : null}
            {rating ? <span className="nowrap">{rating}</span> : null}
          </Text>
        ) : null}
      </VStack>
    </Box>
  );
}

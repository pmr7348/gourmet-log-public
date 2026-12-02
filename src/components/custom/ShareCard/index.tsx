import { Box, Text, VStack } from "@seed-design/react";
import { useState } from "react";
import { splitLead } from "../../../lib/content.ts";
import { SealStamp } from "../SealStamp/index.tsx";

type Props = {
  place: string;
  /** 「3번 방문」 — 맨 앞 숫자는 크게 */
  visitsLabel: string;
  /** 먹은 메뉴 (금액은 넣지 않는다) */
  menus: string[];
  /** 평가 글자(좋음 · 보통 · 별로) */
  rating?: string;
  /** 마지막 방문 글자 */
  lastLabel?: string;
  photo?: string;
  brandName: string;
  /** 도장 문구(사진 없는 카드) */
  sealLabel?: string;
  testId?: string;
};

/**
 * 한 장 보여주기 카드 — B 순간(사진 비중 · 스크림 · 큰 숫자)에 A 색 · 글자. 4:5 세로.
 * 사진이 없으면 종이 면 + 그릇 아이콘 + 인주 도장으로 빈 칸처럼 보이지 않게 한다.
 */
export function ShareCard({ place, visitsLabel, menus, rating, lastLabel, photo, brandName, sealLabel, testId }: Props) {
  const [failed, setFailed] = useState(false);
  const hasPhoto = Boolean(photo) && !failed;
  const { lead, rest } = splitLead(visitsLabel);
  const ink = hasPhoto ? "fg.neutralInverted" : "fg.neutral";
  const sub = hasPhoto ? "fg.neutralInverted" : "fg.neutralMuted";
  return (
    <Box
      position="relative"
      className="clip"
      background="bg.layerFloating"
      data-testid={testId}
      style={{ width: "100%", aspectRatio: "4 / 5", borderRadius: "var(--seed-radius-r4)", boxShadow: "var(--seed-shadow-s3)", boxSizing: "border-box", border: hasPhoto ? "0" : "1px solid var(--seed-color-stroke-neutral-muted)" }}
    >
      {hasPhoto ? (
        <>
          <img src={photo} alt={""} onError={() => setFailed(true)} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
          <div className="scrim" />
        </>
      ) : (
        <VStack align="center" justify="center" gap="x4" style={{ position: "absolute", inset: 0, paddingBottom: "calc(var(--seed-dimension-x16) * 3)" }}>
          <img src="/assets/2d-graphic/icons/bowl-a.svg" alt={""} style={{ display: "block", width: "var(--seed-dimension-x16)", height: "var(--seed-dimension-x16)" }} />
          {sealLabel ? <SealStamp label={sealLabel} size="x16" /> : null}
        </VStack>
      )}
      <Box position="absolute" style={{ top: "var(--seed-dimension-x4)", left: "var(--seed-dimension-x4)" }}>
        <Box display="flex" alignItems="center" background="bg.layerDefault" style={{ borderRadius: "var(--seed-radius-r2)", padding: "var(--seed-dimension-x1) var(--seed-dimension-x2)" }}>
          <img src="/assets/2d-graphic/logo/lockup-a.svg" alt={brandName} style={{ display: "block", height: "var(--seed-dimension-x6)", width: "auto" }} />
        </Box>
      </Box>
      <VStack position="absolute" gap="x2" style={{ left: "var(--seed-dimension-x5)", right: "var(--seed-dimension-x5)", bottom: "var(--seed-dimension-x5)" }}>
        <Box display="flex" style={{ alignItems: "baseline", gap: "var(--seed-dimension-x1)" }}>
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
          <Text textStyle="t3Medium" color={sub} maxLines={1}>
            {[lastLabel, rating].filter(Boolean).join(" · ")}
          </Text>
        ) : null}
      </VStack>
    </Box>
  );
}

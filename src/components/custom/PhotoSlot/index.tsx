import { Box, ImageFrame } from "@seed-design/react";
import { useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { t } from "../../../lib/content.ts";

const RADIUS = { r0: "0", r1: "var(--seed-radius-r1)", r2: "var(--seed-radius-r2)", r3: "var(--seed-radius-r3)", r4: "var(--seed-radius-r4)" } as const;

type Props = {
  /** 사진 주소 — 없으면 같은 크기 · 같은 자리의 빈 칸(그릇 아이콘) */
  src?: string;
  alt?: string;
  ratio?: "1/1" | "4/3" | "3/2" | "4/5";
  /** 폭: SEED 간격 토큰(var(--seed-dimension-…)) 또는 비우면 가득 */
  width?: string;
  radius?: keyof typeof RADIUS;
  /** print: 등록 확인 인화 — 흰 여백 · 테이프 · s3 그림자 · 살짝 기울기 */
  frame?: "none" | "print";
  caption?: ReactNode;
  /** 폭 390 미만에서 16:10 으로 낮춘다 (13-7) */
  responsive?: boolean;
  testId?: string;
  style?: CSSProperties;
};

const RATIO = { "1/1": 1, "4/3": 4 / 3, "3/2": 3 / 2, "4/5": 4 / 5 } as const;

/** 사진 없음 칸 — 한 가지 (25-2): 바탕 bg.neutralWeak · 그릇 한 장 · 그림 폭 = min(칸 폭 1/2, x16) · 칸 안 글자 없음 */
function Empty({ ratio, radius, width, responsive }: { ratio: keyof typeof RATIO; radius: keyof typeof RADIUS; width?: string; responsive?: boolean }) {
  return (
    <Box
      flexShrink={0}
      background="bg.neutralWeak"
      display="flex"
      alignItems="center"
      justifyContent="center"
      role="img"
      aria-label={t("common.photo.none-label")}
      data-photo-slot="empty"
      className={responsive ? "photo-responsive" : undefined}
      style={{ width: width ?? "calc(100%)", aspectRatio: ratio.replace("/", " / "), borderRadius: RADIUS[radius], boxSizing: "border-box", overflow: "hidden" }}
    >
      <img
        src="/assets/2d-graphic/icons/photoslot-empty-bowl-default.svg"
        alt={""}
        aria-hidden
        data-photo-slot-bowl=""
        style={{ display: "block", width: "min(50%, var(--seed-dimension-x16))", aspectRatio: "1 / 1", objectFit: "contain" }}
      />
    </Box>
  );
}

export function PhotoSlot({ src, alt = "", ratio = "1/1", width, radius = "r1", frame = "none", caption, responsive = false, testId, style }: Props) {
  const [failed, setFailed] = useState(false);
  const inner =
    src && !failed ? (
      <Box flexShrink={0} background="bg.neutralWeak" className={radius === "r0" ? "clip photo-flush" : "clip"} data-photo-slot="photo" style={{ width: width ?? "calc(100%)", borderRadius: RADIUS[radius] }}>
        <div className={responsive ? "photo-ratio" : undefined} style={responsive ? undefined : { display: "contents" }}>
          <ImageFrame ratio={RATIO[ratio]} src={src} alt={alt} loading="eager" onError={() => setFailed(true)} fallback={<span />} />
        </div>
      </Box>
    ) : (
      <Empty ratio={ratio} radius={radius} width={width} responsive={responsive} />
    );

  if (frame === "none") return <div data-testid={testId} style={{ display: "contents" }}>{inner}</div>;

  return (
    <Box
      position="relative"
      background="bg.layerFloating"
      borderColor="stroke.neutralMuted"
      data-testid={testId}
      style={{ padding: "var(--seed-dimension-x3) var(--seed-dimension-x3) var(--seed-dimension-x8)", borderWidth: "1px", borderStyle: "solid", boxShadow: "var(--seed-shadow-s3)", transform: "rotate(-1.5deg)", boxSizing: "border-box", ...style }}
    >
      <Box
        position="absolute"
        background="bg.neutralWeakPressed"
        borderColor="stroke.neutralMuted"
        aria-hidden
        style={{ top: "calc(var(--seed-dimension-x2_5) * -1)", left: "50%", width: "var(--seed-dimension-x16)", height: "var(--seed-dimension-x5)", transform: "translateX(-50%) rotate(3deg)", borderWidth: "1px", borderStyle: "solid", boxSizing: "border-box", opacity: 0.9 }}
      />
      {inner}
      {caption ? (
        <Box position="absolute" style={{ left: "var(--seed-dimension-x3)", right: "var(--seed-dimension-x3)", bottom: "var(--seed-dimension-x3)" }}>
          {caption}
        </Box>
      ) : null}
    </Box>
  );
}

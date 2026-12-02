import { Box, ImageFrame, Text, VStack } from "@seed-design/react";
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
  /** 큰 칸에서 그림을 못 불러왔을 때 글자도 함께 (작은 칸은 아이콘만) */
  showReason?: boolean;
  caption?: ReactNode;
  /** 분류 문자열(「한식 · 냉면」) — 사진이 없을 때 그릇 그림 네 종 중 하나를 고른다 (13-12) */
  category?: string;
  /** 폭 390 미만에서 16:10 으로 낮춘다 (13-7) */
  responsive?: boolean;
  testId?: string;
  style?: CSSProperties;
  /** 사진이 없는 칸 안 아래쪽 설명 — 다른 기기에서 본 사진이라 이 기기에는 없다는 한 곳에서만 (17-6). 없으면 진짜 오류와 같은 모양 */
  note?: string;
};

const RATIO = { "1/1": 1, "4/3": 4 / 3, "3/2": 3 / 2, "4/5": 4 / 5 } as const;

/** 분류 → 그릇 그림 네 종 (없으면 기본) */
function bowlOf(category?: string) {
  const c = category ?? "";
  if (/면|국수|수제비|라멘|파스타/.test(c)) return "noodle";
  if (/탕|국|찌개|전골/.test(c)) return "soup";
  if (/고기|육회|구이|갈비|삼겹/.test(c)) return "meat";
  return "default";
}

function Bowl({ category, size }: { category?: string; size: string }) {
  const [step, setStep] = useState(0);
  const srcs = [`/assets/2d-graphic/icons/photoslot-empty-bowl-${bowlOf(category)}.svg`, "/assets/2d-graphic/icons/bowl-a.svg"];
  if (step >= srcs.length) return null;
  if (size === "contain") return <img src={srcs[step]} alt={""} onError={() => setStep(step + 1)} style={{ display: "block", maxWidth: "60%", maxHeight: "100%", width: "auto", height: "auto", objectFit: "contain" }} />;
  return <img src={srcs[step]} alt={""} onError={() => setStep(step + 1)} className={size === "fill" ? "bowl-fill" : undefined} style={size === "fill" ? { display: "block", height: "auto" } : { display: "block", width: size, height: "auto" }} />;
}

function Empty({ ratio, radius, width, reason, category, responsive, note }: { ratio: keyof typeof RATIO; radius: keyof typeof RADIUS; width?: string; reason?: boolean; category?: string; responsive?: boolean; note?: string }) {
  if (note) {
    // 칸 안을 세로 두 영역으로 — 위 = 그릇 그림(남는 높이 안에서 contain) · 아래 = 설명 글(높이 x12 고정). 그림이 설명과 겹치지 않는다
    return (
      <Box
        flexShrink={0}
        background="bg.neutralWeak"
        data-photo-slot="empty"
        data-photo-note=""
        role="img"
        aria-label={note}
        className={responsive ? "photo-responsive" : undefined}
        style={{ width: width ?? "calc(100%)", aspectRatio: ratio.replace("/", " / "), borderRadius: RADIUS[radius], boxSizing: "border-box", overflow: "hidden" }}
      >
        <div className="photo-note__bowl">
          <Bowl category={category} size="contain" />
        </div>
        <Text textStyle="t3Regular" color="fg.neutral" className="copy photo-note__text" data-testid="photo-elsewhere-note">
          {note}
        </Text>
      </Box>
    );
  }
  return (
    <Box
      flexShrink={0}
      background="bg.neutralWeak"
      display="flex"
      alignItems="center"
      justifyContent="center"
      data-photo-slot="empty"
      className={responsive ? "photo-responsive" : undefined}
      style={{ width: width ?? "calc(100%)", aspectRatio: ratio.replace("/", " / "), borderRadius: RADIUS[radius], boxSizing: "border-box", overflow: "hidden" }}
    >
      <VStack align="center" gap="x2" style={{ width: "100%", padding: "var(--seed-dimension-x1)", boxSizing: "border-box" }}>
        <Bowl category={category} size={reason ? "var(--seed-dimension-x8)" : "fill"} />
        {reason ? (
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" style={{ textAlign: "center" }}>
            {t("common.photo.unreadable")}
          </Text>
        ) : null}
      </VStack>
    </Box>
  );
}

export function PhotoSlot({ src, alt = "", ratio = "1/1", width, radius = "r1", frame = "none", showReason = false, caption, category, responsive = false, testId, style, note }: Props) {
  const [failed, setFailed] = useState(false);
  const inner =
    src && !failed ? (
      <Box flexShrink={0} background="bg.neutralWeak" className={radius === "r0" ? "clip photo-flush" : "clip"} data-photo-slot="photo" style={{ width: width ?? "calc(100%)", borderRadius: RADIUS[radius] }}>
        <div className={responsive ? "photo-ratio" : undefined} style={responsive ? undefined : { display: "contents" }}>
          <ImageFrame ratio={RATIO[ratio]} src={src} alt={alt} loading="eager" onError={() => setFailed(true)} fallback={<span />} />
        </div>
      </Box>
    ) : (
      <Empty ratio={ratio} radius={radius} width={width} reason={Boolean(src) && showReason} category={category} responsive={responsive} note={note} />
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

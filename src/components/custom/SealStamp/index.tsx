import { Box, Text, VStack } from "@seed-design/react";
import { splitLead } from "../../../lib/content.ts";

const DIM = { x12: "var(--seed-dimension-x12)", x16: "var(--seed-dimension-x16)" } as const;

type Props = {
  /** 도장 문구 — 「3번째」 · 「2번 방문」 · 「처음」. 맨 앞 숫자는 도장 안에 크게, 나머지는 도장 아래에 */
  label: string;
  size?: "x12" | "x16";
  /** 도장 아래 글자 없이 테 안에 한 줄로 */
  inline?: boolean;
  /** below(기본): 「번째」가 도장 아래 · inside: 「번째」 t1Bold 가 원 안 숫자(t4Bold) 아래 (온보딩 1쪽 64×64 판 · 24-9) */
  stack?: "below" | "inside";
};

/**
 * n번째 인주 도장 — 둥근 테(실선 + 안쪽 점선) · 연한 인주 바탕 · -8도 기울임.
 * 인주 빨강(--op-brand)은 이 도장 안에서만 쓴다 (design-rules 4-1). 색은 SEED informative 가 아니라 brand.css 변수를 직접 쓴다.
 */
export function SealStamp({ label, size = "x12", inline = false, stack = "below" }: Props) {
  const { lead, rest } = splitLead(label);
  const dim = DIM[size];
  const inside = stack === "inside" && lead !== "" && rest !== "";
  const seal = { color: "var(--op-brand)", lineHeight: 1 } as const;
  return (
    <VStack align="center" flexShrink={0} role="img" aria-label={label} gap="x0_5" style={{ width: dim, transform: "rotate(-8deg)" }}>
      <Box
        position="relative"
        display="flex"
        alignItems="center"
        justifyContent="center"
        style={{ width: dim, height: dim, boxSizing: "border-box", borderRadius: "var(--seed-radius-full)", border: "var(--seed-dimension-x0_5) solid var(--op-brand)", background: "var(--op-brand-weak-pressed)" }}
      >
        <Box position="absolute" aria-hidden style={{ inset: "var(--seed-dimension-x1)", borderRadius: "var(--seed-radius-full)", border: "1px dashed var(--op-brand)", boxSizing: "border-box" }} />
        {inside ? (
          <VStack align="center" gap="x0" style={{ transform: "translateY(calc(-1 * var(--seed-dimension-x0_5)))" }}>
            <Text textStyle="t4Bold" className="tnum" style={seal}>
              {lead}
            </Text>
            <Text textStyle="t1Bold" className="nowrap" style={seal}>
              {rest}
            </Text>
          </VStack>
        ) : lead ? (
          <Text textStyle={size === "x16" ? "t8Bold" : "t6Bold"} className="tnum" style={seal}>
            {lead}
          </Text>
        ) : (
          <Text textStyle="t2Bold" className="nowrap" style={seal}>
            {rest}
          </Text>
        )}
      </Box>
      {lead && rest && !inline && !inside ? (
        <Text textStyle="t2Bold" className="nowrap" style={seal}>
          {rest}
        </Text>
      ) : null}
    </VStack>
  );
}

import { Box, HStack } from "@seed-design/react";

/** 소개 페이지 점 — 현재 점만 길쭉하게 진한 배경, 나머지는 약한 점 (색이 아니라 모양으로도 구분) */
export function PageDots({ total = 3, index, label }: { total?: number; index: number; label: string }) {
  return (
    <HStack gap="x2" align="center" role="img" aria-label={label}>
      {Array.from({ length: total }, (_, i) => (
        <Box
          key={i}
          aria-hidden
          background={i === index ? "bg.neutralSolid" : "fg.neutralSubtle"}
          style={{ width: i === index ? "var(--seed-dimension-x6)" : "var(--seed-dimension-x2)", height: "var(--seed-dimension-x2)", borderRadius: "var(--seed-radius-full)", transition: "width var(--seed-duration-d4) var(--seed-timing-function-enter)" }}
        />
      ))}
    </HStack>
  );
}

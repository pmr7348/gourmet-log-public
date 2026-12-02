import { Box } from "@seed-design/react";

/** 스캔 진행률 선형 바 — 트랙(약한 배경) + 채움(진한 배경). role=progressbar.
 *  채움 폭 전환은 다시 받는 간격(step)과 같은 시간 · linear — 끊김 없이 차오른다 (6-12) */
export function ProgressBar({ value, label, step = 700 }: { value: number; label?: string; step?: number }) {
  const v = Math.max(0, Math.min(100, value));
  return (
    <Box role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={v} aria-label={label} background="bg.neutralWeak" className="clip" style={{ width: "100%", height: "var(--seed-dimension-x2)", borderRadius: "var(--seed-radius-full)" }}>
      <Box background="bg.neutralSolid" className="bar-fill" style={{ width: `${v}%`, height: "100%", borderRadius: "var(--seed-radius-full)", transition: `width ${step}ms var(--seed-timing-function-linear)` }} />
    </Box>
  );
}

import { ProgressCircle } from "@seed-design/react";

/** 기다리는 중 — SEED 진행 원(값 없음 = 계속 도는 상태). LoadingIndicator 는 버튼 안 보조 부품이라 같은 원을 직접 쓴다 */
export function Spinner({ testId }: { testId?: string }) {
  return (
    <ProgressCircle.Root tone="neutral" size="40" data-testid={testId} aria-hidden>
      <ProgressCircle.Track />
      <ProgressCircle.Range />
    </ProgressCircle.Root>
  );
}

import { Box, Text } from "@seed-design/react";

type Props = {
  /** 식당 수(방문 수가 아니다 — pc-111) */
  count: number;
  /** 최대 확대에서도 풀리지 않는 묶음 — 먹 고리 한 겹 더(겹겹 모양) */
  sameSpot?: boolean;
  selected?: boolean;
  label: string;
  onPress?: () => void;
  testId?: string;
};

/** 묶음 핀 지름 — 2~4곳 x10 · 5~9곳 x12 · 10곳 이상 x14 (19-4). 눌림 영역은 지름과 같되 최소 x12 */
export const clusterDiameterToken = (count: number): "x10" | "x12" | "x14" => (count >= 10 ? "x14" : count >= 5 ? "x12" : "x10");
const DIAMETER = { x10: "var(--seed-dimension-x10)", x12: "var(--seed-dimension-x12)", x14: "var(--seed-dimension-x14)" } as const;

/** 카카오맵 CustomOverlay 안에 들어가는 묶음 핀 (19-4) — 면 먹 · 숫자 흰 글자. 핀(브랜드 색 · 방문 수 크기)과 색이 달라 숫자의 뜻(식당 수)이 헷갈리지 않는다 */
export function ClusterPin({ count, sameSpot = false, selected = false, label, onPress, testId }: Props) {
  const token = clusterDiameterToken(count);
  const d = DIAMETER[token];
  const hit = token === "x10" ? "var(--seed-dimension-x12)" : d;
  const shown = count >= 100 ? "99+" : String(count);
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      data-testid={testId}
      data-cluster-count={count}
      data-same-spot={sameSpot ? "" : undefined}
      onClick={onPress}
      className="focusable"
      style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: hit, height: hit, padding: 0, border: 0, background: "transparent", cursor: "pointer", WebkitTapHighlightColor: "transparent" }}
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        background="bg.neutralSolid"
        data-cluster-face=""
        style={{
          width: d,
          height: d,
          borderRadius: "var(--seed-radius-full)",
          boxSizing: "border-box",
          border: "var(--seed-dimension-x0_5) solid var(--seed-color-bg-layer-default)",
          // 풀리지 않는 묶음: 지도가 비치는 틈 x0_5 바깥에 먹 고리(겹겹). 선택: 바깥 브랜드 고리 + 그림자 s3
          outline: sameSpot ? "var(--seed-dimension-x0_5) solid var(--seed-color-stroke-neutral-contrast)" : undefined,
          outlineOffset: sameSpot ? "var(--seed-dimension-x0_5)" : undefined,
          boxShadow: selected ? "0 0 0 var(--seed-dimension-x2) var(--seed-color-stroke-brand-solid), var(--seed-shadow-s3)" : "var(--seed-shadow-s1)",
        }}
      >
        <Text textStyle="t3Bold" color="fg.neutralInverted" className="tnum" style={{ lineHeight: 1 }}>
          {shown}
        </Text>
      </Box>
    </button>
  );
}

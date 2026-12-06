import { Box, Text } from "@seed-design/react";

type Props = {
  /** 식당 수(방문 수가 아니다 — pc-111) */
  count: number;
  /** 최대 확대에서도 풀리지 않는 묶음 — 먹 고리 한 겹 더(겹겹 모양) */
  sameSpot?: boolean;
  selected?: boolean;
  label: string;
  /** 알약 안 글 「n곳」 — 100 이상은 「99+곳」(글은 화면이 content 키로 채워 넘긴다) */
  pill: string;
  onPress?: () => void;
  testId?: string;
};

/**
 * 묶음 핀 알약 (25-3 ①) — 높이 x8(고리 포함) · 안쪽 가로 x3 · 먹 면 · 「n곳」 t3Bold 흰 글. 식당 수 3단계 지름은 폐지 — 가로가 자릿수로 늘어 수를 말한다 (상한 x16).
 * 눌림 상자는 높이 x12 · 가로 max(알약, x12), 알약은 가운데.
 */
export function ClusterPin({ count, sameSpot = false, selected = false, label, pill, onPress, testId }: Props) {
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
      style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", minWidth: "var(--seed-dimension-x12)", height: "var(--seed-dimension-x12)", padding: 0, border: 0, background: "transparent", cursor: "pointer", WebkitTapHighlightColor: "transparent" }}
    >
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        background="bg.neutralSolid"
        data-cluster-face=""
        style={{
          height: "var(--seed-dimension-x8)",
          maxWidth: "var(--seed-dimension-x16)",
          paddingInline: "var(--seed-dimension-x3)",
          borderRadius: "var(--seed-radius-full)",
          boxSizing: "border-box",
          border: "var(--seed-dimension-x0_5) solid var(--seed-color-bg-layer-default)",
          // 풀리지 않는 묶음: 지도가 비치는 틈 x0_5 바깥에 먹 고리(겹겹 · 알약 윤곽을 따라감). 선택: 바깥 브랜드 고리 + 그림자 s3
          outline: sameSpot ? "var(--seed-dimension-x0_5) solid var(--seed-color-stroke-neutral-contrast)" : undefined,
          outlineOffset: sameSpot ? "var(--seed-dimension-x0_5)" : undefined,
          boxShadow: selected ? "0 0 0 var(--seed-dimension-x2) var(--seed-color-stroke-brand-solid), var(--seed-shadow-s3)" : "var(--seed-shadow-s1)",
        }}
      >
        <Text textStyle="t3Bold" color="fg.neutralInverted" className="tnum nowrap" style={{ lineHeight: 1 }}>
          {pill}
        </Text>
      </Box>
    </button>
  );
}

/** 알약 가로(px) 어림 — 고리 · 안쪽 여백 · 글자. 충돌 판정용이며 실제 폭은 글자가 정한다. 상한은 호출한 쪽이 x16 으로 자른다 */
export const clusterPillWidth = (count: number, unit: { x3: number; x0_5: number }) => {
  const digits = count >= 100 ? 3 : String(count).length; // 「99+」 = 3자
  return unit.x3 * 2 + unit.x0_5 * 2 + (digits * 0.62 + 1) * unit.x3 * 1.1;
};

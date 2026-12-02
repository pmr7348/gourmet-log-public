import { Box, Text } from "@seed-design/react";

type Props = {
  visits: number;
  label: string;
  selected?: boolean;
  /** 상호 말풍선 글자 — 있으면 핀 위에 보인다 (선택된 핀 · 대상 · 방문 2회 이상, 겹치면 방문 수 큰 쪽만 — 정하는 것은 지도 부품). 최대 6자 + 말줄임 */
  name?: string;
  /** 말풍선 자리 — 자기 핀 위(기본) 또는 아래. 이웃 핀에 닿으면 지도 부품이 아래로 보낸다 (19-3 대상 말풍선 기준점) */
  bubbleSide?: "above" | "below";
  onPress?: () => void;
  testId?: string;
};

/** 핀 지름은 방문 수 네 단계 — 1회 x6 · 2회 x7 · 3회 x8 · 4회 이상 x10 (19-3). 화면 px 고정이라 지도를 확대 · 축소해도 바뀌지 않는다. 누르는 영역은 항상 x12 */
export const pinDiameterToken = (visits: number): "x6" | "x7" | "x8" | "x10" => (visits >= 4 ? "x10" : visits === 3 ? "x8" : visits === 2 ? "x7" : "x6");
const DIAMETER = { x6: "var(--seed-dimension-x6)", x7: "var(--seed-dimension-x7)", x8: "var(--seed-dimension-x8)", x10: "var(--seed-dimension-x10)" } as const;
const diameter = (visits: number) => DIAMETER[pinDiameterToken(visits)];

/** 상호 — 지도 라벨은 말줄임 예외, 전체 이름은 핀 시트 */
export const shortName = (name: string) => (name.length > 6 ? `${name.slice(0, 6)}…` : name);

/**
 * 카카오맵 CustomOverlay 안에 들어가는 핀 (19-3) — 이 상자(x12)의 가운데가 식당 좌표다. 둘레 종이 고리 x0_5 + 그림자 s1(선택은 s3).
 */
export const SELECTED_SCALE = 1.25;

export function PinMarker({ visits, label, selected = false, name, bubbleSide = "above", onPress, testId }: Props) {
  const d = diameter(visits);
  // 말풍선 면과 자기 핀의 눈에 보이는 원(고리 포함) 사이 x1 — 눌림 영역(x12)의 빈 여백은 세지 않는다
  const edge = `calc(50% + ${d} / 2 * ${selected ? SELECTED_SCALE : 1} + var(--seed-dimension-x1))`;
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={selected}
      data-testid={testId}
      data-pin-visits={visits}
      onClick={onPress}
      className="focusable"
      style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "center", width: "var(--seed-dimension-x12)", height: "var(--seed-dimension-x12)", padding: 0, border: 0, background: "transparent", cursor: "pointer", WebkitTapHighlightColor: "transparent" }}
    >
      {name ? (
        <Box
          aria-hidden
          background="bg.layerFloating"
          data-testid="pin-name-bubble"
          data-bubble-side={bubbleSide}
          style={{ position: "absolute", ...(bubbleSide === "below" ? { top: edge } : { bottom: edge }), left: "50%", transform: "translateX(-50%)", padding: "var(--seed-dimension-x0_5) var(--seed-dimension-x2)", border: "1px solid var(--seed-color-stroke-neutral-muted)", borderRadius: "var(--seed-radius-r2)", whiteSpace: "nowrap" }}
        >
          <Text textStyle="t3Bold" color="fg.neutral">
            {shortName(name)}
          </Text>
        </Box>
      ) : null}
      <Box
        display="flex"
        alignItems="center"
        justifyContent="center"
        background="bg.brandSolid"
        data-pin-face=""
        style={{ width: d, height: d, borderRadius: "var(--seed-radius-full)", boxSizing: "border-box", border: "var(--seed-dimension-x0_5) solid var(--seed-color-bg-layer-default)", boxShadow: selected ? "var(--seed-shadow-s3)" : "var(--seed-shadow-s1)", transform: selected ? `scale(${SELECTED_SCALE})` : "scale(1)", transition: "transform var(--seed-duration-d3) var(--seed-timing-function-enter), box-shadow var(--seed-duration-d3) var(--seed-timing-function-enter)" }}
      >
        <Text textStyle="t2Bold" className="tnum" style={{ lineHeight: 1, color: "var(--seed-color-palette-static-white)" }}>
          {visits}
        </Text>
      </Box>
    </button>
  );
}

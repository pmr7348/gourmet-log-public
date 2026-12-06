import { Box, Text } from "@seed-design/react";

type Props = {
  visits: number;
  label: string;
  selected?: boolean;
  /** 꼬리표 이름 줄 — 최대 6자 + 말줄임. 이름 줄이 숨겨진 한 줄 꼬리표에서는 비운다 */
  name?: string;
  /** 꼬리표 둘째 줄 「n번 갔어요」 — 꼬리표가 서 있을 때만 */
  visitsText?: string;
  /** 꼬리표 자리 — 점 위(기본) 또는 아래. 이웃에 닿으면 지도 부품이 아래로 보낸다 (19-3 대상 말풍선 기준점) */
  tagSide?: "above" | "below";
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
 * 카카오맵 CustomOverlay 안에 들어가는 핀 (19-3 · 25-3 ②) — 이 상자(x12)의 가운데가 식당 좌표다. 점 안 숫자 없음 · 둘레 종이 고리 x0_5 + 그림자 s1(선택은 s3).
 * 꼬리표 `map-pin-tag` = 이름(t3Bold) + `pin-visits`(t2Medium muted · 가운데 정렬) 두 줄. 눌림 영역에 더하지 않는다 · aria-hidden.
 */
export const SELECTED_SCALE = 1.25;

export function PinMarker({ visits, label, selected = false, name, visitsText, tagSide = "above", onPress, testId }: Props) {
  const d = diameter(visits);
  // 꼬리표 면과 자기 핀의 눈에 보이는 원(고리 포함) 사이 x1 — 눌림 영역(x12)의 빈 여백은 세지 않는다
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
      {visitsText ? (
        <Box
          aria-hidden
          background="bg.layerFloating"
          data-testid="map-pin-tag"
          data-tag-side={tagSide}
          data-tag-lines={name ? "2" : "1"}
          style={{ position: "absolute", ...(tagSide === "below" ? { top: edge } : { bottom: edge }), left: "50%", transform: "translateX(-50%)", display: "flex", flexDirection: "column", alignItems: "center", padding: "var(--seed-dimension-x1) var(--seed-dimension-x2)", border: "1px solid var(--seed-color-stroke-neutral-muted)", borderRadius: "var(--seed-radius-r2)", boxShadow: selected ? "var(--seed-shadow-s3)" : "var(--seed-shadow-s1)", whiteSpace: "nowrap", textAlign: "center" }}
        >
          {name ? (
            <Text textStyle="t3Bold" color="fg.neutral" data-testid="pin-name">
              {shortName(name)}
            </Text>
          ) : null}
          <Text textStyle="t2Medium" color="fg.neutralMuted" className="tnum nowrap" data-testid="pin-visits">
            {visitsText}
          </Text>
        </Box>
      ) : null}
      <Box
        background="bg.brandSolid"
        data-pin-face=""
        style={{ width: d, height: d, borderRadius: "var(--seed-radius-full)", boxSizing: "border-box", border: "var(--seed-dimension-x0_5) solid var(--seed-color-bg-layer-default)", boxShadow: selected ? "var(--seed-shadow-s3)" : "var(--seed-shadow-s1)", transform: selected ? `scale(${SELECTED_SCALE})` : "scale(1)", transition: "transform var(--seed-duration-d3) var(--seed-timing-function-enter), box-shadow var(--seed-duration-d3) var(--seed-timing-function-enter)" }}
      />
    </button>
  );
}

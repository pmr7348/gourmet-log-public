/**
 * 현재 위치 점 (19-5) — 한 번 구한 위치에 찍는 읽기 전용 점. 눌리지 않고(포커스 · 면 · 테두리 없음) 따라가지 않으며 화면 읽기에서는 숨긴다
 * (위치를 읽어 주는 것은 현재 위치 버튼의 이름표다). 카카오맵 CustomOverlay 안에 들어가고 점의 중심이 위치다.
 */
export function LocationDot({ testId }: { testId?: string }) {
  return (
    <span
      aria-hidden
      data-testid={testId}
      style={{
        display: "block",
        pointerEvents: "none",
        width: "var(--seed-dimension-x4)",
        height: "var(--seed-dimension-x4)",
        boxSizing: "border-box",
        borderRadius: "var(--seed-radius-full)",
        background: "var(--seed-color-bg-informative-solid)",
        border: "var(--seed-dimension-x0_5) solid var(--seed-color-bg-layer-default)",
        boxShadow: "var(--seed-shadow-s1)",
      }}
    />
  );
}

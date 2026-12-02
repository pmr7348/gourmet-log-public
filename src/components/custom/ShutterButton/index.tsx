type Props = { label: string; disabled?: boolean; onPress: () => void };

/** 셔터 — 바깥 링 x16 + 안쪽 원 x13, 눌림 영역은 링 전체. 막힘이면 aria-disabled 로 눌러도 아무 일 없음 (13-16 ②) */
export function ShutterButton({ label, disabled, onPress }: Props) {
  return (
    <button type="button" className="shutter" data-testid="camera-shutter" aria-label={label} aria-disabled={disabled ? true : undefined} data-disabled={disabled ? "true" : "false"} onClick={() => (disabled ? undefined : onPress())}>
      <span className="shutter-ring">
        <span className="shutter-inner" />
      </span>
    </button>
  );
}

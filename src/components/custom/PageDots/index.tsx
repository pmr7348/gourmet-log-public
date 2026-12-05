import { useRef } from "react";
import type { KeyboardEvent } from "react";

type Props = {
  total?: number;
  index: number;
  /** 점 줄 전체 이름 (「3장 중 1번째」) */
  label: string;
  /** 점마다 이름 — 현재 쪽 「지금 보는 N장」 · 나머지 「N장으로 가기」 */
  labels: string[];
  onSelect: (n: number) => void;
};

/**
 * 소개 쪽 점 — 점 하나가 누르는 단추다 (design-rules 23-5).
 * 보이는 점은 그대로(현재 쪽만 긴 알약), 눌림 영역 가로 · 세로 x12 는 투명 패딩 + 위아래 음수 여백으로 채워 점 줄의 보이는 높이를 늘리지 않는다.
 * 키보드: ← → 로 점 사이 초점 이동, Enter · Space 로 그 쪽으로.
 */
export function PageDots({ total = 3, index, label, labels, onSelect }: Props) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const next = Math.max(0, Math.min(total - 1, i + (e.key === "ArrowRight" ? 1 : -1)));
    refs.current[next]?.focus();
  };
  return (
    <div className="page-dots" role="group" aria-label={label} data-testid="page-dots">
      {Array.from({ length: total }, (_, i) => (
        <button
          key={i}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          className="page-dots__btn focusable"
          data-testid={`onboarding-dot-${i + 1}`}
          data-current={i === index ? "" : undefined}
          aria-current={i === index ? "step" : undefined}
          aria-label={labels[i]}
          onClick={() => onSelect(i)}
          onKeyDown={(e) => onKey(e, i)}
        >
          <span className="page-dots__dot" aria-hidden />
        </button>
      ))}
    </div>
  );
}

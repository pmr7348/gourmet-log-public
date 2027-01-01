import { Text } from "@seed-design/react";
import { fmtNumber } from "../../../lib/format.ts";
import { Chunks } from "../../../ui/Copy.tsx";

export type Step = { name: string; description: string };

/**
 * 번호 원 + 이름(굵게) + 설명(흐리게)이 한 줄에 놓이는 세 단계 목록 (design-rules 24-5) — 온보딩 3쪽과 scan.default 가 같은 부품.
 * 3열 격자(번호 원 · 이름 칸 · 설명 칸) — 이름 칸은 세 행 같은 너비라 설명 시작선이 한 세로선. 읽는 목록이다: 눌림 면 · › 없음.
 */
export function NumberedSteps(props: { variant?: "named"; items: Step[]; testId?: string } | { variant: "plain"; items: string[]; testId?: string; itemTestId?: string }) {
  const { testId = "step-list" } = props;
  if (props.variant === "plain")
    // 번호 원 + 글만 (31-2) — 누르지 않는 읽는 목록
    return (
      <ol className="steps steps--plain" data-testid={testId}>
        {props.items.map((text, i) => (
          <li key={i} className="steps__item" data-testid={props.itemTestId ? `${props.itemTestId}-${i + 1}` : undefined}>
            <span className="steps__no" aria-hidden>
              <Text textStyle="t2Bold" color="fg.neutralMuted" className="tnum">
                {fmtNumber(i + 1)}
              </Text>
            </span>
            <Text textStyle="t4Regular" color="fg.neutral" className="copy steps__plain">
              {text}
            </Text>
          </li>
        ))}
      </ol>
    );
  const { items } = props;
  return (
    <ol className="steps" data-testid={testId}>
      {items.map((s, i) => (
        <li key={i} className="steps__item">
          <span className="steps__no" aria-hidden>
            <Text textStyle="t2Bold" color="fg.neutralMuted" className="tnum">
              {fmtNumber(i + 1)}
            </Text>
          </span>
          <span className="steps__text">
            <Text textStyle="t4Bold" color="fg.neutral" className="copy steps__name">
              {s.name}
            </Text>
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy steps__desc">
              <Chunks text={s.description} />
            </Text>
          </span>
        </li>
      ))}
    </ol>
  );
}

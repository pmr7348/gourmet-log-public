import { Callout, Text } from "@seed-design/react";
import { useState } from "react";
import { Ico, svgs } from "./icons.tsx";

/**
 * 기록함 변경 안내 띠 (design-rules 21-1) — 17-2 보조 띠와 같은 부품 · 같은 짜임 · 같은 높이.
 * 구분은 셋: 테두리 1px · 글 먹 · 오른쪽 끝 행동 말 「보기」(열기 버튼 안 · 별도 버튼 아님).
 * 띠 전체(닫기 뺀 나머지)가 열기 버튼이고, 닫기는 눌림 영역 48×48 로 겹치지 않는다.
 * open 을 고정하는 이유: SEED Callout 은 닫기를 누르면 바로 지워 버려 d2 투명도 페이드가 안 보인다 — 닫힘 모션(d2 → d4)은 화면이 맡는다.
 */
export function PolicyNoticeBand({ text, action, dismissLabel, onOpen, onDismiss, openId, dismissId }: { text: string; action: string; dismissLabel: string; onOpen: () => void; onDismiss: () => void; openId?: string; dismissId?: string }) {
  const [pressed, setPressed] = useState(false);
  return (
    <Callout.Root tone="neutral" open className="home-band home-band--notice" data-testid="policy-notice-band" data-pressed={pressed ? "" : undefined}>
      <button type="button" className="home-band__open focusable" data-testid={openId ?? "policy-notice-open"} onClick={onOpen} onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)} onPointerCancel={() => setPressed(false)}>
        <Text textStyle="t3Regular" color="fg.neutral" className="copy tnum home-band__text home-band__text--notice">
          {text}
        </Text>
        <Text textStyle="t3Regular" color="fg.neutral" className="home-band__link home-band__link--notice">
          {action}
        </Text>
      </button>
      <Callout.CloseButton className="home-band__close" data-testid={dismissId ?? "policy-notice-dismiss"} aria-label={dismissLabel} onClick={onDismiss}>
        <Ico svg={svgs.close} size="x4" color="fg.neutralMuted" />
      </Callout.CloseButton>
    </Callout.Root>
  );
}

import { Callout, Text } from "@seed-design/react";
import { useId, useState } from "react";
import type { ReactNode } from "react";
import { t } from "../../../lib/content.ts";
import { Sentences } from "../../../ui/Copy.tsx";
import { svgs } from "../../../ui/icons.tsx";

type Props = {
  /** box: 안내 상자(Callout tone=neutral 틀) · line: 면 없는 한 줄 */
  form: "box" | "line";
  /** 한 줄 요약 문구 키 */
  summaryKey: string;
  toggleKey: string;
  detailKey: string;
  /** 바깥 요소 testid — 옛 고지 testid 를 그대로 잇는다 */
  testId: string;
};

/**
 * 개인정보 고지 접힘 (design-rules 23-10) — 한 줄 요약 + 같은 줄 오른쪽 끝 「자세히」 토글 + 같은 자리 안 펼침.
 * 시트 · 팝업이 아니다(겹침 화면 아님). 처음엔 접힘 · 상태가 바뀌면 접힌 채로 돌아간다(화면이 새로 그려진다).
 */
export function PrivacyNote({ form, summaryKey, toggleKey, detailKey, testId }: Props) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const body: ReactNode = (
    <>
      <div className="privacy__row">
        <Text textStyle="t3Regular" color="fg.neutral" className="copy privacy__summary" data-testid="privacy-summary">
          <Sentences text={t(summaryKey)} />
        </Text>
        <button type="button" className="privacy__toggle focusable" data-testid="privacy-detail-toggle" aria-expanded={open} aria-controls={panelId} onClick={() => setOpen((o) => !o)}>
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="nowrap">
            {t(toggleKey)}
          </Text>
          <span className="privacy__chevron" aria-hidden>
            {svgs.chevronDown}
          </span>
        </button>
      </div>
      <div className="privacy__panel" id={panelId} data-open={open ? "" : undefined} aria-hidden={!open} inert={!open}>
        <div className="privacy__panel-inner">
          <Text textStyle="t3Regular" color="fg.neutral" className="copy privacy__detail" data-testid="privacy-detail">
            <Sentences text={t(detailKey)} />
          </Text>
        </div>
      </div>
    </>
  );
  if (form === "line") {
    return (
      <div className="privacy privacy--line" data-testid={testId}>
        {body}
      </div>
    );
  }
  return (
    <Callout.Root tone="neutral" data-testid={testId} className="privacy privacy--box" style={{ borderRadius: "var(--seed-radius-r3)" }}>
      <Callout.Content className="privacy__content">{body}</Callout.Content>
    </Callout.Root>
  );
}

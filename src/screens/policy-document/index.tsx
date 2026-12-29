import { Accordion, ActionButton, Box, Callout, Text, VStack } from "@seed-design/react";
import { useState } from "react";
import { t, tOpt } from "../../lib/content.ts";
import { dateFull, dateShort, documentEffectiveDate, documentNotices } from "../../lib/policy-notices.ts";
import type { NoticeView } from "../../lib/policy-notices.ts";
import { goBack, useLoc } from "../../lib/router.tsx";
import { useInit } from "../../ui/lists.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";

/** 처리방침 · 이용약관 문서 화면 (13-10) — 두 문서가 같은 틀. 조항 수는 content 키로 센다 */
export default function PolicyDocument() {
  const init = useInit<{ doc?: "terms" }>("policy-document");
  const loc = useLoc();
  if (!init) return null;
  return <Doc terms={init.doc === "terms" || new URLSearchParams(loc.search).get("doc") === "terms"} />;
}

function Doc({ terms }: { terms: boolean }) {
  const k = `screens.policy-document.${terms ? "terms" : "default"}`;
  // 시행일 줄 — 그 문서의 변경 건 데이터(effectiveDate)에서 채운다. 변경 건이 없는 문서(이용약관)는 문구 그대로
  const docKey = terms ? "terms" : "privacy";
  const effective = documentEffectiveDate(docKey);
  const changes = documentNotices(docKey);
  const sections: number[] = [];
  for (let n = 1; tOpt(`${k}.doc-section-${n}-title`) !== undefined; n++) sections.push(n);
  const [titleEl, setTitleEl] = useState<HTMLElement | null>(null);
  const goTo = (n: number) => document.getElementById(`doc-section-${n}`)?.scrollIntoView({ block: "start", behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  return (
    <Frame>
      {/* 이력에 앞 화면이 없으면 뒤로 가기는 설정을 replace 로 연다 (pc-50) */}
      <ScreenTopBar variant="plain-title-on-scroll" titleEl={titleEl} title={t(`${k}.nav-title`)} backLabel={t(`${k}.back-button`)} onBack={() => goBack("/settings")} />
      <Gutter style={{ paddingTop: "var(--seed-dimension-x3)" }}>
        <VStack gap="x1" data-testid="policy-document">
          <Text ref={setTitleEl} textStyle="t7Bold" color="fg.neutral" className="copy">
            {t(`${k}.doc-title`)}
          </Text>
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="tnum">
            {t(`${k}.doc-effective-date`, effective ? { date: dateFull(effective) } : undefined)}
          </Text>
        </VStack>
        {changes.map((view) => (
          <ChangeSummary key={view.notice.id} view={view} />
        ))}
        <Box style={{ marginTop: changes.length ? "var(--seed-dimension-x3)" : "var(--seed-dimension-x4)", marginBottom: "var(--seed-dimension-x4)", borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" }} />
        {/* 목차 — 처음엔 접힘, 조항 제목을 그대로 줄마다 (문구 두 벌 없음). 누르면 그 조항으로 이동 (13-10) */}
        <Accordion.Root data-testid="doc-toc" style={{ marginBottom: "var(--seed-dimension-x8)" }}>
          <Accordion.Item value="toc">
            <Accordion.Header>
              <Accordion.Trigger data-testid="doc-toc-trigger" className="press focusable" style={{ paddingInline: 0, minHeight: "var(--seed-dimension-x12)", width: "100%", justifyContent: "space-between" }}>
                <Text textStyle="t5Bold" color="fg.neutral">
                  {t(`${k}.doc-toc-title`)}
                </Text>
                <span className="toc-chevron" aria-hidden>
                  <Ico svg={svgs.chevronDown} size="x5" color="fg.neutralSubtle" />
                </span>
              </Accordion.Trigger>
            </Accordion.Header>
            <Accordion.Content>
              <VStack>
                {sections.map((n) => (
                  <button key={n} type="button" className="press focusable" data-testid={`doc-toc-item-${n}`} onClick={() => goTo(n)} style={{ alignItems: "center", justifyContent: "space-between", gap: "var(--seed-dimension-x3)", minHeight: "var(--seed-dimension-x12)" }}>
                    <Text textStyle="t4Regular" color="fg.neutral" className="copy" style={{ textAlign: "start" }}>
                      {t(`${k}.doc-section-${n}-title`)}
                    </Text>
                    <Ico svg={svgs.chevron} size="x5" color="fg.neutralSubtle" />
                  </button>
                ))}
              </VStack>
            </Accordion.Content>
          </Accordion.Item>
        </Accordion.Root>
        <VStack gap="x12" className="doc-body">
          {sections.map((n) => {
            const items: string[] = [];
            for (let m = 1; tOpt(`${k}.doc-section-${n}-item-${m}`) !== undefined; m++) items.push(t(`${k}.doc-section-${n}-item-${m}`));
            const body = tOpt(`${k}.doc-section-${n}-body`);
            return (
              <VStack key={n} gap="x3" id={`doc-section-${n}`} className="scroll-anchor">
                <Text textStyle="t5Bold" color="fg.neutral" className="copy">
                  {t(`${k}.doc-section-${n}-title`)}
                </Text>
                {body ? (
                  <Text textStyle="t4Regular" color="fg.neutral" className="copy copy--pretty">
                    {body}
                  </Text>
                ) : null}
                {items.length ? (
                  <VStack gap="x2" as="ul" style={{ margin: 0, paddingInlineStart: "var(--seed-dimension-x5)" }}>
                    {items.map((it, i) => (
                      <li key={i}>
                        <Text textStyle="t4Regular" color="fg.neutral" className="copy copy--pretty">
                          {it}
                        </Text>
                      </li>
                    ))}
                  </VStack>
                ) : null}
              </VStack>
            );
          })}
        </VStack>
        <div style={{ paddingTop: "var(--seed-dimension-x12)" }}>
          <ActionButton variant="neutralOutline" size="medium" data-testid="doc-back-to-top" onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
            {t(`${k}.doc-back-to-top`)}
          </ActionButton>
        </div>
      </Gutter>
      <div className="screen-bottom" />
    </Frame>
  );
}

/** 「바뀌는 점」 요약 상자 (21-6) — 시행일 줄 아래 · 20-20 상자와 같은 모양(아이콘 · 닫기 · 눌림 없음). 시행 전 · 뒤는 말만 다르다 */
function ChangeSummary({ view }: { view: NoticeView }) {
  const k = "screens.policy-document.notice";
  const { phase, notice } = view;
  // 건의 copyKey 접두어로 문구를 고르고, 항목은 content 에 있는 item-N 개수만큼 (21-6)
  const p = `${k}.${notice.copyKey}-policy-change`;
  const items: string[] = [];
  for (let n = 1; tOpt(`${p}-item-${n}`) !== undefined; n++) items.push(t(`${p}-item-${n}`));
  return (
    <Callout.Root tone="neutral" className="policy-change-summary" data-testid="policy-change-summary" data-notice-id={notice.id} style={{ borderRadius: "var(--seed-radius-r3)" }}>
      <Callout.Content className="policy-change-summary__content">
        <Callout.Title className="copy" data-testid="policy-change-title">
          {t(`${p}-title`)}
        </Callout.Title>
        <Callout.Description className="copy tnum policy-change-summary__lead" data-testid="policy-change-lead">
          {t(`${p}-lead-${phase}`, { date: dateShort(notice.effectiveDate) })}
        </Callout.Description>
        {items.map((it, i) => (
          <Callout.Description key={i} className="copy copy--pretty policy-change-summary__item" data-testid="policy-change-item">
            {it}
          </Callout.Description>
        ))}
        <div className="policy-change-summary__foot" data-testid="policy-change-footnote">
          {phase === "before" ? <Callout.Description className="copy">{t(`${p}-current-before`)}</Callout.Description> : null}
          <Callout.Description className="copy">{t(`${p}-request-${phase}`)}</Callout.Description>
        </div>
      </Callout.Content>
    </Callout.Root>
  );
}

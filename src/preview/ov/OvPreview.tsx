// 시안용 임시 문구 — 버리는 코드다. 문구는 content.json 의 screens.onboarding.* 를 그대로 읽고, 카드 샘플(식당 · 메뉴 · 날짜)만 임시다.
// qa-ov 「온보딩 시각 리듬」 새 골격 시안 — 세 쪽을 창 너비 · 높이 그대로 나란히 그린다. 밀기 · 쪽 이동은 구현하지 않는다(정적).
// ?mode=live 로 열면 한 쪽만 그리고 점 · 「이전」 · 「다음」으로 넘겨 윗줄 교체(d2)를 직접 볼 수 있다.
import { ActionButton, Callout, Text } from "@seed-design/react";
import { Fragment, useState } from "react";
import { ShareCard } from "../../components/custom/ShareCard/index.tsx";
import { PageDots } from "../../components/custom/PageDots/index.tsx";
import { PickedPhotoBundle } from "../../components/custom/PickedPhotoBundle/index.tsx";
import { SealStamp } from "../../components/custom/SealStamp/index.tsx";
import { splitLead, t } from "../../lib/content.ts";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame } from "../../ui/Frame.tsx";

const P = "/assets/photo/";
const KEYS = ["default", "page-2", "page-3"] as const;

/** 쉼표 · 「-면」 으로 끝나는 말 뒤에서만 줄바꿈 자리 — 덩어리는 줄 안에서 끊지 않는다 */
function Chunks({ text }: { text: string }) {
  const parts = text.split(/(?<=[,면])\s+/);
  return (
    <>
      {parts.map((s, i) => (
        <Fragment key={i}>
          {i > 0 ? " " : null}
          <span className="chunk">{s}</span>
        </Fragment>
      ))}
    </>
  );
}

/** 한 문장을 낱말 경계에서 글자 수가 가장 비슷한 두 덩어리로 나눠 항상 두 줄로 — 창 너비가 달라도 줄 모양이 같다 (pv-ov-07) */
function TwoLines({ text }: { text: string }) {
  const words = text.split(" ");
  let best = 1;
  let diff = Infinity;
  for (let i = 1; i < words.length; i++) {
    const d = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (d < diff) {
      diff = d;
      best = i;
    }
  }
  return (
    <>
      <span className="chunk chunk--line">{words.slice(0, best).join(" ")}</span>{" "}
      <span className="chunk chunk--line">{words.slice(best).join(" ")}</span>
    </>
  );
}

function Steps({ k }: { k: string }) {
  return (
    <ol className="steps steps--row" data-testid="onboarding-steps">
      {[1, 2, 3].map((n) => (
        <li key={n} className="steps__item">
          <span className="steps__no" aria-hidden>
            <Text textStyle="t2Bold" color="fg.neutralMuted" className="tnum">
              {n}
            </Text>
          </span>
          <span className="steps__text">
            <Text textStyle="t4Bold" color="fg.neutral" className="copy steps__name">
              {t(`common.steps.name-${n}`)}
            </Text>
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy steps__desc">
              <Chunks text={t(`${k}.step-${n}`)} />
            </Text>
          </span>
        </li>
      ))}
    </ol>
  );
}

/** A 안 2쪽 — 카드 전체가 틀 안에 들어오게 줄인 축소판. 글 크기는 횟수 t8 · 이름 t5 · 메뉴 t2 · 마지막 방문 t1 (이보다 작아지지 않는다) */
/** B 안 2쪽 — 실제 크기 카드를 판 안 아래에 붙이고 위쪽을 틀이 자른다 (폐기된 안 · 기록용) */
function PeekCard() {
  return (
    <div className="ovx-peek" role="img" aria-label={t("screens.onboarding.page-2.intro-visual-alt")} data-testid="onboarding-share-card">
      <ShareCard
        size="full"
        place="을지면옥"
        visitsLabel={t("screens.place-detail.default.share-card-visits", { n: 3 })}
        menus={["평양냉면", "편육"]}
        rating={t("screens.place-detail.default.share-card-rating", { rating: "좋음" })}
        lastLabel={t("screens.place-detail.default.share-card-last", { date: "8월 19일" })}
        photo={`${P}fixture-food-naengmyeon.webp`}
        brandName="먹었지"
      />
    </div>
  );
}

function MiniCard() {
  const visits = t("screens.place-detail.default.share-card-visits", { n: 3 });
  const { lead, rest } = splitLead(visits);
  return (
    <div className="ovx-mini" data-testid="onboarding-share-card" role="img" aria-label={t("screens.onboarding.page-2.intro-visual-alt")}>
      <img className="ovx-mini__photo" src={`${P}fixture-food-naengmyeon.webp`} alt="" />
      <div className="ovx-mini__scrim" />
      <div className="ovx-mini__chip">
        <img src="/assets/2d-graphic/logo/lockup-a.svg" alt="" />
      </div>
      <div className="ovx-mini__text">
        <div style={{ display: "flex", alignItems: "baseline" }}>
          <Text textStyle="t8Bold" color="fg.neutralInverted" className="tnum" style={{ lineHeight: 1 }}>
            {lead}
          </Text>
          <Text textStyle="t3Bold" color="fg.neutralInverted">{rest}</Text>
        </div>
        <Text textStyle="t5Bold" color="fg.neutralInverted" maxLines={1}>
          을지면옥
        </Text>
        <Text textStyle="t2Regular" color="fg.neutralInverted" maxLines={1}>
          평양냉면 · 편육
        </Text>
        <Text textStyle="t1Medium" color="fg.neutralInverted" maxLines={2} className="copy">
          <span className="chunk">{t("screens.place-detail.default.share-card-last", { date: "8월 19일" })}</span> <span className="chunk">{t("screens.place-detail.default.share-card-rating", { rating: "좋음" })}</span>
        </Text>
      </div>
    </div>
  );
}

export function OvPage({ page, variant, go }: { page: number; variant: "a" | "b"; go?: (n: number) => void }) {
  const k = `screens.onboarding.${KEYS[page]}`;
  const first = page === 0;
  const last = page === 2;
  const dots = [1, 2, 3].map((n) => t(`${k}.onboarding-dot-${n}`));
  return (
    <Frame className="onb-frame">
      <div className="onb-top">
        <div className="onb-top__left">
          <div className="onb-identity" data-testid="onboarding-identity" aria-hidden={first ? undefined : true}>
            <img src="/assets/2d-graphic/logo/mark-a.svg" alt="" />
            <Text textStyle="t5Bold" color="fg.neutral" className="nowrap">
              {t("screens.onboarding.default.onboarding-identity-name")}
            </Text>
          </div>
          <ActionButton variant="ghost" size="small" className="onb-top__prev" data-testid="prev-page" tabIndex={first ? -1 : 0} onClick={() => go?.(page - 1)} style={{ minHeight: "var(--seed-dimension-x12)", minWidth: "var(--seed-dimension-x12)" }}>
            <span style={{ color: "var(--seed-color-fg-neutral-muted)" }}>{t("screens.onboarding.page-2.prev-page")}</span>
          </ActionButton>
        </div>
        <ActionButton variant="ghost" size="small" data-testid="skip-button" style={{ minHeight: "var(--seed-dimension-x12)", minWidth: "var(--seed-dimension-x12)" }}>
          <span style={{ color: "var(--seed-color-fg-neutral-muted)" }}>{t(`${k}.skip-button`)}</span>
        </ActionButton>
      </div>
      <div className="onb-slot">
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="onb-slot__text" data-testid="onboarding-definition" aria-hidden={first ? undefined : true}>
          {t("screens.onboarding.default.onboarding-identity")}
        </Text>
      </div>

      <div className="onb-main">
        {page === 0 ? (
          <div className="onb-stage ovx-matted" data-testid="intro-visual" role="img" aria-label={t(`${k}.intro-visual-alt`)}>
            <div className="ovx-photo">
              <img src={`${P}fixture-food-deulgireum.webp`} alt="" style={{ objectPosition: "center 62%" }} />
              <div className="onb-plate" aria-hidden>
                <SealStamp label={t("common.nth.ordinal", { n: 3 })} size="x12" />
              </div>
            </div>
          </div>
        ) : null}
        {page === 1 ? (
          <div className="onb-stage ovx-matted" data-testid="intro-visual" >
            {variant === "a" ? <MiniCard /> : <PeekCard />}
          </div>
        ) : null}
        {last ? <PickedPhotoBundle stage="fill" alt={t(`${k}.intro-visual-alt`)} /> : null}

        <div className="onb-text" data-testid="onb-text">
          <Text textStyle="t7Bold" color="fg.neutral" className="copy onb-text__title" data-testid="intro-title">
            {t(`${k}.intro-title`)}
          </Text>
          {last ? (
            <>
              <Steps k={k} />
              <Callout.Root tone="neutral" className="onb-notice" data-testid="permission-note" style={{ borderRadius: "var(--seed-radius-r3)" }}>
                <Callout.Content>
                  <Callout.Description className="copy">
                    <Sentences text={t(`${k}.permission-note`)} />
                  </Callout.Description>
                </Callout.Content>
              </Callout.Root>
            </>
          ) : (
            <div className="onb-body">
              <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="intro-body">
                <TwoLines text={t(`${k}.intro-body`)} />
              </Text>
              {first ? (
                <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy stamp-chunks" data-testid="stamp-explain">
                  <Chunks text={t(`${k}.stamp-explain`)} />
                </Text>
              ) : null}
            </div>
          )}
        </div>
      </div>

      <div className="onb-bottom">
        <div className="onb-bottom__dots">
          <PageDots total={3} index={page} label={t(`${k}.page-dots`)} labels={dots} onSelect={(n) => go?.(n)} />
        </div>
        <ActionButton variant="brandSolid" size="large" data-testid={last ? "start-photo-pick" : "next-button"} onClick={() => go?.(page + 1)} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
          {last ? t(`${k}.start-photo-pick`) : t(`${k}.next-button`)}
        </ActionButton>
      </div>
    </Frame>
  );
}

/** data-first 를 .onb-frame 에 건다 — Frame 이 속성을 받지 않아 래퍼 효과로 */
function FirstFlag({ first, children }: { first: boolean; children: React.ReactNode }) {
  return (
    <div className="ovx-flag" ref={(el) => {
      const f = el?.querySelector(".onb-frame");
      if (!f) return;
      if (first) f.setAttribute("data-first", "");
      else f.removeAttribute("data-first");
    }}>
      {children}
    </div>
  );
}

export function OvPreview({ variant }: { variant: "a" | "b" }) {
  const params = new URLSearchParams(window.location.search);
  const live = params.get("mode") === "live";
  const [page, setPage] = useState(Math.max(0, Math.min(2, Number(params.get("page") ?? 1) - 1)));
  if (live) {
    return (
      <FirstFlag first={page === 0}>
        <OvPage page={page} variant={variant} go={(n) => setPage(Math.max(0, Math.min(2, n)))} />
      </FirstFlag>
    );
  }
  return (
    <div className="ovx-row">
      {[0, 1, 2].map((p) => (
        <div key={p} className="ovx-device">
          <FirstFlag first={p === 0}>
            <OvPage page={p} variant={variant} />
          </FirstFlag>
        </div>
      ))}
    </div>
  );
}

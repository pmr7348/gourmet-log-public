// 시안용 임시 문구 — 버리는 코드다. 화면 문구는 content.json 의 키를 그대로 읽고, 그림 속 예시 값도 content.json 키를 읽는다.
// first-run 「첫 진입」 2안 — ?screen=onboarding|home 은 화면들을 창 크기 그대로의 칸(iframe)에 나란히 놓은 한 장,
// ?frame=p1|p2|p3|home|sheet 는 화면 하나. &scale=1.3 은 글씨 1.3배(SEED 글자 배율 변수 — 간격은 그대로, 안드로이드 글자 확대와 같은 결).
import { ActionButton, BottomSheet, Callout, Text } from "@seed-design/react";
import { Fragment, useState } from "react";
import type { ReactNode } from "react";
import { PageDots } from "../../components/custom/PageDots/index.tsx";
import { PickedPhotoBundle } from "../../components/custom/PickedPhotoBundle/index.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { SealStamp } from "../../components/custom/SealStamp/index.tsx";
import { t } from "../../lib/content.ts";
import { Sentences } from "../../ui/Copy.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";

type V = "a" | "b";
const P = "/assets/photo/";
const PHOTO = `${P}fixture-food-deulgireum.webp`;
/** 그림 속 예시 값 — content.json common.onboarding-sample */
const sample = (k: string) => t(`common.onboarding-sample.${k}`);
const S = { c1: sample("candidate-1"), c2: sample("candidate-2"), date: sample("date"), m1: sample("menu-1"), p1: sample("price-1"), m2: sample("menu-2"), p2: sample("price-2"), total: sample("total-label"), sum: sample("total-price") };
const ON = "screens.onboarding";
const KEYS = ["default", "page-2", "page-3"] as const;

const q = new URLSearchParams(window.location.search);
const scale = Number(q.get("scale") ?? 1);
if (scale !== 1) {
  const s = document.documentElement.style;
  s.setProperty("--seed-font-size-multiplier", String(scale));
  s.setProperty("--seed-font-size-limit-max", String(scale));
  s.setProperty("--seed-line-height-limit-max", String(scale));
  for (let i = 1; i <= 10; i++) {
    for (const kind of ["font-size", "line-height"]) {
      const base = getComputedStyle(document.documentElement).getPropertyValue(`--seed-${kind}-t${i}-static`);
      if (base) s.setProperty(`--seed-${kind}-t${i}`, `calc(${base} * ${scale})`);
    }
  }
}

export function FrPreview({ variant }: { variant: V }) {
  document.documentElement.dataset.fr = variant;
  const frame = q.get("frame");
  if (frame === "p1") return <Onboarding v={variant} page={0} />;
  if (frame === "p2") return <Onboarding v={variant} page={1} />;
  if (frame === "p3") return <Onboarding v={variant} page={2} />;
  if (frame === "home") return <EmptyHome v={variant} />;
  if (frame === "sheet")
    return (
      <>
        <EmptyHome v={variant} />
        <LocationSheet v={variant} />
      </>
    );
  return <Board frames={q.get("screen") === "home" ? ["home", "sheet"] : ["p1", "p2", "p3"]} />;
}

/** 위 줄 = 기본 글씨 · 아래 줄 = 글씨 1.3배. 칸 크기 = 창 크기 */
function Board({ frames }: { frames: string[] }) {
  const [size] = useState({ w: window.innerWidth, h: window.innerHeight });
  return (
    <div className="fr-board" style={{ gridTemplateColumns: `repeat(${frames.length}, ${size.w}px)` }}>
      {[1, 1.3].map((sc) =>
        frames.map((f) => <iframe key={`${f}-${sc}`} title={`${f} ${sc}`} width={size.w} height={size.h} src={`${window.location.pathname}?frame=${f}&scale=${sc}`} />),
      )}
    </div>
  );
}

/* ── 온보딩 ─────────────────────────────────────────────── */

/** 세 쪽의 것을 같은 칸에 겹쳐 두고 지금 쪽만 보인다 — 그림 틀 높이 · 제목 y · 하단 자리가 글씨 배율과 상관없이 세 쪽 같다 */
function Stack({ page, className, children }: { page: number; className: string; children: ReactNode[] }) {
  return (
    <div className={`fr-stack ${className}`}>
      {children.map((c, i) => (
        <div key={i} className="fr-stack__item" data-on={i === page ? "" : undefined} aria-hidden={i === page ? undefined : true}>
          {c}
        </div>
      ))}
    </div>
  );
}

function Onboarding({ v, page }: { v: V; page: number }) {
  const k = `${ON}.${KEYS[page]}`;
  return (
    <div className="app-frame fr-onb">
      <div className="fr-top">
        {page === 0 ? (
          <div className="onb-identity">
            <img src="/assets/2d-graphic/logo/mark-a.svg" alt="" />
            <Text textStyle="t5Bold" color="fg.neutral" className="nowrap">{t(`${ON}.default.onboarding-identity-name`)}</Text>
          </div>
        ) : (
          <ActionButton variant="ghost" size="small" className="fr-top__prev">
            <span className="fr-muted">{t(`${ON}.page-2.prev-page`)}</span>
          </ActionButton>
        )}
        <ActionButton variant="ghost" size="small" className="fr-top__skip">
          <span className="fr-muted">{t(`${k}.skip-button`)}</span>
        </ActionButton>
      </div>
      <Stack page={page === 0 ? 0 : 1} className="fr-slot">
        {[
          <Text key="d" textStyle="t3Regular" color="fg.neutralMuted" className="copy">{t(`${ON}.default.onboarding-identity`)}</Text>,
          <span key="e" />,
        ]}
      </Stack>

      <div className="fr-mid">
        <Stack page={page} className="fr-stage">
          {[<ArtOne key="1" />, v === "a" ? <ArtInputsPage key="2" /> : <ArtInputsLanes key="2" />, v === "a" ? <ArtBlankPage key="3" /> : <ArtStartLanes key="3" />]}
        </Stack>
        <Stack page={page} className="fr-text">
          {[0, 1, 2].map((i) => (
            <div key={i}>
              <Text textStyle="t7Bold" color="fg.neutral" className="copy">{t(`${ON}.${KEYS[i]}.intro-title`)}</Text>
              {i < 2 ? (
                <div className="fr-intro">
                  <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy"><Sentences text={t(`${ON}.${KEYS[i]}.intro-body`)} /></Text>
                </div>
              ) : (
                <Callout.Root tone="neutral" className="fr-notice">
                  <Callout.Content>
                    <Callout.Description className="copy"><Sentences text={t(`${ON}.page-3.permission-note`)} /></Callout.Description>
                  </Callout.Content>
                </Callout.Root>
              )}
            </div>
          ))}
        </Stack>
      </div>

      {/* 세 쪽의 아래 영역을 겹쳐 아래로 붙인다 — 칸 높이는 3쪽이 정하고(그림 틀 · 제목 y 고정), 1 · 2쪽의 점 · 주 버튼은 바닥에 선다 */}
      <Stack page={page} className="fr-bottom">
        {[0, 1, 2].map((i) => (
          <div key={i}>
            <div className="fr-bottom__dots">
              <PageDots total={3} index={i} label={t(`${ON}.${KEYS[i]}.page-dots`)} labels={[1, 2, 3].map((n) => t(`${ON}.${KEYS[i]}.onboarding-dot-${n}`))} onSelect={() => undefined} />
            </div>
            {i === 2 ? (
              <>
                <Primary label={t(`${ON}.page-3.start-photo-pick`)} />
                <div className="fr-second">
                  <Secondary label={t(`${ON}.page-3.start-receipt`)} hint={t(`${ON}.page-3.receipt-login-hint`)} />
                </div>
              </>
            ) : (
              <ActionButton variant="brandSolid" size="large" className="fr-btn" data-testid="next-button">{t(`${ON}.${KEYS[i]}.next-button`)}</ActionButton>
            )}
          </div>
        ))}
      </Stack>
    </div>
  );
}

function Primary({ label }: { label: string }) {
  return (
    <ActionButton variant="brandSolid" size="large" className="fr-btn" data-testid="start-photo-pick">
      {label}
    </ActionButton>
  );
}

function Secondary({ label, hint }: { label: string; hint: string }) {
  return (
    <div className="fr-second__in">
      <ActionButton variant="neutralOutline" size="large" className="fr-btn" data-testid="start-receipt">
        {label}
      </ActionButton>
      <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy fr-hint" data-testid="receipt-login-hint">{hint}</Text>
    </div>
  );
}

/* ── 그림 ───────────────────────────────────────────────── */

/** 1쪽 — 두 안 같음: 음식 사진 + 도장 */
function ArtOne() {
  return (
    <div className="fr-art fr-art--photo" role="img" aria-label={t(`${ON}.default.intro-visual-alt`)}>
      <div className="fr-art__photo">
        <img src={PHOTO} alt="" />
        <div className="onb-plate" aria-hidden><SealStamp label={t("common.nth.ordinal", { n: 3 })} size="x12" stack="inside" /></div>
      </div>
    </div>
  );
}

/** 영수증 그림 — 찢긴 종이 조각 (글자 없음) */
function Slip() {
  return (
    <svg className="fr-slip" viewBox="0 0 60 76" aria-hidden>
      <path className="fr-slip__paper" d="M4 3h52v70l-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5Z" />
      <path className="fr-slip__ink" d="M16 14h28" />
      <path className="fr-slip__line" d="M12 26h18M40 26h8M12 35h22M40 35h8M12 44h14M40 44h8" />
      <path className="fr-slip__ink" d="M12 56h12M36 56h12" />
    </svg>
  );
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="fr-field">
      <Text textStyle="t3Bold" color="fg.neutral" className="copy fr-field__name">{label}</Text>
      <div className="fr-field__rows">{children}</div>
    </div>
  );
}

const Row = ({ children, className }: { children: ReactNode; className?: string }) => <div className={`fr-row${className ? ` ${className}` : ""}`}>{children}</div>;
const R = ({ x, strong }: { x: string; strong?: boolean }) => <Text textStyle={strong ? "t3Bold" : "t3Regular"} color="fg.neutral" className="tnum">{x}</Text>;

/** A 2쪽 — 「두 재료, 한 장의 기록」: 사진 · 영수증이 한 장에 붙고 각각 아래 칸을 채운다 */
function ArtInputsPage() {
  const k = `${ON}.page-2`;
  return (
    <div className="fr-art fr-art--page" role="img" aria-label={t(`${k}.intro-visual-alt`)}>
      <div className="fr-sheet">
        <div className="fr-col">
          <div className="fr-material">
            <div className="fr-print fr-print--tilt"><img src={PHOTO} alt="" /><span className="fr-tape" aria-hidden /></div>
            <Text textStyle="t2Medium" color="fg.neutralMuted" className="copy fr-caption">{t(`${k}.input-photo`)}</Text>
          </div>
          <span className="fr-down" aria-hidden />
          <Field label={t(`${k}.input-photo-result`)}>
            {/* 후보 — 빈 동그라미 둘: 어느 쪽도 정해지지 않았다 */}
            <Row className="fr-row--pick"><i aria-hidden /><R x={S.c1} /></Row>
            <Row className="fr-row--pick"><i aria-hidden /><R x={S.c2} /></Row>
            <Row><R x={S.date} strong /></Row>
          </Field>
        </div>
        <div className="fr-col fr-col--second">
          <div className="fr-material">
            <div className="fr-receipt"><Slip /><span className="fr-tape" aria-hidden /></div>
            <Text textStyle="t2Medium" color="fg.neutralMuted" className="copy fr-caption">{t(`${k}.input-receipt`)}</Text>
          </div>
          <span className="fr-down" aria-hidden />
          <Field label={t(`${k}.input-receipt-result`)}>
            <Row className="fr-row--price"><R x={S.m1} /><R x={S.p1} /></Row>
            <Row className="fr-row--price"><R x={S.m2} /><R x={S.p2} /></Row>
            <Row className="fr-row--price"><R x={S.total} strong /><R x={S.sum} strong /></Row>
          </Field>
        </div>
      </div>
    </div>
  );
}

/** A 3쪽 — 같은 기록장 한 장에 시작 재료 둘: 왼쪽 사진 묶음(크게) · 오른쪽 영수증(작게). 서로 가리지 않는다 */
function ArtBlankPage() {
  return (
    <div className="fr-art fr-art--page" role="img" aria-label={t(`${ON}.page-3.intro-visual-alt`)}>
      <div className="fr-sheet fr-sheet--blank">
        <div className="fr-fit">
          <div className="fr-compose">
            <div className="fr-print fr-pile fr-pile--1"><img src={`${P}fixture-food-mandu.webp`} alt="" /></div>
            <div className="fr-print fr-pile fr-pile--2"><img src={`${P}fixture-food-tteokbokki.webp`} alt="" /></div>
            <div className="fr-print fr-pile fr-pile--3"><img src={`${P}fixture-food-gomtang.webp`} alt="" /><span className="fr-tape" aria-hidden /></div>
            <div className="fr-receipt fr-compose__slip"><Slip /><span className="fr-tape" aria-hidden /></div>
          </div>
        </div>
      </div>
    </div>
  );
}

const Arrow = () => (
  <svg className="fr-arrow" viewBox="0 0 24 24" aria-hidden><path d="M4 12h15M13 6l6 6-6 6" /></svg>
);

function Lane({ thumb, input, result, sample }: { thumb: ReactNode; input: string; result: string; sample?: ReactNode }) {
  return (
    <div className="fr-lane">
      <div className="fr-lane__pic">{thumb}</div>
      <Text textStyle="t2Medium" color="fg.neutralMuted" className="copy fr-caption fr-lane__name">{input}</Text>
      <Arrow />
      <div className="fr-lane__out">
        <Text textStyle="t5Bold" color="fg.neutral" className="copy">{result}</Text>
        {sample}
      </div>
    </div>
  );
}

const PhotoThumb = () => <div className="fr-thumb"><img src={PHOTO} alt="" /></div>;
const SlipThumb = () => <div className="fr-thumb fr-thumb--slip"><Slip /></div>;
const Sample = ({ lines }: { lines: string[] }) => (
  <div className="fr-sample">
    {lines.map((l) => <Text key={l} textStyle="t3Regular" color="fg.neutralMuted" className="copy tnum">{l}</Text>)}
  </div>
);

/** B 2쪽 — 「나란한 두 갈래」: 같은 모양 두 줄 */
function ArtInputsLanes() {
  const k = `${ON}.page-2`;
  return (
    <div className="fr-art fr-art--lanes" role="img" aria-label={t(`${k}.intro-visual-alt`)}>
      <Lane thumb={<PhotoThumb />} input={t(`${k}.input-photo`)} result={t(`${k}.input-photo-result`)} sample={<Sample lines={[`${S.c1} · ${S.c2}`, S.date]} />} />
      <Lane thumb={<SlipThumb />} input={t(`${k}.input-receipt`)} result={t(`${k}.input-receipt-result`)} sample={<Sample lines={[`${S.m1} ${S.p1}`, `${S.m2} ${S.p2}`]} />} />
    </div>
  );
}

/** B 3쪽 — 시작 재료만: 사진 카드(높게 · 주) / 영수증 카드(낮게 · 보조). 결과 줄은 2쪽에서 끝났다 */
function ArtStartLanes() {
  const k = `${ON}.page-2`;
  return (
    <div className="fr-art fr-art--lanes" role="img" aria-label={t(`${ON}.page-3.intro-visual-alt`)}>
      <div className="fr-start">
        <div className="fr-mosaic">
          {["gomtang", "mandu", "tteokbokki"].map((n) => <img key={n} src={`${P}fixture-food-${n}.webp`} alt="" />)}
        </div>
        <Text textStyle="t3Bold" color="fg.neutral" className="copy fr-caption">{t(`${k}.input-photo`)}</Text>
      </div>
      <div className="fr-start fr-start--slip">
        <div className="fr-start__slip"><Slip /></div>
        <Text textStyle="t3Bold" color="fg.neutralMuted" className="copy">{t(`${k}.input-receipt`)}</Text>
      </div>
    </div>
  );
}

/* ── 빈 홈 ──────────────────────────────────────────────── */

function HeadButton({ label, svg }: { label: string; svg: ReactNode }) {
  return (
    <span className="head-btn-slot">
      <ActionButton variant="ghost" size="small" layout="withText" className="head-btn" aria-disabled>
        <Ico svg={svg} size="x4_5" color="fg.neutralSubtle" />
        <Text textStyle="t3Regular" color="fg.neutralSubtle" className="nowrap head-btn__label">{label}</Text>
      </ActionButton>
    </span>
  );
}

function EmptyHome({ v }: { v: V }) {
  const k = "screens.home.empty";
  return (
    <div className="app-frame fr-home">
      <ScreenTopBar
        variant="home"
        left={<img src="/assets/2d-graphic/logo/lockup-a.svg" alt="" style={{ display: "block", height: "var(--seed-dimension-x9)", width: "auto" }} />}
        right={
          <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label={t("screens.home.default.settings-button")} className="head-settings">
            <Ico svg={svgs.gear} size="x5" color="fg.neutralMuted" />
          </ActionButton>
        }
        lower={
          <>
            <HeadButton label={t("screens.home.default.map-button")} svg={svgs.headMap} />
            <HeadButton label={t("screens.home.default.search-button")} svg={svgs.headSearch} />
            <HeadButton label={t(scale > 1 && window.innerWidth < 390 ? "screens.home.default.nearby-entry-short" : "screens.home.default.nearby-entry")} svg={svgs.headNearby} />
          </>
        }
      />
      <div className="fr-title">
        <Text textStyle="t8Bold" color="fg.neutral">{t(`${k}.screen-title`)}</Text>
        <div className="rule-double" aria-hidden />
      </div>
      {v === "a" ? <HomeA /> : <HomeB />}
    </div>
  );
}

/** A 빈 홈 — 기록장 첫 장: 그림(재료가 놓인 장) → 제목 → 한 줄, 행동은 하단 바 */
function HomeA() {
  const k = "screens.home.empty";
  return (
    <>
      <div className="fr-home__body">
        <div className="fr-first" aria-hidden>
          <div className="fr-first__materials">
            <div className="fr-print fr-print--tilt"><img src={PHOTO} alt="" /><span className="fr-tape" /></div>
            <div className="fr-receipt"><Slip /><span className="fr-tape" /></div>
          </div>
        </div>
        <div className="fr-home__text">
          <Text textStyle="t6Bold" color="fg.neutral" className="copy">{t(`${k}.empty-title`)}</Text>
          <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="empty-inputs-line">{t(`${k}.empty-inputs-line`)}</Text>
        </div>
      </div>
      <div className="bottom-bar fr-home__bar">
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy fr-center" data-testid="empty-photo-note"><Sentences text={t(`${k}.empty-photo-note`)} /></Text>
        <Primary label={t(`${k}.start-photo-pick`)} />
        <Secondary label={t(`${k}.start-receipt`)} hint={t(`${k}.receipt-login-hint`)} />
      </div>
    </>
  );
}

/** B 빈 홈 — 시작점 두 칸: 갈래마다 재료 → 결과 + 그 갈래의 버튼 */
function HomeB() {
  const k = "screens.home.empty";
  const o = `${ON}.page-2`;
  return (
    <div className="fr-home__lanes">
      <div className="fr-home__lead">
        <Text textStyle="t6Bold" color="fg.neutral" className="copy">{t(`${k}.empty-title`)}</Text>
        <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="empty-inputs-line">{t(`${k}.empty-inputs-line`)}</Text>
      </div>
      <div className="fr-cards">
        <div className="fr-card">
          <Lane thumb={<PhotoThumb />} input={t(`${o}.input-photo`)} result={t(`${o}.input-photo-result`)} />
          <div className="fr-second__in">
            <Primary label={t(`${k}.start-photo-pick`)} />
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy fr-center" data-testid="empty-photo-note"><Sentences text={t(`${k}.empty-photo-note`)} /></Text>
          </div>
        </div>
        <div className="fr-card">
          <Lane thumb={<SlipThumb />} input={t(`${o}.input-receipt`)} result={t(`${o}.input-receipt-result`)} />
          <Secondary label={t(`${k}.start-receipt`)} hint={t(`${k}.receipt-login-hint`)} />
        </div>
      </div>
    </div>
  );
}

/* ── 위치 안내 시트 ─────────────────────────────────────── */

/** 문장마다 한 줄, 문장 안에서는 쉼표 · 「-아도」 · 「휴대폰이」 뒤가 먼저 꺾이는 자리 */
function Phrases({ text }: { text: string }) {
  return (
    <>
      {text.split(/(?<=[.?!])\s+/).map((sentence) => (
        <span key={sentence} className="copy-sentence">
          {sentence.split(/(?<=,|아도|폰이)\s+/).map((c, i) => (
            <Fragment key={c}>{i > 0 ? " " : null}<span className="fr-phrase">{c}</span></Fragment>
          ))}
        </span>
      ))}
    </>
  );
}

function LocationSheet({ v }: { v: V }) {
  const k = "common.photo-location-sheet";
  const body = (key: string) => <Text textStyle="t4Regular" color="fg.neutral" className="copy"><Phrases text={t(`${k}.${key}`)} /></Text>;
  return (
    <BottomSheet.Root open>
      <BottomSheet.Positioner>
        <BottomSheet.Backdrop />
        <BottomSheet.Content data-testid="photo-location-sheet" className="fr-locsheet">
          <BottomSheet.Header>
            <BottomSheet.Title>{t(`${k}.title`)}</BottomSheet.Title>
          </BottomSheet.Header>
          <BottomSheet.Body className="fr-locsheet__body">
            {v === "a" ? (
              <div className="fr-para">
                {body("body-location")}
                {body("body-picked")}
                <div className="fr-para__last">
                  <Text textStyle="t4Bold" color="fg.neutral" className="copy"><Phrases text={t(`${k}.body-optional`)} /></Text>
                </div>
              </div>
            ) : (
              <div className="fr-para">
                <div className="fr-iconrow"><span className="fr-iconrow__ic"><Ico svg={svgs.headNearby} size="x5" /></span>{body("body-location")}</div>
                <div className="fr-iconrow"><span className="fr-iconrow__ic"><Ico svg={svgs.image} size="x5" /></span>{body("body-picked")}</div>
                <div className="fr-optional"><Text textStyle="t4Bold" color="fg.neutral" className="copy"><Phrases text={t(`${k}.body-optional`)} /></Text></div>
              </div>
            )}
          </BottomSheet.Body>
          <BottomSheet.Footer>
            <div className="fr-locsheet__actions">
              <ActionButton variant="brandSolid" size="large" className="fr-btn" data-testid="photo-location-continue">{t(`${k}.continue`)}</ActionButton>
              <ActionButton variant="neutralOutline" size="large" className="fr-btn" data-testid="photo-location-skip">{t(`${k}.skip`)}</ActionButton>
            </div>
          </BottomSheet.Footer>
        </BottomSheet.Content>
      </BottomSheet.Positioner>
    </BottomSheet.Root>
  );
}

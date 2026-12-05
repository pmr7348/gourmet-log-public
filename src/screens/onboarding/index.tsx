import { ActionButton, Callout, Text, VStack } from "@seed-design/react";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { NumberedSteps } from "../../components/custom/NumberedSteps/index.tsx";
import { PageDots } from "../../components/custom/PageDots/index.tsx";
import { PickedPhotoBundle } from "../../components/custom/PickedPhotoBundle/index.tsx";
import { SealStamp } from "../../components/custom/SealStamp/index.tsx";
import { ShareCard } from "../../components/custom/ShareCard/index.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { crossfade } from "../../lib/crossfade.ts";
import { fmtMonthDay } from "../../lib/format.ts";
import { goBackTo, navigate } from "../../lib/router.tsx";
import { dimPx, prefersReducedMotion, tokenMs } from "../../lib/tokenMs.ts";
import { pickFiles, preparePicked, setPending } from "../../lib/upload.ts";
import { ArtChain } from "../../ui/Art.tsx";
import { Sentences, TwoLines } from "../../ui/Copy.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { useInit } from "../../ui/lists.tsx";

type Init = { page?: number; denied?: boolean };
type Sample = { place: { name: string; visits: number; rating?: string; lastAt?: string; photo?: string }; menus: string[] };

const P = "/assets/photo/";
const STATE_KEYS = ["default", "page-2", "page-3"] as const;
const TOTAL = STATE_KEYS.length;

export default function Onboarding() {
  const init = useInit<Init>("onboarding");
  if (!init) return null;
  return <Body init={init} />;
}

/** 주소의 ?page=N(1부터) → 0부터 센 쪽. 1 · 범위 밖 · 숫자가 아닌 값은 1쪽 (F1-c) */
function pageFromUrl(): number {
  const n = Number(new URLSearchParams(window.location.search).get("page"));
  return Number.isInteger(n) && n >= 1 && n <= TOTAL ? n - 1 : 0;
}

function Body({ init }: { init: Init }) {
  // 소개 장은 주소 ?page=N 에 replace 로 싣는다 — 사진 정리에서 돌아오면 그 장이 열린다 (Q-045). ?state= 로 연 주소는 그 상태가 이긴다
  const [page, setPageRaw] = useState(init.page ?? pageFromUrl());
  // 설정의 「서비스 소개 다시 보기」로 연 소개는 건너뛰면 설정으로 돌아온다 (이력은 대체 — 뒤로 가도 소개로 돌아오지 않는다)
  const fromSettings = new URLSearchParams(window.location.search).get("from") === "settings";
  // 이력에 설정 칸이 있으면 거기까지 돌아가고(소개가 이력에 남지 않는다), 없으면 설정을 replace 로 연다 (flows 화면 이력 규칙 · rv-q42)
  const goHome = () => (fromSettings ? goBackTo((l) => l.screen === "settings", "/settings") : void navigate("/home", { replace: true }));

  // 사진 고르기 — 고르기 창을 닫으면(취소) 이 장에 그대로 머문다. 한 장이면 식당을 정하는 등록 확인으로, 두 장 이상이면 사진첩 정리로 (F1 · Q-093)
  const pickPhotos = async () => {
    const files = await pickFiles(true);
    if (files.length === 0) return;
    const items = await preparePicked(files);
    setPending(items);
    void navigate(items.length === 1 ? "/register-confirm" : "/scan");
  };

  if (init.denied) {
    const k = "screens.onboarding.permission-denied";
    return (
      <Frame>
        <Gutter style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <VStack align="center" justify="center" gap="x6" style={{ flex: 1, paddingBlock: "var(--seed-dimension-x12)" }}>
            <ArtChain srcs={["/assets/2d-graphic/illustrations/onboarding-denied-photo-into-book.svg", "/assets/2d-graphic/illustrations/scan-photos-a.svg"]} alt={t(`${k}.intro-visual-alt`)} style={{ display: "block", width: "calc(var(--seed-dimension-x16) * 3.5)", height: "auto" }} />
            <VStack gap="x3" align="stretch" style={{ width: "100%" }}>
              <Text textStyle="t7Bold" color="fg.neutral" className="copy">
                {t(`${k}.denied-title`)}
              </Text>
              <Callout.Root tone="neutral" data-testid="denied-note" style={{ borderRadius: "var(--seed-radius-r3)" }}>
                <Callout.Content>
                  <Callout.Description className="copy">
                    <Sentences text={t(`${k}.denied-note`)} />
                  </Callout.Description>
                </Callout.Content>
              </Callout.Root>
            </VStack>
          </VStack>
          <div style={{ paddingBottom: "calc(var(--seed-dimension-spacing-y-screen-bottom) + var(--seed-safe-area-bottom, 0px))" }}>
            <VStack gap="x2">
              <ActionButton variant="brandSolid" size="large" data-testid="go-home" onClick={goHome} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
                {t(`${k}.go-home`)}
              </ActionButton>
              {/* 앱 기준 — 웹에서는 이 화면에 닿지 않는다. 앱 출시 때 기기 설정 열기를 연결한다 (Q-052) */}
              <ActionButton variant="ghost" size="medium" data-testid="open-photo-settings" style={{ width: "100%", minHeight: "var(--seed-dimension-x12)" }}>
                {t(`${k}.open-photo-settings`)}
              </ActionButton>
            </VStack>
          </div>
        </Gutter>
      </Frame>
    );
  }

  return <OnboardingPages page={page} setPageRaw={setPageRaw} goHome={goHome} pickPhotos={pickPhotos} />;
}

/** 세 장 그림은 처음 열 때 미리 받아 둔다 — 다음 쪽이 빈칸 · 반쪽으로 뜨지 않게 (6-12 · Q2-010) */
const PRELOAD = [`${P}fixture-food-deulgireum.webp`, `${P}fixture-food-naengmyeon.webp`, `${P}fixture-food-gomtang.webp`, `${P}fixture-food-mandu.webp`, `${P}fixture-food-tteokbokki.webp`];

type Enter = "none" | "vt" | "swipe";

function OnboardingPages({ page, setPageRaw, goHome, pickPhotos }: { page: number; setPageRaw: (n: number) => void; goHome: () => void; pickPhotos: () => Promise<void> }) {
  const k = `screens.onboarding.${STATE_KEYS[page]}`;
  const last = page === TOTAL - 1;
  const [sample, setSample] = useState<Sample | null>(null);
  useEffect(() => {
    PRELOAD.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
    let alive = true;
    api<Sample>("/api/share-sample").then((s) => alive && setSample(s)).catch(() => undefined);
    return () => {
      alive = false;
    };
  }, []);

  // ── 쪽 이동 (23-5) ─────────────────────────────────────────────
  const enter = useRef<Enter>("none");
  const dir = useRef<"fwd" | "back">("fwd");
  const pend = useRef<{ n: number; timer: number } | null>(null);
  const mainRef = useRef<HTMLDivElement | null>(null);
  const [, force] = useState(0);

  const commit = useCallback(
    (n: number, how: Enter) => {
      enter.current = how;
      setPageRaw(n);
      // 어느 이동이든 새 이력을 쌓지 않는다 — 주소 ?page= 만 replace 로 바꾼다
      const url = new URL(window.location.href);
      url.searchParams.set("page", String(n + 1));
      window.history.replaceState(window.history.state, "", url.pathname + url.search);
      force((x) => x + 1);
    },
    [setPageRaw],
  );
  const finishPending = () => {
    if (!pend.current) return;
    window.clearTimeout(pend.current.timer);
    const n = pend.current.n;
    pend.current = null;
    commit(n, "swipe");
  };
  /** 단추 · 점 · 「이전」 이동 — 새 쪽은 가는 방향의 반대편에서 x6 들어온다(앞 쪽이면 왼쪽에서) */
  const go = (n: number) => {
    finishPending();
    if (n === page || n < 0 || n >= TOTAL) return;
    dir.current = n > page ? "fwd" : "back";
    crossfade(() => commit(n, "vt"), "page");
  };

  // ── 밀기: 손 따라 이동 · 놓았을 때 넘어감 / 되돌아감 ────────────────
  const drag = useRef<{ id: number; x0: number; y0: number; t0: number; mode: "pending" | "drag" | "scroll"; samples: { x: number; t: number }[]; width: number; slop: number; stop: number; startX: number } | null>(null);
  const edgeLimit = useRef(0);
  const apply = (el: HTMLElement, dx: number, width: number) => {
    const edge = (page === 0 && dx > 0) || (page === TOTAL - 1 && dx < 0);
    const moved = edge ? Math.sign(dx) * Math.min(Math.abs(dx) / 4, edgeLimit.current) : dx;
    el.style.transform = `translate3d(${moved}px,0,0)`;
    el.style.opacity = String(1 - 0.5 * Math.min(Math.abs(moved) / width, 1));
  };
  const reset = (el: HTMLElement) => {
    el.style.transform = "";
    el.style.opacity = "";
    el.removeAttribute("data-drag");
    el.removeAttribute("data-settle");
  };
  const onDown = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    // 단추 · 링크 위에서 시작한 누름은 밀기로 보지 않는다
    if ((e.target as HTMLElement).closest("button, a, [role='button'], input, textarea")) return;
    finishPending();
    const el = e.currentTarget;
    reset(el);
    drag.current = { id: e.pointerId, x0: e.clientX, y0: e.clientY, t0: performance.now(), mode: "pending", samples: [{ x: e.clientX, t: performance.now() }], width: el.getBoundingClientRect().width, slop: dimPx("--seed-dimension-x2"), stop: dimPx("--seed-dimension-x6"), startX: e.clientX };
    edgeLimit.current = drag.current.stop;
  };
  const onMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    if (!d || d.id !== e.pointerId || d.mode === "scroll") return;
    const dx = e.clientX - d.x0;
    const dy = e.clientY - d.y0;
    if (d.mode === "pending") {
      if (Math.abs(dx) < d.slop && Math.abs(dy) < d.slop) return;
      // 움직임이 x2 를 넘은 시점에 가로 우세(가로 ≥ 세로 × 1.5)일 때만 밀기 — 아니면 브라우저 스크롤에 맡긴다
      if (Math.abs(dx) >= Math.abs(dy) * 1.5 && Math.abs(dx) >= d.slop) {
        d.mode = "drag";
        e.currentTarget.setPointerCapture(e.pointerId);
        e.currentTarget.setAttribute("data-drag", "");
      } else {
        d.mode = "scroll";
        return;
      }
    }
    const now = performance.now();
    d.samples.push({ x: e.clientX, t: now });
    if (d.samples.length > 6) d.samples.shift();
    apply(e.currentTarget, dx, d.width);
  };
  const onUp = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (!d || d.id !== e.pointerId || d.mode !== "drag") return;
    const el = e.currentTarget;
    const dx = e.clientX - d.x0;
    const first = d.samples[0];
    const lastS = d.samples[d.samples.length - 1];
    const v = lastS.t > first.t ? (lastS.x - first.x) / (lastS.t - first.t) : 0; // px/ms
    const next = dx < 0 ? page + 1 : page - 1;
    const hasNext = next >= 0 && next < TOTAL;
    // 넘어감: 이동량 ≥ 쪽 폭의 1/4 이거나 빠르게 털었을 때(속도 ≥ 0.5px/ms · 이동량 ≥ x6)
    const flick = Math.abs(v) >= 0.5 && Math.abs(dx) >= d.stop && Math.sign(v) === Math.sign(dx);
    const pass = hasNext && (Math.abs(dx) >= d.width / 4 || flick);
    el.releasePointerCapture?.(e.pointerId);
    el.removeAttribute("data-drag");
    if (!pass) {
      // 되돌아감 — 원래 자리로 d4 enter (움직임 줄이기: 즉시 제자리)
      if (prefersReducedMotion()) return reset(el);
      el.setAttribute("data-settle", "back");
      el.style.transform = "translate3d(0,0,0)";
      el.style.opacity = "1";
      window.setTimeout(() => el.isConnected && reset(el), tokenMs("--seed-duration-d4"));
      return;
    }
    dir.current = next > page ? "fwd" : "back";
    // 넘어감 — 나가는 쪽이 남은 거리를 d3 exit 로 나간다(움직임 줄이기: 이동 없이 투명도 d2) · 끝나면 새 쪽이 반대편에서 들어온다
    el.setAttribute("data-settle", "out");
    if (!prefersReducedMotion()) el.style.transform = `translate3d(${dx < 0 ? -d.width : d.width}px,0,0)`;
    el.style.opacity = "0";
    const ms = prefersReducedMotion() ? tokenMs("--seed-duration-d2") : tokenMs("--seed-duration-d3");
    pend.current = {
      n: next,
      timer: window.setTimeout(() => {
        pend.current = null;
        commit(next, "swipe");
      }, ms),
    };
  };
  const onCancel = (e: ReactPointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    drag.current = null;
    if (d?.mode === "drag") reset(e.currentTarget);
  };
  useEffect(() => () => window.clearTimeout(pend.current?.timer), []);

  const entering = enter.current;
  const mainClass = `onb-main${entering === "vt" ? " page-in" : entering === "swipe" ? " page-in page-in--swipe" : ""}`;
  const dots = [1, 2, 3].map((n) => t(`${k}.onboarding-dot-${n}`));

  return (
    <Frame className="onb-frame" dataFirst={page === 0}>
      {/* 맨 윗줄 하나 — 왼쪽: 1쪽 표시(아이콘 + 앱 이름)와 「이전」을 같은 자리에 겹쳐 두고 쪽 상태가 바뀐 확정 뒤에만 투명도를 바꾼다 (24-4) */}
      <div className="onb-top">
        <div className="onb-top__left">
          <div className="onb-identity" data-testid="onboarding-identity" aria-hidden={page === 0 ? undefined : true}>
            <img src="/assets/2d-graphic/logo/mark-a.svg" alt={""} />
            <Text textStyle="t5Bold" color="fg.neutral" className="nowrap">
              {t("screens.onboarding.default.onboarding-identity-name")}
            </Text>
          </div>
          <ActionButton variant="ghost" size="small" className="onb-top__prev" data-testid="prev-page" tabIndex={page === 0 ? -1 : 0} onClick={() => go(page - 1)} style={{ minHeight: "var(--seed-dimension-x12)", minWidth: "var(--seed-dimension-x12)" }}>
            <span style={{ color: "var(--seed-color-fg-neutral-muted)" }}>{t("screens.onboarding.page-2.prev-page")}</span>
          </ActionButton>
        </div>
        <ActionButton variant="ghost" size="small" className="onb-top__skip" data-testid="skip-button" onClick={goHome} style={{ minHeight: "var(--seed-dimension-x12)", minWidth: "var(--seed-dimension-x12)" }}>
          <span style={{ color: "var(--seed-color-fg-neutral-muted)" }}>{t(`${k}.skip-button`)}</span>
        </ActionButton>
      </div>
      {/* 정의 슬롯 — 1쪽만 채우고 2 · 3쪽은 같은 높이로 비운다 */}
      <div className="onb-slot">
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="onb-slot__text" data-testid="onboarding-definition" aria-hidden={page === 0 ? undefined : true}>
          {t("screens.onboarding.default.onboarding-identity")}
        </Text>
      </div>

      {/* 쪽 본문(그림 틀 + 글 영역) — 밀기 대상. 윗줄 · 슬롯 · 아래 영역은 움직이지 않는다 */}
      <div key={page} ref={mainRef} className={mainClass} data-dir={dir.current === "back" ? "back" : undefined} onDragStart={(e) => e.preventDefault()} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onCancel}>
        {page === 0 ? (
          <div className="onb-stage onb-stage--matted" data-testid="intro-visual" role="img" aria-label={t(`${k}.intro-visual-alt`)}>
            <div className="onb-stage__photo">
              <img src={`${P}fixture-food-deulgireum.webp`} alt={""} />
              <div className="onb-plate" aria-hidden>
                <SealStamp label={t("common.nth.ordinal", { n: 3 })} size="x12" stack="inside" />
              </div>
            </div>
          </div>
        ) : null}
        {page === 1 ? (
          <div className="onb-stage onb-stage--matted" data-testid="intro-visual" role="img" aria-label={t(`${k}.intro-visual-alt`)}>
            {sample ? (
              <ShareCard
                size="mini"
                testId="onboarding-share-card"
                place={sample.place.name}
                visitsLabel={t("screens.place-detail.default.share-card-visits", { n: sample.place.visits })}
                menus={sample.menus.slice(0, 4)}
                rating={sample.place.rating ? t("screens.place-detail.default.share-card-rating", { rating: t(`screens.visit-detail.default.rating-${sample.place.rating}`) }) : undefined}
                lastLabel={sample.place.lastAt ? t("screens.place-detail.default.share-card-last", { date: fmtMonthDay(sample.place.lastAt) }) : undefined}
                photo={sample.place.photo}
                brandName={t("screens.revisit-notification.default.app-name")}
              />
            ) : null}
          </div>
        ) : null}
        {last ? <PickedPhotoBundle stage="fill" alt={t(`${k}.intro-visual-alt`)} /> : null}

        <div className="onb-text" data-testid="onb-text">
          <Text textStyle="t7Bold" color="fg.neutral" className="copy onb-text__title" data-testid="intro-title">
            {t(`${k}.intro-title`)}
          </Text>
          {last ? (
            <>
              <NumberedSteps
                testId="onboarding-steps"
                items={[1, 2, 3].map((n) => ({ name: t(`common.steps.name-${n}`), description: t(`${k}.step-${n}`) }))}
              />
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
                {t(`${k}.intro-body`)
                  .split(/(?<=[.?!])\s+/)
                  .filter((s) => s !== "")
                  .map((s, i) => (
                    <Fragment key={i}>
                      {i > 0 ? " " : null}
                      <TwoLines text={s} />
                    </Fragment>
                  ))}
              </Text>
            </div>
          )}
        </div>
      </div>

      <div className="onb-bottom">
        <div className="onb-bottom__dots">
          <PageDots total={TOTAL} index={page} label={t(`${k}.page-dots`)} labels={dots} onSelect={go} />
        </div>
        <ActionButton variant="brandSolid" size="large" data-testid={last ? "start-photo-pick" : "next-button"} onClick={() => (last ? void pickPhotos() : go(page + 1))} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
          {last ? t(`${k}.start-photo-pick`) : t(`${k}.next-button`)}
        </ActionButton>
      </div>
    </Frame>
  );
}

import { ActionButton, Callout, Text } from "@seed-design/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent, ReactNode } from "react";
import { JournalSheet } from "../../components/custom/JournalSheet/index.tsx";
import { PageDots } from "../../components/custom/PageDots/index.tsx";
import { SealStamp } from "../../components/custom/SealStamp/index.tsx";
import type { AccountStatus } from "../../lib/accountTypes.ts";
import { loginOrigin } from "../../lib/auth/fake.ts";
import { t } from "../../lib/content.ts";
import { crossfade } from "../../lib/crossfade.ts";
import { pickForRecord } from "../../lib/readBatch.ts";
import { goBackTo, navigate } from "../../lib/router.tsx";
import { dimPx, prefersReducedMotion, tokenMs } from "../../lib/tokenMs.ts";
import { useRemote } from "../../lib/useApi.ts";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame } from "../../ui/Frame.tsx";
import { useInit } from "../../ui/lists.tsx";
import { useLowScreen } from "./useLowScreen.ts";
import { useArmedPress } from "../../ui/useArmedPress.ts";

type Init = { page?: number };

const P = "/assets/photo/";
const STATE_KEYS = ["default", "page-2", "page-3"] as const;
const TOTAL = STATE_KEYS.length;
const keyOf = (i: number) => `screens.onboarding.${STATE_KEYS[i]}`;

/** 세 장 그림은 처음 열 때 미리 받아 둔다 — 다음 쪽이 빈칸 · 반쪽으로 뜨지 않게 (6-12 · Q2-010) */
const PRELOAD = [`${P}fixture-food-deulgireum.webp`, `${P}fixture-food-mandu.webp`, `${P}fixture-food-tteokbokki.webp`, `${P}fixture-food-gomtang.webp`];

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
  return <OnboardingPages page={page} setPageRaw={setPageRaw} goHome={goHome} />;
}

type Enter = "none" | "vt" | "swipe";

/** 세 쪽의 것을 같은 칸에 겹쳐 두고 지금 쪽만 보인다 — testid 는 지금 쪽에만 */
function Stack({ page, className, render }: { page: number; className: string; render: (i: number, on: boolean) => ReactNode }) {
  return (
    <div className={`ob-stack ${className}`}>
      {STATE_KEYS.map((name, i) => (
        <div key={name} className="ob-stack__item" data-on={i === page ? "" : undefined} aria-hidden={i === page ? undefined : true}>
          {render(i, i === page)}
        </div>
      ))}
    </div>
  );
}

function OnboardingPages({ page, setPageRaw, goHome }: { page: number; setPageRaw: (n: number) => void; goHome: () => void }) {
  const k = keyOf(page);
  const last = page === TOTAL - 1;
  const account = useRemote<AccountStatus>("/api/account");
  const signedIn = account.status === "ready" && account.data.signedIn;
  // 3쪽의 두 버튼이 보인 뒤 잠깐은 그 전에 시작한 누름을 받지 않는다 — 「다음」을 연달아 누른 손이 고르기를 열지 않게 (30-2)
  const press = useArmedPress(last);
  // 2쪽 그림의 차례 등장은 처음 볼 때 한 번 (30-6)
  const seenInputs = useRef(false);
  const animateInputs = page === 1 && !seenInputs.current;
  useEffect(() => {
    if (page !== 1) return;
    return () => {
      seenInputs.current = true;
    };
  }, [page]);
  useEffect(() => {
    PRELOAD.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);
  const startReceipt = () => {
    // 온보딩에서 영수증으로 시작한 사람의 로그인 뒤 「뒤로」는 기록함이다 (F3-i · pc-259)
    loginOrigin.setIntro("intro");
    void navigate("/receipt");
  };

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

  // 가운데가 넘치는 낮은 화면만 쪽마다 글 자리를 재고 그림 틀을 줄인다 (30-1 「낮은 화면」)
  const topRef = useRef<HTMLDivElement>(null);
  useLowScreen(topRef, signedIn, page);

  const entering = enter.current;
  const midClass = `ob-mid${entering === "vt" ? " page-in" : entering === "swipe" ? " page-in page-in--swipe" : ""}`;
  const dots = [1, 2, 3].map((n) => t(`${k}.onboarding-dot-${n}`));

  const art = (i: number, on: boolean) => {
    const alt = t(`${keyOf(i)}.intro-visual-alt`);
    const testId = on ? "intro-visual" : undefined;
    if (i === 1) return <JournalSheet variant="inputs" alt={alt} testId={on ? "onboarding-inputs" : undefined} animate={on && animateInputs} />;
    if (i === 2) return <JournalSheet variant="blank" alt={alt} testId={testId} />;
    return (
      <div className="ob-photo" data-testid={testId} role="img" aria-label={alt}>
        <div className="ob-photo__frame">
          <img src={`${P}fixture-food-deulgireum.webp`} alt={""} />
          <div className="onb-plate" aria-hidden>
            <SealStamp label={t("common.nth.ordinal", { n: 3 })} size="x12" stack="inside" />
          </div>
        </div>
      </div>
    );
  };

  const text = (i: number, on: boolean) => (
    <>
      <Text textStyle="t7Bold" color="fg.neutral" className="copy" data-testid={on ? "intro-title" : undefined}>
        {t(`${keyOf(i)}.intro-title`)}
      </Text>
      {i < TOTAL - 1 ? (
        <div className="ob-body">
          <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid={on ? "intro-body" : undefined}>
            <Sentences text={t(`${keyOf(i)}.intro-body`)} phrases={keyOf(i).endsWith("page-2")} />
          </Text>
        </div>
      ) : (
        <Callout.Root tone="neutral" className="ob-notice" data-testid={on ? "permission-note" : undefined}>
          <Callout.Content>
            <Callout.Description className="copy">
              <Sentences text={t(`${keyOf(i)}.permission-note`)} />
            </Callout.Description>
          </Callout.Content>
        </Callout.Root>
      )}
    </>
  );

  const p3 = keyOf(TOTAL - 1);
  /** 3쪽 하단 — 두 버튼 + 로그인 안내 (로그인 중이면 글은 숨기고 자리는 남긴다). live 가 아니면 높이만 잡는 겉모양 */
  const startBlock = (live: boolean) => (
    <>
      <ActionButton variant="brandSolid" size="large" className="start-btn" data-testid={live ? "start-photo-pick" : undefined} tabIndex={live ? undefined : -1} {...(live ? press.handlers(() => void pickForRecord()) : {})}>
        {t(`${p3}.start-photo-pick`)}
      </ActionButton>
      <div className="ob-second start-second">
        <ActionButton variant="neutralOutline" size="large" className="start-btn" data-testid={live ? "start-receipt" : undefined} tabIndex={live ? undefined : -1} {...(live ? press.handlers(startReceipt) : {})}>
          {t(`${p3}.start-receipt`)}
        </ActionButton>
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy center-text" data-testid={live && !signedIn ? "receipt-login-hint" : undefined} style={signedIn ? { visibility: "hidden" } : undefined}>
          {t(`${p3}.receipt-login-hint`)}
        </Text>
      </div>
    </>
  );

  return (
    <Frame className="ob-frame" dataFirst={page === 0}>
      {/* 맨 윗줄 — 왼쪽: 1쪽 표시(아이콘 + 앱 이름)와 「이전」을 같은 자리에 겹쳐 두고 확정 뒤에만 투명도를 바꾼다 (24-4) */}
      <div className="ob-top" ref={topRef}>
        <div className="ob-top__left">
          <div className="onb-identity" data-testid="onboarding-identity" aria-hidden={page === 0 ? undefined : true}>
            <img src="/assets/2d-graphic/logo/mark-a.svg" alt={""} />
            <Text textStyle="t5Bold" color="fg.neutral" className="nowrap">
              {t("screens.onboarding.default.onboarding-identity-name")}
            </Text>
          </div>
          <ActionButton variant="ghost" size="small" className="ob-top__prev" data-testid="prev-page" tabIndex={page === 0 ? -1 : 0} onClick={() => go(page - 1)} style={{ minHeight: "var(--seed-dimension-x12)", minWidth: "var(--seed-dimension-x12)" }}>
            <span style={{ color: "var(--seed-color-fg-neutral-muted)" }}>{t("screens.onboarding.page-2.prev-page")}</span>
          </ActionButton>
        </div>
        <ActionButton variant="ghost" size="small" className="ob-top__skip" data-testid="skip-button" onClick={goHome} style={{ minHeight: "var(--seed-dimension-x12)", minWidth: "var(--seed-dimension-x12)" }}>
          <span style={{ color: "var(--seed-color-fg-neutral-muted)" }}>{t(`${k}.skip-button`)}</span>
        </ActionButton>
      </div>
      {/* 정의 자리 — 1쪽만 채우고 2 · 3쪽은 같은 높이로 비운다 */}
      <div className="ob-slot">
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy ob-slot__text" data-testid="onboarding-definition" aria-hidden={page === 0 ? undefined : true}>
          {t("screens.onboarding.default.onboarding-identity")}
        </Text>
      </div>

      {/* 그림 틀 + 글 — 밀기 대상 · 넘치면 여기만 스크롤. 윗줄 · 정의 자리 · 하단은 움직이지 않는다 */}
      <div key={page} ref={mainRef} className={midClass} data-testid="onb-text" data-dir={dir.current === "back" ? "back" : undefined} onDragStart={(e) => e.preventDefault()} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onCancel}>
        <Stack page={page} className="ob-stage" render={art} />
        <Stack page={page} className="ob-text" render={text} />
      </div>

      {/* 하단 — 높이는 3쪽이 정하고(그림 틀 · 제목 y 고정), 1 · 2쪽의 점 · 주 버튼은 바닥에 선다 */}
      <div className="ob-bottom ob-stack">
        <div className="ob-stack__item" aria-hidden inert>
          <div className="ob-dots">
            <div className="ob-dots__space" />
          </div>
          {startBlock(false)}
        </div>
        {/* 1 · 2쪽 아래 묶음의 높이를 재는 겉모양 (보이지 않고 3쪽보다 낮아 칸 높이를 바꾸지 않는다) */}
        <div className="ob-stack__item ob-size12" aria-hidden inert>
          <div className="ob-dots">
            <div className="ob-dots__space" />
          </div>
          <ActionButton variant="brandSolid" size="large" className="start-btn" tabIndex={-1}>
            {t(`screens.onboarding.default.next-button`)}
          </ActionButton>
        </div>
        <div className="ob-stack__item" data-on="">
          <div className="ob-dots">
            <PageDots total={TOTAL} index={page} label={t(`${k}.page-dots`)} labels={dots} onSelect={go} />
          </div>
          {last ? (
            startBlock(true)
          ) : (
            <ActionButton key="next" variant="brandSolid" size="large" className="start-btn" data-testid="next-button" onClick={() => go(page + 1)}>
              {t(`${k}.next-button`)}
            </ActionButton>
          )}
        </div>
      </div>
    </Frame>
  );
}

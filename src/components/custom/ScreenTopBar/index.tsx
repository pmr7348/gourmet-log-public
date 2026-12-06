import { ActionButton, Text } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { t } from "../../../lib/content.ts";
import { goBack } from "../../../lib/router.tsx";
import { Ico, svgs } from "../../../ui/icons.tsx";

export type TopBarVariant = "home" | "photo-detail" | "plain" | "plain-search" | "plain-title-on-scroll";

type Props = {
  variant: TopBarVariant;
  /** plain · plain-search: 늘 보이는 제목 / photo-detail · plain-title-on-scroll: 사진(큰 제목)이 지난 뒤에만 보이는 제목 */
  title?: string;
  /** 왼쪽 슬롯을 통째로 바꾼다 (home 의 로고) */
  left?: ReactNode;
  /** 뒤로 가기를 그리지 않는다 */
  noBack?: boolean;
  onBack?: () => void;
  backTestId?: string;
  backLabel?: string;
  /** 오른쪽 슬롯 (더 보기 · 지도/검색/설정) */
  right?: ReactNode;
  /** plain-search: 같은 고정 묶음에 둘 검색 칸 */
  search?: ReactNode;
  /** home: 같은 고정 묶음의 아랫줄 칸 `head-button-row` (지도 · 검색 · 근처 — 27-1) */
  lower?: ReactNode;
  /** photo-detail: 사진 칸 요소 — 아랫면이 바 아랫면 위로 올라가면 「사진 지난 뒤」 */
  photoEl?: HTMLElement | null;
  /** photo-detail: 본문 식당 이름 줄의 글자 요소(Text) — 이 요소가 바 아래로 지나간 뒤에 바 제목이 나타난다 (6-9 · Q2-007) */
  nameEl?: HTMLElement | null;
  /** photo-detail: 보여 줄 사진이 없어 사진 자리가 접힌 방문 — 처음부터 ③ 모양(종이 바탕 · 원형 바탕 없음 · 맨 위 경계 없음 · 스크롤 뒤 1px 선). 값이 바뀌면 같은 바가 ③ ↔ ① 로 d3 교차한다 (17-6 ② ⑤) */
  folded?: boolean;
  /** plain-title-on-scroll: 본문의 큰 제목의 글자 요소(Text) — 이것이 바 아래로 지나가면 바에 같은 글자가 나타난다 */
  titleEl?: HTMLElement | null;
};

/** 예시 띠가 서 있으면 그 높이 — 감시 기준선을 그만큼 내린다 */
function bannerHeight() {
  return document.querySelector(".demo-banner")?.getBoundingClientRect().height ?? 0;
}

/** 이름의 마지막 낱말(공백 제외 8자 이내)은 자리를 먼저 차지하고 앞부분이 줄어든다 (끝 낱말 보존, pv-14) */
function EndKeepTitle({ text }: { text: string }) {
  const i = text.lastIndexOf(" ");
  const tail = i >= 0 ? text.slice(i + 1) : "";
  const keep = i >= 0 && tail.length <= 8 && tail.length > 0;
  return (
    <Text textStyle="t5Bold" color="fg.neutral" className="top-title" data-testid="top-bar-title">
      {keep ? (
        <>
          <span className="top-title__head">{text.slice(0, i + 1)}</span>
          <span className="top-title__tail">{tail}</span>
        </>
      ) : (
        <span className="top-title__head">{text}</span>
      )}
    </Text>
  );
}

/**
 * 상단 영역 — 스크롤 화면 위에 고정 (design-rules 13-14).
 * 두 상태(맨 위 / 스크롤 중)는 본문 첫 줄 앞 1px 감시 요소를 IntersectionObserver 로 본다. 전환은 즉시(transition 없음).
 * photo-detail 은 사진이 화면 맨 위에서 시작하고 바가 그 위에 겹친다 — 사진을 지나면 종이 바탕 + 구분선 + 제목.
 */
export function ScreenTopBar({ variant, title, left, noBack, onBack, backTestId = "back-button", backLabel, right, search, lower, photoEl, titleEl, nameEl, folded = false }: Props) {
  const sentinel = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [past, setPast] = useState(false);

  // 맨 위 감시 — 1px 요소가 보이면 맨 위
  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setScrolled(e.intersectionRatio < 0.5), { rootMargin: `-${Math.round(bannerHeight())}px 0px 0px 0px`, threshold: [0, 0.5, 1] });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // 바 높이 + 예시 띠 (감시 기준선)
  const barBottom = () => {
    const row = bar.current?.querySelector<HTMLElement>(".screen-top-bar__row");
    return (row?.getBoundingClientRect().height ?? 0) + (bar.current ? parseFloat(getComputedStyle(bar.current).paddingTop) || 0 : 0) + bannerHeight();
  };
  const unit = (name: string) => {
    const probe = document.createElement("div");
    probe.style.cssText = `position:absolute;visibility:hidden;width:var(${name})`;
    document.body.appendChild(probe);
    const w = probe.getBoundingClientRect().width;
    probe.remove();
    return w;
  };

  // 글자 요소 감시 — 요소 아랫면이 바 아랫면에서 x2 아래에 닿아 위로 지나간 뒤 제목이 올라온다. 큰 제목도 바 제목도 없는 구간이 없다
  const textEl = variant === "photo-detail" ? nameEl : variant === "plain-title-on-scroll" ? titleEl : null;
  const [titlePast, setTitlePast] = useState(false);
  useEffect(() => {
    if (!textEl) return;
    const make = () => {
      const margin = Math.round(barBottom() + unit("--seed-dimension-x2"));
      const io = new IntersectionObserver(([e]) => setTitlePast(!e.isIntersecting && e.boundingClientRect.bottom < margin + 1), { rootMargin: `-${margin}px 0px 0px 0px` });
      io.observe(textEl);
      return io;
    };
    let io = make();
    const onResize = () => {
      io.disconnect();
      io = make();
    };
    window.addEventListener("resize", onResize);
    return () => {
      io.disconnect();
      window.removeEventListener("resize", onResize);
    };
  }, [textEl]);

  // 사진 상세의 바탕 전환 — 사진 아랫면이 바 아랫면에 닿기 전 마지막 x14 구간을 스크롤에 연동한다 (--past 0 → 1)
  // 사진이 접힌 방문(folded)은 처음부터 1(③ 모양)이고, 접힘 ↔ 펼침이 바뀌는 순간에는 스크롤과 상관없이 목표 값으로 d3 교차한다 (17-6 ② ⑤)
  const foldedRef = useRef(folded);
  const morph = useRef<number | null>(null);
  const morphTimer = useRef(0);
  const updateRef = useRef<() => void>(() => undefined);
  useEffect(() => {
    if (variant !== "photo-detail" || !bar.current) return;
    const el = bar.current;
    const span = unit("--seed-dimension-x14");
    let raf = 0;
    const update = () => {
      raf = 0;
      let p: number;
      if (morph.current !== null) p = morph.current;
      else if (foldedRef.current) p = 1;
      else if (photoEl) p = Math.min(1, Math.max(0, 1 - (photoEl.getBoundingClientRect().bottom - barBottom()) / span));
      else p = 0;
      // 종이 바탕은 0 → 1, 원형 바탕은 1 → 0, 아이콘은 가로 x2 옮겨 간다 (뒤로: 오른쪽 → 왼쪽, 더 보기: 왼쪽 → 오른쪽)
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const bg = el.querySelector<HTMLElement>(".screen-top-bar__bg");
      if (bg) bg.style.opacity = String(p);
      el.querySelectorAll<HTMLElement>(".top-circle__bg").forEach((c) => {
        c.style.opacity = String(1 - p);
      });
      const first = el.querySelector<HTMLElement>(".top-btn--first svg");
      const last = el.querySelector<HTMLElement>(".top-btn--last svg");
      if (first) first.style.transform = reduced ? "" : `translate3d(calc(var(--seed-dimension-x2) * ${-p}), 0, 0)`;
      if (last) last.style.transform = reduced ? "" : `translate3d(calc(var(--seed-dimension-x2) * ${p}), 0, 0)`;
      setPast(p >= 1);
    };
    updateRef.current = update;
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    document.addEventListener("scroll", onScroll, { capture: true, passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [photoEl, variant]);

  // 접힘 ↔ 펼침 — 바뀐 순간부터 d3(움직임 줄이기 d2) 동안 목표 모양으로 교차한 뒤 스크롤 연동으로 돌아간다
  useEffect(() => {
    if (foldedRef.current === folded) return;
    foldedRef.current = folded;
    const el = bar.current;
    if (!el || variant !== "photo-detail") return;
    morph.current = folded ? 1 : 0;
    el.setAttribute("data-morph", "");
    void el.offsetWidth; // 교차 전 모습을 먼저 굳힌 뒤 목표 값을 쓴다(원형 바탕이 display 를 얻는 같은 프레임에 시작하지 않게)
    updateRef.current();
    window.clearTimeout(morphTimer.current);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    morphTimer.current = window.setTimeout(() => {
      morph.current = null;
      el.removeAttribute("data-morph");
      updateRef.current();
    }, (reduced ? 100 : 150) + 60);
  }, [folded, variant]);
  useEffect(() => () => window.clearTimeout(morphTimer.current), []);

  const photo = variant === "photo-detail";
  const showTitle = Boolean(title) && (variant === "plain" || variant === "plain-search" || titlePast);
  // 사진 지난 뒤는 종이 바탕 + 구분선, 그 밖은 스크롤 중이면 구분선
  const line = photo ? (folded ? scrolled : past) : scrolled;

  return (
    <>
      <div ref={sentinel} className="top-sentinel" aria-hidden />
      <header ref={bar} className="screen-top-bar" data-variant={variant} data-scrolled={line ? "true" : "false"} data-past={past ? "true" : "false"} data-folded={folded ? "true" : undefined} data-testid="screen-top-bar">
        {photo ? <div className="screen-top-bar__bg" aria-hidden /> : null}
        <div className="screen-top-bar__row">
          {left ??
            (noBack ? null : (
              <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label={backLabel ?? t("common.back")} data-testid={backTestId} onClick={onBack ?? (() => goBack())} className="top-btn top-btn--first">
                <span className="top-circle">
                  <span className="top-circle__bg" aria-hidden />
                  <Ico svg={svgs.back} size="x6" />
                </span>
              </ActionButton>
            ))}
          <div className="screen-top-bar__title">{showTitle && title ? <EndKeepTitle text={title} /> : null}</div>
          {right}
        </div>
        {lower ? (
          <div className="screen-top-bar__lower head-button-row" data-testid="head-button-row">
            {lower}
          </div>
        ) : null}
        {search ? <div className="screen-top-bar__search">{search}</div> : null}
      </header>
    </>
  );
}

/** 상단 오른쪽에 두는 아이콘 버튼 (더 보기 등) — photo-detail 에서는 사진 위 원형 바탕 */
export function TopIconButton({ svg, label, testId, onPress }: { svg: ReactNode; label: string; testId: string; onPress: () => void }) {
  return (
    <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label={label} data-testid={testId} onClick={onPress} className="top-btn top-btn--last">
      <span className="top-circle">
        <span className="top-circle__bg" aria-hidden />
        <Ico svg={svg} size="x6" />
      </span>
    </ActionButton>
  );
}

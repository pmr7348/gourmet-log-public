import { ActionButton, Callout, Text, VStack } from "@seed-design/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { FoundVisitCard } from "../../components/custom/FoundVisitCard/index.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { api } from "../../lib/api.ts";
import { t, tOpt } from "../../lib/content.ts";
import { bindCount, fmtFullDate, fmtMonthDay, fmtNumber, isThisYear } from "../../lib/format.ts";
import { navigate } from "../../lib/router.tsx";
import { addVisitMarks, clearScanResult, openResult, patchResult, readResult, reducedMotion } from "../../lib/scanResult.ts";
import type { VisitView } from "../../lib/types.ts";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { exportWithToast } from "../../ui/ResultToast.tsx";

/** 완료 응답 — seed 는 시나리오가 켠 이름(실제 흐름은 비어 있다). settled 면 연출을 이미 마친 모양으로 시작한다 */
export type DoneStatus = { photos: number; visits: number; places: number; firstSaved?: boolean; ids?: string[]; needsCheck?: number; seed?: string; settled?: boolean; expanded?: boolean };

const SHOWN_COLLAPSED = 4;
const FIRST_FULL = 5;

// 이번 정리로 만든 방문 — 지금 기록에서 다시 읽는다 (지운 방문은 빠진다 · pc-201). 처음 그릴 때 빈 칸이 번쩍이지 않게 한 번 읽은 값은 기억해 둔다
const cache = new Map<string, VisitView[]>();
const idsKey = (ids: string[]) => ids.join(",");

export async function loadFound(ids: string[]): Promise<VisitView[]> {
  const b = await api<{ visits: VisitView[] }>("/api/visits");
  const found = ids.map((id) => b.visits.find((v) => v.id === id)).filter((v): v is VisitView => Boolean(v));
  cache.set(idsKey(ids), found);
  return found;
}

const home = () => {
  clearScanResult();
  void navigate("/home", { replace: true });
};

export function ScanDone({ status }: { status: DoneStatus }) {
  const ids = status.ids ?? [];
  const [found, setFound] = useState<VisitView[] | null>(() => cache.get(idsKey(ids)) ?? null);
  const idsJoined = idsKey(ids);
  useEffect(() => {
    let alive = true;
    void loadFound(idsJoined ? idsJoined.split(",") : []).then((f) => alive && setFound(f));
    return () => {
      alive = false;
    };
  }, [idsJoined]);

  // 모두 지워졌으면 기록함으로 바꿔 연다 (Q-045)
  const gone = found !== null && found.length === 0 && ids.length > 0;
  useEffect(() => {
    if (gone) home();
  }, [gone]);

  const topbar = <ScreenTopBar variant="plain" title={t("screens.scan.done.nav-title")} />;
  if (!found || gone) return <Frame>{topbar}</Frame>;
  return <DoneBody status={status} found={found} topbar={topbar} />;
}

function DoneBody({ status, found, topbar }: { status: DoneStatus; found: VisitView[]; topbar: React.ReactNode }) {
  const firstSaved = Boolean(status.firstSaved);
  const key = `${(status.ids ?? []).join(",")}|${status.seed ?? ""}`;
  // 처음 그릴 때 한 번 정한다 — 연출을 할지 · 펼침 여부는 이 화면이 열린 동안 바뀌지 않는다 (소비는 아래 효과)
  const [start] = useState(() =>
    openResult({
      key,
      photos: status.photos,
      firstSaved,
      expanded: Boolean(status.expanded),
      stampPending: !status.settled,
      risePending: !status.settled,
    }),
  );
  // 새 정리일 때만 — 이번 정리의 새 방문은 상세에서 처음 보일 때 작은 쿵을 한 번 찍는다 (26-5 · 표시만 두고 n번째 2 이상일 때만 찍는다)
  useEffect(() => {
    if (readResult()?.marked) return;
    addVisitMarks(found.map((v) => v.id));
    patchResult({ marked: true });
  }, [found]);
  const reduced = reducedMotion();
  const [expanded, setExpanded] = useState(start.expanded);
  const [animating, setAnimating] = useState(false);
  const [allGone, setAllGone] = useState(start.expanded);
  // 펼칠 때 한 번만 읽어 주는 알림 (26-3 · done-expanded 주소로 열 때는 비어 있다)
  const [announce, setAnnounce] = useState("");
  // 스크롤 전에는 바 윗 페이드가 없고 스크롤 뒤에만 선다 (26-7 · qc-04)
  const [scrolled, setScrolled] = useState(false);
  const rise = start.risePending && !reduced;

  const sorted = [...found].sort((a, b) => (a.at < b.at ? 1 : a.at > b.at ? -1 : 0));
  // 목록 전체(펼친 뒤 포함)가 올해면 월 · 일, 하나라도 올해가 아니면 모든 카드가 연도까지 (26-2 · qc-01)
  const fmtDate = sorted.every((v) => isThisYear(v.at)) ? fmtMonthDay : fmtFullDate;
  const revisitPlaces = new Set(sorted.filter((v) => v.nth >= 2 && v.placeId).map((v) => v.placeId)).size;
  const revisit = sorted.some((v) => v.nth >= 2);
  const unmatched = sorted.filter((v) => !v.placeId && !v.kept).length;
  const stamped = revisitPlaces > 0 || firstSaved;
  // 방문이 모두 식당 미정 — 실제 기록 모드의 자동 정리가 식당을 하나도 확실히 못 정한 경우 (F1-f)
  const allUnmatched = sorted.length > 0 && sorted.every((v) => !v.placeId && !v.kept);
  const dk = allUnmatched ? "done-all-unmatched" : firstSaved ? (revisitPlaces > 0 ? "done-first-saved-revisit" : "done-first-saved") : expanded ? "done-expanded" : sorted.length === 1 ? "done-one" : !revisit ? "done-no-revisit" : "done";
  const k = (name: string) => `screens.scan.${dk}.${name}`;
  // 상태마다 키가 따로 있고 모든 상태에 다 있지는 않다 — 없는 키는 정리 끝 기본(done)의 같은 말로
  // 끝까지 없으면 첫 저장 계열 → 공통 순으로 찾아, 어떤 상태 조합에서도 키 이름이 화면에 나오지 않게 한다 (nf-02)
  const tt = (name: string, p?: Record<string, string | number>) =>
    tOpt(k(name), p) ??
    tOpt(`screens.scan.done.${name}`, p) ??
    tOpt(`screens.scan.done-first-saved.${name}`, p) ??
    t(`common.${name}`, p);

  const collapsible = sorted.length > FIRST_FULL;
  const firstRows = collapsible ? sorted.slice(0, SHOWN_COLLAPSED) : sorted;
  const moreRows = collapsible ? sorted.slice(SHOWN_COLLAPSED) : [];

  // 도장 · 올라옴 · 방문 표시 — 한 번만. 화면이 열리는 순간 소비한다 (되돌아오면 이미 소비된 값이라 재생하지 않는다)
  useEffect(() => {
    if (start.stampPending || start.risePending) patchResult({ stampPending: false, risePending: false });
  }, [start]);

  // 상세에서 돌아오면 보던 자리에서 이어 본다 — 본문 칸(app-frame__body)이 스크롤한다
  const rootRef = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const body = rootRef.current?.closest<HTMLElement>(".app-frame__body");
    if (!body) return;
    if (start.scrollTop > 0) body.scrollTop = start.scrollTop;
    setScrolled(body.scrollTop > 0);
    let raf = 0;
    const onScroll = () => {
      setScrolled(body.scrollTop > 0);
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => patchResult({ scrollTop: body.scrollTop }));
    };
    body.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      body.removeEventListener("scroll", onScroll);
    };
  }, [start]);

  const expand = () => {
    setAnimating(true);
    setExpanded(true);
    setAnnounce(t("screens.scan.done.expanded-announce", { n: fmtNumber(sorted.length) }));
    patchResult({ expanded: true });
    // 눌린 버튼이 사라지므로 키보드 초점은 새로 생긴 첫 카드(5번째)로 옮긴다
    requestAnimationFrame(() => rootRef.current?.querySelectorAll<HTMLElement>("[data-testid='found-card']")[SHOWN_COUNT_FOCUS]?.focus({ preventScroll: true }));
    window.setTimeout(() => setAllGone(true), 200);
  };

  // ③ 시작 = ② 끝 + d2 — ② 끝 = (올라오는 카드 수 − 1) × d1 + d3 (상한 5장)
  const stampDelay = `calc(var(--seed-duration-d1) * ${Math.min(firstRows.length, FIRST_FULL) - 1} + var(--seed-duration-d3) + var(--seed-duration-d2))`;
  const playStamp = start.stampPending && !reduced && stamped;
  const openVisit = (v: VisitView) => void navigate(`/visit-detail/${v.id}`);
  const card = (v: VisitView) => {
    const date = fmtDate(v.at);
    return (
      <li key={v.id} className="found-item">
        <FoundVisitCard
          placeKind={v.placeName ? "named" : "undecided"}
          place={v.placeName ?? t("common.needs-check")}
          date={date}
          photo={v.photo}
          nthText={v.nth >= 2 ? t("common.nth.ordinal", { n: v.nth }) : undefined}
          label={v.placeName ? tt("open-found-visit", { date, place: v.placeName }) : tt("open-found-visit-unmatched", { date })}
          onOpen={() => openVisit(v)}
        />
      </li>
    );
  };

  return (
    <Frame
      bottom={
        <div className="bottom-bar" data-fade-on-scroll="" data-scrolled={scrolled ? "" : undefined}>
          <ActionButton variant="brandSolid" size="large" data-testid="go-home" onClick={home} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
            {tt("go-home")}
          </ActionButton>
        </div>
      }
    >
      {topbar}
      <div ref={rootRef}>
        <span className="sr-only" role="status" aria-live="polite" data-testid="expanded-announce">
          {announce}
        </span>
        <Gutter style={{ paddingTop: "var(--seed-dimension-x4)", paddingBottom: "var(--seed-dimension-x5)" }}>
          <div className="done-head">
            <div className="done-art" data-testid="done-illustration" role="img" aria-label={stamped ? t("screens.scan.done.done-illustration-alt") : t(`screens.scan.${allUnmatched ? "done-all-unmatched" : "done-one"}.done-illustration-alt`)}>
              <div className="done-art__book">
                <img src={`/assets/2d-graphic/illustrations/${stamped ? "scan-done-book-blank" : "scan-done-book"}.svg`} alt={""} />
                {stamped ? (
                  <span className={`done-stamp${playStamp ? " done-stamp--kung" : ""}`} data-testid="done-stamp" style={playStamp ? { animationDelay: stampDelay } : undefined} aria-hidden>
                    <SealMark />
                  </span>
                ) : null}
              </div>
            </div>
            <div style={{ paddingTop: "var(--seed-dimension-x4)" }}>
              <Text textStyle="t8Bold" color="fg.neutral" className="copy" data-testid="result-summary">
                {bindCount(tt("result-summary", { photos: fmtNumber(status.photos), visits: fmtNumber(sorted.length) }))}
              </Text>
            </div>
            <div style={{ paddingTop: "var(--seed-dimension-x1)" }}>
              <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="result-detail">
                {allUnmatched ? tt("unmatched-explain") : tt("result-detail", { places: fmtNumber(new Set(sorted.map((v) => v.placeId).filter(Boolean)).size) })}
              </Text>
            </div>
            {revisitPlaces > 0 ? (
              <div style={{ paddingTop: "var(--seed-dimension-x3)" }}>
                <Text textStyle="t5Bold" color="fg.neutral" className="copy tnum" data-testid="revisit-count">
                  {bindCount(tt("revisit-line", { n: fmtNumber(revisitPlaces) }))}
                </Text>
              </div>
            ) : null}
            {firstSaved ? (
              <Callout.Root tone="neutral" data-testid="first-save-note" style={{ borderRadius: "var(--seed-radius-r3)", marginTop: "var(--seed-dimension-x4)" }}>
                <Callout.Content>
                  <Callout.Description className="copy">
                    <Sentences text={tt("first-save-note")} />
                  </Callout.Description>
                  <Callout.Link data-testid="export-from-note" onClick={() => void exportWithToast()} data-hit="x12">
                    {tt("export-from-note")}
                  </Callout.Link>
                </Callout.Content>
              </Callout.Root>
            ) : null}
          </div>

          <ul className={`found-list${rise ? " found-list--rise" : ""}`} data-testid="found-list" style={{ marginTop: "var(--seed-dimension-x12)" }}>
            {firstRows.map(card)}
            {moreRows.length ? (
              <li className={`found-more${animating ? " found-more--anim" : ""}`} data-open={expanded ? "" : undefined} data-testid="found-more">
                <ul className="found-list">{moreRows.map(card)}</ul>
              </li>
            ) : null}
          </ul>

          {collapsible && !allGone ? (
            <div className={`found-all-wrap${expanded ? " found-all-wrap--closing" : ""}`}>
              <div>
                <ActionButton variant="neutralWeak" size="medium" layout="withText" data-testid="show-all-found" onClick={expand} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)", minHeight: "var(--seed-dimension-x12)" }}>
                  {bindCount(t("screens.scan.done.show-all-found", { n: fmtNumber(sorted.length) }))}
                </ActionButton>
              </div>
            </div>
          ) : null}

          {unmatched > 0 ? (
            <VStack style={{ paddingTop: "var(--seed-dimension-x3)" }}>
              <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="needs-check-line">
                <Sentences text={tt("needs-check-line", { n: fmtNumber(unmatched) })} />
              </Text>
            </VStack>
          ) : null}
        </Gutter>
      </div>
    </Frame>
  );
}

const SHOWN_COUNT_FOCUS = SHOWN_COLLAPSED;

/** 글자 없는 인장 — 이중 링 + 가운데 무늬(그릇 · 체크). 색은 인주(--op-brand) 한 가지 */
function SealMark() {
  return (
    <svg viewBox="0 0 60 60" focusable="false">
      <circle cx="30" cy="30" r="26" fill="var(--op-brand-weak-pressed)" stroke="var(--op-brand)" strokeWidth="2.5" />
      <circle cx="30" cy="30" r="21" fill="none" stroke="var(--op-brand)" strokeWidth="1" opacity=".7" />
      <path d="M20 33 h20 a10 8.4 0 0 1 -20 0 z" fill="none" stroke="var(--op-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 46.5 h8" fill="none" stroke="var(--op-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M24 21 l4.5 4.5 l8.5 -10" fill="none" stroke="var(--op-brand)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

import { ActionButton, Box, Chip, HStack, SegmentedControl, Text, TextField, VStack } from "@seed-design/react";
import { useEffect, useState } from "react";
import { PlaceRow } from "../../components/custom/PlaceRow/index.tsx";
import { CandidateRow } from "../../components/custom/CandidateRow/index.tsx";
import { api } from "../../lib/api.ts";
import { peekPrefetched } from "../../lib/prefetch.ts";
import { t } from "../../lib/content.ts";
import { navigate } from "../../lib/router.tsx";
import { addRecent, clearRecent, loadRecent, peekRecent, removeRecent } from "../../lib/recentWords.ts";
import type { PlaceView, VisitView } from "../../lib/types.ts";
import { ClearableField } from "../../ui/ClearableField.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { EmptyState, SkeletonSearchResults } from "../../ui/States.tsx";
import { VisitMonths, useInit } from "../../ui/lists.tsx";

type Init = { query?: string };
type Frequent = { id: string; name: string; category: string; visits: number; photo?: string };
type Res = { visits: VisitView[]; places: PlaceView[]; recent: VisitView[]; recentWords: string[]; frequentPlaces?: Frequent[]; persist?: boolean };
type Filter = "all" | "place" | "menu";

const k = "screens.search";
/** 빈 검색어 응답의 마지막 값 — 뒤로 가기 · 다시 들어올 때 이 값으로 첫 프레임부터 그리고 뒤에서 갱신한다 (rv-r2-21 · 6-4) */
let lastEmpty: Res | null = null;
function seedRes(): Res | null {
  const pre = peekPrefetched("/api/search?q=");
  return pre?.done ? (pre.data as Res) : lastEmpty;
}
const hit = { minWidth: "var(--seed-dimension-x12)", minHeight: "var(--seed-dimension-x12)" } as const;

export default function Search() {
  const init = useInit<Init>("search");
  if (!init) return null;
  return <Body init={init} />;
}

function Body({ init }: { init: Init }) {
  // 검색어는 주소(?q=)에 남긴다 — 결과를 열었다가 뒤로 오면 검색어와 결과가 그대로 있다 (Q-022)
  const [query, setQueryRaw] = useState(init.query ?? new URLSearchParams(window.location.search).get("q") ?? "");
  const [filter, setFilter] = useState<Filter>("all");
  // 빈 검색어면 지금 알 수 있는 값(미리 부른 응답 · 지난번 응답)으로 첫 프레임부터 그린다
  const startQ = query.trim();
  const [res, setRes] = useState<Res | null>(() => (startQ === "" ? seedRes() : null));
  const [words, setWords] = useState<string[]>(() => {
    const seed = startQ === "" ? seedRes() : null;
    return seed ? loadRecent(seed.recentWords, Boolean(seed.persist)) : (peekRecent() ?? []);
  });
  const [pending, setPending] = useState(() => !(startQ === "" && res !== null));
  const q = query.trim();

  const setQuery = (v: string) => {
    setQueryRaw(v);
    const url = new URL(window.location.href);
    if (v.trim()) url.searchParams.set("q", v);
    else url.searchParams.delete("q");
    window.history.replaceState(window.history.state, "", url.pathname + url.search);
  };

  // 입력이 멈추면 찾는다 (응답이 늦으면 Skeleton)
  useEffect(() => {
    let alive = true;
    setPending(true);
    const id = window.setTimeout(() => {
      api<Res>(`/api/search?q=${encodeURIComponent(q)}`)
        .then((r) => {
          if (q === "") lastEmpty = r;
          if (alive) {
            setRes(r);
            setWords(loadRecent(r.recentWords, Boolean(r.persist)));
            setPending(false);
          }
        })
        .catch(() => alive && setPending(false));
    }, q === "" ? 0 : 200); // 빈 검색어(처음 열기)는 기다리지 않고 바로 받는다 (rv-r2-21)
    return () => {
      alive = false;
      window.clearTimeout(id);
    };
  }, [q]);

  const typed = q !== "";
  // 비었을 때 다시 찾는 길(U-07) — 최근 검색어(지금 입력한 말 자신은 뺌) · 자주 간 식당(최대 3)
  const suggestWords = words.filter((w) => w !== q);
  const frequent = (res?.frequentPlaces ?? []).slice(0, 3);
  const visits = res?.visits ?? [];
  const places = res?.places ?? [];
  // 식당 필터: 식당 이름이 맞는 결과 · 메뉴 필터: 메뉴 이름이 맞는 결과
  const placeHits = visits.filter((v) => (v.placeName ?? "").includes(q));
  const menuHits = visits.filter((v) => v.menus.some((m) => m.includes(q)));
  const shownVisits = filter === "place" ? placeHits : filter === "menu" ? menuHits : visits;
  const showPlaces = filter !== "menu";
  const total = shownVisits.length + (showPlaces ? places.length : 0);

  // 결과를 열면 찾은 말을 최근 검색어에 남긴다
  const open = (to: string) => {
    if (typed) setWords(addRecent(q));
    void navigate(to);
  };

  const field = <ClearableField value={query} onChange={setQuery} placeholder={t(`${k}.default.query-input`)} ariaLabel={t(`${k}.default.query-input`)} testId="query-input" prefix={<TextField.PrefixIcon svg={svgs.search} />} />;

  return (
    <Frame>
      <ScreenTopBar variant="plain-search" search={field} />

      {!typed ? (
        <VStack style={{ paddingTop: "var(--seed-dimension-x4)" }} gap="x6">
          {words.length ? (
            <VStack gap="x2" paddingX="spacingX.globalGutter">
              <HStack justify="space-between" align="center">
                <Text textStyle="t4Bold" color="fg.neutral">
                  {t(`${k}.default.recent-title`)}
                </Text>
                <ActionButton variant="ghost" size="small" data-testid="recent-clear-all" onClick={() => setWords(clearRecent())} style={{ ...hit, paddingInline: "var(--seed-dimension-x2)" }}>
                  {t(`${k}.default.recent-clear-all`)}
                </ActionButton>
              </HStack>
              <HStack gap="x2" wrap>
                {words.map((w) => (
                  <HStack key={w} align="center" className="chip-pill">
                    <Chip.Root variant="solid" size="medium" data-testid={`recent-chip-${w}`} onClick={() => setQuery(w)} className="chip-pill__body">
                      <Chip.Label>{t(`${k}.default.recent-chip`, { query: w })}</Chip.Label>
                    </Chip.Root>
                    <button type="button" className="chip-pill__x focusable" aria-label={t(`${k}.default.recent-delete`, { query: w })} data-testid="recent-delete" onClick={() => setWords(removeRecent(w))}>
                      <Ico svg={svgs.close} size="x4" color="fg.neutralMuted" />
                    </button>
                  </HStack>
                ))}
              </HStack>
            </VStack>
          ) : null}
          {res ? (
            <VStack gap="x2" className="swap-in">
              <Gutter>
                <Text textStyle="t4Bold" color="fg.neutral" data-testid="recent-visit-title">
                  {t(`${k}.default.recent-visit-title`)}
                </Text>
              </Gutter>
              <VisitMonths visits={res.recent} rail={false} onOpen={(v) => open(`/visit-detail/${v.id}`)} unmatchedBadge={t("common.needs-check")} tidPrefix="recent-visit" sealMax={0} menuOnly />
            </VStack>
          ) : null}
        </VStack>
      ) : null}

      {typed && pending ? (
        <div role="status" aria-busy="true" aria-label={t(`${k}.loading.loading-text`)} style={{ paddingTop: "var(--seed-dimension-x4)" }}>
          <SkeletonSearchResults />
        </div>
      ) : null}

      {typed && !pending && res && total === 0 ? (
        suggestWords.length || frequent.length ? (
          <EmptyState
            top
            tid="search-empty"
            art="empty-records"
            image="illustrations/search-empty-magnifier-blank-note.svg"
            title={t(`${k}.empty.empty-title`, { query: q })}
            body={t(`${k}.empty.empty-body`)}
            below={
              <VStack className="swap-in" style={{ paddingTop: "var(--seed-dimension-x8)" }} gap="x12">
                {suggestWords.length ? (
                  <VStack gap="x3" paddingX="spacingX.globalGutter" data-testid="empty-recent-section">
                    <Text textStyle="t4Bold" color="fg.neutral">
                      {t(`${k}.empty.empty-recent-title`)}
                    </Text>
                    <div className="suggest-chips">
                      {suggestWords.map((w) => (
                        <Chip.Root key={w} variant="outlineWeak" size="medium" className="suggest-chip" data-testid={`empty-recent-chip-${w}`} onClick={() => setQuery(w)}>
                          <Chip.Label>{t(`${k}.empty.empty-recent-chip`, { query: w })}</Chip.Label>
                        </Chip.Root>
                      ))}
                    </div>
                  </VStack>
                ) : null}
                {frequent.length ? (
                  <VStack gap="x3" data-testid="empty-frequent-section">
                    <Gutter>
                      <Text textStyle="t4Bold" color="fg.neutral">
                        {t(`${k}.empty.empty-frequent-title`)}
                      </Text>
                    </Gutter>
                    <VStack>
                      {frequent.map((p) => (
                        <PlaceRow key={p.id} testId={`empty-frequent-row-${p.id}`} name={p.name} photo={p.photo} lastMenu={p.category} visits={t(`${k}.empty.empty-frequent-visits`, { n: p.visits })} onPress={() => open(`/place-detail/${p.id}`)} />
                      ))}
                    </VStack>
                  </VStack>
                ) : null}
              </VStack>
            }
          />
        ) : (
          <EmptyState art="empty-records" image="illustrations/search-empty-magnifier-blank-note.svg" title={t(`${k}.empty-no-suggestions.empty-title`, { query: q })} body={t(`${k}.empty-no-suggestions.empty-body`)} />
        )
      ) : null}

      {typed && !pending && res && total > 0 ? (
        <VStack gap="x4" className="swap-in" style={{ paddingTop: "var(--seed-dimension-x4)" }}>
          <HStack justify="space-between" align="center" paddingX="spacingX.globalGutter" gap="x3">
            <Box flexGrow={1}>
              <SegmentedControl.Root value={filter} onValueChange={(v) => setFilter(v as Filter)} data-testid="result-filter">
                <SegmentedControl.Indicator />
                {(["all", "place", "menu"] as const).map((f) => (
                  <SegmentedControl.Item key={f} value={f}>
                    <SegmentedControl.ItemHiddenInput />
                    {t(`${k}.results.filter-${f}`)}
                  </SegmentedControl.Item>
                ))}
              </SegmentedControl.Root>
            </Box>
          </HStack>
          {/* 개수는 무엇을 센 것인지 나눠 적는다: 식당 n곳 · 방문 n건 (Q-073) */}
          <Gutter>
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="tnum" data-testid="result-count">
              {t(`${k}.results.result-count`, { places: showPlaces ? places.length : 0, visits: shownVisits.length })}
            </Text>
          </Gutter>
          {showPlaces && places.length ? (
            <VStack gap="x2">
              <Gutter>
                <Text textStyle="t6Bold" color="fg.neutral" data-testid="place-section-title">
                  {t(`${k}.results.place-section-title`)}
                </Text>
              </Gutter>
              <VStack>
                {places.map((p) => (
                  <CandidateRow inset key={p.id} testId={`place-result-${p.id}`} name={p.name} category={p.category} visitsLabel={t(`${k}.results.place-visits`, { n: p.visits })} onPress={() => open(`/place-detail/${p.id}`)} />
                ))}
              </VStack>
            </VStack>
          ) : null}
          {shownVisits.length ? (
            <VStack gap="x2">
              <Gutter>
                <Text textStyle="t6Bold" color="fg.neutral" data-testid="visit-section-title">
                  {t(`${k}.results.visit-section-title`)}
                </Text>
              </Gutter>
              <VisitMonths visits={shownVisits} rail={false} onOpen={(v) => open(`/visit-detail/${v.id}`)} unmatchedBadge={t("common.needs-check")} tidPrefix="result" sealMax={0} menuOnly />
            </VStack>
          ) : null}
        </VStack>
      ) : null}
      {typed && !pending && res && total === 0 && !(suggestWords.length || frequent.length) ? null : <div className="screen-bottom" />}
    </Frame>
  );
}

import { HStack, Text, VStack } from "@seed-design/react";
import type { ReactNode } from "react";
import { VisitCard } from "../components/custom/VisitCard/index.tsx";
import { t } from "../lib/content.ts";
import { fmtDay, fmtDow, fmtMoney, fmtMonthDay, fmtTimeBy, monthOf, yearOf } from "../lib/format.ts";
import type { VisitView } from "../lib/types.ts";
import { useUiInit } from "../lib/useApi.ts";

/** 화면의 처음 모습 — /api/ui/{screen} 응답. 도착 전에는 null */
export function useInit<T extends Record<string, unknown>>(screen: string): T | null {
  const r = useUiInit<T>(screen);
  return r.status === "ready" ? r.data : null;
}

/** 방문 요약 줄 — 메뉴 이름들 · 없으면 합계 · 둘 다 없으면 「메뉴 기록 없음」 */
export function summaryOf(v: VisitView): string {
  if (v.menus.length) return v.menus.join(" · ");
  if (v.total !== null) return fmtMoney(v.total);
  return t("common.menu.none");
}

export function nthLabel(v: VisitView): string | undefined {
  return v.nth >= 2 ? t("common.nth.ordinal", { n: v.nth }) : undefined;
}

/** 월 머리 — 글자 + 가는 선 */
export function MonthHeader({ iso }: { iso: string }) {
  return (
    <HStack gap="x3" align="center" paddingX="spacingX.globalGutter" paddingBottom="x1">
      <Text textStyle="t3Bold" color="fg.neutralMuted" className="tnum">
        {t("screens.home.default.month-header", { year: yearOf(iso), month: monthOf(iso) })}
      </Text>
      <div style={{ flexGrow: 1, height: "1px", background: "var(--seed-color-stroke-neutral-muted)" }} />
    </HStack>
  );
}

export function groupByMonth<T extends { at: string }>(items: T[]): { key: string; iso: string; items: T[] }[] {
  const out: { key: string; iso: string; items: T[] }[] = [];
  for (const it of items) {
    const key = it.at.slice(0, 7);
    const last = out[out.length - 1];
    if (last && last.key === key) last.items.push(it);
    else out.push({ key, iso: it.at, items: [it] });
  }
  return out;
}

/** 월 묶음 목록 — 같은 목록 안 월 묶음 사이 x6 · 머리 ↔ 내용 x1 */
export function VisitMonths({ visits, onOpen, rail = true, unmatchedBadge, tidPrefix = "visit", sealMax, menuTitle, clue, menuOnly, arrivalId, arrivalLabel, arrivalHold }: { arrivalId?: string; arrivalLabel?: string; arrivalHold?: boolean; visits: VisitView[]; onOpen: (v: VisitView) => void; rail?: boolean; unmatchedBadge?: string; tidPrefix?: string; sealMax?: number; menuTitle?: boolean; clue?: boolean; menuOnly?: boolean }): ReactNode {
  const groups = groupByMonth(visits);
  // 도장은 화면당 sealMax 곳까지 — 넘는 재방문 표시는 먹 보조색 글자 (design-rules 7)
  let seals = 0;
  return (
    <VStack gap="x6">
      {groups.map((g) => (
        <VStack key={g.key}>
          <MonthHeader iso={g.iso} />
          {g.items.map((v) => {
            // 이름 자리 갈래 — 식당 있음 · 식당 미정(정해 주길 기다림) · 식당 없이 둔 방문 (23-7)
            const kind: "named" | "undecided" | "none" = v.placeId ? "named" : v.kept ? "none" : "undecided";
            const hasSeal = !!nthLabel(v) && !!v.placeId;
            const asText = hasSeal && sealMax !== undefined && seals >= sealMax;
            if (hasSeal && !asText) seals += 1;
            return (
            <VisitCard
              key={v.id}
              testId={`${tidPrefix}-${v.id}`}
              place={menuTitle ? summaryOf(v) : (v.placeName ?? (kind === "none" ? t("screens.home.default.kept-title") : t("common.unmatched.title")))}
              placeKind={menuTitle ? "named" : kind}
              day={fmtDay(v.at)}
              dow={fmtDow(v.at)}
              summary={menuTitle ? (v.menus.length && v.total !== null ? fmtMoney(v.total) : "") : clue && !v.placeId ? t("screens.home.needs-check.unmatched-clue", { time: v.timeUncertain ? fmtMonthDay(v.at) : fmtTimeBy(v.at, v.timeSource), n: v.photo ? 1 : 0 }) : menuOnly ? (v.menus.length ? v.menus.join(" \u00B7 ") : t("common.menu.none")) : summaryOf(v)}
              nth={nthLabel(v)}
              photo={v.photo}
              rail={rail}
              filled={v.nth >= 2}
              unmatchedBadge={v.placeId || v.kept ? undefined : unmatchedBadge}
              nthAsText={asText}
              highlight={arrivalId === v.id ? "arrival" : undefined}
              arrivalLabel={arrivalId === v.id ? arrivalLabel : undefined}
              arrivalHold={arrivalId === v.id ? arrivalHold : undefined}
              onPress={() => onOpen(v)}
            />
            );
          })}
        </VStack>
      ))}
    </VStack>
  );
}

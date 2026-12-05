import { Badge, HStack, Text, VStack } from "@seed-design/react";
import { useLayoutEffect, useRef, useState } from "react";
import type { RefObject } from "react";
import { Ico, svgs } from "../../../ui/icons.tsx";
import { PhotoSlot } from "../PhotoSlot/index.tsx";

type Props = {
  name: string;
  photo?: string;
  category?: string;
  /** 「지난번엔 들기름막국수」 같은 한 줄 */
  lastMenu: string;
  /** 평가 글자(좋음 · 보통 · 별로) — 있으면 작은 면 배지, 없으면 noRating 글자로 줄 높이를 같게 한다 */
  rating?: string;
  noRating?: string;
  /** 방문 수 글자 */
  visits?: string;
  /** 이유 짧은 이름들(정해진 순서) — 평가 옆 읽기 전용 글자. 390 이상 2개 · 미만 1개까지, 글자 중간은 자르지 않고 항목 단위로만 보이거나 빠진다. 첫 이유가 셋째 줄에 안 들어가면 다음 줄로 내린다 (design-rules 16-6 · 23-14 ⑥) */
  reasons?: string[];
  /** 줄의 이름에 들어갈 모든 이유 문장 (보이는 개수와 상관없이 전부) */
  reasonsLabel?: string;
  /** 거리 글자(「210m」 「1.5km」) — 거리순이 아닌 목록(위치 없음)에서는 비움 */
  distance?: string;
  onPress?: () => void;
  testId?: string;
};

/** 근처 식당 한 줄 — 모든 상태 같은 형식: 사진 · 식당명 / 지난 메뉴 / n번 방문 + 평가 배지 / 오른쪽 거리 + › (13-12) */
export function PlaceRow({ name, photo, category, lastMenu, rating, noRating, visits, reasons, reasonsLabel, distance, onPress, testId }: Props) {
  const list = rating && reasons && reasons.length ? reasons : undefined;
  const inlineRef = useRef<HTMLSpanElement>(null);
  const measureRef = useRef<HTMLSpanElement>(null);
  const fit = useReasonFit(list, inlineRef, measureRef);
  return (
    <button
      type="button"
      className="press focusable place-row"
      data-testid={testId}
      onClick={onPress}
      style={{ alignItems: "center", gap: "var(--seed-dimension-x3)", paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", paddingBlock: "var(--seed-dimension-x3)", minHeight: "var(--seed-dimension-x16)" }}
    >
      <PhotoSlot src={photo} alt={photo ? name : ""} width="var(--seed-dimension-x14)" radius="r2" category={category} />
      <VStack gap="x1" flexGrow={1} style={{ minWidth: 0 }}>
        <Text textStyle="t5Bold" color="fg.neutral" maxLines={2} className="copy">
          {name}
        </Text>
        <Text textStyle="t3Regular" color="fg.neutralMuted" maxLines={1} className="copy">
          {lastMenu}
        </Text>
        <HStack gap="x2" align="center" style={{ minHeight: "var(--seed-dimension-x6)" }}>
          {visits ? (
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="nowrap" style={{ flex: "none", whiteSpace: "nowrap" }}>
              {visits}
            </Text>
          ) : null}
          {rating ? (
            <Badge variant="weak" tone="neutral" size="medium" className="nowrap" style={{ flex: "none" }}>
              {rating}
            </Badge>
          ) : noRating ? (
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="nowrap" style={{ flex: "none", whiteSpace: "nowrap" }}>
              {noRating}
            </Text>
          ) : null}
          {list ? (
            <>
              {reasonsLabel ? <span className="sr-only">{reasonsLabel}</span> : null}
              <Text ref={inlineRef} textStyle="t3Regular" color="fg.neutralMuted" className="place-row__reasons" aria-hidden data-testid="place-reasons" data-mode={fit.mode} data-count={fit.mode === "inline" ? fit.count : 0}>
                {fit.mode === "inline" ? <ReasonItems reasons={list} count={fit.count} /> : null}
                <span ref={measureRef} className="place-row__measure" aria-hidden>
                  {list.slice(0, 2).map((r, i) => (
                    <span key={i} data-m="item">
                      {r}
                    </span>
                  ))}
                  <span data-m="sep" className="place-row__sep" />
                  <span data-m="more" className="place-row__more" />
                </span>
              </Text>
            </>
          ) : null}
        </HStack>
        {list && fit.mode === "below" ? (
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="place-row__reasons-below" aria-hidden data-testid="place-reasons-below" data-count={fit.count}>
            <ReasonItems reasons={list} count={fit.count} />
          </Text>
        ) : null}
      </VStack>
      {distance ? (
        <Text textStyle="t5Bold" color="fg.neutral" className="tnum nowrap" style={{ flexShrink: 0 }}>
          {distance}
        </Text>
      ) : null}
      <Ico svg={svgs.chevron} size="x5" color="fg.neutralSubtle" />
    </button>
  );
}

type Fit = { mode: "inline" | "below"; count: number };

/** 이유 항목 count 개 + (빠진 게 있으면) 말줄임 — 항목 사이 점. 글자 중간은 자르지 않는다 (23-14 ⑥) */
function ReasonItems({ reasons, count }: { reasons: string[]; count: number }) {
  return (
    <span className="place-row__items">
      {reasons.slice(0, count).map((r, i) => (
        <span key={i} className="place-row__reason">
          {i > 0 ? <span className="place-row__sep" /> : null}
          {r}
        </span>
      ))}
      {count < reasons.length ? <span className="place-row__more" /> : null}
    </span>
  );
}

/**
 * 이유 줄 배치 판단 — 항목 단위 (design-rules 23-14 ⑥).
 * (나) 셋째 줄 남은 폭에 첫 이유(+ 빠지면 말줄임)가 통째로 들어가면 들어가는 만큼만 · (다) 첫 이유도 안 들어가면 이유 전체를 다음 줄(글 칸 폭)로 내린다.
 */
function useReasonFit(reasons: string[] | undefined, inlineRef: RefObject<HTMLSpanElement | null>, measureRef: RefObject<HTMLSpanElement | null>): Fit {
  const [fit, setFit] = useState<Fit>({ mode: "inline", count: 1 });
  const key = reasons ? reasons.join("\u0001") : "";
  useLayoutEffect(() => {
    const el = inlineRef.current;
    const m = measureRef.current;
    if (!reasons || !el || !m) return;
    const total = reasons.length;
    const measure = () => {
      const limit = Math.min(total, Number(getComputedStyle(el).getPropertyValue("--place-reason-limit")) || 1);
      const w = (sel: string) => Array.from(m.querySelectorAll<HTMLElement>(`[data-m="${sel}"]`)).map((n) => n.getBoundingClientRect().width);
      const items = w("item");
      const sep = w("sep")[0] ?? 0;
      const more = w("more")[0] ?? 0;
      const width = (k: number) => items.slice(0, k).reduce((a, b) => a + b, 0) + Math.max(0, k - 1) * sep + (k < total ? more : 0);
      const slack = 0.5;
      const col = el.parentElement?.parentElement;
      const fits = (avail: number) => {
        for (let k = limit; k >= 1; k--) if (width(k) <= avail + slack) return k;
        return 0;
      };
      const k3 = fits(el.getBoundingClientRect().width);
      let next: Fit;
      if (k3) next = { mode: "inline", count: k3 };
      else next = { mode: "below", count: fits(col ? col.getBoundingClientRect().width : 0) || 1 };
      setFit((p) => (p.mode === next.mode && p.count === next.count ? p : next));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    if (el.parentElement?.parentElement) ro.observe(el.parentElement.parentElement);
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [key]);
  return fit;
}

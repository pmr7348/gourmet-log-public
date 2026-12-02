import { Badge, HStack, Text, VStack } from "@seed-design/react";
import { useLayoutEffect, useRef, useState } from "react";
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
  /** 이유 짧은 이름들(정해진 순서) — 평가 옆 읽기 전용 글자. 390 이상 2개 · 미만 1개만 보이고 넘치면 말줄임(+n 없음) (design-rules 16-6) */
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
          {rating && reasons && reasons.length ? <RowReasons reasons={reasons} label={reasonsLabel} /> : null}
        </HStack>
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

/** 평가 옆 이유 글자 — 읽기 전용(칩 · Badge 아님). 가장 먼저 줄어들고, 칸이 x12 보다 좁으면 통째로 숨긴다 (16-6) */
function RowReasons({ reasons, label }: { reasons: string[]; label?: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const text = useRef<HTMLSpanElement>(null);
  const [hidden, setHidden] = useState(false);
  const [cut, setCut] = useState(false);
  useLayoutEffect(() => {
    const el = box.current;
    const tx = text.current;
    if (!el || !tx) return;
    const probe = document.createElement("div");
    probe.style.cssText = "position:absolute;visibility:hidden;width:var(--seed-dimension-x12)";
    document.body.appendChild(probe);
    const min = probe.getBoundingClientRect().width;
    probe.remove();
    // 글자 칸이 x12 보다 좁으면 통째로 숨기고, 폭이 모자라 잘리면 바깥 줄의 말줄임(::after)을 켠다 — 「…」 앞에 틈을 줄 수 있게 (16-6 rv-r3-04)
    // 숨김 판정은 글자 자체의 폭이 아니라 「셋째 줄이 이유 칸에 내줄 수 있는 남은 폭」(줄 오른쪽 끝 − 이유 칸 왼쪽) 기준 (rv-r3-07)
    const row = el.parentElement;
    const measure = () => {
      if (row) {
        const avail = row.getBoundingClientRect().right - el.getBoundingClientRect().left;
        setHidden(avail < min);
        el.dataset.avail = String(Math.round(avail));
      }
      setCut(tx.scrollWidth > tx.clientWidth + 1);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    ro.observe(tx);
    if (row) ro.observe(row);
    window.addEventListener("resize", measure);
    void document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [reasons.length]);
  return (
    <>
      {label ? <span className="sr-only">{label}</span> : null}
      <Text ref={box} textStyle="t3Regular" color="fg.neutralMuted" className="place-row__reasons" aria-hidden data-over2={reasons.length > 2 ? "" : undefined} data-over1={reasons.length > 1 ? "" : undefined} data-cut={cut ? "" : undefined} style={hidden ? { visibility: "hidden" } : undefined}>
        <span ref={text} className="place-row__reasons-text">
          {reasons.slice(0, 2).map((r, i) => (
            <span key={i} className={i === 0 ? "place-row__reason" : "place-row__reason place-row__reason--second"}>
              {r}
            </span>
          ))}
        </span>
      </Text>
    </>
  );
}

import { Chip, Text } from "@seed-design/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Ico, svgs } from "../../ui/icons.tsx";
import { REASONS } from "../../lib/reasons.ts";
import { tokenMs } from "../../lib/tokenMs.ts";
import type { Rating, ReasonId } from "../../lib/types.ts";

type Snap = { rating: Rating; reasons: ReasonId[] };
type Props = {
  /** 지금 켜진 평가 — 없으면 이유 줄은 접혀 사라진다 */
  rating: Rating | null;
  /** 지금 켜진 평가에서 고른 이유 */
  reasons: ReasonId[];
  title: string;
  groupLabel: string;
  label: (id: ReasonId) => string;
  onToggle: (id: ReasonId) => void;
};

/** 접힐 때 걸리는 시간 — 투명도 d2(100ms) 뒤 높이 d4(200ms) (design-rules 16-4) */
const LEAVE_MS = 100 + 200 + 40;

/** 눌림 영역(44)을 포함한 마지막 줄이 하단 바 뒤로 가려지면 바 위 x3 에서 멈추게 스크롤한다 (16-2 · 6-8) */
function keepAboveBar(el: HTMLElement) {
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;visibility:hidden;width:var(--seed-dimension-x3)";
  document.body.appendChild(probe);
  const gap = probe.getBoundingClientRect().width;
  probe.remove();
  const barTop = document.querySelector(".bottom-bar")?.getBoundingClientRect().top ?? window.innerHeight;
  const over = Math.round(el.getBoundingClientRect().bottom + gap - barTop);
  if (over <= 0) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const box = document.querySelector<HTMLElement>(".app-frame__body");
  const scroller = box && box.scrollHeight > box.clientHeight ? box : null;
  const by = { top: over, behavior: (reduced ? "auto" : "smooth") as ScrollBehavior };
  if (scroller) scroller.scrollBy(by);
  else window.scrollBy(by);
}

/**
 * 평가 이유 칩 줄 (quality-r3 · design-rules 16) — 평가를 누른 뒤에만 평가 줄 바로 아래에 선다.
 * 나타남 d4 · 사라짐 투명도 d2 → 높이 d4 · 평가를 바꾸면 칩 묶음만 d3 로 겹쳐 바뀐다. 움직임 줄이기는 CSS 가 맡는다.
 */
export function ReasonChips({ rating, reasons, title, groupLabel, label, onToggle }: Props) {
  const last = useRef<Snap | null>(rating ? { rating, reasons } : null);
  if (rating) last.current = { rating, reasons };
  const shown = last.current;

  const [mounted, setMounted] = useState(rating !== null);
  const [open, setOpen] = useState(rating !== null);
  const [armed, setArmed] = useState(false);
  const [moving, setMoving] = useState(false);
  const [shrink, setShrink] = useState(false);
  const [h, setH] = useState<number | null>(null);
  const [ghost, setGhost] = useState<Snap | null>(null);
  const inner = useRef<HTMLDivElement>(null);
  const wrap = useRef<HTMLDivElement>(null);
  const prevH = useRef<number | null>(null);
  const snap = useRef<Snap | null>(rating ? { rating, reasons } : null);

  // 처음 그린 뒤부터만 움직인다 — 화면을 열 때 이미 있는 줄은 움직임 없이 선다
  useEffect(() => {
    const id = window.requestAnimationFrame(() => setArmed(true));
    return () => window.cancelAnimationFrame(id);
  }, []);

  // 평가가 생기면 접힌 채로 한 번 그린 뒤 펼치고, 없어지면 접은 다음 DOM 에서 뺀다
  useEffect(() => {
    if (rating) {
      setMounted(true);
      // 처음 펼칠 때(평가 없음 → 있음)는 평가 칩 채워짐(d2)이 끝난 뒤에 펼친다 — 눌림 → 채워짐 → 펼침 순서 (25-4)
      let b = 0;
      let a = 0;
      const wait = armed && !open ? tokenMs("--seed-duration-d2") : 0;
      const id = window.setTimeout(() => {
        a = window.requestAnimationFrame(() => {
          b = window.requestAnimationFrame(() => setOpen(true));
        });
      }, wait);
      return () => {
        window.clearTimeout(id);
        window.cancelAnimationFrame(a);
        window.cancelAnimationFrame(b);
      };
    }
    setOpen(false);
    const id = window.setTimeout(() => setMounted(false), LEAVE_MS);
    return () => window.clearTimeout(id);
  }, [rating]);

  // 평가를 다른 값으로 바꾸면 옛 칩 묶음이 d3 로 사라지고 새 묶음이 나타난다 (겹쳐 바뀜)
  useEffect(() => {
    const before = snap.current;
    if (rating && before && before.rating !== rating && open && armed) {
      setGhost(before);
      const id = window.setTimeout(() => setGhost(null), 150);
      return () => window.clearTimeout(id);
    }
  }, [rating, open, armed]);
  useEffect(() => {
    if (rating) snap.current = { rating, reasons };
  });

  // 칩 묶음의 높이를 재서 줄 수가 달라지면 높이가 따라가게 한다
  useLayoutEffect(() => {
    const el = inner.current;
    if (!el) return;
    const measure = () => setH(el.offsetHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [mounted]);

  // 움직이는 동안만 높이를 잘라 둔다 — 가만히 있을 때는 눌림 영역(칩 위아래 x1_5)이 잘리지 않게
  useEffect(() => {
    if (!armed) {
      prevH.current = h;
      return;
    }
    setShrink(prevH.current !== null && h !== null && h < prevH.current);
    prevH.current = h;
    setMoving(true);
    const id = window.setTimeout(() => setMoving(false), 340);
    return () => window.clearTimeout(id);
  }, [h, open, armed]);

  // 펼침이 끝난 뒤, 마지막 줄이 하단 바에 가려지면 스크롤한다 (초점은 평가 칩에 그대로)
  useEffect(() => {
    if (!open || !armed || !wrap.current) return;
    const el = wrap.current;
    const id = window.setTimeout(() => keepAboveBar(el), 230);
    return () => window.clearTimeout(id);
  }, [open, armed]);

  if (!mounted || !shown) return null;
  const items = REASONS[shown.rating];
  const on = new Set<string>(rating ? reasons : shown.reasons);
  const wrapStyle = armed ? { height: open && h !== null ? h : 0 } : undefined;

  return (
    <div ref={wrap} className="reasons-wrap" data-open={open ? "true" : "false"} data-armed={armed ? "true" : "false"} data-moving={moving ? "true" : undefined} data-shrink={shrink ? "true" : undefined} style={wrapStyle} inert={!open}>
      <div ref={inner} className="reasons-inner">
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="rating-reasons-title">
          {title}
        </Text>
        <div className="reasons-stage">
          <ChipGroup key={shown.rating} fade={armed && open} rise={armed && !open} rating={shown.rating} items={items} on={on} label={label} groupLabel={groupLabel} onToggle={onToggle} />
          {ghost ? <ChipGroup key={`ghost-${ghost.rating}`} ghost rating={ghost.rating} items={REASONS[ghost.rating]} on={new Set<string>(ghost.reasons)} label={label} groupLabel={groupLabel} onToggle={onToggle} /> : null}
        </div>
      </div>
    </div>
  );
}

function ChipGroup({ rating, items, on, label, groupLabel, onToggle, fade = false, rise = false, ghost = false }: { rating: Rating; items: ReasonId[]; on: Set<string>; label: (id: ReasonId) => string; groupLabel: string; onToggle: (id: ReasonId) => void; fade?: boolean; rise?: boolean; ghost?: boolean }) {
  // 만들어질 때 한 번만 정한다 — 이미 서 있는 줄에 나중에 겹침 효과가 걸려 다시 깜빡이지 않게
  const [fadeIn] = useState(fade);
  // 처음 펼칠 때만 칩이 차례로 올라온다 (25-4 · 상한 4) — 평가를 바꿀 때는 겹쳐 바뀜(fadeIn)만
  const [riseIn] = useState(rise);
  return (
    <div className={`reasons-chips${fadeIn ? " swap-in" : ""}${riseIn ? " reasons-chips--rise" : ""}${ghost ? " reasons-chips--ghost" : ""}`} role={ghost ? undefined : "group"} aria-label={ghost ? undefined : groupLabel} aria-hidden={ghost ? true : undefined} data-testid={ghost ? undefined : "rating-reasons"} data-rating={rating}>
      {items.map((id) => {
        const checked = on.has(id);
        return (
          <Chip.Root key={id} variant="outlineWeak" size="small" className="reason-chip" aria-pressed={checked} data-checked={checked ? "" : undefined} tabIndex={ghost ? -1 : undefined} onClick={ghost ? undefined : () => onToggle(id)} data-testid={ghost ? undefined : `rating-reason-${id}`}>
            <Chip.PrefixIcon aria-hidden="true" data-checked={checked ? "" : undefined} className="reason-chip__check">
              <Ico svg={svgs.check} size="x3_5" />
            </Chip.PrefixIcon>
            <Chip.Label data-checked={checked ? "" : undefined}>{label(id)}</Chip.Label>
          </Chip.Root>
        );
      })}
    </div>
  );
}

// 식당 정하기의 「영수증 속 식당」 후보 칸 (F-8 · 규칙 20-15 · 20-16 · flows F3-j)
// 후보는 이 세션 메모리의 방문 id 로 찾는다(lib/receiptCandidate). 화면은 후보가 있는지 · 아직 찾는 중인지만 보고 모양을 정한다 — 상태 이름 분기 없음.
import { Skeleton, Text } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { CandidateRow } from "../../components/custom/CandidateRow/index.tsx";
import { t } from "../../lib/content.ts";
import { candidateOf, candidateView, subscribeCandidates } from "../../lib/receiptCandidate.ts";
import type { KakaoPlace } from "../../lib/places.ts";
import type { PlaceView } from "../../lib/types.ts";

const k = "screens.register-confirm";
/** 빈 자리를 이 시간 보이다가 아직 기다리면 뼈대가 나타난다(ms · --seed-duration-d4) · 한 번 보이면 이 시간 이상 보인다(--seed-duration-d6) — 6-6 */
const SKELETON_AFTER_MS = 200;
const SKELETON_MIN_MS = 300;
/** 스크롤이 멈춘 뒤 이 시간 동안 새 스크롤이 없으면 「스크롤 중」이 끝난다(ms · --seed-duration-d3 · 관성 포함) */
const SCROLL_IDLE_MS = 150;

type View = "none" | "pending" | "found";

/** 사용자가 목록을 만지는 중인가 — 스크롤 중 · 누르고 있는 중 · 입력칸에 초점이 있음 (20-16 ③). 만지는 중엔 후보 칸의 자리를 바꾸지 않는다 */
function useTouching(): boolean {
  const [touching, setTouching] = useState(false);
  useEffect(() => {
    let down = false;
    let scrolling = false;
    let focused = Boolean((document.activeElement as HTMLElement | null)?.matches?.('[data-testid="place-query"]'));
    let timer = 0;
    const apply = () => setTouching(down || scrolling || focused);
    const onScroll = () => {
      scrolling = true;
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        scrolling = false;
        apply();
      }, SCROLL_IDLE_MS);
      apply();
    };
    const press = (v: boolean) => () => {
      down = v;
      apply();
    };
    const isField = (e: Event) => (e.target as HTMLElement | null)?.matches?.('[data-testid="place-query"]') === true;
    const onFocusIn = (e: FocusEvent) => {
      if (isField(e)) {
        focused = true;
        apply();
      }
    };
    const onFocusOut = (e: FocusEvent) => {
      if (isField(e)) {
        focused = false;
        apply();
      }
    };
    const pd = press(true);
    const pu = press(false);
    window.addEventListener("scroll", onScroll, true);
    document.addEventListener("pointerdown", pd, true);
    document.addEventListener("pointerup", pu, true);
    document.addEventListener("pointercancel", pu, true);
    document.addEventListener("focusin", onFocusIn);
    document.addEventListener("focusout", onFocusOut);
    apply();
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("scroll", onScroll, true);
      document.removeEventListener("pointerdown", pd, true);
      document.removeEventListener("pointerup", pu, true);
      document.removeEventListener("pointercancel", pu, true);
      document.removeEventListener("focusin", onFocusIn);
      document.removeEventListener("focusout", onFocusOut);
    };
  }, []);
  return touching;
}

/**
 * 후보 칸 — 식당 빈 방문의 find-place 에서만(active). 처음 보는 순간의 모양:
 *  후보 있음 → 곧장 후보 칸(움직임 없음) · 아직 찾는 중 → 후보 칸 높이만큼 자리를 잡고(처음 200ms 는 빈 자리, 뒤에도 기다리면 뼈대) · 후보 없음 → 칸 자체가 없다.
 * 찾는 중이던 것이 끝나면(후보 도착 · 없음 · 5초 상한) 만지는 중이 아닐 때 한 번만 반영한다. 후보가 있으면 `dedupe` 가 그 장소 번호를 알려 목록에서 같은 줄을 뺀다.
 */
export function useReceiptSlot(visitId: string | undefined, active: boolean, queryEmpty: boolean, onPick: (p: PlaceView) => void, picking: string | null, afterNotice = false): { node: ReactNode; ns: "find-place" | "find-place-receipt"; hides: (p: PlaceView) => boolean } {
  const [, force] = useState(0);
  useEffect(() => subscribeCandidates(() => force((n) => n + 1)), []);
  const entry = active ? candidateOf(visitId) : undefined;
  const touching = useTouching();

  // 처음 보는 순간 한 번 정한다
  const first = useRef<View | undefined>(undefined);
  if (active && first.current === undefined) first.current = entry ? (entry.status === "found" ? "found" : entry.status === "pending" ? "pending" : "none") : "none";
  const [applied, setApplied] = useState<View | undefined>(undefined);
  const [arrived, setPlace] = useState<KakaoPlace | undefined>(undefined);
  const view: View = applied ?? first.current ?? "none";
  // 처음부터 있던 후보는 메모리에서 바로 · 늦게 도착한 후보는 반영한 순간의 값
  const place = arrived ?? (first.current === "found" ? entry?.place : undefined);

  // 뼈대: 열린 순간부터 200ms 안은 빈 자리 · 그 뒤에도 기다리면 보이고 최소 300ms
  const [skelOn, setSkelOn] = useState(false);
  const skelAt = useRef(0);
  useEffect(() => {
    if (first.current !== "pending" || view !== "pending") return;
    const id = window.setTimeout(() => {
      skelAt.current = Date.now();
      setSkelOn(true);
    }, SKELETON_AFTER_MS);
    return () => window.clearTimeout(id);
  }, [first.current, view]);

  // 끝난 결과는 만지기가 모두 끝난 순간(+ 뼈대 최소 표시 시간 뒤)에 한 번 반영한다. 5초 상한 뒤 도착한 결과는 store 가 이미 버렸다
  useEffect(() => {
    if (view !== "pending" || !entry || entry.status === "pending" || touching) return;
    const wait = skelAt.current ? Math.max(0, SKELETON_MIN_MS - (Date.now() - skelAt.current)) : 0;
    const id = window.setTimeout(() => {
      if (entry.status === "found" && entry.place) {
        setPlace(entry.place);
        setApplied("found");
      } else setApplied("none");
    }, wait);
    return () => window.clearTimeout(id);
  }, [entry?.status, touching, view]);

  const mounted = active && first.current !== undefined && first.current !== "none";
  const open = mounted && queryEmpty && view !== "none";
  const slotRef = useRef<HTMLDivElement>(null);
  // 접히면 슬롯 안에 있던 초점은 목록 첫 줄로 옮긴다 (20-16 ②)
  useEffect(() => {
    if (open || !slotRef.current?.contains(document.activeElement)) return;
    document.querySelector<HTMLElement>('[data-testid^="place-row"]')?.focus({ preventScroll: true });
  }, [open]);

  const ns = mounted ? "find-place-receipt" : "find-place";
  const hides = (p: PlaceView) => open && view === "found" && place !== undefined && (p.kakao?.externalId === place.externalId || p.id === candidateView(place).id);
  if (!mounted) return { node: null, ns, hides };

  // 위 간격: 글자 박스 윗면 ↔ 앞 요소 아랫면 = 15(「자주 간 곳」 제목과 같은 리듬) — 앞 요소(입력 묶음)가 아래로 x2 를 주므로 슬롯 위는 x1, 위치 고지 줄(아래 x3)이 앞이면 0 (20-15 ㉠)
  const padTop = afterNotice ? 0 : "var(--seed-dimension-x1)";
  const timedOut = entry?.timedOut === true;
  const skeletonVisible = view === "pending" && skelOn && !timedOut;
  const labelId = "receipt-place-label-id";
  const pickIt = () => {
    if (place) onPick(candidateView(place));
  };
  const node = (
    <div className="rslot" data-open={open ? "true" : "false"} data-testid="receipt-place-slot-wrap" inert={!open}>
      <div className="rslot__in">
        <div role="group" aria-labelledby={labelId} aria-busy={view === "pending" ? true : undefined} data-testid="receipt-place-slot" ref={slotRef} style={{ paddingTop: padTop, paddingBottom: "var(--seed-dimension-x3)" }}>
          <div className="rslot__layers">
            {/* 뼈대 층 — 라벨 글자를 미리 쓰지 않는다(후보가 없을 수도 있다). 화면 읽기에는 슬롯 이름만 읽힌다 */}
            {first.current === "pending" ? (
              <div aria-hidden className="rslot__layer rslot__skel" data-testid="receipt-place-skeleton" style={{ opacity: skeletonVisible ? 1 : 0 }}>
                {/* 라벨 줄과 같은 글자 줄(보이지 않는 글자) 위에 막대를 얹어 후보가 와도 줄 높이가 달라지지 않는다 */}
                <div style={{ position: "relative", paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", paddingBottom: "var(--seed-dimension-x3)" }}>
                  <Text textStyle="t3Bold" style={{ visibility: "hidden" }}>
                    {" "}
                  </Text>
                  <div style={{ position: "absolute", top: 0, bottom: "var(--seed-dimension-x3)", left: "var(--seed-dimension-spacing-x-global-gutter)", display: "flex", alignItems: "center" }}>
                    <Skeleton width="calc(var(--seed-dimension-x16) * 1.5)" height="lineHeight.t3" radius="8" />
                  </div>
                </div>
                <CandidateRow variant="receipt" name="" skeleton />
              </div>
            ) : null}
            {first.current === "pending" && view === "pending" ? (
              <span id={labelId} className="sr-only" data-testid="loading-text">
                {t(`${k}.find-place-receipt-loading.loading-text`)}
              </span>
            ) : null}
            {/* 후보 층 — 처음부터 후보가 있으면 곧장 그려지고, 늦게 도착하면 뼈대와 겹쳐 d3 크로스페이드 */}
            {place && view === "found" ? (
              <div className={`rslot__layer${first.current === "pending" ? " rslot__late" : ""}`}>
                <div style={{ paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", paddingBottom: "var(--seed-dimension-x3)" }}>
                  <Text id={labelId} textStyle="t3Bold" color="fg.neutralMuted" data-testid="receipt-place-label">
                    {t(`${k}.find-place-receipt.receipt-place-label`)}
                  </Text>
                </div>
                <CandidateRow
                  variant="receipt"
                  testId="receipt-place-candidate"
                  name={place.name}
                  address={place.address}
                  ariaLabel={t(`${k}.find-place-receipt.receipt-place-candidate-a11y`, { name: place.name, address: place.address })}
                  busy={picking === candidateView(place).id}
                  locked={picking !== null}
                  onPress={pickIt}
                />
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
  return { node, ns, hides };
}

import { Text } from "@seed-design/react";
import { useLayoutEffect, useRef } from "react";
import type { ReactNode, RefObject } from "react";
import { t } from "../../../lib/content.ts";

const P = "/assets/photo/";
/** 그림 속 예시 값 — content.json common.onboarding-sample */
const sample = (k: string) => t(`common.onboarding-sample.${k}`);

type Props = {
  /** inputs: 온보딩 2쪽(사진 · 영수증 → 채워지는 칸) · blank: 온보딩 3쪽(시작 재료) · first: 빈 홈 첫 장 */
  variant: "inputs" | "blank" | "first";
  /** 그림 이름 — 있으면 role=img, 없으면 장식 (first 는 늘 장식) */
  alt?: string;
  testId?: string;
  /** inputs: 처음 볼 때만 화살표 → 칸 순서로 나타난다 (30-6) */
  animate?: boolean;
};

/** 영수증 그림 — 찢긴 종이 조각 (글자 없음) */
function Slip() {
  return (
    <svg className="js-slip" viewBox="0 0 60 76" aria-hidden>
      <path className="js-slip__paper" d="M4 3h52v70l-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5-6.5-5-6.5 5Z" />
      <path className="js-slip__ink" d="M16 14h28" />
      <path className="js-slip__line" d="M12 26h18M40 26h8M12 35h22M40 35h8M12 44h14M40 44h8" />
      <path className="js-slip__ink" d="M12 56h12M36 56h12" />
    </svg>
  );
}

const Print = ({ photo, tape, className }: { photo: string; tape?: boolean; className?: string }) => (
  <div className={`js-print${className ? ` ${className}` : ""}`} data-part="print">
    <img src={`${P}${photo}.webp`} alt={""} />
    {tape ? <span className="js-tape" aria-hidden /> : null}
  </div>
);

const Receipt = ({ className }: { className?: string }) => (
  <div className={`js-receipt${className ? ` ${className}` : ""}`} data-part="receipt">
    <Slip />
    <span className="js-tape" aria-hidden />
  </div>
);

/** 낮은 화면 판정이 바뀌었을 때 그리기 전에 다시 재게 하는 이름 */
export const OB_FIT = "harness:ob-fit";
type Apply = (sel: string, prop: "width" | "height", px: number) => void;

/** 낮은 화면의 2쪽 — ① 간격 하한 ② 재료 그림과 재료 칸(x14 를 못 채울 때) ③ 화살표 ④ 셋째 줄 (30-4) */
function fitLow(el: HTMLElement, inner: HTMLElement, rest: () => number, x: (n: string) => number, cellFor: (b: number) => { print: number; receipt: number; cell: number }, tiltPad: number, apply: Apply) {
  // ⑤ · ⑥ 이 종이 높이를 바꾸므로 높이는 그때그때 읽는다
  const budget = () => el.clientHeight - rest() - tiltPad * 2;
  const fits = () => {
    const pad = parseFloat(getComputedStyle(inner).paddingTop) * 2;
    return Math.max(...Array.from(inner.querySelectorAll<HTMLElement>(".js-col"), (c) => c.offsetHeight)) + pad <= el.clientHeight;
  };
  const size = () => {
    const s = cellFor(Math.max(x("x14"), Math.min(budget(), x("x16") * 3)));
    apply(".js-material > .js-print", "width", Math.floor(s.print));
    apply(".js-material > .js-receipt", "width", Math.floor(s.receipt));
    apply(".js-material", "height", Math.ceil(s.cell));
  };
  size();
  if (budget() >= x("x14") && fits()) return;
  el.setAttribute("data-tight", "");
  size();
  if (budget() >= x("x14") && fits()) return;
  // "4" = ⑤ 종이 위아래 안쪽 x1 · "5" = ⑥ 그림 틀 위아래 안쪽 x1_5 (30-4)
  for (const drop of ["1", "1 2", "1 2 3", "1 2 3 4", "1 2 3 4 5"]) {
    el.setAttribute("data-drop", drop);
    if (fits()) return;
  }
}

/** 2쪽 재료 칸 높이 — 남는 높이 안에서 두 칸이 같은 값(이름이 같은 y). 묶음은 종이 가운데(위 · 아래 여백 같음 · 30-4) */
function useMaterialSize(sheet: RefObject<HTMLDivElement | null>, flow: RefObject<HTMLDivElement | null>, on: boolean) {
  useLayoutEffect(() => {
    const el = sheet.current;
    const inner = flow.current;
    if (!on || !el || !inner) return;
    const measure = () => {
      const cols = Array.from(inner.querySelectorAll<HTMLElement>(".js-col"));
      if (cols.length !== 2) return;
      const root = getComputedStyle(document.documentElement);
      const x = (n: string) => parseFloat(root.getPropertyValue(`--seed-dimension-${n}`)) || 0;
      // 기본 글씨보다 커졌는가 — 그릴 때의 줄 높이를 배율 없는 값과 비교한다
      const name = inner.querySelector<HTMLElement>(".js-name");
      const staticLine = parseFloat(root.getPropertyValue("--seed-line-height-t2-static")) || 0;
      const scaled = !!name && staticLine > 0 && parseFloat(getComputedStyle(name).lineHeight) > staticLine * 1.05;
      const colW = cols[0].clientWidth - parseFloat(getComputedStyle(cols[0]).paddingLeft) * 2;
      // 재료 칸을 뺀 나머지 높이 (두 칸 중 큰 쪽)
      const rest = () =>
        Math.max(
          ...cols.map((c) => {
            const mat = c.querySelector<HTMLElement>(".js-material")!;
            const last = c.lastElementChild as HTMLElement;
            return last.offsetTop + last.offsetHeight - (mat.offsetTop + mat.offsetHeight);
          }),
        );
      const apply: Apply = (sel, prop, px) => inner.querySelectorAll<HTMLElement>(sel).forEach((n) => (n.style[prop] = `${px}px`));
      const H = el.clientHeight;
      const tiltPad = x("x2");
      const cellFor = (budget: number) => {
        // 인화 = 폭 1.07 + x2, 영수증 = 폭 1.32 (기울임 · 테이프를 넣은 바깥 상자)
        const print = Math.max(0, Math.min(colW * 0.88, (budget - x("x4")) / 1.07));
        const receipt = Math.max(0, Math.min(colW * 0.8, budget / 1.32, print * 0.82 || colW * 0.8));
        return { print, receipt, cell: Math.max(print * 1.07 + x("x4"), receipt * 1.32) };
      };
      el.removeAttribute("data-tight");
      el.removeAttribute("data-drop");
      sameHeads(inner);
      // 낮은 화면(30-1)에서는 그림 틀이 높이를 정한다 — 바닥을 두지 않고 들지 않는 만큼만 차례로 뺀다 (30-4 「낮은 화면」)
      if (el.closest("[data-low]")) {
        el.style.minHeight = "";
        fitLow(el, inner, rest, x, cellFor, tiltPad, apply);
        return;
      }
      let budget = H - rest() - tiltPad * 2;
      if (scaled && window.innerWidth < 390 && budget < x("x16") * 2) {
        el.setAttribute("data-tight", "");
        budget = H - rest() - tiltPad * 2;
      }
      const size = cellFor(Math.max(x("x14"), Math.min(budget, x("x16") * 3)));
      apply(".js-material > .js-print", "width", Math.floor(size.print));
      apply(".js-material > .js-receipt", "width", Math.floor(size.receipt));
      apply(".js-material", "height", Math.ceil(size.cell));
      // 그림 틀이 줄 수 있는 바닥 = 재료를 최소 크기로 둔 내용 높이
      el.style.minHeight = `${Math.ceil(rest() + x("x14") + tiltPad * 2)}px`;
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener(OB_FIT, measure);
    void document.fonts?.ready.then(measure);
    return () => {
      ro.disconnect();
      window.removeEventListener(OB_FIT, measure);
    };
  }, [sheet, flow, on]);
}

/** 두 머리글 칸을 더 높은 쪽에 맞춘다 — 아래 먹선 · 첫 줄이 두 열에서 같은 높이 (30-4 · fr-r5-01) */
function sameHeads(inner: HTMLElement) {
  const heads = Array.from(inner.querySelectorAll<HTMLElement>(".js-field__name"));
  heads.forEach((h) => (h.style.minHeight = ""));
  const max = Math.max(...heads.map((h) => h.offsetHeight));
  heads.forEach((h) => (h.style.minHeight = `${max}px`));
}

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="js-field">
    <Text textStyle="t3Bold" color="fg.neutral" className="copy js-field__name">
      {/* 가운뎃점은 앞말에 붙인다 — 줄 머리에 오지 않게 */}
      {label.replace(/ \u00B7/g, "\u00A0\u00B7")}
    </Text>
    <div>{children}</div>
  </div>
);
const Row = ({ children, kind }: { children: ReactNode; kind?: "pick" | "price" }) => <div className={`js-row${kind ? ` js-row--${kind}` : ""}`}>{children}</div>;
const V = ({ x, strong }: { x: string; strong?: boolean }) => (
  <Text textStyle={strong ? "t3Bold" : "t3Regular"} color="fg.neutral" className="tnum">
    {x}
  </Text>
);

function Inputs({ alt, testId, animate }: Omit<Props, "variant">) {
  const k = "screens.onboarding.page-2";
  const sheet = useRef<HTMLDivElement>(null);
  const flow = useRef<HTMLDivElement>(null);
  useMaterialSize(sheet, flow, true);
  const column = (name: string, result: string, material: ReactNode, rows: ReactNode) => (
    <div className="js-col">
      <div className="js-material">{material}</div>
      <Text textStyle="t2Medium" color="fg.neutralMuted" className="copy js-name">
        {name}
      </Text>
      <span className="js-arrow" aria-hidden />
      <Field label={result}>{rows}</Field>
    </div>
  );
  return (
    <div className="js js--inputs" role={alt ? "img" : undefined} aria-label={alt} data-testid={testId} data-animate={animate ? "" : undefined}>
      <div className="js-sheet" ref={sheet}>
        <div className="js-flow" ref={flow}>
          {column(
            t(`${k}.input-photo`),
            t(`${k}.input-photo-result`),
            <Print photo="fixture-food-deulgireum" tape className="js-print--tilt" />,
            <>
              {/* 후보 — 빈 동그라미 둘: 어느 쪽도 정해지지 않았다 */}
              <Row kind="pick">
                <i aria-hidden />
                <V x={sample("candidate-1")} />
              </Row>
              <Row kind="pick">
                <i aria-hidden />
                <V x={sample("candidate-2")} />
              </Row>
              <Row>
                <V x={sample("date")} strong />
              </Row>
            </>,
          )}
          {column(
            t(`${k}.input-receipt`),
            t(`${k}.input-receipt-result`),
            <Receipt />,
            <>
              <Row kind="price">
                <V x={sample("menu-1")} />
                <V x={sample("price-1")} />
              </Row>
              <Row kind="price">
                <V x={sample("menu-2")} />
                <V x={sample("price-2")} />
              </Row>
              <Row kind="price">
                <V x={sample("total-label")} strong />
                <V x={sample("total-price")} strong />
              </Row>
            </>,
          )}
        </div>
      </div>
    </div>
  );
}

/** 「기록장 한 장」 그림 — 음식 사진 · 영수증 · 기록 칸 (온보딩 2 · 3쪽 · 빈 홈). 눌리지 않는다 (design-rules 30절) */
export function JournalSheet({ variant, alt, testId, animate }: Props) {
  if (variant === "inputs") return <Inputs alt={alt} testId={testId} animate={animate} />;
  if (variant === "blank")
    return (
      <div className="js js--blank" role={alt ? "img" : undefined} aria-label={alt} data-testid={testId}>
        <div className="js-sheet">
          <div className="js-fit">
            <div className="js-compose">
              <Print photo="fixture-food-mandu" className="js-pile js-pile--1" />
              <Print photo="fixture-food-tteokbokki" className="js-pile js-pile--2" />
              <Print photo="fixture-food-gomtang" tape className="js-pile js-pile--3" />
              <Receipt className="js-compose__slip" />
            </div>
          </div>
        </div>
      </div>
    );
  return (
    <div className="js js--first" aria-hidden data-testid={testId}>
      <Print photo="fixture-food-deulgireum" tape className="js-print--tilt" />
      <Receipt />
    </div>
  );
}

import { svgs } from "../../../ui/icons.tsx";

const P = "/assets/photo/";
/** 앞(가운데) · 왼쪽 뒤 · 오른쪽 뒤 — 기존 fixture 사진 (새 파일 없음) */
const DEFAULT_PHOTOS = [`${P}fixture-food-gomtang.webp`, `${P}fixture-food-mandu.webp`, `${P}fixture-food-tteokbokki.webp`];

type Props = {
  /** fill: 남는 높이를 쓰는 그림 칸(온보딩 3쪽) · compact: 가로 전폭 · 높이 x16×2.5 고정(scan.default) */
  stage?: "fill" | "compact";
  photos?: string[];
  /** 호출 화면의 그림 이름 키 값 — 없으면 장식으로 숨긴다 */
  alt?: string;
};

/**
 * 「고른 사진 묶음」 그림 — 실제 음식 사진 셋이 겹치고(가운데 앞 · 양옆 뒤 ±6°) 오른쪽 아래 판 안에 체크가 얹힌다 (design-rules 24-2).
 * 사진 한 장 = 세로가 긴 3:4 · 너비 min(칸 폭 × 0.40, (칸 높이 − x8) ÷ 1.45). 체크 판은 틀 기준 오른쪽 · 아래 x8 에서 오른쪽 사진 모서리를 덮는다 (24-2). 눌리지 않는다.
 */
export function PickedPhotoBundle({ stage = "fill", photos = DEFAULT_PHOTOS, alt }: Props) {
  const [front, left, right] = photos;
  return (
    <div className={`onb-stage onb-stage--bundle onb-stage--${stage}`} data-testid="intro-visual" role={alt ? "img" : undefined} aria-label={alt} aria-hidden={alt ? undefined : true}>
      <img className="bundle__tile bundle__tile--left" src={left} alt={""} />
      <img className="bundle__tile bundle__tile--right" src={right} alt={""} />
      <img className="bundle__tile bundle__tile--front" src={front} alt={""} />
      <div className="onb-plate" aria-hidden>
        <span className="bundle__check">{svgs.check}</span>
      </div>
    </div>
  );
}

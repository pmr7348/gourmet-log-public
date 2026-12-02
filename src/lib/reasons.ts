import type { Rating, ReasonId } from "./types.ts";

/** 평가마다 고를 수 있는 이유 — 정해진 순서가 화면 순서다 (design-rules 16-1 · screens.json visit-detail) */
export const REASONS: Record<Rating, ReasonId[]> = {
  good: ["tasty", "value", "mood", "kind-staff", "revisit"],
  "so-so": ["so-so", "price-meh", "waited"],
  bad: ["taste-meh", "pricey", "long-wait", "unkind-staff"],
};

/** 그 평가에서 고를 수 있는 이유만, 정해진 순서로 — 저장값은 항상 지금 켜진 평가의 이유만이다 */
export function cleanReasons(rating: Rating | null | undefined, ids: readonly string[] | null | undefined): ReasonId[] {
  if (!rating || !ids) return [];
  return REASONS[rating].filter((id) => ids.includes(id));
}

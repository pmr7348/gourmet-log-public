import { Text, VStack } from "@seed-design/react";
import { PhotoSlot } from "../PhotoSlot/index.tsx";

type Props = {
  /** 식당 이름 — undecided 이면 흐린 「식당 미정」 안내 */
  place: string;
  placeKind?: "named" | "undecided";
  date: string;
  photo?: string;
  /** 그 식당 n번째가 2 이상일 때만 — 도장이 아니라 먹 글자 「n번째」 (26-2) */
  nthText?: string;
  /** 카드 하나의 읽기 이름 (예: 「8월 19일 을지면옥 방문 열기」) */
  label: string;
  onOpen: () => void;
  testId?: string;
};

/**
 * 사진첩 정리 끝 화면의 「찾은 방문」 한 줄 (design-rules 26-2) — [작은 사진 | 이름 · 날짜 | 「n번째」].
 * 도장 · 평가 · 요약 · chevron 없음. 줄 전체가 눌림 영역. 카드 사이 구분선은 목록(.found-list)이 그린다.
 */
export function FoundVisitCard({ place, placeKind = "named", date, photo, nthText, label, onOpen, testId = "found-card" }: Props) {
  return (
    <button type="button" className="press focusable found-card" data-testid={testId} data-has-nth={nthText ? "" : undefined} aria-label={label} onClick={onOpen}>
      <span className="found-card__photo" aria-hidden>
        <PhotoSlot src={photo} alt={""} ratio="1/1" width="var(--seed-dimension-x12)" radius="r1" />
      </span>
      <VStack gap="x1" style={{ minWidth: 0 }}>
        {placeKind === "named" ? (
          <Text textStyle="t5Bold" color="fg.neutral" maxLines={2} className="copy found-card__name" data-testid="found-place">
            {place}
          </Text>
        ) : (
          <Text textStyle="t5Regular" color="fg.neutralMuted" maxLines={2} className="copy found-card__name" data-place-kind="undecided" data-testid="found-place">
            {place}
          </Text>
        )}
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="nowrap tnum" data-testid="found-date">
          {date}
        </Text>
      </VStack>
      {nthText ? (
        <Text textStyle="t4Bold" color="fg.neutral" className="nowrap tnum" data-testid="found-nth">
          {nthText}
        </Text>
      ) : null}
    </button>
  );
}

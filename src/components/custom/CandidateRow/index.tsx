import { Badge, HStack, ProgressCircle, Skeleton, Text, VStack } from "@seed-design/react";
import { Ico, svgs } from "../../../ui/icons.tsx";

type Props = {
  name: string;
  category?: string;
  /** 거리 글자(「210m」 「1.5km」) — 없으면 거리 열 없이 이름부터 (위치를 모르거나 검색 결과) */
  distance?: string;
  /** 방문 수 문구(「2번 방문」) — 먹 보조색 글자. 0건이면 visitsNone 글자 */
  visitsLabel?: string;
  visitsNone?: string;
  /** 가장 가까운 줄 — 위치와 거리가 있을 때만 쓴다 (Q-018) */
  nearest?: boolean;
  nearestLabel?: string;
  /** 누른 행 — 눌림 면 + 진행 표시 (13-8) */
  busy?: boolean;
  /** 다른 행이 요청 중이면 눌러도 무시한다 (모양은 바꾸지 않는다) */
  locked?: boolean;
  onPress?: () => void;
  testId?: string;
  /** 주소 한 줄(도로명 우선) — 이름 열 셋째 줄. 없으면 줄 자체를 내지 않는다(빈 자리 · 값 없음 표시 없음) */
  address?: string;
  /** 주소 줄의 화면 읽기 이름표(content 의 place-address-label) */
  addressLabel?: string;
  /** 구분선을 본문 여백 안에서 그린다 (검색 결과 · 월 머리 선과 같은 길이) */
  inset?: boolean;
  /** receipt = 영수증 속 식당 후보 한 줄(20-15) — 이름 · 주소 각각 한 줄 말줄임 · 거리 · 방문 · 분류 · 도장 없음 · 줄 전폭 */
  variant?: "default" | "receipt";
  /** receipt 줄의 화면 읽기 이름(content 의 receipt-place-candidate-a11y) */
  ariaLabel?: string;
  /** receipt 뼈대 — 같은 줄 구조에서 글자 자리를 막대로 채운다(후보가 와도 아래 줄이 밀리지 않게 높이가 같다 · 눌리지 않음) */
  skeleton?: boolean;
};

/** 영수증 속 식당 후보 한 줄 (20-15 ②) — 이름 t5Bold · 주소 t3Regular 모두 한 줄 말줄임, › 앞까지 전폭, 줄 높이 최소 x16 */
function ReceiptCandidate({ name, address, onPress, testId, ariaLabel, busy, locked, skeleton }: Pick<Props, "name" | "address" | "onPress" | "testId" | "ariaLabel" | "busy" | "locked" | "skeleton">) {
  const ellipsis = { minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" } as const;
  const body = (
    <>
      <VStack gap="x1" flexGrow={1} align="stretch" style={{ minWidth: 0 }}>
        {skeleton ? (
          <>
            <Skeleton width="60%" height="lineHeight.t5" radius="8" />
            <Skeleton width="80%" height="lineHeight.t3" radius="8" />
          </>
        ) : (
          <>
            <Text textStyle="t5Bold" color="fg.neutral" data-testid="receipt-place-name" style={ellipsis}>
              {name}
            </Text>
            <Text textStyle="t3Regular" color="fg.neutralMuted" data-testid="place-address" style={ellipsis}>
              {address}
            </Text>
          </>
        )}
      </VStack>
      <span aria-hidden style={{ display: "flex", flexShrink: 0, width: "var(--seed-dimension-x5)", justifyContent: "center" }}>
        {skeleton ? null : busy ? (
          <ProgressCircle.Root tone="neutral" size="24">
            <ProgressCircle.Track />
            <ProgressCircle.Range />
          </ProgressCircle.Root>
        ) : (
          <Ico svg={svgs.chevron} size="x5" color="fg.neutralSubtle" />
        )}
      </span>
    </>
  );
  const box = { alignItems: "center", gap: "var(--seed-dimension-x3)", paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", paddingBlock: "var(--seed-dimension-x3)", minHeight: "var(--seed-dimension-x16)", borderBottom: "1px solid var(--seed-color-stroke-neutral-muted)" } as const;
  if (skeleton)
    return (
      <div aria-hidden style={{ display: "flex", boxSizing: "border-box", width: "100%", ...box }}>
        {body}
      </div>
    );
  return (
    <button
      type="button"
      className="press focusable"
      data-testid={testId}
      aria-label={ariaLabel}
      aria-disabled={locked || busy ? true : undefined}
      aria-busy={busy || undefined}
      onClick={locked || busy ? undefined : onPress}
      style={{ ...box, background: busy ? "var(--seed-color-bg-neutral-weak-pressed)" : undefined }}
    >
      {body}
    </button>
  );
}

/** 식당 후보 한 줄 — 거리 열(폭 x14)을 모든 줄 같은 자리에 두고, 식당명은 최대 두 줄(keep-all), 오른쪽에 지난 방문 글자 + 눌림 신호 › (13-8) */
export function CandidateRow({ name, category, distance, address, addressLabel, visitsLabel, visitsNone, nearest, nearestLabel, busy, locked, onPress, testId, inset, variant, ariaLabel, skeleton }: Props) {
  if (variant === "receipt") return <ReceiptCandidate name={name} address={address} onPress={onPress} testId={testId} ariaLabel={ariaLabel} busy={busy} locked={locked} skeleton={skeleton} />;
  // 주소 줄이 있으면 격자: 윗줄(거리 · 이름 열 · 방문)과 아랫줄(주소가 이름 시작선에서 › 앞까지 전폭). 없으면 지금의 한 줄 모양 그대로
  const grid = Boolean(address);
  const colList = [distance ? "var(--seed-dimension-x14)" : null, "minmax(0, 1fr)", visitsLabel || visitsNone ? "auto" : null, "var(--seed-dimension-x5)"].filter(Boolean);
  const cols = colList.join(" ");
  const nameCol = distance ? 2 : 1;
  const chevCol = colList.length; // › 열 — 주소는 그 앞까지
  return (
    <button
      type="button"
      className={`press focusable${inset ? " place-row" : ""}`}
      data-testid={testId}
      aria-disabled={locked || busy ? true : undefined}
      aria-busy={busy || undefined}
      onClick={locked || busy ? undefined : onPress}
      style={{ alignItems: "center", gap: "var(--seed-dimension-x3)", paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", paddingBlock: "var(--seed-dimension-x3)", minHeight: "var(--seed-dimension-x16)", borderBottom: inset ? undefined : "1px solid var(--seed-color-stroke-neutral-muted)", background: busy ? "var(--seed-color-bg-neutral-weak-pressed)" : undefined, ...(grid ? { display: "grid", gridTemplateColumns: cols, columnGap: "var(--seed-dimension-x3)", rowGap: "var(--seed-dimension-x1)", alignItems: "start" } : {}) }}
    >
      {distance ? (
        <HStack flexShrink={0} className="baseline" gap="x0_5" style={{ width: "var(--seed-dimension-x14)", ...(grid ? { gridRow: 1, gridColumn: 1 } : {}) }}>
          <Text textStyle={nearest ? "t8Bold" : "t6Bold"} color="fg.neutral" className="tnum nowrap">
            {distance}
          </Text>
        </HStack>
      ) : null}
      <VStack gap="x1" flexGrow={1} align="flex-start" style={{ minWidth: 0, ...(grid ? { gridRow: 1, gridColumn: nameCol } : {}) }}>
        {nearest && nearestLabel ? (
          <Badge variant="weak" tone="neutral" size="medium" className="nowrap">
            {nearestLabel}
          </Badge>
        ) : null}
        <Text textStyle="t5Bold" color="fg.neutral" maxLines={2} className="copy">
          {name}
        </Text>
        {category ? (
          <Text textStyle="t3Regular" color="fg.neutralMuted" maxLines={1}>
            {category}
          </Text>
        ) : null}
      </VStack>
      {visitsLabel || visitsNone ? (
        <Text textStyle={visitsLabel ? "t3Bold" : "t3Regular"} color="fg.neutralMuted" className="nowrap tnum" style={{ flexShrink: 0, ...(grid ? { gridRow: 1, gridColumn: nameCol + 1 } : {}) }}>
          {visitsLabel ?? visitsNone}
        </Text>
      ) : null}
      {address ? (
        <Text textStyle="t3Regular" color="fg.neutralMuted" aria-label={addressLabel} data-testid="place-address" style={{ gridRow: 2, gridColumn: `${nameCol} / ${chevCol}`, minWidth: 0, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
          {address}
        </Text>
      ) : null}
      <span aria-hidden style={{ display: "flex", flexShrink: 0, width: "var(--seed-dimension-x5)", justifyContent: "center", ...(grid ? { gridRow: "1 / span 2", gridColumn: chevCol, alignSelf: "center" } : {}) }}>
        {busy ? (
          <ProgressCircle.Root tone="neutral" size="24">
            <ProgressCircle.Track />
            <ProgressCircle.Range />
          </ProgressCircle.Root>
        ) : (
          <Ico svg={svgs.chevron} size="x5" color="fg.neutralSubtle" />
        )}
      </span>
    </button>
  );
}

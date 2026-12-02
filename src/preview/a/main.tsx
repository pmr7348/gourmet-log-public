// 시안용 임시 문구 — 버리는 코드다.
// 시안 A · 「기록장」: 글자가 주인공. 날짜·n번째 숫자로 리듬을 만드는 원장(저널) 타임라인.
// 종이 바탕 + 먹 글자 + 단일 강조색 인주 빨강(= 도장 · 확인 필요 두 곳). 얇은 선 아이콘, 먹 버튼(각진 모서리), 이중 괘선.
// 등록 확인은 기록장 한 장: 종이 위 인화(테 · 그림자 · 기울기) + 양식 칸(일시 · 위치) + 원장 줄 후보(거리 열 · 지난 방문 도장).
import { StrictMode } from "react";
import type { CSSProperties } from "react";
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "../brand.css";
import { ActionButton, Box, Callout, HStack, PrefixIcon, Text, VStack } from "@seed-design/react";
import { CANDIDATES, Ico, NoPhoto, Page, Photo, UPLOAD_PHOTO, VISITS, mkIcons, pastText, t } from "../shared";

const I = mkIcons(1.25); // 얇은 선
const hit = { minWidth: "var(--seed-dimension-x12)", minHeight: "var(--seed-dimension-x12)" } as const;
const rowMin = { minHeight: "var(--seed-dimension-x16)" } as const;
const gutterBottom = "calc(var(--seed-dimension-x4) + var(--seed-safe-area-bottom, 0px))";
const num: CSSProperties = { fontVariantNumeric: "tabular-nums" };
const inkLine = "var(--seed-color-fg-neutral)";
const softLine = "var(--seed-color-stroke-neutral-muted)";

/** 「n번째」 인주 도장 — 숫자는 링 안, 「번째」는 도장 바로 아래(같이 기울어짐). seal-a.svg 링 안지름 = 도장 지름의 2/3 */
function Seal({ nth }: { nth: string }) {
  const n = nth.replace("번째", "");
  return (
    <VStack align="center" flexShrink={0} role="img" aria-label={nth} style={{ width: "var(--seed-dimension-x12)", transform: "rotate(-8deg)" }}>
      <Box position="relative" style={{ width: "var(--seed-dimension-x12)", height: "var(--seed-dimension-x12)" }}>
        <img src="/assets/2d-graphic/icons/seal-a.svg" alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        <HStack position="absolute" align="center" justify="center" style={{ inset: 0 }}>
          <Text textStyle="t6Bold" color="fg.informative" style={{ lineHeight: 1, ...num }}>{n}</Text>
        </HStack>
      </Box>
      <Text textStyle="t2Bold" color="fg.informative" style={{ lineHeight: 1, whiteSpace: "nowrap" }}>번째</Text>
    </VStack>
  );
}

/** 지난 방문 도장 — 작은 인주 링 안에 횟수. 없으면 점선 빈 링 「처음」 */
function PastStamp({ n }: { n: number }) {
  const size = "var(--seed-dimension-x12)";
  if (n === 0) {
    return (
      <HStack flexShrink={0} align="center" justify="center" borderRadius="full" role="img" aria-label={pastText(0)} borderColor="fg.neutralSubtle" style={{ width: size, height: size, borderWidth: 1, borderStyle: "dashed", boxSizing: "border-box" }}>
        <Text textStyle="t2Medium" color="fg.neutralMuted" style={{ whiteSpace: "nowrap" }}>처음</Text>
      </HStack>
    );
  }
  return (
    <VStack flexShrink={0} align="center" justify="center" gap="x0_5" borderRadius="full" role="img" aria-label={pastText(n)} borderColor="fg.informative" background="bg.informativeWeak" style={{ width: size, height: size, borderWidth: 1.5, borderStyle: "solid", boxSizing: "border-box", transform: "rotate(-6deg)" }}>
      <HStack align="baseline" gap="x0_5"><Text textStyle="t6Bold" color="fg.informative" style={{ lineHeight: 1, ...num }}>{n}</Text><Text textStyle="t2Bold" color="fg.informative" style={{ lineHeight: 1 }}>번</Text></HStack>
    </VStack>
  );
}

/** 이중 괘선 — 원장 머리 아래 */
function DoubleRule() {
  return (
    <VStack gap="x0_5" aria-hidden>
      <Box background="fg.neutral" style={{ height: 1 }} />
      <Box background="fg.neutral" style={{ height: 1 }} />
    </VStack>
  );
}

function HomeA() {
  const months = [...new Set(VISITS.map((v) => v.month))];
  return (
    <Page
      bottom={
        <Box
          position="sticky"
          bottom={0}
          background="bg.layerDefault"
          paddingX="spacingX.globalGutter"
          paddingTop="x3"
          borderColor="fg.neutral"
          style={{ borderTopWidth: 3, borderTopStyle: "double", paddingBottom: gutterBottom }}
        >
          <ActionButton variant="neutralSolid" size="large" data-testid="upload-button" style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
            <PrefixIcon svg={I.Camera} />올리기
          </ActionButton>
        </Box>
      }
    >
      {/* 머리: 워드마크 lockup(아이콘 높이에 맞춰 크게) + 검색 */}
      <HStack justify="space-between" align="center" paddingX="spacingX.globalGutter" paddingTop="x2">
        <img src="/assets/2d-graphic/logo/lockup-a.svg" alt="먹었지" style={{ display: "block", height: "var(--seed-dimension-x9)", width: "auto" }} />
        <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label="검색" style={hit}>
          <Ico svg={I.Search} size="x5" color="fg.neutralMuted" />
        </ActionButton>
      </HStack>
      <VStack gap="x2" paddingX="spacingX.globalGutter" paddingTop="x3" paddingBottom="x4">
        <HStack justify="space-between" align="baseline">
          {t("기록함", "t8Bold")}
          <HStack gap="x1" align="baseline">
            <Text textStyle="t6Bold" color="fg.neutral" style={num}>11</Text>
            {t("건", "t3Regular", "fg.neutralMuted")}
          </HStack>
        </HStack>
        <DoubleRule />
      </VStack>

      <Box paddingX="spacingX.globalGutter" paddingBottom="x3">
        <Callout.Root tone="informative">
          <Callout.Content>
            <Callout.Title>확인 필요 1건</Callout.Title>
            <Callout.Description>식당을 못 찾았어요</Callout.Description>
          </Callout.Content>
          <Callout.Link style={{ whiteSpace: "nowrap" }}>정하기</Callout.Link>
        </Callout.Root>
      </Box>

      <HStack align="center" gap="x2" paddingX="spacingX.globalGutter" role="button" tabIndex={0} borderColor="stroke.neutralMuted" style={{ minHeight: "var(--seed-dimension-x12)", borderTopWidth: 1, borderBottomWidth: 1, borderTopStyle: "solid", borderBottomStyle: "solid" }}>
        <Ico svg={I.Pin} size="x5" color="fg.neutralMuted" />
        <Box flexGrow={1}>{t("근처에서 가본 곳", "t4Medium")}</Box>
        <Ico svg={I.Chevron} size="x4" color="fg.neutralSubtle" />
      </HStack>

      {months.map((m, mi) => (
        <VStack key={m} paddingTop={mi === 0 ? "x5" : "x6"} style={{ paddingBottom: mi === months.length - 1 ? "var(--seed-dimension-x6)" : 0 }}>
          {/* 월 머리: 글자 + 가는 선 */}
          <HStack gap="x3" align="center" paddingX="spacingX.globalGutter" paddingBottom="x1">
            {t(m, "t3Bold", "fg.neutralMuted", { style: num })}
            <Box flexGrow={1} background="stroke.neutralMuted" style={{ height: 1 }} />
          </HStack>
          {VISITS.filter((v) => v.month === m).map((v) => (
            <HStack key={v.id} gap="x3" align="center" paddingX="spacingX.globalGutter" role="button" tabIndex={0} style={rowMin}>
              <VStack align="center" flexShrink={0} style={{ width: "var(--seed-dimension-x8)" }}>
                <Text textStyle="t6Bold" color="fg.neutral" style={num}>{v.day}</Text>
                {t(v.dow, "t2Regular", "fg.neutralMuted")}
              </VStack>
              {/* 타임라인 레일: 가는 선 + 점. 재방문 강조는 도장 하나 — 점은 먹색 채움 */}
              <Box position="relative" flexShrink={0} alignSelf="stretch" style={{ width: "var(--seed-dimension-x3)" }} aria-hidden>
                <Box position="absolute" background="stroke.neutralMuted" style={{ top: 0, bottom: 0, left: "50%", width: 1 }} />
                <Box
                  position="absolute"
                  borderRadius="full"
                  background={v.nth ? "bg.neutralInverted" : "bg.layerDefault"}
                  borderColor={v.nth ? "bg.neutralInverted" : "fg.neutralSubtle"}
                  style={{ top: "50%", left: "50%", width: "var(--seed-dimension-x2_5)", height: "var(--seed-dimension-x2_5)", transform: "translate(-50%, -50%)", borderWidth: 1, borderStyle: "solid", boxSizing: "border-box" }}
                />
              </Box>
              <Box flexShrink={0} style={{ width: "var(--seed-dimension-x12)" }}>
                {v.photo ? <Photo src={v.photo} radius="r1" label={`${v.place} 사진`} /> : <NoPhoto brand="a" radius="r1" iconSize="var(--seed-dimension-x6)" />}
              </Box>
              <VStack gap="x1" flexGrow={1} style={{ minWidth: 0 }}>
                <Text textStyle="t5Bold" color="fg.neutral" maxLines={2}>{v.place}</Text>
                <Text textStyle="t3Regular" color="fg.neutralMuted" maxLines={1}>{v.line}</Text>
              </VStack>
              {v.nth ? <Seal nth={v.nth} /> : null}
            </HStack>
          ))}
        </VStack>
      ))}
    </Page>
  );
}

function ConfirmA() {
  const ruled = "repeating-linear-gradient(to bottom, transparent 0, transparent calc(var(--seed-dimension-x8) - 1px), var(--seed-color-stroke-neutral-muted) calc(var(--seed-dimension-x8) - 1px), var(--seed-color-stroke-neutral-muted) var(--seed-dimension-x8))";
  return (
    <Box background="bg.layerDefault" display="flex" flexDirection="column" style={{ minHeight: "100dvh" }}>
      <HStack align="center" gap="x1" paddingX="x2" paddingTop="x2" style={{ minHeight: "var(--seed-dimension-x14)" }}>
        <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label="뒤로" style={hit}>
          <Ico svg={I.Back} size="x6" />
        </ActionButton>
        {t("등록 확인", "t5Bold")}
      </HStack>

      {/* 괘선 종이 위에 붙인 인화 — 흰 테 · 아래 여백 · 그림자 · 살짝 기울기 · 테이프 */}
      <Box paddingX="spacingX.globalGutter" paddingTop="x6" paddingBottom="x6" style={{ backgroundImage: ruled }}>
        <Box
          position="relative"
          background="bg.layerFloating"
          borderColor="stroke.neutralMuted"
          style={{ padding: "var(--seed-dimension-x3) var(--seed-dimension-x3) var(--seed-dimension-x10)", borderWidth: 1, borderStyle: "solid", boxShadow: "var(--seed-shadow-s3)", transform: "rotate(-1.5deg)", boxSizing: "border-box" }}
        >
          <Box position="absolute" background="bg.informativeWeak" aria-hidden style={{ top: "calc(-1 * var(--seed-dimension-x2_5))", left: "50%", width: "var(--seed-dimension-x16)", height: "var(--seed-dimension-x5)", transform: "translateX(-50%) rotate(3deg)", opacity: 0.85 }} />
          <Photo src={UPLOAD_PHOTO} ratio="4/3" label="올린 사진" />
          <HStack position="absolute" justify="space-between" align="baseline" style={{ left: "var(--seed-dimension-x3)", right: "var(--seed-dimension-x3)", bottom: "var(--seed-dimension-x3)" }}>
            {t("12번째 기록", "t3Medium", "fg.neutralMuted", { style: num })}
            {t("8/20", "t3Regular", "fg.neutralSubtle", { style: num })}
          </HStack>
        </Box>
      </Box>

      {/* 양식 칸 — 일시 · 위치 */}
      <Box paddingX="spacingX.globalGutter" paddingTop="x4">
        <Box borderRadius="r1" borderColor="fg.neutral" style={{ borderWidth: 1, borderStyle: "solid", overflow: "hidden" }}>
          {[
            { k: "일시", v: "8월 20일 목요일 12:40" },
            { k: "위치", v: "서울 종로구 삼청동 근처" },
          ].map((r, i) => (
            <HStack key={r.k} align="stretch" style={{ borderTop: i ? `1px solid ${inkLine}` : undefined }}>
              <HStack align="center" justify="center" flexShrink={0} background="bg.neutralWeak" style={{ width: "var(--seed-dimension-x14)", borderRight: `1px solid ${inkLine}`, minHeight: "var(--seed-dimension-x12)" }}>
                {t(r.k, "t3Bold", "fg.neutralMuted")}
              </HStack>
              <HStack align="center" paddingX="x3" style={{ minWidth: 0 }}>
                <Text textStyle="t4Bold" color="fg.neutral" maxLines={1} style={num}>{r.v}</Text>
              </HStack>
            </HStack>
          ))}
        </Box>
      </Box>

      <VStack gap="x1" paddingX="spacingX.globalGutter" paddingTop="x6" paddingBottom="x3">
        {t("어느 식당에서 찍으셨어요?", "t7Bold")}
        {t("가까운 곳부터 적었어요. 맞는 곳을 눌러 도장을 찍어 주세요", "t3Regular", "fg.neutralMuted")}
      </VStack>

      {/* 원장 줄: 거리 열 · 식당 · 지난 방문 도장 */}
      <Box borderColor="fg.neutral" style={{ borderTopWidth: 1, borderTopStyle: "solid" }} />
      <HStack gap="x3" align="center" paddingX="spacingX.globalGutter" paddingY="x1_5" borderColor="stroke.neutralMuted" style={{ borderBottomWidth: 1, borderBottomStyle: "solid" }}>
        <Box flexShrink={0} style={{ width: "var(--seed-dimension-x14)" }}>{t("거리", "t2Medium", "fg.neutralMuted")}</Box>
        <Box flexGrow={1}>{t("식당", "t2Medium", "fg.neutralMuted")}</Box>
        <Box flexShrink={0} style={{ width: "var(--seed-dimension-x12)", textAlign: "center" }}>{t("지난 방문", "t1Medium", "fg.neutralMuted", { style: { whiteSpace: "nowrap" } })}</Box>
      </HStack>
      <VStack>
        {CANDIDATES.map((c, i) => (
          <HStack key={c.id} align="center" gap="x3" paddingX="spacingX.globalGutter" paddingY="x3" role="button" tabIndex={0} borderColor="stroke.neutralMuted" style={{ minHeight: "var(--seed-dimension-x16)", borderBottomWidth: 1, borderBottomStyle: "solid" }}>
            <HStack flexShrink={0} align="baseline" gap="x0_5" style={{ width: "var(--seed-dimension-x14)" }}>
              <Text textStyle="t7Bold" color="fg.neutral" style={num}>{c.distNum}</Text>
              {t("m", "t3Regular", "fg.neutralMuted")}
            </HStack>
            <VStack gap="x1" flexGrow={1} align="flex-start" style={{ minWidth: 0 }}>
              {i === 0 ? (
                <Box borderColor="fg.neutral" style={{ borderWidth: 1, borderStyle: "solid", paddingInline: "var(--seed-dimension-x1_5)", paddingBlock: "var(--seed-dimension-x0_5)" }}>
                  {t("가장 가까워요", "t2Bold")}
                </Box>
              ) : null}
              <Text textStyle="t5Bold" color="fg.neutral" maxLines={2}>{c.name}</Text>
              <Text textStyle="t3Regular" color="fg.neutralMuted" maxLines={1}>{c.cat}</Text>
            </VStack>
            <PastStamp n={c.past} />
          </HStack>
        ))}
      </VStack>
      <Box paddingX="spacingX.globalGutter" paddingTop="x4" style={{ paddingBottom: "calc(var(--seed-dimension-x6) + var(--seed-safe-area-bottom, 0px))" }}>
        <ActionButton variant="neutralOutline" size="medium" style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
          <PrefixIcon svg={I.Search} />다른 식당 찾기
        </ActionButton>
      </Box>
    </Box>
  );
}

const screen = new URLSearchParams(location.search).get("screen") ?? "home";
createRoot(document.getElementById("root")!).render(<StrictMode>{screen === "register-confirm" ? <ConfirmA /> : <HomeA />}</StrictMode>);

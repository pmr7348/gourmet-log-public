// 시안용 임시 문구 — 버리는 코드다.
// 시안 B · 「식탁 갤러리」: 사진이 주인공. 화면 폭 가득한 큰 실사 + 스크림 위 글자 오버레이, 사진 위에서 이름 곁에 크게 보이는 「n번째 방문」.
// SEED 다크 모드(깊은 바탕) + 따뜻한 강조색(brand). 굵은 선 아이콘 · 큰 디스플레이 글자 · 떠 있는 「올리기」 알약.
// 등록 확인은 사진을 화면 위에 크게 깔고, 아래 시트에서 후보 3개를 고른다.
import { StrictMode } from "react";
import type { ReactNode } from "react";
import { createRoot } from "react-dom/client";
import "@seed-design/css/all.css";
import "../brand.css";
import { ActionButton, Box, Chip, HStack, PrefixIcon, Text, VStack } from "@seed-design/react";
import { CANDIDATES, Ico, NoPhoto, Photo, UPLOAD_PHOTO, VISITS, mkIcons, pastText, t } from "../shared";
import type { Visit } from "../shared";

const I = mkIcons(2.5); // 굵은 선
const hit = { minWidth: "var(--seed-dimension-x12)", minHeight: "var(--seed-dimension-x12)" } as const;
const rowMin = { minHeight: "calc(var(--seed-dimension-x16) + var(--seed-dimension-x2))" } as const;
const scrim = "linear-gradient(to top, var(--seed-color-palette-static-black-alpha-900) 0%, var(--seed-color-palette-static-black-alpha-800) 38%, var(--seed-color-palette-static-black-alpha-300) 68%, transparent 100%)";
const scrimSmall = "linear-gradient(to top, var(--seed-color-palette-static-black-alpha-900) 0%, var(--seed-color-palette-static-black-alpha-900) 30%, var(--seed-color-palette-static-black-alpha-700) 55%, var(--seed-color-palette-static-black-alpha-300) 80%, transparent 100%)";

/** 사진 위 글자 오버레이 카드. 스크림이 글자 대비를 보장한다 — 작은 카드는 더 높고 진하게 깐다. */
function Shot({ v, size, ratio, radius }: { v: Visit; size: "hero" | "half"; ratio: string; radius?: string }) {
  const hero = size === "hero";
  const nthNum = v.nth?.replace("번째", "");
  return (
    <Box position="relative" overflow="hidden" borderRadius={radius as never} role="button" tabIndex={0} width="full">
      {v.photo ? <Photo src={v.photo} ratio={ratio} label={`${v.place} 사진`} /> : <NoPhoto brand="b" ratio={ratio} iconSize={hero ? "var(--seed-dimension-x12)" : "var(--seed-dimension-x10)"} style={{ paddingBottom: "var(--seed-dimension-x10)" }} />}
      <Box position="absolute" style={{ inset: 0, background: hero ? scrim : scrimSmall }} aria-hidden />
      <VStack
        position="absolute"
        gap="x1"
        style={{ left: 0, right: 0, bottom: 0, padding: hero ? "var(--seed-dimension-x4) var(--seed-dimension-spacing-x-global-gutter)" : "var(--seed-dimension-x3)" }}
      >
        {nthNum ? (
          <HStack gap="x1" align="baseline" role="img" aria-label={`${v.nth} 방문`}>
            <Text textStyle={hero ? "t10Bold" : "t7Bold"} color="fg.brand" style={{ lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{nthNum}</Text>
            <Text textStyle={hero ? "t6Bold" : "t4Bold"} color="fg.brand" style={{ whiteSpace: "nowrap" }}>번째 방문</Text>
          </HStack>
        ) : null}
        <Text textStyle={hero ? "t9Bold" : "t5Bold"} color="fg.neutral" maxLines={hero ? 2 : 1}>{v.place}</Text>
        <Text textStyle={hero ? "t5Medium" : "t3Medium"} color="fg.neutral" maxLines={1}>
          {`${v.month.replace("2026년 ", "")} ${v.day}일 ${v.dow} · ${v.line}`}
        </Text>
      </VStack>
    </Box>
  );
}

/** 화면 높이에 맞춘 틀 — 목록만 안에서 스크롤, 「올리기」는 목록 위에 떠 있는 알약 (갤러리의 별도 진입) */
function Shell({ children, floating }: { children: ReactNode; floating: ReactNode }) {
  return (
    <Box background="bg.layerDefault" position="relative" style={{ height: "100dvh", overflow: "hidden" }}>
      <Box display="flex" flexDirection="column" style={{ height: "100%", overflowY: "auto" }}>{children}</Box>
      <Box position="absolute" style={{ right: "var(--seed-dimension-spacing-x-global-gutter)", bottom: "calc(var(--seed-dimension-x5) + var(--seed-safe-area-bottom, 0px))" }}>{floating}</Box>
    </Box>
  );
}

function HomeB() {
  const [v1, v2, v3, v4, v5, v6] = VISITS;
  return (
    <Shell
      floating={
        <ActionButton variant="neutralSolid" size="large" data-testid="upload-button" style={{ borderRadius: "var(--seed-radius-full)", boxShadow: "var(--seed-shadow-s3)" }}>
          <PrefixIcon svg={I.Plus} />올리기
        </ActionButton>
      }
    >
      <HStack justify="space-between" align="center" paddingX="spacingX.globalGutter" paddingTop="x4" paddingBottom="x2">
        <HStack gap="x2" align="center">
          <img src="/assets/2d-graphic/logo/mark-b.svg" alt="먹었지" style={{ display: "block", width: "var(--seed-dimension-x9)", height: "var(--seed-dimension-x9)" }} />
          {t("기록함", "t10Bold")}
        </HStack>
        <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label="검색" style={hit}>
          <Ico svg={I.Search} size="x6" />
        </ActionButton>
      </HStack>

      <HStack gap="spacingX.betweenChips" paddingX="spacingX.globalGutter" paddingBottom="x4">
        {/* 상태 알림: 놋쇠 연한 면 + 각진 모서리 (누르는 칩이 아니다) */}
        <HStack gap="x1_5" align="center" background="bg.brandWeak" borderRadius="r2" style={{ minHeight: "var(--seed-dimension-x8)", paddingInline: "var(--seed-dimension-x3)" }}>
          <Box borderRadius="full" background="bg.brandSolid" style={{ width: "var(--seed-dimension-x2)", height: "var(--seed-dimension-x2)" }} aria-hidden />
          {t("확인 필요 1건", "t3Bold", "fg.brand", { style: { whiteSpace: "nowrap" } })}
        </HStack>
        {/* 이동: 테두리 알약 + 꺾쇠 */}
        <Chip.Root variant="outlineWeak" size="medium">
          <Chip.PrefixIcon><Ico svg={I.Pin} size="x4" /></Chip.PrefixIcon>
          <Chip.Label>근처에서 가본 곳</Chip.Label>
          <Chip.SuffixIcon><Ico svg={I.Chevron} size="x4" /></Chip.SuffixIcon>
        </Chip.Root>
      </HStack>

      {/* 큰 컷(화면 폭 가득) → 둘씩 → 와이드 → 둘씩 */}
      <VStack gap="x3" style={{ paddingBottom: "calc(var(--seed-dimension-x16) + var(--seed-dimension-x10))" }}>
        <Shot v={v1} size="hero" ratio="1/1" />
        <HStack gap="x3" paddingX="spacingX.globalGutter" align="stretch">
          <Box flexGrow={1} style={{ flexBasis: 0, minWidth: 0 }}><Shot v={v2} size="half" ratio="1/1" radius="r4" /></Box>
          <Box flexGrow={1} style={{ flexBasis: 0, minWidth: 0 }}><Shot v={v3} size="half" ratio="1/1" radius="r4" /></Box>
        </HStack>
        <Box paddingX="spacingX.globalGutter"><Shot v={v4} size="half" ratio="2/1" radius="r4" /></Box>
        <HStack gap="x3" paddingX="spacingX.globalGutter" align="stretch">
          <Box flexGrow={1} style={{ flexBasis: 0, minWidth: 0 }}><Shot v={v5} size="half" ratio="1/1" radius="r4" /></Box>
          <Box flexGrow={1} style={{ flexBasis: 0, minWidth: 0 }}><Shot v={v6} size="half" ratio="1/1" radius="r4" /></Box>
        </HStack>
      </VStack>
    </Shell>
  );
}

function ConfirmB() {
  return (
    <Box background="bg.layerDefault" display="flex" flexDirection="column" style={{ minHeight: "100dvh", position: "relative" }}>
      <Box position="relative">
        <Photo src={UPLOAD_PHOTO} ratio="4/5" label="올린 사진" />
        <Box position="absolute" style={{ inset: 0, background: "linear-gradient(to bottom, var(--seed-color-palette-static-black-alpha-700) 0%, transparent 28%, transparent 50%, var(--seed-color-palette-static-black-alpha-900) 100%)" }} aria-hidden />
        <HStack position="absolute" justify="space-between" align="center" paddingX="x2" style={{ top: "calc(var(--seed-dimension-x3) + var(--seed-safe-area-top, 0px))", left: 0, right: 0 }}>
          <Box borderRadius="full" style={{ background: "var(--seed-color-palette-static-black-alpha-600)" }}>
            <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label="뒤로" style={hit}>
              <Ico svg={I.Back} size="x6" />
            </ActionButton>
          </Box>
          <Box />
        </HStack>
        <VStack position="absolute" gap="x1" style={{ left: "var(--seed-dimension-spacing-x-global-gutter)", bottom: "calc(var(--seed-dimension-x10) + var(--seed-dimension-x2))" }}>
          {t("8월 20일 목요일 12:40", "t8Bold", "fg.neutral")}
          <HStack gap="x1_5" align="center">
            <Ico svg={I.Pin} size="x4" />
            {t("서울 종로구 삼청동 근처", "t4Medium", "fg.neutral")}
          </HStack>
        </VStack>
      </Box>

      <Box
        background="bg.layerDefault"
        paddingX="spacingX.globalGutter"
        flexGrow={1}
        position="relative"
        style={{
          marginTop: "calc(-1 * var(--seed-dimension-x6))",
          borderTopLeftRadius: "var(--seed-radius-r6)",
          borderTopRightRadius: "var(--seed-radius-r6)",
          paddingBottom: "calc(var(--seed-dimension-x6) + var(--seed-safe-area-bottom, 0px))",
        }}
      >
        <Box display="flex" justifyContent="center" paddingTop="x3" paddingBottom="x4">
          <Box background="bg.neutralWeakPressed" borderRadius="full" style={{ width: "var(--seed-dimension-x10)", height: "var(--seed-dimension-x1)" }} />
        </Box>
        <Box paddingBottom="x4">{t("어느 식당에서 찍으셨어요?", "t8Bold")}</Box>
        <VStack gap="x2">
          {CANDIDATES.map((c, i) => (
            <HStack key={c.id} gap="x3" align="center" background="bg.neutralWeak" borderRadius="r4" paddingX="x4" paddingY="x3" role="button" tabIndex={0} style={rowMin}>
              <VStack gap="x1" flexGrow={1} align="flex-start" style={{ minWidth: 0 }}>
                {i === 0 ? t("가장 가까워요", "t2Bold", "fg.brand") : null}
                <Text textStyle="t5Bold" color="fg.neutral" maxLines={2}>{c.name}</Text>
                <Text textStyle="t3Regular" color="fg.neutralMuted" maxLines={1}>{`${c.cat} · ${pastText(c.past)}`}</Text>
              </VStack>
              <Box flexShrink={0}>{t(c.dist, "t6Bold", "fg.neutral", { style: { whiteSpace: "nowrap" } })}</Box>
            </HStack>
          ))}
        </VStack>
        <Box display="flex" justifyContent="center" paddingTop="x3">
          <ActionButton variant="ghost" size="medium">
            <PrefixIcon svg={I.Search} />다른 식당 찾기
          </ActionButton>
        </Box>
      </Box>
    </Box>
  );
}

const screen = new URLSearchParams(location.search).get("screen") ?? "home";
createRoot(document.getElementById("root")!).render(<StrictMode>{screen === "register-confirm" ? <ConfirmB /> : <HomeB />}</StrictMode>);

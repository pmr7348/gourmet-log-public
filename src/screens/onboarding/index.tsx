import { crossfade } from "../../lib/crossfade.ts";
import { ActionButton, Box, Callout, HStack, ImageFrame, Text, VStack } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import { PageDots } from "../../components/custom/PageDots/index.tsx";
import { SealStamp } from "../../components/custom/SealStamp/index.tsx";
import { t, tOpt } from "../../lib/content.ts";
import { goBackTo, navigate } from "../../lib/router.tsx";
import { pickFiles, preparePicked, setPending } from "../../lib/upload.ts";
import { ArtChain } from "../../ui/Art.tsx";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { useInit } from "../../ui/lists.tsx";

type Init = { page?: number; denied?: boolean };

const P = "/assets/photo/";
const STATE_KEYS = ["default", "page-2", "page-3"] as const;

export default function Onboarding() {
  const init = useInit<Init>("onboarding");
  if (!init) return null;
  return <Body init={init} />;
}

function Body({ init }: { init: Init }) {
  // 소개 장은 주소 ?page=N 에 replace 로 싣는다 — 사진 정리에서 돌아오면 그 장이 열린다 (Q-045)
  const urlPage = Number(new URLSearchParams(window.location.search).get("page") ?? "0");
  const [page, setPageRaw] = useState(init.page ?? (urlPage >= 0 && urlPage <= 2 ? urlPage : 0));
  const setPage = (n: number) => {
    crossfade(() => setPageRaw(n), "page");
    const url = new URL(window.location.href);
    url.searchParams.set("page", String(n));
    window.history.replaceState(window.history.state, "", url.pathname + url.search);
  };
  // 설정의 「서비스 소개 다시 보기」로 연 소개는 건너뛰면 설정으로 돌아온다 (이력은 대체 — 뒤로 가도 소개로 돌아오지 않는다)
  const fromSettings = new URLSearchParams(window.location.search).get("from") === "settings";
  // 이력에 설정 칸이 있으면 거기까지 돌아가고(소개가 이력에 남지 않는다), 없으면 설정을 replace 로 연다 (flows 화면 이력 규칙 · rv-q42)
  const goHome = () => (fromSettings ? goBackTo((l) => l.screen === "settings", "/settings") : void navigate("/home", { replace: true }));

  // 사진 고르기 — 고르기 창을 닫으면(취소) 이 장에 그대로 머문다. 한 장이면 식당을 정하는 등록 확인으로, 두 장 이상이면 사진첩 정리로 (F1 · Q-093)
  const pickPhotos = async () => {
    const files = await pickFiles(true);
    if (files.length === 0) return;
    const items = await preparePicked(files);
    setPending(items);
    void navigate(items.length === 1 ? "/register-confirm" : "/scan");
  };

  if (init.denied) {
    const k = "screens.onboarding.permission-denied";
    return (
      <Frame>
        <Gutter style={{ flex: 1, display: "flex", flexDirection: "column" }}>
          <VStack align="center" justify="center" gap="x6" style={{ flex: 1, paddingBlock: "var(--seed-dimension-x12)" }}>
            <ArtChain srcs={["/assets/2d-graphic/illustrations/onboarding-denied-photo-into-book.svg", "/assets/2d-graphic/illustrations/scan-photos-a.svg"]} alt={t(`${k}.intro-visual-alt`)} style={{ display: "block", width: "calc(var(--seed-dimension-x16) * 3.5)", height: "auto" }} />
            <VStack gap="x3" align="stretch" style={{ width: "100%" }}>
              <Text textStyle="t7Bold" color="fg.neutral" className="copy">
                {t(`${k}.denied-title`)}
              </Text>
              <Callout.Root tone="neutral" data-testid="denied-note" style={{ borderRadius: "var(--seed-radius-r3)" }}>
                <Callout.Content>
                  <Callout.Description className="copy">
                    <Sentences text={t(`${k}.denied-note`)} />
                  </Callout.Description>
                </Callout.Content>
              </Callout.Root>
            </VStack>
          </VStack>
          <div style={{ paddingBottom: "calc(var(--seed-dimension-spacing-y-screen-bottom) + var(--seed-safe-area-bottom, 0px))" }}>
            <VStack gap="x2">
              <ActionButton variant="brandSolid" size="large" data-testid="go-home" onClick={goHome} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
                {t(`${k}.go-home`)}
              </ActionButton>
              {/* 앱 기준 — 웹에서는 이 화면에 닿지 않는다. 앱 출시 때 기기 설정 열기를 연결한다 (Q-052) */}
              <ActionButton variant="ghost" size="medium" data-testid="open-photo-settings" style={{ width: "100%", minHeight: "var(--seed-dimension-x12)" }}>
                {t(`${k}.open-photo-settings`)}
              </ActionButton>
            </VStack>
          </div>
        </Gutter>
      </Frame>
    );
  }

  const k = `screens.onboarding.${STATE_KEYS[page]}`;
  const last = page === 2;
  return (
    <OnboardingPages page={page} setPage={setPage} k={k} last={last} goHome={goHome} pickPhotos={pickPhotos} />
  );
}

/** 세 장 그림은 처음 열 때 미리 받아 둔다 — 다음 쪽이 빈칸 · 반쪽으로 뜨지 않게 (6-12 · Q2-010) */
const PRELOAD = [`${P}fixture-food-deulgireum.webp`, `${P}fixture-food-naengmyeon.webp`, "/assets/2d-graphic/illustrations/onboarding-page3-picked-photos-scanline.svg"];

function OnboardingPages({ page, setPage, k, last, goHome, pickPhotos }: { page: number; setPage: (n: number) => void; k: string; last: boolean; goHome: () => void; pickPhotos: () => Promise<void> }) {
  useEffect(() => {
    PRELOAD.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);
  const first = useRef(true);
  useEffect(() => {
    first.current = false;
  }, []);
  return (
    <Frame>
      <HStack justify="flex-end" paddingX="x2" paddingTop="x2" style={{ minHeight: "var(--seed-dimension-x14)" }}>
        <ActionButton variant="ghost" size="small" data-testid="skip-button" onClick={goHome} style={{ minHeight: "var(--seed-dimension-x12)", minWidth: "var(--seed-dimension-x12)" }}>
          <span style={{ color: "var(--seed-color-fg-neutral-muted)" }}>{t(`${k}.skip-button`)}</span>
        </ActionButton>
      </HStack>

      {/* 쪽이 바뀌면 새 쪽이 오른쪽에서 x6 들어오며 나타난다 (d5 · 첫 쪽은 그대로) */}
      <Gutter key={page} className={first.current ? undefined : "page-in"} style={{ flex: 1, display: "flex", flexDirection: "column", gap: "var(--seed-dimension-x6)", paddingTop: "var(--seed-dimension-x2)" }}>
        {page === 0 ? (
          <Visual src={`${P}fixture-food-deulgireum.webp`} alt={tOpt(`${k}.intro-visual-alt`) ?? ""}>
            <Stamp label={t("common.nth.ordinal", { n: 3 })} />
          </Visual>
        ) : null}
        {page === 1 ? (
          <Visual src={`${P}fixture-food-naengmyeon.webp`} alt={tOpt(`${k}.intro-visual-alt`) ?? ""}>
            <Stamp label={t("common.visits.count", { n: 3 })} />
          </Visual>
        ) : null}
        {/* 세 장 모두 같은 4:3 액자 — 그림 → 제목 → 설명 → (3장) 안심 상자 (Q-050 · Q-051) */}
        {last ? (
          <Visual src="/assets/2d-graphic/illustrations/onboarding-page3-picked-photos-scanline.svg" alt={t(`${k}.intro-visual-alt`)} />
        ) : null}

        <VStack gap="x3">
          <Text textStyle="t7Bold" color="fg.neutral" className="copy" data-testid="intro-title">
            {t(`${k}.intro-title`)}
          </Text>
          {last ? (
            <>
              <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy">
                <Sentences text={t(`${k}.permission-purpose`)} />
              </Text>
              <Callout.Root tone="neutral" data-testid="permission-note" style={{ borderRadius: "var(--seed-radius-r3)" }}>
                <Callout.Content>
                  <Callout.Description className="copy">
                    <Sentences text={t(`${k}.permission-note`)} />
                  </Callout.Description>
                </Callout.Content>
              </Callout.Root>
            </>
          ) : (
            <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy">
              <Sentences text={t(`${k}.intro-body`)} />
            </Text>
          )}
        </VStack>
      </Gutter>

      <Gutter style={{ paddingTop: "var(--seed-dimension-x6)", paddingBottom: "calc(var(--seed-dimension-spacing-y-screen-bottom) + var(--seed-safe-area-bottom, 0px))" }}>
        <VStack gap="x5" align="center">
          <PageDots index={page} label={t(`${k}.page-dots`)} />
          <VStack gap="x2" align="stretch" style={{ width: "100%" }}>
            {last ? (
              <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="pick-hint" style={{ textAlign: "center" }}>
                {t(`${k}.pick-hint`)}
              </Text>
            ) : null}
            <ActionButton
              variant="brandSolid"
              size="large"
              data-testid={last ? "start-photo-pick" : "next-button"}
              onClick={() => (last ? void pickPhotos() : setPage(page + 1))}
              style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}
            >
              {last ? t(`${k}.start-photo-pick`) : t(`${k}.next-button`)}
            </ActionButton>
          </VStack>
        </VStack>
      </Gutter>
    </Frame>
  );
}

function Visual({ src, alt, children }: { src: string; alt: string; children?: React.ReactNode }) {
  return (
    <Box position="relative" data-testid="intro-visual">
      <ImageFrame ratio={4 / 3} src={src} alt={alt} loading="eager" style={{ borderRadius: "var(--seed-radius-r4)", overflow: "hidden" }} />
      {children}
    </Box>
  );
}

function Stamp({ label }: { label: string }) {
  return (
    <Box position="absolute" style={{ right: "var(--seed-dimension-x4)", bottom: "var(--seed-dimension-x4)", padding: "var(--seed-dimension-x2)", borderRadius: "var(--seed-radius-r3)", background: "var(--seed-color-bg-layer-default)", boxShadow: "var(--seed-shadow-s2)" }}>
      <SealStamp label={label} size="x16" />
    </Box>
  );
}

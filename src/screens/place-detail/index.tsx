import { ActionButton, Badge, BottomSheet, Callout, HStack, PrefixIcon, Skeleton, Text, VStack } from "@seed-design/react";
import { useEffect, useState } from "react";
import { PhotoSlot } from "../../components/custom/PhotoSlot/index.tsx";
import { ShareCard } from "../../components/custom/ShareCard/index.tsx";
import { IS_APP, t, tOpt } from "../../lib/content.ts";
import { fmtMonthDay } from "../../lib/format.ts";
import { goBack, navigate } from "../../lib/router.tsx";
import { pickFiles, preparePicked } from "../../lib/upload.ts";
import { SheetClose } from "../../ui/SheetClose.tsx";
import { canShareFile, renderShareCard, saveBlob } from "../../lib/shareImage.ts";
import type { PlaceView, VisitView } from "../../lib/types.ts";
import { useRemote } from "../../lib/useApi.ts";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { svgs } from "../../ui/icons.tsx";
import { showResultToast } from "../../ui/ResultToast.tsx";
import { EmptyState, SkeletonVisitMonths } from "../../ui/States.tsx";
import { VisitMonths, useInit } from "../../ui/lists.tsx";

type Init = { share?: "fallback"; arrival?: string; /** 시안 주소에서만 — 강조를 켠 채로 둔다 */ arrivalHold?: boolean };
type Body = { place: PlaceView; visits: VisitView[]; menus: { name: string; count: number }[] };
const k = "screens.place-detail";
const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;

export default function PlaceDetail({ id }: { id?: string }) {
  const init = useInit<Init>("place-detail");
  if (!init) return null;
  return <Inner id={id} init={init} />;
}

function Inner({ id, init }: { id?: string; init: Init }) {
  const data = useRemote<Body>(`/api/places/${id ?? "default"}`);
  // 알림이 가리킨 방문 — 알림으로 열면 주소의 ?arrival= · 시안 주소는 응답(init)이 정한다. 지워진 방문이면 강조 없이 열린다 (pc-237)
  const arrival = init.arrival ?? new URLSearchParams(window.location.search).get("arrival") ?? undefined;
  const arrivalShown = data.status === "ready" && arrival !== undefined && data.data.visits.some((v) => v.id === arrival) ? arrival : undefined;
  useEffect(() => {
    if (!arrivalShown) return;
    // 줄이 상단 바 아래 ~ 하단 바 위에 온전히 보이면 움직이지 않고, 가려지면 보이는 영역의 세로 가운데로 즉시 옮긴다 (29-12)
    const el = document.querySelector(`[data-testid="history-${arrivalShown}"]`);
    if (!el) return;
    const bar = document.querySelector(".screen-top-bar")?.getBoundingClientRect().bottom ?? 0;
    const foot = document.querySelector(".bottom-bar")?.getBoundingClientRect().top ?? window.innerHeight;
    const r = el.getBoundingClientRect();
    if (r.top >= bar && r.bottom <= foot) return;
    const delta = r.top + r.height / 2 - (bar + foot) / 2;
    // 하단 바가 있는 화면은 본문 칸(.app-frame__body)이 스크롤한다
    const scroller = el.closest(".app-frame__body");
    if (scroller) scroller.scrollBy({ top: delta, behavior: "instant" });
    else window.scrollBy({ top: delta, behavior: "instant" });
  }, [arrivalShown]);
  const [sheet, setSheet] = useState(false);
  const [fallback, setFallback] = useState(init.share === "fallback");
  const [busy, setBusy] = useState(false);
  const [photoEl, setPhotoEl] = useState<HTMLElement | null>(null);
  const [nameEl, setNameEl] = useState<HTMLElement | null>(null);
  // 공유 카드에 쓸 사진 — 식당에 사진이 없을 때 시트에서 고른 한 장 (rv-q10)
  const [shot, setShot] = useState<string | undefined>(undefined);

  if (data.status === "loading")
    return (
      <Frame
        bottom={
          <div className="bottom-bar" aria-hidden>
            <Skeleton width="100%" height="x13" radius="8" />
          </div>
        }
      >
        <ScreenTopBar variant="photo-detail" backLabel={t(`${k}.loading.back-button`)} />
        {/* 뼈대는 실제 화면과 같은 자리 · 같은 순서: 사진(맨 위에서 시작 · 4:3, 360 에서 16:10) → 이름 → 메타 → 지도 링크 → 메뉴 칩 줄 → 이력 · 하단 「한 장으로 공유하기」 바 (글 줄 없음 · aria-label 로만 · rv-r2-20) */}
        <div className="photo-responsive" style={{ width: "100%", aspectRatio: "4 / 3" }}>
          <Skeleton width="100%" height="100%" radius="0" />
        </div>
        <div role="status" aria-busy="true" aria-label={t(`${k}.loading.loading-text`)}>
          <VStack gap="x2" paddingX="spacingX.globalGutter" style={{ paddingTop: "var(--seed-dimension-x5)" }}>
            <Skeleton width="calc(var(--seed-dimension-x16) * 3.5)" height="x8" radius="8" />
            <Skeleton width="calc(var(--seed-dimension-x16) * 3)" height="x4" radius="8" />
            <HStack align="center" style={{ minHeight: "var(--seed-dimension-x12)", marginBottom: "calc(var(--seed-dimension-x3) * -1)" }}>
              <Skeleton width="calc(var(--seed-dimension-x16) * 2)" height="x4" radius="8" />
            </HStack>
          </VStack>
          <VStack gap="x3" paddingX="spacingX.globalGutter" style={{ paddingTop: "var(--seed-dimension-x12)" }}>
            <Skeleton width="x16" height="x5" radius="8" />
            <HStack gap="x2">
              {[0, 1, 2].map((i) => (
                <Skeleton key={i} width="calc(var(--seed-dimension-x16) * 1.5)" height="x8" radius="full" />
              ))}
            </HStack>
          </VStack>
          <VStack gap="x3" style={{ paddingTop: "var(--seed-dimension-x12)" }}>
            <Gutter>
              <Skeleton width="calc(var(--seed-dimension-x16) * 1.5)" height="x5" radius="8" />
            </Gutter>
            <SkeletonVisitMonths rows={2} groups={[2]} />
          </VStack>
        </div>
      </Frame>
    );

  if (data.status !== "ready")
    return (
      <Frame>
        <ScreenTopBar variant="plain" backLabel={t(`${k}.empty.back-button`)} />
        <EmptyState
          art="empty-records"
          image="illustrations/place-detail-empty-plate-receipt-scrap.svg"
          title={t(`${k}.empty.empty-title`)}
          body={t(`${k}.empty.empty-body`)}
          action={
            <ActionButton variant="brandSolid" size="large" data-testid="go-home" onClick={() => void navigate("/home", { replace: true })} style={btn}>
              {t(`${k}.empty.go-home`)}
            </ActionButton>
          }
        />
      </Frame>
    );

  const { place, visits, menus } = data.data;
  const card = (
    <ShareCard
      testId="share-card"
      place={place.name}
      visitsLabel={t(`${k}.default.share-card-visits`, { n: place.visits })}
      menus={menus.slice(0, 4).map((m) => m.name)}
      rating={place.rating ? t(`${k}.default.share-card-rating`, { rating: t(`screens.visit-detail.default.rating-${place.rating}`) }) : undefined}
      lastLabel={place.lastAt ? t(`${k}.default.share-card-last`, { date: fmtMonthDay(place.lastAt) }) : undefined}
      photo={place.photo ?? shot}
      brandName={t("screens.revisit-notification.default.app-name")}
    />
  );

  // 카드 그림 파일 만들기 — 화면의 카드와 같은 구성 (Q-003)
  const makeImage = () =>
    renderShareCard({
      place: place.name,
      visitsLabel: t(`${k}.default.share-card-visits`, { n: place.visits }),
      menus: menus.slice(0, 4).map((m) => m.name),
      metaLine: [place.lastAt ? t(`${k}.default.share-card-last`, { date: fmtMonthDay(place.lastAt) }) : "", place.rating ? t(`${k}.default.share-card-rating`, { rating: t(`screens.visit-detail.default.rating-${place.rating}`) }) : ""].filter(Boolean).join(" \u00B7 "),
      photo: place.photo ?? shot,
      brandName: t("screens.revisit-notification.default.app-name"),
    });

  const pickShot = async () => {
    const files = await pickFiles(false);
    if (!files.length) return;
    const [p] = await preparePicked(files);
    if (p?.photo) setShot(p.photo);
  };

  const saveImage = async () => {
    if (busy) return;
    setBusy(true);
    try {
      if (await saveBlob(await makeImage(), `${place.name}.png`)) showResultToast({ message: t(`${k}.share-fallback.share-saved-toast`) });
    } catch {
      // 쓰기 · 공유 실패 — 실패 문구 키(share-save-failed-toast)가 생기면 그것을 보여 준다 (아직 없으면 성공 토스트만 띄우지 않는다)
      const failed = tOpt(`${k}.share-fallback.share-save-failed-toast`);
      if (failed) showResultToast({ message: failed });
    } finally {
      setBusy(false);
    }
  };

  // 기기 공유 창이 그림 파일을 받으면 카드 그림을 보내고, 못 받으면 이미지로 저장하는 길로 (EX-17 · Q-003)
  const send = async () => {
    if (busy) return;
    setBusy(true);
    try {
      const blob = await makeImage();
      if (IS_APP) {
        // 앱 — 대체 화면을 거치지 않고 바로 기기 공유 창으로 (ac-13). 공유 창을 못 연 경우(오류)만 아래 catch 에서 대체 화면으로
        const sent = await saveBlob(blob, `${place.name}.png`);
        if (sent) {
          setSheet(false);
          showResultToast({ message: t(`${k}.share-fallback.share-saved-toast`) });
        }
        return; // 공유 창을 닫기만 했으면 시트 그대로
      }
      const file = new File([blob], `${place.name}.png`, { type: "image/png" });
      if (canShareFile(file)) {
        await navigator.share({ files: [file], title: place.name });
        setSheet(false); // 보낸 뒤 시트를 닫고 식당 상세로 돌아온다
      } else {
        setSheet(false);
        setFallback(true);
      }
    } catch (e) {
      // 사용자가 공유 창을 닫은 것(AbortError)은 그대로 둔다 — 시트도 그대로
      if (!(e instanceof DOMException && e.name === "AbortError")) {
        setSheet(false);
        setFallback(true);
      }
    } finally {
      setBusy(false);
    }
  };

  if (fallback)
    return (
      <Frame
        bottom={
          <div className="bottom-bar">
            <ActionButton variant="brandSolid" size="large" data-testid="save-image" onClick={() => void saveImage()} style={btn}>
              <PrefixIcon svg={IS_APP ? svgs.share : svgs.download} />
              {t(`${k}.share-fallback.save-image`)}
            </ActionButton>
          </div>
        }
      >
        <ScreenTopBar variant="plain" title={t(`${k}.share-fallback.nav-title`)} backLabel={t(`${k}.share-fallback.back-button`)} onBack={() => (init.share === "fallback" ? goBack() : setFallback(false))} />
        <Gutter style={{ paddingTop: "var(--seed-dimension-x2)" }}>
          <VStack gap="x5">
            {card}
            <Text textStyle="t3Regular" color="fg.neutralMuted" style={{ textAlign: "center" }}>
              {t(`${k}.share-fallback.share-no-price`)}
            </Text>
            <Callout.Root tone="neutral" data-testid="fallback-note" style={{ borderRadius: "var(--seed-radius-r3)" }}>
              <Callout.Content>
                <Callout.Description className="copy">
                  <Sentences text={t(`${k}.share-fallback.fallback-note`)} />
                </Callout.Description>
              </Callout.Content>
            </Callout.Root>
          </VStack>
        </Gutter>
        <div className="screen-bottom" />
      </Frame>
    );

  return (
    <Frame
      bottom={
        <div className="bottom-bar">
          <ActionButton variant="brandSolid" size="large" data-testid="share-button" onClick={() => setSheet(true)} style={btn}>
            <PrefixIcon svg={svgs.share} />
            {t(`${k}.default.show-share`)}
          </ActionButton>
        </div>
      }
    >
      <ScreenTopBar variant="photo-detail" title={place.name} backLabel={t(`${k}.default.back-button`)} photoEl={photoEl} nameEl={nameEl} />
      <div ref={setPhotoEl}>
        <PhotoSlot src={place.photo} alt={place.photo ? place.name : ""} ratio="4/3" radius="r0" responsive testId="place-photo" />
      </div>

      <VStack gap="x2" paddingX="spacingX.globalGutter" style={{ paddingTop: "var(--seed-dimension-x5)" }}>
        <Text ref={setNameEl} textStyle="t7Bold" color="fg.neutral" className="copy" data-testid="place-name">
          {place.name}
        </Text>
        <VStack gap="x1">
          <Text textStyle="t4Regular" color="fg.neutralMuted" className="tnum copy" data-testid="place-meta">
            {t(`${k}.default.place-meta`, { category: place.category, n: place.visits, date: place.lastAt ? fmtMonthDay(place.lastAt) : "" })}
          </Text>
          {/* 주소 한 줄 — 카카오 장소로 고른 식당만(없는 옛 식당은 줄 자체가 없다) · 한 줄 말줄임 */}
          {place.address ? (
            <Text textStyle="t4Regular" color="fg.neutralMuted" aria-label={t(`${k}.default.place-address-label`, { address: place.address })} data-testid="place-address" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              {place.address}
            </Text>
          ) : null}
        </VStack>
        {/* 위치가 있는 식당만 — 지도에서 이 식당의 핀을 연 채로 시작한다 (Q-074 · F7-c) */}
        {place.located ? (
          <ActionButton variant="ghost" size="medium" data-testid="see-on-map" onClick={() => void navigate(`/map?pin=${place.id}`)} style={{ alignSelf: "flex-start", minHeight: "var(--seed-dimension-x12)", paddingInline: 0, marginBottom: "calc(var(--seed-dimension-x3) * -1)" }}>
            <PrefixIcon svg={svgs.map} />
            {t(`${k}.default.see-on-map`)}
          </ActionButton>
        ) : null}
      </VStack>

      <VStack gap="x3" paddingX="spacingX.globalGutter" style={{ paddingTop: "var(--seed-dimension-x12)" }}>
        <Text textStyle="t6Bold" color="fg.neutral">
          {t(`${k}.default.menu-title`)}
        </Text>
        {menus.length ? (
          <HStack gap="x2" wrap>
            {menus.map((m) => (
              <Badge key={m.name} variant="weak" tone="neutral" size="large" data-testid="menu-chip">
                {t(`${k}.default.menu-chip`, { menu: m.name, n: m.count })}
              </Badge>
            ))}
          </HStack>
        ) : (
          <Text textStyle="t4Regular" color="fg.neutralMuted">
            {t(`${k}.default.menu-none`)}
          </Text>
        )}
      </VStack>

      <VStack gap="x3" style={{ paddingTop: "var(--seed-dimension-x12)" }}>
        <Gutter>
          <Text textStyle="t6Bold" color="fg.neutral">
            {t(`${k}.default.history-title`)}
          </Text>
        </Gutter>
        <VisitMonths visits={visits} onOpen={(v) => void navigate(`/visit-detail/${v.id}`)} unmatchedBadge={t("common.needs-check")} tidPrefix="history" sealMax={1} menuTitle arrivalId={arrivalShown} arrivalLabel={t(`${k}.revisit-arrival.arrival-row-label`)} arrivalHold={init.arrivalHold} />
      </VStack>
      {/* 본문 끝 아래 여백을 바 바뀜 구간(x14)만큼 더 둔다 — 짧은 화면에서도 스크롤 끝에서 바 바뀜이 1 에 닿는다 (rv-r2-12) */}
      <div className="screen-bottom" style={{ height: "calc(var(--seed-dimension-spacing-y-screen-bottom) + var(--seed-dimension-x14))" }} />

      <BottomSheet.Root open={sheet} onOpenChange={setSheet}>
        <BottomSheet.Positioner>
          <BottomSheet.Backdrop />
          <BottomSheet.Content data-testid="share-card-sheet">
            <BottomSheet.Handle />
            <BottomSheet.Header>
              <BottomSheet.Title>{t(`${k}.default.share-sheet-title`)}</BottomSheet.Title>
              <SheetClose />
            </BottomSheet.Header>
            <BottomSheet.Body>
              <VStack gap="x4" style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
                {card}
                <Text textStyle="t3Regular" color="fg.neutralMuted" style={{ textAlign: "center" }}>
                  {t(`${k}.default.share-no-price`)}
                </Text>
                <VStack gap="x2">
                  {place.photo || shot ? null : (
                    <ActionButton variant="neutralWeak" size="medium" data-testid="share-photo-pick" onClick={() => void pickShot()} style={btn}>
                      {t(`${k}.default.share-photo-pick`)}
                    </ActionButton>
                  )}
                  <ActionButton variant="brandSolid" size="large" data-testid="share-send" onClick={() => void send()} style={btn}>
                    {t(`${k}.default.share-send`)}
                  </ActionButton>
                  <ActionButton variant="ghost" size="medium" data-testid="share-save-image" onClick={() => void saveImage()} style={{ ...btn, minHeight: "var(--seed-dimension-x12)" }}>
                    <PrefixIcon svg={svgs.download} />
                    {t(`${k}.default.share-save-image`)}
                  </ActionButton>
                </VStack>
              </VStack>
            </BottomSheet.Body>
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>
    </Frame>
  );
}

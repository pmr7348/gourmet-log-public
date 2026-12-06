import { ActionButton, BottomSheet, Text, VStack } from "@seed-design/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { MapCanvas } from "../../components/custom/MapCanvas/index.tsx";
import type { MapHandle, MapPin, MapStart } from "../../components/custom/MapCanvas/index.tsx";
import { MapListRow } from "../../components/custom/MapListRow/index.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { fmtMoney } from "../../lib/format.ts";
import { HERE_OPTIONS, SEOUL_HALL, inKorea, staysBroken } from "../../lib/kakaoMap.ts";
import type { LatLng, SdkCause } from "../../lib/kakaoMap.ts";
import { goBack, lastNavKind, navigate, useLoc } from "../../lib/router.tsx";
import type { VisitView } from "../../lib/types.ts";
import { tokenMs } from "../../lib/tokenMs.ts";
import { useRemote } from "../../lib/useApi.ts";
import { ConfirmDialog, NoticeDialog } from "../../ui/ConfirmDialog.tsx";
import { Frame } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { showResultToast } from "../../ui/ResultToast.tsx";
import { SheetClose } from "../../ui/SheetClose.tsx";
import { EmptyState } from "../../ui/States.tsx";
import { mapReturn } from "./mapReturn.ts";

type Pin = MapPin & { last: VisitView };
type Unplaced = { id: string; name: string; visits: number };
/** fitAll — 지도 범위가 핀 모두가 보이게 이미 맞춰진 모양으로 연다(흩어졌어도 가장 최근 식당 주변으로 좁히지 않는다 · 26-8) */
type Body = { pins: Pin[]; unplaced?: Unplaced[]; fitAll?: boolean };
type HereInfo = { source?: "browser"; permission?: string; lat?: number; lng?: number; delayMs?: number; fail?: boolean };
const k = "screens.map";
const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;
const line = { borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" } as const;
/** 줄 목록 본문 — 높이가 화면의 60dvh 를 넘으면 본문만 스크롤하고 머리는 고정한다 (19-7) */
const listBody = { maxHeight: "60dvh", overflowY: "auto", overscrollBehavior: "contain" } as const;

const dowLong = new Intl.DateTimeFormat("ko-KR", { weekday: "short" });
function pinDate(iso: string) {
  const d = new Date(iso);
  return t(`${k}.default.pin-visit-date`, { month: d.getMonth() + 1, day: d.getDate(), weekday: dowLong.format(d) });
}

/** 핀이 있는 식당 중 가장 최근 방문한 식당 — 흩어진 지도의 첫 범위가 이 핀 주변이다 (25-6) */
const recentPinId = (pins: Pin[]) => [...pins].sort((a, b) => (a.last.at < b.last.at ? 1 : -1))[0]?.id;

/** 「지도의 모든 식당 보기」 — 지도 움직임이 멈춘 뒤 핀이 다 보이지 않을 때만 선다. 나타남 d3 · 사라짐 d2 (25-6) */
function ShowAllPlaces({ spread, onPress }: { spread: boolean; onPress: () => void }) {
  const [phase, setPhase] = useState<"off" | "shown" | "hiding">("off");
  useEffect(() => {
    if (spread) {
      setPhase("shown");
      return;
    }
    setPhase((p) => (p === "shown" ? "hiding" : p));
    const id = window.setTimeout(() => setPhase((p) => (p === "hiding" ? "off" : p)), tokenMs("--seed-duration-d2") + tokenMs("--seed-duration-d1"));
    return () => window.clearTimeout(id);
  }, [spread]);
  if (phase === "off") return null;
  return (
    <ActionButton
      variant="neutralWeak"
      size="small"
      layout="withText"
      className="show-all-places"
      data-testid="show-all-places"
      data-shown={phase === "shown" ? "" : undefined}
      data-hiding={phase === "hiding" ? "" : undefined}
      inert={phase === "hiding"}
      onClick={onPress}
      style={{ position: "absolute", left: "50%", bottom: "var(--seed-dimension-x10)", transform: "translateX(-50%)", zIndex: 3, minWidth: "var(--seed-dimension-x12)", minHeight: "var(--seed-dimension-x12)", boxShadow: "var(--seed-shadow-s2)", background: "var(--seed-color-bg-layer-floating)", color: "var(--seed-color-fg-neutral)" }}
    >
      {t(`${k}.default.show-all-places`)}
    </ActionButton>
  );
}

/** 현재 위치 한 번 — 기기 안에서만 쓴다(카카오 · 서버로 보내지 않는다). 옵션은 19-1 */
const here = () =>
  new Promise<GeolocationPosition>((resolve, reject) => {
    if (!("geolocation" in navigator)) reject(new Error("unsupported"));
    else navigator.geolocation.getCurrentPosition(resolve, reject, HERE_OPTIONS);
  });

export default function MapScreen() {
  const loc = useLoc();
  const [reload, setReload] = useState(0);
  const data = useRemote<Body>("/api/map/pins", reload);
  const [sdkFail, setSdkFail] = useState<SdkCause | null>(null);
  const [flash, setFlash] = useState(0);
  const pinParam = useMemo(() => new URLSearchParams(loc.search).get("pin"), [loc.search]);

  const body = data.status === "ready" ? data.data : null;
  const pins: Pin[] = body?.pins ?? [];
  const unplaced: Unplaced[] = body?.unplaced ?? [];

  const retry = () => {
    // 키 · 도메인 · 사용량 한도는 다시 눌러도 낫지 않는다 — 요청을 되풀이하지 않고 안내만 한 번 더 강조한다 (pc-107 · pc-112)
    if (sdkFail && staysBroken(sdkFail)) {
      setFlash((n) => n + 1);
      return;
    }
    setSdkFail(null);
    setReload((n) => n + 1);
  };

  const topBar = (ns: string, title: string) => <ScreenTopBar variant="plain" title={title} backLabel={t(`${k}.${ns}.back-button`)} />;

  // 불러오는 중 — 지도 칸과 같은 크기의 면 + 진행 원. 하단 줄은 아직 없다 (19-9)
  if (data.status === "loading")
    return (
      <Frame>
        {topBar("loading", t(`${k}.default.screen-title`))}
        <MapCanvas variant="skeleton" pins={[]} start={{ kind: "fit" }} testId="map-skeleton" />
      </Frame>
    );

  // 오류 — 핀 자료 실패 · 지도 SDK 실패. 실제 브라우저가 가르는 것은 키 없음(config) · 10초 초과(timeout) · 연결 끊김(navigator.onLine 거짓)뿐이다.
  // 나머지 원인(도메인 · 키 틀림 · 한도 · 그 밖)은 구분되지 않아 연결 탓으로 단정하지 않는 중립 문구(error-body)를 쓴다 (19-9 ①).
  // 도메인 · 한도 갈래는 msw 시나리오가 흉내 낼 때만 열리는 개발용이다 (19-9 ④)
  if (data.status === "failed" || sdkFail) {
    const cause: SdkCause = sdkFail ?? "network";
    const quota = cause === "quota";
    const bodyKey =
      cause === "timeout"
        ? "error-body-timeout"
        : cause === "key" || cause === "domain"
          ? "error-body-config"
          : quota
            ? "error-body-quota"
            : typeof navigator !== "undefined" && navigator.onLine === false
              ? "error-body-offline"
              : "error-body";
    return (
      <Frame>
        {topBar("error", t(`${k}.error.screen-title`))}
        <EmptyState
          art="no-location"
          // 그림은 원인 말과 같이 — 연결 · 응답이 끊긴 갈래(연결 끊김 · 시간 초과)만 신호 호가 있고, 원인 모름 · 키 없음은 찢어진 지도만 (14-3 · md-11)
          image={bodyKey === "error-body-timeout" || bodyKey === "error-body-offline" ? "illustrations/map-error-torn-map-signal.svg" : "illustrations/map-error-torn-map.svg"}
          title={t(`${k}.error.${quota ? "error-title-quota" : "error-title"}`)}
          tid="map-error-banner"
          extra={
            // 화면 읽기: 늘 서 있는 알림 영역 — 누를 때마다 안쪽 글자를 새로 써서 값이 같아도 다시 읽게 한다 (18-3 ⑨)
            <div role="status" aria-live="polite">
              <div key={flash} className={`rate-note${flash > 0 ? " rate-note--flash" : ""}`} style={{ textAlign: "center" }}>
                <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="error-body">
                  {t(`${k}.error.${bodyKey}`)}
                </Text>
              </div>
            </div>
          }
          action={
            <ActionButton variant="brandSolid" size="large" data-testid="retry-map" onClick={retry} style={btn}>
              {t(`${k}.error.retry-map`)}
            </ActionButton>
          }
          // 보조 이동은 ghost — 채운 버튼은 다시 시도 하나 (23-9 · 12-5 의 「기록함으로」 보조와 같은 문법). 상단 뒤로와 같은 도착
          secondary={
            <ActionButton variant="ghost" size="medium" data-testid="error-open-home" onClick={() => goBack()} style={{ width: "100%", minHeight: "var(--seed-dimension-x12)", color: "var(--seed-color-fg-neutral)" }}>
              {t(`${k}.error.error-open-home`)}
            </ActionButton>
          }
        />
      </Frame>
    );
  }

  // 식당이 하나도 없다 — 지도를 불러오지 않는다(카카오 호출을 아낀다)
  if (pins.length === 0 && unplaced.length === 0)
    return (
      <Frame>
        {topBar("empty", t(`${k}.empty.screen-title`))}
        <EmptyState
          art="no-location"
          image="illustrations/map-empty-empty-pin-spot.svg"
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

  return <Ready key={reload} pins={pins} unplaced={unplaced} pinParam={pinParam} fitAll={Boolean(body?.fitAll)} onSdkFail={setSdkFail} />;
}

/** 식당이 있다 — 지도 + (좌표 없는 식당이 있으면) 하단 줄. 처음 범위는 한 번만 정한다 */
function Ready({ pins, unplaced, pinParam, fitAll, onSdkFail }: { pins: Pin[]; unplaced: Unplaced[]; pinParam: string | null; fitAll: boolean; onSdkFail: (c: SdkCause) => void }) {
  const canvas = useRef<MapHandle>(null);
  const allUnplaced = pins.length === 0;
  const ns = allUnplaced ? "all-unplaced" : fitAll ? "all-shown" : "default";
  // 처음 범위: 「지도에서 보기」로 왔으면 그 핀 가까이 · 식당 바꾸기로 돌아왔으면 옮긴 식당 · 아니면 핀 모두 · 핀이 없으면 서울 시청 (19-1)
  const first = useRef<{ start: MapStart; focus: string | null; reopen: boolean; target: string | null } | null>(null);
  if (first.current === null) {
    const wanted = pinParam ?? mapReturn.focusId;
    const found = wanted && pins.some((p) => p.id === wanted) ? wanted : null;
    first.current = {
      start: found ? { kind: "focus", id: found } : allUnplaced ? { kind: "center", lat: SEOUL_HALL.lat, lng: SEOUL_HALL.lng, level: SEOUL_HALL.level } : { kind: "fit", recentId: fitAll ? undefined : recentPinId(pins) },
      focus: pinParam && found === pinParam ? pinParam : null,
      reopen: mapReturn.reopenUnplaced && lastNavKind() !== "push",
      target: !pinParam && found && found === mapReturn.focusId ? found : null,
    };
  }
  const f = first.current;
  // 돌아온 길의 표시는 읽은 뒤에 지운다(그리는 중에 지우면 개발 모드의 두 번 그리기가 첫 값을 잃는다)
  useEffect(() => {
    mapReturn.reopenUnplaced = false;
    mapReturn.focusId = null;
  }, []);

  const [ready, setReady] = useState(false);
  const [selected, setSelected] = useState<string | null>(f.focus);
  const [open, setOpen] = useState(f.focus !== null);
  const [target, setTarget] = useState<string | null>(f.target);
  const [sameIds, setSameIds] = useState<string[] | null>(null);
  const [unplacedOpen, setUnplacedOpen] = useState(f.reopen);
  const [me, setMe] = useState<LatLng | null>(null);
  // 지금 화면에 핀이 다 보이지 않는가 — 한 식당에 맞춰 연 지도(지도에서 보기 · 식당 바꾸기 돌아옴)는 사용자가 움직이기 전에는 세지 않는다 (25-6)
  const [spread, setSpread] = useState(false);
  const quiet = f.start.kind === "focus";
  // 위치 거부 창 — "again" 은 닫기 + 다시 시도, "blocked" 는 브라우저가 다시 묻지 않는 거부라 한 버튼 창 (13-15 · rv-q75)
  const [denied, setDenied] = useState<"again" | "blocked" | null>(null);
  const sel = pins.find((p) => p.id === selected) ?? null;

  // 핀 시트가 열리면 그 핀이 시트에 가려지지 않게 지도를 옮긴다 (19-1)
  useEffect(() => {
    if (ready && open && selected) canvas.current?.keepAboveSheet(selected);
  }, [ready, open, selected]);

  // 좌표 있는 식당이 하나도 없을 때(all-unplaced) — 이미 허용된 것을 알 수 있을 때만 현재 위치를 쓴다. 늦게 온 위치는 사용자가 지도를 움직였으면 무시한다 (pc-114)
  useEffect(() => {
    if (!ready || !allUnplaced) return;
    let alive = true;
    void (async () => {
      let pos: LatLng | null = null;
      try {
        const info = await api<HereInfo>("/api/map/here");
        if (info.source === "browser") {
          // 권한 상태를 읽을 수 없으면 허용 안 됨으로 본다 — 위치 물음을 띄우지 않는다
          const st = await navigator.permissions?.query({ name: "geolocation" }).catch(() => null);
          if (st?.state === "granted") {
            const p = await here();
            pos = { lat: p.coords.latitude, lng: p.coords.longitude };
          }
        } else if (info.permission === "granted") {
          if (info.delayMs) await new Promise((r) => window.setTimeout(r, info.delayMs));
          if (!info.fail && typeof info.lat === "number" && typeof info.lng === "number") pos = { lat: info.lat, lng: info.lng };
        }
      } catch {
        pos = null; // 실패해도 서울 시청 그대로 · 토스트 없음
      }
      if (!alive || !pos || !inKorea(pos.lat, pos.lng) || canvas.current?.userMoved()) return;
      setMe(pos);
      canvas.current?.panToHere(pos);
    })();
    return () => {
      alive = false;
    };
  }, [ready, allUnplaced]);

  // 현재 위치 — 거부는 위치 안내 창, 이 브라우저가 못 하면 / 한국 밖이면 한 줄 알림 (rv-q11)
  const unsupported = () => showResultToast({ message: t(`${k}.locate-unsupported.location-unsupported-toast`), testId: "location-unsupported-toast" });
  const outOfRange = () => showResultToast({ message: t(`${k}.locate-out-of-range.location-out-of-range-toast`), testId: "location-out-of-range-toast" });
  const askBrowser = () => {
    if (!("geolocation" in navigator)) {
      unsupported();
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const p = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        // 한국 밖이면 점도 찍지 않고 지도도 옮기지 않는다 — 알림만 (19-5)
        if (!inKorea(p.lat, p.lng)) {
          outOfRange();
          return;
        }
        setMe(p);
        canvas.current?.panToHere(p);
      },
      async (err) => {
        if (err.code !== err.PERMISSION_DENIED) {
          unsupported();
          return;
        }
        // 브라우저가 이미 「차단」으로 굳혔으면 다시 시도해도 묻지 않는다 — 한 버튼 창
        const st = await navigator.permissions?.query({ name: "geolocation" }).catch(() => null);
        setDenied(st?.state === "denied" ? "blocked" : "again");
      },
      HERE_OPTIONS,
    );
  };
  const locate = () => {
    // 개발 서버의 ?state= 주소(캡처 · 검수)에서는 브라우저 대신 시나리오가 위치 조건(거부 · 미지원 · 지도 밖)을 돌아가며 준다
    if (import.meta.env.DEV && new URLSearchParams(window.location.search).has("state")) {
      void api<{ result: "denied" | "unsupported" | "far" | "real" }>("/api/location/probe").then(({ result }) => {
        if (result === "denied") setDenied("again");
        else if (result === "unsupported") unsupported();
        else if (result === "far") outOfRange();
        else askBrowser();
      });
      return;
    }
    askBrowser();
  };

  const mapPins: MapPin[] = pins.map((p) => ({ id: p.id, name: p.name, lat: p.lat, lng: p.lng, visits: p.visits }));
  const sameRows = (sameIds ?? []).map((id) => pins.find((p) => p.id === id)).filter((p): p is Pin => Boolean(p));

  // 「식당 바꾸기」 — 그 식당의 방문 모두를 옮기는 길(register-confirm). 후보는 사진 위치가 있는 가장 최근 방문 기준이고 없으면 식당 찾기가 바로 열린다 (F7-f)
  const startMove = async (u: Unplaced) => {
    const plan = await api<{ visitId: string; count: number }>(`/api/places/${u.id}/move-plan`);
    mapReturn.reopenUnplaced = true; // 고르지 않고 돌아오면 지도 + 시트가 열린 채
    void navigate(`/register-confirm/${plan.visitId}?moveAll=${encodeURIComponent(u.id)}&n=${plan.count}`);
  };

  return (
    <Frame
      bottom={
        unplaced.length > 0 ? (
          <div className="map-bar" data-testid="unplaced-bar">
            {allUnplaced ? (
              // 이유 한 줄 — 핀이 없는 까닭 (19-6 · 채운 버튼과 x2 · 두 줄 이하)
              <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="all-unplaced-reason" style={{ marginBottom: "var(--seed-dimension-x2)" }}>
                {t(`${k}.all-unplaced.all-unplaced-reason`)}
              </Text>
            ) : null}
            <ActionButton variant={allUnplaced ? "brandSolid" : "neutralWeak"} size="large" data-testid="unplaced-line" onClick={() => setUnplacedOpen(true)} style={{ ...btn, justifyContent: "space-between", minHeight: "var(--seed-dimension-x13)" }}>
              <span className="nowrap">{t(`${k}.${ns}.unplaced-line`, { n: unplaced.length })}</span>
              <Ico svg={svgs.chevron} size="x5" />
            </ActionButton>
          </div>
        ) : undefined
      }
    >
      <ScreenTopBar variant="plain" title={t(`${k}.default.screen-title`)} backLabel={t(`${k}.${ns}.back-button`)} />
      <MapCanvas
        ref={canvas}
        testId="map-canvas"
        pins={mapPins}
        start={f.start}
        selectedId={open ? selected : null}
        targetId={target}
        me={me}
        onReady={() => setReady(true)}
        onAllVisible={(all) => setSpread(!all && (!quiet || Boolean(canvas.current?.userMoved())))}
        onError={onSdkFail}
        onPinPress={(id) => {
          setTarget(null);
          setSelected(id);
          setOpen(true);
        }}
        onSameSpotPress={(ids) => setSameIds(ids)}
        onBlankPress={() => {
          setOpen(false);
          setTarget(null);
        }}
      >
        <ActionButton
          variant="neutralWeak"
          size="small"
          layout="iconOnly"
          aria-label={t(`${k}.${ns}.current-location-button`)}
          data-testid="current-location-button"
          onClick={locate}
          style={{ position: "absolute", right: "var(--seed-dimension-spacing-x-global-gutter)", bottom: "var(--seed-dimension-x10)", minWidth: "var(--seed-dimension-x12)", minHeight: "var(--seed-dimension-x12)", borderRadius: "var(--seed-radius-full)", boxShadow: "var(--seed-shadow-s2)", zIndex: 3 }}
        >
          <Ico svg={svgs.locate} size="x6" />
        </ActionButton>
        <ShowAllPlaces spread={spread} onPress={() => canvas.current?.showAll()} />
      </MapCanvas>
      {unplaced.length === 0 ? <div style={{ flex: "none", height: "var(--seed-safe-area-bottom, 0px)" }} /> : null}

      <ConfirmDialog
        open={denied === "again"}
        onOpenChange={(o) => setDenied(o ? "again" : null)}
        testId="location-denied-dialog"
        title={t(`${k}.locate-denied.location-denied-title`)}
        body={t(`${k}.locate-denied.location-denied-body`)}
        safeLabel={t(`${k}.locate-denied.location-denied-close`)}
        safeTestId="location-denied-close"
        onSafe={() => setDenied(null)}
        actionLabel={t(`${k}.locate-denied.location-denied-allow`)}
        actionTestId="location-denied-allow"
        onAction={() => {
          setDenied(null);
          locate();
        }}
      />
      <NoticeDialog
        open={denied === "blocked"}
        onOpenChange={(o) => setDenied(o ? "blocked" : null)}
        testId="location-denied-dialog"
        title={t(`${k}.locate-denied.location-denied-title`)}
        body={t(`${k}.default.location-denied-body-blocked`)}
        closeLabel={t(`${k}.locate-denied.location-denied-close`)}
        closeTestId="location-denied-close"
      />

      {/* 핀 시트는 비모달 — 어둠(Backdrop)을 그리지 않아 고른 핀 표시가 흐려지지 않고, 다른 핀을 누르면 시트가 바뀐다. 바깥(지도 빈 곳)을 누르면 닫히고 핀 선택도 풀린다 (6-5 · Q2-013 · rv-r2-09) */}
      <BottomSheet.Root open={open} onOpenChange={setOpen} modal={false}>
        <BottomSheet.Positioner>
          <BottomSheet.Content data-testid="pin-sheet" style={{ width: "100%" }}>
            <BottomSheet.Handle />
            {sel ? (
              <>
                <BottomSheet.Header>
                  <BottomSheet.Title className="copy">{sel.name}</BottomSheet.Title>
                  <BottomSheet.Description>{t(`${k}.default.pin-sheet-title`, { n: sel.visits })}</BottomSheet.Description>
                </BottomSheet.Header>
                <BottomSheet.Body>
                  <VStack gap="x3" style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
                    {/* 방문 행 — 달이 보이는 날짜 · 메뉴 · 오른쪽 › (도장 없음, 13-9) */}
                    <button type="button" className="press focusable" data-testid="pin-preview-card" onClick={() => void navigate(`/visit-detail/${sel.last.id}`)} style={{ alignItems: "center", gap: "var(--seed-dimension-x3)", minHeight: "var(--seed-dimension-x14)" }}>
                      <VStack gap="x1" flexGrow={1} align="flex-start" style={{ minWidth: 0 }}>
                        <Text textStyle="t4Bold" color="fg.neutral" className="tnum">
                          {pinDate(sel.last.at)}
                        </Text>
                        <Text textStyle="t3Regular" color="fg.neutralMuted" maxLines={1}>
                          {sel.last.menus.length ? sel.last.menus.join(" · ") : sel.last.total !== null ? fmtMoney(sel.last.total) : t("common.menu.none")}
                        </Text>
                      </VStack>
                      <Ico svg={svgs.chevron} size="x5" color="fg.neutralSubtle" />
                    </button>
                    <ActionButton variant="neutralOutline" size="medium" data-testid="pin-open" onClick={() => void navigate(`/place-detail/${sel.id}`)} style={btn}>
                      {t(`${k}.default.pin-open`)}
                    </ActionButton>
                  </VStack>
                </BottomSheet.Body>
              </>
            ) : null}
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>

      {/* 지도에 없는 식당 — 읽는 곳이라 닫기만 있다. 줄의 「식당 바꾸기」 하나만 눌린다 (19-7) */}
      <BottomSheet.Root open={unplacedOpen} onOpenChange={setUnplacedOpen}>
        <BottomSheet.Positioner>
          <BottomSheet.Backdrop />
          <BottomSheet.Content data-testid="unplaced-sheet" style={{ width: "100%" }}>
            <BottomSheet.Handle />
            <BottomSheet.Header>
              <BottomSheet.Title>{t(`${k}.default.unplaced-sheet-title`, { n: unplaced.length })}</BottomSheet.Title>
              {/* 안내 한 줄 — 제목과 x1 (SEED 머리의 기본 간격 x2 를 x1 로 줄인다 · 19-7) */}
              <BottomSheet.Description className="copy" data-testid="unplaced-sheet-note" style={{ marginTop: "calc(var(--seed-dimension-x1) - var(--seed-dimension-x2))" }}>
                {t(`${k}.default.unplaced-sheet-note`)}
              </BottomSheet.Description>
              <SheetClose label={t(`${k}.default.sheet-close`)} testId="sheet-close" />
            </BottomSheet.Header>
            <BottomSheet.Body style={listBody}>
              <VStack style={{ paddingBottom: "var(--seed-dimension-x4)", marginInline: "calc(var(--seed-dimension-spacing-x-global-gutter) * -1)" }}>
                {unplaced.map((u, i) => (
                  <div key={u.id} style={i === 0 ? undefined : line}>
                    <MapListRow
                      testId={`unplaced-row-${u.id}`}
                      name={u.name}
                      visitsLabel={t(`${k}.default.pin-visits`, { n: u.visits })}
                      trailing="action"
                      note={u.visits >= 2 ? t(`${k}.default.unplaced-move-note`, { n: u.visits }) : undefined}
                      noteTestId="unplaced-move-note"
                      action={
                        <ActionButton variant="neutralOutline" size="small" data-testid="change-place-from-map" onClick={() => void startMove(u)} style={{ flex: "none", minHeight: "var(--seed-dimension-x12)", borderRadius: "var(--seed-radius-r1)" }}>
                          {t(`${k}.default.change-place-from-map`)}
                        </ActionButton>
                      }
                    />
                  </div>
                ))}
              </VStack>
            </BottomSheet.Body>
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>

      {/* 같은 자리 식당 — 최대 확대에서도 풀리지 않는 묶음. 줄 전체가 식당 상세로 간다 (핀 시트를 거치지 않는다) */}
      <BottomSheet.Root open={sameIds !== null} onOpenChange={(o) => (o ? undefined : setSameIds(null))}>
        <BottomSheet.Positioner>
          <BottomSheet.Backdrop />
          <BottomSheet.Content data-testid="cluster-sheet" style={{ width: "100%" }}>
            <BottomSheet.Handle />
            <BottomSheet.Header>
              <BottomSheet.Title>{t(`${k}.default.cluster-sheet-title`, { n: sameRows.length })}</BottomSheet.Title>
              <SheetClose label={t(`${k}.default.sheet-close`)} testId="sheet-close" />
            </BottomSheet.Header>
            <BottomSheet.Body style={listBody}>
              <VStack style={{ paddingBottom: "var(--seed-dimension-x4)", marginInline: "calc(var(--seed-dimension-spacing-x-global-gutter) * -1)" }}>
                {sameRows.map((p, i) => (
                  <div key={p.id} style={i === 0 ? undefined : line}>
                    <MapListRow testId={i === 0 ? "cluster-row-first" : `cluster-row-${p.id}`} name={p.name} visitsLabel={t(`${k}.default.pin-visits`, { n: p.visits })} trailing="chevron" onPress={() => void navigate(`/place-detail/${p.id}`)} />
                  </div>
                ))}
              </VStack>
            </BottomSheet.Body>
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>
    </Frame>
  );
}

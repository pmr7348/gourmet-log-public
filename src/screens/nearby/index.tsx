import { ActionButton, Callout, HStack, PrefixIcon, Text, VStack } from "@seed-design/react";
import { useEffect, useState } from "react";
import { PlaceRow } from "../../components/custom/PlaceRow/index.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { fmtDistance } from "../../lib/format.ts";
import { locateNow, useRealPlaces } from "../../lib/places.ts";
import type { Coords } from "../../lib/places.ts";
import { cleanReasons } from "../../lib/reasons.ts";
import { navigate } from "../../lib/router.tsx";
import type { PlaceView, VisitView } from "../../lib/types.ts";
import { useHold, useRemote } from "../../lib/useApi.ts";
import { ArtChain } from "../../ui/Art.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { svgs } from "../../ui/icons.tsx";
import { EmptyState, SkeletonPlaceRows } from "../../ui/States.tsx";
import { useInit } from "../../ui/lists.tsx";

type Init = { mode?: "ask" | "located" };
type Body = { located: boolean; places: PlaceView[]; nearest: PlaceView | null; needsCheck: number; /** 가본 식당이 모두 좌표가 없다 — 거리 없는 자주 간 곳 순 */ noCoords?: boolean; /** 좌표를 몰라 거리순에서 뺀 식당 수 */ unplacedCount?: number };
/** 캡처 · 데모 · 픽스처의 기준 위치(삼청동) — 실제 위치는 실제 기록 모드에서만 묻는다 */
const FAKE_HERE: Coords = { lat: 37.5855, lng: 126.9816 };
const k = "screens.nearby";
/** 평가 옆 이유 짧은 이름들 + 줄 이름에 넣을 모든 이유 문장 (읽기 전용 · 보이는 개수는 줄 컴포넌트가 정한다 — design-rules 16-6) */
const reasonProps = (p: PlaceView, scope: "default" | "no-location" | "no-coords") => {
  const ids = p.rating ? cleanReasons(p.rating, p.rating_reasons) : [];
  if (!ids.length) return {};
  const shorts = ids.map((id) => t(`${k}.${scope}.reason-short-${id}`));
  return { reasons: shorts, reasonsLabel: t(`${k}.${scope}.reasons-label`, { reasons: shorts.join(" ") }) };
};
const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;

export default function Nearby() {
  const init = useInit<Init>("nearby");
  if (!init) return null;
  return <Inner init={init} />;
}

function Inner({ init }: { init: Init }) {
  const [mode, setMode] = useState<"ask" | "located" | "later">(init.mode ?? "located");
  const [reload, setReload] = useState(0);
  // 실제 현재 위치 한 번 — 기기 안에서만 쓰고 거리 계산에만 쓴다(저장 · 전송 없음). 못 구하면 위치 없이 자주 간 곳 순으로 (19-10)
  const [here, setHere] = useState<Coords | null>(null);
  useEffect(() => {
    if (mode !== "located") return;
    let alive = true;
    setHere(null);
    void (useRealPlaces() ? locateNow() : Promise.resolve(FAKE_HERE))
      .then((c) => alive && setHere(c))
      .catch(() => alive && setMode("later"));
    return () => {
      alive = false;
    };
  }, [mode, reload]);
  const url = mode === "ask" || (mode === "located" && !here) ? null : mode === "later" ? "/api/nearby?located=0" : `/api/nearby?lat=${here!.lat}&lng=${here!.lng}`;
  useHold(mode === "located" && !here); // 현재 위치를 찾는 동안도 로딩 한 판 (rv-r2-03)
  const data = useRemote<Body>(url, reload);
  const open = (id: string) => void navigate(`/place-detail/${id}`);
  const nav = <ScreenTopBar variant="plain" title={t(`${k}.default.nav-title`)} />;

  const allow = async () => {
    // 브라우저가 위치 허용을 물어본다 — 허용하지 않으면 자주 간 곳 순으로 보여 준다
    const r = await api<{ ok: boolean }>("/api/location/allow", { method: "POST" });
    setMode(r.ok ? "located" : "later");
    setReload((n) => n + 1);
  };

  if (mode === "ask")
    return (
      <Frame>
        {nav}
        <EmptyState
          art="no-location"
          image="illustrations/nearby-ask-location-radar-bowl-pins.svg"
          title={t(`${k}.ask-location.ask-title`)}
          body={t(`${k}.ask-location.ask-body`)}
          action={
            <ActionButton variant="brandSolid" size="large" data-testid="allow-location" onClick={() => void allow()} style={btn}>
              {t(`${k}.ask-location.allow-location`)}
            </ActionButton>
          }
          secondary={
            <ActionButton variant="ghost" size="medium" data-testid="later" onClick={() => setMode("later")} style={{ width: "100%" }}>
              {t(`${k}.ask-location.later`)}
            </ActionButton>
          }
        />
      </Frame>
    );

  if (data.status === "loading")
    return (
      <Frame>
        {nav}
        {/* 뼈대는 실제 목록과 같은 자리 · 같은 개수 — 불러오는 말은 aria-label 로만 */}
        <div role="status" aria-busy="true" aria-label={t(`${k}.loading.loading-text`)}>
          <SkeletonPlaceRows />
        </div>
      </Frame>
    );

  if (data.status !== "ready") return <Frame>{nav}</Frame>;
  const d = data.data;

  const goNeeds = async () => {
    if (d.needsCheck === 1) {
      const v = await api<{ visits: VisitView[] }>("/api/visits?view=needs-check");
      const first = v.visits.find((x) => !x.placeId);
      void navigate(first ? `/register-confirm/${first.id}` : "/home");
    } else void navigate("/home?view=needs-check");
  };

  if (!d.located)
    return (
      <Frame>
        {nav}
        {/* 위치 허용은 글 속 링크가 아니라 안내 상자 아래 전폭 버튼 (13-6) — 글은 상자 폭 전체를 쓴다 */}
        <Gutter style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
          <VStack gap="x3">
            <Callout.Root tone="neutral" data-testid="no-location-note" style={{ borderRadius: "var(--seed-radius-r3)" }}>
              <Callout.Content>
                <Callout.Description className="copy">
                  <Sentences text={t(`${k}.no-location.no-location-note`)} />
                </Callout.Description>
              </Callout.Content>
            </Callout.Root>
            <ActionButton variant="neutralOutline" size="medium" data-testid="allow-location" onClick={() => void allow()} style={{ ...btn, minHeight: "var(--seed-dimension-x12)" }}>
              {t(`${k}.no-location.allow-location`)}
            </ActionButton>
          </VStack>
        </Gutter>
        <div style={{ borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" }} />
        <VStack>
          {d.places.map((p) => (
            <PlaceRow
              key={p.id}
              testId={`place-${p.id}`}
              name={p.name}
              photo={p.photo}
              category={p.category}
              lastMenu={p.lastMenu ? t(`${k}.no-location.place-last-menu`, { menu: p.lastMenu }) : t(`${k}.default.menu-none`)}
              visits={t(`${k}.no-location.place-visits`, { n: p.visits })}
              rating={p.rating ? t(`screens.visit-detail.default.rating-${p.rating}`) : undefined}
              noRating={t(`${k}.default.no-rating`)}
              {...reasonProps(p, "no-location")}
              onPress={() => open(p.id)}
            />
          ))}
        </VStack>
        <div className="screen-bottom" />
      </Frame>
    );

  // 위치는 구했으나 가본 식당이 모두 좌표가 없다 — 이유 상자 + 거리 없는 자주 간 곳 순. 위치를 다시 허용하는 줄 · 기준 줄은 없다 (19-10)
  if (d.noCoords)
    return (
      <Frame>
        {nav}
        <Gutter style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
          <Callout.Root tone="neutral" data-testid="no-coords-note" style={{ borderRadius: "var(--seed-radius-r3)" }}>
            <Callout.Content>
              <Callout.Description className="copy">
                <Sentences text={t(`${k}.no-coords.no-coords-note`)} />
              </Callout.Description>
            </Callout.Content>
          </Callout.Root>
        </Gutter>
        <div style={{ borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" }} />
        <VStack>
          {d.places.map((p) => (
            <PlaceRow
              key={p.id}
              testId={`place-${p.id}`}
              name={p.name}
              photo={p.photo}
              category={p.category}
              lastMenu={p.lastMenu ? t(`${k}.no-coords.place-last-menu`, { menu: p.lastMenu }) : t(`${k}.default.menu-none`)}
              visits={t(`${k}.no-coords.place-visits`, { n: p.visits })}
              rating={p.rating ? t(`screens.visit-detail.default.rating-${p.rating}`) : undefined}
              noRating={t(`${k}.default.no-rating`)}
              {...reasonProps(p, "no-coords")}
              onPress={() => open(p.id)}
            />
          ))}
        </VStack>
        <div className="screen-bottom" />
      </Frame>
    );

  if (d.places.length === 0 && d.nearest)
    return (
      <Frame>
        {nav}
        <Gutter style={{ paddingTop: "var(--seed-dimension-x4)", paddingBottom: "var(--seed-dimension-x4)" }}>
          <VStack align="center" gap="x4" style={{ paddingBlock: "var(--seed-dimension-x6)" }}>
            <ArtChain srcs={["/assets/2d-graphic/illustrations/nearby-empty-radius-far-pin.svg", "/assets/2d-graphic/illustrations/no-location-a.svg"]} style={{ display: "block", width: "calc(var(--seed-dimension-x16) * 3.5)", height: "auto" }} />
            <Text textStyle="t6Bold" color="fg.neutral" className="copy" style={{ textAlign: "center" }}>
              <Sentences text={t(`${k}.empty.empty-body`)} />
            </Text>
          </VStack>
          <Text textStyle="t4Bold" color="fg.neutralMuted" className="copy" style={{ textAlign: "start", width: "100%" }}>
            {t(`${k}.empty.nearest-title`)}
          </Text>
        </Gutter>
        <div style={{ borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" }} />
        <PlaceRow
          testId="open-nearest-place"
          name={d.nearest.name}
          photo={d.nearest.photo}
          category={d.nearest.category}
          lastMenu={d.nearest.lastMenu ? t(`${k}.default.place-last-menu`, { menu: d.nearest.lastMenu }) : t(`${k}.default.menu-none`)}
          visits={t(`${k}.default.place-visits`, { n: d.nearest.visits })}
          rating={d.nearest.rating ? t(`screens.visit-detail.default.rating-${d.nearest.rating}`) : undefined}
          noRating={t(`${k}.default.no-rating`)}
          {...reasonProps(d.nearest, "default")}
          distance={fmtDistance(d.nearest.distance ?? 0)}
          onPress={() => open(d.nearest!.id)}
        />
        {/* 좌표를 몰라 거리를 못 잰 식당 수 — 읽는 줄(누르는 곳 아님 · 누르면 아무 일도 없다) */}
        {(d.unplacedCount ?? 0) > 0 ? <UnplacedNote scope="empty" n={d.unplacedCount ?? 0} /> : null}
        <div style={{ flex: 1 }} />
      </Frame>
    );

  // 식당 미정이 0건인데 열린 no-places 는 기록함으로 바꿔 연다 — 식당 없이 둔 방문만 있는 사람은 여기 닿지 않는다 (pc-48 · pc-170)
  if (d.places.length === 0 && d.needsCheck === 0) return <RedirectHome />;
  if (d.places.length === 0)
    return (
      <Frame>
        {nav}
        <EmptyState
          art="empty-records"
          image="illustrations/nearby-no-places-pinless-radius.svg"
          title={t(`${k}.no-places.empty-title`)}
          body={d.needsCheck === 1 ? t(`${k}.no-places.empty-body-one`) : t(`${k}.no-places.empty-body`, { n: d.needsCheck })}
          action={
            <ActionButton variant="brandSolid" size="large" data-testid="open-needs-check" onClick={() => void goNeeds()} style={btn}>
              {d.needsCheck === 1 ? t(`${k}.no-places.open-needs-check-one`) : t(`${k}.no-places.open-needs-check`, { n: d.needsCheck })}
            </ActionButton>
          }
        />
      </Frame>
    );

  return (
    <Frame>
      {nav}
      {/* 어디를 기준으로 잰 거리인지 말하고(Q-087), 다시 찾기는 같은 줄 오른쪽 끝 앞 아이콘 있는 글자 버튼 (rv-q37) */}
      <HStack gap="x2" align="center" justify="space-between" paddingX="spacingX.globalGutter" style={{ paddingBottom: "var(--seed-dimension-x1)" }}>
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="nearby-basis" style={{ minWidth: 0 }}>
          {t(`${k}.default.nearby-basis`)}
        </Text>
        <ActionButton variant="ghost" size="small" data-testid="refresh-location" onClick={() => void allow()} className="nowrap" style={{ flex: "none", minHeight: "var(--seed-dimension-x12)", paddingInline: 0 }}>
          <PrefixIcon svg={svgs.locate} />
          {t(`${k}.default.refresh-location`)}
        </ActionButton>
      </HStack>
      <div style={{ borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" }} />
      <VStack>
        {d.places.map((p) => (
          <PlaceRow
            key={p.id}
            testId={`place-${p.id}`}
            name={p.name}
            photo={p.photo}
            category={p.category}
            lastMenu={p.lastMenu ? t(`${k}.default.place-last-menu`, { menu: p.lastMenu }) : t(`${k}.default.menu-none`)}
            visits={t(`${k}.default.place-visits`, { n: p.visits })}
            rating={p.rating ? t(`screens.visit-detail.default.rating-${p.rating}`) : undefined}
            noRating={t(`${k}.default.no-rating`)}
            {...reasonProps(p, "default")}
            distance={fmtDistance(p.distance ?? 0)}
            onPress={() => open(p.id)}
          />
        ))}
      </VStack>
      {(d.unplacedCount ?? 0) > 0 ? <UnplacedNote scope="default" n={d.unplacedCount ?? 0} /> : null}
      <div className="screen-bottom" />
    </Frame>
  );
}

/** 목록 맨 아래 읽기 줄 — 위치를 몰라 거리를 못 잰 식당 n곳은 뺐다는 말. 누르는 곳이 아니다 (› · 면 · 테두리 · 포커스 없음) · 아래는 화면 아래 여백 + x4 (19-10) */
function UnplacedNote({ scope, n }: { scope: "default" | "empty"; n: number }) {
  return (
    <Gutter style={{ paddingTop: "var(--seed-dimension-x4)", paddingBottom: "calc(var(--seed-dimension-spacing-y-screen-bottom) + var(--seed-dimension-x4))" }}>
      <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="nearby-unplaced-note">
        {t(`${k}.${scope}.nearby-unplaced-note`, { n })}
      </Text>
    </Gutter>
  );
}

/** 보이지 않는 이동 — 도착 즉시 기록함으로 바꿔 연다 */
function RedirectHome() {
  useEffect(() => {
    void navigate("/home", { replace: true });
  }, []);
  return null;
}

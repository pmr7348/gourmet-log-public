import { ProgressCircle } from "@seed-design/react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { t } from "../../../lib/content.ts";
import { FIT_MIN_LEVEL, HERE_LEVEL, MAX_ZOOM_LEVEL, SEOUL_HALL, SINGLE_LEVEL, SdkError, dim, loadKakao, sameSpotMeters } from "../../../lib/kakaoMap.ts";
import type { KMap, KOverlay, KakaoMaps, LatLng, SdkCause } from "../../../lib/kakaoMap.ts";
import { clusterPins, isSameSpot, separationLevel, singleLevel } from "../../../lib/mapCluster.ts";
import type { MapPin } from "../../../lib/mapCluster.ts";
import { ClusterPin, clusterDiameterToken } from "../ClusterPin/index.tsx";
import { LocationDot } from "../LocationDot/index.tsx";
import { PinMarker, SELECTED_SCALE, pinDiameterToken } from "../PinMarker/index.tsx";

export type { MapPin } from "../../../lib/mapCluster.ts";
export type MapStart = { kind: "fit" } | { kind: "focus"; id: string } | { kind: "center"; lat: number; lng: number; level: number };
export type MapHandle = {
  /** 그 식당이 낱개로 보일 때까지 확대한 자리로 옮긴다 — 최대 확대에서도 묶여 있으면 true (그 묶음을 강조해야 한다 · pc-111) */
  focusPlace(id: string): boolean;
  /** 현재 위치로 — 수준 3, 움직임 줄이기에서는 바로 옮긴다 */
  panToHere(p: LatLng): void;
  /** 열린 핀 시트 위에 그 핀이 보이게 지도를 옮긴다 (19-1 「핀을 시트 위에 두는 자리」) */
  keepAboveSheet(id: string): void;
  /** 사용자가 지도를 끌거나 확대했는가 (pc-114) */
  userMoved(): boolean;
};

type Slot = { key: string; kind: "pin" | "cluster"; el: HTMLElement; members: MapPin[]; sameSpot: boolean; bubble: false | "above" | "below"; selected: boolean; order: number };
type Props = {
  pins: MapPin[];
  start: MapStart;
  /** 선택된 식당 id — 낱개 핀이면 그 핀이 커지고, 풀리지 않는 묶음에 들어 있으면 그 묶음에 브랜드 고리 */
  selectedId?: string | null;
  /** 「식당 바꾸기」로 돌아온 지도의 대상 식당 — 방문이 1회여도 말풍선을 보인다 */
  targetId?: string | null;
  /** 한 번 구한 현재 위치 점 */
  me?: LatLng | null;
  onPinPress?: (id: string) => void;
  /** 풀리지 않는 묶음을 눌렀다 — 확대하지 않고 목록 시트 */
  onSameSpotPress?: (ids: string[]) => void;
  onBlankPress?: () => void;
  onError?: (cause: SdkCause) => void;
  /** 처음 범위가 정해져 지도가 보이기 시작했다 */
  onReady?: () => void;
  testId?: string;
  /** 현재 위치 버튼 같은 앞 요소 */
  children?: ReactNode;
};

/** 핀 집합 서명 — 식당 id · 좌표(방문 수가 바뀐 것은 범위와 상관없다) */
const sigOf = (ps: MapPin[]) =>
  ps
    .map((p) => `${p.id}@${p.lat},${p.lng}`)
    .sort()
    .join("|");

const Z_ME = 5;
const Z_PIN = 10;
const Z_CLUSTER = 100;
const Z_SELECTED = 200;
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/**
 * 카카오맵 지도 칸 (19) — SDK 지도 하나 + 위에 핀 · 묶음 핀 · 현재 위치 점. SDK 가 그리는 로고 · 저작권은 건드리지 않는다(숨김 · 이동 · 크기 변경 없음).
 * 지도를 그리기 전에는 같은 크기의 면 + 진행 원. 불러오지 못하면 onError 로 원인을 알린다(화면이 error 를 그린다).
 */
export const MapCanvas = forwardRef<MapHandle, Props>(function MapCanvas({ pins, start, selectedId = null, targetId = null, me = null, onPinPress, onSameSpotPress, onBlankPress, onError, onReady, testId, children }, ref) {
  const rootRef = useRef<HTMLDivElement>(null);
  const mapEl = useRef<HTMLDivElement>(null);
  const kRef = useRef<KakaoMaps | null>(null);
  const mapRef = useRef<KMap | null>(null);
  const ovRef = useRef(new Map<string, { ov: KOverlay; el: HTMLElement }>());
  const meRef = useRef<{ ov: KOverlay; el: HTMLElement } | null>(null);
  const busy = useRef(false);
  const moved = useRef(false);
  /** 지도가 마지막으로 맞춘 핀 묶음의 서명 — 바뀌면(다른 기기 기록을 받아온 뒤 등) 범위를 다시 맞춘다 (19-1 첫 범위 · md-01) */
  const pinSig = useRef<string | null>(null);
  const [ready, setReady] = useState(false);
  const [slots, setSlots] = useState<Slot[]>([]);
  const [meEl, setMeEl] = useState<HTMLElement | null>(null);

  // 최신 props 를 지도 이벤트에서 읽는다
  const live = useRef({ pins, start, selectedId, targetId, me, onPinPress, onSameSpotPress, onBlankPress, onError, onReady });
  live.current = { pins, start, selectedId, targetId, me, onPinPress, onSameSpotPress, onBlankPress, onError, onReady };

  /** 지금 수준의 1px 당 실제 거리(m)에서 다른 수준을 가늠한다 — 수준이 하나 오를 때마다 2 배 (build-log 실측) */
  const mppFn = useCallback(() => {
    const k = kRef.current;
    const map = mapRef.current;
    if (!k || !map) return () => 1;
    const proj = map.getProjection();
    const c = map.getCenter();
    const p0 = proj.containerPointFromCoords(c);
    const east = proj.coordsFromContainerPoint(new k.Point(p0.x + 100, p0.y));
    const cos = Math.cos((c.getLat() * Math.PI) / 180);
    const now = (Math.abs(east.getLng() - c.getLng()) * 111320 * cos) / 100;
    const lvl = map.getLevel();
    return (level: number) => now * 2 ** (level - lvl);
  }, []);
  const sizeOf = () => ({ w: mapEl.current?.clientWidth ?? 0, h: mapEl.current?.clientHeight ?? 0 });

  /** 지금 화면에서 묶음 · 낱개를 다시 계산하고 오버레이를 맞춘다 */
  const recompute = useCallback(() => {
    const k = kRef.current;
    const map = mapRef.current;
    if (!k || !map) return;
    const proj = map.getProjection();
    const level = map.getLevel();
    const { pins: ps, selectedId: sel, targetId: tgt } = live.current;
    const groups = clusterPins(ps, (p) => proj.containerPointFromCoords(new k.LatLng(p.lat, p.lng)), dim("x16"), dim("x14"));
    const sameM = sameSpotMeters(mppFn()(MAX_ZOOM_LEVEL));
    // 상호 말풍선 — 선택 · 대상은 항상, 방문 2회 이상은 서로 면이 닿지 않을 때(겹치면 방문 수가 많은 쪽만) (19-3)
    // 자리: 가로 가운데 = 자기 핀 중심 · 면과 자기 핀의 보이는 원 사이 x1. 이웃 핀(눈에 보이는 원 · 눌림 영역)에 닿으면 아래로, 아래도 닿으면 위에 둔다
    const cw = dim("x3") * 1.1;
    const h = dim("x6");
    const gap = dim("x1");
    type R = { l: number; r: number; t: number; b: number };
    const rects: R[] = [];
    const bubbleOf = new Map<string, "above" | "below">();
    const hit = (g: (typeof groups)[number]): R => {
      const single = g.members.length === 1;
      const d = dim(single ? pinDiameterToken(g.members[0].visits) : clusterDiameterToken(g.members.length));
      const side = Math.max(dim("x12"), single ? 0 : d);
      return { l: g.x - side / 2, r: g.x + side / 2, t: g.y - side / 2, b: g.y + side / 2 };
    };
    const face = (g: (typeof groups)[number]): R => {
      const single = g.members.length === 1;
      const d = dim(single ? pinDiameterToken(g.members[0].visits) : clusterDiameterToken(g.members.length));
      return { l: g.x - d / 2, r: g.x + d / 2, t: g.y - d / 2, b: g.y + d / 2 };
    };
    const touch = (a: R, b: R) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
    const gapBetween = (a: R, b: R) => Math.hypot(Math.max(0, a.l - b.r, b.l - a.r), Math.max(0, a.t - b.b, b.t - a.b));
    const singles = groups.filter((g) => g.members.length === 1);
    const wants = singles
      .map((g) => ({ g, forced: g.members[0].id === sel || g.members[0].id === tgt }))
      .filter((x) => x.forced || x.g.members[0].visits >= 2)
      .sort((a, b) => Number(b.forced) - Number(a.forced) || b.g.members[0].visits - a.g.members[0].visits);
    for (const { g, forced } of wants) {
      const n = g.members[0].name.length;
      const w = (Math.min(n, 6) + (n > 6 ? 1 : 0)) * cw + dim("x2") * 2 + 2;
      const rad = (dim(pinDiameterToken(g.members[0].visits)) / 2) * (g.members[0].id === sel ? SELECTED_SCALE : 1);
      const above: R = { l: g.x - w / 2, r: g.x + w / 2, t: g.y - rad - gap - h, b: g.y - rad - gap };
      const below: R = { l: above.l, r: above.r, t: g.y + rad + gap, b: g.y + rad + gap + h };
      const others = groups.filter((o) => o !== g);
      // 이웃 눌림 영역에 닿지 않고, 자기 핀까지(x1)가 어떤 이웃 핀까지보다 짧아야 한다
      const clear = (r: R) => others.every((o) => !touch(r, hit(o)) && gapBetween(r, face(o)) > gap);
      const side: "above" | "below" = clear(above) ? "above" : clear(below) ? "below" : "above";
      const r = side === "above" ? above : below;
      const clash = rects.some((o) => touch(r, o));
      if (forced || !clash) {
        rects.push(r);
        bubbleOf.set(g.key, side);
      }
    }
    const seen = new Set<string>();
    const next: Slot[] = groups.map((g, i) => {
      const single = g.members.length === 1;
      const same = !single && isSameSpot(g.members, level, sameM);
      const selected = single ? g.members[0].id === sel : same && g.members.some((m) => m.id === sel || m.id === tgt);
      let rec = ovRef.current.get(g.key);
      const z = selected ? Z_SELECTED : single ? Z_PIN + g.members[0].visits : Z_CLUSTER;
      if (!rec) {
        const el = document.createElement("div");
        el.style.cssText = "position:relative;width:0;height:0";
        const ov = new k.CustomOverlay({ position: new k.LatLng(g.lat, g.lng), content: el, xAnchor: 0, yAnchor: 0, zIndex: z, clickable: true });
        ov.setMap(map);
        rec = { ov, el };
        ovRef.current.set(g.key, rec);
      } else rec.ov.setZIndex(z);
      seen.add(g.key);
      return { key: g.key, kind: single ? "pin" : "cluster", el: rec.el, members: g.members, sameSpot: same, bubble: bubbleOf.get(g.key) ?? false, selected, order: i };
    });
    for (const [key, rec] of ovRef.current) {
      if (!seen.has(key)) {
        rec.ov.setMap(null);
        ovRef.current.delete(key);
      }
    }
    setSlots(next);
    rootRef.current?.setAttribute("data-map-level", String(level));
  }, [mppFn]);

  /** 프로그램이 지도를 움직이는 동안은 사용자 움직임으로 치지 않는다 — 다음 idle 에 풀린다 */
  const program = useCallback((fn: () => void) => {
    busy.current = true;
    fn();
    window.setTimeout(() => {
      busy.current = false;
    }, 700);
  }, []);

  const fit = useCallback(() => {
    const k = kRef.current;
    const map = mapRef.current;
    if (!k || !map) return;
    const ps = live.current.pins;
    if (ps.length === 0) {
      map.setCenter(new k.LatLng(SEOUL_HALL.lat, SEOUL_HALL.lng));
      map.setLevel(SEOUL_HALL.level);
      return;
    }
    const same = ps.every((p) => p.lat === ps[0].lat && p.lng === ps[0].lng);
    if (same) {
      map.setLevel(SINGLE_LEVEL);
      map.setCenter(new k.LatLng(ps[0].lat, ps[0].lng));
      return;
    }
    const b = new k.LatLngBounds();
    for (const p of ps) b.extend(new k.LatLng(p.lat, p.lng));
    map.setBounds(b, dim("x16"), dim("x16"), dim("x16"), dim("x12"));
    if (map.getLevel() < FIT_MIN_LEVEL) {
      const sw = b.getSouthWest();
      const ne = b.getNorthEast();
      map.setLevel(FIT_MIN_LEVEL);
      map.setCenter(new k.LatLng((sw.getLat() + ne.getLat()) / 2, (sw.getLng() + ne.getLng()) / 2));
    }
  }, []);

  const focusPlace = useCallback((id: string): boolean => {
    const k = kRef.current;
    const map = mapRef.current;
    const ps = live.current.pins;
    const pin = ps.find((p) => p.id === id);
    if (!k || !map || !pin) return false;
    const level = singleLevel(pin, ps, SINGLE_LEVEL, mppFn(), dim("x16"), dim("x14"), sizeOf());
    program(() => {
      map.setLevel(level);
      map.setCenter(new k.LatLng(pin.lat, pin.lng));
    });
    recompute();
    // 최대 확대에서도 묶여 있는가
    const proj = map.getProjection();
    const mine = clusterPins(ps, (p) => proj.containerPointFromCoords(new k.LatLng(p.lat, p.lng)), dim("x16"), dim("x14")).find((g) => g.members.some((m) => m.id === id));
    return Boolean(mine && mine.members.length > 1);
  }, [mppFn, program, recompute]);

  useImperativeHandle(
    ref,
    () => ({
      focusPlace,
      panToHere(p) {
        const k = kRef.current;
        const map = mapRef.current;
        if (!k || !map) return;
        program(() => {
          map.setLevel(HERE_LEVEL);
          const c = new k.LatLng(p.lat, p.lng);
          if (reducedMotion()) map.setCenter(c);
          else map.panTo(c);
        });
      },
      keepAboveSheet(id) {
        const k = kRef.current;
        const map = mapRef.current;
        const root = rootRef.current;
        if (!k || !map || !root) return;
        const t0 = performance.now();
        const step = () => {
          const sheet = document.querySelector<HTMLElement>('[data-testid="pin-sheet"]');
          if (!sheet || sheet.offsetHeight === 0) {
            if (performance.now() - t0 < 1200) window.requestAnimationFrame(step);
            return;
          }
          const pin = live.current.pins.find((p) => p.id === id);
          if (!pin) return;
          // 묶음 안에 든 핀이면 그 묶음의 중심이 아니라 식당 좌표를 기준으로 본다
          const top = root.getBoundingClientRect().top;
          const y = top + map.getProjection().containerPointFromCoords(new k.LatLng(pin.lat, pin.lng)).y;
          const sheetTop = window.innerHeight - sheet.offsetHeight;
          const limit = sheetTop - dim("x12");
          const floor = top + dim("x16");
          const dy = y > limit ? y - limit : y < floor ? y - floor : 0;
          if (dy !== 0) program(() => map.panBy(0, dy));
        };
        window.requestAnimationFrame(step);
      },
      userMoved: () => moved.current,
    }),
    [focusPlace, program],
  );

  // SDK 를 불러와 지도를 만든다 (10초 안에) — 실패는 원인과 함께 알린다
  useEffect(() => {
    let alive = true;
    const cleanups: (() => void)[] = [];
    loadKakao()
      .then((k) => {
        const el = mapEl.current;
        if (!alive || !el) return;
        kRef.current = k;
        const s = live.current.start;
        const first = s.kind === "center" ? s : { lat: SEOUL_HALL.lat, lng: SEOUL_HALL.lng, level: SEOUL_HALL.level };
        const map = new k.Map(el, { center: new k.LatLng(first.lat, first.lng), level: first.level });
        mapRef.current = map;
        busy.current = true;
        pinSig.current = sigOf(live.current.pins);
        if (s.kind === "fit") fit();
        else if (s.kind === "focus") {
          const pin = live.current.pins.find((p) => p.id === s.id);
          if (pin) {
            map.setLevel(SINGLE_LEVEL);
            map.setCenter(new k.LatLng(pin.lat, pin.lng));
          } else fit();
        }
        const on = (type: string, fn: (...a: unknown[]) => void) => {
          k.event.addListener(map, type, fn);
          cleanups.push(() => k.event.removeListener(map, type, fn));
        };
        on("idle", () => {
          busy.current = false;
          recompute();
        });
        on("dragstart", () => {
          moved.current = true;
        });
        on("zoom_start", () => {
          if (!busy.current) moved.current = true;
        });
        on("click", () => live.current.onBlankPress?.());
        on("tilesloaded", () => rootRef.current?.setAttribute("data-map-tiles", "loaded"));
        recompute();
        if (s.kind === "focus") focusPlace(s.id);
        // 시작 범위를 잡는 동안의 움직임은 사용자 움직임이 아니다
        window.setTimeout(() => {
          busy.current = false;
        }, 700);
        setReady(true);
        live.current.onReady?.();
      })
      .catch((e: unknown) => {
        if (alive) live.current.onError?.(e instanceof SdkError ? e.cause_ : "network");
      });
    return () => {
      alive = false;
      cleanups.forEach((c) => c());
      for (const rec of ovRef.current.values()) rec.ov.setMap(null);
      ovRef.current.clear();
      meRef.current?.ov.setMap(null);
      meRef.current = null;
      setMeEl(null);
      mapRef.current = null;
      if (mapEl.current) mapEl.current.innerHTML = "";
      setReady(false);
    };
    // 지도는 한 번만 만든다 — props 는 live 로 읽는다
  }, []);

  // 핀 · 선택 · 대상이 바뀌면 다시 계산한다
  useEffect(() => {
    if (ready) recompute();
  }, [pins, selectedId, targetId, ready, recompute]);

  // 핀 집합이 바뀌면 첫 범위 규칙(19-1)으로 다시 맞춘다 — 핀이 0개였다가 생겼으면 늘 맞추고, 아니면 사용자가 지도를 움직이지 않았을 때만(움직였으면 그대로).
  // 「지도에서 보기」로 한 식당에 맞춰 열린 지도(focus)도 움직이지 않았으면 핀 모두가 보이게 맞춘다
  useEffect(() => {
    if (!ready) return;
    const next = sigOf(pins);
    const prev = pinSig.current;
    if (prev === null || prev === next) return;
    pinSig.current = next;
    if (pins.length === 0) return;
    const wasEmpty = prev === "";
    if (wasEmpty || !moved.current) {
      program(() => fit());
      recompute();
    }
  }, [pins, ready, fit, program, recompute]);

  // 현재 위치 점 — 한 번 구한 위치에 찍는다 (따라가지 않는다)
  useEffect(() => {
    const k = kRef.current;
    const map = mapRef.current;
    if (!ready || !k || !map) return;
    if (!me) {
      meRef.current?.ov.setMap(null);
      meRef.current = null;
      setMeEl(null);
      return;
    }
    const pos = new k.LatLng(me.lat, me.lng);
    if (meRef.current) meRef.current.ov.setPosition(pos);
    else {
      const el = document.createElement("div");
      el.style.cssText = "position:relative;width:0;height:0;pointer-events:none";
      const ov = new k.CustomOverlay({ position: pos, content: el, xAnchor: 0, yAnchor: 0, zIndex: Z_ME });
      ov.setMap(map);
      meRef.current = { ov, el };
      setMeEl(el);
    }
  }, [me, ready]);

  // 칸 크기가 바뀌면(좌표 없는 식당이 0 이 되어 하단 줄이 사라질 때) 중심 · 수준을 지킨다 (19-2)
  useEffect(() => {
    const el = mapEl.current;
    const k = kRef.current;
    if (!ready || !el || !k) return;
    let last = `${el.clientWidth}x${el.clientHeight}`;
    const ro = new ResizeObserver(() => {
      const map = mapRef.current;
      const now = `${el.clientWidth}x${el.clientHeight}`;
      if (!map || now === last) return;
      last = now;
      const c = map.getCenter();
      const level = map.getLevel();
      program(() => {
        map.relayout();
        map.setLevel(level);
        map.setCenter(c);
      });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ready, program]);

  const pressCluster = (s: Slot) => {
    const k = kRef.current;
    const map = mapRef.current;
    if (!k || !map) return;
    if (s.sameSpot) {
      live.current.onSameSpotPress?.(s.members.map((m) => m.id));
      return;
    }
    // 풀리는 묶음 — 그 묶음이 한 번에 보이게 확대한다(시트는 열지 않는다 · 첫 범위와 같은 여백 · 최대 확대 수준까지)
    const cur = map.getLevel();
    const sep = separationLevel(s.members, cur, mppFn(), dim("x16"), dim("x14"), sizeOf());
    const b = new k.LatLngBounds();
    for (const m of s.members) b.extend(new k.LatLng(m.lat, m.lng));
    const lat = s.members.reduce((a, m) => a + m.lat, 0) / s.members.length;
    const lng = s.members.reduce((a, m) => a + m.lng, 0) / s.members.length;
    program(() => {
      map.setBounds(b, dim("x16"), dim("x16"), dim("x16"), dim("x12"));
      const fitLevel = map.getLevel();
      const target = Math.max(MAX_ZOOM_LEVEL, Math.min(fitLevel <= sep ? fitLevel : sep, cur - 1));
      if (map.getLevel() !== target) {
        map.setLevel(target);
        map.setCenter(new k.LatLng(lat, lng));
      }
    });
  };

  const ordered = [...slots].sort((a, b) => a.order - b.order);
  let firstPin = true;
  let firstCluster = true;
  let firstSame = true;
  return (
    <div ref={rootRef} data-testid={testId} data-toast-map data-map-state={ready ? "ready" : "loading"} style={{ position: "relative", flex: "1 1 0", minHeight: 0, background: "var(--seed-color-bg-neutral-weak)", overflow: "hidden", isolation: "isolate" }}>
      <div ref={mapEl} data-testid="kakao-map" style={{ position: "absolute", inset: 0 }} />
      {ordered.map((s) => {
        let node: ReactNode;
        if (s.kind === "pin") {
          const pin = s.members[0];
          const id = firstPin ? "map-pin-first" : `map-pin-${pin.id}`;
          firstPin = false;
          node = (
            <PinMarker
              testId={id}
              visits={pin.visits}
              name={s.bubble ? pin.name : undefined}
              bubbleSide={s.bubble || "above"}
              label={[pin.name, t("screens.map.default.pin-visits", { n: pin.visits })].join(" ")}
              selected={s.selected}
              onPress={() => live.current.onPinPress?.(pin.id)}
            />
          );
        } else {
          const count = s.members.length;
          const id = s.sameSpot ? (firstSame ? "map-cluster-same" : `map-cluster-same-${s.order}`) : firstCluster ? "map-cluster-first" : `map-cluster-${s.order}`;
          if (s.sameSpot) firstSame = false;
          else firstCluster = false;
          node = <ClusterPin testId={id} count={count} sameSpot={s.sameSpot} selected={s.selected} label={t(`screens.map.default.${s.sameSpot ? "map-cluster-same-label" : "map-cluster-label"}`, { n: count })} onPress={() => pressCluster(s)} />;
        }
        return createPortal(
          <div style={{ position: "absolute", left: 0, top: 0, transform: "translate(-50%, -50%)" }}>{node}</div>,
          s.el,
          s.key,
        );
      })}
      {meEl
        ? createPortal(
            <div style={{ position: "absolute", left: 0, top: 0, transform: "translate(-50%, -50%)", pointerEvents: "none" }}>
              <LocationDot testId="my-location" />
            </div>,
            meEl,
          )
        : null}
      {ready ? null : (
        <div data-testid="map-face" role="status" aria-busy="true" aria-label={t("screens.map.loading.map-loading")} style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", background: "var(--seed-color-bg-neutral-weak)" }}>
          <ProgressCircle.Root tone="neutral" size="40" data-testid="map-loading" aria-hidden>
            <ProgressCircle.Track />
            <ProgressCircle.Range />
          </ProgressCircle.Root>
        </div>
      )}
      {children}
    </div>
  );
});

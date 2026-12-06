import { ProgressCircle } from "@seed-design/react";
import { forwardRef, useCallback, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { ReactNode } from "react";
import { createPortal } from "react-dom";
import { t } from "../../../lib/content.ts";
import { FIT_MIN_LEVEL, HERE_LEVEL, MAX_ZOOM_LEVEL, SCATTER_LEVEL, SEOUL_HALL, SINGLE_LEVEL, SdkError, dim, loadKakao, sameSpotMeters, tokenPx } from "../../../lib/kakaoMap.ts";
import type { KMap, KOverlay, KakaoMaps, LatLng, SdkCause } from "../../../lib/kakaoMap.ts";
import { clusterPins, isSameSpot, separationLevel, singleLevel } from "../../../lib/mapCluster.ts";
import type { MapPin } from "../../../lib/mapCluster.ts";
import { ClusterPin, clusterPillWidth } from "../ClusterPin/index.tsx";
import { LocationDot } from "../LocationDot/index.tsx";
import { PinMarker, SELECTED_SCALE, pinDiameterToken } from "../PinMarker/index.tsx";
import { tokenMs } from "../../../lib/tokenMs.ts";

export type { MapPin } from "../../../lib/mapCluster.ts";
export type MapStart = { kind: "fit"; /** 핀이 있는 식당 중 가장 최근 방문한 식당 — 흩어졌을 때 이 핀 주변으로 연다 (25-6) */ recentId?: string } | { kind: "focus"; id: string } | { kind: "center"; lat: number; lng: number; level: number };
export type MapHandle = {
  /** 그 식당이 낱개로 보일 때까지 확대한 자리로 옮긴다 — 최대 확대에서도 묶여 있으면 true (그 묶음을 강조해야 한다 · pc-111) */
  focusPlace(id: string): boolean;
  /** 현재 위치로 — 수준 3, 움직임 줄이기에서는 바로 옮긴다 */
  panToHere(p: LatLng): void;
  /** 열린 핀 시트 위에 그 핀이 보이게 지도를 옮긴다 (19-1 「핀을 시트 위에 두는 자리」) */
  keepAboveSheet(id: string): void;
  /** 사용자가 지도를 끌거나 확대했는가 (pc-114) */
  userMoved(): boolean;
  /** 핀이 있는 식당이 모두 보이게 맞춘다 — 「지도의 모든 식당 보기」 (25-6) */
  showAll(): void;
};

type Tag = "full" | "visits" | false;
type Slot = { key: string; kind: "pin" | "cluster"; el: HTMLElement; members: MapPin[]; sameSpot: boolean; tag: Tag; tagSide: "above" | "below"; selected: boolean; order: number };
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
  /** 지금 화면에 핀이 다 보이는가 — 지도 움직임이 멈출 때마다 한 번 판정해 알린다 (25-6 · 끄는 동안 깜빡임 없음) */
  onAllVisible?: (all: boolean) => void;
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
const MapCanvasInner = forwardRef<MapHandle, Props>(function MapCanvas({ pins, start, selectedId = null, targetId = null, me = null, onPinPress, onSameSpotPress, onBlankPress, onError, onReady, onAllVisible, testId, children }, ref) {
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
  /** 첫 타일이 그려졌다(SDK tilesloaded) — 뼈대가 사라지기 시작한다 · leaving = 페이드 중 */
  const [tiles, setTiles] = useState<"wait" | "loaded" | "leaving" | "done">("wait");
  const mountedAt = useRef(performance.now());
  const [slots, setSlots] = useState<Slot[]>([]);
  const [meEl, setMeEl] = useState<HTMLElement | null>(null);

  // 최신 props 를 지도 이벤트에서 읽는다
  const live = useRef({ pins, start, selectedId, targetId, me, onPinPress, onSameSpotPress, onBlankPress, onError, onReady, onAllVisible });
  live.current = { pins, start, selectedId, targetId, me, onPinPress, onSameSpotPress, onBlankPress, onError, onReady, onAllVisible };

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
    // 꼬리표(25-3 ②) — 모든 낱개 핀이 이름 + 방문 횟수 두 줄 꼬리표를 갖는다. 점 위가 기본, 이웃(점 · 꼬리표)에 닿으면 아래.
    // 그래도 닿으면 ① 이름 줄부터 숨긴다(방문 횟수 한 줄) ② 그래도 닿으면 방문 수가 적은 쪽 꼬리표를 숨긴다(같으면 아래쪽). 선택 · 대상 핀은 늘 두 줄 전체
    const unit = { x3: dim("x3"), x0_5: dim("x0_5") };
    const cw = dim("x3") * 1.1;
    const cw2 = dim("x3");
    const lineH3 = tokenPx("--seed-line-height-t3");
    const lineH2 = tokenPx("--seed-line-height-t2");
    const padY = dim("x1");
    const gap = dim("x1");
    type R = { l: number; r: number; t: number; b: number };
    const rects: R[] = [];
    const tagOf = new Map<string, { tag: Tag; side: "above" | "below" }>();
    const pillW = (g: (typeof groups)[number]) => Math.min(clusterPillWidth(g.members.length, unit), dim("x16"));
    const face = (g: (typeof groups)[number]): R => {
      if (g.members.length === 1) {
        const d = dim(pinDiameterToken(g.members[0].visits));
        return { l: g.x - d / 2, r: g.x + d / 2, t: g.y - d / 2, b: g.y + d / 2 };
      }
      const w = pillW(g);
      const h = dim("x8");
      return { l: g.x - w / 2, r: g.x + w / 2, t: g.y - h / 2, b: g.y + h / 2 };
    };
    const touch = (a: R, b: R) => a.l < b.r && a.r > b.l && a.t < b.b && a.b > b.t;
    const gapBetween = (a: R, b: R) => Math.hypot(Math.max(0, a.l - b.r, b.l - a.r), Math.max(0, a.t - b.b, b.t - a.b));
    const singles = groups.filter((g) => g.members.length === 1);
    const wants = singles
      .map((g) => ({ g, forced: g.members[0].id === sel || g.members[0].id === tgt }))
      .sort((a, b) => Number(b.forced) - Number(a.forced) || b.g.members[0].visits - a.g.members[0].visits || a.g.y - b.g.y);
    for (const { g, forced } of wants) {
      const pin = g.members[0];
      const n = Math.min(pin.name.length, 6) + (pin.name.length > 6 ? 1 : 0);
      const vLen = String(pin.visits).length + 4.4; // 「n번 갔어요」
      const wFull = Math.max(n * cw, vLen * cw2 * 0.9) + dim("x2") * 2 + 2;
      const wVisits = vLen * cw2 * 0.9 + dim("x2") * 2 + 2;
      const rad = (dim(pinDiameterToken(pin.visits)) / 2) * (pin.id === sel ? SELECTED_SCALE : 1);
      const hFull = padY * 2 + lineH3 + lineH2 + 2;
      const hVisits = padY * 2 + lineH2 + 2;
      const make = (side: "above" | "below", w: number, h: number): R =>
        side === "above" ? { l: g.x - w / 2, r: g.x + w / 2, t: g.y - rad - gap - h, b: g.y - rad - gap } : { l: g.x - w / 2, r: g.x + w / 2, t: g.y + rad + gap, b: g.y + rad + gap + h };
      const others = groups.filter((o) => o !== g);
      // 이웃의 눈에 보이는 면 · 이미 선 꼬리표에 닿지 않고, 자기 핀까지(x1)가 어떤 이웃 핀까지보다 짧아야 한다
      const clear = (r: R) => others.every((o) => !touch(r, face(o)) && gapBetween(r, face(o)) > gap) && !rects.some((o) => touch(r, o));
      const tries: { tag: Tag; side: "above" | "below"; r: R }[] = [
        { tag: "full", side: "above", r: make("above", wFull, hFull) },
        { tag: "full", side: "below", r: make("below", wFull, hFull) },
        { tag: "visits", side: "above", r: make("above", wVisits, hVisits) },
        { tag: "visits", side: "below", r: make("below", wVisits, hVisits) },
      ];
      const ok = tries.find((x) => clear(x.r));
      if (ok) {
        rects.push(ok.r);
        tagOf.set(g.key, { tag: ok.tag, side: ok.side });
      } else if (forced) {
        // 선택 · 대상은 늘 전체 — 이웃과 닿아도 선다(위 먼저)
        rects.push(tries[0].r);
        tagOf.set(g.key, { tag: "full", side: "above" });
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
      return { key: g.key, kind: single ? "pin" : "cluster", el: rec.el, members: g.members, sameSpot: same, tag: tagOf.get(g.key)?.tag ?? false, tagSide: tagOf.get(g.key)?.side ?? "above", selected, order: i };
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

  const fit = useCallback((all = false) => {
    const k = kRef.current;
    const map = mapRef.current;
    if (!k || !map) return;
    const ps = live.current.pins;
    const recentId = live.current.start.kind === "fit" ? live.current.start.recentId : undefined;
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
    fitAll();
    // 흩어짐(25-6) — 전체를 한 화면에 맞춘 수준이 7 이상이면 한반도 전체가 아니라 가장 최근 방문한 식당 주변(수준 3)으로 연다. 사용자가 「모든 식당 보기」로 부른 맞춤(all)은 늘 전체
    const recent = !all ? ps.find((p) => p.id === recentId) : undefined;
    if (recent && map.getLevel() >= SCATTER_LEVEL) {
      map.setLevel(SINGLE_LEVEL);
      map.setCenter(new k.LatLng(recent.lat, recent.lng));
    }
  }, []);

  /** 핀 모두가 들어오게 맞춘다 (첫 범위 여백 19-1: 위 · 오른쪽 · 아래 x16 · 왼쪽 x12) */
  const fitAll = useCallback(() => {
    const k = kRef.current;
    const map = mapRef.current;
    const ps = live.current.pins;
    if (!k || !map || ps.length === 0) return;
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

  /** 지금 화면(지도 칸 안 · 첫 범위 여백 안)에 핀이 있는 식당이 모두 보이는가 */
  const allInView = useCallback((): boolean => {
    const k = kRef.current;
    const map = mapRef.current;
    const ps = live.current.pins;
    if (!k || !map) return true;
    const { w, h } = sizeOf();
    const proj = map.getProjection();
    const slack = 2;
    return ps.every((p) => {
      const pt = proj.containerPointFromCoords(new k.LatLng(p.lat, p.lng));
      return pt.x >= dim("x12") - slack && pt.x <= w - dim("x16") + slack && pt.y >= dim("x16") - slack && pt.y <= h - dim("x16") + slack;
    });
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
      showAll() {
        program(() => fit(true));
        recompute();
      },
    }),
    [focusPlace, program, fit, recompute],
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
          // 지도 움직임이 멈춘 뒤 한 번 판정 — 끄는 동안은 idle 이 오지 않아 깜빡임 없음 (25-6)
          live.current.onAllVisible?.(allInView());
        });
        on("dragstart", () => {
          moved.current = true;
        });
        on("zoom_start", () => {
          if (!busy.current) moved.current = true;
        });
        on("click", () => live.current.onBlankPress?.());
        on("tilesloaded", () => {
          rootRef.current?.setAttribute("data-map-tiles", "loaded");
          setTiles((t0) => (t0 === "wait" ? "loaded" : t0));
        });
        recompute();
        live.current.onAllVisible?.(allInView());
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
      setTiles("wait");
    };
    // 지도는 한 번만 만든다 — props 는 live 로 읽는다
  }, []);

  // 뼈대 사라짐 (25-5) — 보이기 전 기다림 d4 안에 타일이 오면 뼈대는 보인 적이 없이 걷히고, 한 번 보였으면 d6 이상 머문 뒤 d3 로 사라진다. 움직임 줄이기는 바로. 타일이 안 와도 3초 뒤에는 걷는다
  useEffect(() => {
    if (!ready) return;
    if (tiles === "done") return;
    const wait = tokenMs("--seed-duration-d4");
    const stay = tokenMs("--seed-duration-d6");
    const age = performance.now() - mountedAt.current;
    const fade = reducedMotion() ? 0 : tokenMs("--seed-duration-d3");
    const hold = tiles === "wait" ? 3000 : tiles === "loaded" ? (age < wait || reducedMotion() ? 0 : Math.max(0, wait + stay - age)) : fade;
    const id = window.setTimeout(() => setTiles(tiles === "wait" ? "loaded" : tiles === "loaded" ? "leaving" : "done"), hold);
    return () => window.clearTimeout(id);
  }, [ready, tiles]);

  // 핀 · 선택 · 대상이 바뀌면 다시 계산한다
  useEffect(() => {
    if (ready) {
      recompute();
      live.current.onAllVisible?.(allInView());
    }
  }, [pins, selectedId, targetId, ready, recompute, allInView]);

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
    moved.current = true; // 묶음을 눌러 확대한 것도 사용자가 고른 움직임이다 — 「모든 식당 보기」 판정이 이때부터 시작한다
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
    <div ref={rootRef} data-testid={testId} data-toast-map data-map-state={tiles === "done" ? "ready" : ready ? "ready" : "loading"} style={{ position: "relative", flex: "1 1 0", minHeight: 0, background: "var(--seed-color-bg-neutral-weak)", overflow: "hidden", isolation: "isolate" }}>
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
              name={s.tag === "full" ? pin.name : undefined}
              visitsText={s.tag ? t("screens.map.default.pin-visits", { n: pin.visits }) : undefined}
              tagSide={s.tagSide}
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
          node = <ClusterPin testId={id} count={count} sameSpot={s.sameSpot} selected={s.selected} pill={t("screens.map.default.cluster-pill", { n: count >= 100 ? "99+" : count })} label={t(`screens.map.default.${s.sameSpot ? "map-cluster-same-label" : "map-cluster-label"}`, { n: count })} onPress={() => pressCluster(s)} />;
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
      {tiles === "done" ? null : <MapFace leaving={tiles === "leaving"} carry />}
      {children}
    </div>
  );
});

/** 뼈대가 이미 보인 채 지도 칸으로 이어질 때(데이터 기다림 → 지도 그리기) 처음부터 보인 모양으로 이어 간다 — 다시 d4 를 기다려 깜빡이지 않게 */
const carry = { at: 0 };

/** 흐린 핀 자리 5개 (25-5) — 칸 폭 · 높이 대비 중심 비율 · 낱개 핀 지름 단계와 같은 크기 · 장식 */
const SKELETON_PINS = [
  { x: 0.22, y: 0.28, d: "var(--seed-dimension-x7)" },
  { x: 0.56, y: 0.22, d: "var(--seed-dimension-x6)" },
  { x: 0.47, y: 0.33, d: "var(--seed-dimension-x8)" },
  { x: 0.3, y: 0.66, d: "var(--seed-dimension-x6)" },
  { x: 0.8, y: 0.62, d: "var(--seed-dimension-x6)" },
] as const;

/**
 * 지도 로딩 뼈대 `map-skeleton` (25-5) — 지도 칸과 같은 크기의 면 + 지도 결(격자 · 큰 길 두 줄) + 흐린 핀 자리 5개, 위층에 기존 진행 원.
 * 결 · 핀 자리는 d4 넘게 기다릴 때만 나타난다(CSS). 면은 처음부터 서 있다.
 */
export function MapFace({ leaving = false, carry: carried = false }: { leaving?: boolean; carry?: boolean }) {
  const was = useRef(carried && performance.now() - carry.at < 1000);
  useEffect(() => {
    const born = performance.now();
    return () => {
      if (performance.now() - born >= tokenMs("--seed-duration-d4")) carry.at = performance.now();
    };
  }, []);
  return (
    <div data-testid="map-face" role="status" aria-busy="true" aria-label={t("screens.map.loading.map-loading")} className="map-skeleton" data-leaving={leaving ? "" : undefined} data-carried={was.current ? "" : undefined}>
      <div className="map-skeleton__decor" aria-hidden data-testid="map-skeleton-decor">
        <div className="map-skeleton__road map-skeleton__road--h" />
        <div className="map-skeleton__road map-skeleton__road--v" />
        {SKELETON_PINS.map((p, i) => (
          <span key={i} className="map-skeleton__pin" data-testid="map-skeleton-pin" style={{ left: `calc(100% * ${p.x})`, top: `calc(100% * ${p.y})`, width: p.d, height: p.d }} />
        ))}
      </div>
      {/* 도는 표시 상자(26-10) — 표시 사방 x4 를 더한 판을 깔아 상자 안에는 뼈대의 결이 보이지 않는다. 판은 칸 바탕과 같은 면이라 뼈대가 없을 때는 보이지 않는다 */}
      <div className="map-skeleton__spinner" data-testid="map-loading-box">
        <ProgressCircle.Root tone="neutral" size="40" data-testid="map-loading" aria-hidden>
          <ProgressCircle.Track />
          <ProgressCircle.Range />
        </ProgressCircle.Root>
      </div>
    </div>
  );
}

type CanvasProps = Props & { variant?: "map" | "skeleton" };
/** 지도 칸 — variant "skeleton" 은 SDK 없이 같은 크기의 뼈대만 그린다(데이터 기다림 · map.loading) */
export const MapCanvas = forwardRef<MapHandle, CanvasProps>(function MapCanvas({ variant = "map", ...rest }, ref) {
  if (variant === "skeleton")
    return (
      <div data-testid={rest.testId ?? "map-skeleton"} data-toast-map data-map-state="loading" style={{ position: "relative", flex: "1 1 0", minHeight: 0, background: "var(--seed-color-bg-neutral-weak)", overflow: "hidden", isolation: "isolate" }}>
        <MapFace />
      </div>
    );
  return <MapCanvasInner ref={ref} {...rest} />;
});

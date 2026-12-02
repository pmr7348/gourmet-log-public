// 「지금 위치로 찾기」 길의 진행 상태 — 화면은 주소가 바뀌면 다시 그려지므로(key = 주소) 뒤로 돌아와도 이어지게 화면 밖에 둔다 (pc-99 · pc-105 · pc-108)
import type { Coords, LocateReason } from "../../lib/places.ts";

export type Flow = { phase: "locating"; n: number } | { phase: "denied"; reason: LocateReason } | { phase: "ready"; at: Coords };

export const flowStore: {
  /** 지금 위치 길의 현재 칸(주소 ?mode=current-location 한 칸 안에서 바뀐다) */
  cur: Flow | null;
  /** 방금 구한 지금 위치 — 그 길에서 연 식당 찾기가 거리 · 가까운 순에 쓴다 (pc-108) */
  at: Coords | null;
  /** 시작 · 다시 시도 번호 — 앞 시도의 늦은 응답을 버린다 */
  n: number;
} = { cur: null, at: null, n: 0 };

/** 캡처 · 데모 · 픽스처에서 쓰는 가짜 지금 위치(삼청동) — 실제 위치는 실제 기록 모드에서만 묻는다 */
export const FAKE_HERE: Coords = { lat: 37.5855, lng: 126.9816 };
export const fakeLocate = () => new Promise<Coords>((resolve) => window.setTimeout(() => resolve(FAKE_HERE), 700));

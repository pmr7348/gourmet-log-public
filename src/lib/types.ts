export type Rating = "good" | "so-so" | "bad";

/** 평가 이유 id (quality-r3) — 평가마다 3~5개, 정해진 목록에서만 고른다 */
export type ReasonId = "tasty" | "value" | "mood" | "kind-staff" | "revisit" | "so-so" | "price-meh" | "waited" | "taste-meh" | "pricey" | "long-wait" | "unkind-staff";

/** 방문 시각이 어디서 왔는가 (F-8 · pc-131) — photo 사진에서 읽음 · receipt 영수증 결제 시각 · unknown 시각 모름(날짜만) · manual 사용자가 고치기에서 넣거나 바꿈 */
export type TimeSource = "photo" | "receipt" | "unknown" | "manual";

export type MenuLine = { name: string; qty: number; price: number; low?: boolean };

/** 목록에 보이는 방문 한 건 */
export type VisitView = {
  id: string;
  placeId: string | null;
  placeName: string | null; // null = 식당을 정하지 못한 방문
  category: string;
  at: string; // ISO (로컬 시각)
  photo?: string;
  menus: string[];
  total: number | null;
  nth: number; // 그 식당의 몇 번째 방문 (식당 없으면 0)
  rating?: Rating;
  /** 지금 켜진 평가의 이유 id(정해진 순서) — 평가가 없으면 빈 배열 */
  rating_reasons?: ReasonId[];
  auto?: boolean;
  /** 식당 없이 두기 — 확인 필요 묶음에서 빠진 식당 미정 방문 (Q-005) */
  kept?: boolean;
  /** 찍은 시각을 믿을 수 없는 사진으로 저장된 방문(takenAtKnown 거짓) — 일시는 날짜만 보인다 (pl-06 · 19-11) */
  timeUncertain?: boolean;
  /** 시각 출처 — 일시 줄 · 카드가 이 값으로 라벨을 가른다 (20-17). 예전 기록은 timeUncertain 으로 photo / unknown */
  timeSource?: TimeSource;
  /** 사진에서 위치를 알 수 없음 — 식당 정하기가 거리순 후보 없이 바로 식당 찾기로(Q-017) · 정리 끝의 위치 태그 안내(F29-a) */
  noLocation?: boolean;
};

export type VisitDetail = VisitView & {
  menuLines: MenuLine[];
  timeUncertain?: boolean;
  /** 사진을 넣은 적이 있는가(F23 · pc-149) — 참이면서 이 기기에 파일이 없으면 「이 기기에는 사진이 없어요」, 아니면 사진 자리를 접는다. 값 없음 · 거짓은 같게 읽는다 */
  hasPhoto?: boolean;
  /** 이 기기에서 사진을 뺐다는 표시(F23-e · 판정 ⓑ) — 참이면 hasPhoto 가 참이어도 접힌 no-photo(설명 없음). 사진 파일과 같은 기기 저장소에만 있다 */
  photoRemoved?: boolean;
  /** 이 기기에 「이전 사진」이 1장 있는가(F23-e) — 더 보기의 「이전 사진 되살리기」 줄이 이 값으로 선다 */
  hasPrevPhoto?: boolean;
};

export type PlaceView = {
  id: string;
  name: string;
  category: string;
  visits: number;
  lastAt?: string;
  lastMenu?: string;
  rating?: Rating;
  rating_reasons?: ReasonId[];
  photo?: string;
  distance?: number;
  /** 주소 한 줄(도로명 우선) — 카카오 장소로 만든 식당만 있다. 없으면 줄 자체를 내지 않는다 */
  address?: string;
  /** 카카오 장소로 만든 식당 — 고를 때 식당 기록에 담긴다(장소 번호 · 주소 · 좌표) */
  kakao?: KakaoRef;
  /** 실제 위경도가 있는 식당 — 없으면 지도에 핀이 없고(「지도에 없는 식당」) 「지도에서 보기」도 없다 (19-10) */
  located?: boolean;
};

export type KakaoRef = { externalId: string; address?: string; lat: number; lng: number };

export type UiInit = Record<string, unknown>;

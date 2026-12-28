// 인증 · 원격 저장 인터페이스 — 앱 코드는 이 두 인터페이스만 본다.
// A 묶음(지금)은 msw 가짜 구현(./fake.ts)만 있다. B 묶음에서 수퍼베이스 · 카카오 구현체로 갈아 끼운다(index.ts 한 줄).
// 사진 원본은 어떤 경우에도 RemoteStore 로 넘기지 않는다 — 올리는 모양(RemoteRecord)에 사진 필드가 없다.
import type { MenuLine, Rating, ReasonId, TimeSource } from "../types.ts";

export type Session = { accountId: string; nickname: string; status: "active" | "expired" };

/** 서버에 올라가는 기록 — 사진 · 위치 · 올림 상태 같은 이 기기 값은 없다 */
export type RemoteRecord = {
  id: string;
  placeId: string | null;
  at: string;
  lines: MenuLine[];
  total: number | null;
  rating?: Rating;
  ratingReasons?: ReasonId[];
  kept?: boolean;
  auto?: boolean;
  timeUncertain?: boolean;
  /** 시각 출처(F-8) — 값이 없는 예전 기록은 timeUncertain 으로 정한다 */
  timeSource?: TimeSource;
  noLocation?: boolean;
  /** 사진을 넣은 적이 있다는 표시 하나 — 참일 때만 올린다. 사진 파일 · 파일 이름 · 기기 정보는 올리지 않는다(F23 · pc-149) */
  hasPhoto?: boolean;
  /** 값 묶음별 고친 때(epoch ms) — 합치기가 쓴다 */
  b?: Partial<Record<"rating" | "lines" | "place" | "when", number>>;
  deletedAt?: string;
};

/** 카카오에서 돌아온 결과 — 주소의 표지로 읽는다 */
export type LoginReturn = { kind: "success"; code: string } | { kind: "cancelled" } | { kind: "failed"; reason: "network" | "server" } | { kind: "none" };

/** 서버에 올라가는 식당 — 이름 · 분류 · (카카오 장소면) 장소 번호 · 주소 · 실제 위경도. 이 기기의 그림 지도 좌표 · 거리 · 사진 위치 · 지금 위치는 올리지 않는다 (결정 8: 사용자마다 따로 · externalId 로 같은 식당을 알아본다) */
export type RemotePlace = { id: string; name: string; category: string; /** 장소 검색 서비스의 식당 번호(있을 때) — 같은 식당을 알아보는 열쇠 */ externalId?: string; address?: string; lat?: number; lng?: number };

export class AuthError extends Error {
  kind: "network" | "server" | "unauthorized" | "account-deleted";
  constructor(kind: AuthError["kind"]) {
    super(kind);
    this.kind = kind;
  }
}

export interface AuthClient {
  /** 카카오 로그인 시작 — 떠나기 직전에 연 곳을 기억하고 브라우저가 카카오 화면으로 나간다 */
  startLogin(): void;
  /** 주소(`/login?…`)에서 돌아온 결과 읽기 */
  readReturn(search: string): LoginReturn;
  /** 돌아온 확인값을 계정으로 바꾼다. 실패하면 AuthError(network | server) */
  exchange(code: string): Promise<{ accountId: string; nickname: string; /** 서버가 「지워졌다」고 알려 주는 이 사용자의 옛 계정 id 들 */ deletedAccountIds: string[]; /** 계정을 만든 때(ISO) — 알 수 있을 때만. 처음 쓰는 사람 판정(F26) */ createdAt?: string }>;
  /** 계정 지우기 — 서버 기록까지 바로 완전 삭제 */
  deleteAccount(accountId: string): Promise<void>;
  /** 이 기기의 로그인 끝내기(진짜 구현만 — 가짜는 없음). 실패해도 앱의 로그아웃은 막지 않는다 */
  signOut?(): Promise<void>;
}

export interface RemoteStore {
  /** 계정의 기록 내려받기 — 지운 표시 포함. 계정이 지워졌으면 AuthError(account-deleted), 세션이 끝났으면 unauthorized */
  pull(accountId: string): Promise<{ records: RemoteRecord[]; places: RemotePlace[] }>;
  /** 올리기(같은 id 는 덮어쓴다 — 두 번 올려도 둘이 되지 않는다). places 는 기록이 가리키는 식당 — 다른 기기에서 식당 이름이 보이게 함께 올린다 */
  push(accountId: string, records: RemoteRecord[], places?: RemotePlace[]): Promise<void>;
  /** 계정의 기록만 모두 지우기(계정과 로그인은 그대로) */
  deleteAll(accountId: string): Promise<void>;
}

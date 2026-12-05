/** 계정 상태 — GET /api/account 응답. 화면은 이 응답만 보고 계정 모양을 그린다 (상태 이름 분기 없음) */
export type AccountStatus = {
  mode: "real" | "fixture" | "demo";
  signedIn: boolean;
  /** 세션 만료 — 로그아웃이 아니다. 보관함은 그대로 보이고 올리기만 멈춘다 (pc-72) */
  expired: boolean;
  nickname: string | null;
  /** 계정 보관함의 기록 수 (로그인 중) */
  accountCount: number;
  /** 아직 올리지 못한 기록 수 · 가장 오래된 것이 올리지 못한 채가 된 때(epoch ms) */
  unsent: number;
  unsentOldest: number | null;
  /** 로그인 중 이 기기에 남겨 둔 로그인 전 기록 수 */
  localKept: number;
  /** 로그아웃 중 가려 둔 계정 기록 수 (지워진 계정 제외) */
  hiddenAccount: number;
  /** 지워진 계정의 이 기기 기록 수 */
  deletedBundle: number;
  /** 지금 보이는 묶음의 기록 수 */
  visible: number;
  /** 첫 실행 빈 기록함 — 이 기기 모든 묶음에 기록 0 · 로그인한 적 없음 (빈 홈이 3단계 줄을 접지 않는 기준 · 23-6) */
  firstRun: boolean;
  /** 서는 띠 후보 — 화면이 우선순위로 하나만 고른다(pickBand) */
  bands: { accountDeleted: boolean; uploadLate: boolean; loggedOut: "notice" | "band" | "faint" | null; nudge: boolean };
};

export type MigrateInfo = {
  /** 옮길 기록 수 · 최근 기록 2~3건 · 계정의 기록 수(합침 미리 알림) · 옛 남겨 둔 기록 수 */
  count: number;
  recent: { place: string | null; at: string }[];
  accountCount: number;
  oldKept: number;
  /** 설정 줄에서 연 옮기기(보조가 「나중에」) */
  later: boolean;
};

export type MigrateDone = { moved: number; merged: number; menuMerged: boolean; ratingChosen: boolean; showSplitNote: boolean };

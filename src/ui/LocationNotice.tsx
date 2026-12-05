import { PrivacyNote } from "../components/custom/PrivacyNote/index.tsx";
import { Gutter } from "./Frame.tsx";

const KEY = "screens.register-confirm.default";

/** 위치를 식당 찾기 서비스로 보내는 칸의 고지 (pc-104 · pc-169) — 줄형(기본 · 18-3 ②)과 상자형(empty-recent 에만 · boxed). 한 줄 요약 + 「자세히」로 접힘(PrivacyNote) · 같은 testid */
export function LocationNotice({ line, bare, boxed }: { line?: boolean; /** 상자형 — empty-recent 에만 (18-3 ②). 안 주면 그 밖 모든 칸은 줄형(위아래 x3) */ boxed?: boolean; /** 이미 좌우 여백 안에 있는 자리(빈 상태 맨 아래)용 — 여백 · 위아래 간격을 두지 않는다 */ bare?: boolean }) {
  const note = <PrivacyNote form={boxed ? "box" : "line"} testId="location-send-notice" summaryKey={`${KEY}.location-send-notice`} toggleKey={`${KEY}.privacy-detail-toggle`} detailKey={`${KEY}.privacy-detail`} />;
  if (!boxed) {
    // 줄형 — 면 · 모서리 · 아이콘 없음. line = 기준 줄 아래(아래 x3만) · 아니면 위아래 x3
    return <Gutter style={line ? { paddingBottom: "var(--seed-dimension-x3)" } : { paddingBlock: "var(--seed-dimension-x3)" }}>{note}</Gutter>;
  }
  return bare ? note : <Gutter style={{ paddingBlock: "var(--seed-dimension-x3)" }}>{note}</Gutter>;
}

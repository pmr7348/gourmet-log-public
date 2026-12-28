import { PrivacyNote } from "../components/custom/PrivacyNote/index.tsx";
import { Gutter } from "./Frame.tsx";

const KEY = "screens.register-confirm.default";
/** 고지 글에서 갈리면 안 되는 두 낱말 — 「먹었지」 · 「서버에」 (글자는 코드에 두지 않고 유니코드로) */
const PAIR: [string, string] = ["\uBA39\uC5C8\uC9C0", "\uC11C\uBC84\uC5D0"];

/** 위치를 식당 찾기 서비스로 보내는 칸의 고지 (pc-104 · pc-169) — 줄형(기본 · 18-3 ②)과 상자형(empty-recent 에만 · boxed). 한 줄 요약 + 「자세히」로 접힘(PrivacyNote) · 같은 testid */
export function LocationNotice({ line, bare, boxed }: { line?: boolean; /** 상자형 — empty-recent 에만 (18-3 ②). 안 주면 그 밖 모든 칸은 줄형(위아래 x3) */ boxed?: boolean; /** 이미 좌우 여백 안에 있는 자리(빈 상태 맨 아래)용 — 여백 · 위아래 간격을 두지 않는다 */ bare?: boolean }) {
  const note = <PrivacyNote form={boxed ? "box" : "line"} testId="location-send-notice" summaryKey={`${KEY}.location-send-notice`} toggleKey={`${KEY}.privacy-detail-toggle`} detailKey={`${KEY}.privacy-detail`} pair={PAIR} />;
  if (!boxed) {
    // 줄형 — 면 · 모서리 · 아이콘 없음. line = 기준 줄 아래(아래 x3만) · 아니면 위아래 x3
    return <Gutter className="loc-notice" style={line ? { paddingBottom: "var(--seed-dimension-x3)" } : { paddingBlock: "var(--seed-dimension-x3)" }}>{note}</Gutter>;
  }
  return bare ? note : <Gutter className="loc-notice" style={{ paddingBlock: "var(--seed-dimension-x3)" }}>{note}</Gutter>;
}

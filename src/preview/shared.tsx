// 시안용 임시 문구 — 버리는 코드다. 두 안이 같은 임시 데이터·아이콘을 쓴다 (방향만 다르게 보이려고).
import { Box, Icon, Text } from "@seed-design/react";
import type { CSSProperties, ReactNode } from "react";

const sp = (sw: number) => ({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: sw, strokeLinecap: "round", strokeLinejoin: "round", width: "100%", height: "100%" }) as const;

/** 선 굵기만 다른 같은 아이콘 묶음 — A 는 얇은 선(기록장), B 는 굵은 선(갤러리) */
export function mkIcons(sw: number) {
  const p = sp(sw);
  return {
    Search: <svg {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
    Chevron: <svg {...p}><path d="m9 6 6 6-6 6" /></svg>,
    Back: <svg {...p}><path d="m15 6-6 6 6 6" /></svg>,
    Bowl: <svg {...p}><path d="M3 12h18a9 9 0 0 1-18 0Z" /><path d="M8 8c0-1.5 1-1.5 1-3M12 8c0-1.5 1-1.5 1-3M16 8c0-1.5 1-1.5 1-3" /></svg>,
    Camera: <svg {...p}><path d="M4 8h3l2-3h6l2 3h3v11H4Z" /><circle cx="12" cy="13" r="3.5" /></svg>,
    Pin: <svg {...p}><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>,
    Plus: <svg {...p}><path d="M12 5v14M5 12h14" /></svg>,
  };
}
const _d = mkIcons(2);
export const IconSearch = _d.Search;
export const IconChevronRight = _d.Chevron;
export const IconBowl = _d.Bowl;
export const IconCamera = _d.Camera;
export const IconPin = _d.Pin;

export function Ico({ svg, size = "x5", color = "fg.neutral" }: { svg: ReactNode; size?: string; color?: string }) {
  return <Icon svg={svg} size={size as never} color={color as never} />;
}

/** 실사 사진 — 비율 고정 · object-fit cover · 로딩 중에도 자리(배경)를 유지한다 */
export function Photo({ src, ratio = "1/1", radius, label, style }: { src: string; ratio?: string; radius?: string; label?: string; style?: CSSProperties }) {
  return (
    <Box background="bg.neutralWeak" borderRadius={radius as never} overflow="hidden" width="full" style={{ aspectRatio: ratio, ...style }}>
      <img src={src} alt={label ?? ""} loading="eager" style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
    </Box>
  );
}

/** 그림 없음 상태 (cmp-11) — 의도된 칸: 브랜드 그릇 아이콘 + 안쪽 점선. 회색 빈 박스가 아니다 */
export function NoPhoto({ brand, ratio = "1/1", radius, iconSize = "var(--seed-dimension-x6)", width, style }: { brand: "a" | "b"; ratio?: string; radius?: string; iconSize?: string; width?: string; style?: CSSProperties }) {
  return (
    <Box
      width={(width ?? "full") as never}
      background="bg.neutralWeak"
      borderRadius={radius as never}
      display="flex"
      alignItems="center"
      justifyContent="center"
      flexShrink={0}
      borderColor="stroke.neutralMuted"
      style={{ aspectRatio: ratio, borderWidth: 1, borderStyle: "dashed", boxSizing: "border-box", ...style }}
      role="img"
      aria-label="사진 없음"
    >
      <img src={`/assets/2d-graphic/icons/bowl-${brand}.svg`} alt="" style={{ display: "block", width: iconSize, height: iconSize }} />
    </Box>
  );
}

export type Visit = { id: string; day: string; dow: string; month: string; place: string; line: string; nth?: string; photo?: string; cat: string };

const P = "/assets/photo/";
export const VISITS: Visit[] = [
  { id: "v1", month: "2026년 8월", day: "19", dow: "수", place: "을지면옥", line: "평양냉면 · 편육", nth: "3번째", photo: `${P}fixture-food-naengmyeon.webp`, cat: "냉면" },
  { id: "v2", month: "2026년 8월", day: "12", dow: "수", place: "부촌육회", line: "18,000원", photo: `${P}fixture-food-yukhoe.webp`, cat: "육회" },
  { id: "v3", month: "2026년 8월", day: "8", dow: "토", place: "장소를 못 찾음", line: "메뉴 기록 없음", photo: `${P}fixture-food-tteokbokki.webp`, cat: "" },
  { id: "v4", month: "2026년 7월", day: "30", dow: "목", place: "하동관", line: "곰탕 · 수육", nth: "2번째", cat: "곰탕" },
  { id: "v5", month: "2026년 7월", day: "21", dow: "화", place: "고성막국수", line: "물막국수 · 수육", photo: `${P}fixture-food-makguksu.webp`, cat: "막국수" },
  { id: "v6", month: "2026년 7월", day: "14", dow: "화", place: "삼청동 들기름막국수 전문점 본점 별관", line: "들기름막국수 · 감자전", photo: `${P}fixture-food-deulgireum.webp`, cat: "막국수" },
];

export const UPLOAD_PHOTO = `${P}fixture-food-sujebi.webp`;

export const CANDIDATES = [
  // past = 그 식당의 과거 방문 수 (기능명세 AC-F1-5 — 후보 줄마다 상호명 · 거리 · 과거 방문 수)
  { id: "c1", name: "삼청수제비", cat: "한식 · 수제비", dist: "42m", distNum: "42", past: 2 },
  { id: "c2", name: "삼청동 카페 온", cat: "카페", dist: "88m", distNum: "88", past: 0 },
  { id: "c3", name: "북촌손만두 삼청동 본점 별관", cat: "한식 · 만두", dist: "130m", distNum: "130", past: 1 },
];

export const pastText = (n: number) => (n > 0 ? `지난 방문 ${n}번` : "지난 방문 없음");

export function Page({ children, bottom }: { children: ReactNode; bottom?: ReactNode }) {
  return (
    <Box background="bg.layerDefault" display="flex" flexDirection="column" style={{ minHeight: "100dvh", position: "relative" }}>
      <Box flexGrow={1} display="flex" flexDirection="column">{children}</Box>
      {bottom}
    </Box>
  );
}

export function t(text: string, style: string, color: string = "fg.neutral", extra: Record<string, unknown> = {}) {
  return <Text textStyle={style as never} color={color as never} {...extra}>{text}</Text>;
}

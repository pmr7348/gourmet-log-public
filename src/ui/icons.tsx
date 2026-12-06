import { Icon } from "@seed-design/react";
import type { ReactNode } from "react";

const stroke = (w: number) => ({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: w, strokeLinecap: "round", strokeLinejoin: "round", width: "100%", height: "100%" }) as const;

/** 얇은 선(기록장) 아이콘 묶음 — 선 굵기 1.25 */
const p = stroke(1.25);
export const svgs = {
  search: <svg {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>,
  chevron: <svg {...p}><path d="m9 6 6 6-6 6" /></svg>,
  chevronDown: <svg {...p}><path d="m6 9 6 6 6-6" /></svg>,
  back: <svg {...p}><path d="m15 6-6 6 6 6" /></svg>,
  close: <svg {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>,
  camera: <svg {...p}><path d="M4 8h3l2-3h6l2 3h3v11H4Z" /><circle cx="12" cy="13" r="3.5" /></svg>,
  receipt: <svg {...p}><path d="M6 3h12v18l-3-2-3 2-3-2-3 2Z" /><path d="M9 8h6M9 12h6" /></svg>,
  pin: <svg {...p}><path d="M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.8 7 11 7 11Z" /><circle cx="12" cy="10" r="2.5" /></svg>,
  map: <svg {...p}><path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2Z" /><path d="M9 4v14M15 6v14" /></svg>,
  /** 머리 버튼 셋 (27-5) — public/assets/2d-graphic/icons/head-*.svg 와 같은 경로. 인주 점(.head-dot)만 앱이 색을 칠한다 */
  headMap: <svg {...p}><path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2Z" /><path d="M9 4v14M15 6v14" /><circle className="head-dot" cx="12" cy="11" r="1.4" stroke="none" /></svg>,
  headSearch: <svg {...p}><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /><circle className="head-dot" cx="11" cy="11" r="1.4" stroke="none" /></svg>,
  headNearby: <svg {...p}><path d="M12 18.5s5.5-4.6 5.5-8.75a5.5 5.5 0 0 0-11 0C6.5 13.9 12 18.5 12 18.5Z" /><ellipse cx="12" cy="20.75" rx="5" ry="1.25" /><circle className="head-dot" cx="12" cy="9.75" r="1.6" stroke="none" /></svg>,
  gear: <svg {...p}><circle cx="12" cy="12" r="3" /><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" /></svg>,
  more: <svg {...p}><circle cx="5" cy="12" r="1" /><circle cx="12" cy="12" r="1" /><circle cx="19" cy="12" r="1" /></svg>,
  clock: <svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></svg>,
  edit: <svg {...p}><path d="M4 20h4L19 9l-4-4L4 16Z" /><path d="m13.5 6.5 4 4" /></svg>,
  trash: <svg {...p}><path d="M5 7h14M10 7V4h4v3M7 7l1 13h8l1-13" /></svg>,
  locate: <svg {...p}><circle cx="12" cy="12" r="3.5" /><path d="M12 3v3M12 18v3M3 12h3M18 12h3" /></svg>,
  image: <svg {...p}><rect x="4" y="5" width="16" height="14" rx="1.5" /><circle cx="9" cy="10" r="1.5" /><path d="m5 17 5-4 3 2.5 3-3 3 3" /></svg>,
  imageOff: <svg {...p}><rect x="4" y="5" width="16" height="14" rx="1.5" /><path d="M3 3l18 18" /></svg>,
  undo: <svg {...p}><path d="M8.5 4.5 4 9l4.5 4.5" /><path d="M5 9h8.5a5 5 0 0 1 0 10H10" /></svg>,
  check: <svg {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>,
  share: <svg {...p}><path d="M12 15V4M8 8l4-4 4 4" /><path d="M5 12v8h14v-8" /></svg>,
  download: <svg {...p}><path d="M12 4v11M8 11l4 4 4-4" /><path d="M5 20h14" /></svg>,
  lock: <svg {...p}><rect x="5" y="11" width="14" height="9" rx="1.5" /><path d="M8 11V8a4 4 0 0 1 8 0v3" /></svg>,
  calendar: <svg {...p}><rect x="4" y="5" width="16" height="15" rx="1.5" /><path d="M4 10h16M8 3v4M16 3v4" /></svg>,
  plus: <svg {...p}><path d="M12 5v14M5 12h14" /></svg>,
  warning: <svg {...p}><path d="M12 4 3 19h18Z" /><path d="M12 10v4M12 17h.01" /></svg>,
  external: <svg {...p}><path d="M14 4h6v6M20 4 10 14" /><path d="M18 14v5H5V6h5" /></svg>,
  zoom: <svg {...p}><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.5-4.5M11 8.5v5M8.5 11h5" /></svg>,
  bubble: <svg viewBox="0 0 24 24" width="100%" height="100%"><path fill="currentColor" d="M12 3.5c-5.2 0-9.5 3.3-9.5 7.4 0 2.6 1.7 4.9 4.3 6.2l-1 3.7c-.1.3.2.5.5.4l4.3-2.8c.5.1 1 .1 1.4.1 5.2 0 9.5-3.3 9.5-7.4S17.200 3.500 12 3.500Z" /></svg>,
};

export function Ico({ svg, size = "x5", color = "fg.neutral" }: { svg: ReactNode; size?: string; color?: string }) {
  return <Icon svg={svg} size={size as never} color={color as never} />;
}

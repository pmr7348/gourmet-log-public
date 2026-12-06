// 금액 · 날짜 · 요일 · 시각의 글자 형식은 content.json 의 common.format.* 키로 만든다 (형식 문구를 코드에 쓰지 않는다)
// 숫자 묶음 · 요일 이름은 브라우저 Intl 이 준다
import { t } from "./content.ts";
import type { TimeSource } from "./types.ts";

const LOCALE = "ko-KR";

const dowShortF = new Intl.DateTimeFormat(LOCALE, { weekday: "narrow" });
const dowLongF = new Intl.DateTimeFormat(LOCALE, { weekday: "long" });
const numberF = new Intl.NumberFormat(LOCALE);
const two = (n: number) => String(n).padStart(2, "0");

export const fmtDay = (iso: string) => String(new Date(iso).getDate());
export const fmtDow = (iso: string) => t("common.format.weekday-short", { weekday: dowShortF.format(new Date(iso)) });
export const fmtMonthDay = (iso: string) => {
  const d = new Date(iso);
  return t("common.format.date-short", { month: d.getMonth() + 1, day: d.getDate() });
};
/** 「○○○○년 ○월 ○일」 — 올해가 아닌 방문이 섞인 목록의 날짜 (26-2 · qc-01) */
export const fmtFullDate = (iso: string) => {
  const d = new Date(iso);
  return t("common.format.date-full", { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() });
};
export const isThisYear = (iso: string) => new Date(iso).getFullYear() === new Date().getFullYear();
export const fmtLongDate =(iso: string) => {
  const d = new Date(iso);
  return t("common.format.date", { month: d.getMonth() + 1, day: d.getDate(), weekday: dowLongF.format(d) });
};
export const fmtTime = (iso: string) => {
  const d = new Date(iso);
  return t("common.format.time", { hour: two(d.getHours()), minute: two(d.getMinutes()) });
};
export const fmtDateTime = (iso: string) => t("common.format.date-time", { date: fmtLongDate(iso), time: fmtTime(iso) });
/** 시각 출처별 시각 글자 (20-17) — receipt 면 시각 바로 뒤 같은 줄에 「결제」 꼬리말을 붙인다. 줄바꿈 금지 공백으로 묶어 꼬리말이 혼자 다음 줄로 떨어지지 않는다. 그 밖(photo · manual)은 시각만 */
export const fmtTimeBy = (iso: string, source?: TimeSource) => (source === "receipt" ? `${fmtTime(iso)} ${t("screens.visit-detail.default.label-datetime-receipt")}` : fmtTime(iso));
/** 시각 출처별 일시 글자 — unknown 은 호출하는 쪽이 날짜만 보인다 */
export const fmtDateTimeBy = (iso: string, source?: TimeSource) => t("common.format.date-time", { date: fmtLongDate(iso), time: fmtTimeBy(iso, source) });
export const fmtNumber = (n: number) => numberF.format(n);
export const fmtMoney = (n: number) => t("common.format.money", { amount: numberF.format(n) });
export const yearOf = (iso: string) => new Date(iso).getFullYear();
export const monthOf = (iso: string) => new Date(iso).getMonth() + 1;
export const dateInputValue = (iso: string) => iso.slice(0, 10);
export const timeInputValue = (iso: string) => iso.slice(11, 16);
/** 숫자로 시작하는 낱말을 앞 낱말과 붙여(줄바꿈 금지 공백) 「방문 / 11건」처럼 수와 대상이 갈리지 않게 한다 */
export const bindCount = (text: string) => text.replace(/ (?=\d)/g, "\u00A0");

/** 거리 — 1000m 미만은 m, 이상은 km(소수 한 자리) (Q-088 · common.format.distance.*) */
export const fmtDistance = (m: number) => (m < 1000 ? t("common.format.distance.m", { value: numberF.format(Math.round(m)) }) : t("common.format.distance.km", { value: (Math.round(m / 100) / 10).toLocaleString(LOCALE, { minimumFractionDigits: 1, maximumFractionDigits: 1 }) }));
/** 금액 칸 끝 접미 글자 — common.format.money 의 숫자 뒤 글자 */
export const moneySuffix = () => t("common.format.money", { amount: "" }).trim();
/** 입력 칸에 쓰는 쉼표 숫자 — 숫자만 남겨 천 단위로 묶는다 (빈 칸은 그대로) */
export const commaNumber = (raw: string) => {
  const d = raw.replace(/[^\d]/g, "");
  return d === "" ? "" : numberF.format(Number(d));
};
export const digitsOf = (raw: string) => raw.replace(/[,\s]/g, "");

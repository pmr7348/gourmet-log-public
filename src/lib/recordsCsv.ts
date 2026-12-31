// 기록 내보내기 CSV (design/00-prd/export-csv-plan.md) — 순수 함수. 다른 모듈을 부르지 않는다(검사가 node 에서 바로 부른다).
// 글자는 모두 호출하는 쪽이 넘긴다(content.json). 여기에는 문구가 없다.

export type CsvVisit = {
  /** 기기 현지 일시 */
  at: string;
  /** 시각을 모르는 방문 — 시간 칸을 비운다 */
  timeUnknown: boolean;
  place: string | null;
  address: string | null;
  /** price 는 단가 — 0 이면 가격 없음 */
  menus: { name: string; qty: number; price: number }[];
  total: number | null;
  /** 화면에 보이는 평가 · 이유 글자 (이유는 화면 순서) */
  rating: string | null;
  reasons: string[];
};

/** 문구 — key 는 content.json 의 common.csv.* 뒤 이름 */
export type CsvText = (key: string, params?: Record<string, string | number>) => string;

const COLUMNS = ["col-date", "col-time", "col-place", "col-address", "col-menu", "col-total", "col-rating", "col-reason"] as const;

const two = (n: number) => String(n).padStart(2, "0");
/** 기기 현지 날짜 (UTC 로 바꾸지 않는다 — 하루가 밀리지 않게) */
export const localDate = (d: Date) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
const localTime = (d: Date) => `${two(d.getHours())}:${two(d.getMinutes())}`;

/** RFC 4180 — 쉼표 · 큰따옴표 · 줄바꿈이 있으면 큰따옴표로 감싸고 안의 큰따옴표는 두 번 */
const quote = (cell: string) => (/[\u0022,\r\n]/.test(cell) ? `\u0022${cell.replace(/\u0022/g, "\u0022\u0022")}\u0022` : cell);
/** 표 프로그램이 수식으로 실행하지 않게 — 첫 글자가 = + - @ 탭 CR 이면 작은따옴표를 붙인다 */
const guard = (cell: string) => (/^[=+\-@\t\r]/.test(cell) ? `'${cell}` : cell);

function menuText(m: CsvVisit["menus"][number], text: CsvText) {
  const many = m.qty >= 2;
  const priced = m.price > 0;
  const key = many ? (priced ? "menu-name-qty-price" : "menu-name-qty") : priced ? "menu-name-price" : "menu-name";
  return text(key, { name: m.name, qty: m.qty, price: m.price.toLocaleString("ko-KR") });
}

function row(v: CsvVisit, text: CsvText) {
  const d = new Date(v.at);
  const cells = [
    localDate(d),
    v.timeUnknown ? "" : localTime(d),
    v.place ?? "",
    v.address ?? "",
    v.menus.map((m) => menuText(m, text)).join(text("list-separator")),
    v.total === null ? "" : String(v.total),
    v.rating ?? "",
    v.reasons.join(text("list-separator")),
  ];
  // 합계 숫자 칸(COLUMNS 의 col-total)은 수식 보호에서 뺀다
  return cells.map((c, i) => quote(COLUMNS[i] === "col-total" ? c : guard(c))).join(",");
}

/** 방문 한 건이 한 줄 · 최근 방문이 위(화면 목록과 같은 순서). UTF-8 BOM · CRLF. 0건이면 제목 줄만 */
export function buildCsv(visits: CsvVisit[], text: CsvText): string {
  const sorted = [...visits].sort((a, b) => (a.at < b.at ? 1 : -1));
  const lines = [COLUMNS.map((key) => quote(text(key))).join(","), ...sorted.map((v) => row(v, text))];
  return `\uFEFF${lines.join("\r\n")}\r\n`;
}

import { Capacitor } from "@capacitor/core";
import content from "../../design/03-rules/content.json";

type Params = Record<string, string | number>;

/** 경로 키 찾기 — content.json 의 common 은 「nth.ordinal」 처럼 점이 든 키가 있어, 가장 긴 키부터 맞춰 본다 */
function walk(cur: unknown, parts: string[]): string | undefined {
  if (parts.length === 0) return typeof cur === "string" ? cur : undefined;
  if (!cur || typeof cur !== "object") return undefined;
  const obj = cur as Record<string, unknown>;
  for (let i = parts.length; i >= 1; i--) {
    const key = parts.slice(0, i).join(".");
    if (key in obj) {
      const found = walk(obj[key], parts.slice(i));
      if (found !== undefined) return found;
    }
  }
  return undefined;
}

/** 앱 여부 — 모듈 로드 때 한 번만 판정. 개발 서버에서만 주소 `?platform=app` 으로 앱 문구를 미리 볼 수 있다 (배포 빌드에는 남지 않는다) */
export const IS_APP: boolean =
  Capacitor.isNativePlatform() ||
  (import.meta.env.DEV && new URLSearchParams(window.location.search).get("platform") === "app");

/** 앱일 때는 `${path}-app` 키가 있으면 그 값을 먼저, 없으면 원래 키로 돌아간다 */
function lookup(path: string): string | undefined {
  if (IS_APP) {
    const app = walk(content, `${path}-app`.split("."));
    if (app !== undefined) return app;
  }
  return walk(content, path.split("."));
}

/** 짧은 관형어 · 부사 · 이음말은 뒤 낱말과 한 덩어리 — 「이 / 브라우저」 「올린 / 시각」처럼 구 가운데서 줄이 꺾이지 않게 (13-7a · rv-r2-27). 문구 값은 그대로 두고 그릴 때만 묶는다 */
const BIND_WORDS = /(?<![^\s(\[\u2018\u201C\x27\x22])(이|그|저|각|새|한|두|세|더|꼭|및|또|가장|아직|올린|다시|모두|바로|함께|먼저|또는|매우|직접|미리|즉시) (?=\S)/g;
/** 앞 낱말이 뒤 낱말과 짝인 구(「남겨 둔」 「로그인 전」 「둘 다」 「옮기지 않은」 「정하지 못한」 — 본용언 + 부정 보조 용언 · 「평평하게 놓고」 「평평하게 찍을수록」 — 용언을 낱말 묶음(BIND_WORDS)에 넣으면 「놓고 다시 찍거나」처럼 연쇄로 묶여 구가 갈리므로 짝으로만 묶는다 · aa-24 · rv-r2-61) — 앞 낱말만 따로 보면 낱말이 아니라서 짝일 때만 묶는다 (aa-13) */
const BIND_PAIRS = /(?<![^\s])(?:(남겨|로그아웃해) (?=둔(?![^\s]))|(로그인) (?=전(?![^\s]))|(둘) (?=다(?![^\s]))|(지금) (?=위치)|(옮기지) (?=않은(?![^\s]))|(정하지) (?=(?:못한|않고)(?![^\s]))|(평평하게) (?=(?:놓고|찍을수록)(?![^\s]))|(쓸) (?=수(?![^\s]))|(끌) (?=수(?![^\s]))|(알림에) (?=써요(?![^\s]))|(사라질) (?=수(?![^\s]))|(수) (?=없어요(?![^\s]))|(만) (?=14세(?![^\s]))|(때만) (?=써요(?![^\s]))|(프로필) (?=사진)|(휴대폰) (?=설정(?![^\s]))|(볼) (?=수(?![^\s]))|(마쳐) (?=주세요(?![^\s])))/g;
/** 경로 화살표(「휴대폰 설정 → 앱 → 먹었지 → 권한에서」)는 화살표 앞만 묶어 화살표가 줄머리에 오지 않게 한다 — 뒤는 일반 공백이라 긴 문단에서 경로 전체가 한 덩어리가 되어 앞 줄이 짧아지지 않는다. 자리표시 {…} 가 붙은 화살표(「{step1} → {step2}」)는 길이를 몰라 묶지 않는다 (ac-03 · ac-16) */
const ARROW = /(?<=[^\s}]) → (?=[^\s{])/g;
/** 따옴표 속 기능 이름(‘기록 모두 지우기’)은 한 덩어리 — 안쪽 공백을 묶고, 닫는 따옴표 뒤 조사(‘…’를 · ‘…’에서)가 줄머리에 홀로 서지 않게 이어 붙인다 (ac-16) */
const QUOTED = /\u2018([^\u2019\n]{1,24})\u2019/g;
/** 낫표 속 버튼·값 이름(「이 방문에 붙이기」 · 「항상 허용」)도 한 덩어리 — 안쪽 공백을 묶고 닫는 낫표 뒤 조사(를 · 으로 · 이)가 줄머리에 홀로 서지 않게 이어 붙인다 (rn-r1-07 · rn-r1-08) */
const BRACKETED = /\u300C([^\u300D\n]{1,24})\u300D/g;
/** 붙여 쓴 가운뎃점(카카오·Apple)은 줄머리에 홀로 서지 않게 앞뒤를 묶는다 */
const MIDDOT = /(?<=[^\s])·(?=[^\s])/g;
/** 「내보내기 · 사진 제외」(지우기 전 창의 링크)는 한 덩어리 — 좁은 창 · 큰 글씨에서 가운뎃점이 줄 끝 · 줄머리에 서지 않고 「먼저 기록」 뒤에서 넘어간다 (export-csv) */
const EXPORT_TAIL = /내보내기 · 사진 제외/g;
const bindPhrases = (text: string) =>
  text
    .replace(BIND_WORDS, (_whole, w: string) => w + "\u00A0")
    .replace(BIND_PAIRS, (whole: string) => whole.slice(0, -1) + "\u00A0")
    .replace(ARROW, "\u00A0→ ")
    .replace(EXPORT_TAIL, (whole: string) => whole.replace(/ /g, "\u00A0"))
    .replace(QUOTED, (_whole: string, inner: string) => `\u2018${inner.replace(/ /g, "\u00A0")}\u2019`)
    .replace(/\u2019(?=[\uAC00-\uD7A3])/g, () => "\u2019\u2060")
    .replace(BRACKETED, (_whole: string, inner: string) => `\u300C${inner.replace(/ /g, "\u00A0")}\u300D`)
    .replace(/\u300D(?=[\uAC00-\uD7A3])/g, () => "\u300D\u2060")
    .replace(MIDDOT, "\u2060·\u2060");

function fill(raw: string, params?: Params) {
  const text = bindPhrases(raw);
  if (!params) return text;
  return text.replace(/\{(\w+)\}/g, (whole, k: string) => (k in params ? String(params[k]) : whole));
}

/** 문구 헬퍼 — design/03-rules/content.json 의 경로 키로 값을 돌려준다. 없는 키면 콘솔 오류 + 키 문자열 */
export function t(path: string, params?: Params): string {
  const found = lookup(path);
  if (found === undefined) {
    if (import.meta.env.DEV) console.error(`[content] 없는 키: ${path}`);
    return path;
  }
  return fill(found, params);
}

/** 파일에 적는 글 — 줄바꿈 자리를 묶는 글자(NBSP · U+2060)를 넣지 않고 content.json 값 그대로 채운다 */
export function tRaw(path: string, params?: Params): string {
  const found = lookup(path);
  if (found === undefined) {
    if (import.meta.env.DEV) console.error(`[content] 없는 키: ${path}`);
    return path;
  }
  return params ? found.replace(/\{(\w+)\}/g, (whole, k: string) => (k in params ? String(params[k]) : whole)) : found;
}

/** 키가 content.json 에 있을 때만 문구를 돌려준다 (아직 정해지지 않은 키 자리는 비워 둔다 — 문구를 지어 넣지 않는다) */
export function tOpt(path: string, params?: Params): string | undefined {
  const found = lookup(path);
  return found === undefined ? undefined : fill(found, params);
}

/** 「3번째」 · 「2번 방문」처럼 맨 앞이 숫자인 문구를 숫자와 나머지로 나눈다 (도장 안 숫자 · 아래 글자) */
export function splitLead(text: string): { lead: string; rest: string } {
  const m = text.match(/^(\d+)\s*(.*)$/);
  return m ? { lead: m[1], rest: m[2] } : { lead: "", rest: text };
}

import { Fragment } from "react";

/** 한 문장의 끝에서부터 낱말을 모아 공백 제외 6자 이상(최대 3낱말)이 되면 멈추고 그 묶음을 줄바꿈 금지로 둔다 (design-rules 13-7a ③) */
export function splitTail(sentence: string): { head: string; tail: string } {
  const words = sentence.split(" ").filter((w) => w !== "");
  if (words.length <= 1) return { head: "", tail: sentence };
  let taken = 0;
  let chars = 0;
  for (let i = words.length - 1; i >= 0 && taken < 3; i--) {
    taken += 1;
    chars += words[i].length;
    if (chars >= 6) break;
  }
  if (taken >= words.length) return { head: "", tail: sentence };
  return { head: words.slice(0, words.length - taken).join(" "), tail: words.slice(words.length - taken).join(" ") };
}

/**
 * 두 문장 이상 글 — 문장마다 한 줄씩(`.copy-sentence`, 마침표 · 물음표 · 느낌표 뒤 공백에서 나눔)
 * 각 문장의 짧은 끝말은 `.nowrap` 으로 묶어 한 낱말 줄 · 구 가운데 꺾임을 막는다 (13-7a ② ③).
 * content.json 문구는 그대로 두고 여기서만 나눈다.
 */
export function Sentences({ text, phrases = false }: { text: string; phrases?: boolean }) {
  const parts = text.split(/(?<=[.?!])\s+/).filter((s) => s !== "");
  return (
    <>
      {parts.map((s, i) => {
        const { head, tail } = splitTail(s);
        // phrases — 쉼표 · 「-면」 뒤에서만 꺾는다. 그런 자리가 없는 문장은 끝말 묶음 그대로
        const chunks = phrases ? s.split(/(?<=[,면])\s+/) : [];
        if (chunks.length > 1)
          return (
            <span key={i} className="copy-sentence">
              {chunks.map((c, k) => (
                <Fragment key={k}>
                  {k > 0 ? " " : null}
                  <span className="copy-phrase">{c}</span>
                </Fragment>
              ))}
            </span>
          );
        return (
          <span key={i} className="copy-sentence">
            {head === "" ? (
              tail
            ) : (
              <Fragment>
                {head}{" "}
                <span className="nowrap">{tail}</span>
              </Fragment>
            )}
          </span>
        );
      })}
    </>
  );
}

/** 쉼표 · 「-면」 으로 끝나는 말 뒤에서만 줄바꿈 자리 — 덩어리는 줄 안에서 끊지 않는다 (design-rules 24-5). 문구는 그대로 */
const BREAK_AFTER = /[,면]$/;
/** 한 줄에 들어가는 글자 수 상한(공백 포함) — 가장 좁은 폭 326px · 본문 14px 기준 한글 약 23자에서 여유 1자 (24-1) */
const MAX_LINE_CHARS = 22;

export function Chunks({ text }: { text: string }) {
  const parts = text.split(/(?<=[,면])\s+/);
  return (
    <>
      {parts.map((s, i) => (
        <Fragment key={i}>
          {i > 0 ? " " : null}
          <span className="chunk">{s}</span>
        </Fragment>
      ))}
    </>
  );
}

/**
 * 한 문장을 항상 두 줄로 (design-rules 24-1 · 24-5 · pv-ov-07). 문구는 그대로.
 * 끊는 자리(쉼표 · 「-면」 뒤 — Chunks 와 같은 판정)가 있으면 그중 글자 수가 가장 균형 잡힌 곳에서,
 * 두 덩어리 중 하나라도 한 줄 상한을 넘으면 쓰지 않는다. 쓸 자리가 없으면 모든 낱말 경계 중 글자 수가 가장 비슷한 곳에서 나눈다.
 */
export function TwoLines({ text }: { text: string }) {
  const words = text.split(" ");
  const all: number[] = [];
  for (let i = 1; i < words.length; i++) all.push(i);
  const fits = (i: number) => words.slice(0, i).join(" ").length <= MAX_LINE_CHARS && words.slice(i).join(" ").length <= MAX_LINE_CHARS;
  const marked = all.filter((i) => BREAK_AFTER.test(words[i - 1]) && fits(i));
  const candidates = marked.length > 0 ? marked : all;
  let best = candidates[0] ?? 1;
  let diff = Infinity;
  for (const i of candidates) {
    const d = Math.abs(words.slice(0, i).join(" ").length - words.slice(i).join(" ").length);
    if (d < diff) {
      diff = d;
      best = i;
    }
  }
  return (
    <>
      <span className="chunk chunk--line">{words.slice(0, best).join(" ")}</span>{" "}
      <span className="chunk chunk--line">{words.slice(best).join(" ")}</span>
    </>
  );
}

// 문장 안에서 먼저 꺾이는 자리 — 쉼표 · 「-아도」 · 「휴대폰이」 · 「-한 뒤」 · 「허용하고」 · 「-이라면」 · 「-진부터」 · 「고르면」 · 「없다면」 · 「바꾼 뒤」 뒤 (design-rules 30-8 · fr-r1-11 · fr-r2-03 · fr-r3-03). 글자는 코드에 두지 않고 유니코드로 적는다
const PHRASE_BREAK = /(?<=,|\uC544\uB3C4|\uD3F0\uC774|\uD55C \uB4A4|\uC6A9\uD558\uACE0|\uC774\uB77C\uBA74|\uC9C4\uBD80\uD130|\uACE0\uB974\uBA74|\uC5C6\uB2E4\uBA74|\uAFBC \uB4A4)\s+/;

// 한 자리에서만 쓰는 꺾는 자리 — 「사진첩에서」 · 「-장은」 · 「사진은」 뒤 (fr-r3-03)
export const AFTER_ROLL = /(?<=\uCCA9\uC5D0\uC11C)\s+/;
export const AFTER_COUNT = /(?<=\uC7A5\uC740)\s+/;
export const AFTER_PHOTO = /(?<=\uC9C4\uC740)\s+/;

/** Sentences 처럼 문장마다 한 줄 + 문장 안은 뜻 덩어리에서 먼저 꺾는다(자리를 주면 그 자리에서). 문구는 그대로 */
export function Phrases({ text, at = PHRASE_BREAK }: { text: string; at?: RegExp }) {
  return (
    <>
      {text.split(/(?<=[.?!])\s+/).map((sentence) => (
        <span key={sentence} className="copy-sentence">
          {sentence.split(at).map((c, i) => (
            <Fragment key={c}>
              {i > 0 ? " " : null}
              <span className="copy-phrase">{c}</span>
            </Fragment>
          ))}
        </span>
      ))}
    </>
  );
}

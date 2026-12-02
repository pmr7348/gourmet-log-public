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
export function Sentences({ text }: { text: string }) {
  const parts = text.split(/(?<=[.?!])\s+/).filter((s) => s !== "");
  return (
    <>
      {parts.map((s, i) => {
        const { head, tail } = splitTail(s);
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

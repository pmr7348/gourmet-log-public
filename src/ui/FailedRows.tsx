import { ActionButton, Text } from "@seed-design/react";
import { t } from "../lib/content.ts";
import { fmtNumber } from "../lib/format.ts";
import { svgs } from "./icons.tsx";

const SHOWN = 3;

/** 못 읽은 사진 단서 — 고른 순서 · 파일 이름, 셋까지 + 「외 n장」. summary 가 있으면 한 줄 요약으로 접는다 (design-rules 30-10 · 30-11) */
export function FailedRows({ failed, ns, summary, single }: { /** 한 장만 골랐다 — 순서 없이 파일 이름만, 이름을 모르면 줄이 없다 (fr-r1-09) */ single?: boolean; failed: { order: number; name: string; nameOnly?: boolean }[]; ns: "screens.register-confirm.read-failed" | "screens.scan.done-read-partial"; summary?: { open: boolean; onToggle: () => void } }) {
  // 다시 고르기에서 새로 빠진 것은 처음 고른 순서와 섞이지 않게 파일 이름만 (flows F28)
  const line = (f: { order: number; name: string; nameOnly?: boolean }) => t(`${ns}.${!f.name ? "failed-item-no-name" : single || f.nameOnly ? "failed-item-name" : "failed-item"}`, { order: f.order, name: f.name });
  if (single && !failed[0]?.name) return null;
  // 접은 한 줄은 순서가 있는 사진으로 — 남은 것이 모두 이름만인 사진이면 접지 않는다
  const first = failed.find((f) => !f.nameOnly);
  if (summary && !summary.open && first) {
    return (
      <div className="failed-summary">
        <Text textStyle="t3Regular" color="fg.neutral" className="copy copy--anywhere tnum" data-testid="failed-summary">
          {t("screens.scan.done-read-partial.failed-summary", { order: first.order, name: first.name, n: fmtNumber(failed.length - 1) })}
        </Text>
        <Toggle open={false} onToggle={summary.onToggle} />
      </div>
    );
  }
  return (
    <>
      <ul className="failed-rows" data-testid="failed-rows">
        {failed.slice(0, SHOWN).map((f) => (
          <li key={f.order}>
            <Text textStyle="t3Regular" color="fg.neutral" className="copy copy--anywhere tnum">
              {line(f)}
            </Text>
          </li>
        ))}
        {failed.length > SHOWN ? (
          <li>
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy tnum" data-testid="failed-more">
              {t(`${ns}.failed-more`, { n: fmtNumber(failed.length - SHOWN) })}
            </Text>
          </li>
        ) : null}
      </ul>
      {summary && first ? <Toggle open onToggle={summary.onToggle} /> : null}
    </>
  );
}

function Toggle({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  return (
    <ActionButton variant="ghost" size="small" aria-expanded={open} data-testid="read-failed-list-toggle" data-hit="x12" onClick={onToggle} style={{ alignSelf: "flex-start", marginInlineStart: "calc(-1 * var(--seed-dimension-x3_5))", minHeight: "var(--seed-dimension-x12)" }}>
      {t("screens.scan.done-read-partial.read-failed-list-toggle")}
      <span className="failed-chevron" aria-hidden>
        {svgs.chevronDown}
      </span>
    </ActionButton>
  );
}

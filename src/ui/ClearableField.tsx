import { TextField } from "@seed-design/react";
import { useRef } from "react";
import type { ReactNode } from "react";
import { t } from "../lib/content.ts";
import { Ico, svgs } from "./icons.tsx";

/** 입력 칸 + 글자가 있을 때만 오른쪽 끝 × (눌림 x12). 누른 뒤 포커스는 칸에 남는다 (13-8 · Q-038) */
export function ClearableField({ value, onChange, placeholder, ariaLabel, testId, prefix, onSubmit, onComposing }: { value: string; onChange: (v: string) => void; placeholder: string; ariaLabel: string; testId: string; prefix?: ReactNode; /** 키보드의 검색 · 엔터 (글자 조합 중에는 부르지 않는다) */ onSubmit?: () => void; /** 글자 조합(IME) 시작 · 끝 */ onComposing?: (composing: boolean) => void }) {
  const input = useRef<HTMLInputElement>(null);
  return (
    <div style={{ position: "relative" }}>
      <TextField.Root>
        {prefix}
        <TextField.Input
          ref={input}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onCompositionStart={onComposing ? () => onComposing(true) : undefined}
          onCompositionEnd={onComposing ? () => onComposing(false) : undefined}
          onKeyDown={
            onSubmit
              ? (e) => {
                  if (e.key === "Enter" && !e.nativeEvent.isComposing) onSubmit();
                }
              : undefined
          }
          enterKeyHint={onSubmit ? "search" : undefined}
          placeholder={placeholder} aria-label={ariaLabel} data-testid={testId} autoFocus={false} style={value ? { paddingInlineEnd: "var(--seed-dimension-x12)" } : undefined} />
      </TextField.Root>
      {value ? (
        <button
          type="button"
          aria-label={t("screens.register-confirm.find-place-empty.clear-query")}
          data-testid={`${testId}-clear`}
          className="field-clear focusable"
          onMouseDown={(e) => e.preventDefault()}
          onClick={() => {
            onChange("");
            input.current?.focus();
          }}
        >
          <Ico svg={svgs.close} size="x4" color="fg.neutralMuted" />
        </button>
      ) : null}
    </div>
  );
}

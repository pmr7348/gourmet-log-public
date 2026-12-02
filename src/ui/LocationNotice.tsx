import { Callout, Text } from "@seed-design/react";
import { t } from "../lib/content.ts";
import { Sentences } from "./Copy.tsx";
import { Gutter } from "./Frame.tsx";

const KEY = "screens.register-confirm.default.location-send-notice";

/** 위치를 카카오로 보내는 칸의 고지 (pc-104) — 줄형(기본 · 18-3 ②) 과 상자형(empty-recent 에만 · boxed). 같은 문구 · 같은 testid */
export function LocationNotice({ line, bare, boxed }: { line?: boolean; /** 상자형 — empty-recent 에만 (18-3 ②). 안 주면 그 밖 모든 칸은 줄형(위아래 x3) */ boxed?: boolean; /** 이미 좌우 여백 안에 있는 자리(빈 상태 맨 아래)용 — 여백 · 위아래 간격을 두지 않는다 */ bare?: boolean }) {
  if (!boxed) {
    // 줄형 — 면 · 모서리 · 아이콘 없음, 문장 단위 줄 나눔 (18-3 ②, pl-02 · pl-04). line = 기준 줄 아래(아래 x3만) · 아니면 위아래 x3
    return (
      <Gutter style={line ? { paddingBottom: "var(--seed-dimension-x3)" } : { paddingBlock: "var(--seed-dimension-x3)" }}>
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="location-send-notice">
          <Sentences text={t(KEY)} />
        </Text>
      </Gutter>
    );
  }
  const box = (
    <Callout.Root tone="neutral" data-testid="location-send-notice" style={{ borderRadius: "var(--seed-radius-r3)" }}>
      <Callout.Content>
        <Callout.Description className="copy">
          <Sentences text={t(KEY)} />
        </Callout.Description>
      </Callout.Content>
    </Callout.Root>
  );
  return bare ? box : <Gutter style={{ paddingBlock: "var(--seed-dimension-x3)" }}>{box}</Gutter>;
}

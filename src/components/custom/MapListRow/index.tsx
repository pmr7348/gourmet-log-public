import { Text } from "@seed-design/react";
import type { ReactNode } from "react";
import { Ico, svgs } from "../../../ui/icons.tsx";

type Props = {
  name: string;
  /** 「n번 방문」 글자 — 문구는 부르는 쪽이 content 키로 만든다 */
  visitsLabel: string;
  /** action: 오른쪽 버튼 하나만 눌린다(줄 전체는 아님) · chevron: 줄 전체가 눌리고 오른쪽에 › */
  trailing: "action" | "chevron";
  /** trailing=action 일 때 오른쪽 버튼 */
  action?: ReactNode;
  /** trailing=action 일 때 이름 열 시작선에서 줄 아래에 서는 읽는 글 (방문 둘 이상일 때만 — 방문 1건 줄에는 줄 자체가 없다) */
  note?: string;
  onPress?: () => void;
  testId?: string;
  noteTestId?: string;
};

/** 시트 안 식당 줄 (19-7) — 이름 t5Bold 한 줄 말줄임 → 아래 x1 「n번 방문」. 최소 높이 x16 · 위아래 x3 · 좌우 gutter. 말줄임이어도 오른쪽 열은 밀리지 않는다 */
export function MapListRow({ name, visitsLabel, trailing, action, note, onPress, testId, noteTestId }: Props) {
  const body = (
    <>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--seed-dimension-x3)", width: "100%" }}>
        <div style={{ flex: "1 1 0", minWidth: 0, textAlign: "start" }}>
          <Text textStyle="t5Bold" color="fg.neutral" style={{ display: "block", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {name}
          </Text>
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="tnum" style={{ display: "block", marginTop: "var(--seed-dimension-x1)" }}>
            {visitsLabel}
          </Text>
        </div>
        {trailing === "chevron" ? <Ico svg={svgs.chevron} size="x5" color="fg.neutralSubtle" /> : action}
      </div>
      {trailing === "action" && note ? (
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid={noteTestId} style={{ marginTop: "var(--seed-dimension-x2)" }}>
          {note}
        </Text>
      ) : null}
    </>
  );
  const pad = { minHeight: "var(--seed-dimension-x16)", paddingBlock: "var(--seed-dimension-x3)", paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", boxSizing: "border-box", width: "100%" } as const;
  if (trailing === "chevron")
    return (
      <button type="button" className="press focusable map-list-row" data-testid={testId} onClick={onPress} style={{ ...pad, display: "block", border: 0, background: "transparent", cursor: "pointer", textAlign: "start" }}>
        {body}
      </button>
    );
  return (
    <div data-testid={testId} className="map-list-row" style={{ ...pad, display: "flex", flexDirection: "column", justifyContent: "center" }}>
      {body}
    </div>
  );
}

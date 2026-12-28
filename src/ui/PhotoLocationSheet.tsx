import { ActionButton, BottomSheet, Text } from "@seed-design/react";
import { useRef } from "react";
import { t } from "../lib/content.ts";
import { useSheetRequest } from "../lib/photoGate.ts";
import { Phrases } from "./Copy.tsx";

const k = "common.photo-location-sheet";

/** 사진 속 위치를 읽기 전 안내 — 뒤로 · 바깥 누름은 고르기 전체를 그만둔다 (design-rules 30-8 · flows F27) */
export function PhotoLocationSheet() {
  const request = useSheetRequest();
  // 닫히는 동안 글이 바뀌지 않게 마지막 요청의 값을 남겨 둔다
  const later = useRef(false);
  const inherit = useRef(false);
  if (request) {
    later.current = request.later;
    inherit.current = request.inherit;
  }
  const body = (key: string) => (
    <Text textStyle="t4Regular" color="fg.neutral" className="copy">
      <Phrases text={t(`${k}.${key}`)} />
    </Text>
  );
  const button = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;
  return (
    <BottomSheet.Root open={request !== null} onOpenChange={(open: boolean) => (open ? undefined : request?.answer("cancel"))}>
      <BottomSheet.Positioner>
        <BottomSheet.Backdrop data-scrim-inherit={inherit.current ? "" : undefined} />
        <BottomSheet.Content data-testid="photo-location-sheet" className="photo-sheet">
          <BottomSheet.Header>
            <BottomSheet.Title>{t(`${k}.title`)}</BottomSheet.Title>
          </BottomSheet.Header>
          <BottomSheet.Body className="photo-sheet__body">
            <div className="photo-sheet__para">
              {body("body-location")}
              {body("body-picked")}
              <div className="photo-sheet__optional">
                <Text textStyle="t4Bold" color="fg.neutral" className="copy">
                  <Phrases text={t(`${k}.body-optional`)} />
                </Text>
              </div>
            </div>
          </BottomSheet.Body>
          <BottomSheet.Footer>
            <div className="photo-sheet__actions">
              <ActionButton variant="brandSolid" size="large" data-testid="photo-location-continue" className="wrap-btn" onClick={() => request?.answer("continue")} style={button}>
                {t(`${k}.continue`)}
              </ActionButton>
              <ActionButton variant="neutralOutline" size="large" data-testid="photo-location-skip" className="wrap-btn" onClick={() => request?.answer("skip")} style={button}>
                {t(`${k}.${later.current ? "later" : "skip"}`)}
              </ActionButton>
            </div>
          </BottomSheet.Footer>
        </BottomSheet.Content>
      </BottomSheet.Positioner>
    </BottomSheet.Root>
  );
}

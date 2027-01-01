import { Capacitor } from "@capacitor/core";
import { ActionButton, BottomSheet, Text } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import { NumberedSteps } from "../components/custom/NumberedSteps/index.tsx";
import { IS_APP, t } from "../lib/content.ts";
import { holdBack } from "../lib/router.tsx";
import { Sentences } from "./Copy.tsx";

const g = "common.camera-location-guide";

/** 아이폰 · 아이패드에서 열었는가 — 아이패드 사파리는 맥으로 알려 손가락 입력으로 가른다 (flows F29-b) */
const onIphone = () => Capacitor.getPlatform() === "ios" || (!IS_APP && (/iPhone|iPad|iPod/.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1)));

type Props = {
  /** 안내 글 키의 앞부분 — 앱이면 `-app` 키를 읽는다 */
  ns: string;
  align: "center" | "left";
  /** 아직 저장 전인 기록에서 연 창 — 「지금 기록부터 마쳐 주세요」를 함께 */
  finishFirst?: boolean;
  /** 아이폰 순서를 먼저 (캡처 픽스처) — 없으면 여는 기기로 정한다 */
  iphoneFirst?: boolean;
};

/** 카메라 위치 태그 안내 한 줄 + 「켜는 방법 보기」 + 켜는 방법 창 (design-rules 31 · flows F29) — 등록 확인과 정리 끝이 함께 쓴다 */
export function LocationTagNote({ ns, align, finishFirst, iphoneFirst }: Props) {
  const [open, setOpen] = useState(false);
  const release = useRef<(() => void) | null>(null);
  const show = () => {
    release.current?.();
    release.current = holdBack(() => setOpen(false));
    setOpen(true);
  };
  const hide = () => {
    release.current?.();
    release.current = null;
    setOpen(false);
  };
  useEffect(() => () => release.current?.(), []);
  return (
    <>
      <div className={`loc-tag loc-tag--${align}`}>
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="location-tag-note">
          <Sentences text={t(`${ns}.location-tag-note`)} />
        </Text>
        <ActionButton variant="ghost" size="small" className="loc-tag__open" data-testid="location-guide-open" aria-haspopup="dialog" onClick={show}>
          {t("common.location-guide-open")}
        </ActionButton>
      </div>
      <Guide open={open} onClose={hide} finishFirst={finishFirst} iphoneFirst={iphoneFirst ?? onIphone()} />
    </>
  );
}

/** 창 내용이 창 최대 높이보다 길 때만 data-tall — 흐림 · 아래 여백과 무관한 값으로 재서 출렁이지 않는다 (17-3 과 같은 방식) */
function watchTall(body: HTMLDivElement | null) {
  const sheet = body?.parentElement;
  const content = body?.firstElementChild as HTMLElement | null;
  if (!body || !sheet || !content) return;
  let frame = 0;
  const check = () => {
    frame = 0;
    const max = parseFloat(getComputedStyle(sheet).maxHeight);
    body.toggleAttribute("data-tall", sheet.offsetHeight - body.offsetHeight + content.offsetHeight > max + 0.5);
  };
  const later = () => {
    frame ||= window.requestAnimationFrame(check);
  };
  const sizes = new ResizeObserver(later);
  sizes.observe(content);
  sizes.observe(sheet);
  window.addEventListener("resize", later);
  check();
  return () => {
    window.cancelAnimationFrame(frame);
    sizes.disconnect();
    window.removeEventListener("resize", later);
  };
}

function Guide({ open, onClose, finishFirst, iphoneFirst }: { open: boolean; onClose: () => void; finishFirst?: boolean; iphoneFirst: boolean }) {
  const group = (device: "galaxy" | "iphone", steps: number) => (
    <section key={device} className="loc-guide__group" data-testid={`location-guide-${device}`}>
      <Text as="h3" textStyle="t4Bold" color="fg.neutral" className="copy loc-guide__device">
        {t(`${g}.${device}-title`)}
      </Text>
      <NumberedSteps variant="plain" testId={`${device}-steps`} itemTestId={`${device}-step`} items={Array.from({ length: steps }, (_, i) => t(`${g}.${device}-step-${i + 1}`))} />
    </section>
  );
  const groups = [group("galaxy", 3), group("iphone", 4)];
  return (
    <BottomSheet.Root open={open} autoFocus onOpenChange={(o: boolean) => (o ? undefined : onClose())}>
      <BottomSheet.Positioner>
        <BottomSheet.Backdrop />
        <BottomSheet.Content data-testid="camera-location-guide" className="loc-guide">
          <BottomSheet.Handle />
          <BottomSheet.Header>
            <BottomSheet.Title>{t(`${g}.title`)}</BottomSheet.Title>
          </BottomSheet.Header>
          <BottomSheet.Body ref={watchTall} className="loc-guide__body">
            <div>
              <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="location-guide-after-note">
                {t(`${g}.after-note`)}
              </Text>
              {finishFirst ? (
                <Text textStyle="t4Bold" color="fg.neutral" className="copy loc-guide__finish" data-testid="location-guide-finish-first">
                  {t(`${g}.finish-first`)}
                </Text>
              ) : null}
              {IS_APP ? null : (
                <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy loc-guide__web" data-testid="location-guide-web-note">
                  <Sentences text={t(`${g}.web-note`)} />
                </Text>
              )}
              {iphoneFirst ? [groups[1], groups[0]] : groups}
              <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy loc-guide__variation" data-testid="location-guide-variation-note">
                {t(`${g}.variation-note`)}
              </Text>
            </div>
          </BottomSheet.Body>
          <BottomSheet.Footer>
            <ActionButton variant="neutralOutline" size="large" data-testid="camera-location-guide-close" onClick={onClose} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)", minHeight: "var(--seed-dimension-x12)" }}>
              {t(`${g}.close`)}
            </ActionButton>
          </BottomSheet.Footer>
        </BottomSheet.Content>
      </BottomSheet.Positioner>
    </BottomSheet.Root>
  );
}

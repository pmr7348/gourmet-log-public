import { ActionButton, ContentPlaceholder, Text, VStack } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import { CameraViewfinder } from "../../components/custom/CameraViewfinder/index.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { PrivacyNote } from "../../components/custom/PrivacyNote/index.tsx";
import { ShutterButton } from "../../components/custom/ShutterButton/index.tsx";
import { grabFrame, openCamera, stopStream } from "../../lib/camera.ts";
import type { CameraMock, CameraWhy } from "../../lib/camera.ts";
import { IS_APP, t } from "../../lib/content.ts";
import { goBack, navigate } from "../../lib/router.tsx";
import { pickFiles, preparePicked } from "../../lib/upload.ts";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { ocrImageOf } from "../../lib/receiptOcr.ts";
import { basePath, peekShot, setShot, startRead, stepUrl, toUnavailable } from "./flow.ts";
import type { Step } from "./flow.ts";

const rk = "screens.receipt";
const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;
const ART = "/assets/2d-graphic/illustrations/receipt-a.svg";

/** 고르기 길 — 사진을 고르면 읽으러 간다. 창을 닫으면 그대로 */
async function choose(from: Step, id?: string, capture = false) {
  const files = await pickFiles(false, capture);
  if (!files.length) return;
  const [p] = await preparePicked(files);
  const image = await ocrImageOf(files[0]);
  startRead({ photo: p?.photo, takenAt: p?.takenAt, takenAtKnown: p?.takenAtKnown, image }, from, id);
}

/** 본문 안 고지 자리 — 위 요소 바로 아래 x3 · 바닥 여백 x3 (20-20 ① ②). 하단 바에는 버튼만 선다 */
const BodyNotice = () => (
  <div style={{ paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", paddingTop: "var(--seed-dimension-x3)", paddingBottom: "var(--seed-dimension-x3)", flex: "none" }}>
    <Notice />
  </div>
);

const Notice = () => <PrivacyNote form="box" testId="receipt-ocr-notice" summaryKey={`${rk}.default.receipt-ocr-notice`} toggleKey={`${rk}.default.privacy-detail-toggle`} detailKey={`${rk}.default.privacy-detail`} />;

/** camera-starting · camera — 촬영 화면 (앱에서 유일한 어두운 화면) */
export function CameraStep({ id, mock }: { id?: string; mock?: CameraMock }) {
  const [live, setLive] = useState(false);
  const [flash, setFlash] = useState(false);
  const [busy, setBusy] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const stream = useRef<MediaStream | null>(null);

  useEffect(() => {
    let alive = true;
    document.querySelector<HTMLElement>('[data-testid="camera-close"]')?.focus({ preventScroll: true });
    void openCamera(mock).then((r) => {
      if (!alive) {
        if (r.ok) stopStream(r.stream);
        return;
      }
      if (!r.ok) {
        toUnavailable(r.why, id);
        return;
      }
      stream.current = r.stream;
      if (video.current) {
        video.current.srcObject = r.stream;
        void video.current.play().catch(() => undefined);
      }
      setLive(true);
    });
    return () => {
      alive = false;
      stopStream(stream.current);
      stream.current = null;
    };
  }, []);

  // 셔터 → 번쩍임(d1 + d3) → 확인 화면. 번쩍임과 화면 전환은 동시에 돌지 않는다 (6-11 ⑧)
  const press = () => {
    if (!live || busy || !video.current) return;
    const f = grabFrame(video.current);
    if (!f) return;
    setBusy(true);
    video.current.pause();
    setShot(f);
    setFlash(true);
    window.setTimeout(() => setFlash(false), 60);
    window.setTimeout(() => void navigate(stepUrl(id, "review")), 60 + 150 + 40);
  };

  const key = live ? "camera" : "camera-starting";
  return (
    <Frame className="app-frame--bar camera-frame">
      <div className="camera-close-row">
        <ActionButton variant="ghost" size="small" layout="iconOnly" className="camera-close" aria-label={t(`${rk}.camera.camera-close`)} data-testid="camera-close" onClick={() => goBack(basePath(id))}>
          <Ico svg={svgs.close} size="x6" color="fg.neutralInverted" />
        </ActionButton>
      </div>
      <div className="camera-stage">
        <CameraViewfinder ref={video} live={live} flash={flash} />
        <div key={key} className="camera-hint camera-hint-in" role="status" aria-live="polite">
          <Text textStyle="t4Regular" color="fg.neutralInverted" className="copy" data-testid="camera-hint">
            {t(`${rk}.${key}.camera-hint`)}
          </Text>
        </div>
      </div>
      <div className="camera-controls">
        <ActionButton variant="ghost" size="medium" className="camera-pick" data-testid="camera-pick-instead" onClick={() => void choose("camera", id)}>
          {t(`${rk}.camera.camera-pick-instead`)}
        </ActionButton>
        <ShutterButton label={t(`${rk}.camera.camera-shutter`)} disabled={!live || busy} onPress={press} />
        <span aria-hidden />
      </div>
    </Frame>
  );
}

/** camera-review — 찍은 사진 확인 (밝은 화면). 뒤로 = 「다시 찍기」 */
export function ReviewStep({ id, fixturePhoto }: { id?: string; fixturePhoto?: string }) {
  const s = peekShot();
  const photo = s?.photo ?? fixturePhoto;
  useEffect(() => {
    document.querySelector<HTMLElement>('[data-testid="use-photo"]')?.focus({ preventScroll: true });
    if (!photo) void navigate(basePath(id), { replace: true });
  }, []);
  if (!photo) return null;
  return (
    <Frame
      bottom={
        <div className="bottom-bar">
          <VStack gap="x2">
            <div className="two-buttons">
              <ActionButton variant="neutralOutline" size="large" data-testid="retake-photo" onClick={() => goBack(basePath(id))} style={btn}>
                {t(`${rk}.camera-review.retake-photo`)}
              </ActionButton>
              <ActionButton variant="brandSolid" size="large" data-testid="use-photo" onClick={() => startRead({ photo, takenAt: s?.takenAt, image: photo }, "review", id)} style={btn}>
                {t(`${rk}.camera-review.use-photo`)}
              </ActionButton>
            </div>
          </VStack>
        </div>
      }
    >
      <ScreenTopBar variant="plain" title={t(`${rk}.default.nav-title`)} />
      <div className="camera-review-photo" data-testid="camera-review-photo">
        <img src={photo} alt={t(`${rk}.camera-review.camera-review-photo`)} />
      </div>
      <BodyNotice />
    </Frame>
  );
}

/** camera-unavailable(막아 둠) · -dismissed · -no-device · -unsupported — 카메라를 쓸 수 없음 (밝은 화면, 같은 짜임 · 같은 자리) */
export function UnavailableStep({ id, why }: { id?: string; why: CameraWhy }) {
  const state = why === "blocked" ? "camera-unavailable" : why === "dismissed" ? "camera-dismissed" : why === "no-device" ? "camera-unavailable-no-device" : "camera-unavailable-unsupported";
  // 앱: 「휴대폰으로 찍기」(파일 입력 capture)는 안드로이드 앱 안에서 카메라 대신 사진 고르기 창이 떠서 숨기고, 「사진에서 고르기」 하나를 주 버튼으로 (ac-01)
  const only = why === "no-device" || (IS_APP && why !== "dismissed");
  const pick = (
    <ActionButton variant={only ? "brandSolid" : "neutralOutline"} size="large" data-testid="pick-receipt" onClick={() => void choose("unavail", id)} style={btn}>
      {t(`${rk}.default.pick-receipt`)}
    </ActionButton>
  );
  return (
    <Frame
      bottom={
        <div className="bottom-bar">
          <VStack gap="x2">
            {only ? (
              pick
            ) : (
              <div className="two-buttons">
                {pick}
                {why === "dismissed" ? (
                  <ActionButton variant="brandSolid" size="large" data-testid="retry-camera" onClick={() => void navigate(stepUrl(id, "camera"), { replace: true })} style={btn}>
                    {t(`${rk}.camera-dismissed.retry-camera`)}
                  </ActionButton>
                ) : (
                  <ActionButton variant="brandSolid" size="large" data-testid="use-phone-camera" onClick={() => void choose("unavail", id, true)} style={btn}>
                    {t(`${rk}.camera-unavailable.use-phone-camera`)}
                  </ActionButton>
                )}
              </div>
            )}
          </VStack>
        </div>
      }
    >
      <ScreenTopBar variant="plain" title={t(`${rk}.default.nav-title`)} />
      <VStack align="center" justify="center" gap="x6" style={{ flex: 1, paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", paddingBlock: "var(--seed-dimension-x8)" }}>
        <ContentPlaceholder.Root style={{ width: "calc(var(--seed-dimension-x16) * 3.5)", height: "auto", aspectRatio: "4 / 3", backgroundColor: "transparent" }}>
          <ContentPlaceholder.Asset>
            <img src={ART} alt={""} style={{ display: "block", width: "100%", height: "100%" }} />
          </ContentPlaceholder.Asset>
        </ContentPlaceholder.Root>
        {/* 이유 안내 바로 아래 x3에 고지 상자 (20-20 ①) */}
        <VStack gap="x3" align="center" style={{ width: "100%" }}>
          <div role="status" aria-live="polite" style={{ textAlign: "center", maxWidth: "calc(var(--seed-dimension-x16) * 5)" }}>
            <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="camera-unavailable-note">
              {IS_APP ? <Sentences text={t(`${rk}.${state}.camera-unavailable-note`)} /> : t(`${rk}.${state}.camera-unavailable-note`)}
            </Text>
          </div>
          <div style={{ width: "100%" }}>
            <Notice />
          </div>
        </VStack>
      </VStack>
    </Frame>
  );
}

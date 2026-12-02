import { forwardRef } from "react";

type Props = {
  /** 영상이 나오는지 (나오기 전에는 칸이 화면 바탕과 같은 먹) */
  live: boolean;
  /** 찍힘 번쩍임 */
  flash: boolean;
};

/** 영수증 영상 칸 + 가이드 프레임 (CameraViewfinder · design-rules 13-16 ②) — 프레임 밖 띠는 bg-overlay, 프레임은 눌리지 않는다 */
export const CameraViewfinder = forwardRef<HTMLVideoElement, Props>(function CameraViewfinder({ live, flash }, ref) {
  return (
    <div className="camera-viewfinder" data-testid="camera-viewfinder">
      <video ref={ref} className={live ? "camera-video" : "camera-video camera-video--off"} autoPlay playsInline muted aria-hidden />
      <div className="camera-guide" data-testid="camera-guide-frame" aria-hidden>
        <span className="camera-bracket camera-bracket--tl" />
        <span className="camera-bracket camera-bracket--tr" />
        <span className="camera-bracket camera-bracket--bl" />
        <span className="camera-bracket camera-bracket--br" />
      </div>
      <div className="camera-flash" data-on={flash ? "true" : "false"} aria-hidden data-testid="camera-flash" />
    </div>
  );
});

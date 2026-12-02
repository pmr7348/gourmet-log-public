import { useState } from "react";
import type { CSSProperties } from "react";

/** 그림 한 장 — 파일이 아직 없거나 못 불러와도 깨진 이미지를 보이지 않는다 (자리만 비운다) */
export function Art({ src, alt = "", style, className }: { src: string; alt?: string; style?: CSSProperties; className?: string }) {
  const [failed, setFailed] = useState(false);
  if (failed) return <span aria-hidden className={className} style={{ display: "block", ...style }} />;
  return <img src={src} alt={alt} className={className} style={style} onError={() => setFailed(true)} />;
}

export const ART = "/assets/2d-graphic/";
export const art = (path: string) => `${ART}${path}`;

/** 그림 후보를 차례로 시도한다 — 새 그림 → 예전 그림 → 자리만 비움 (깨진 이미지 없음) */
export function ArtChain({ srcs, alt = "", style, className }: { srcs: string[]; alt?: string; style?: CSSProperties; className?: string }) {
  const [step, setStep] = useState(0);
  if (step >= srcs.length) return <span aria-hidden className={className} style={{ display: "block", ...style }} />;
  return <img src={srcs[step]} alt={alt} className={className} style={style} onError={() => setStep(step + 1)} />;
}

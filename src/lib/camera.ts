// 영수증 찍기 — 후면 카메라 한 장 (design-rules 13-16). 영상은 저장하지 않고 찍은 프레임 한 장만 쓴다.

export type CameraWhy = "blocked" | "dismissed" | "no-device" | "unsupported";
export type CameraOpen = { ok: true; stream: MediaStream } | { ok: false; why: CameraWhy };
/** 개발 서버의 ?state= 주소에서 시나리오가 주는 가짜 카메라 — ok 고정 영수증 영상 · pending 권한 대기 */
export type CameraMock = "ok" | "pending";

const SAMPLE = "/assets/2d-graphic/illustrations/receipt-sample-photo.svg";

/** 카메라를 막아 뒀는지 권한 조회로 안다 (조회를 못 하는 브라우저는 모른다) */
export async function cameraPermission(): Promise<"granted" | "denied" | "prompt" | "unknown"> {
  try {
    const r = await navigator.permissions.query({ name: "camera" as PermissionName });
    return r.state;
  } catch {
    return "unknown";
  }
}

export const cameraSupported = () => typeof navigator !== "undefined" && !!navigator.mediaDevices?.getUserMedia && window.isSecureContext;

/** 고정 영수증 그림을 캔버스에 계속 그려 영상처럼 흘린다 (캡처 · 검수용 — 운영 빌드에서는 쓰지 않는다) */
async function fakeStream(): Promise<MediaStream> {
  const img = new Image();
  img.src = SAMPLE;
  await img.decode().catch(() => undefined);
  const canvas = document.createElement("canvas");
  canvas.width = 720;
  canvas.height = 960;
  const ctx = canvas.getContext("2d")!;
  const draw = () => {
    ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--seed-color-bg-neutral-inverted").trim() || "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    const w = canvas.width * 0.8;
    const h = img.naturalWidth ? (img.naturalHeight / img.naturalWidth) * w : canvas.height * 0.7;
    if (img.naturalWidth) ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
  };
  draw();
  const timer = window.setInterval(draw, 200);
  const stream = canvas.captureStream(15);
  (stream as MediaStream & { _timer?: number })._timer = timer;
  return stream;
}

/** 카메라를 연다 — 실패 이유를 넷으로 나눈다. 「막아 둠」과 「묻기 창을 닫음」은 권한 조회로 가른다 */
export async function openCamera(mock?: CameraMock): Promise<CameraOpen> {
  if (mock === "pending") return new Promise<CameraOpen>(() => undefined);
  if (mock === "ok") return { ok: true, stream: await fakeStream() };
  if (!cameraSupported()) return { ok: false, why: "unsupported" };
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: { ideal: "environment" } }, audio: false });
    return { ok: true, stream };
  } catch (e) {
    const name = (e as DOMException).name;
    if (name === "NotFoundError" || name === "DevicesNotFoundError" || name === "OverconstrainedError") return { ok: false, why: "no-device" };
    if (name === "NotAllowedError" || name === "SecurityError" || name === "PermissionDeniedError") {
      // 막아 둔 것(권한 조회 denied)과 묻기 창을 그냥 닫은 것(prompt)을 가른다. 조회가 안 되면 다시 물어볼 수 있는 쪽(dismissed)
      return { ok: false, why: (await cameraPermission()) === "denied" ? "blocked" : "dismissed" };
    }
    return { ok: false, why: "no-device" };
  }
}

export function stopStream(stream: MediaStream | null | undefined) {
  if (!stream) return;
  const timer = (stream as MediaStream & { _timer?: number })._timer;
  if (timer) window.clearInterval(timer);
  stream.getTracks().forEach((tr) => tr.stop());
}

const two = (n: number) => String(n).padStart(2, "0");

/** 영상의 지금 프레임 한 장을 사진으로 — 영상은 저장하지 않는다 */
export function grabFrame(video: HTMLVideoElement): { photo: string; takenAt: string } | null {
  const w = video.videoWidth;
  const h = video.videoHeight;
  if (!w || !h) return null;
  const scale = Math.min(1, 1280 / Math.max(w, h));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
  const d = new Date();
  return { photo: canvas.toDataURL("image/jpeg", 0.8), takenAt: `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}T${two(d.getHours())}:${two(d.getMinutes())}` };
}

// 영수증 찍기 · 고르기 흐름의 이력 규칙 (flows.md F3-d · pc-55)
// receipt.default 가 기준 칸이다. camera 는 default 위에, camera-review 는 camera 위에 쌓인다.
// 사진을 만드는 길(이 사진 쓰기 · 사진 고르기 · 휴대폰 카메라)은 이력을 default 까지 되감은 뒤 읽기 칸(?step=read) 하나를 쌓고,
// result · error 는 그 칸을 그대로 쓴다 — 그래서 읽기 칸에서 뒤로 가면 default 다.
import { cameraPermission, cameraSupported } from "../../lib/camera.ts";
import type { CameraWhy } from "../../lib/camera.ts";
import { navigate, rewindThenPush } from "../../lib/router.tsx";

export type Step = "default" | "camera" | "review" | "unavail" | "read";
/** image = 읽으러 보낼 큰 사진(메모리에만 · 기록에 남기지 않는다). photo = 기록에 쓰는 작은 사진 */
export type Handoff = { photo?: string; takenAt?: string; /** 파일 시각을 사진 속에서 읽었나 — 못 읽었으면 false(영수증 날짜도 못 읽을 때 시각 출처 unknown) */ takenAtKnown?: boolean; image?: string };

/** 현재 칸에서 default 까지 되감을 칸 수 */
export const REWIND: Record<Step, number> = { default: 0, camera: 1, review: 2, unavail: 1, read: 1 };

export const basePath = (id?: string) => (id ? `/receipt/${encodeURIComponent(id)}` : "/receipt");
export const stepUrl = (id: string | undefined, step: Exclude<Step, "default">, why?: CameraWhy) => `${basePath(id)}?step=${step}${why ? `&why=${why}` : ""}`;

/** 찍은 사진 한 장 (확인 화면이 이어받는다) — 영상은 저장하지 않는다 */
let shot: { photo: string; takenAt: string } | null = null;
export const setShot = (s: { photo: string; takenAt: string } | null) => {
  shot = s;
};
export const peekShot = () => shot;

/** 읽기 칸이 이어받는 사진 */
let handoff: Handoff | null = null;
export const takeHandoff = () => {
  const h = handoff;
  handoff = null;
  return h;
};

/** 사진을 읽으러 간다 */
export function startRead(p: Handoff, from: Step, id?: string) {
  handoff = p;
  rewindThenPush(REWIND[from], stepUrl(id, "read"));
}

/** 「영수증 찍기」 — 이미 막아 둔 것을 권한 조회로 알면 camera 를 거치지 않고 바로 이유별 상태로 간다 */
export async function goCamera(from: Step, id?: string) {
  if (!cameraSupported()) {
    rewindThenPush(REWIND[from], stepUrl(id, "unavail", "unsupported"));
    return;
  }
  if ((await cameraPermission()) === "denied") {
    rewindThenPush(REWIND[from], stepUrl(id, "unavail", "blocked"));
    return;
  }
  rewindThenPush(REWIND[from], stepUrl(id, "camera"));
}

/** 카메라를 못 쓰게 됐을 때 — camera 칸을 이유별 상태로 바꿔 끼운다 */
export function toUnavailable(why: CameraWhy, id?: string) {
  void navigate(stepUrl(id, "unavail", why), { replace: true });
}

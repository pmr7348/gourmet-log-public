// 방문 상세에서 사진 한 장을 이 기기에 넣는다 (F23 · design-rules 17-6)
// 사진 파일은 이 브라우저 저장소에만 두고(기존 사진 저장 방식 — 긴 쪽 한 변을 줄인 그림) 서버로 보내지 않는다. 계정에는 「사진을 넣었다는 표시」 하나만 올라간다.
import { api, ApiError } from "./api.ts";
import { thumbnail } from "./upload.ts";

/** 사진을 넣지 못한 이유 넷 — 파일 문제(not-image · unreadable)는 다시 고르기, 저장 문제(blocked · full)는 사실 한 줄 */
export type PhotoFailure = "not-image" | "unreadable" | "blocked" | "full";
export type Added = { ok: true; photo: string } | { ok: false; reason: PhotoFailure };

const IMAGE_EXT = /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i;

/** 고른 파일을 저장할 그림으로 만든다 — 이미지가 아니면 not-image · 읽지 못하면 unreadable */
export async function readPhotoFile(file: File): Promise<{ ok: true; photo: string } | { ok: false; reason: "not-image" | "unreadable" }> {
  const typed = file.type !== "";
  if (typed ? !file.type.startsWith("image/") : !IMAGE_EXT.test(file.name)) return { ok: false, reason: "not-image" };
  const photo = await thumbnail(file);
  return photo ? { ok: true, photo } : { ok: false, reason: "unreadable" };
}

/** 이 기기에 저장한다 — 저장이 된 뒤에만 사진 표시가 바뀐다. 못 하면 이유(저장소를 막음 · 공간 부족)를 돌려준다 */
export async function savePhoto(visitId: string, photo: string): Promise<Added> {
  try {
    await api(`/api/visits/${visitId}/photo`, { method: "POST", body: { photo } });
    return { ok: true, photo };
  } catch (e) {
    return { ok: false, reason: e instanceof ApiError && e.status === 507 ? "full" : "blocked" };
  }
}

/** 되돌리기 — 사진 파일을 이 기기에서 지우고 표시는 넣기 직전 갈래로 돌린다(none → 거짓 · unavailable → 참 그대로) */
export async function removePhoto(visitId: string, before: "none" | "unavailable") {
  await api(`/api/visits/${visitId}/photo`, { method: "DELETE", body: { before } });
}

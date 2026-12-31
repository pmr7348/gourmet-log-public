import { api } from "./api.ts";
import { saveBlob } from "./shareImage.ts";

/** 기록을 파일로 받는다 — 성공하면 파일 이름을, 앱 공유 창을 닫기만 했으면 null 을 돌려준다 (캡처용 주소는 파일 없이 이름만) */
export async function exportRecords(scope?: "deleted"): Promise<string | null> {
  const r = await api<{ name: string; content: string | null }>("/api/export", { method: "POST", body: scope ? { scope } : undefined });
  if (r.content === null) return r.name;
  const done = await saveBlob(new Blob([r.content], { type: "text/csv;charset=utf-8" }), r.name);
  return done ? r.name : null;
}

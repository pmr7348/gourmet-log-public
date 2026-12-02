import { api } from "./api.ts";
import { downloadBlob } from "./shareImage.ts";

/** 기록을 파일로 받는다 — 성공하면 파일 이름을 돌려준다 (캡처용 주소는 파일 없이 이름만) */
export async function exportRecords(scope?: "deleted"): Promise<string> {
  const r = await api<{ file: { name: string; content: string } | null }>("/api/export", { method: "POST", body: scope ? { scope } : undefined });
  if (r.file) {
    downloadBlob(new Blob([r.file.content], { type: "application/json" }), r.file.name);
    return r.file.name;
  }
  return "gourmet-log-export.json";
}

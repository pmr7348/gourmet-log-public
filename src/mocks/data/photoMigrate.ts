// 옛 기록 이전 — 기록 안에 들어 있던 사진 그림(data URL)을 사진 보관소(photoStore)로 옮기고 참조("ph:{id}")로 바꾼다.
// - 시작 때 기록을 읽기 전에 부른다 (실제 기록 모드). 이미 옮긴 기록은 건드리지 않으므로 몇 번을 불러도 같다
// - 보관소에 쓰고 다시 읽어 확인된(putPhoto 가 ok 를 준) 사진만 바꾼다 → 그 뒤에 기록 묶음을 다시 쓴다. 중간에 끊기면 남은 그림은 다음 시작에 다시 옮긴다
// - 옮기다 만 파일(기록이 아직 가리키지 않는 것)은 시작 정리가 지운다
import { collectGarbage, initPhotoStore, putPhoto } from "../../lib/photoStore.ts";
import { ACCT_KEY, REAL_KEY, referencedPhotoIds } from "./db.ts";
import type { VisitRec } from "./db.ts";

const BATCH = 8;
const WRITE_EVERY = 24;

export type MigrateReport = { moved: number; failed: number; remaining: number };

export async function migratePhotos(): Promise<MigrateReport> {
  const rep: MigrateReport = { moved: 0, failed: 0, remaining: 0 };
  let st: Storage;
  try {
    st = window.localStorage;
  } catch {
    return rep;
  }
  const keys: string[] = [];
  for (let i = 0; i < st.length; i++) {
    const k = st.key(i);
    if (k === REAL_KEY || k?.startsWith(ACCT_KEY(""))) keys.push(k!);
  }
  for (const key of keys) {
    const raw = st.getItem(key);
    if (!raw || !raw.includes('"data:')) continue;
    let body: { visits?: VisitRec[] };
    try {
      body = JSON.parse(raw);
    } catch {
      continue;
    }
    const todo: { v: VisitRec; f: "photo" | "photoPrev" }[] = [];
    for (const v of body.visits ?? []) for (const f of ["photo", "photoPrev"] as const) if (typeof v[f] === "string" && v[f]!.startsWith("data:")) todo.push({ v, f });
    let sinceWrite = 0;
    const flush = () => {
      try {
        st.setItem(key, JSON.stringify(body));
      } catch {
        /* 줄어드는 쓰기라 실패하지 않지만, 실패하면 데이터 그림이 남아 다음 시작에 다시 한다 */
      }
      sinceWrite = 0;
    };
    for (let i = 0; i < todo.length; i += BATCH) {
      const chunk = todo.slice(i, i + BATCH);
      const res = await Promise.all(chunk.map((t) => putPhoto(t.v[t.f]!)));
      res.forEach((r, n) => {
        if (r.ok) {
          chunk[n].v[chunk[n].f] = r.ref;
          rep.moved++;
          sinceWrite++;
        } else {
          rep.failed++;
        }
      });
      if (sinceWrite >= WRITE_EVERY) flush();
    }
    if (sinceWrite > 0) flush();
  }
  rep.remaining = rep.failed;
  return rep;
}

/** 실제 기록 모드 시작 — 보관소를 열고 · 옛 기록을 옮기고 · 가리키는 기록이 없는 파일을 정리한다. 보관소를 못 열면 아무것도 하지 않는다(예전 방식 그대로) */
export async function startPhotos(): Promise<MigrateReport | null> {
  if (!(await initPhotoStore())) return null;
  const rep = await migratePhotos();
  await collectGarbage(referencedPhotoIds, true).catch((e) => console.error("[photoStore] 정리 실패", e));
  return rep;
}

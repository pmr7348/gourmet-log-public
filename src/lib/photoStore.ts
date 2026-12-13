// 사진 보관 — 기록에는 사진 그림(data URL)을 넣지 않고 참조("ph:{id}")만 둔다. 사진 파일은 여기서 따로 보관한다.
// 이유: 기록 묶음은 localStorage 한 키(약 524만 자 한도)에 들어가는데 사진 한 장이 약 5만 자라 70~100건이면 가득 찬다.
//
// 보관 장소는 바꿔 끼울 수 있다 (PhotoBackend 한 벌만 맞추면 된다):
//   - 앱(Capacitor)  : 기기 파일 — Directory.Data/photos/{id}.jpg                (nativeBackend)
//   - 웹             : IndexedDB(gl-photos)                                       (webBackend)
//   - [나중에] 서버  : 수퍼베이스 스토리지 — 아래 serverBackend 자리. 끼우는 법은 pickBackend() 주석 참고
// 화면 · 기록 · 서버 지문은 이 파일의 함수만 쓴다. 읽는 쪽은 동기라서(photoUrl) 시작 때 init 에서 주소 표를 미리 만들어 둔다.
import { Capacitor } from "@capacitor/core";

/** 기록에 적는 참조 표식 — 이 뒤가 사진 id */
export const REF_PREFIX = "ph:";
export const isPhotoRef = (s?: string | null): s is string => typeof s === "string" && s.startsWith(REF_PREFIX);
export const photoRefId = (s?: string | null): string | null => (isPhotoRef(s) ? s.slice(REF_PREFIX.length) : null);

export type PhotoFailureReason = "full" | "blocked";
export type PutResult = { ok: true; ref: string } | { ok: false; reason: PhotoFailureReason };
export type StoredPhoto = { id: string; size: number };

export interface PhotoBackend {
  /** 시작 때 한 번 — 보관된 사진 목록을 읽고 주소 표를 만든다 */
  init(): Promise<void>;
  /** 저장하고, 다시 읽어 확인한 뒤에만 끝낸다. 공간이 없으면 PhotoError("full") */
  put(id: string, bytes: Blob): Promise<void>;
  remove(id: string): Promise<void>;
  /** 화면에 쓸 주소 (동기 · 없으면 undefined) */
  url(id: string): string | undefined;
  list(): Promise<StoredPhoto[]>;
}

export class PhotoError extends Error {
  reason: PhotoFailureReason;
  constructor(reason: PhotoFailureReason, cause?: unknown) {
    super(`photo-store ${reason}`);
    this.reason = reason;
    this.cause = cause;
  }
}

const isFullError = (e: unknown) => {
  const x = e as { name?: string; message?: string; code?: number | string } | null;
  const msg = `${x?.name ?? ""} ${x?.message ?? ""} ${x?.code ?? ""}`;
  return /quota|ENOSPC|no space|not enough space|disk full/i.test(msg);
};

// ── data URL ↔ Blob ───────────────────────────────────────────────
function dataUrlToBlob(url: string): Blob {
  const m = /^data:([^;,]*)(;base64)?,(.*)$/s.exec(url);
  if (!m) throw new Error("not a data url");
  const mime = m[1] || "image/jpeg";
  const bin = m[2] ? atob(m[3]) : decodeURIComponent(m[3]);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return new Blob([bytes], { type: mime });
}
function blobToBase64(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result).split(",")[1] ?? "");
    r.onerror = () => reject(r.error);
    r.readAsDataURL(blob);
  });
}

// ── 앱: 기기 파일 ────────────────────────────────────────────────
function nativeBackend(): PhotoBackend {
  const DIR = "photos";
  const have = new Set<string>();
  let base = "";
  let fs: typeof import("@capacitor/filesystem") | null = null;
  const lib = async () => (fs ??= await import("@capacitor/filesystem"));
  return {
    async init() {
      const { Filesystem, Directory } = await lib();
      await Filesystem.mkdir({ path: DIR, directory: Directory.Data, recursive: true }).catch(() => undefined);
      base = (await Filesystem.getUri({ path: DIR, directory: Directory.Data })).uri;
      have.clear();
      const r = await Filesystem.readdir({ path: DIR, directory: Directory.Data });
      for (const f of r.files) if (f.name.endsWith(".jpg")) have.add(f.name.slice(0, -4));
    },
    async put(id, bytes) {
      const { Filesystem, Directory } = await lib();
      try {
        await Filesystem.writeFile({ path: `${DIR}/${id}.jpg`, data: await blobToBase64(bytes), directory: Directory.Data, recursive: true });
        const st = await Filesystem.stat({ path: `${DIR}/${id}.jpg`, directory: Directory.Data });
        if (st.size !== bytes.size) throw new Error("size mismatch");
      } catch (e) {
        await Filesystem.deleteFile({ path: `${DIR}/${id}.jpg`, directory: Directory.Data }).catch(() => undefined);
        throw new PhotoError(isFullError(e) ? "full" : "blocked", e);
      }
      have.add(id);
    },
    async remove(id) {
      const { Filesystem, Directory } = await lib();
      await Filesystem.deleteFile({ path: `${DIR}/${id}.jpg`, directory: Directory.Data }).catch(() => undefined);
      have.delete(id);
    },
    url: (id) => (have.has(id) ? Capacitor.convertFileSrc(`${base}/${id}.jpg`) : undefined),
    async list() {
      const { Filesystem, Directory } = await lib();
      const r = await Filesystem.readdir({ path: DIR, directory: Directory.Data });
      return r.files.filter((f) => f.name.endsWith(".jpg")).map((f) => ({ id: f.name.slice(0, -4), size: f.size }));
    },
  };
}

// ── 웹: IndexedDB ────────────────────────────────────────────────
function webBackend(): PhotoBackend {
  const urls = new Map<string, string>();
  let db: IDBDatabase | null = null;
  const STORE = "p";
  const open = () =>
    new Promise<IDBDatabase>((resolve, reject) => {
      const req = indexedDB.open("gl-photos", 1);
      req.onupgradeneeded = () => req.result.createObjectStore(STORE, { keyPath: "id" });
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  const run = <T,>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>) =>
    new Promise<T>((resolve, reject) => {
      if (!db) return reject(new Error("closed"));
      const tx = db.transaction(STORE, mode);
      const req = fn(tx.objectStore(STORE));
      let out: T;
      req.onsuccess = () => (out = req.result);
      tx.oncomplete = () => resolve(out);
      tx.onerror = () => reject(tx.error ?? req.error);
      tx.onabort = () => reject(tx.error ?? req.error);
    });
  return {
    async init() {
      db = await open();
      for (const u of urls.values()) URL.revokeObjectURL(u);
      urls.clear();
      const all = await run<{ id: string; blob: Blob }[]>("readonly", (s) => s.getAll());
      for (const p of all) urls.set(p.id, URL.createObjectURL(p.blob));
    },
    async put(id, bytes) {
      try {
        await run("readwrite", (s) => s.put({ id, blob: bytes, at: Date.now() }));
      } catch (e) {
        throw new PhotoError(isFullError(e) ? "full" : "blocked", e);
      }
      urls.set(id, URL.createObjectURL(bytes));
    },
    async remove(id) {
      await run("readwrite", (s) => s.delete(id)).catch(() => undefined);
      const u = urls.get(id);
      if (u) URL.revokeObjectURL(u);
      urls.delete(id);
    },
    url: (id) => urls.get(id),
    async list() {
      const all = await run<{ id: string; blob: Blob }[]>("readonly", (s) => s.getAll());
      return all.map((p) => ({ id: p.id, size: p.blob.size }));
    },
  };
}

/**
 * 보관 장소를 고른다.
 * [나중에 서버 저장으로 바꿀 때] PhotoBackend 를 구현한 serverBackend() 를 만들어(수퍼베이스 스토리지: put = upload · remove = remove ·
 * url = 서명된 주소를 init/put 때 미리 받아 둔 표에서 동기로 · list = 목록) 여기서 돌려주면 된다.
 * 기기 파일에서 서버로 옮기는 일은 옛 기록 이전(mocks/data/photoMigrate.ts)과 같은 모양 — 참조("ph:{id}")는 그대로 두고 내용만 옮긴다.
 * 서버 지문 · 합치기는 참조를 읽지 않으므로(hasPhoto 만 본다) 바꿀 것이 없다.
 */
function pickBackend(): PhotoBackend {
  return Capacitor.isNativePlatform() ? nativeBackend() : webBackend();
}

let backend: PhotoBackend | null = null;
let ready: Promise<boolean> | null = null;

/** 시작 때 한 번 (실제 기록 모드에서만 부른다) — 못 열면 false, 이때 사진은 예전 방식(기록 안 그림)으로 둔다 */
export function initPhotoStore(): Promise<boolean> {
  ready ??= (async () => {
    try {
      const b = pickBackend();
      await b.init();
      backend = b;
      return true;
    } catch (e) {
      console.error("[photoStore] 열지 못함", e);
      backend = null;
      return false;
    }
  })();
  return ready;
}
export const photoStoreReady = () => backend !== null;

/** 사진 그림(data URL)을 보관하고 참조를 돌려준다. 확인된 뒤에만 ok */
export async function putPhoto(input: string | Blob): Promise<PutResult> {
  if (!backend) return { ok: false, reason: "blocked" };
  try {
    const id = crypto.randomUUID();
    await backend.put(id, typeof input === "string" ? dataUrlToBlob(input) : input);
    return { ok: true, ref: REF_PREFIX + id };
  } catch (e) {
    return { ok: false, reason: e instanceof PhotoError ? e.reason : "blocked" };
  }
}

/** 화면에 쓸 주소 — 참조면 보관소 주소, 아니면(예시 사진 주소 · 옛 data URL) 그대로. 파일이 없으면 undefined */
export function photoUrl(p?: string | null): string | undefined {
  if (!p) return undefined;
  const id = photoRefId(p);
  if (id === null) return p;
  return backend?.url(id);
}

export async function removePhotoFile(ref: string) {
  const id = photoRefId(ref);
  if (id && backend) await backend.remove(id);
}

/** 보관 현황 (개수 · 바이트) */
export async function photoUsage(): Promise<{ count: number; bytes: number }> {
  const l = backend ? await backend.list() : [];
  return { count: l.length, bytes: l.reduce((n, p) => n + p.size, 0) };
}

// ── 고아 파일 정리 ────────────────────────────────────────────────
// 기록이 어떤 묶음에서도 가리키지 않는 파일을 지운다 (기록 삭제 · 사진 빼기 · 바꾸기 · 전체 지우기 · 묶음 지우기 · 합치기가 모두 이 한 길로 정리된다).
// 되돌리기 토스트가 곧 같은 참조를 되살릴 수 있으므로 저장 뒤에는 「두 번 연속 고아일 때만」 지운다 (시작 때는 바로).
let orphanSeen = new Set<string>();
let timer: number | undefined;
const GC_FIRST_MS = 3000;
const GC_SECOND_MS = 25000;

/** getRefs 가 null 이면(저장소를 못 읽음) 아무것도 지우지 않는다 */
export async function collectGarbage(getRefs: () => Set<string> | null, immediate = false) {
  if (!backend) return 0;
  const refs = getRefs();
  if (!refs) return 0;
  const all = await backend.list();
  const orphans = all.filter((p) => !refs.has(p.id)).map((p) => p.id);
  const sure = immediate ? orphans : orphans.filter((id) => orphanSeen.has(id));
  orphanSeen = new Set(orphans.filter((id) => !sure.includes(id)));
  for (const id of sure) await backend.remove(id);
  return sure.length;
}

/** 저장 뒤에 부른다 — 3초 뒤 한 번 보고, 고아가 보이면 25초 뒤 한 번 더 보고 지운다 */
export function schedulePhotoGc(getRefs: () => Set<string> | null) {
  if (!backend || timer !== undefined) return;
  timer = window.setTimeout(async () => {
    timer = undefined;
    await collectGarbage(getRefs).catch(() => 0);
    if (orphanSeen.size) {
      timer = window.setTimeout(() => {
        timer = undefined;
        void collectGarbage(getRefs).catch(() => 0);
      }, GC_SECOND_MS);
    }
  }, GC_FIRST_MS);
}

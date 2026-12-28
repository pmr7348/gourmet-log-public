// 사진 고르기 — 브라우저 파일 선택 창을 열고, 고른 사진을 작은 그림 + 찍은 때로 줄여 기록에 쓴다
// (사진 원본은 저장하지 않는다 — 브라우저 저장 공간이 작아서 긴 쪽 한 변을 줄인 그림만 남긴다)


/** takenAtKnown = 사진 속 촬영 시각(EXIF)을 읽었는가 — 아니면 takenAt 은 파일 날짜라 「방금 찍은 사진」 판정에 믿지 않는다. gps = 사진 속 위치(있을 때만, 기기 안에서만 쓴다) */
export type Picked = { photo?: string; takenAt: string; takenAtKnown?: boolean; gps?: { lat: number; lng: number } };

const THUMB = 640;
const two = (n: number) => String(n).padStart(2, "0");

/** 로컬 시각 문자열 (YYYY-MM-DDTHH:mm) */
export function localIso(d: Date) {
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}T${two(d.getHours())}:${two(d.getMinutes())}`;
}

/** 파일 선택 창을 연다. 사용자 누름 안에서 바로 불러야 한다. 창을 닫으면(취소) 빈 목록 */
export function pickFiles(multiple: boolean, capture = false): Promise<File[]> {
  return new Promise((resolve) => {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "image/*";
    input.multiple = multiple;
    // 휴대폰 기본 카메라로 바로 찍기 — 후면 카메라 (대비 경로)
    if (capture) input.setAttribute("capture", "environment");
    input.style.display = "none";
    const done = (files: File[]) => {
      input.remove();
      resolve(files);
    };
    input.addEventListener("change", () => done(Array.from(input.files ?? [])));
    input.addEventListener("cancel", () => done([]));
    document.body.appendChild(input);
    input.click();
  });
}

export async function thumbnail(file: File): Promise<string | undefined> {
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, THUMB / Math.max(bmp.width, bmp.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(bmp.width * scale));
    canvas.height = Math.max(1, Math.round(bmp.height * scale));
    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;
    ctx.drawImage(bmp, 0, 0, canvas.width, canvas.height);
    bmp.close();
    return canvas.toDataURL("image/jpeg", 0.7);
  } catch {
    return undefined;
  }
}

// ── 사진 속 촬영 시각 · 위치(EXIF) 읽기 — JPEG 의 APP1 에서 필요한 칸 셋만 읽는 작은 읽기 도구 (의존성 없음). 못 읽으면 빈 값 ──
export type Exif = { takenAt?: string; gps?: { lat: number; lng: number } };
const TYPE_SIZE: Record<number, number> = { 1: 1, 2: 1, 3: 2, 4: 4, 5: 8, 7: 1, 9: 4, 10: 8 };

function readTiff(v: DataView, base: number): Exif {
  const first = v.getUint16(base);
  const little = first === 0x4949;
  if (!little && first !== 0x4d4d) return {};
  const u16 = (o: number) => v.getUint16(base + o, little);
  const u32 = (o: number) => v.getUint32(base + o, little);
  if (u16(2) !== 42) return {};
  type Entry = { type: number; count: number; at: number };
  const entries = (ifd: number): Map<number, Entry> => {
    const out = new Map<number, Entry>();
    const n = u16(ifd);
    for (let i = 0; i < n; i++) {
      const e = ifd + 2 + i * 12;
      const type = u16(e + 2);
      const count = u32(e + 4);
      const size = (TYPE_SIZE[type] ?? 1) * count;
      out.set(u16(e), { type, count, at: size <= 4 ? e + 8 : u32(e + 8) });
    }
    return out;
  };
  const ascii = (e: Entry) => {
    let s = "";
    for (let i = 0; i < e.count; i++) {
      const c = v.getUint8(base + e.at + i);
      if (c === 0) break;
      s += String.fromCharCode(c);
    }
    return s;
  };
  const dms = (e: Entry) => {
    if (e.type !== 5 || e.count < 3) return null;
    const part = (i: number) => {
      const den = u32(e.at + i * 8 + 4);
      return den === 0 ? NaN : u32(e.at + i * 8) / den;
    };
    const d = part(0) + part(1) / 60 + part(2) / 3600;
    return Number.isFinite(d) ? d : null;
  };
  const out: Exif = {};
  const ifd0 = entries(u32(4));
  const exifPtr = ifd0.get(0x8769);
  if (exifPtr) {
    const ex = entries(u32(exifPtr.at));
    const dt = ex.get(0x9003) ?? ex.get(0x9004);
    const m = dt ? /^(\d{4}):(\d{2}):(\d{2}) (\d{2}):(\d{2}):\d{2}/.exec(ascii(dt)) : null;
    if (m && m[1] !== "0000" && m[2] !== "00" && m[3] !== "00") out.takenAt = `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}`;
  }
  const gpsPtr = ifd0.get(0x8825);
  if (gpsPtr) {
    const g = entries(u32(gpsPtr.at));
    const latE = g.get(2);
    const lngE = g.get(4);
    const latRef = g.get(1);
    const lngRef = g.get(3);
    const lat = latE ? dms(latE) : null;
    const lng = lngE ? dms(lngE) : null;
    if (lat !== null && lng !== null && latRef && lngRef) {
      const la = ascii(latRef) === "S" ? -lat : lat;
      const ln = ascii(lngRef) === "W" ? -lng : lng;
      // 0,0 은 위치를 못 잡았을 때 카메라가 남기는 빈 값이다
      if (Math.abs(la) <= 90 && Math.abs(ln) <= 180 && (la !== 0 || ln !== 0)) out.gps = { lat: la, lng: ln };
    }
  }
  return out;
}

/** JPEG 앞부분에서 EXIF 를 읽는다 — JPEG 가 아니거나 깨졌으면 빈 값 */
export function parseExif(buf: ArrayBuffer): Exif {
  try {
    const v = new DataView(buf);
    if (v.byteLength < 4 || v.getUint16(0) !== 0xffd8) return {};
    let off = 2;
    while (off + 4 <= v.byteLength) {
      if (v.getUint8(off) !== 0xff) return {};
      const marker = v.getUint8(off + 1);
      if (marker === 0xda || marker === 0xd9) return {};
      const len = v.getUint16(off + 2);
      if (marker === 0xe1 && v.getUint32(off + 4) === 0x45786966 && v.getUint16(off + 8) === 0) return readTiff(v, off + 10);
      off += 2 + len;
    }
  } catch {
    /* 못 읽으면 빈 값 */
  }
  return {};
}

async function readExif(file: File): Promise<Exif> {
  try {
    return parseExif(await file.slice(0, 262144).arrayBuffer());
  } catch {
    return {};
  }
}

export async function preparePicked(files: File[]): Promise<Picked[]> {
  return Promise.all(
    files.map(async (f) => {
      const exif = await readExif(f);
      // 촬영 시각은 사진 속 값(EXIF)을 먼저 쓴다 — 없으면 파일 날짜(휴대폰 브라우저는 고른 순간으로 바꾸는 일이 있어 믿지 않는다)
      return {
        photo: await thumbnail(f),
        takenAt: exif.takenAt ?? localIso(new Date(f.lastModified || Date.now())),
        takenAtKnown: exif.takenAt !== undefined,
        ...(exif.gps ? { gps: exif.gps } : {}),
      };
    }),
  );
}

/** 읽지 못한 사진 한 장 — order 는 고른 순서(1부터) · file 은 다시 읽기용으로 화면이 들고 있는 같은 파일(앱을 다시 열면 없다) */
export type FailedRead = { order: number; name: string; file?: File; /** 다시 고르기에서 새로 빠진 사진 — order 는 구별용일 뿐이라 화면에는 이름만 쓴다 */ nameOnly?: boolean };

/** 같은 정리에서 겹친 사진을 가르는 열쇠 — 메모리에만 (저장 형식은 바꾸지 않는다) */
const keys = new WeakMap<Picked, string>();
export const pickedKey = (p: Picked) => keys.get(p);

/** 한 장 읽기 — 파일 내용을 읽지 못하거나 그림을 만들 수 없으면 null. 촬영 시각 · 위치만 없는 사진은 읽힌 것이다 (flows F28) */
async function readOne(f: File): Promise<Picked | null> {
  try {
    const exif = parseExif(await f.slice(0, 262144).arrayBuffer());
    const photo = await thumbnail(f);
    if (!photo) return null;
    const item: Picked = { photo, takenAt: exif.takenAt ?? localIso(new Date(f.lastModified || Date.now())), takenAtKnown: exif.takenAt !== undefined, ...(exif.gps ? { gps: exif.gps } : {}) };
    keys.set(item, `${f.name}|${f.size}|${item.takenAt}`);
    return item;
  } catch {
    return null;
  }
}

/** 식당을 찾는 사진 읽기 — 실패하면 알리기 전에 같은 파일을 한 번 조용히 다시 읽는다. 실패를 「사진 없음 · 오늘 날짜」로 넘기지 않는다 */
export async function readPicked(list: { file: File; order: number }[]): Promise<{ items: Picked[]; /** items 와 같은 순서의 원본 파일 */ files: File[]; failed: FailedRead[] }> {
  const read = await Promise.all(list.map(async ({ file, order }) => ({ file, order, item: (await readOne(file)) ?? (await readOne(file)) })));
  return {
    items: read.flatMap((r) => (r.item ? [r.item] : [])),
    files: read.flatMap((r) => (r.item ? [r.file] : [])),
    failed: read.flatMap((r) => (r.item ? [] : [{ order: r.order, name: r.file.name, file: r.file }])),
  };
}

/** 방금 고른 사진 — 등록 확인 · 사진첩 정리가 이어받는다 */
let pending: Picked[] = [];
export const setPending = (items: Picked[]) => {
  pending = items;
};
export const peekPending = () => pending;
export const takePending = () => {
  const items = pending;
  pending = [];
  return items;
};


// 재방문 · 근처 알림 (앱 전용) — 설정 화면 · 사전 고지 화면이 쓰는 한 곳.
//  - 위치 감시와 알림은 안드로이드 쪽 자체 플러그인(RevisitNotify · android/app/src/main/java/com/refeat/app/notify)이 맡는다
//  - 여기서는 켠 종류 · 사전 고지 동의 · 식당 목록과 알림 문구(content.json 키)를 넘긴다
//  - 위치는 어디로도 보내지 않는다: 이 파일이 쓰는 좌표는 「기록한 식당」의 좌표뿐이고(사용자 위치는 읽지도 않는다) 네트워크 요청이 없다
import { Capacitor, registerPlugin } from "@capacitor/core";
import type { PluginListenerHandle } from "@capacitor/core";
import { db, findPlace } from "../mocks/data/db.ts";
import { t } from "./content.ts";
import { fmtMonthDay } from "./format.ts";
import { cleanReasons } from "./reasons.ts";
import { navigate } from "./router.tsx";

export type Kind = "revisit" | "nearby";
export type LocationLevel = "none" | "while-in-use" | "always";
export type ViewState = "default" | "off" | "permission-denied" | "location-while-in-use" | "no-places" | "error" | "unsupported";
export type Summary = "both" | "revisit" | "nearby" | "off" | "blocked" | "unsupported";

/** 화면이 읽는 사실 — 상태 이름이 아니라 켠 종류 · 권한 · 식당 수 · 실패 여부 (화면이 이것으로 상태를 정한다) */
export type Facts = {
  supported: boolean;
  error: boolean;
  revisit: boolean;
  nearby: boolean;
  consent: boolean;
  places: number;
  perm: { notification: boolean; location: LocationLevel; precise: boolean; channelRevisit: boolean; channelNearby: boolean };
};

type NativeStatus = { supported: boolean; notification: boolean; location: LocationLevel; precise: boolean; channelRevisit: boolean; channelNearby: boolean };
type RevisitNotifyPlugin = {
  getStatus(): Promise<NativeStatus>;
  configure(o: { labels: Record<string, string> }): Promise<NativeStatus>;
  requestStep(o: { step: "notifications" | "location" }): Promise<NativeStatus>;
  openAppSettings(): Promise<void>;
  sync(o: { revisit: boolean; nearby: boolean; places: NativePlace[]; labels: Record<string, string> }): Promise<NativeStatus & { registered: number }>;
  addListener(name: "notificationOpen", fn: (e: { placeId: string; visitId?: string }) => void): Promise<PluginListenerHandle>;
};
type NativePlace = { id: string; name: string; lat: number; lng: number; visitId: string; nearbyText: string; revisitText: string };

export const isNative = (): boolean => Capacitor.isNativePlatform();
const plugin = (): RevisitNotifyPlugin => registerPlugin<RevisitNotifyPlugin>("RevisitNotify");

// ── 이 기기의 설정 (켠 종류 · 사전 고지 동의) ──
const PREFS = "gl.notify.v1";
const PENDING = "gl.notify.pending";
const FAILED = "gl.notify.failed";
type Prefs = { consent: boolean; revisit: boolean; nearby: boolean };
function loadPrefs(): Prefs {
  try {
    const raw = window.localStorage.getItem(PREFS);
    const p = raw ? (JSON.parse(raw) as Partial<Prefs>) : {};
    return { consent: Boolean(p.consent), revisit: Boolean(p.revisit), nearby: Boolean(p.nearby) };
  } catch {
    return { consent: false, revisit: false, nearby: false };
  }
}
function savePrefs(p: Prefs) {
  try {
    window.localStorage.setItem(PREFS, JSON.stringify(p));
  } catch {
    /* 저장 공간이 없으면 이번 실행 동안만 */
  }
}
const session = {
  get(k: string): string | null {
    try {
      return window.sessionStorage.getItem(k);
    } catch {
      return null;
    }
  },
  set(k: string, v: string | null) {
    try {
      if (v === null) window.sessionStorage.removeItem(k);
      else window.sessionStorage.setItem(k, v);
    } catch {
      /* 무시 */
    }
  },
};

// ── 화면 상태 정하기 (flows F24 상태 우선순위 · pc-234 · pc-246) ──
/** 켜 둔 종류가 있을 때 모자란 권한 · 설정 줄 (순서 = 화면 순서) */
export function missingRows(f: Facts): ("notification" | "location" | "precise" | "channel-revisit" | "channel-nearby")[] {
  const rows: ("notification" | "location" | "precise" | "channel-revisit" | "channel-nearby")[] = [];
  if (!f.revisit && !f.nearby) return rows;
  if (!f.perm.notification) rows.push("notification");
  if (f.perm.location === "none") rows.push("location");
  else if (!f.perm.precise) rows.push("precise");
  if (f.revisit && !f.perm.channelRevisit) rows.push("channel-revisit");
  if (f.nearby && !f.perm.channelNearby) rows.push("channel-nearby");
  return rows;
}

export function deriveState(f: Facts): ViewState {
  const anyOn = f.revisit || f.nearby;
  if (!f.supported) return "unsupported";
  if (f.error) return "error";
  if (anyOn && missingRows(f).length > 0) return "permission-denied";
  if (anyOn && f.perm.location === "while-in-use") return "location-while-in-use";
  if (f.places === 0) return "no-places";
  return anyOn ? "default" : "off";
}

/** 켜 둔 종류 중 지금 오지 않는 것 — 「멈춤」 표시가 서는 종류 (막힌 종류만) */
export function pausedKinds(f: Facts): Kind[] {
  const out: Kind[] = [];
  const blockedAll = !f.perm.notification || f.perm.location !== "always" || !f.perm.precise;
  if (f.revisit && (blockedAll || !f.perm.channelRevisit)) out.push("revisit");
  if (f.nearby && (blockedAll || !f.perm.channelNearby)) out.push("nearby");
  return out;
}

export function summaryOf(f: Facts): Summary {
  const s = deriveState(f);
  if (s === "unsupported") return "unsupported";
  if (s === "permission-denied" || s === "location-while-in-use") return "blocked";
  if (f.revisit && f.nearby) return "both";
  if (f.revisit) return "revisit";
  if (f.nearby) return "nearby";
  return "off";
}

// ── 식당 목록 · 알림 문구 ──
/** 알림 글에서 줄 안 끊김 · 붙임 기호를 걷는다 (시스템 알림은 자기 방식으로 줄을 꺾는다) */
const plain = (s: string) => s.replace(/⁠/g, "").replace(/ /g, " ");

/** 위치가 있는 기록한 식당 — 식당마다 가장 최근 방문 하나가 알림이 떠올리는 지난 방문이다 (pc-146) */
function buildPlaces(): NativePlace[] {
  const lastByPlace = new Map<string, (typeof db.visits)[number]>();
  for (const v of db.visits) {
    if (!v.placeId) continue;
    const prev = lastByPlace.get(v.placeId);
    if (!prev || prev.at < v.at) lastByPlace.set(v.placeId, v);
  }
  const out: NativePlace[] = [];
  for (const [placeId, last] of lastByPlace) {
    const p = findPlace(placeId);
    if (!p || typeof p.lat !== "number" || typeof p.lng !== "number") continue;
    const menu = (last.lines[0]?.name ?? "").trim();
    const rating = last.rating ?? null;
    const reason = cleanReasons(rating, last.ratingReasons)[0];
    const date = fmtMonthDay(last.at);
    const k = "screens.revisit-notification";
    let text: string;
    if (rating) {
      const reasonWord = reason ? t(`screens.nearby.default.reason-short-${reason}`) : "";
      const key = `${menu ? "rated-sentence" : "rated-sentence-no-menu"}${reasonWord ? "" : "-no-reason"}`;
      text = t(`${k}.default.${key}`, { menu, date, rating: t(`screens.visit-detail.default.rating-${rating}`), reason: reasonWord });
    } else {
      text = menu ? t(`${k}.passing.passing-sentence`, { menu }) : t(`${k}.passing.passing-sentence-no-menu`, { date });
    }
    text = plain(text);
    out.push({ id: placeId, name: plain(p.name), lat: p.lat, lng: p.lng, visitId: last.id, nearbyText: text, revisitText: text });
  }
  return out;
}

const labels = () => ({
  channelRevisit: plain(t("screens.revisit-notification.default.kind-label")),
  channelNearby: plain(t("screens.revisit-notification.passing.kind-label")),
  kindRevisit: plain(t("screens.revisit-notification.default.kind-label")),
  kindNearby: plain(t("screens.revisit-notification.passing.kind-label")),
});

// ── 읽기 ──
export async function readFacts(): Promise<Facts> {
  const p = loadPrefs();
  if (!isNative()) return { supported: false, error: false, revisit: false, nearby: false, consent: p.consent, places: 0, perm: { notification: false, location: "none", precise: false, channelRevisit: true, channelNearby: true } };
  let st: NativeStatus;
  try {
    st = await plugin().getStatus();
  } catch {
    return { supported: false, error: false, revisit: false, nearby: false, consent: p.consent, places: 0, perm: { notification: false, location: "none", precise: false, channelRevisit: true, channelNearby: true } };
  }
  const failed = session.get(FAILED) !== null;
  return { supported: st.supported, error: failed, revisit: p.revisit, nearby: p.nearby, consent: p.consent, places: buildPlaces().length, perm: { notification: st.notification, location: st.location, precise: st.precise, channelRevisit: st.channelRevisit, channelNearby: st.channelNearby } };
}

// ── 동기화 (켠 종류 · 식당 목록 → 네이티브 감시) ──
let lastSig = "";
/** 네이티브로 넘긴다. 감시 등록에 실패하면 던진다 (호출한 쪽이 error 상태로 돌린다) */
export async function syncNotify(): Promise<void> {
  if (!isNative()) return;
  const p = loadPrefs();
  const places = buildPlaces();
  const lab = labels();
  await plugin().sync({ revisit: p.revisit, nearby: p.nearby, places, labels: lab });
  lastSig = JSON.stringify([p.revisit, p.nearby, places, lab, permKey(await readPerm())]);
}

/** 권한 서명 — 설정 앱에서 「항상 허용」 등으로 바뀐 뒤 돌아오면 서명이 달라져 감시를 다시 건다 */
const readPerm = async (): Promise<NativeStatus | null> => {
  try {
    return await plugin().getStatus();
  } catch {
    return null;
  }
};
const permKey = (st: NativeStatus | null) => (st ? [st.notification, st.location, st.precise, st.channelRevisit, st.channelNearby] : null);

/** 기록 · 설정이 바뀌었을 때만 다시 넘긴다 (실패는 조용히 — 설정 화면을 열면 다시 시도한다) */
async function syncIfChanged() {
  if (!isNative()) return;
  const p = loadPrefs();
  if (!p.revisit && !p.nearby && lastSig === "") return;
  const sig = JSON.stringify([p.revisit, p.nearby, buildPlaces(), labels(), permKey(await readPerm())]);
  if (sig === lastSig) return;
  try {
    await syncNotify();
  } catch (e) {
    console.error("[notify] 감시를 다시 걸지 못했습니다", e);
  }
}

// ── 켜고 끄기 ──
/** 토글을 켜면 고지가 먼저다 (동의 기록이 없을 때) — 'disclosure' 를 돌려주면 화면이 고지 화면으로 간다 */
export async function setKind(kind: Kind, on: boolean): Promise<"disclosure" | "done"> {
  const p = loadPrefs();
  session.set(FAILED, null);
  if (!on) {
    savePrefs({ ...p, [kind]: false });
    await syncNotify().catch((e) => console.error("[notify]", e));
    return "done";
  }
  if (!p.consent) {
    session.set(PENDING, kind);
    return "disclosure";
  }
  savePrefs({ ...p, [kind]: true });
  await requestMissing();
  await registerOrFail(kind);
  return "done";
}

/** 고지에 동의한 뒤에만 시스템 창을 띄운다 — 알림 → 정확한 위치(사용 중에만까지). 이미 허용된 것은 건너뛴다 */
async function requestMissing(): Promise<NativeStatus> {
  const api = plugin();
  let st = await api.getStatus();
  if (!st.notification) st = await api.requestStep({ step: "notifications" });
  if (st.location === "none" || !st.precise) st = await api.requestStep({ step: "location" });
  return st;
}

async function registerOrFail(kind: Kind) {
  try {
    await syncNotify();
  } catch (e) {
    console.error("[notify] 위치 감시 등록 실패", e);
    const p = loadPrefs();
    savePrefs({ ...p, [kind]: false }); // 실패한 토글만 꺼진 채로 (다른 종류는 그대로 · pc-234)
    session.set(FAILED, kind);
  }
}

/** 사전 고지 「동의하고 계속」 — 동의를 적고 권한을 요청한다. 위치가 「사용 중에만」으로 끝나면 always-guide 로 */
export async function agreeDisclosure(): Promise<"always-guide" | "done"> {
  const kind = (session.get(PENDING) as Kind | null) ?? "revisit";
  session.set(PENDING, null);
  session.set(FAILED, null);
  const p = loadPrefs();
  savePrefs({ ...p, consent: true, [kind]: true });
  const st = await requestMissing();
  await registerOrFail(kind);
  return st.location === "while-in-use" && st.notification ? "always-guide" : "done";
}

export function declineDisclosure() {
  session.set(PENDING, null);
}

/** error 의 「다시 시도」 — 꺼 둔 채 돌아온 종류를 다시 켠다 */
export async function retry(): Promise<void> {
  const kind = session.get(FAILED) as Kind | null;
  session.set(FAILED, null);
  if (!kind) return;
  const p = loadPrefs();
  savePrefs({ ...p, [kind]: true });
  await registerOrFail(kind);
}

export async function openOsSettings(): Promise<void> {
  if (!isNative()) return;
  await plugin().openAppSettings();
}

// ── 앱 시작 ──
/** main.tsx 가 앱에서만 부른다 — 글자를 네이티브에 넘기고, 기록이 바뀌면 감시를 다시 건다, 알림을 눌러 열리면 식당 상세로 */
export function startNotifyWatcher() {
  if (!isNative()) return;
  const api = plugin();
  void api.configure({ labels: labels() }).catch((e) => console.error("[notify] configure", e));
  void syncIfChanged();
  document.addEventListener("visibilitychange", () => void syncIfChanged());
  // 설정 앱에서 권한을 바꾸고 돌아오면 화면 보임 알림이 늦거나 없을 수 있어 앱 되돌아옴도 듣는다
  void import("@capacitor/app")
    .then(({ App }) => App.addListener("appStateChange", (s) => { if (s.isActive) void syncIfChanged(); }))
    .catch(() => undefined);
  window.setInterval(() => void syncIfChanged(), 60_000);
  void api
    .addListener("notificationOpen", (e) => {
      const q = e.visitId ? `?arrival=${encodeURIComponent(e.visitId)}` : "";
      const go = () => void navigate(`/place-detail/${encodeURIComponent(e.placeId)}${q}`);
      // 오래 백그라운드에 있다 알림으로 돌아올 때는 화면이 보인 뒤 이동한다 — 얼어 있던 사이 시작한 이동이 빈 화면으로 남지 않게
      if (document.visibilityState === "visible") window.setTimeout(go, 0);
      else document.addEventListener("visibilitychange", function once() {
        if (document.visibilityState !== "visible") return;
        document.removeEventListener("visibilitychange", once);
        window.setTimeout(go, 0);
      });
    })
    .catch((err) => console.error("[notify] notificationOpen", err));
}

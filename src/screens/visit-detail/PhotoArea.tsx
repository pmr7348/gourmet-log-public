import { ActionButton, BottomSheet, PrefixIcon, Text, VStack } from "@seed-design/react";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import type { MutableRefObject } from "react";
import { flushSync } from "react-dom";
import { PhotoSlot } from "../../components/custom/PhotoSlot/index.tsx";
import { api } from "../../lib/api.ts";
import { bringBackPhoto, readPhotoFile, removePhoto, restorePhotoState, savePhoto, takePhotoOff } from "../../lib/addPhoto.ts";
import type { PhotoFailure, PhotoSnap } from "../../lib/addPhoto.ts";
import { dim } from "../../lib/kakaoMap.ts";
import { t } from "../../lib/content.ts";
import { prefersReducedMotion, sleep, tokenMs } from "../../lib/tokenMs.ts";
import type { VisitDetail } from "../../lib/types.ts";
import { Sentences } from "../../ui/Copy.tsx";
import { svgs } from "../../ui/icons.tsx";
import { showResultToast } from "../../ui/ResultToast.tsx";

/** 방문 상세 맨 위 사진 자리 — 이 기기에 보여 줄 사진이 있으면 큰 사진, 없으면 접힌 자리(17-6)
 *  가르는 값은 응답이 준다: photo 있음 → 큰 사진 · hasPhoto 참인데 photo 없음 → photo-unavailable · 그 밖 → no-photo (pc-149).
 *  사진을 넣으면 큰 사진이 펼쳐지고(6-11 · 17-6 ⑤) 결과 토스트의 되돌리기로 접힌다. 화면은 상태 이름을 모르고 응답만 본다 */
export type PhotoInit = { photoFailed?: string; photoSample?: string; photoNoteSeen?: boolean };

/** 접힌 자리의 갈래 — none ① · unavailable ② · removed 이 기기에서 뺌 표시(판정 ⓑ · 모양은 none 과 같다) */
type Kind = "none" | "unavailable" | "removed";
type Phase = "fold" | "leaving" | "expanding" | "photo" | "collapsing" | "returning";
/** mode — add 는 접힌 자리의 실패 줄(photo-add-failed) · replace 는 큰 사진 아래 실패 줄(photo-replace-failed, F23-e) */
type Failure = { reason: PhotoFailure; n: number; mode: "add" | "replace" };
type Toast = { message: string; undo: () => void };

/** 더 보기 시트가 줄을 정하려고 시트를 여는 순간 읽는 값 — 열려 있는 동안 줄이 바뀌지 않는다(17-11 ①) */
export type PhotoMenu = { big: boolean; restore: boolean };
export type PhotoApi = { menu: () => PhotoMenu; replace: (onHandoff?: () => void) => boolean; remove: () => void; restore: () => void };

const k = "screens.visit-detail";
const REASONS: PhotoFailure[] = ["not-image", "unreadable", "blocked", "full"];
const asReason = (v?: string): PhotoFailure | null => (REASONS.includes(v as PhotoFailure) ? (v as PhotoFailure) : null);

/** 맨 위로 즉시 — 스크롤하는 쪽(틀 안 · 문서)을 모두 */
function scrollToTop() {
  const box = document.querySelector<HTMLElement>(".app-frame__body");
  if (box && box.scrollTop > 0) box.scrollTop = 0;
  if (window.scrollY > 0) window.scrollTo(0, 0);
}

const kindOfSnap = (snap: PhotoSnap): Kind => (snap.photoRemoved ? "removed" : snap.hasPhoto ? "unavailable" : "none");
const nextFrame = () => new Promise<void>((resolve) => window.requestAnimationFrame(() => resolve()));
/** 그릴 수 있게 읽혀 둔다 — 위 겹이 빈 프레임으로 먼저 서지 않게(17-11 ⑤) */
async function preload(url: string) {
  const img = new Image();
  img.src = url;
  try {
    await img.decode();
  } catch {
    /* 못 읽으면 그대로 진행 — 칸이 불러올 수 없는 모양을 그린다 */
  }
}

/** 바 아랫면 + x3 에 줄 윗면이 오도록 본문을 스크롤한다(d5 · 움직임 줄이기 즉시) — 줄이 화면 안에 완전히 보이면 하지 않는다(17-11 ③ 화면 안 보임) */
function revealRow(row: HTMLElement) {
  const body = row.querySelector<HTMLElement>(".photo-replace__body");
  if (!body) return;
  const top = row.getBoundingClientRect().top;
  const bottom = top + body.offsetHeight;
  const barBottom = document.querySelector<HTMLElement>('[data-testid="screen-top-bar"]')?.getBoundingClientRect().bottom ?? 0;
  const bottomBarTop = document.querySelector<HTMLElement>(".bottom-bar")?.getBoundingClientRect().top ?? window.innerHeight;
  if (top >= barBottom && bottom <= bottomBarTop) return;
  const delta = top - (barBottom + dim("x3"));
  const box = document.querySelector<HTMLElement>(".app-frame__body");
  const scroller = box && box.scrollHeight > box.clientHeight ? box : null;
  const from = scroller ? scroller.scrollTop : window.scrollY;
  const put = (y: number) => (scroller ? (scroller.scrollTop = y) : window.scrollTo(0, y));
  if (prefersReducedMotion()) return put(from + delta);
  const ms = tokenMs("--seed-duration-d5");
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / ms);
    put(from + delta * (1 - Math.pow(1 - p, 3)));
    if (p < 1) window.requestAnimationFrame(step);
  };
  window.requestAnimationFrame(step);
}

/** 큰 사진 아래 실패 줄(photo-replace-failed · 17-11 ③) — 서는 쪽 높이 d4 enter · 사라지는 쪽 d4 exit, 글은 파일 문제면 다시 고르기 하나를 곁들인다 */
function ReplaceFailRow({ failure, onRetry, retryRef, rowRef, focusOnShow }: { failure: Failure | null; onRetry: () => void; retryRef: MutableRefObject<HTMLButtonElement | null>; rowRef: MutableRefObject<HTMLDivElement | null>; focusOnShow: boolean }) {
  const [shown, setShown] = useState<Failure | null>(failure);
  const [open, setOpen] = useState(failure !== null);
  if (failure && failure !== shown) setShown(failure);
  useEffect(() => {
    if (failure) {
      const id = window.requestAnimationFrame(() => setOpen(true));
      return () => window.cancelAnimationFrame(id);
    }
    setOpen(false);
    const done = window.setTimeout(() => setShown(null), tokenMs("--seed-duration-d4") + 20);
    return () => window.clearTimeout(done);
  }, [failure]);
  // 초점 — 파일 문제는 다시 고르기에 남고, 저장 문제는 더 보기 버튼으로 돌아와 role=alert 가 읽어 준다(17-11 ③ 초점)
  const fileNow = failure !== null && (failure.reason === "not-image" || failure.reason === "unreadable");
  useEffect(() => {
    if (!failure || !focusOnShow) return;
    const id = window.requestAnimationFrame(() => {
      if (fileNow) retryRef.current?.focus({ preventScroll: true });
      else document.querySelector<HTMLElement>('[data-testid="more-button"]')?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(id);
  }, [failure?.reason, failure?.n]);
  if (!shown) return null;
  const file = shown.reason === "not-image" || shown.reason === "unreadable";
  return (
    <div ref={rowRef} className="photo-replace" data-open={open ? "" : undefined} data-file={file ? "" : undefined} data-testid="photo-replace-failed-row">
      <div className="photo-replace__clip">
        <div className="photo-replace__body">
          <Text key={`${shown.reason}-${shown.n}`} role="alert" textStyle="t4Regular" color="fg.critical" className="copy photo-fold__enter" data-testid="photo-replace-failed-note">
            {t(`${k}.photo-replace-failed.photo-replace-failed-${shown.reason}`)}
          </Text>
          {file ? (
            <div className="photo-fold__action" data-after-text="">
              <ActionButton ref={retryRef} variant="neutralOutline" size="small" className="photo-fold__btn" data-testid="photo-replace-retry" aria-label={t(`${k}.photo-replace-failed.photo-replace-retry-label`)} onClick={onRetry}>
                <PrefixIcon svg={svgs.image} />
                {t(`${k}.photo-replace-failed.photo-replace-retry`)}
              </ActionButton>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function PhotoArea({ visit, init, placeName, reload, setAreaEl, onFolded, apiRef }: { visit: VisitDetail; init: PhotoInit; placeName: string; reload: () => void; setAreaEl: (el: HTMLElement | null) => void; onFolded: (folded: boolean) => void; apiRef: MutableRefObject<PhotoApi | null> }) {
  const [phase, setPhase] = useState<Phase>(visit.photo ? "photo" : "fold");
  const [localSrc, setLocalSrc] = useState<string | null>(null);
  /** 바꾸기 · 되살리기 · 되돌리기로 방금 정해진 사진 — 응답(visit.photo)이 따라올 때까지 이 그림을 보인다 */
  const [shown, setShown] = useState<string | null>(null);
  /** 교차 페이드의 위 겹 그림 (17-11 ②) */
  const [overlay, setOverlay] = useState<string | null>(null);
  const [kindLock, setKindLock] = useState<Kind | null>(null);
  const [failure, setFailure] = useState<Failure | null>(() => {
    const r = asReason(init.photoFailed);
    return r ? { reason: r, n: 0, mode: visit.photo ? "replace" : "add" } : null;
  });
  const [sheet, setSheet] = useState(false);
  // 더 보기 시트에서 이어질 때만 어둠 나타남을 건너뛴다 — 닫히면 풀어 다음 열림은 기본 동작 그대로
  const [scrimInherit, setScrimInherit] = useState(false);
  useEffect(() => {
    if (!sheet) setScrimInherit(false);
  }, [sheet]);
  const [seen, setSeen] = useState(Boolean(init.photoNoteSeen));

  const areaRef = useRef<HTMLDivElement | null>(null);
  const foldRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const rowRef = useRef<HTMLDivElement | null>(null);
  const retryRef = useRef<HTMLButtonElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const actionRef = useRef<HTMLButtonElement | null>(null);
  const busy = useRef(false);
  const fromUser = useRef(false);
  const prevH = useRef<number | null>(null);

  // 상단 바가 사진 칸(visit-photo)을 알아야 한다(스크롤 연동 기준) — 칸 요소만 알린다. 실패 줄이 든 묶음이 아니다(17-11 ③ 상단 바)
  const slotRef = useCallback(
    (el: HTMLDivElement | null) => {
      setAreaEl(el);
    },
    [setAreaEl],
  );
  useEffect(() => () => setAreaEl(null), []);

  const baseKind: Kind = visit.photoRemoved ? "removed" : visit.hasPhoto ? "unavailable" : "none";
  const kind: Kind = kindLock ?? baseKind;
  const src = shown ?? visit.photo ?? localSrc ?? undefined;
  const live = useRef({ phase, failure, kind, src, prev: Boolean(visit.hasPrevPhoto) });
  live.current = { phase, failure, kind, src, prev: Boolean(visit.hasPrevPhoto) };

  // 응답이 바뀌었을 때(다른 길로 사진이 생기거나 사라짐) 움직임 없이 따라간다 — 내가 움직이는 중에는 건드리지 않는다
  useEffect(() => {
    if (shown && visit.photo === shown) setShown(null);
    if (busy.current) return;
    if (phase === "fold" && visit.photo) {
      setPhase("photo");
      onFolded(false);
    } else if (phase === "photo" && !visit.photo && !localSrc && !shown) {
      setPhase("fold");
      onFolded(true);
    }
  }, [visit.photo]);
  useEffect(() => {
    if (!kindLock) return;
    if (phase === "photo" || (phase === "fold" && !visit.photo && baseKind === kindLock)) setKindLock(null);
  }, [kindLock, phase, visit.photo, baseKind]);

  // 실패 줄이 서거나 사라지거나 글이 바뀌어 접힌 자리 높이가 달라지면 높이는 6-8 의 들어옴 · 나감(서는 쪽 d4 enter · 사라지는 쪽 d4 exit)으로 잇는다
  useLayoutEffect(() => {
    const el = bodyRef.current;
    if (!el || phase !== "fold") {
      prevH.current = null;
      return;
    }
    const h = el.getBoundingClientRect().height;
    const before = prevH.current;
    prevH.current = h;
    if (before === null || !fromUser.current || Math.abs(before - h) < 1 || prefersReducedMotion()) return;
    el.style.height = `${before}px`;
    el.style.overflow = "hidden";
    void el.offsetHeight;
    el.style.transition = `height var(--seed-duration-d4) var(${h > before ? "--seed-timing-function-enter" : "--seed-timing-function-exit"})`;
    el.style.height = `${h}px`;
    const done = window.setTimeout(() => {
      el.style.transition = "";
      el.style.height = "";
      el.style.overflow = "";
    }, tokenMs("--seed-duration-d4") + 20);
    return () => window.clearTimeout(done);
  }, [failure?.reason, failure?.n, kind, phase]);

  // 실패 뒤 초점은 같은 자리 버튼에 남는다(접힌 자리의 글자가 바뀐 버튼 또는 다시 고르기). 큰 사진 아래 실패 줄은 ReplaceFailRow 가 맡는다
  useEffect(() => {
    if (failure && failure.mode === "add" && fromUser.current) actionRef.current?.focus({ preventScroll: true });
  }, [failure?.reason, failure?.n]);

  const fail = (reason: PhotoFailure, mode: "add" | "replace") => {
    fromUser.current = true;
    setFailure((f) => ({ reason, n: (f?.n ?? 0) + 1, mode }));
    busy.current = false;
    if (mode === "replace") {
      // 줄이 서는 순간 화면 안에 완전히 보이지 않으면 스크롤한다 — 줄이 그려진 다음 프레임에 잰다
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => rowRef.current && revealRow(rowRef.current)));
    }
  };

  const showToast = ({ message, undo }: Toast) => showResultToast({ message, testId: "result-toast", bar: true, undo });

  // ── 사진을 넣은 직후(또는 빼기 · 되돌리기의 되돌리기): 접힌 줄 퇴장(d2) → 높이 펼침(d5) · 사진 투명도(d3) · 상단 바 ③ → ①(d3) → 토스트(끝 + 약 100ms) ──
  const expand = async (url: string, before: Kind, toast: Toast | null) => {
    const area = areaRef.current;
    if (!area) return;
    const reduced = prefersReducedMotion();
    setKindLock(before);
    setLocalSrc(url);
    setShown(null);
    flushSync(() => setPhase("leaving"));
    const fold = foldRef.current;
    if (fold) {
      fold.style.transition = "opacity var(--seed-duration-d2) var(--seed-timing-function-exit)";
      fold.style.opacity = "0";
    }
    await sleep(tokenMs("--seed-duration-d2") + 20);
    const foldH = area.getBoundingClientRect().height;
    area.style.height = `${foldH}px`;
    scrollToTop();
    flushSync(() => {
      setFailure(null);
      setPhase("expanding");
    });
    const photo = photoRef.current;
    if (!photo) return;
    const photoH = photo.getBoundingClientRect().height;
    photo.style.opacity = "0";
    void photo.offsetHeight;
    onFolded(false);
    photo.style.transition = `opacity ${reduced ? "var(--seed-duration-d2)" : "var(--seed-duration-d3)"} var(--seed-timing-function-enter)`;
    photo.style.opacity = "1";
    if (reduced) area.style.height = "";
    else {
      area.style.transition = "height var(--seed-duration-d5) var(--seed-timing-function-enter), margin-bottom var(--seed-duration-d5) var(--seed-timing-function-enter)";
      area.style.height = `${photoH}px`;
      area.style.marginBottom = "0px";
    }
    await sleep(tokenMs(reduced ? "--seed-duration-d2" : "--seed-duration-d5") + 20);
    area.style.transition = "";
    area.style.height = "";
    area.style.marginBottom = "";
    photo.style.transition = "";
    photo.style.opacity = "";
    flushSync(() => setPhase("photo"));
    busy.current = false;
    window.dispatchEvent(new Event("resize")); // 상단 바가 끝난 자리로 다시 잰다
    reload();
    await sleep(tokenMs("--seed-duration-d2"));
    if (toast) showToast(toast);
  };

  // ── 접힘: 사진 높이 접힘(d4) · 사진 투명도(d2) · 상단 바 ① → ③(d3) → 접힌 줄 나타남(d3) → 토스트(접힘 끝 + d2). 큰 사진 아래 실패 줄이 서 있으면 같은 접힘 안에서 함께 접힌다 ──
  const collapseView = async (after: Kind, toast: Toast | null) => {
    const area = areaRef.current;
    if (!area) return;
    const reduced = prefersReducedMotion();
    setKindLock(after);
    const photoH = area.getBoundingClientRect().height;
    area.style.height = `${photoH}px`;
    flushSync(() => {
      setShown(null);
      setPhase("collapsing");
    });
    const fold = foldRef.current;
    const photo = photoRef.current;
    if (!fold || !photo) return;
    fold.style.opacity = "0";
    const foldH = fold.offsetHeight;
    onFolded(true);
    void area.offsetHeight;
    photo.style.transition = "opacity var(--seed-duration-d2) var(--seed-timing-function-exit)";
    photo.style.opacity = "0";
    if (reduced) {
      area.style.height = `${foldH}px`;
      area.style.marginBottom = "calc(var(--seed-dimension-x2) * -1)";
    } else {
      area.style.transition = "height var(--seed-duration-d4) var(--seed-timing-function-exit), margin-bottom var(--seed-duration-d4) var(--seed-timing-function-exit)";
      area.style.height = `${foldH}px`;
      area.style.marginBottom = "calc(var(--seed-dimension-x2) * -1)";
    }
    await sleep(tokenMs(reduced ? "--seed-duration-d2" : "--seed-duration-d4") + 20);
    flushSync(() => {
      setFailure(null);
      setPhase("returning");
    });
    const back = foldRef.current;
    if (back) {
      back.style.opacity = "0";
      void back.offsetHeight;
      back.style.transition = `opacity ${reduced ? "var(--seed-duration-d2)" : "var(--seed-duration-d3)"} var(--seed-timing-function-easing)`;
      back.style.opacity = "1";
    }
    if (toast) void sleep(tokenMs("--seed-duration-d2")).then(() => showToast(toast));
    await sleep(tokenMs(reduced ? "--seed-duration-d2" : "--seed-duration-d3") + 20);
    area.style.transition = "";
    area.style.height = "";
    area.style.marginBottom = "";
    if (back) {
      back.style.transition = "";
      back.style.opacity = "";
    }
    setLocalSrc(null);
    flushSync(() => setPhase("fold"));
    busy.current = false;
    window.dispatchEvent(new Event("resize"));
    reload();
  };

  // 사진을 넣은 직후 토스트의 되돌리기 — 파일을 이 기기에서 지우고 넣기 직전 갈래로(F23-d)
  const collapse = async (before: Kind) => {
    if (busy.current) return;
    busy.current = true;
    try {
      await removePhoto(visit.id, before);
    } catch {
      busy.current = false;
      return;
    }
    await collapseView(before, null);
  };

  // ── 교차 페이드 (바꾸기 · 이전 사진 맞바꿈 · 그 되돌리기): 새 그림이 읽혀 그려진 뒤 같은 칸 위에 한 겹 더 쌓고 투명도 0 → 1(d3 easing). 아래 겹은 끝날 때까지 불투명 ──
  const crossfade = async (next: string, toast: Toast | null) => {
    const reduced = prefersReducedMotion();
    const hadRow = live.current.failure?.mode === "replace";
    await preload(next);
    flushSync(() => {
      setOverlay(next);
      if (hadRow) setFailure(null); // 실패 줄은 같은 시작에 나간다(d4 exit · d2)
    });
    await nextFrame();
    await nextFrame();
    const layer = layerRef.current;
    if (layer) {
      layer.style.transition = `opacity ${reduced ? "var(--seed-duration-d2)" : "var(--seed-duration-d3)"} var(--seed-timing-function-easing)`;
      layer.style.opacity = "1";
    }
    await sleep(tokenMs(reduced ? "--seed-duration-d2" : hadRow ? "--seed-duration-d4" : "--seed-duration-d3") + 20);
    flushSync(() => {
      setShown(next);
      setOverlay(null);
    });
    busy.current = false;
    reload();
    await sleep(tokenMs("--seed-duration-d2"));
    if (toast) showToast(toast);
  };

  // 토스트 되돌리기 — 파일 · 표시 · 이전 사진 칸을 동작 전 모습으로. 모습은 바뀐 쪽으로: 맞바꿈 → 교차 페이드 · 접힘 → 펼침 · 펼침 → 접힘 (17-11 ②)
  const undoTo = async (snap: PhotoSnap) => {
    if (busy.current) return;
    busy.current = true;
    try {
      await restorePhotoState(visit.id, snap);
    } catch {
      busy.current = false;
      return;
    }
    const now = live.current;
    if (snap.photo && now.phase === "photo") await crossfade(snap.photo, null);
    else if (snap.photo) await expand(snap.photo, now.kind, null);
    else await collapseView(kindOfSnap(snap), null);
  };

  // 고른 파일 한 장을 이 기기에 넣는다 — 저장이 된 뒤에만 보이는 변화가 시작되고, 못 하면 이유 한 가지로 실패 줄이 선다. 큰 사진이 있으면 바꾸기(원자적: 저장 성공 전에는 지금 사진 그대로)
  const attempt = async (file: File) => {
    if (busy.current) return;
    busy.current = true;
    const replacing = live.current.phase === "photo" && Boolean(live.current.src);
    const mode = replacing ? "replace" : "add";
    const read = await readPhotoFile(file);
    if (!read.ok) return fail(read.reason, mode);
    const saved = await savePhoto(visit.id, read.photo, replacing);
    if (!saved.ok) return fail(saved.reason, mode);
    fromUser.current = true;
    const before = kind;
    if (replacing && saved.before) {
      const snap = saved.before;
      void crossfade(read.photo, { message: t("common.photo.replaced-toast"), undo: () => void undoTo(snap) });
    } else void expand(read.photo, before, { message: t("common.photo.added-toast"), undo: () => void collapse(before) });
  };

  // 사진 빼기 — 확인 창 없이. 저장은 바로, 보이는 접힘은 시트가 닫힌 뒤(d4)에 시작한다(시트와 사진 높이가 동시에 움직이지 않음 · 17-11 ②)
  const takeOff = async () => {
    if (busy.current || live.current.phase !== "photo") return;
    busy.current = true;
    let before: PhotoSnap;
    try {
      before = await takePhotoOff(visit.id);
    } catch {
      busy.current = false;
      showResultToast({ message: t("common.photo.remove-failed-toast"), testId: "result-toast", bar: true, timeout: 6000 });
      return;
    }
    await sleep(tokenMs("--seed-duration-d4") + 20);
    await collapseView("removed", { message: t("common.photo.removed-toast"), undo: () => void undoTo(before) });
  };

  // 이전 사진 되살리기 — 큰 사진이 있으면 맞바꿈(교차 페이드) · 뺌 표시로 접힌 방문이면 이전 사진을 다시 넣어 펼친다(시트가 닫힌 뒤)
  const bringBack = async () => {
    if (busy.current) return;
    busy.current = true;
    let r: Awaited<ReturnType<typeof bringBackPhoto>>;
    try {
      r = await bringBackPhoto(visit.id);
    } catch {
      busy.current = false;
      showResultToast({ message: t("common.photo.restore-failed-toast"), testId: "result-toast", bar: true, timeout: 6000 });
      return;
    }
    const toast: Toast = { message: t("common.photo.restored-toast"), undo: () => void undoTo(r.before) };
    fromUser.current = true;
    if (r.wasEmpty) {
      await sleep(tokenMs("--seed-duration-d4") + 20);
      await expand(r.photo, live.current.kind, toast);
    } else await crossfade(r.photo, toast);
  };

  const openPicker = () => {
    const input = inputRef.current;
    if (!input) return;
    input.value = "";
    input.click();
  };

  const [replaceWait, setReplaceWait] = useState(false);

  const onAdd = () => {
    if (seen) openPicker();
    else setSheet(true);
  };

  // 더 보기의 「사진 바꾸기」 — 이미 본 기기는 누른 그 자리에서 바로 「사진 고르기」 창(닫힘을 기다리면 브라우저가 막는다) · 처음이면 더 보기 시트가 닫힌 뒤(d2) 안내 시트
  // 돌려주는 값 — 안내 시트로 이어지면 true(더 보기 시트가 어둠을 붙들고, onHandoff 로 새 시트가 서는 순간을 받는다 · 6-5)
  const onReplaceMenu = (onHandoff?: () => void): boolean => {
    if (busy.current) return false;
    if (seen) {
      openPicker();
      return false;
    }
    setReplaceWait(true); // 안내 시트가 서기 전에는 시트 밖 캡처 전용 단추를 그리지 않는다(시트 안 단추만 눌리게)
    window.setTimeout(() => {
      setScrimInherit(true);
      setSheet(true);
      setReplaceWait(false);
      onHandoff?.();
    }, tokenMs("--seed-duration-d2"));
    return true;
  };

  apiRef.current = {
    menu: () => {
      const l = live.current;
      const big = l.phase === "photo" && Boolean(l.src);
      // 뺌 표시로 접힌 no-photo 도 이전 사진이 있으면 · 실패 줄이 서 있는 동안은 없음 · photo-unavailable 은 이 기기 저장이 비어 이전 사진도 없다
      const restore = l.prev && l.failure === null && (big || (l.phase === "fold" && l.kind !== "unavailable"));
      return { big, restore };
    },
    replace: onReplaceMenu,
    remove: () => void takeOff(),
    restore: () => void bringBack(),
  };

  // 「사진 고르기」를 누른 때만 본 것으로 남는다. 파일 창은 같은 누름 안에서 바로 연다(시트 닫힘을 기다리면 브라우저가 막는다)
  const pickFromSheet = () => {
    if (!seen) {
      setSeen(true);
      void api("/api/visits/photo-note-seen", { method: "POST" }).catch(() => undefined);
    }
    openPicker();
    setSheet(false);
  };

  // 캡처 전용 — 샘플 사진을 고른 것과 같은 저장 길 · 표시값 갱신 · 토스트. 안내 시트가 떠 있어도 눌리고 누르면 시트를 닫는다(본 것으로 치지는 않는다)
  const pickSample = async () => {
    if (!init.photoSample) return;
    setSheet(false);
    const blob = await (await fetch(init.photoSample)).blob();
    void attempt(new File([blob], "sample.webp", { type: blob.type || "image/webp" }));
  };

  const fileProblem = failure !== null && failure.mode === "add" && (failure.reason === "not-image" || failure.reason === "unreadable");
  const addFailure = failure && failure.mode === "add" ? failure : null;
  const replaceFailure = failure && failure.mode === "replace" ? failure : null;
  const rowKey = kind === "unavailable" ? "photo-unavailable" : "no-photo";
  const foldShown = phase === "fold" || phase === "leaving" || phase === "collapsing" || phase === "returning";
  const photoShown = phase === "photo" || phase === "expanding" || phase === "collapsing";
  const animating = phase !== "fold" && phase !== "photo";

  return (
    <div
      ref={areaRef}
      className="photo-area"
      data-phase={phase}
      data-animating={animating ? "" : undefined}
      data-gap={phase === "fold" || phase === "leaving" || phase === "expanding" || phase === "returning" ? "fold" : undefined}
    >
      {foldShown ? (
        <div ref={foldRef} className="photo-fold" data-abs={phase === "collapsing" || phase === "returning" ? "" : undefined} data-testid="photo-fold">
          <div ref={bodyRef} className="photo-fold__body">
            {addFailure ? (
              <Text key={`${addFailure.reason}-${addFailure.n}`} role="alert" textStyle="t4Regular" color="fg.critical" className="copy photo-fold__enter" data-testid="photo-add-failed-note">
                {t(`${k}.photo-add-failed.photo-add-failed-${addFailure.reason}`)}
              </Text>
            ) : kind === "unavailable" ? (
              <>
                <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="photo-unavailable-note">
                  {t(`${k}.photo-unavailable.photo-unavailable-note`)}
                </Text>
                <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy photo-fold__detail" data-testid="photo-unavailable-detail">
                  {t(`${k}.photo-unavailable.photo-unavailable-detail`)}
                </Text>
              </>
            ) : null}
            <div className="photo-fold__action" data-after-text={addFailure || kind === "unavailable" ? "" : undefined}>
              {fileProblem ? (
                <ActionButton ref={actionRef} variant="neutralOutline" size="small" className="photo-fold__btn" data-testid="photo-add-retry" aria-label={t(`${k}.photo-add-failed.photo-add-retry-label`)} onClick={onAdd}>
                  <PrefixIcon svg={svgs.image} />
                  {t(`${k}.photo-add-failed.photo-add-retry`)}
                </ActionButton>
              ) : (
                <ActionButton ref={actionRef} variant="neutralOutline" size="small" className="photo-fold__btn" data-testid="add-photo-row" aria-label={t(`${k}.${rowKey}.add-photo-row-label`)} onClick={onAdd}>
                  <PrefixIcon svg={svgs.image} />
                  {t(`${k}.${rowKey}.add-photo-row`)}
                </ActionButton>
              )}
            </div>
          </div>
        </div>
      ) : null}
      {photoShown ? (
        <div ref={photoRef} className="photo-area__photo" data-abs={phase === "expanding" || phase === "collapsing" ? "" : undefined}>
          <div ref={slotRef} className="photo-area__slot">
            <PhotoSlot src={src} alt={src ? placeName : ""} ratio="4/3" radius="r0" showReason responsive category={visit.category} testId="visit-photo" />
            {overlay ? (
              <div ref={layerRef} className="photo-cross" style={{ opacity: 0 }} aria-hidden>
                <PhotoSlot src={overlay} ratio="4/3" radius="r0" responsive category={visit.category} />
              </div>
            ) : null}
          </div>
          <ReplaceFailRow failure={replaceFailure} onRetry={onAdd} retryRef={retryRef} rowRef={rowRef} focusOnShow={fromUser.current} />
        </div>
      ) : null}

      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        tabIndex={-1}
        aria-hidden
        data-testid="photo-file-input"
        className="photo-file-input"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = ""; // 같은 파일을 다시 골라도 바뀐 것으로 읽히게
          if (file) void attempt(file);
        }}
      />
      {init.photoSample && !sheet && !replaceWait ? <button type="button" tabIndex={-1} aria-hidden data-capture-only data-testid="photo-sample-pick" className="photo-sample-pick" onClick={() => void pickSample()} /> : null}

      <BottomSheet.Root open={sheet} onOpenChange={setSheet}>
        <BottomSheet.Positioner>
          <BottomSheet.Backdrop data-scrim-inherit={scrimInherit ? "" : undefined} />
          <BottomSheet.Content data-testid="photo-device-only-sheet">
            <BottomSheet.Handle />
            <BottomSheet.Header>
              <BottomSheet.Title data-testid="photo-device-only-title">{t("common.photo.device-only-title")}</BottomSheet.Title>
            </BottomSheet.Header>
            <BottomSheet.Body>
              <div style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
                <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="photo-device-only-body">
                  <Sentences text={t("common.photo.device-only-body")} />
                </Text>
                <VStack gap="x2" style={{ marginTop: "var(--seed-dimension-x5)" }}>
                  <ActionButton variant="brandSolid" size="large" data-testid="photo-device-only-ok" onClick={pickFromSheet} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
                    {t("common.photo.device-only-pick")}
                  </ActionButton>
                  <ActionButton variant="ghost" size="medium" data-testid="photo-device-only-close" onClick={() => setSheet(false)} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)", minHeight: "var(--seed-dimension-x12)" }}>
                    {t("common.photo.device-only-close")}
                  </ActionButton>
                </VStack>
              </div>
            </BottomSheet.Body>
            {/* 캡처 전용 — 안내 시트가 떠 있어도 닿는다(시트 바깥은 눌리지 않으므로 시트 안 모서리에 따로 둔다 · 실제 서비스에는 없음) */}
            {init.photoSample ? <button type="button" tabIndex={-1} aria-hidden data-capture-only data-testid="photo-sample-pick" className="photo-sample-pick photo-sample-pick--sheet" onClick={() => void pickSample()} /> : null}
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>
    </div>
  );
}

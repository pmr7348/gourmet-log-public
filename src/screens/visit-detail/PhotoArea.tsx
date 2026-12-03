import { ActionButton, BottomSheet, PrefixIcon, Text, VStack } from "@seed-design/react";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { PhotoSlot } from "../../components/custom/PhotoSlot/index.tsx";
import { api } from "../../lib/api.ts";
import { readPhotoFile, removePhoto, savePhoto } from "../../lib/addPhoto.ts";
import type { PhotoFailure } from "../../lib/addPhoto.ts";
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

type Kind = "none" | "unavailable";
type Phase = "fold" | "leaving" | "expanding" | "photo" | "collapsing" | "returning";
type Failure = { reason: PhotoFailure; n: number };

const k = "screens.visit-detail";
const REASONS: PhotoFailure[] = ["not-image", "unreadable", "blocked", "full"];
const asReason = (v?: string): PhotoFailure | null => (REASONS.includes(v as PhotoFailure) ? (v as PhotoFailure) : null);

/** 맨 위로 즉시 — 스크롤하는 쪽(틀 안 · 문서)을 모두 */
function scrollToTop() {
  const box = document.querySelector<HTMLElement>(".app-frame__body");
  if (box && box.scrollTop > 0) box.scrollTop = 0;
  if (window.scrollY > 0) window.scrollTo(0, 0);
}

export function PhotoArea({ visit, init, placeName, reload, setAreaEl, onFolded }: { visit: VisitDetail; init: PhotoInit; placeName: string; reload: () => void; setAreaEl: (el: HTMLElement | null) => void; onFolded: (folded: boolean) => void }) {
  const [phase, setPhase] = useState<Phase>(visit.photo ? "photo" : "fold");
  const [localSrc, setLocalSrc] = useState<string | null>(null);
  const [kindLock, setKindLock] = useState<Kind | null>(null);
  const [failure, setFailure] = useState<Failure | null>(() => {
    const r = asReason(init.photoFailed);
    return r ? { reason: r, n: 0 } : null;
  });
  const [sheet, setSheet] = useState(false);
  const [seen, setSeen] = useState(Boolean(init.photoNoteSeen));

  const areaRef = useRef<HTMLDivElement | null>(null);
  const foldRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const photoRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const actionRef = useRef<HTMLButtonElement | null>(null);
  const busy = useRef(false);
  const fromUser = useRef(false);
  const prevH = useRef<number | null>(null);

  // 상단 바가 사진 칸을 알아야 한다(스크롤 연동 기준) — 칸 요소는 한 번만 알린다
  useEffect(() => {
    setAreaEl(areaRef.current);
    return () => setAreaEl(null);
  }, []);

  const baseKind: Kind = visit.hasPhoto ? "unavailable" : "none";
  const kind: Kind = kindLock ?? baseKind;
  const src = visit.photo ?? localSrc ?? undefined;

  // 응답이 바뀌었을 때(다른 길로 사진이 생기거나 사라짐) 움직임 없이 따라간다 — 내가 움직이는 중에는 건드리지 않는다
  useEffect(() => {
    if (busy.current) return;
    if (phase === "fold" && visit.photo) {
      setPhase("photo");
      onFolded(false);
    } else if (phase === "photo" && !visit.photo && !localSrc) {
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

  // 실패 뒤 초점은 같은 자리 버튼에 남는다(글자가 바뀐 버튼 또는 다시 고르기)
  useEffect(() => {
    if (failure && fromUser.current) actionRef.current?.focus({ preventScroll: true });
  }, [failure?.reason, failure?.n]);

  const fail = (reason: PhotoFailure) => {
    fromUser.current = true;
    setFailure((f) => ({ reason, n: (f?.n ?? 0) + 1 }));
    busy.current = false;
  };

  // ── 사진을 넣은 직후: 접힌 줄 퇴장(d2) → 높이 펼침(d5) · 사진 투명도(d3) · 상단 바 ③ → ①(d3) → 토스트(끝 + 약 100ms) ──
  const expand = async (url: string, before: Kind) => {
    const area = areaRef.current;
    if (!area) return;
    const reduced = prefersReducedMotion();
    setKindLock(before);
    setLocalSrc(url);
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
    showResultToast({
      message: t("common.photo.added-toast"),
      testId: "result-toast",
      bar: true,
      undo: () => void collapse(before),
    });
  };

  // ── 되돌리기: 토스트가 내려간 뒤(d2) 사진 높이 접힘(d4) · 사진 투명도(d2) · 상단 바 ① → ③(d3) → 접힌 줄 나타남(d3) ──
  const collapse = async (before: Kind) => {
    const area = areaRef.current;
    if (!area) return;
    busy.current = true;
    const reduced = prefersReducedMotion();
    try {
      await removePhoto(visit.id, before);
    } catch {
      busy.current = false;
      return;
    }
    setKindLock(before);
    setFailure(null);
    const photoH = area.getBoundingClientRect().height;
    area.style.height = `${photoH}px`;
    flushSync(() => setPhase("collapsing"));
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
    flushSync(() => setPhase("returning"));
    const back = foldRef.current;
    if (back) {
      back.style.opacity = "0";
      void back.offsetHeight;
      back.style.transition = `opacity ${reduced ? "var(--seed-duration-d2)" : "var(--seed-duration-d3)"} var(--seed-timing-function-easing)`;
      back.style.opacity = "1";
    }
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

  // 고른 파일 한 장을 이 기기에 넣는다 — 저장이 된 뒤에만 보이는 변화가 시작되고, 못 하면 이유 한 가지로 실패 줄이 선다
  const attempt = async (file: File) => {
    if (busy.current) return;
    busy.current = true;
    const read = await readPhotoFile(file);
    if (!read.ok) return fail(read.reason);
    const saved = await savePhoto(visit.id, read.photo);
    if (!saved.ok) return fail(saved.reason);
    fromUser.current = true;
    void expand(read.photo, kind);
  };

  const openPicker = () => {
    const input = inputRef.current;
    if (!input) return;
    input.value = "";
    input.click();
  };

  const onAdd = () => {
    if (seen) openPicker();
    else setSheet(true);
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

  // 캡처 전용 — 샘플 사진을 고른 것과 같은 저장 길 · 표시값 갱신 · 토스트(안내 시트는 거치지 않는다)
  const pickSample = async () => {
    if (!init.photoSample) return;
    const blob = await (await fetch(init.photoSample)).blob();
    void attempt(new File([blob], "sample.webp", { type: blob.type || "image/webp" }));
  };

  const fileProblem = failure !== null && (failure.reason === "not-image" || failure.reason === "unreadable");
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
            {failure ? (
              <Text key={`${failure.reason}-${failure.n}`} role="alert" textStyle="t4Regular" color="fg.critical" className="copy photo-fold__enter" data-testid="photo-add-failed-note">
                {t(`${k}.photo-add-failed.photo-add-failed-${failure.reason}`)}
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
            <div className="photo-fold__action" data-after-text={failure || kind === "unavailable" ? "" : undefined}>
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
          <PhotoSlot src={src} alt={src ? placeName : ""} ratio="4/3" radius="r0" showReason responsive category={visit.category} testId="visit-photo" />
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
      {init.photoSample ? <button type="button" tabIndex={-1} aria-hidden data-capture-only data-testid="photo-sample-pick" className="photo-sample-pick" onClick={() => void pickSample()} /> : null}

      <BottomSheet.Root open={sheet} onOpenChange={setSheet}>
        <BottomSheet.Positioner>
          <BottomSheet.Backdrop />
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
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>
    </div>
  );
}

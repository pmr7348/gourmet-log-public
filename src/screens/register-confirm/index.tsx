import { ActionButton, Badge, Box, Callout, HStack, PrefixIcon, Skeleton, Text, TextField, VStack } from "@seed-design/react";
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { ReactNode } from "react";
import { CandidateRow } from "../../components/custom/CandidateRow/index.tsx";
import { PhotoSlot } from "../../components/custom/PhotoSlot/index.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { fmtDateTimeBy, fmtDistance, fmtLongDate, fmtTime } from "../../lib/format.ts";
import { firstSave } from "../../lib/firstSave.ts";
import { addVisitMarks } from "../../lib/scanResult.ts";
import { DEFAULT_RATE_WAIT_S, LocateError, SEARCH_DEBOUNCE_MS, SEARCH_MIN_CHARS, isRecentPhoto, locateNow, probeLocateDenied, useRealPlaces } from "../../lib/places.ts";
import type { Coords, LocateReason } from "../../lib/places.ts";
import { goBack, goBackTo, goToLibrary, navigate, refreshScreen, rewindThenPush, setBlocker, useLoc } from "../../lib/router.tsx";
import { mapReturn } from "../map/mapReturn.ts";
import type { PlaceView, TimeSource } from "../../lib/types.ts";
import { peekPending } from "../../lib/upload.ts";
import { openPhotoSettings } from "../../lib/photo-pick.ts";
import type { LocationOff } from "../../lib/photoGate.ts";
import { applyResumedState, pickForRecord, rereadAndGo, useBatch } from "../../lib/readBatch.ts";
import { useLocationResume } from "../../lib/photoGate.ts";
import { FailedRows } from "../../ui/FailedRows.tsx";
import { useRemote } from "../../lib/useApi.ts";
import { AFTER_PHOTO, Phrases, Sentences } from "../../ui/Copy.tsx";
import { ClearableField } from "../../ui/ClearableField.tsx";
import { useReceiptSlot } from "./ReceiptSlot.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { LocationNotice } from "../../ui/LocationNotice.tsx";
import { LocationTagNote } from "../../ui/LocationTagNote.tsx";
import { queueResultToast, showUndoneNote } from "../../ui/ResultToast.tsx";
import { EmptyState } from "../../ui/States.tsx";
import { useInit } from "../../ui/lists.tsx";
import { FIT_CHANGE, fitSteps, overflowOf, useFirstFit } from "../../ui/useFirstFit.ts";
import { FAKE_HERE, fakeLocate, flowStore } from "./flow.ts";
import type { Flow } from "./flow.ts";

type Fail = { reason: "offline" | "server" | "rate-limited"; waitSec?: number };
type Init = {
  mode?: "find-place";
  query?: string;
  /** 후보를 어느 위치로 구했나 — 로딩 모양이 갈린다 (픽스처가 응답으로 알린다) */
  basis?: "photo" | "current";
  /** 위치를 카카오로 보내는 칸인가(로딩 중 고지 줄) */
  hasLocation?: boolean;
  /** 위치 없는 새 사진의 불러오기 픽스처 — 실제 흐름은 고른 사진이 준다 */
  takenAt?: string;
  /** 위치를 못 쓰는 모양으로 바로 열기(픽스처 — 이유 4가지) */
  phase?: "locate-denied" | "loading";
  reason?: LocateReason;
  /** 앞 상태 없는 첫 칸인가(누르기 전에 알고 연 모양) */
  first?: boolean;
  /** 지금 위치 길에서 연 식당 찾기(픽스처) */
  fromCurrent?: boolean;
  /** 아래 둘은 캡처 픽스처 — 실제 흐름은 방금 고른 묶음(readBatch)이 준다 (F27 · F28) */
  locationOff?: LocationOff;
  /** 설정에서 허용하고 돌아온 모양 (픽스처) */
  locationAllowed?: boolean;
  /** 다시 고른 사진을 모두 못 읽은 모양 (픽스처) */
  repickFailed?: boolean;
  readFailed?: { failed: { order: number; name: string }[]; retried?: boolean };
  /** 켜는 방법 창에서 아이폰 순서를 먼저 (픽스처 — 실제 흐름은 여는 기기로 정한다) */
  guideIphone?: boolean;
};
type Cand = {
  photo?: string;
  takenAt: string;
  /** 촬영 시각을 사진 속에서 읽었나 — 아니면 「방금 찍은 사진」으로 치지 않는다 */
  takenAtKnown?: boolean;
  /** 이미 있는 방문의 찍은 시각을 믿을 수 없다 — 원장 일시는 날짜만 (pl-06) */
  timeUncertain?: boolean;
  /** 이미 있는 방문의 시각 출처 — 원장 일시의 라벨이 이 값으로 갈린다 (20-17) */
  timeSource?: TimeSource;
  location: string | null;
  basis?: "photo" | "current";
  candidates: PlaceView[];
  currentPlace?: { id: string; name: string; address?: string } | null;
  /** 조회 실패 — 「근처에 없다」가 아니다 */
  error?: Fail;
};
type PlacesRes = { places: PlaceView[]; error?: Fail };

const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;
const k = "screens.register-confirm";
/** 첫 화면 맞춤 ③ — 인화의 사진 높이만 모자란 만큼 줄인다(폭 그대로 · 최소 x16×2). 그래도 모자라면 다음 단계가 칸을 통째로 뺀다 (30-10). 인화가 기울어 있어 높이는 offsetHeight 로 잰다 */
function fitPhoto(frame: HTMLElement, step: number, overflow: () => number = () => overflowOf(frame)) {
  setPhotoHeight(frame, null);
  const slot = frame.querySelector<HTMLElement>(".rc-photo [data-photo-slot]");
  if (!slot || step !== 3) return;
  const min = (parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--seed-dimension-x16")) || 0) * 2;
  setPhotoHeight(frame, `${Math.max(min, Math.floor(slot.offsetHeight - overflow()))}px`);
}
function setPhotoHeight(frame: HTMLElement, height: string | null) {
  const slot = frame.querySelector<HTMLElement>(".rc-photo [data-photo-slot]");
  if (!slot) return;
  if (height === null) delete slot.dataset.fitHeight;
  else slot.dataset.fitHeight = "";
  [slot, ...slot.querySelectorAll<HTMLElement>(".photo-ratio, .seed-aspect-ratio")].forEach((b) => (b.style.height = height ?? ""));
}
/** 첫 화면 맞춤의 넘침 — 사진을 줄이거나 빼는 ③ · ④ 는 위치 태그 안내 높이를 빼고 잰다: 안내 때문에 올린 사진이 줄지 않는다 (31-1) */
const fitOverflow = (frame: HTMLElement, next: number, total: number) => total - (next >= 3 ? noteHeight(frame) : 0);
/** 안내가 더한 높이 — 안전 영역은 빼지 않는다(안내가 없으면 하단 바가 갖던 몫이다) */
function noteHeight(frame: HTMLElement) {
  const note = frame.querySelector<HTMLElement>(".loc-tag");
  const bar = frame.querySelector<HTMLElement>(".bottom-bar");
  return note ? note.offsetHeight - ((bar && parseFloat(getComputedStyle(bar).bottom)) || 0) : 0;
}

/**
 * 첫 줄 걸치기 (31-1 · lt-05) — 안내가 있는 empty-recent 에서, 안내 글 첫 줄이 첫 화면에 온전히 들지 않으면 사진 높이를 더 줄인다.
 * 줄여도 못 걸치면(여유 < 필수) 손대지 않는다. 위치 없음(empty)은 하지 않는다. fitSteps 뒤에 매번 부른다 — fitPhoto 가 높이를 지운다
 */
function peekNote(frame: HTMLElement) {
  if (frame.dataset.firstFit === "empty") return;
  const note = frame.querySelector<HTMLElement>(".loc-tag");
  const text = note?.querySelector<HTMLElement>(".copy");
  const bar = frame.querySelector<HTMLElement>(".bottom-bar");
  const slot = frame.querySelector<HTMLElement>(".rc-photo [data-photo-slot]");
  if (!note || !text || !slot || slot.offsetHeight === 0) return;
  const root = getComputedStyle(document.documentElement);
  const dimension = (name: string) => parseFloat(root.getPropertyValue(name)) || 0;
  const visible = document.documentElement.clientHeight - ((bar && parseFloat(getComputedStyle(bar).bottom)) || 0);
  const top = note.getBoundingClientRect().top - frame.getBoundingClientRect().top;
  const need = top + parseFloat(getComputedStyle(note).paddingTop) + parseFloat(getComputedStyle(text).lineHeight) - visible;
  const room = slot.offsetHeight - dimension("--seed-dimension-x16") * 2;
  if (need <= 0 || room < need) return;
  setPhotoHeight(frame, `${slot.offsetHeight - Math.min(Math.ceil(need + dimension("--seed-dimension-x2")), room)}px`);
}

/** 보이지 않게 놓은 결과 짜임에 첫 화면 맞춤을 건 값을 불러오는 화면에 그대로 옮긴다 (30-10 · fr-r4-03) */
function copyFit(ghost: HTMLElement, frame: HTMLElement) {
  ghost.querySelectorAll("[data-testid]").forEach((n) => n.removeAttribute("data-testid"));
  const over = () => ghost.offsetHeight - document.documentElement.clientHeight;
  fitSteps(ghost, 4, 0, (el, step) => fitPhoto(el, step, () => fitOverflow(el, step, over())), (next) => fitOverflow(ghost, next, over()));
  peekNote(ghost);
  if (ghost.dataset.fit) frame.dataset.fit = ghost.dataset.fit;
  else delete frame.dataset.fit;
  const slot = ghost.querySelector<HTMLElement>(".rc-photo [data-photo-slot]");
  setPhotoHeight(frame, slot && slot.dataset.fitHeight !== undefined ? slot.style.height : null);
}
/** 후보 반경(m) — 이 안에 있는 후보만 「가장 가까워요」를 받는다 */
const NEAR_RADIUS = 50;
const rowId = (i: number) => (i === 0 ? "first" : i === 1 ? "second" : String(i + 1));

/** 남은 시간 글자 — 초 단위 올림, 60초를 넘으면 분 단위 올림 (18-1) */
const waitText = (sec: number) => (sec <= 60 ? t("common.format.duration.seconds", { value: sec }) : t("common.format.duration.minutes", { value: Math.ceil(sec / 60) }));
const addressLabel = (a?: string) => (a ? t(`${k}.default.place-address-label`, { address: a }) : undefined);

export default function RegisterConfirm({ id }: { id?: string }) {
  const init = useInit<Init>("register-confirm");
  const batch = useBatch();
  // 고른 사진(메모리에만 있다)도 방문 번호도 없으면 정할 것이 없다 — 새로고침 · 바깥에 다녀온 뒤 · 저장한 뒤 뒤로 (fr-r4-01).
  // 열 때 한 번만 본다(저장하는 순간에는 같은 화면에서 사진이 비워진다). 실제 기록일 때만 — 캡처 · 예시는 응답이 사진을 준다.
  // 고른 사진을 모두 못 읽은 묶음은 읽지 못함 화면이 받는다
  const real = useRealPlaces();
  const [orphan] = useState(() => !id && real && peekPending().length === 0 && !(batch && batch.failed.length > 0 && batch.failed.length === batch.total));
  useEffect(() => {
    if (!orphan) return;
    // 운영 빌드의 이동은 바로 알린다 — 라우터가 듣기 시작한 뒤에 부른다
    const timer = window.setTimeout(() => void navigate("/home", { replace: true }), 0);
    return () => window.clearTimeout(timer);
  }, [orphan]);
  if (orphan || !init) return null;
  // 고른 사진을 하나도 읽지 못했으면 방문을 만들지 않고 알린다 (flows F28)
  const read = !id ? (init.readFailed ?? (batch && batch.failed.length > 0 && batch.failed.length === batch.total ? { failed: batch.failed, retried: batch.note === "reread" } : null)) : null;
  if (read) return <ReadFailed failed={read.failed} retried={Boolean(read.retried)} repickFailed={batch ? batch.note === "repick" : Boolean(init.repickFailed)} total={batch?.total ?? read.failed.length} />;
  return <Body id={id} init={init} />;
}

const bigBtn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;

/** 다시 고르기 — 새 고르기로 본다 (F28). 같은 화면이면 이력 한 칸을 바꿔 연다 */
const repick = () => void pickForRecord({ replace: true, again: true });

/** 다시 고른 사진을 못 읽었다는 안내 (pc-275 · pc-279) */
function RepickFailedNote({ ns, top }: { ns: "read-failed" | "photo-location-off" | "empty-recent"; top?: string }) {
  return (
    <Callout.Root tone="neutral" role="status" data-testid="repick-failed-again-note" style={{ borderRadius: "var(--seed-radius-r3)", marginTop: top, textAlign: "start" }}>
      <Callout.Content>
        <Callout.Description className="copy">
          <Sentences text={t(`${k}.${ns}.repick-failed-again-note`)} />
        </Callout.Description>
      </Callout.Content>
    </Callout.Root>
  );
}

function ReadFailed({ failed, retried, repickFailed, total }: { failed: { order: number; name: string; file?: File }[]; retried: boolean; repickFailed: boolean; total: number }) {
  const r = `${k}.read-failed`;
  const batch = useBatch();
  const [reading, setReading] = useState(false);
  // 다시 읽기는 같은 파일을 들고 있고 아직 한 번도 실패하지 않았을 때만 (캡처 픽스처는 들고 있는 것으로 본다)
  const canReread = !retried && !repickFailed && (batch ? failed.some((f) => f.file) : true);
  const reread = async () => {
    if (reading) return;
    setReading(true);
    try {
      await rereadAndGo();
    } finally {
      setReading(false);
    }
  };
  return (
    <Frame
      bottom={
        <div className="bottom-bar">
          <VStack gap="x2">
            {canReread ? (
              <ActionButton variant="brandSolid" size="large" loading={reading} className="wrap-btn" data-testid="reread-photo" onClick={() => void reread()} style={bigBtn}>
                {t(`${r}.${reading ? "reread-loading" : "reread-photo"}`)}
              </ActionButton>
            ) : null}
            <ActionButton variant={canReread ? "neutralOutline" : "brandSolid"} size="large" className="wrap-btn" data-testid="repick-photo" onClick={repick} style={bigBtn}>
              {t(`${r}.repick-photo`)}
            </ActionButton>
          </VStack>
        </div>
      }
    >
      <ScreenTopBar variant="plain" title={t(`${r}.nav-title`)} onBack={() => goBack()} />
      <div className="read-failed">
        <div data-testid="no-photo-tile">
          <PhotoSlot width="var(--seed-dimension-x16)" radius="r2" />
        </div>
        <VStack gap="x2" align="center" style={{ paddingTop: "var(--seed-dimension-x6)" }} role="status">
          <Text textStyle="t5Bold" color="fg.neutral" className="copy" data-testid="read-failed-note">
            {t(`${r}.read-failed-note`)}
          </Text>
          <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="read-failed-kept-note">
            {t(`${r}.read-failed-kept-note`)}
          </Text>
        </VStack>
        <div className="read-failed__rows" data-single={total === 1 ? "" : undefined}>
          <FailedRows failed={failed} ns="screens.register-confirm.read-failed" single={total === 1} />
          {repickFailed ? <RepickFailedNote ns="read-failed" top="var(--seed-dimension-x4)" /> : retried ? (
            <Callout.Root tone="neutral" data-testid="read-failed-again-note" style={{ borderRadius: "var(--seed-radius-r3)", marginTop: "var(--seed-dimension-x4)" }}>
              <Callout.Content>
                <Callout.Description className="copy">
                  <Sentences text={t(`${r}.read-failed-again-note`)} />
                </Callout.Description>
              </Callout.Content>
            </Callout.Root>
          ) : null}
        </div>
      </div>
    </Frame>
  );
}

/** 요청 수 제한 중 「다시 시도」 — 기다리는 동안은 서버를 부르지 않고 남은 시간을 새로 쓰고 안내 줄을 다시 강조한다 (pc-102 · pc-107) */
function useRateWait(fail: Fail | null) {
  const until = useRef(0);
  const [shown, setShown] = useState(fail?.waitSec ?? DEFAULT_RATE_WAIT_S);
  const [flash, setFlash] = useState(0);
  useEffect(() => {
    if (fail?.reason === "rate-limited") {
      const s = fail.waitSec ?? DEFAULT_RATE_WAIT_S;
      until.current = Date.now() + s * 1000;
      setShown(s);
      setFlash(0);
    } else until.current = 0;
  }, [fail]);
  /** 남은 초(올림) — 기다림이 없으면 0 */
  const left = () => Math.max(0, Math.ceil((until.current - Date.now()) / 1000));
  /** 눌렀을 때 아직 기다리는 중이면 true — 서버를 부르지 않는다 */
  const hold = () => {
    const l = left();
    if (fail?.reason !== "rate-limited" || l <= 0) return false;
    setShown(l);
    setFlash((n) => n + 1);
    return true;
  };
  return { shown, flash, left, hold };
}

/** 실패 안내 한 블록 — error · find-place-error 가 같은 모양 (문구만 이유로 갈린다) */
function FailBlock({ ns, fail, shown, flash, children }: { ns: "error" | "find-place-error"; fail: Fail; shown: number; flash: number; children?: ReactNode }) {
  const limited = fail.reason === "rate-limited";
  return (
    <Gutter style={{ paddingTop: "var(--seed-dimension-x6)", paddingBottom: "var(--seed-dimension-x6)" }}>
      <VStack gap="x2" align="stretch">
        <Text textStyle="t5Bold" color="fg.neutral" className="copy" data-testid="error-title">
          {t(`${k}.${ns}.error-title`)}
        </Text>
        {/* 화면 읽기: 안내 블록은 늘 서 있는 알림 영역이고, 누를 때마다 안쪽 글자를 새로 써서 값이 같아도 다시 읽게 한다 */}
        <div role="status" aria-live="polite">
          <div key={flash} className={limited ? `rate-note${flash > 0 ? " rate-note--flash" : ""}` : undefined}>
            <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="error-body">
              <Sentences text={limited ? t(`${k}.${ns}.error-body-rate-limited`, { wait: waitText(shown) }) : t(`${k}.${ns}.error-body-${fail.reason}`)} />
            </Text>
          </div>
        </div>
        {children}
      </VStack>
    </Gutter>
  );
}

/** 후보 · 찾기 줄 모양 그대로의 뼈대 — 이름 · 분류 · 주소 세 줄 (18-2) */
function SkeletonRows({ n, label }: { n: number; label: string }) {
  return (
    <VStack role="status" aria-busy="true" aria-label={label} style={{ paddingTop: "var(--seed-dimension-x3)" }}>
      {Array.from({ length: n }, (_, i) => (
        <HStack key={i} gap="x3" align="center" paddingX="spacingX.globalGutter" style={{ minHeight: "var(--seed-dimension-x16)", paddingBlock: "var(--seed-dimension-x3)" }}>
          <Skeleton width="x14" height="x7" radius="8" />
          <VStack gap="x1" flexGrow={1}>
            <Skeleton width="calc(var(--seed-dimension-x16) * 3)" height="x4" radius="8" />
            <Skeleton width="calc(var(--seed-dimension-x16) * 1.5)" height="x3" radius="8" />
            <Skeleton width="calc(var(--seed-dimension-x16) * 2.5)" height="x3" radius="8" />
          </VStack>
          <Skeleton width="x12" height="x4" radius="8" />
        </HStack>
      ))}
    </VStack>
  );
}

function Body({ id, init }: { id?: string; init: Init }) {
  const loc = useLoc();
  const params = new URLSearchParams(loc.search);
  // 식당 찾기를 열면 주소 ?mode=find-place 로 이력 한 칸을 쌓는다 — 브라우저·제스처 뒤로 가기가 후보 목록으로 돌아온다 (Q-045)
  // 지금 위치로 찾기를 누르면 ?mode=current-location 한 칸을 쌓고, 그 안의 상태 바뀜(위치 구하는 중 · 후보 · 못 씀 · 실패 · 다시 시도)은 칸을 늘리지 않는다 (pc-105)
  const inCurrent = params.get("mode") === "current-location";
  const [query, setQuery] = useState(init.query ?? "");
  const [pending, setPending] = useState<string | null>(null);
  const [cur, setCurState] = useState<Flow | null>(() => (inCurrent ? flowStore.cur : null));
  const setCur = (f: Flow | null) => {
    flowStore.cur = f;
    setCurState(f);
  };
  const [retryN, setRetryN] = useState(0);
  const [curRetry, setCurRetry] = useState(0);
  const openedAt = useRef(Date.now());

  // 지도 「지도에 없는 식당」 시트에서 연 식당 단위 길 — 그 식당의 방문 모두를 한 번에 옮긴다 (F7-f · pc-109). 좌표 없는 식당은 고르기 줄로 내지 않는다 (pc-116)
  const moveAll = params.get("moveAll");
  const moveN = Number(params.get("n") ?? 0);
  const moveQs = moveAll ? `&moveAll=${encodeURIComponent(moveAll)}&n=${moveN}` : "";
  const baseUrl = `/api/candidates${id ? `?visitId=${encodeURIComponent(id)}${moveAll ? "&scope=place" : ""}` : ""}`;
  const cand = useRemote<Cand>(`${baseUrl}${retryN ? `${id ? "&" : "?"}r=${retryN}` : ""}`);
  const data = cand.status === "ready" ? cand.data : null;
  const curUrl = inCurrent && cur?.phase === "ready" ? `/api/candidates?src=current&lat=${cur.at.lat}&lng=${cur.at.lng}${curRetry ? `&r=${curRetry}` : ""}` : null;
  const curRes = useRemote<Cand>(curUrl);

  // 개발 서버의 ?state= 시나리오(위치 없음 · 근처 0곳 · 지금 식당만)는 등록 길 안의 다음 칸으로 이어 넘긴다 — 앞 화면과 다른 데이터가 끼지 않게 (rv-r2-33)
  const carried = import.meta.env.DEV ? new URLSearchParams(loc.search).get("state") : null;
  const carry = carried ? `&state=${encodeURIComponent(carried)}` : "";
  const base = loc.screen === "register-confirm" && id ? `/register-confirm/${id}` : "/register-confirm";
  const openFind = (fromCurrent = false) => void navigate(`${base}?mode=find-place${fromCurrent ? "&from=current" : ""}${moveQs}${carry}`);

  // 위치 구하기 — 허용 물음에 15초 · 허용 뒤 10초, 25초 안에 반드시 끝난다 (pc-100). 이 칸을 벗어나면 진행 중이던 요청은 버린다 (pc-99)
  const locating = cur?.phase === "locating" ? cur.n : 0;
  useEffect(() => {
    if (!inCurrent || locating === 0) return;
    let alive = true;
    void (async () => {
      try {
        const at = useRealPlaces() ? await locateNow() : await fakeLocate();
        if (!alive) return;
        flowStore.at = at;
        setCur({ phase: "ready", at });
      } catch (e) {
        if (alive) setCur({ phase: "denied", reason: e instanceof LocateError ? e.reason : "timeout" });
      }
    })();
    return () => {
      alive = false;
    };
  }, [inCurrent, locating]);
  // 새로 고침으로 지금 위치 길의 칸만 남았으면(진행 정보가 없다) 앞 칸(사진 위치 없음 모양)으로 바꿔 연다
  useEffect(() => {
    if (inCurrent && !flowStore.cur) void navigate(`${base}${carried ? `?state=${encodeURIComponent(carried)}` : ""}`, { replace: true });
  }, []);
  /** 「지금 위치로 찾기」 — 이력 한 칸을 쌓고 그 칸 안에서 진행한다 */
  const startCurrent = () => {
    flowStore.n += 1;
    flowStore.at = null;
    flowStore.cur = { phase: "locating", n: flowStore.n };
    void navigate(`${base}?mode=current-location${moveQs}${carry}`);
  };
  const retryLocate = () => {
    if (!inCurrent) return startCurrent();
    flowStore.n += 1;
    flowStore.at = null;
    setCur({ phase: "locating", n: flowStore.n });
  };

  const noLocPhoto = !id && data !== null && data.location === null && data.basis !== "current";
  // 위치 없는 새 사진은 결과가 오기 전에도 위치 없는 갈래임을 안다 — 불러오는 동안의 일시 칸 · 사진 칸을 결과와 같게 놓는다 (30-10)
  const real = useRealPlaces();
  const [shot] = useState(() => peekPending()[0] ?? null);
  const ahead: Cand | null =
    id || inCurrent || data !== null
      ? null
      : real
        ? shot && !shot.gps
          ? { takenAt: shot.takenAt, takenAtKnown: shot.takenAtKnown, location: null, candidates: [] }
          : null
        : init.hasLocation === false && init.takenAt
          ? { takenAt: init.takenAt, takenAtKnown: true, location: null, candidates: [] }
          : null;
  const aheadRecent = ahead !== null && isRecentPhoto(ahead.takenAt, ahead.takenAtKnown, openedAt.current);
  const recent = noLocPhoto && isRecentPhoto(data.takenAt, data.takenAtKnown, openedAt.current);
  // 앱에서 위치 읽기를 허용하지 않고 고른 새 사진 — 원인을 「위치 없는 사진」으로 단정하지 않는다 (F27)
  const batch = useBatch();
  const locationOff: LocationOff | null = noLocPhoto || ahead ? (init.locationOff ?? batch?.locationOff ?? null) : null;
  // 휴대폰 설정에서 허용하고 돌아온 모양 — 이 사진은 다시 골라야 위치를 읽는다 (F27)
  const allowed = Boolean(locationOff) && (batch ? batch.allow !== null : Boolean(init.locationAllowed));
  const repickFailed = batch ? batch.note === "repick" : Boolean(init.repickFailed);
  useLocationResume(noLocPhoto && Boolean(locationOff), applyResumedState);
  const repickWithLocation = () => void pickForRecord({ explicit: true, replace: true, keepOnFail: true, before: () => setBlocker(null) });
  // 누르기 전에 위치를 못 쓴다고 알 수 있는가 — 막힌 적 · 차단 · 미지원 (pc-101). 실제 기록 모드에서만 브라우저에 묻는다
  const [known, setKnown] = useState<"blocked" | "unsupported" | null | undefined>(undefined);
  useEffect(() => {
    if (!(recent || aheadRecent) || init.phase) return;
    let alive = true;
    void (useRealPlaces() ? probeLocateDenied() : Promise.resolve(null)).then((r) => {
      if (alive) setKnown(r);
    });
    return () => {
      alive = false;
    };
  }, [recent || aheadRecent, init.phase]);

  // 위치를 모르는 기존 방문의 「식당 정하기」는 거리순 후보를 거치지 않고 바로 식당 찾기 (Q-017)
  const finding = init.mode === "find-place" || params.get("mode") === "find-place" || (Boolean(id) && data !== null && data.location === null);

  // 새 사진: 등록 확인 화면 전체를 벗어날 때 식당 빈 방문으로 남긴다 (F2-b · Q-019) — 앞 상태(후보 · 위치 없음 · 후보 0곳 · 조회 실패)에서만. 식당 찾기 · 지금 위치 길에서는 한 단계 앞으로만 간다 (pc-43 · pc-99)
  const leaving = useRef(false);
  const leaveUnmatched = async () => {
    if (leaving.current) return;
    leaving.current = true;
    setBlocker(null);
    const made = await api<{ id: string; firstSave?: boolean }>("/api/visits", { method: "POST", body: { placeId: null } });
    firstSave.visitId = made.firstSave ? made.id : null;
    queueResultToast({
      message: t(`${k}.default.left-unmatched-toast`),
      bar: true,
      undo: async () => {
        await api(`/api/visits/${made.id}`, { method: "DELETE" });
        goToLibrary();
        showUndoneNote();
      },
    });
    void navigate(`/visit-detail/${made.id}`, { replace: true });
  };
  const loadedFirst = data !== null || cand.status === "failed";
  // 앞 상태가 없는 첫 칸인가 — 위치가 있는 후보 · 위치 없음 · 조회 실패 · 누르기 전에 알고 연 위치 못 씀
  const guard = !id && loadedFirst && !finding && !inCurrent && data?.basis !== "current" && (init.phase !== "locate-denied" || init.first !== false) && !(recent && known === undefined);
  const latestLeave = useRef(leaveUnmatched);
  latestLeave.current = leaveUnmatched;
  useEffect(() => {
    if (!guard) return;
    setBlocker(() => void latestLeave.current());
    return () => setBlocker(null);
  }, [guard]);

  // 한 줄을 누르는 것이 곧 확정 — 별도 확인 버튼 없음 (탭 1회). 요청 중 다른 행 누름은 무시
  const pick = async (p: PlaceView) => {
    if (pending) return;
    const placeId = p.id;
    setPending(placeId);
    setBlocker(null);
    // 카카오 장소면 번호 · 이름 · 분류 · 주소 · 좌표를 식당 기록에 담는다(같은 번호는 하나로 묶인다)
    const kakao = p.kakao ? { kakao: { ...p.kakao, name: p.name, category: p.category } } : {};
    if (id && moveAll) {
      // 그 식당의 방문 모두를 고른 식당으로 한 번에 — 방문 상세를 거치지 않고 지도로 되감아 돌아가 그 핀을 보여 준다 (pc-113). 되돌리기는 n건을 함께 되돌린다 (pc-117)
      const res = await api<{ moved: string[]; count: number }>(`/api/places/${encodeURIComponent(moveAll)}/move`, { method: "POST", body: { to: placeId, ...kakao } });
      mapReturn.reopenUnplaced = false;
      mapReturn.focusId = placeId;
      queueResultToast({
        message: t("screens.map.default.place-moved-toast", { n: res.count }),
        bar: true,
        undo: async () => {
          await api("/api/places/move-back", { method: "POST", body: { ids: res.moved, placeId: moveAll } });
          refreshScreen();
        },
      });
      goBackTo((l) => l.screen === "map", "/map");
      return;
    }
    if (id) {
      // 이미 있는 방문의 식당을 정하거나 바꾼다 — 같은 방문 상세로 돌아가 토스트를 세운다 (되돌리기 = 이전 식당)
      const before = await api<{ visit: { placeId: string | null; auto?: boolean } }>(`/api/visits/${id}`);
      const prev = before.visit.placeId;
      // 같은 식당을 고르면 바꾸지 않는다 — 기록 변경 없음 · 토스트 없음, 방문 상세로 돌아간다 (13-15 · rv-q77)
      if (prev === placeId) {
        goBackTo((l) => l.screen === "visit-detail" && l.id === id, `/visit-detail/${id}`);
        return;
      }
      await api(`/api/visits/${id}`, { method: "PATCH", body: { placeId, ...kakao } });
      queueResultToast({
        message: t(prev ? "screens.visit-detail.default.place-changed-toast" : "screens.visit-detail.default.place-decided-toast"),
        bar: true,
        undo: async () => {
          await api(`/api/visits/${id}`, { method: "PATCH", body: { placeId: prev, auto: before.visit.auto ?? false } });
          void navigate(`/visit-detail/${id}`, { replace: true });
          refreshScreen();
        },
      });
      // 방문 상세를 거쳐 왔으면 그 칸으로 돌아가고(방문 상세가 두 칸 남지 않는다), 거치지 않았으면(근처 · 기록함 직행) 방문 상세로 replace (pc-47)
      goBackTo((l) => l.screen === "visit-detail" && l.id === id, `/visit-detail/${id}`);
    } else {
      const made = await api<{ id: string; firstSave?: boolean }>("/api/visits", { method: "POST", body: { placeId, ...kakao } });
      // 이 브라우저의 첫 기록이면 방문 상세가 저장 위치 안내를 한 번 보인다
      firstSave.visitId = made.firstSave ? made.id : null;
      // 한 장 저장 뒤 상세에서 도장이 처음 보일 때 작은 쿵 한 번 (26-5)
      addVisitMarks([made.id]);
      queueResultToast({
        message: t(`${k}.default.place-set-toast`, { place: p.name }),
        bar: true,
        undo: async () => {
          await api(`/api/visits/${made.id}`, { method: "DELETE" });
          goToLibrary();
          showUndoneNote();
        },
      });
      void navigate(`/visit-detail/${made.id}`, { replace: true });
    }
  };

  // 첫 화면 맞춤 (30-10) — 훅은 이른 return 앞에 두고, 어느 갈래인지는 틀에 붙인 표시로 안다
  useFirstFit({
    enabled: (frame) => frame.hasAttribute("data-first-fit"),
    frame: () => document.querySelector<HTMLElement>(".rc-frame:not(.rc-ghost .rc-frame)"),
    steps: 4,
    // 위치 없음(empty)은 그림 · 간격까지만 — 사진은 줄이지 않는다 (31-1)
    limit: (frame) => (frame.dataset.firstFit === "empty" ? 2 : 4),
    overflow: (frame, next) => fitOverflow(frame, next, overflowOf(frame)),
    apply: (frame, step) => fitPhoto(frame, step, () => fitOverflow(frame, step, overflowOf(frame))),
    after: peekNote,
  });
  // ── 어떤 모양인가 (응답 · 지금 위치 진행 · 브라우저 사정으로 정한다) ──
  const basis: "photo" | "current" = inCurrent ? "current" : (data?.basis ?? init.basis ?? "photo");
  let deniedReason: LocateReason | null = null;
  let list: Cand | null = null;
  let kind: "photo-only" | "loading" | "empty-recent" | "empty" | "photo-location-off" | "locate-denied" | "error" | "no-candidates" | "change-no-others" | "default" = "loading";
  let fail: Fail | null = null;

  if (inCurrent) {
    if (!cur) kind = "photo-only";
    else if (cur.phase === "locating") kind = "loading";
    else if (cur.phase === "denied") {
      kind = "locate-denied";
      deniedReason = cur.reason;
    } else if (curRes.status === "loading") kind = "loading";
    else if (curRes.status === "ready") {
      list = curRes.data;
      if (list.error) {
        kind = "error";
        fail = list.error;
      } else kind = list.candidates.length === 0 ? "no-candidates" : "default";
    } else {
      kind = "error";
      fail = { reason: "server" };
    }
  } else if (init.phase === "locate-denied") {
    kind = "locate-denied";
    deniedReason = init.reason ?? "blocked";
  } else if (init.phase === "loading" || cand.status === "loading") kind = "loading";
  else if (cand.status === "failed") {
    kind = "error";
    fail = { reason: "server" };
  } else if (data) {
    list = data;
    if (data.error) {
      kind = "error";
      fail = data.error;
    } else if (data.location === null && data.basis !== "current") {
      if (recent) {
        if (known === undefined) kind = "photo-only";
        else if (known) {
          kind = "locate-denied";
          deniedReason = known;
        } else kind = "empty-recent";
      } else kind = locationOff ? "photo-location-off" : "empty";
    } else if (data.candidates.length === 0) kind = Boolean(id) && Boolean(data.currentPlace) ? "change-no-others" : "no-candidates";
    else kind = "default";
  }

  // 지금 식당만 남은 바꾸기 길 (pc-54) — 지금 식당 줄 아래 안내 한 줄 + 하단 「다른 식당 찾기」
  const noOthers = kind === "change-no-others";
  // 50m 안 후보가 하나도 없지만 조금 먼 후보는 있는 길 — 거리는 줄마다 두고 「가장 가까워요」는 빼며 찾기 줄이 「이름으로 찾기」가 된다 (rv-r2-34)
  const farOnly = kind === "default" && list !== null && list.candidates.every((c) => (c.distance ?? 0) > NEAR_RADIUS);
  // 뒤로: 지금 위치 길 · 앞 상태가 있는 칸은 한 단계 앞으로, 첫 칸은 화면을 벗어나며 식당 빈 방문이 남는다
  const onBack = () => (id || inCurrent || !guard ? goBack() : void leaveUnmatched());
  // 식당 바꾸기 길 — 방문 id 가 있고 그 방문에 식당이 이미 있다 (13-15)
  const changing = Boolean(id) && Boolean(data?.currentPlace);
  const current = basis === "current";
  const hasLocHere = kind === "loading" ? (inCurrent ? true : (init.hasLocation ?? (!id && Boolean(peekPending()[0]?.gps)))) : true;

  // 결과를 모르는 동안의 사진 칸은 처음 보이는 프레임부터 결과의 높이 또는 생략 (30-10 · fr-r4-03).
  // 위치 없는 새 사진만 — 위치 있는 사진의 불러오기는 맞춤이 없다. 방금 찍은 사진이 아니면 결과도 사진을 줄이지 않는다
  const waiting = !finding && (kind === "loading" || kind === "photo-only") && !inCurrent && (ahead !== null || noLocPhoto) && (recent || aheadRecent);
  const showGhost = waiting && known === null;
  /** 지금 짜는 짜임 — 재는 틀은 위치 없는 새 사진의 결과를 짠다 */
  const shape = showGhost ? "empty-recent" : kind;
  const ghost = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const frame = document.querySelector<HTMLElement>(".rc-frame");
    if (!frame) return;
    delete frame.dataset.photoWait;
    if (!waiting) return;
    // 위치를 못 쓰는지 알기 전에는 사진 칸을 보이지 않는다
    if (known === undefined) frame.dataset.photoWait = "";
    if (!showGhost) return;
    const run = () => {
      const measured = ghost.current?.firstElementChild as HTMLElement | null;
      if (!measured) return;
      if (document.fonts.status === "loaded") delete frame.dataset.photoWait;
      else frame.dataset.photoWait = "";
      copyFit(measured, frame);
    };
    run();
    window.addEventListener("resize", run);
    window.addEventListener(FIT_CHANGE, run);
    let alive = true;
    void document.fonts.ready.then(() => alive && run());
    return () => {
      alive = false;
      window.removeEventListener("resize", run);
      window.removeEventListener(FIT_CHANGE, run);
    };
  });

  if (finding) {
    const fromCurrent = params.get("from") === "current" || init.fromCurrent === true;
    const origin: Coords | null = fromCurrent ? (flowStore.at ?? FAKE_HERE) : null;
    return <FindPlace visitId={id} query={query} setQuery={setQuery} data={data} pick={pick} pending={pending} onBack={() => goBack()} origin={origin} moveAll={moveAll} moveN={moveN} />;
  }

  const searchPlace = (primary: boolean, from: boolean) => (
    <ActionButton variant={primary ? "brandSolid" : "neutralOutline"} size={primary ? "large" : "medium"} className={primary ? undefined : "wrap-btn wrap-btn--medium"} data-testid="search-place" onClick={() => openFind(from)} style={btn}>
      {t(`${k}.${shape === "locate-denied" ? "locate-denied" : shape === "empty-recent" ? "empty-recent" : shape === "empty" ? "empty" : "no-candidates"}.search-place`)}
    </ActionButton>
  );

  let bottom: ReactNode;
  if (noOthers)
    bottom = (
      <div className="bottom-bar">
        <ActionButton variant="brandSolid" size="large" data-testid="search-place" onClick={() => openFind()} style={btn}>
          {t(`${k}.default.find-other-button`)}
        </ActionButton>
      </div>
    );
  else if (kind === "loading" && current)
    bottom = (
      <div className="bottom-bar">
        <ActionButton
          variant="neutralOutline"
          size="large"
          data-testid="search-place"
          // 기다리다 그만두려는 사람이 사진 흐름을 잃지 않게 — 요청을 버리고 지금 위치 칸을 되감은 뒤 이름 찾기를 쌓는다 (pc-100)
          onClick={() => rewindThenPush(1, `${base}?mode=find-place${moveQs}${carry}`)}
          style={btn}
        >
          {t(`${k}.loading.search-place`)}
        </ActionButton>
      </div>
    );
  else if (kind === "locate-denied")
    bottom = (
      <div className="bottom-bar">
        <VStack gap="x2">
          {searchPlace(true, false)}
          {deniedReason === "dismissed" || deniedReason === "timeout" ? (
            <ActionButton variant="neutralOutline" size="medium" className="wrap-btn wrap-btn--medium" data-testid="retry-locate" onClick={retryLocate} style={btn}>
              {t(`${k}.locate-denied.retry-locate`)}
            </ActionButton>
          ) : null}
        </VStack>
      </div>
    );

  const offNs = shape === "empty-recent" ? "empty-recent" : "photo-location-off";
  const settingsOrRepick = (size: "large" | "medium", variant: "neutralOutline" | "ghost") => {
    const cls = size === "large" ? "wrap-btn" : "wrap-btn wrap-btn--medium";
    return locationOff === "blocked" && !allowed ? (
      <ActionButton variant={variant} size={size} className={cls} data-testid="open-location-settings" data-hit="x12" onClick={() => void openPhotoSettings()} style={bigBtn}>
        {t(`${k}.${offNs}.open-location-settings`)}
      </ActionButton>
    ) : (
      <ActionButton variant={variant} size={size} className={cls} data-testid="repick-with-location" data-hit="x12" onClick={repickWithLocation} style={bigBtn}>
        <Phrases text={t(`${k}.${offNs}.${allowed ? "repick-after-allow" : "repick-with-location"}`)} />
      </ActionButton>
    );
  };
  const blockedNote = (ns: "photo-location-off" | "empty-recent") =>
    locationOff === "blocked" && !allowed ? (
      <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy center-text" data-testid="blocked-note">
        <Phrases text={t(`${k}.${ns}.blocked-note`)} />
      </Text>
    ) : null;

  if (kind === "photo-location-off")
    bottom = (
      <div className="bottom-bar">
        <VStack gap="x2">
          {blockedNote("photo-location-off")}
          <ActionButton variant="brandSolid" size="large" className="wrap-btn" data-testid="search-place" onClick={() => openFind(false)} style={btn}>
            {t(`${k}.photo-location-off.search-place`)}
          </ActionButton>
          {settingsOrRepick("large", "neutralOutline")}
        </VStack>
      </div>
    );

  const tagNote = (state: "empty" | "empty-recent") => <LocationTagNote ns={`${k}.${state}`} align="center" finishFirst iphoneFirst={init.guideIphone || undefined} />;
  const emptyRecent =
    kind === "empty-recent" || showGhost ? (
        <EmptyState
          art="no-location"
          image="illustrations/no-location-a.svg"
          noArt={Boolean(locationOff)}
          title={t(`${k}.empty-recent.${locationOff ? "empty-title-location-off" : "empty-title"}`)}
          body={t(`${k}.empty-recent.${allowed ? "location-allowed-note" : locationOff ? "empty-body-location-off" : "empty-body"}`)}
          bodyTid={allowed ? "location-allowed-note" : "empty-body"}
          extra={locationOff && repickFailed ? <RepickFailedNote ns="empty-recent" /> : undefined}
          action={
            <VStack gap="x2" align="stretch">
              {locationOff ? blockedNote("empty-recent") : null}
              <ActionButton variant="brandSolid" size="large" data-testid="use-current-location" onClick={startCurrent} style={btn}>
                {t(`${k}.empty-recent.use-current-location`)}
              </ActionButton>
            </VStack>
          }
          secondary={
            locationOff ? (
              <VStack gap="x2" align="stretch">
                {searchPlace(false, false)}
                {settingsOrRepick("medium", "ghost")}
              </VStack>
            ) : (
              searchPlace(false, false)
            )
          }
          notice={<LocationNotice boxed bare />}
          compact
          bodyPhrases
          // 위치 읽기를 허용하지 않은 모양은 권한 안내가 까닭을 말한다 — 한 화면에 까닭 안내는 하나 (F29-a)
          after={locationOff ? undefined : tagNote("empty-recent")}
        />
    ) : null;
  const title = changing ? t(`${k}.default.${moveAll ? "pick-place-title" : "change-place-title"}`) : t(`${k}.${kind === "photo-only" ? "default" : kind === "change-no-others" ? "default" : kind}.nav-title`);

  return (
    <>
    <Frame bottom={bottom} className="rc-frame" firstFit={kind === "empty" ? "empty" : kind === "empty-recent" || kind === "no-candidates"}>
      <ScreenTopBar variant="plain" title={title} onBack={onBack} />
      <PhotoBlock data={data ?? ahead} />

      {kind === "loading" ? (
        // 로딩에서도 올린 사진과 일시 칸은 그대로, 후보 행 모양(거리 열 · 상호 이름 · 분류 · 주소 · 지난 방문 열)만 뼈대 (13-7 · 18-2)
        <>
          {current ? (
            <Gutter style={{ paddingTop: "var(--seed-dimension-x3)", paddingBottom: "var(--seed-dimension-x1)" }}>
              <Skeleton width="calc(var(--seed-dimension-x16) * 2)" height="x4" radius="8" />
            </Gutter>
          ) : null}
          {hasLocHere ? <LocationNotice line={current} /> : null}
          <SkeletonRows n={3} label={t(`${k}.loading.loading-text`)} />
          <Gutter style={{ paddingTop: "var(--seed-dimension-x3)" }}>
            <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="loading-text">
              {t(`${k}.loading.loading-text`)}
            </Text>
          </Gutter>
        </>
      ) : null}

      {kind === "photo-location-off" ? (
        <VStack gap="x2" align="center" data-testid="photo-location-note" style={{ padding: "var(--seed-dimension-x6) var(--seed-dimension-spacing-x-global-gutter)", textAlign: "center" }}>
          <Text textStyle="t5Bold" color="fg.neutral" className="copy" data-testid="empty-title">
            {t(`${k}.photo-location-off.empty-title`)}
          </Text>
          <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid={allowed ? "location-allowed-note" : "empty-body"}>
            <Sentences text={t(`${k}.photo-location-off.${allowed ? "location-allowed-note" : "empty-body"}`)} />
          </Text>
          {repickFailed ? <RepickFailedNote ns="photo-location-off" top="var(--seed-dimension-x2)" /> : null}
        </VStack>
      ) : null}

      {kind === "empty-recent" ? emptyRecent : null}

      {kind === "empty" ? (
        <EmptyState
          art="no-location"
          image="illustrations/register-confirm-empty-pin-spot-magnifier.svg"
          title={t(`${k}.empty.empty-title`)}
          body={t(`${k}.empty.empty-body`)}
          action={searchPlace(true, false)}
          after={tagNote("empty")}
        />
      ) : null}

      {kind === "no-candidates" ? (
        <>
          <LocationNotice />
          <EmptyState
            art="no-location"
            image="illustrations/register-confirm-no-candidates-pinless-radius.svg"
            title={t(`${k}.no-candidates.${current ? "empty-title-current-location" : "empty-title"}`)}
            body={t(`${k}.no-candidates.empty-body`)}
            action={searchPlace(true, current)}
            compact
          />
        </>
      ) : null}

      {kind === "locate-denied" && deniedReason ? (
        // 위치를 보내지 않았으므로 고지 없음 · 그림 없음 — 이유 한 줄과 막다른 길 없는 주 행동
        <Gutter style={{ paddingTop: "var(--seed-dimension-x6)" }}>
          <VStack gap="x2" align="stretch">
            <Text textStyle="t5Bold" color="fg.neutral" className="copy" data-testid="denied-title">
              {t(`${k}.locate-denied.denied-title-${deniedReason}`)}
            </Text>
            <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="denied-body">
              {t(`${k}.locate-denied.denied-body-${deniedReason}`)}
            </Text>
          </VStack>
        </Gutter>
      ) : null}

      {kind === "error" && fail ? (
        <ErrorView fail={fail} onRetry={() => (inCurrent ? setCurRetry((n) => n + 1) : setRetryN((n) => n + 1))} />
      ) : null}

      {list && (kind === "default" || kind === "change-no-others") ? (
        <>
          {!current && !changing ? <LocationNotice /> : null}
          <VStack gap="x1" paddingX="spacingX.globalGutter" style={{ paddingTop: "var(--seed-dimension-x4)", paddingBottom: "var(--seed-dimension-x2)" }}>
            <Text textStyle="t7Bold" color="fg.neutral" className="copy" data-testid={changing ? "question-change-place" : "question"}>
              {changing ? t(`${k}.default.${moveAll ? "pick-place-question" : "change-place-question"}`) : <Phrases text={t(`${k}.default.question`)} at={AFTER_PHOTO} />}
            </Text>
            {noOthers ? null : (
              <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy">
                {t(`${k}.default.hint`)}
              </Text>
            )}
          </VStack>
          {changing && list.currentPlace ? (
            // 지금 식당 줄 — 읽기 줄(› · 눌림 면 · 테두리 없음). 위아래 x3, 아래 구분선 하나로 후보와 갈린다 (13-15)
            <>
              <VStack gap="x1" paddingX="spacingX.globalGutter" data-testid="current-place-row" style={{ paddingBlock: "var(--seed-dimension-x3)" }}>
                <HStack align="center" justify="space-between" gap="x3">
                  <Text textStyle="t5Bold" color="fg.neutral" maxLines={2} className="copy" data-testid="current-place-name">
                    {list.currentPlace.name}
                  </Text>
                  <Badge variant="weak" tone="neutral" size="medium" className="nowrap">
                    {t(`${k}.default.current-place-badge`)}
                  </Badge>
                </HStack>
                {list.currentPlace.address ? (
                  <Text textStyle="t3Regular" color="fg.neutralMuted" aria-label={addressLabel(list.currentPlace.address)} data-testid="place-address" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                    {list.currentPlace.address}
                  </Text>
                ) : null}
              </VStack>
              <div style={{ borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" }} />
            </>
          ) : (
            <div style={{ borderTop: "1px solid var(--seed-color-fg-neutral)" }} />
          )}
          {changing ? <LocationNotice /> : null}
          {moveAll && moveN >= 2 ? <MoveAllNote text={t(`${k}.${noOthers ? "change-no-others" : "default"}.move-all-note`, { n: moveN })} /> : null}
          {current ? (
            // 지금 위치 길 — 목록 머리 기준 줄(읽기 줄)과 그 아래 줄형 고지 (pc-97 · pc-106). 「가장 가까워요」 · 「이 사진은 …에서」 없음
            <>
              <Gutter style={{ paddingTop: "var(--seed-dimension-x3)", paddingBottom: "var(--seed-dimension-x1)" }}>
                <Text textStyle="t4Bold" color="fg.neutral" className="copy" data-testid="current-location-basis">
                  {t(`${k}.default.current-location-basis`)}
                </Text>
              </Gutter>
              <LocationNotice line />
            </>
          ) : null}
          {noOthers ? (
            <Gutter style={{ paddingTop: "var(--seed-dimension-x3)" }}>
              <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="change-no-others-note">
                {t(`${k}.change-no-others.change-no-others-note`)}
              </Text>
            </Gutter>
          ) : null}
          <VStack>
            {list.candidates.map((c, i) => (
              <CandidateRow
                key={c.id}
                testId={`candidate-row-${rowId(i)}`}
                name={c.name}
                category={c.category}
                address={c.address}
                addressLabel={addressLabel(c.address)}
                distance={c.distance !== undefined ? fmtDistance(c.distance) : undefined}
                visitsLabel={c.visits > 0 ? t(`${k}.default.candidate-visits`, { n: c.visits }) : undefined}
                visitsNone={c.visits > 0 ? undefined : t(`${k}.default.candidate-no-visits`)}
                nearest={!current && i === 0 && c.distance !== undefined && c.distance <= NEAR_RADIUS}
                nearestLabel={t(`${k}.default.candidate-nearest`)}
                busy={pending === c.id}
                locked={pending !== null}
                onPress={() => void pick(c)}
              />
            ))}
          </VStack>
          {noOthers ? null : (
            <Gutter style={{ paddingTop: "var(--seed-dimension-x3)", paddingBottom: "calc(var(--seed-dimension-x6) + var(--seed-safe-area-bottom, 0px))" }}>
              <ActionButton variant="neutralOutline" size="medium" className="wrap-btn wrap-btn--medium" data-testid="find-other-button" onClick={() => openFind(current)} style={btn}>
                <PrefixIcon svg={svgs.search} />
                {t(`${k}.default.${farOnly ? "find-by-name" : "find-other-button"}`)}
              </ActionButton>
            </Gutter>
          )}
        </>
      ) : null}
    </Frame>
      {showGhost ? (
        <div ref={ghost} className="rc-ghost" aria-hidden inert>
          <Frame className="rc-frame" firstFit>
            <ScreenTopBar variant="plain" title={t(`${k}.empty-recent.nav-title`)} onBack={onBack} />
            <PhotoBlock data={ahead ?? data} />
            {emptyRecent}
          </Frame>
        </div>
      ) : null}
    </>
  );
}

/** error — 후보 조회가 실패한 모양. 「식당이 없다」가 아니라 「불러오지 못했다」 (pc-99 · pc-102 · pc-107) */
function ErrorView({ fail, onRetry }: { fail: Fail; onRetry: () => void }) {
  const rate = useRateWait(fail);
  return (
    <>
      <LocationNotice />
      <FailBlock ns="error" fail={fail} shown={rate.shown} flash={rate.flash}>
        <LeaveKeepsNote />
      </FailBlock>
      <RetryBar ns="error" onPress={() => (rate.hold() ? undefined : onRetry())} />
    </>
  );
}

/** 나가기 안내 — error · find-place-error 같은 자리(error-body 아래 x3) · 같은 크기 · 같은 문장 (18-3 ④) */
function LeaveKeepsNote() {
  return (
    <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" style={{ marginTop: "var(--seed-dimension-x1)" }} data-testid="leave-keeps-note">
      {t(`${k}.error.leave-keeps-note`)}
    </Text>
  );
}

/** 하단 바 「다시 시도」 — 요청 수 제한 중에도 막지 않는다 (18-3 ⑧) */
function RetryBar({ ns, onPress }: { ns: "error" | "find-place-error"; onPress: () => void }) {
  return (
    <div className="bottom-bar">
      <ActionButton variant="brandSolid" size="large" data-testid="retry-place-search" onClick={onPress} style={btn}>
        {t(`${k}.${ns}.retry-place-search`)}
      </ActionButton>
    </div>
  );
}

/** 괘선 종이 위에 붙인 인화 + 일시·위치 원장 칸 (날짜는 원장 칸 한 곳에서만 — Q-030) */
function PhotoBlock({ data }: { data: Cand | null }) {
  // 찍은 시각을 믿을 수 없는 사진은 원장 일시도 날짜만 — 「촬영」 없음 · 시 · 분 없음 (pl-06 · 19-11)
  const dateOnly = data !== null && (data.takenAtKnown === false || data.timeUncertain === true || data.timeSource === "unknown");
  // 시각 출처별 원장 일시 (20-17): photo = 「… 촬영」 그대로 · receipt = 시각 뒤 「결제」 · manual = 라벨 없이 날짜 · 시 · 분
  const bySource = data?.timeSource === "receipt" || data?.timeSource === "manual";
  const kd = `${k}.default`;
  return (
    <>
      <div className="ruled rc-photo" style={{ paddingInline: "var(--seed-dimension-spacing-x-global-gutter)", paddingBlock: "var(--seed-dimension-x3)" }}>
        <PhotoSlot frame="print" src={data?.photo} ratio="3/2" radius="r1" alt={""} responsive testId="uploaded-photo" />
      </div>
      {data ? (
        <Gutter className="rc-ledger" style={{ paddingTop: "var(--seed-dimension-x3)" }}>
          <Box style={{ border: "1px solid var(--seed-color-fg-neutral)", borderRadius: "var(--seed-radius-r1)", overflow: "hidden" }}>
            <Ledger label={t(`${kd}.label-datetime`)} icon={svgs.clock} text={dateOnly ? t(`${kd}.photo-meta-date-only`, { date: fmtLongDate(data.takenAt) }) : bySource ? fmtDateTimeBy(data.takenAt, data.timeSource) : t(`${kd}.photo-meta`, { date: fmtLongDate(data.takenAt), time: fmtTime(data.takenAt) })} first />
            {data.location ? <Ledger label={t(`${kd}.label-place`)} icon={svgs.pin} text={data.location} /> : null}
          </Box>
        </Gutter>
      ) : null}
    </>
  );
}

function Ledger({ icon, text, label, first }: { icon: React.ReactNode; text: string; label: string; first?: boolean }) {
  return (
    <HStack align="stretch" role="group" aria-label={label} style={{ borderTop: first ? undefined : "1px solid var(--seed-color-fg-neutral)" }}>
      <HStack align="center" justify="center" flexShrink={0} background="bg.neutralWeak" style={{ width: "var(--seed-dimension-x12)", borderRight: "1px solid var(--seed-color-fg-neutral)", minHeight: "var(--seed-dimension-x10)" }}>
        <Ico svg={icon} size="x5" color="fg.neutralMuted" />
      </HStack>
      <HStack align="center" paddingX="x3" style={{ minWidth: 0, paddingBlock: "var(--seed-dimension-x2)" }}>
        <Text textStyle="t4Bold" color="fg.neutral" className="tnum copy">
          {text}
        </Text>
      </HStack>
    </HStack>
  );
}

/** 식당 단위 길의 안내 한 줄 — 18-3 ② 줄형 고지와 같은 단계의 읽는 글 (방문 2건 이상일 때만) */
function MoveAllNote({ text }: { text: string }) {
  return (
    <Gutter style={{ paddingTop: "var(--seed-dimension-x3)", paddingBottom: "var(--seed-dimension-x1)" }}>
      <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="move-all-note">
        {text}
      </Text>
    </Gutter>
  );
}

/** 지금 식당 줄 — 읽는 줄(› · 눌림 면 · 테두리 없음). 식당 단위 길의 식당 찾기에서 목록 위에 둔다 (F7-f) */
function CurrentPlaceRow({ place }: { place: { name: string; address?: string } }) {
  return (
    <>
      <VStack gap="x1" paddingX="spacingX.globalGutter" data-testid="current-place-row" style={{ paddingBlock: "var(--seed-dimension-x3)" }}>
        <HStack align="center" justify="space-between" gap="x3">
          <Text textStyle="t5Bold" color="fg.neutral" maxLines={2} className="copy" data-testid="current-place-name">
            {place.name}
          </Text>
          <Badge variant="weak" tone="neutral" size="medium" className="nowrap">
            {t(`${k}.default.current-place-badge`)}
          </Badge>
        </HStack>
        {place.address ? (
          <Text textStyle="t3Regular" color="fg.neutralMuted" aria-label={addressLabel(place.address)} data-testid="place-address" style={{ overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
            {place.address}
          </Text>
        ) : null}
      </VStack>
      <div style={{ borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" }} />
    </>
  );
}

function FindPlace({ visitId, query, setQuery, data, pick, pending, onBack, origin, moveAll, moveN }: { visitId?: string; query: string; setQuery: (q: string) => void; data: Cand | null; pick: (p: PlaceView) => Promise<void>; pending: string | null; onBack: () => void; origin: Coords | null; moveAll: string | null; moveN: number }) {
  // 영수증 속 식당 후보 칸(F-8) — 식당이 아직 없는 방문(지금 식당 없음)의 식당 정하기에서만. 식당이 정해진 방문 · 식당 단위 길에는 두지 않는다
  const slot = useReceiptSlot(visitId, Boolean(visitId) && data !== null && !data.currentPlace && !moveAll, query === "", (p) => void pick(p), pending, data !== null && data.location !== null);
  const kf = `${k}.${slot.ns}`;
  // 위치는 있는데 근처 0곳이던 새 사진의 찾기 목록은 후보 반경 밖 거리로 받는다 — 앞 화면과 맞게 (rv-r2-33)
  const outOfRadius = !visitId && data !== null && data.location !== null && data.candidates.length === 0;
  // 검색을 부르는 때 (pc-102): 2자 이상이고 입력을 350ms 멈췄을 때 한 번 · 엔터는 기다리지 않고 한 번 · 글자 조합 중이면 조합이 끝난 뒤에 센다 · 한 글자 이하는 부르지 않고 입력 전 목록을 그대로 둔다
  const [composing, setComposing] = useState(false);
  const trimmed = query.trim();
  const [applied, setApplied] = useState(trimmed.length >= SEARCH_MIN_CHARS ? trimmed : "");
  const [retryN, setRetryN] = useState(0);
  const url = (q: string, r: number) => {
    const p = new URLSearchParams();
    p.set("q", q);
    if (visitId) p.set("visitId", visitId);
    if (origin) {
      p.set("src", "current");
      p.set("lat", String(origin.lat));
      p.set("lng", String(origin.lng));
    }
    if (outOfRadius) p.set("far", "1");
    if (moveAll) p.set("scope", "place");
    if (r) p.set("r", String(r));
    return `/api/places?${p.toString()}`;
  };
  const emptyList = useRemote<PlacesRes>(url("", applied === "" ? retryN : 0));
  const found = useRemote<PlacesRes>(applied !== "" ? url(applied, retryN) : null);
  const res = applied !== "" ? found : emptyList;
  const failed = useMemo<Fail | null>(() => (res.status === "failed" ? { reason: "server" } : res.status === "ready" ? (res.data.error ?? null) : null), [res]);
  const rate = useRateWait(failed);
  const rateLeft = rate.left;

  useEffect(() => {
    if (composing) return;
    if (trimmed.length < SEARCH_MIN_CHARS) {
      setApplied("");
      return;
    }
    if (trimmed === applied) return;
    // 요청 수 제한을 기다리는 동안은 서버를 부르지 않고, 입력이 바뀌었으면 기다림이 끝난 뒤 마지막 입력으로 한 번만 부른다 (pc-107)
    const timer = window.setTimeout(() => setApplied(trimmed), Math.max(SEARCH_DEBOUNCE_MS, rateLeft() * 1000));
    return () => window.clearTimeout(timer);
  }, [trimmed, composing]);
  const submit = () => {
    if (composing || trimmed.length < SEARCH_MIN_CHARS || trimmed === applied || rateLeft() > 0) return;
    setApplied(trimmed);
  };

  // 식당 바꾸기 길의 후보 목록에서 지금 식당은 뺀다 (Q2-019) — 검색어를 적었을 때는 두고, 고르면 바뀜 없이 돌아간다 (계약 F5-e · rv-r2-54)
  // 후보 칸이 선 동안은 같은 장소(카카오 장소 번호)의 줄을 목록에서 뺀다 — 두 번 나오지 않는다 (20-16 ④)
  const places = res.status === "ready" && !res.data.error ? res.data.places.filter((p) => (applied !== "" || p.id !== data?.currentPlace?.id) && !slot.hides(p)) : [];
  const noResult = res.status === "ready" && !res.data.error && places.length === 0 && applied !== "";
  // 사진의 위치를 알 때(또는 방금 구한 지금 위치가 있을 때)만 거리 · 「가장 가까워요」 · 근처 보기 줄을 보인다 (Q-018 · pc-108)
  const hasLocation = origin !== null || (data !== null && data.location !== null);
  const loading = res.status === "loading";

  return (
    <Frame bottom={failed ? <RetryBar ns="find-place-error" onPress={() => (rate.hold() ? undefined : setRetryN((n) => n + 1))} /> : undefined}>
      <ScreenTopBar
        variant="plain-search"
        title={moveAll ? t(`${k}.${failed ? "find-place-error" : loading ? "find-place-loading" : noResult ? "find-place-empty" : "find-place"}.pick-place-title`) : t(`${kf}.nav-title`)}
        onBack={onBack}
        search={
          <ClearableField
            value={query}
            onChange={setQuery}
            onSubmit={submit}
            onComposing={setComposing}
            placeholder={t(`${kf}.place-query`)}
            ariaLabel={t(`${kf}.place-query`)}
            testId="place-query"
            prefix={<TextField.PrefixIcon svg={svgs.search} />}
          />
        }
      />
      {/* 위치를 보내는 칸이면 입력칸 바로 아래에 고지 한 줄 (pc-104) */}
      {hasLocation ? <LocationNotice /> : null}
      {/* 식당 단위 길(지도 시트) — 방문 n건이 함께 바뀐다는 한 줄 + 고치려는 식당은 목록 위에 읽기 전용 줄로 둔다 (F7-f) */}
      {moveAll && moveN >= 2 ? <MoveAllNote text={t(`${k}.${noResult ? "find-place-empty" : "find-place"}.move-all-note`, { n: moveN })} /> : null}
      {moveAll && data?.currentPlace ? <CurrentPlaceRow place={data.currentPlace} /> : null}
      {/* 나가기 안내 — 두 상태 모두 검색칸 바로 아래 같은 자리 (rv-q26). 새 사진 진입에서만 */}
      {visitId || failed ? null : (
        <Gutter style={{ paddingBottom: "var(--seed-dimension-x2)" }}>
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="find-place-leave-note">
            {t(`${kf}.leave-note`)}
          </Text>
        </Gutter>
      )}

      {slot.node}

      {failed ? (
        <FailBlock ns="find-place-error" fail={failed} shown={rate.shown} flash={rate.flash}>
          {visitId ? null : <LeaveKeepsNote />}
        </FailBlock>
      ) : loading ? (
        <>
          <SkeletonRows n={4} label={t(`${k}.find-place-loading.loading-text`)} />
          <Gutter style={{ paddingTop: "var(--seed-dimension-x3)" }}>
            <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="loading-text">
              {t(`${k}.find-place-loading.loading-text`)}
            </Text>
          </Gutter>
        </>
      ) : !noResult ? (
        <>
          {hasLocation && query !== "" ? (
            <Box style={{ borderBottom: "1px solid var(--seed-color-stroke-neutral-muted)" }}>
              <Gutter>
                <ActionButton variant="ghost" size="medium" data-testid="current-location-row" onClick={() => setQuery("")} style={{ width: "100%", justifyContent: "flex-start", paddingInline: 0, minHeight: "var(--seed-dimension-x12)" }}>
                  <PrefixIcon svg={svgs.locate} />
                  {t(`${kf}.${origin ? "current-location-row-current" : "current-location-row"}`)}
                </ActionButton>
              </Gutter>
            </Box>
          ) : null}
          {!hasLocation && query === "" && places.length > 0 ? (
            // 소제목 위는 섹션 간격(x12), 소제목 ↔ 첫 줄은 머리 ↔ 내용 간격(x3) — 지금 식당 줄이 있는 길에서 구분선에 매달려 보이지 않게 (visual-spec register-confirm · ui-detail:C · md-09)
            <Gutter style={{ paddingTop: moveAll && data?.currentPlace ? "var(--seed-dimension-x12)" : undefined, paddingBottom: "var(--seed-dimension-x3)" }}>
              <Text textStyle="t3Bold" color="fg.neutralMuted" data-testid="list-title-frequent">
                {t(`${kf}.list-title-frequent`)}
              </Text>
            </Gutter>
          ) : null}
          {places.length === 0 && applied === "" ? (
            // 입력이 비어 있고 보일 줄이 없다(첫 기록) — find-place 그대로, 목록 자리에 읽기 글 한 줄 (pc-103)
            <Gutter style={{ paddingTop: "var(--seed-dimension-x6)" }}>
              <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="find-place-hint">
                {t(`${kf}.find-place-hint`)}
              </Text>
            </Gutter>
          ) : null}
          <VStack>
            {places.map((p, i) => (
              <CandidateRow
                key={p.id}
                nearest={hasLocation && !origin && (data?.candidates.length ?? 0) > 0 && query === "" && i === 0 && p.distance !== undefined && p.distance <= NEAR_RADIUS}
                nearestLabel={t(`${kf}.candidate-nearest`)}
                testId={`place-row-${rowId(i)}`}
                name={p.name}
                category={p.category}
                address={p.address}
                addressLabel={addressLabel(p.address)}
                distance={hasLocation && p.distance !== undefined ? fmtDistance(p.distance) : undefined}
                visitsLabel={p.visits > 0 ? t(`${kf}.place-visits`, { n: p.visits }) : undefined}
                visitsNone={p.visits > 0 ? undefined : t(`${kf}.place-no-visits`)}
                busy={pending === p.id}
                locked={pending !== null}
                onPress={() => void pick(p)}
              />
            ))}
          </VStack>
        </>
      ) : (
        <EmptyState
          art="no-location"
          image="illustrations/search-empty-magnifier-blank-note.svg"
          title={t(`${k}.find-place-empty.empty-title`, { query: applied })}
          body={t(`${k}.find-place-empty.empty-body`)}
          action={
            <>
              <ActionButton variant="brandSolid" size="large" data-testid="clear-query" onClick={() => setQuery("")} style={btn}>
                {t(`${k}.find-place-empty.clear-query`)}
              </ActionButton>
            </>
          }
        />
      )}
    </Frame>
  );
}

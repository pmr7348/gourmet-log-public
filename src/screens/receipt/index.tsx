import { ActionButton, Badge, BottomSheet, Box, Callout, HStack, PrefixIcon, Text, VStack } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { PrivacyNote } from "../../components/custom/PrivacyNote/index.tsx";
import { PhotoSlot } from "../../components/custom/PhotoSlot/index.tsx";
import { ReceiptTable } from "../../components/custom/ReceiptTable/index.tsx";
import { api } from "../../lib/api.ts";
import { loginOrigin } from "../../lib/auth/fake.ts";
import { attachNote } from "../../lib/attachNote.ts";
import { crossfade } from "../../lib/crossfade.ts";
import { t } from "../../lib/content.ts";
import { DEFAULT_RATE_WAIT_S } from "../../lib/places.ts";
import { READ_TIMEOUT_MS, ReceiptReadError, SLOW_NOTE_MS, ocrImageOf, rateWaitLeft, readReceipt, receiptTimeOf, rememberServiceLimit, serviceLimitRemembered, useRealOcr } from "../../lib/receiptOcr.ts";
import type { ReceiptStore } from "../../lib/receiptOcr.ts";
import { dropCandidate, startCandidate } from "../../lib/receiptCandidate.ts";
import { acc } from "../../mocks/data/vault.ts";
import { fmtMoney, fmtMonthDay, fmtNumber } from "../../lib/format.ts";
import { goBack, goBackTo, goToLibrary, navigate, prevLoc, putUnder, refreshScreen, setBlocker, subscribeScreen, useLoc } from "../../lib/router.tsx";
import type { CameraMock } from "../../lib/camera.ts";
import type { CameraWhy } from "../../lib/camera.ts";
import { CameraStep, ReviewStep, UnavailableStep } from "./Camera.tsx";
import { goCamera, startRead, takeHandoff } from "./flow.ts";
import { localIso, pickFiles, preparePicked } from "../../lib/upload.ts";
import type { MenuLine, TimeSource, VisitView } from "../../lib/types.ts";
import { ArtChain } from "../../ui/Art.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { dismissResultToast, queueResultToast, showUndoneNote } from "../../ui/ResultToast.tsx";
import { EmptyState } from "../../ui/States.tsx";
import { ConfirmDialog, StackConfirmDialog } from "../../ui/ConfirmDialog.tsx";
import { SheetClose } from "../../ui/SheetClose.tsx";
import { ThumbZoom } from "../../ui/ThumbZoom.tsx";
import { useInit } from "../../ui/lists.tsx";

type Init = {
  phase?: "read";
  visitId?: string;
  editRow?: number;
  photo?: string;
  step?: "camera" | "review" | "unavail";
  why?: CameraWhy;
  camera?: CameraMock;
  shot?: string;
  /** 열 때 판정 — 로그인 안 함 · 이번 달 한도를 기억 중 (실제 기록 모드는 이 값 없이 화면이 직접 판정한다 · 예시 · 캡처 모드는 응답이 정한다) */
  gate?: "login-required" | "limit-reached";
  /** login-required 가 읽는 도중 로그인이 풀려서 온 갈래 (pc-126) */
  expired?: boolean;
  /** 느린 안내가 나타나는 때 · 기다림 상한(ms) — 정해 주지 않으면 규칙 20-1 의 값(6초 · 25초) */
  slowAfterMs?: number;
  timeoutMs?: number;
  /** 고른 사진 파일의 시각(영수증 날짜를 못 읽었을 때 붙일 방문 후보의 기준) */
  takenAt?: string;
};
type Phase =
  | { kind: "pick" }
  | { kind: "reading" }
  | { kind: "result"; rows: MenuLine[]; receiptTotal: number | null }
  | { kind: "error" }
  | { kind: "error-connection"; reason: "offline" | "server" | "timeout" | "rate-limited"; waitSec?: number }
  | { kind: "limit-reached" }
  | { kind: "login-required"; expired?: boolean };
type VisitsBody = { visits: VisitView[] };

const basePathOf = (id?: string) => (id ? `/receipt/${encodeURIComponent(id)}` : "/receipt");
const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;
const OLD_ART = "/assets/2d-graphic/illustrations/receipt-a.svg";
const NEW_ART = (name: string) => `/assets/2d-graphic/illustrations/${name}`;
const sum = (rows: MenuLine[]) => rows.reduce((n, r) => n + r.qty * r.price, 0);
/** 남은 시간 글자 — 초 단위 올림, 60초를 넘으면 분 단위 올림 (20-1 · 18-1 과 같은 규칙) */
const waitText = (sec: number) => (sec <= 60 ? t("common.format.duration.seconds", { value: sec }) : t("common.format.duration.minutes", { value: Math.ceil(sec / 60) }));
const kk0 = "screens.receipt";

/** 열 때 판정 한 번 — 로그인 안 함 → login-required · 이번 달 한도를 기억 중 → limit-reached · 아니면 null(보통 열림). 예시 · 캡처 모드는 응답(init.gate)이 정한다 (F3-i · pc-123) */
function entryGate(init: Pick<Init, "gate" | "expired">): Phase | null {
  if (init.gate === "login-required") return { kind: "login-required", expired: init.expired };
  if (init.gate === "limit-reached") return { kind: "limit-reached" };
  if (!useRealOcr()) return null;
  if (acc.session?.status !== "active") return { kind: "login-required" };
  if (serviceLimitRemembered()) return { kind: "limit-reached" };
  return null;
}

/** 방금 읽은 영수증 — 「새 방문으로 남기기」를 되돌리면 새 방문 없이 읽은 결과 화면으로 돌아온다 (pc-44) */
let resume: { rows: MenuLine[]; receiptTotal: number | null; at: string; source?: TimeSource; store: ReceiptStore | null; photo?: string; image?: string } | null = null;

export default function Receipt({ id }: { id?: string }) {
  const init = useInit<Init>("receipt");
  const loc = useLoc();
  if (!init) return null;
  const sp = new URLSearchParams(loc.search);
  const step = sp.get("step") ?? init.step;
  if (step === "camera") return <CameraStep id={id ?? init.visitId} mock={init.camera} />;
  if (step === "review") return <ReviewStep id={id ?? init.visitId} fixturePhoto={init.shot} />;
  if (step === "unavail") return <UnavailableStep id={id ?? init.visitId} why={(sp.get("why") ?? init.why ?? "blocked") as CameraWhy} />;
  return <Body id={id} init={init} readStep={step === "read"} />;
}

/** 안내 상자 한 줄 (12-4 · 눌리지 않는 정보) */
function Note({ testId, children, className }: { testId: string; children: ReactNode; className?: string }) {
  return (
    <Callout.Root tone="neutral" data-testid={testId} style={{ borderRadius: "var(--seed-radius-r3)" }}>
      <Callout.Content>
        <Callout.Description className={className ? `copy ${className}` : "copy"}>{children}</Callout.Description>
      </Callout.Content>
    </Callout.Root>
  );
}

/** 붙일 방문 고르기 시트 — 머리 오른쪽 닫기(×) · 새 방문 만들기도 방문 줄과 같은 줄 모양 (rv-q25). 영수증 날짜를 모를 때(한도 · 로그인 안내 길)는 「가까운 날짜」 표시가 없다 (20-8) */
function VisitPickerSheet({ open, onOpenChange, visits, nearestMark, manualPhase = "limit-reached", onPick, onNew }: { manualPhase?: "limit-reached" | "login-required"; open: boolean; onOpenChange: (o: boolean) => void; visits: VisitView[]; nearestMark: boolean; onPick: (id: string) => void; onNew: () => void }) {
  return (
    <BottomSheet.Root open={open} onOpenChange={onOpenChange}>
      <BottomSheet.Positioner>
        <BottomSheet.Backdrop />
        <BottomSheet.Content data-testid="visit-picker-sheet">
          <BottomSheet.Handle />
          <BottomSheet.Header>
            <BottomSheet.Title>{nearestMark ? t("screens.receipt.result.visit-picker-title") : t(`screens.receipt.${manualPhase}.visit-picker-title-manual`)}</BottomSheet.Title>
            <SheetClose />
          </BottomSheet.Header>
          <BottomSheet.Body>
            <VStack style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
              {visits.map((v, i) => (
                <button
                  key={v.id}
                  type="button"
                  className="press focusable"
                  data-testid={`visit-picker-option-${i === 0 ? "first" : i + 1}`}
                  onClick={() => onPick(v.id)}
                  style={{ alignItems: "center", gap: "var(--seed-dimension-x3)", minHeight: "var(--seed-dimension-x14)" }}
                >
                  <div style={{ width: "var(--seed-dimension-x12)", flex: "none" }}>
                    <PhotoSlot src={v.photo} ratio="1/1" radius="r2" />
                  </div>
                  <VStack gap="x1" flexGrow={1} align="flex-start" style={{ minWidth: 0 }}>
                    <Text textStyle="t5Bold" color="fg.neutral" maxLines={1}>
                      {v.placeName ?? t("common.unmatched.title")}
                    </Text>
                    <Text textStyle="t3Regular" color="fg.neutralMuted" className="tnum">
                      {fmtMonthDay(v.at)}
                    </Text>
                  </VStack>
                  {nearestMark && i === 0 ? (
                    <Badge variant="weak" tone="neutral" size="medium" className="nowrap" data-testid="visit-picker-nearest">
                      {t("screens.receipt.result.visit-picker-nearest")}
                    </Badge>
                  ) : null}
                  <Ico svg={svgs.chevron} size="x5" color="fg.neutralSubtle" />
                </button>
              ))}
              <button type="button" className="press focusable" data-testid="visit-picker-new" onClick={onNew} style={{ alignItems: "center", gap: "var(--seed-dimension-x3)", minHeight: "var(--seed-dimension-x14)" }}>
                <div style={{ width: "var(--seed-dimension-x12)", height: "var(--seed-dimension-x12)", flex: "none", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "var(--seed-radius-r2)", background: "var(--seed-color-bg-neutral-weak)" }}>
                  <Ico svg={svgs.plus} size="x5" />
                </div>
                <Text textStyle="t5Bold" color="fg.neutral" style={{ flexGrow: 1 }}>
                  {t("screens.receipt.result.visit-picker-new")}
                </Text>
                <Ico svg={svgs.chevron} size="x5" color="fg.neutralSubtle" />
              </button>
            </VStack>
          </BottomSheet.Body>
        </BottomSheet.Content>
      </BottomSheet.Positioner>
    </BottomSheet.Root>
  );
}

function Body({ id, init, readStep }: { id?: string; init: Init; readStep: boolean }) {
  const resumed = resume;
  resume = null;
  // 사진을 만든 길(이 사진 쓰기 · 고르기 · 휴대폰 카메라)이 넘겨 준 사진 — 읽기 칸이 한 번 이어받는다
  const [handed] = useState(() => (readStep && !resumed ? takeHandoff() : null));
  const [phase, setPhaseRaw] = useState<Phase>(() => {
    if (resumed) return { kind: "result", rows: resumed.rows, receiptTotal: resumed.receiptTotal };
    if (init.phase === "read" || handed) return { kind: "reading" };
    return entryGate(init) ?? { kind: "pick" };
  });
  const phaseRef = useRef(phase);
  phaseRef.current = phase;
  const setPhase = (p: Phase) => {
    phaseRef.current = p;
    setPhaseRaw(p);
  };
  /** 상태끼리 바꿔치기 — d3 크로스페이드 (6-4 ③) */
  const swap = (p: Phase) => crossfade(() => setPhase(p));
  const [photo] = useState<string | undefined>(resumed?.photo ?? handed?.photo ?? init.photo);
  /** 읽으러 보낼 큰 사진 — 메모리에만 둔다. 「다시 읽기」가 같은 사진을 다시 보낸다 */
  const imageRef = useRef<string | undefined>(resumed?.image ?? handed?.image ?? handed?.photo);
  const takenAtRef = useRef<string | undefined>(handed?.takenAt);
  /** 고른 사진 파일의 시각을 사진 속에서 읽었나 — 영수증 날짜를 못 읽었을 때 새 방문의 시각 출처(photo · unknown)를 가른다 */
  const takenKnownRef = useRef<boolean | undefined>(handed?.takenAtKnown);
  const readToken = useRef(0);
  const [readAt, setReadAt] = useState<string | undefined>(resumed?.at);
  /** 새로 만들 방문의 시각 출처 — receipt(결제 시각) · unknown(날짜만) · photo / unknown(영수증 사진 파일의 시각) */
  const [readSource, setReadSource] = useState<TimeSource | undefined>(resumed?.source);
  /** 영수증 속 식당 — 식당 없는 방문에 붙일 때만 장소 검색에 쓰고 저장하지 않는다(F-8) */
  const storeRef = useRef<ReceiptStore | null>(resumed?.store ?? null);
  /** 이 읽기에서 후보 검색을 이미 시작한 방문 — 같은 읽기로 두 번 검색하지 않는다 */
  const candFor = useRef(new Map<string, number>());
  const [editing, setEditing] = useState<number | null>(null);
  const [nameErrors, setNameErrors] = useState<number[]>([]);
  const [picker, setPicker] = useState(false);
  const [confirm, setConfirm] = useState<{ visitId: string } | null>(null);
  const [totalOnly, setTotalOnly] = useState<{ visitId: string } | null>(null);
  const [orig, setOrig] = useState<{ visitId: string; original: number; saved: number } | null>(null);
  const [visits, setVisits] = useState<VisitView[] | null>(null);
  const targetId = id ?? init.visitId;
  const [target, setTarget] = useState<VisitView | null>(null);
  const [slow, setSlow] = useState(false);
  const [readNo, setReadNo] = useState(0);
  const [shownWait, setShownWait] = useState(DEFAULT_RATE_WAIT_S);
  const [flash, setFlash] = useState(0);

  const read = (at?: string) => {
    setPhase({ kind: "reading" });
    setSlow(false);
    setReadNo((n) => n + 1);
    const token = ++readToken.current;
    readReceipt({ at, image: imageRef.current, timeoutMs: init.timeoutMs ?? READ_TIMEOUT_MS })
      .then((r) => {
        if (token !== readToken.current) return; // 그만두기를 눌렀으면 늦게 온 결과는 버린다
        const time = receiptTimeOf(r, { takenAt: at, takenAtKnown: takenKnownRef.current });
        setReadAt(time?.at);
        setReadSource(time?.source);
        storeRef.current = r.store;
        setPhase({ kind: "result", rows: r.rows, receiptTotal: r.receiptTotal });
        if (init.editRow !== undefined) setEditing(init.editRow);
      })
      .catch((e: unknown) => {
        if (token !== readToken.current) return;
        const reason = e instanceof ReceiptReadError ? e.reason : "server";
        if (reason === "login-required") return swap({ kind: "login-required", expired: true });
        if (reason === "service-limit") {
          // 이 기기가 다음 달 1일까지 기억한다(실제 기록 모드만) — 다시 열면 사진을 고르기 전에 알린다 (pc-123)
          if (useRealOcr()) rememberServiceLimit();
          return swap({ kind: "limit-reached" });
        }
        if (reason === "read-failed") return swap({ kind: "error" });
        const waitSec = e instanceof ReceiptReadError ? e.waitSec : undefined;
        if (reason === "rate-limited") setShownWait(waitSec ?? DEFAULT_RATE_WAIT_S);
        swap({ kind: "error-connection", reason, ...(waitSec ? { waitSec } : {}) });
      });
  };

  useEffect(() => {
    if (handed && !resumed) read(handed.takenAt);
    else if (init.phase === "read" && !resumed) {
      takenAtRef.current = init.takenAt;
      read(init.takenAt);
    }
    // 처음 모습이 「읽는 중」이면 바로 읽는다
  }, []);

  // 읽는 중이 길어지면 안내 한 줄이 더해진다 — 한 번 나타나면 끝까지 남는다 (20-4)
  useEffect(() => {
    if (phase.kind !== "reading") return;
    const timer = window.setTimeout(() => setSlow(true), init.slowAfterMs ?? SLOW_NOTE_MS);
    return () => window.clearTimeout(timer);
  }, [phase.kind, readNo]);

  // 붙일 방문 · 방문 목록 — 이미 정해진 방문(주소의 id)이 있으면 그 방문이 붙일 곳이다
  const loadVisits = () =>
    api<VisitsBody>("/api/visits").then((b) => {
      setVisits(b.visits);
      if (targetId) setTarget(b.visits.find((v) => v.id === targetId) ?? null);
    });
  useEffect(() => {
    void loadVisits();
  }, [targetId]);

  // 로그인이 끝난 뒤 돌아옴 — 영수증을 다시 여는 것과 같다: 열 때 판정을 다시 해 default(또는 한도를 기억 중이면 limit-reached)로 바꿔 끼운다 (pc-128)
  useEffect(
    () =>
      subscribeScreen(() => {
        if (phaseRef.current.kind !== "login-required") return;
        if (acc.session?.status !== "active") return;
        void loadVisits();
        swap(entryGate({}) ?? { kind: "pick" });
      }),
    [],
  );

  // 온보딩에서 와서 로그인까지 마친 사람의 「뒤로」(화면 · 휴대폰)는 기록함이다 — 소개로 되돌아가지 않는다 (F3-i · pc-259)
  const loggedFromIntro = loginOrigin.getIntro() === "login" && acc.session?.status === "active" && phase.kind !== "login-required";
  useEffect(() => {
    if (!loggedFromIntro) return;
    // 웹은 카카오에 다녀오면 앱 안의 앞 칸이 없다 — 기록함을 아래에 깔면 뒤로가 그대로 기록함이다
    if (!prevLoc()) {
      putUnder("/home");
      return;
    }
    if (prevLoc()?.screen === "home") return;
    setBlocker(() => {
      setBlocker(null);
      // 막기가 도로 물린 popstate 가 지난 뒤에 기록함으로 바꿔 연다
      window.addEventListener("popstate", () => window.setTimeout(() => void navigate("/home", { replace: true }), 0), { once: true });
    });
    return () => setBlocker(null);
  }, [loggedFromIntro]);

  // 상태가 바뀌면 초점은 제목이 아니라 주 행동 버튼으로 (20-2)
  useEffect(() => {
    const main: Partial<Record<Phase["kind"], string>> = { "error-connection": "retry-read", "limit-reached": "add-menu-by-hand", "login-required": "login-for-receipt" };
    const tid = main[phase.kind];
    if (tid) document.querySelector<HTMLElement>(`[data-testid="${tid}"]`)?.focus({ preventScroll: true });
  }, [phase.kind]);

  // 영수증 고르기 — 고르는 순간 읽기 서비스로 보내지므로 고르기 전 default 에 전송 고지가 있다. 창을 닫으면 그대로
  const pick = async () => {
    const files = await pickFiles(false);
    if (!files.length) return;
    const [p] = await preparePicked(files);
    const image = await ocrImageOf(files[0]);
    startRead({ photo: p?.photo, takenAt: p?.takenAt, takenAtKnown: p?.takenAtKnown, image }, readStep ? "read" : "default", targetId);
  };

  /** 식당 없는 방문이면 영수증 속 식당으로 후보 검색을 시작한다(같은 읽기로는 한 번만). 식당이 정해진 방문이면 검색 · 전송 없이 옛 후보를 버린다 */
  const beginCandidate = (visitId: string, hasPlace: boolean) => {
    if (hasPlace) {
      dropCandidate(visitId);
      return;
    }
    if (candFor.current.get(visitId) === readNo) return;
    candFor.current.set(visitId, readNo);
    startCandidate(visitId, storeRef.current);
  };
  // 방문 상세에서 온 길 — 읽기를 마친 때 붙일 방문에 식당이 없으면 뒤에서 미리 찾는다
  useEffect(() => {
    if (phase.kind === "result" && targetId && target && !target.placeId) beginCandidate(target.id, false);
  }, [phase.kind, target, readNo]);

  const finish = async (visitId: string | null, mode: "replace" | "add" | "new", rows: MenuLine[], total: number | null, originalNote?: number) => {
    const res = await api<{ visitId: string; created: boolean; previous: { lines: MenuLine[]; total: number | null } | null }>("/api/receipt/attach", { method: "POST", body: { visitId, mode, rows, total, at: readAt, timeSource: readSource } });
    // 후보 검색(F-8) — 식당이 없는 방문에 붙였을 때만 영수증 속 식당 이름 · 주소로 카카오에서 찾는다. 식당이 정해진 방문은 검색도 전송도 없다(그 방문의 옛 후보도 버린다)
    beginCandidate(res.visitId, !res.created && Boolean(visits?.find((x) => x.id === res.visitId)?.placeId));
    // 원래 합계만 있던 방문의 합계가 바뀌었으면 붙인 뒤 방문 상세가 「원래 합계」 보조 줄을 한 번 보인다 (pc-129)
    if (originalNote !== undefined && !res.created) {
      attachNote.visitId = res.visitId;
      attachNote.original = originalNote;
    }
    const resumeTotal = phaseRef.current.kind === "result" ? phaseRef.current.receiptTotal : null;
    queueResultToast({
      message: t("screens.receipt.result-for-visit.receipt-attached-toast"),
      bar: true,
      keepVisible: '[data-testid="visit-menu-table"]',
      undo: async () => {
        // 떼어 낸 영수증의 가게를 근거로 한 제안은 남기지 않는다 (pc-133)
        dropCandidate(res.visitId);
        if (attachNote.visitId === res.visitId) attachNote.visitId = null;
        if (res.created) {
          // 새 방문으로 남긴 것은 방문을 없애고 읽은 결과 화면으로 돌아간다
          await api(`/api/visits/${res.visitId}`, { method: "DELETE" });
          resume = { rows, receiptTotal: resumeTotal, at: readAt ?? "", source: readSource, store: storeRef.current, photo, image: imageRef.current };
          void navigate("/receipt", { replace: true });
          showUndoneNote();
        } else if (res.previous) {
          await api(`/api/visits/${res.visitId}`, { method: "PATCH", body: { lines: res.previous.lines, total: res.previous.total } });
          void navigate(`/visit-detail/${res.visitId}`, { replace: true });
          refreshScreen();
        }
      },
    });
    // 방문 상세를 거쳐 왔으면 그 칸으로 돌아가고, 아니면 방문 상세로 replace
    goBackTo((l) => l.screen === "visit-detail" && l.id === res.visitId, `/visit-detail/${res.visitId}`);
  };

  /** 붙이기 — 합계 규칙: 메뉴 줄이 있는 방문 = 줄 합 · 메뉴 0줄 방문은 읽은 줄 합(없으면 영수증 합계) · 원래 합계가 다르면 한 번 묻는다 (pc-121 · pc-129) */
  const attachTo = (visitId: string, rows: MenuLine[], receiptTotal: number | null) => {
    const v = visits?.find((x) => x.id === visitId);
    const noRows = rows.length === 0;
    const saved = noRows ? receiptTotal : sum(rows);
    if (v && v.menus.length) {
      if (noRows) setTotalOnly({ visitId });
      else setConfirm({ visitId });
      return;
    }
    const original = v?.total ?? null;
    if (v && original !== null && saved !== null && saved !== original) {
      setOrig({ visitId, original, saved });
      return;
    }
    void finish(visitId, "replace", rows, saved);
  };

  // 「메뉴 직접 적기」 — 방문 상세에서 온 길은 시트 없이 그 방문의 고치기, 기록함에서 온 길은 붙일 방문 시트 (F3-g · F3-i)
  const addMenuByHand = () => {
    if (targetId && target) void navigate(`/visit-detail/${targetId}?edit=1`);
    // 붙일 방문이 하나도 없으면 시트 없이 새 방문의 고치기로 (F1-g · pc-271)
    else if (visits && visits.length === 0) void newVisitByHand();
    else setPicker(true);
  };
  // 새 방문 — 영수증 날짜가 없으므로 일시는 지금 시각. 방문은 고치기를 저장할 때까지만 남는다 (pc-124)
  const newVisitByHand = async () => {
    setPicker(false);
    const made = await api<{ id: string }>("/api/visits", { method: "POST", body: { placeId: null, at: localIso(new Date()) } });
    void navigate(`/visit-detail/${made.id}?edit=1&fresh=1`);
  };
  const byHandVisits = [...(visits ?? [])].sort((a, b) => b.at.localeCompare(a.at)).slice(0, 4);
  const byHandSheet = (
    <VisitPickerSheet
      open={picker}
      onOpenChange={setPicker}
      visits={byHandVisits}
      nearestMark={false}
      manualPhase={phase.kind === "login-required" ? "login-required" : "limit-reached"}
      onPick={(vid) => {
        setPicker(false);
        void navigate(`/visit-detail/${vid}?edit=1`);
      }}
      onNew={() => void newVisitByHand()}
    />
  );

  // 영수증 날짜에 가장 가까운 방문 최대 4개 — 맨 위에 「가까운 날짜」 (13-12)
  const base = Date.parse(readAt ?? "");
  const nearest = (visits ?? [])
    .map((v) => ({ v, d: Number.isFinite(base) ? Math.abs(new Date(v.at).getTime() - base) : -new Date(v.at).getTime() }))
    .sort((a, b) => a.d - b.d)
    .slice(0, 4)
    .map((x) => x.v);

  if (phase.kind === "result") {
    const { rows, receiptTotal } = phase;
    const lowCount = rows.filter((r) => r.low).length;
    // 방문이 정해진 길(result-for-visit)만 위에 「붙일 방문」 읽기 줄을 둔다. 기록함에서 온 길은 시트에서 고른다 (rv-q23). 그 방문이 보관함에 없으면(로그인 전 기록) 기록함 길과 같다 (pc-120)
    const forVisit = Boolean(targetId) && (visits === null || target !== null);
    const kk = forVisit ? "result-for-visit" : "result";
    // 지금 보관함에 붙일 방문이 0건 — 말이 「기록 남기기」가 되고 시트 없이 새 방문 (F1-g)
    const first = !forVisit && visits !== null && visits.length === 0;
    const targetLine = target ? t("screens.receipt.result-for-visit.attach-target", { place: target.placeName ?? t("common.unmatched.title"), date: fmtMonthDay(target.at) }) : null;
    const update = (next: MenuLine[]) => setPhase({ kind: "result", rows: next, receiptTotal });
    const onAttach = () => {
      // 이름이 빈 줄이 있으면 붙지 않는다 — 그 줄에 오류를 보이고 그 줄로 옮겨 간다 (pc-122)
      const bad = rows.map((r, i) => (r.name.trim() === "" ? i : -1)).filter((i) => i >= 0);
      if (bad.length) {
        setNameErrors(bad);
        window.setTimeout(() => {
          const el = document.querySelector<HTMLElement>('[data-testid="row-edit-name"][aria-invalid="true"]');
          el?.scrollIntoView({ block: "center" });
          el?.focus({ preventScroll: true });
        }, 0);
        return;
      }
      if (forVisit && target) attachTo(target.id, rows, receiptTotal);
      else if (visits && visits.length === 0) void finish(null, "new", rows, rows.length ? sum(rows) : receiptTotal);
      else setPicker(true);
    };
    const confirmVisit = confirm ? visits?.find((x) => x.id === confirm.visitId) : undefined;
    const rk = `screens.receipt.${kk}`;
    const zk = `screens.receipt.${editing !== null ? "result-row-edit" : kk}`;
    const rowSum = sum(rows);
    const noRows = rows.length === 0;
    const mismatch = !noRows && receiptTotal !== null && receiptTotal !== rowSum;
    const total = noRows ? receiptTotal : rowSum;
    return (
      <Frame
        bottom={
          <div className="bottom-bar">
            <VStack gap="x2">
              <ActionButton variant="brandSolid" size="large" data-testid="attach-receipt" onClick={onAttach} style={btn}>
                {t(forVisit ? "screens.receipt.result-for-visit.attach-receipt" : `screens.receipt.result.${first ? "attach-receipt-first" : "attach-receipt"}`)}
              </ActionButton>
              <ActionButton variant="neutralOutline" size="medium" data-testid="pick-other" onClick={() => void pick()} style={{ ...btn, minHeight: "var(--seed-dimension-x12)" }}>
                <PrefixIcon svg={svgs.image} />
                {t(`${rk}.pick-other`)}
              </ActionButton>
            </VStack>
          </div>
        }
      >
        <ScreenTopBar variant="plain" title={t("screens.receipt.result.nav-title")} />
        <Gutter style={{ paddingTop: "var(--seed-dimension-x3)" }}>
          <VStack gap="x6">
            {targetLine ? (
              <VStack gap="x1" data-testid="attach-target-block">
                <Text textStyle="t3Regular" color="fg.neutralMuted" data-testid="attach-target-label">
                  {t("screens.receipt.result-for-visit.attach-target-label")}
                </Text>
                <Text textStyle="t4Bold" color="fg.neutral" className="copy" data-testid="attach-target">
                  {targetLine}
                </Text>
              </VStack>
            ) : null}
            <HStack gap="x3" align="center">
              <div className="thumb-fly" style={{ flex: "none" }}>
              <ThumbZoom src={photo} label={t(`${zk}.thumb-zoom`)} title={t(`${zk}.thumb-zoom-title`)} closeLabel={t(`${zk}.thumb-zoom-close`)}>
                <PhotoSlot src={photo ?? OLD_ART} alt={""} ratio="4/3" width="calc(var(--seed-dimension-x16) * 1.5)" radius="r2" testId="receipt-thumb" />
              </ThumbZoom>
              </div>
              <VStack gap="x1" flexGrow={1} align="flex-start">
                {lowCount > 0 ? (
                  <>
                    <Text textStyle="t4Bold" color="fg.neutral" className="copy" data-testid="low-confidence-summary">
                      {t("screens.receipt.result.low-confidence-summary", { n: lowCount })}
                    </Text>
                    <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid={editing !== null ? "row-edit-hint" : "low-confidence-hint"}>
                      {editing !== null ? t(forVisit ? "screens.receipt.result-row-edit.row-edit-hint" : `screens.receipt.result-row-edit.${first ? "row-edit-hint-first" : "row-edit-hint-pick"}`) : t("screens.receipt.result.low-confidence-hint")}
                    </Text>
                  </>
                ) : null}
              </VStack>
            </HStack>
            <div className="result-in">
            <ReceiptTable
              mode="view"
              rows={rows.map((r) => ({ name: r.name, qty: r.qty, amount: r.price, low: r.low }))}
              total={total}
              totalLow={mismatch}
              totalNote={
                mismatch ? (
                  <Note testId="total-check-note">
                    <span className="tnum">
                      <Sentences text={t(first ? "screens.receipt.result.total-check-note-first" : `${zk}.total-check-note`, { receipt: fmtMoney(receiptTotal ?? 0), sum: fmtMoney(rowSum) })} />
                    </span>
                  </Note>
                ) : undefined
              }
              noRowsNote={
                noRows ? (
                  <div style={{ paddingBottom: "var(--seed-dimension-x3)" }}>
                    <Note testId="no-rows-note">
                      <Sentences text={t(first ? "screens.receipt.result.no-rows-note-first" : `${rk}.no-rows-note`)} />
                    </Note>
                  </div>
                ) : undefined
              }
              labels={{ menu: t("screens.receipt.result.col-menu"), qty: t("screens.receipt.result.col-qty"), price: t("screens.receipt.result.col-price"), total: t("screens.receipt.result.total-title"), low: t("screens.receipt.result.low-confidence-badge"), remove: t("screens.visit-detail.default.delete-menu-item"), nameLabel: t("screens.receipt.result-row-edit.row-edit-name-label"), nameError: t("screens.receipt.result-row-edit.row-edit-name-error") }}
              money={fmtMoney}
              number={fmtNumber}
              nameErrors={nameErrors}
              onRemove={(i) => {
                setEditing(null);
                setNameErrors((prev) => prev.filter((j) => j !== i).map((j) => (j > i ? j - 1 : j)));
                update(rows.filter((_, j) => j !== i));
              }}
              onEditRow={(i) => setEditing(i)}
              editingIndex={editing}
              onRowChange={(i, p) => {
                if (p.name !== undefined && p.name.trim() !== "") setNameErrors((prev) => prev.filter((j) => j !== i));
                update(rows.map((r, j) => (j === i ? { ...r, name: p.name ?? r.name, qty: p.qty ?? r.qty, price: p.price ?? r.price } : r)));
              }}
            />
            </div>
          </VStack>
        </Gutter>
        <div className="screen-bottom" />

        <VisitPickerSheet
          open={picker}
          onOpenChange={(o) => {
            setPicker(o);
            if (o) dismissResultToast();
          }}
          visits={nearest}
          nearestMark
          onPick={(vid) => {
            setPicker(false);
            attachTo(vid, rows, receiptTotal);
          }}
          onNew={() => {
            setPicker(false);
            void finish(null, "new", rows, rows.length ? rowSum : receiptTotal);
          }}
        />

        {/* 이미 메뉴가 있는 방문에 붙일 때: 더하기 / 바꾸기 / 취소 (선택지 셋 세로 · 13-1 예외) */}
        <StackConfirmDialog
          open={confirm !== null}
          onOpenChange={(o) => (o ? undefined : setConfirm(null))}
          testId="replace-dialog"
          title={t(`${rk}.replace-confirm-title`)}
          body={t(`${rk}.replace-confirm-body`, { place: confirmVisit?.placeName ?? t("common.unmatched.title"), date: confirmVisit ? fmtMonthDay(confirmVisit.at) : "" })}
          choices={[
            { label: t(`${rk}.replace-confirm-add`), testId: "replace-confirm-add", variant: "brandSolid", onClick: () => confirm && void finish(confirm.visitId, "add", rows, null) },
            { label: t(`${rk}.replace-confirm-ok`), testId: "replace-confirm-ok", variant: "neutralOutline", onClick: () => confirm && void finish(confirm.visitId, "replace", rows, rowSum) },
            { label: t(`${rk}.replace-confirm-cancel`), testId: "replace-confirm-cancel", variant: "ghost", onClick: () => setConfirm(null) },
          ]}
        />

        {/* 합계만 읽힌 영수증을 메뉴 줄이 있는 방문에 붙이려 할 때 — 합계는 메뉴 줄이 있어 쓰지 않는다. 주 갈래는 메뉴 직접 적기 (13-1 · 20-7 · pc-121) */}
        <ConfirmDialog
          open={totalOnly !== null}
          onOpenChange={(o) => (o ? undefined : setTotalOnly(null))}
          testId="total-only-dialog"
          title={t(`${rk}.total-only-title`)}
          body={t(`${rk}.total-only-body`)}
          safeLabel={t(`${rk}.total-only-cancel`)}
          safeTestId="total-only-cancel"
          onSafe={() => setTotalOnly(null)}
          actionLabel={t(`${rk}.total-only-edit`)}
          actionTestId="total-only-edit"
          onAction={() => {
            const vid = totalOnly?.visitId;
            setTotalOnly(null);
            if (vid) void navigate(`/visit-detail/${vid}?edit=1`);
          }}
        />

        {/* 메뉴 0줄 · 원래 합계만 있는 방문에 붙일 때 저장 합계가 원래 합계와 다르면 한 번 묻는다 — 선택지 셋 세로 (13-1 · 20-7 · pc-129) */}
        <StackConfirmDialog
          open={orig !== null}
          onOpenChange={(o) => (o ? undefined : setOrig(null))}
          testId="original-total-dialog"
          title={t(`${rk}.original-total-title`)}
          body={t(`${rk}.original-total-body`, { original: fmtMoney(orig?.original ?? 0), saved: fmtMoney(orig?.saved ?? 0) })}
          choices={[
            {
              label: t(`${rk}.original-total-keep`),
              testId: "original-total-keep",
              variant: "brandSolid",
              onClick: () => {
                const o = orig;
                setOrig(null);
                if (o) void finish(o.visitId, "replace", rows, o.original);
              },
            },
            {
              label: t(`${rk}.original-total-replace`),
              testId: "original-total-replace",
              variant: "neutralOutline",
              onClick: () => {
                const o = orig;
                setOrig(null);
                if (o) void finish(o.visitId, "replace", rows, o.saved, o.original);
              },
            },
            { label: t(`${rk}.original-total-cancel`), testId: "original-total-cancel", variant: "ghost", onClick: () => setOrig(null) },
          ]}
        />
      </Frame>
    );
  }

  if (phase.kind === "reading")
    return (
      <Frame>
        <ScreenTopBar variant="plain" title={t("screens.receipt.loading.nav-title")} />
        <VStack align="center" justify="center" gap="x6" style={{ flex: 1, paddingBottom: "var(--seed-dimension-x16)" }} role="status" aria-busy="true" aria-label={t("screens.receipt.loading.loading-text")}>
          {/* 고른 영수증 사진이 있으면 그 사진 위에 스캔선만 겹친다 (Q-011 · 14절 15a) */}
          <div data-testid="reading-indicator" style={{ position: "relative", width: "calc(var(--seed-dimension-x16) * 3.5)", aspectRatio: "4 / 3", overflow: "hidden", borderRadius: "var(--seed-radius-r3)" }}>
            {photo ? <img src={photo} alt={""} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} /> : <ArtChain srcs={[NEW_ART("receipt-loading-scan-line.svg"), OLD_ART]} alt={t("screens.receipt.loading.loading-illustration-alt")} style={{ display: "block", width: "100%", height: "100%" }} />}
            <span className="scanline" aria-hidden />
            <span className="scanline-band" aria-hidden />
          </div>
          <VStack gap="x2" align="center" style={{ width: "100%" }}>
            <Text textStyle="t4Regular" color="fg.neutralMuted" data-testid="loading-text">
              {t("screens.receipt.loading.loading-text")}
            </Text>
            {/* 느린 읽기 안내 자리(두 줄 높이)를 처음부터 비워 둔다 — 6초에 나타나도 아래 요소가 밀리지 않는다 (20-4 · ui-detail:G) */}
            <div aria-live="polite" className="slow-note-slot" data-testid="loading-slow-slot">
              {slow ? (
                <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy slow-note" data-testid="loading-slow-note" style={{ textAlign: "center" }}>
                  {t("screens.receipt.loading.loading-slow-note")}
                </Text>
              ) : null}
            </div>
          </VStack>
          <ActionButton
            variant="ghost"
            size="medium"
            data-testid="loading-leave"
            onClick={() => {
              readToken.current++;
              if (readStep || init.phase === "read") goBack(basePathOf(targetId));
              else setPhase({ kind: "pick" });
            }}
            style={{ minHeight: "var(--seed-dimension-x12)" }}
          >
            {t("screens.receipt.loading.leave-button")}
          </ActionButton>
        </VStack>
      </Frame>
    );

  if (phase.kind === "error")
    return (
      <Frame>
        <ScreenTopBar variant="plain" title={t("screens.receipt.error.nav-title")} />
        <EmptyState
          art="receipt"
          image="illustrations/receipt-error-crumpled-receipt.svg"
          title={t("screens.receipt.error.error-title")}
          body={t("screens.receipt.error.read-error")}
          tid="read-error"
          action={
            // 같은 목적의 두 경로는 같은 폭 · 같은 높이로 나란히 — 왼쪽 테두리 · 오른쪽 채운 메인 (7절 F-REC)
            <div className="two-buttons">
              <ActionButton variant="neutralOutline" size="large" data-testid="pick-receipt" onClick={() => void pick()} style={btn}>
                {t("screens.receipt.default.pick-receipt")}
              </ActionButton>
              <ActionButton variant="brandSolid" size="large" data-testid="retake-receipt" onClick={() => void goCamera(readStep ? "read" : "default", targetId)} style={btn}>
                {t("screens.receipt.error.retake-receipt")}
              </ActionButton>
            </div>
          }
          secondary={
            <ActionButton variant="ghost" size="medium" data-testid="skip" onClick={() => (targetId ? void navigate(`/visit-detail/${targetId}`, { replace: true }) : goToLibrary())} style={{ ...btn, minHeight: "var(--seed-dimension-x12)" }}>
              {t(targetId ? "screens.receipt.error.skip-to-visit" : "screens.receipt.error.skip")}
            </ActionButton>
          }
        />
      </Frame>
    );

  // 연결 · 서버 · 시간 초과 · 요청 수 제한 — 사진은 그대로이고 읽는 길만 막혔다. 같은 사진으로 다시 읽는 길만 준다 (F3-f · 20-2)
  if (phase.kind === "error-connection") {
    const limited = phase.reason === "rate-limited";
    const retry = () => {
      // 요청 수 제한 중이면 서버를 부르지 않고 남은 시간만 새로 보인다 · 단추는 막지 않는다 (pc-107)
      const left = rateWaitLeft();
      if (left > 0) {
        setShownWait(left);
        setFlash((n) => n + 1);
        return;
      }
      read(takenAtRef.current);
    };
    return (
      <Frame>
        <ScreenTopBar variant="plain" title={t(`${kk0}.error-connection.nav-title`)} />
        <EmptyState
          art="receipt"
          image="illustrations/receipt-error-connection-receipt-signal.svg"
          title={t(`${kk0}.error-connection.error-title`)}
          body={limited ? t(`${kk0}.error-connection.error-body-rate-limited`, { wait: waitText(shownWait) }) : t(`${kk0}.error-connection.error-body-${phase.reason}`)}
          tid="read-error-connection"
          titleTid="error-title"
          bodyTid="error-body"
          bodyFlash={limited ? flash : undefined}
          live
          noticeInline
          notice={
            <PrivacyNote form="box" testId="receipt-ocr-notice" summaryKey={`${kk0}.default.receipt-ocr-notice`} toggleKey={`${kk0}.default.privacy-detail-toggle`} detailKey={`${kk0}.default.privacy-detail`} />
          }
          action={
            <ActionButton variant="brandSolid" size="large" data-testid="retry-read" onClick={retry} style={btn}>
              {t(`${kk0}.error-connection.retry-read`)}
            </ActionButton>
          }
        />
      </Frame>
    );
  }

  // 이번 달 읽기 한도 — 서비스 전체 몫이라 사용자 탓이 아니다. 남은 건수 · 다시 시도 없이 직접 적는 길만 (F3-g · 20-2)
  if (phase.kind === "limit-reached")
    return (
      <Frame>
        <ScreenTopBar variant="plain" title={t(`${kk0}.limit-reached.nav-title`)} />
        <EmptyState
          art="receipt"
          image="illustrations/receipt-limit-reached-spool-calendar.svg"
          title={t(`${kk0}.limit-reached.limit-reached-note`)}
          body={t(`${kk0}.limit-reached.limit-reached-reset`)}
          tid="limit-reached"
          titleTid="limit-reached-note"
          titleSentences
          bodyTid="limit-reached-reset"
          live
          action={
            <ActionButton variant="brandSolid" size="large" data-testid="add-menu-by-hand" onClick={addMenuByHand} style={btn}>
              {t(`${kk0}.limit-reached.add-menu-by-hand`)}
            </ActionButton>
          }
        />
        {byHandSheet}
      </Frame>
    );

  // 로그인 안 함 — 사진을 고르기 전에 알린다. 찍기 · 고르기 버튼이 서지 않는다 (F3-i · 20-2)
  if (phase.kind === "login-required")
    return (
      <Frame>
        <ScreenTopBar variant="plain" title={t(`${kk0}.login-required.nav-title`)} />
        <EmptyState
          art="receipt"
          image="illustrations/receipt-login-required-receipt-account.svg"
          title={t(`${kk0}.login-required.${phase.expired ? "login-required-expired-note" : "login-required-note"}`)}
          tid="login-required"
          titleTid={phase.expired ? "login-required-expired-note" : "login-required-note"}
          titleSentences
          live
          action={
            <ActionButton
              variant="brandSolid"
              size="large"
              data-testid="login-for-receipt"
              onClick={() => {
                // 카카오에 다녀온 뒤에도 같은 영수증(방문 id 포함)으로 돌아오도록 연 곳을 남긴다 (pc-119)
                loginOrigin.setReceipt(targetId);
                if (loginOrigin.getIntro()) loginOrigin.setIntro("login");
                void navigate("/login");
              }}
              style={btn}
            >
              {t(`${kk0}.login-required.login-for-receipt`)}
            </ActionButton>
          }
          secondary={
            <ActionButton variant="neutralOutline" size="medium" data-testid="add-menu-by-hand" onClick={addMenuByHand} style={{ ...btn, minHeight: "var(--seed-dimension-x12)" }}>
              {t(`${kk0}.login-required.add-menu-by-hand`)}
            </ActionButton>
          }
        />
        {byHandSheet}
      </Frame>
    );

  // 방문 상세 길에서 로그인했는데 그 방문이 지금 보관함에 없다(옮기지 않은 기록) — 기록함 길과 같게 읽고, 붙일 방문은 시트에서 고른다 (pc-120)
  const hiddenNote = Boolean(targetId) && visits !== null && target === null;
  return (
    <Frame
      bottom={
        <div className="bottom-bar">
          <VStack gap="x2">
            <div className="two-buttons">
              <ActionButton variant="neutralOutline" size="large" data-testid="pick-receipt" onClick={() => void pick()} style={btn}>
                {t("screens.receipt.default.pick-receipt")}
              </ActionButton>
              <ActionButton variant="brandSolid" size="large" data-testid="take-receipt" onClick={() => void goCamera("default", targetId)} style={btn}>
                {t("screens.receipt.default.take-receipt")}
              </ActionButton>
            </div>
          </VStack>
        </div>
      }
    >
      <ScreenTopBar variant="plain" title={t("screens.receipt.default.nav-title")} />
      <Gutter style={{ flex: 1, display: "flex", flexDirection: "column", gap: hiddenNote ? "var(--seed-dimension-x3)" : "var(--seed-dimension-x8)", paddingTop: hiddenNote ? "var(--seed-dimension-x3)" : "var(--seed-dimension-x4)", paddingBottom: "var(--seed-dimension-x3)" }}>
        {hiddenNote ? (
          <Note testId="for-visit-hidden-note">
            <Sentences text={t("screens.receipt.default.for-visit-hidden-note")} />
          </Note>
        ) : null}
        {/* 안내 그림 자리 — 눌리지 않는다. 점선 없음 (Q-027): 누르는 것은 아래 「영수증 사진 고르기」 하나 */}
        <Box data-testid="pick-area" display="flex" alignItems="center" justifyContent="center" background="bg.neutralWeak" style={{ aspectRatio: "4 / 3", borderRadius: "var(--seed-radius-r3)", boxSizing: "border-box" }}>
          <img src={OLD_ART} alt={""} style={{ display: "block", width: "60%", height: "auto" }} />
        </Box>
        <VStack gap="x2" style={hiddenNote ? { marginTop: "var(--seed-dimension-x5)" } : undefined}>
          <Text textStyle="t5Bold" color="fg.neutral" className="copy">
            {t("screens.receipt.default.guide")}
          </Text>
          <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy">
            {t("screens.receipt.default.guide-detail")}
          </Text>
          {/* 고지는 본문 안 — 안내 글 바로 아래 x3 (규칙 20-20 · 하단 바에는 버튼만) */}
          <div style={{ marginTop: "var(--seed-dimension-x1)" }}>
            <PrivacyNote form="box" testId="receipt-ocr-notice" summaryKey="screens.receipt.default.receipt-ocr-notice" toggleKey="screens.receipt.default.privacy-detail-toggle" detailKey="screens.receipt.default.privacy-detail" />
          </div>
        </VStack>
      </Gutter>
    </Frame>
  );
}

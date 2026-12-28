import { ActionButton, Badge, HStack, List, Text, VStack } from "@seed-design/react";
import { NumberedSteps } from "../../components/custom/NumberedSteps/index.tsx";
import { PickedPhotoBundle } from "../../components/custom/PickedPhotoBundle/index.tsx";
import { ArtChain } from "../../ui/Art.tsx";
import { useEffect, useRef, useState } from "react";
import { ProgressBar } from "../../components/custom/ProgressBar/index.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { fmtNumber } from "../../lib/format.ts";
import { navigate } from "../../lib/router.tsx";
import { takePending } from "../../lib/upload.ts";
import { pickForScan } from "../../lib/readBatch.ts";
import { AppSoonDialog } from "../../ui/AppSoonDialog.tsx";
import { AFTER_ROLL, Phrases, Sentences } from "../../ui/Copy.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { crossfade } from "../../lib/crossfade.ts";
import { EmptyState } from "../../ui/States.tsx";
import { ScanDone, loadFound } from "./Done.tsx";
import type { DoneStatus } from "./Done.tsx";

type Status = { phase: "idle" } | { phase: "running"; percent: number; found: number; done?: number; total?: number } | ({ phase: "done" } & DoneStatus) | { phase: "empty" };

const home = () => void navigate("/home", { replace: true });
const bottomPad = { paddingBottom: "calc(var(--seed-dimension-spacing-y-screen-bottom) + var(--seed-safe-area-bottom, 0px))" } as const;

/** 숫자가 막대와 함께 직선으로 오른다 — 건너뛰지 않는다 (6-12) */
function useTween(target: number, ms: number) {
  const [v, setV] = useState(target);
  const from = useRef(target);
  useEffect(() => {
    const start = performance.now();
    const a = from.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || a === target) {
      from.current = target;
      setV(target);
      return;
    }
    let raf = 0;
    const tick = (now: number) => {
      // 아래도 막는다 — 첫 rAF 시각이 효과 안에서 잰 start 보다 이르면 음수가 나와 「-1%」가 한 프레임 비쳤다 (rv-r2-60)
      const p = Math.max(0, Math.min(1, (now - start) / ms));
      const cur = a + (target - a) * p;
      from.current = cur;
      setV(Math.round(cur));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, ms]);
  return v;
}

export default function Scan() {
  const [fetched, setStatus] = useState<Status | null>(null);
  // 완료 응답이 오면 막대를 100% 로 채우고 d6(300ms) 머문 뒤 완료 화면으로 바꾼다 (6-12)
  // 머무는 동안인지는 그리는 순간에 바로 계산한다 — 효과로 늦게 켜면 완료 화면이 한 프레임 번쩍인다 (rv-r2-31)
  const [released, setReleased] = useState(false);
  const lastRunning = useRef<Extract<Status, { phase: "running" }> | null>(null);
  useEffect(() => {
    if (fetched?.phase === "running") {
      lastRunning.current = fetched;
      if (released) setReleased(false);
    }
    if (fetched?.phase === "done" && lastRunning.current && !released) {
      const id = window.setTimeout(() => {
        // 진행 화면 → 완료 화면은 겹쳐 바뀐다 — 빈 프레임 없이 (rv-r2-26)
        crossfade(() => {
          lastRunning.current = null;
          setReleased(true);
        });
      }, 700 + 300);
      return () => window.clearTimeout(id);
    }
  }, [fetched, released]);
  const holding = fetched?.phase === "done" && lastRunning.current !== null && !released;
  // 머무는 100% 에서는 장 수 · 찾은 건수도 완료 응답의 값으로 채운다 — 100% 인데 32/42장 · 6건이던 어긋남 (rv-r2-31)
  const status: Status | null =
    holding && lastRunning.current && fetched?.phase === "done"
      ? { ...lastRunning.current, percent: 100, found: fetched.visits, ...(lastRunning.current.total !== undefined ? { done: fetched.photos, total: fetched.photos } : {}) }
      : fetched;
  const running = status?.phase === "running" ? status : null;
  // 퍼센트 · 장 수 · 찾은 건수는 같은 진행값(같은 시간 · 같은 직선)으로 함께 오른다
  const shownPercent = useTween(running ? running.percent : 0, 700);
  const shownDone = useTween(running?.done ?? 0, 700);
  const shownFound = useTween(running ? running.found : 0, 700);
  const [tick, setTick] = useState(0);
  const [soon, setSoon] = useState(false);

  // 완료 응답이 오면 그 방문들을 미리 읽어 둔다 — 100% 머무는 동안 받아 두면 완료 화면이 빈 칸 없이 선다
  const doneIds = fetched?.phase === "done" ? (fetched.ids ?? []).join(",") : "";
  useEffect(() => {
    if (fetched?.phase === "done" && doneIds) void loadFound(doneIds.split(","));
  }, [fetched?.phase, doneIds]);

  useEffect(() => {
    let alive = true;
    api<Status>("/api/scan/status").then((s) => alive && setStatus(s));
    return () => {
      alive = false;
    };
  }, [tick]);

  // 진행 중이면 응답을 다시 받는다
  useEffect(() => {
    if (fetched?.phase !== "running") return;
    const id = window.setTimeout(() => setTick((n) => n + 1), 700);
    return () => window.clearTimeout(id);
  }, [fetched, tick]);

  const begin = async (items: { takenAt: string; photo?: string; gps?: { lat: number; lng: number } }[]) => {
    await api("/api/scan/start", { method: "POST", body: { items } });
    setTick((n) => n + 1);
  };

  // 홈 · 소개에서 사진을 고르고 넘어왔으면 바로 읽기 시작한다
  useEffect(() => {
    const items = takePending();
    if (items.length) void begin(items);
  }, []);

  // 사진 고르기 — 창 · 안내 시트를 닫으면(취소) 그대로 둔다. 하나도 못 읽으면 등록 확인의 읽지 못함 화면으로 (F27 · F28)
  const start = async () => {
    const items = await pickForScan();
    if (items === null || items === "failed") return;
    await begin(items);
  };

  /** 다시 읽었거나 다시 고른 사진이 더해진 뒤의 결과 — 연출은 다시 하지 않는다 */
  const added = (ids: string[], photos: number) =>
    setStatus((cur) => (cur && cur.phase === "done" ? { ...cur, ids, photos: cur.photos + photos, visits: ids.length, settled: true } : cur));

  if (!status) return null;
  const topbar = <ScreenTopBar variant="plain" title={t("screens.scan.default.nav-title")} />;

  if (status.phase === "empty")
    return (
      <Frame>
        {topbar}
        <EmptyState
          art="scan-photos"
          image="illustrations/scan-empty-empty-frame-bowl.svg"
          title={t("screens.scan.empty.empty-title")}
          body={t("screens.scan.empty.empty-body")}
          bodyPhrases
          action={
            <ActionButton variant="brandSolid" size="large" data-testid="go-home" onClick={home} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
              {t("screens.scan.empty.go-home")}
            </ActionButton>
          }
          secondary={
            <ActionButton variant="neutralWeak" size="medium" className="wrap-btn wrap-btn--medium" data-testid="pick-photo" onClick={start} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
              {t("screens.scan.empty.pick-photo")}
            </ActionButton>
          }
        />
      </Frame>
    );

  if (status.phase === "running")
    return (
      <Frame>
        {topbar}
        <Gutter style={{ flex: 1, display: "flex", flexDirection: "column", gap: "var(--seed-dimension-x12)", paddingTop: "var(--seed-dimension-x6)" }}>
          <VStack gap="x3">
            <Text textStyle="t7Bold" color="fg.neutral" className="copy">
              {t("screens.scan.loading.scan-title")}
            </Text>
            <VStack gap="x3" style={{ paddingTop: "var(--seed-dimension-x3)" }}>
              <HStack justify="space-between" className="baseline">
                <VStack gap="x1">
                  {status.total !== undefined ? (
                    <Text textStyle="t3Regular" color="fg.neutralMuted" className="tnum" data-testid="scan-progress-label">
                      {t("screens.scan.loading.scan-progress-label", { done: fmtNumber(shownDone), total: fmtNumber(status.total) })}
                    </Text>
                  ) : null}
                  <Text textStyle="t3Regular" color="fg.neutralMuted">
                    {t("screens.scan.loading.found-count", { n: fmtNumber(shownFound) })}
                  </Text>
                </VStack>
                <Text textStyle="t8Bold" color="fg.neutral" className="tnum" data-testid="scan-progress">
                  {t("screens.scan.loading.scan-progress", { percent: shownPercent })}
                </Text>
              </HStack>
              <ProgressBar value={shownPercent} step={0} label={t("screens.scan.loading.scan-title")} />
            </VStack>
          </VStack>
          <ArtChain srcs={["/assets/2d-graphic/illustrations/scan-loading-photo-scan.svg", "/assets/2d-graphic/illustrations/scan-photos-a.svg"]} alt={t("screens.scan.loading.scan-illustration-alt")} style={{ display: "block", alignSelf: "center", width: "calc(var(--seed-dimension-x16) * 3.5)", height: "auto" }} />
        </Gutter>
        <div data-toast-avoid><Gutter style={bottomPad}>
          <VStack gap="x3" align="stretch">
            <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy">
              <Sentences text={t("screens.scan.loading.leave-note")} />
            </Text>
            <ActionButton variant="neutralWeak" size="medium" className="wrap-btn wrap-btn--medium" data-testid="leave-button" onClick={home} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
              {t("screens.scan.loading.leave-button")}
            </ActionButton>
          </VStack>
        </Gutter></div>
      </Frame>
    );

  if (status.phase === "done") return <ScanDone status={status} onAdded={added} />;

  // idle — 고른 사진 묶음 + 단계 안내 + 사진 고르기 (온보딩 3쪽과 같은 그림 · 같은 단계 목록 · 23-4)
  // 주 버튼은 다른 화면과 같은 하단 고정 바(26-6). 「사진첩 전체 자동 정리」 준비중 줄은 본문 맨 끝(단계 목록 아래)
  return (
    <Frame
      bottom={
        <div className="bottom-bar">
          <ActionButton variant="brandSolid" size="large" data-testid="start-photo-pick" onClick={start} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
            {t("screens.scan.default.start-photo-pick")}
          </ActionButton>
        </div>
      }
    >
      {topbar}
      <Gutter style={{ paddingTop: "var(--seed-dimension-x4)", paddingBottom: "var(--seed-dimension-x5)" }}>
        <PickedPhotoBundle stage="compact" alt={t("screens.scan.default.intro-visual-alt")} />
        <div style={{ paddingTop: "var(--seed-dimension-x6)" }}>
          <Text textStyle="t7Bold" color="fg.neutral" className="copy">
            {t("screens.scan.default.scan-title")}
          </Text>
        </div>
        <div style={{ paddingTop: "var(--seed-dimension-x4)" }}>
          <NumberedSteps testId="step-list" items={[1, 2, 3].map((n) => ({ name: t(`common.steps.name-${n}`), description: t(`screens.scan.default.step-${n}`) }))} />
        </div>
        {/* 사진첩 전체 자동 정리는 웹에서 못 한다 — 「준비중」 배지와 함께 눌리는 보조 줄 (design-rules 12-2 · 26-6). 단계 목록 아래 x6 → 구분선 → x3 → 줄 */}
        <div style={{ marginTop: "var(--seed-dimension-x6)", paddingTop: "var(--seed-dimension-x3)", borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" }}>
          <List.Root>
            <List.Item role="button" tabIndex={0} className="row-press" data-testid="scan-all-button" onClick={() => setSoon(true)} onKeyDown={(e) => (e.key === "Enter" || e.key === " " ? (e.preventDefault(), setSoon(true)) : undefined)} style={{ minHeight: "var(--seed-dimension-x12)", paddingInline: 0 }}>
              <List.Content>
                <List.Title style={{ color: "var(--seed-color-fg-neutral-muted)" }}>{t("screens.scan.default.scan-all-button")}</List.Title>
                <List.Detail>
                  <Phrases text={t("screens.scan.default.scan-all-body")} at={AFTER_ROLL} />
                </List.Detail>
              </List.Content>
              <List.Suffix>
                <Badge variant="outline" tone="neutral" size="medium" className="nowrap" data-testid="soon-badge">
                  {t("common.soon-badge")}
                </Badge>
              </List.Suffix>
            </List.Item>
          </List.Root>
        </div>
      </Gutter>
      <AppSoonDialog feature={soon ? "scan-all" : null} onClose={() => setSoon(false)} />
    </Frame>
  );
}

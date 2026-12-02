import { ActionButton, Badge, Box, Callout, HStack, List, Text, VStack } from "@seed-design/react";
import { PhotoSlot } from "../../components/custom/PhotoSlot/index.tsx";
import type { VisitView } from "../../lib/types.ts";
import { ArtChain } from "../../ui/Art.tsx";
import { useEffect, useRef, useState } from "react";
import { ProgressBar } from "../../components/custom/ProgressBar/index.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { bindCount, fmtNumber } from "../../lib/format.ts";
import { navigate } from "../../lib/router.tsx";
import { pickFiles, preparePicked, takePending } from "../../lib/upload.ts";
import { AppSoonDialog } from "../../ui/AppSoonDialog.tsx";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { crossfade } from "../../lib/crossfade.ts";
import { EmptyState } from "../../ui/States.tsx";
import { exportWithToast } from "../../ui/ResultToast.tsx";

type Status = { phase: "idle" } | { phase: "running"; percent: number; found: number; done?: number; total?: number } | { phase: "done"; photos: number; visits: number; places: number; firstSaved?: boolean; ids?: string[]; needsCheck?: number } | { phase: "empty" };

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

  const [found, setFound] = useState<VisitView[] | null>(null);
  // 정리가 끝나면 이번 정리로 만든 방문(응답의 id 목록)의 썸네일 띠(최대 4)와, 그 가운데 식당 빈 방문 수를 보여 준다 (Q-042 · rv-q03)
  const doneIds = status?.phase === "done" ? (status.ids ?? []).join(",") : "";
  useEffect(() => {
    if (status?.phase !== "done") return;
    const ids = doneIds ? doneIds.split(",") : [];
    api<{ visits: VisitView[] }>("/api/visits").then((b) => setFound(ids.map((id) => b.visits.find((v) => v.id === id)).filter((v): v is VisitView => Boolean(v))));
  }, [status?.phase, doneIds]);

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

  const begin = async (items: { takenAt: string; photo?: string }[]) => {
    await api("/api/scan/start", { method: "POST", body: { items } });
    setTick((n) => n + 1);
  };

  // 홈 · 소개에서 사진을 고르고 넘어왔으면 바로 읽기 시작한다
  useEffect(() => {
    const items = takePending();
    if (items.length) void begin(items);
  }, []);

  // 사진 고르기 — 창을 닫으면(취소) 그대로 둔다
  const start = async () => {
    const files = await pickFiles(true);
    if (files.length === 0) return;
    await begin(await preparePicked(files));
  };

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
          action={
            <ActionButton variant="brandSolid" size="large" data-testid="go-home" onClick={home} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
              {t("screens.scan.empty.go-home")}
            </ActionButton>
          }
          secondary={
            <ActionButton variant="neutralWeak" size="medium" data-testid="pick-photo" onClick={start} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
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
            <ActionButton variant="neutralWeak" size="medium" data-testid="leave-button" onClick={home} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
              {t("screens.scan.loading.leave-button")}
            </ActionButton>
          </VStack>
        </Gutter></div>
      </Frame>
    );

  if (status.phase === "done") {
    const dk = status.firstSaved ? "screens.scan.done-first-saved" : "screens.scan.done";
    return (
      <Frame>
        {topbar}
        <Gutter style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", gap: "var(--seed-dimension-x6)" }}>
          <VStack align="center" style={{ paddingBottom: "var(--seed-dimension-x2)" }}>
            <ArtChain srcs={["/assets/2d-graphic/illustrations/scan-done-book-stamped.svg", "/assets/2d-graphic/illustrations/empty-records-a.svg"]} alt={t(`${dk}.done-illustration-alt`)} style={{ display: "block", width: "calc(var(--seed-dimension-x16) * 3.5)", height: "auto" }} />
          </VStack>
          <VStack gap="x3">
            <Text textStyle="t8Bold" color="fg.neutral" className="copy" data-testid="result-summary">
              {bindCount(t(`${dk}.result-summary`, { photos: fmtNumber(status.photos), visits: fmtNumber(status.visits) }))}
            </Text>
            <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy">
              {t(`${dk}.result-detail`, { places: fmtNumber(status.places) })}
            </Text>
            {/* 찾은 방문 썸네일 최대 4장 한 줄 + 확인 필요 사실 한 줄 (Q-042) */}
            {found && found.length ? (
              <HStack gap="x2" data-testid="found-thumbs" style={{ paddingTop: "var(--seed-dimension-x3)" }}>
                {found.slice(0, 4).map((v) => (
                  <PhotoSlot key={v.id} src={v.photo} ratio="1/1" width="var(--seed-dimension-x14)" radius="r2" category={v.category} />
                ))}
                {found.length > 4 ? (
                  <Box display="flex" alignItems="center" justifyContent="center" background="bg.neutralWeak" data-testid="thumb-more" style={{ width: "var(--seed-dimension-x14)", height: "var(--seed-dimension-x14)", borderRadius: "var(--seed-radius-r2)", flexShrink: 0 }}>
                    <Text textStyle="t4Bold" color="fg.neutralMuted" className="tnum">
                      {t(`${dk}.thumb-more`, { n: fmtNumber(found.length - 4) })}
                    </Text>
                  </Box>
                ) : null}
              </HStack>
            ) : null}
            {(status.needsCheck ?? 0) > 0 ? (
              <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="needs-check-line" style={{ paddingTop: "var(--seed-dimension-x3)" }}>
                <Sentences text={t(`${dk}.needs-check-line`, { n: fmtNumber(status.needsCheck ?? 0) })} />
              </Text>
            ) : null}
            {status.firstSaved ? (
              <Callout.Root tone="neutral" data-testid="first-save-note" style={{ borderRadius: "var(--seed-radius-r3)", marginTop: "var(--seed-dimension-x3)" }}>
                <Callout.Content>
                  <Callout.Description className="copy">
                    <Sentences text={t(`${dk}.first-save-note`)} />
                  </Callout.Description>
                  <Callout.Link data-testid="export-from-note" onClick={() => void exportWithToast()} data-hit="x12">
                    {t(`${dk}.export-from-note`)}
                  </Callout.Link>
                </Callout.Content>
              </Callout.Root>
            ) : null}
          </VStack>
        </Gutter>
        <div data-toast-avoid><Gutter style={bottomPad}>
          <ActionButton variant="brandSolid" size="large" data-testid="go-home" onClick={home} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
            {t(`${dk}.go-home`)}
          </ActionButton>
        </Gutter></div>
      </Frame>
    );
  }

  // idle — 단계 안내 + 사진 고르기
  const steps = ["step-1", "step-2", "step-3"];
  return (
    <Frame>
      {topbar}
      <Gutter style={{ flex: 1, display: "flex", flexDirection: "column", gap: "var(--seed-dimension-x8)", paddingTop: "var(--seed-dimension-x4)" }}>
        <VStack align="center">
          <img src="/assets/2d-graphic/illustrations/scan-photos-a.svg" alt={""} style={{ display: "block", width: "calc(var(--seed-dimension-x16) * 3.5)", height: "auto" }} />
        </VStack>
        <Text textStyle="t7Bold" color="fg.neutral" className="copy">
          {t("screens.scan.default.scan-title")}
        </Text>
        <VStack gap="x4" data-testid="step-list" style={{ margin: 0, padding: 0 }}>
          {steps.map((s, i) => (
            <HStack key={s} gap="x3" align="flex-start">
              <Box display="flex" alignItems="center" justifyContent="center" flexShrink={0} style={{ width: "var(--seed-dimension-x6)", height: "var(--seed-dimension-x6)", borderRadius: "var(--seed-radius-full)", border: "1px solid var(--seed-color-fg-neutral-subtle)" }}>
                <Text textStyle="t2Bold" color="fg.neutralMuted" className="tnum">
                  {fmtNumber(i + 1)}
                </Text>
              </Box>
              <Text textStyle="t4Regular" color="fg.neutral" className="copy">
                <Sentences text={t(`screens.scan.default.${s}`)} />
              </Text>
            </HStack>
          ))}
        </VStack>
      </Gutter>
      <div data-toast-avoid><Gutter style={bottomPad}>
        <ActionButton variant="brandSolid" size="large" data-testid="start-photo-pick" onClick={start} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
          {t("screens.scan.default.start-photo-pick")}
        </ActionButton>
        {/* 사진첩 전체 자동 정리는 웹에서 못 한다 — 「준비중」 배지와 함께 눌리는 보조 줄 (design-rules 12-2) */}
        <div style={{ marginTop: "var(--seed-dimension-x3)", borderTop: "1px solid var(--seed-color-stroke-neutral-muted)" }}>
          <List.Root>
            <List.Item role="button" tabIndex={0} className="row-press" data-testid="scan-all-button" onClick={() => setSoon(true)} onKeyDown={(e) => (e.key === "Enter" || e.key === " " ? (e.preventDefault(), setSoon(true)) : undefined)} style={{ minHeight: "var(--seed-dimension-x12)", paddingInline: 0 }}>
              <List.Content>
                <List.Title style={{ color: "var(--seed-color-fg-neutral-muted)" }}>{t("screens.scan.default.scan-all-button")}</List.Title>
                <List.Detail>{t("screens.scan.default.scan-all-body")}</List.Detail>
              </List.Content>
              <List.Suffix>
                <Badge variant="outline" tone="neutral" size="medium" className="nowrap" data-testid="soon-badge">
                  {t("common.soon-badge")}
                </Badge>
              </List.Suffix>
            </List.Item>
          </List.Root>
        </div>
      </Gutter></div>
      <AppSoonDialog feature={soon ? "scan-all" : null} onClose={() => setSoon(false)} />
    </Frame>
  );
}

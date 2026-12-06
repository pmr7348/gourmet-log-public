import { ActionButton, BottomSheet, Box, Callout, HStack, PrefixIcon, SuffixIcon, Text, VStack } from "@seed-design/react";
import { useLayoutEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import type { AccountStatus } from "../../lib/accountTypes.ts";
import { api } from "../../lib/api.ts";
import { loginOrigin } from "../../lib/auth/fake.ts";
import { t } from "../../lib/content.ts";
import { dateShort, documentPath, markSeen, pickBandNotice } from "../../lib/policy-notices.ts";
import type { NoticeView } from "../../lib/policy-notices.ts";
import { goBack, navigate, prevLoc } from "../../lib/router.tsx";
import { useEffect } from "react";
import { pickForRecord } from "../../lib/upload.ts";
import type { VisitView } from "../../lib/types.ts";
import { useRemote } from "../../lib/useApi.ts";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { BlockedBanner } from "../../ui/BlockedBanner.tsx";
import { PolicyNoticeBand } from "../../ui/PolicyNoticeBand.tsx";
import { Sentences } from "../../ui/Copy.tsx";
import { clearScanResult } from "../../lib/scanResult.ts";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { EmptyState, SkeletonHomeHead, SkeletonVisitMonths } from "../../ui/States.tsx";
import { VisitMonths, useInit } from "../../ui/lists.tsx";

type Body = { visits: VisitView[]; total: number; needsCheck: number; hasPlaces: boolean };
type Init = { view?: "needs-check"; blocked?: boolean };

const hit = { minWidth: "var(--seed-dimension-x12)", minHeight: "var(--seed-dimension-x12)" } as const;


type BandKind = "account-deleted" | "upload-late" | "logged-out" | "nudge";
/** 보조 띠 한 번에 하나 — 계정 지워짐 > 올리지 못한 기록 > 로그아웃 안내 > 권유 (17-2) */
function pickBand(a: AccountStatus | null): BandKind | null {
  if (!a) return null;
  if (a.bands.accountDeleted) return "account-deleted";
  if (a.bands.uploadLate) return "upload-late";
  if (a.bands.loggedOut === "band") return "logged-out";
  if (a.bands.nudge) return "nudge";
  return null;
}

/** 기록함 보조 띠 (17-2) — Callout tone=neutral 한 문법: 띠 전체가 열기 버튼 + 오른쪽 끝 닫기(눌림 48×48). 독촉 금지: 색 · 아이콘 · 배지 없음 */
function Band({ text, action, openLabel, dismissLabel, openId, dismissId, onOpen, onDismiss, closing }: { text: string; action: string; openLabel: string; dismissLabel: string; openId: string; dismissId: string; onOpen: () => void; onDismiss?: () => void; closing?: boolean }) {
  const [pressed, setPressed] = useState(false);
  return (
    <Callout.Root tone="neutral" className="home-band" data-testid="band" data-pressed={pressed ? "" : undefined} data-closing={closing ? "" : undefined}>
      <button type="button" className="home-band__open focusable" data-testid={openId} aria-label={openLabel} onClick={onOpen} onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)} onPointerCancel={() => setPressed(false)}>
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy tnum home-band__text">
          {text}
          <span className="home-band__sep" aria-hidden />
          <span className="home-band__link">{action}</span>
        </Text>
      </button>
      {onDismiss ? (
        <Callout.CloseButton className="home-band__close" data-testid={dismissId} aria-label={dismissLabel} onClick={onDismiss}>
          <Ico svg={svgs.close} size="x4" color="fg.neutralMuted" />
        </Callout.CloseButton>
      ) : null}
    </Callout.Root>
  );
}

export default function Home() {
  const init = useInit<Init>("home");
  if (!init) return null;
  return <HomeBody init={init} />;
}

function HomeBody({ init }: { init: Init }) {
  // 보기 전환은 주소(?view=)에 남긴다 — 브라우저 뒤로 가기로 전체 기록함에 돌아온다 (rv-01)
  const fromUrl = new URLSearchParams(window.location.search).get("view") === "needs-check";
  const view: "needs-check" | undefined = init.view ?? (fromUrl ? "needs-check" : undefined);
  const [sheet, setSheet] = useState(false);
  // 정리 · 한 장 저장의 「아직 안 찍음」 표시는 기록함에 닿으면 모두 지운다 (flows · 표시의 수명)
  useEffect(() => clearScanResult(), []);
  const data = useRemote<Body>(`/api/visits${view ? `?view=${view}` : ""}`);
  // 계정 상태 — 띠 조건은 목록과 같이 받아 둔 뒤에 그린다(띠가 뒤늦게 서서 목록을 밀어내지 않게 · 17-2)
  const account = useRemote<AccountStatus>("/api/account");
  const acct = account.status === "ready" ? account.data : null;
  const [bandClosed, setBandClosed] = useState(false);
  // 접기 (21-3) — 기존 보조 띠 → 근처 진입 순. 변경 안내 띠 · 계정 지워짐 한 줄은 접지 않는다
  const [foldBand, setFoldBand] = useState(false);
  const [foldNear, setFoldNear] = useState(false);
  const slotRef = useRef<HTMLDivElement>(null);
  const nearRef = useRef<HTMLDivElement>(null);
  // 변경 안내 띠의 대상 건 — 이 열기에서 한 번 정한다(닫은 직후 다음 건은 이 열기 동안 서지 않는다 · pc-140)
  const [noticeView] = useState<NoticeView | null>(() => pickBandNotice());
  const [noticeClosing, setNoticeClosing] = useState(false);
  const [noticeClosed, setNoticeClosed] = useState(false);
  const k = view === "needs-check" ? "screens.home.needs-check" : "screens.home.default";
  const accountPending = account.status === "loading";
  const ready = data.status === "ready" && !accountPending ? data.data : null;
  const empty = ready !== null && ready.total === 0;
  const loading = data.status === "loading" || accountPending;
  // 확인 필요가 0건이 되면 빈 카드 대신 기록함으로 바꿔 연다 (pc-48)
  const noneLeft = Boolean(view) && data.status === "ready" && data.data.visits.length === 0 && !init.view;
  useEffect(() => {
    if (noneLeft) void navigate("/home", { replace: true });
  }, [noneLeft]);
  // 부제 — 목록 줄이 그려지는 상태에만(식당 미정 보기 · 빈 기록함 · 전체 실패 오류는 서지 않는다 · 23-6)
  const subtitleStands = ready !== null && !empty && !view && data.status === "ready";
  const titleKey = loading ? "screens.home.loading.screen-title" : empty ? "screens.home.empty.screen-title" : init.blocked ? "screens.home.error.screen-title" : `${k}.screen-title`;

  // ── 보조 띠 (17-2) ─────────────────────────────────────
  const [bandClosing, setBandClosing] = useState(false);
  const band: BandKind | null = view || bandClosed || !ready || empty ? null : pickBand(acct);
  const dismiss = (b: BandKind) => {
    void api("/api/account/dismiss", { method: "POST", body: { band: b } });
    // 닫기: 투명도 d2 100ms → 높이 접힘 d4 200ms (접히는 동안 누름 안 받음). 같은 화면에서는 다른 띠가 이어 서지 않는다
    setBandClosing(true);
    window.setTimeout(() => setBandClosed(true), 320);
  };
  const openLogin = () => {
    loginOrigin.set("home");
    void navigate("/login");
  };
  const openBand = (b: BandKind) => {
    if (b === "nudge") {
      void api("/api/account/dismiss", { method: "POST", body: { band: "nudge" } });
      openLogin();
    } else if (b === "logged-out") openLogin();
    else {
      if (b === "account-deleted") void api("/api/account/dismiss", { method: "POST", body: { band: "account-deleted" } });
      void navigate("/settings");
    }
  };
  // ── 변경 안내 띠 (21-1 ~ 21-4) — 서는 곳: 목록이 보이는 전체 보기 · 빈 기록함. 확인 필요 보기 · 예시 모드 · loading · error 에는 서지 않는다
  const noticeStands = Boolean(noticeView) && !noticeClosed && !view && acct?.mode !== "demo" && !init.blocked && ready !== null;
  const closeNotice = (after: () => void) => {
    // 읽은 것으로 저장(저장이 안 돼도 이 열기 동안은 접힌다)
    if (noticeView) markSeen(noticeView.notice.id);
    after();
  };
  const dismissNotice = () =>
    closeNotice(() => {
      // 닫기: 투명도 d2 → 높이 접힘 d4 (접히는 동안 누름 안 받음) · 끝나면 초점은 다음 요소(화면 제목 줄)로
      setNoticeClosing(true);
      window.setTimeout(() => {
        setNoticeClosed(true);
        document.getElementById("home-title")?.focus({ preventScroll: true });
      }, 320);
    });
  // 「보기」 — 읽음 저장만 하고 화면 상태는 바꾸지 않는다(떠나는 화면이 움직이지 않는다)
  const openNotice = () =>
    closeNotice(() => {
      if (noticeView) void navigate(documentPath(noticeView.notice.document));
    });
  const noticeKeys = empty ? "screens.home.policy-notice-empty" : "screens.home.policy-notice";
  const noticeEl =
    noticeStands && noticeView ? (
      <div className={band === "account-deleted" ? "band-slot band-slot--tight" : "band-slot"} data-testid="policy-notice-slot" data-closing={noticeClosing ? "" : undefined}>
        <Gutter>
          <PolicyNoticeBand
            text={t(`${noticeKeys}.policy-notice-text-${noticeView.notice.document === "terms" ? "terms-" : ""}${noticeView.phase}`, { date: dateShort(noticeView.notice.effectiveDate) })}
            action={t(`${noticeKeys}.policy-notice-open`)}
            dismissLabel={t(`${noticeKeys}.policy-notice-dismiss`)}
            onOpen={openNotice}
            onDismiss={dismissNotice}
          />
        </Gutter>
      </div>
    ) : null;

  // 360×800 접는 규칙 (pc-79 · 21-3) — 첫 방문 카드 아랫면이 하단 「올리기」 바 윗면 위에 들어와야 한다.
  // 순서: ① 기존 보조 띠(계정 지워짐 제외) ② 근처 진입 ③ 그래도 안 들어오면 받아들인다. 닫은 것으로 세지 않는다.
  // 첫 그림 전에 판단한다(useLayoutEffect — 보였다 사라지는 깜빡임 없음 · 모션 없음)
  useLayoutEffect(() => {
    if (!ready || empty || view) return;
    const check = () => {
      const card = document.querySelector<HTMLElement>('[data-testid^="visit-"]');
      const bar = document.querySelector<HTMLElement>(".bottom-bar");
      if (!card) return;
      const els = [slotRef.current, nearRef.current];
      const was = els.map((el) => el?.hasAttribute("data-folded") ?? false);
      for (const el of els) el?.removeAttribute("data-folded"); // 같은 동기 구간에서 펴 보고 되돌린다 — 그려지지 않는다
      const limit = window.innerHeight - (bar?.getBoundingClientRect().height ?? 0);
      const natural = card.getBoundingClientRect().bottom + window.scrollY;
      const hBand = slotRef.current?.offsetHeight ?? 0;
      els.forEach((el, i) => was[i] && el?.setAttribute("data-folded", ""));
      const nextBand = natural > limit && hBand > 0;
      const nextNear = natural - (nextBand ? hBand : 0) > limit && nearRef.current !== null;
      setFoldBand(nextBand);
      setFoldNear(nextNear);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [band, ready, empty, view, noticeStands, noticeClosed, bandClosed]);

  // 앞 칸이 기록함 기본이면 그 칸으로 돌아가고, 아니면 기록함 기본으로 바꿔 연다 (pc-60)
  const backToAll = () => {
    const before = prevLoc();
    if (fromUrl && before && before.screen === "home" && !new URLSearchParams(before.search).has("view")) goBack("/home");
    else void navigate("/home", { replace: true });
  };
  const openVisit = (v: VisitView) => void navigate(`/visit-detail/${v.id}`);
  const openNeeds = () => {
    if (!ready) return;
    const unmatched = ready.visits.filter((v) => !v.placeId && !v.kept);
    // 1건이면 그 방문의 식당 정하기로 바로, 2건 이상이면 확인 필요 보기로 (F5-d)
    if (ready.needsCheck === 1 && unmatched[0]) void navigate(`/register-confirm/${unmatched[0].id}`);
    else void navigate("/home?view=needs-check");
  };

  // 기존 보조 띠 한 칸 — 위 간격: 묶음 맨 위는 x3, 그 아래 띠는 x2 (21-2). 계정 지워짐 한 줄은 접지 않는다
  const bandSlot = (foldable: boolean, order: number) => (
    <div ref={foldable ? slotRef : undefined} className={order > 0 ? "band-slot band-slot--tight" : "band-slot"} data-testid="band-slot" data-folded={foldable && foldBand ? "" : undefined} data-closing={bandClosing ? "" : undefined}>
      <Gutter>
        {band === "account-deleted" ? (
          <Band text={t("screens.home.default.account-deleted-band", { n: acct?.deletedBundle ?? 0 })} action={t("screens.home.default.account-deleted-band-action")} openLabel={t("screens.home.default.account-deleted-open")} dismissLabel={t("screens.home.default.account-deleted-dismiss")} openId="account-deleted-open" dismissId="account-deleted-dismiss" onOpen={() => openBand("account-deleted")} onDismiss={() => dismiss("account-deleted")} closing={bandClosing} />
        ) : band === "upload-late" ? (
          <Band text={t(acct?.expired ? "screens.home.upload-late.upload-late-band-expired" : "screens.home.upload-late.upload-late-band", { n: acct?.unsent ?? 0 })} action={t(acct?.expired ? "screens.home.upload-late.upload-late-band-expired-action" : "screens.home.upload-late.upload-late-band-action")} openLabel={t("screens.home.upload-late.upload-late-open")} dismissLabel={t("screens.home.upload-late.upload-late-dismiss")} openId="upload-late-open" dismissId="upload-late-dismiss" onOpen={() => openBand("upload-late")} onDismiss={() => dismiss("upload-late")} closing={bandClosing} />
        ) : band === "logged-out" ? (
          <Band text={t("screens.home.logged-out-list.logged-out-band")} action={t("screens.home.logged-out-list.logged-out-band-action")} openLabel={t("screens.home.logged-out-list.login-open")} dismissLabel={t("screens.home.logged-out-list.logged-out-dismiss")} openId="login-open" dismissId="logged-out-dismiss" onOpen={() => openBand("logged-out")} onDismiss={() => dismiss("logged-out")} closing={bandClosing} />
        ) : (
          <Band text={t("screens.home.login-nudge.login-nudge-banner")} action={t("screens.home.login-nudge.login-nudge-banner-action")} openLabel={t("screens.home.login-nudge.login-nudge-open")} dismissLabel={t("screens.home.login-nudge.login-nudge-dismiss")} openId="login-nudge-open" dismissId="login-nudge-dismiss" onOpen={() => openBand("nudge")} onDismiss={() => dismiss("nudge")} closing={bandClosing} />
        )}
      </Gutter>
    </div>
  );

  return (
    <Frame
      bottom={
        empty ? null : (
          <div className="bottom-bar bottom-bar--ledger">
            <ActionButton variant="brandSolid" size="large" data-testid="upload-button" onClick={() => setSheet(true)} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
              <PrefixIcon svg={svgs.camera} />
              {t("screens.home.default.upload-button")}
            </ActionButton>
          </div>
        )
      }
    >
      {/* 상단 영역(고정): 워드마크 lockup(높이 x9) + 지도 · 검색 · 설정 (아이콘 밑에 짧은 글자). 확인 필요 보기에서는 뒤로 가기 */}
      <ScreenTopBar
        variant="home"
        left={<img src="/assets/2d-graphic/logo/lockup-a.svg" alt={t("screens.revisit-notification.default.app-name")} style={{ display: "block", height: "var(--seed-dimension-x9)", width: "auto" }} />}
        right={
          data.status === "failed" ? null : (
            <HStack gap="x0_5" style={{ marginInlineEnd: "calc(var(--seed-dimension-x3) * -1)", marginInlineStart: "auto" }}>
              {empty ? null : (
                <>
                  <HeadIcon label={t("screens.home.default.map-button")} svg={svgs.map} tid="map-button" onPress={() => void navigate("/map")} />
                  <HeadIcon label={t("screens.home.default.search-button")} svg={svgs.search} tid="search-button" onPress={() => void navigate("/search")} />
                </>
              )}
              <HeadIcon label={t("screens.home.default.settings-button")} svg={svgs.gear} tid="settings-button" onPress={() => void navigate("/settings")} />
            </HStack>
          )
        }
      />

      {/* 제목 줄: 제목 + 합계(먹색) · 부제 · 이중 먹선. 부제는 목록 줄이 그려지는 상태에만 서고, loading 은 글자 없이 같은 높이 자리만 잡는다 (23-6) */}
      <VStack gap="x2" paddingX="spacingX.globalGutter" paddingTop="x3" paddingBottom="x4">
        <div>
        <HStack justify="space-between" className="baseline">
          <Text textStyle="t8Bold" color="fg.neutral" id="home-title" tabIndex={-1} style={{ outline: "none" }}>
            {t(titleKey)}
          </Text>
          {ready && !empty ? (
            <HStack gap="x3" align="center">
              <Text textStyle="t4Bold" color="fg.neutral" className="tnum">
                {t(`${k}.total-count`, { n: view ? ready.visits.length : ready.total })}
              </Text>
              {view ? (
                // 확인 필요 보기에서만 — 상단 뒤로 대신 제목 줄 오른쪽 보조 「전체 보기」 (13-14 ③)
                <ActionButton variant="ghost" size="small" data-testid="back-to-all" onClick={backToAll} style={{ minHeight: "var(--seed-dimension-x12)", marginBlock: "calc(var(--seed-dimension-x3) * -1.5)", marginInlineEnd: "calc(var(--seed-dimension-x3) * -1)", color: "var(--seed-color-fg-neutral-muted)" }}>
                  {t(`${k}.back-to-all`)}
                  <SuffixIcon svg={svgs.chevron} />
                </ActionButton>
              ) : null}
            </HStack>
          ) : null}
        </HStack>
        {subtitleStands ? (
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="home-head__sub" data-testid="screen-subtitle">
            {t(init.blocked ? "screens.home.error.screen-subtitle" : "screens.home.default.screen-subtitle")}
          </Text>
        ) : loading && !view ? (
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="home-head__sub" aria-hidden data-testid="screen-subtitle-space">
            {" "}
          </Text>
        ) : null}
        </div>
        <div className="rule-double" aria-hidden />
      </VStack>

      {loading ? (
        // 앱 머리 · 제목 줄 · 하단 올리기 바는 로딩에도 실물이고, 월 머리 줄과 타임라인 선·점도 실물과 같은 자리 (13-7)
        <div role="status" aria-busy="true" aria-label={t("screens.home.loading.loading-text")}>
          {view ? null : <SkeletonHomeHead />}
          <Box style={{ paddingTop: "var(--seed-dimension-x5)", paddingBottom: "var(--seed-dimension-x6)" }}>
            <SkeletonVisitMonths />
          </Box>
        </div>
      ) : null}

      {data.status === "failed" ? (
        <EmptyState
          art="no-location"
          image="illustrations/map-error-torn-map.svg"
          tid="network-error"
          title={t("screens.home.error.network-title")}
          body={t("screens.home.error.network-body")}
          action={
            <ActionButton variant="brandSolid" size="large" data-testid="retry-button" onClick={() => window.location.reload()} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
              {t("screens.home.error.retry-button")}
            </ActionButton>
          }
        />
      ) : null}

      {empty ? (
        <EmptyHome
          noticeEl={noticeEl}
          acct={acct}
          bandClosed={bandClosed}
          bandClosing={bandClosing}
          onDismiss={dismiss}
          onOpenBand={openBand}
          onOpenLogin={openLogin}
          onMigrateLater={() => {
            loginOrigin.set("home");
            void navigate("/login?later=1");
          }}
        />
      ) : null}

      {ready && !empty ? (
        <>
          {init.blocked ? (
            <Gutter style={{ paddingBottom: "var(--seed-dimension-x3)" }}>
              {/* 저장 불가 안내 ① — 제목 → 본문 → 도움 줄 → 지금 내보내기 (13-5) */}
              <BlockedBanner title={t("screens.home.error.error-banner")} body={t("screens.home.error.error-banner-body")} help={t("screens.home.error.error-banner-help")} link={t("screens.home.error.error-export-link")} linkTestId="error-export-link" />
            </Gutter>
          ) : null}

          {/* 확인 필요는 목록 위 안내 상자 한 곳에서만 — 종이 톤 면 + 먹 글씨 (인주 빨강 없음) */}
          {ready.needsCheck > 0 ? (
            <Gutter style={{ paddingBottom: "var(--seed-dimension-x3)" }}>
              <Callout.Root tone="neutral" data-testid="needs-check-bundle" onClick={view ? undefined : openNeeds} style={{ borderRadius: "var(--seed-radius-r3)", cursor: view ? undefined : "pointer" }}>
                <Callout.Content>
                  <Callout.Title className="copy">{t(`${k}.needs-check-bundle`, { n: ready.needsCheck })}</Callout.Title>
                  <Callout.Description className="copy">
                    <Sentences text={t(`${k}.needs-check-bundle-body`)} />
                  </Callout.Description>
                </Callout.Content>
                {view ? null : <Callout.Link className="nowrap">{t("screens.visit-detail.unmatched.set-place")}</Callout.Link>}
              </Callout.Root>
            </Gutter>
          ) : null}

          {/* 근처 진입 — 식당이 정해진 방문이 1건 이상일 때만 */}
          {ready.hasPlaces && !view ? (
            <Box ref={nearRef} className="fold-slot" data-folded={foldNear ? "" : undefined} style={{ borderTop: "1px solid var(--seed-color-stroke-neutral-muted)", borderBottom: "1px solid var(--seed-color-stroke-neutral-muted)" }}>
              <Gutter>
                <ActionButton variant="ghost" size="medium" data-testid="nearby-entry" onClick={() => void navigate("/nearby")} style={{ width: "100%", justifyContent: "flex-start", minHeight: "var(--seed-dimension-x12)", paddingInline: 0 }}>
                  <PrefixIcon svg={svgs.pin} />
                  <span style={{ flexGrow: 1, textAlign: "start" }}>{t("screens.home.default.nearby-entry")}</span>
                  <SuffixIcon svg={svgs.chevron} />
                </ActionButton>
              </Gutter>
            </Box>
          ) : null}

          {/* ④ 보조 띠 묶음 (21-2) — 위에서부터 계정 지워짐 한 줄 > 변경 안내 띠 > 나머지 기존 띠 하나(pickBand). 목록과 같은 응답에서 정해 처음 그림에 포함한다 */}
          {band === "account-deleted" ? bandSlot(false, 0) : null}
          {noticeEl}
          {band && band !== "account-deleted" ? bandSlot(true, noticeEl ? 1 : 0) : null}

          <Box style={{ paddingTop: "var(--seed-dimension-x5)", paddingBottom: "var(--seed-dimension-x6)" }}>
            <VisitMonths visits={ready.visits} onOpen={openVisit} unmatchedBadge={view ? undefined : t("screens.home.default.unmatched-badge")} clue={Boolean(view)} sealMax={2} />
          </Box>
        </>
      ) : null}

      <BottomSheet.Root open={sheet} onOpenChange={setSheet}>
        <BottomSheet.Positioner>
          <BottomSheet.Backdrop />
          <BottomSheet.Content data-testid="upload-sheet">
            <BottomSheet.Handle />
            <BottomSheet.Header>
              <BottomSheet.Title>{t("screens.home.default.upload-sheet-title")}</BottomSheet.Title>
            </BottomSheet.Header>
            <BottomSheet.Body>
              <VStack gap="x2" style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
                <UploadRow icon={svgs.camera} label={t("screens.home.default.upload-photo")} body={t("screens.home.default.upload-photo-body")} tid="upload-photo" onPress={() => void pickForRecord().then((picked) => picked && setSheet(false))} />
                <UploadRow icon={svgs.receipt} label={t("screens.home.default.upload-receipt")} body={t("screens.home.default.upload-receipt-body")} tid="upload-receipt" onPress={() => void navigate("/receipt")} />
              </VStack>
            </BottomSheet.Body>
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>
    </Frame>
  );
}

/** 머리 아이콘 — 아이콘 밑에 짧은 글자 (rv-02). 누르는 영역 x12 이상 */
function HeadIcon({ label, svg, tid, onPress }: { label: string; svg: ReactNode; tid: string; onPress: () => void }) {
  return (
    <ActionButton variant="ghost" size="small" aria-label={label} data-testid={tid} onClick={onPress} style={{ ...hit, height: "auto", flexDirection: "column", gap: 0, paddingInline: "var(--seed-dimension-x2)", paddingBlock: "var(--seed-dimension-x1)" }}>
      <Ico svg={svg} size="x5" color="fg.neutralMuted" />
      <Text textStyle="t1Regular" color="fg.neutralMuted" className="nowrap">
        {label}
      </Text>
    </ActionButton>
  );
}

function UploadRow({ icon, label, body, tid, onPress }: { icon: ReactNode; label: string; body: string; tid: string; onPress: () => void }) {
  return (
    <ActionButton variant="neutralWeak" size="medium" data-testid={tid} onClick={onPress} style={{ width: "100%", height: "auto", minHeight: "var(--seed-dimension-x16)", justifyContent: "flex-start", gap: "var(--seed-dimension-x3)", paddingBlock: "var(--seed-dimension-x3)", paddingInline: "var(--seed-dimension-x4)", borderRadius: "var(--seed-radius-r3)" }}>
      <Ico svg={icon} size="x6" />
      <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "var(--seed-dimension-x0_5)", textAlign: "start" }}>
        <Text textStyle="t5Bold" color="fg.neutral">
          {label}
        </Text>
        <Text textStyle="t3Regular" color="fg.neutralMuted" style={{ fontWeight: "var(--seed-font-weight-regular)" }}>
          {body}
        </Text>
      </span>
    </ActionButton>
  );
}

/** 문장 끝 행동 말(마지막 낱말)에만 밑줄 — 글 · 색은 그대로 (17-2 · aa-08) */
function ActionWord({ text }: { text: string }) {
  const i = text.lastIndexOf(" ");
  if (i < 0) return <span className="home-band__link">{text}</span>;
  return (
    <>
      {text.slice(0, i + 1)}
      <span className="home-band__link">{text.slice(i + 1)}</span>
    </>
  );
}

/** 빈 기록함 — 기본 빈 화면 + (상태에 따라) 큰 로그아웃 안내 · 빈 화면 안 약한 한 줄 · 남겨 둔 기록 한 줄 · 계정 지워짐 띠 (17-2 · pc-88 · pc-92) */
function EmptyHome({ noticeEl, acct, bandClosed, bandClosing, onDismiss, onOpenBand, onOpenLogin, onMigrateLater }: { noticeEl: ReactNode; acct: AccountStatus | null; bandClosed: boolean; bandClosing: boolean; onDismiss: (b: BandKind) => void; onOpenBand: (b: BandKind) => void; onOpenLogin: () => void; onMigrateLater: () => void }) {
  const loggedOut = acct?.bands.loggedOut ?? null;
  const notice = loggedOut === "notice" && !bandClosed;
  const k = notice ? "screens.home.logged-out" : "screens.home.empty";
  // 한 줄 — 계정 지워짐 띠 > 약한 로그아웃 한 줄 > 남겨 둔 기록 한 줄 (같은 Callout 한 문법, 닫기 있는 것은 띠뿐)
  let extra: ReactNode = null;
  if (acct?.bands.accountDeleted && !bandClosed) {
    extra = <Band text={t("screens.home.empty.account-deleted-band", { n: acct.deletedBundle })} action={t("screens.home.empty.account-deleted-band-action")} openLabel={t("screens.home.empty.account-deleted-open")} dismissLabel={t("screens.home.empty.account-deleted-dismiss")} openId="account-deleted-open" dismissId="account-deleted-dismiss" onOpen={() => onOpenBand("account-deleted")} onDismiss={() => onDismiss("account-deleted")} closing={bandClosing} />;
  } else if (loggedOut === "faint") {
    extra = (
      <Callout.Root tone="neutral" className="home-band home-band--note" data-testid="logged-out-faint-note">
        <button type="button" className="home-band__open focusable" data-testid="login-open" onClick={onOpenLogin}>
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy home-band__text">
            <ActionWord text={t("screens.home.empty.logged-out-faint-note")} />
          </Text>
        </button>
      </Callout.Root>
    );
  } else if (acct?.signedIn && acct.localKept > 0) {
    extra = (
      <Callout.Root tone="neutral" className="home-band home-band--note" data-testid="empty-kept-note">
        <button type="button" className="home-band__open focusable" data-testid="migrate-later-link" onClick={onMigrateLater}>
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy tnum home-band__text">
            {t("screens.home.empty.empty-kept-note", { n: acct.localKept })}<span className="home-band__sep" aria-hidden /><span className="home-band__link">{t("screens.home.empty.migrate-later-link")}</span>
          </Text>
        </button>
      </Callout.Root>
    );
  }
  // 접기 (23-6) — 360×800 에서 start-photo-pick 아랫면이 첫 화면 밖일 때만(닫은 것으로 세지 않음): ① 그림 줄임 → 숨김 ② 3단계 줄.
  // 첫 실행 빈 기록함은 ② 를 접지 않는다(3단계를 어디서도 못 본 사람일 수 있다). 첫 그림 전에 판단한다(useLayoutEffect — 깜빡임 · 모션 없음)
  const firstRun = acct?.firstRun ?? true;
  const [foldArt, setFoldArt] = useState<"" | "shrink" | "hide">("");
  const [foldBody, setFoldBody] = useState(false);
  useLayoutEffect(() => {
    if (notice) return;
    const root = document.querySelector<HTMLElement>('[data-testid="empty-home"]');
    if (!root) return;
    const steps: ["" | "shrink" | "hide", boolean][] = [["", false], ["shrink", false], ["hide", false]];
    if (!firstRun) steps.push(["hide", true]);
    const paint = (a: "" | "shrink" | "hide", b: boolean) => {
      if (a) root.setAttribute("data-fold-art", a);
      else root.removeAttribute("data-fold-art");
      if (b) root.setAttribute("data-fold-body", "");
      else root.removeAttribute("data-fold-body");
    };
    const check = () => {
      let pick = steps[steps.length - 1];
      for (const st of steps) {
        paint(st[0], st[1]);
        if (document.documentElement.scrollHeight <= window.innerHeight) {
          pick = st;
          break;
        }
      }
      paint(pick[0], pick[1]);
      setFoldArt(pick[0]);
      setFoldBody(pick[1]);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, [notice, firstRun, extra, noticeEl]);
  const stepsLine = t("common.steps.line-format", { step1: t("common.steps.name-1"), step2: t("common.steps.name-2"), step3: t("common.steps.name-3") });
  return (
    <>
    {/* 변경 안내 띠 — 화면 머리 줄 바로 아래 · 빈 그림과 안내 묶음 위 (21-2). 큰 로그아웃 안내가 서 있으면 서지 않는다 */}
    {notice ? null : noticeEl}
    <EmptyState
      art="empty-records"
      image="illustrations/home-empty-photo-to-card-stamp.svg"
      tid="empty-home"
      title={t(notice ? `${k}.logged-out-notice` : `${k}.empty-title`)}
      body={notice ? t(`${k}.logged-out-notice-body`) : stepsLine}
      bodyTid={notice ? undefined : "empty-steps-line"}
      foldArt={foldArt}
      foldBody={foldBody}
      extra={
        notice ? (
            <HStack gap="x2" align="center" justify="center" style={{ flexWrap: "wrap" }}>
              <ActionButton variant="neutralOutline" size="medium" data-testid="login-open" onClick={onOpenLogin} style={{ minHeight: "var(--seed-dimension-x12)" }}>
                {t(`${k}.login-open`)}
              </ActionButton>
              <ActionButton variant="ghost" size="small" data-testid="logged-out-dismiss" onClick={() => onDismiss("logged-out")} style={{ minHeight: "var(--seed-dimension-x12)" }}>
                {t(`${k}.logged-out-dismiss`)}
              </ActionButton>
            </HStack>
          ) : undefined
      }
      wideExtra={extra}
      action={
        <VStack gap="x2" align="stretch" style={{ width: "100%" }}>
          {/* 12-7 pick-hint 의 자리를 이어받는다 — 주 버튼 바로 위 x2 · t3Regular muted · 문장마다 줄 · 상자 없음 (23-6). logged-out 은 옛 힌트 그대로 */}
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid={notice ? "pick-hint" : "empty-photo-note"} style={{ textAlign: "center" }}>
            {notice ? t(`${k}.pick-hint`) : <Sentences text={t(`${k}.empty-photo-note`)} />}
          </Text>
          <ActionButton variant="brandSolid" size="large" data-testid="start-photo-pick" onClick={() => void pickForRecord()} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
            {t(`${k}.start-photo-pick`)}
          </ActionButton>
        </VStack>
      }
    />
    </>
  );
}

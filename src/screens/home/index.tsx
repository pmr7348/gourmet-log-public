import { ActionButton, BottomSheet, Box, Callout, HStack, PrefixIcon, SuffixIcon, Text, VStack } from "@seed-design/react";
import { useLayoutEffect, useRef, useState } from "react";
import { JournalSheet } from "../../components/custom/JournalSheet/index.tsx";
import { useBarAutoHide } from "../../lib/barAutoHide.ts";
import type { ReactNode } from "react";
import type { AccountStatus } from "../../lib/accountTypes.ts";
import { api } from "../../lib/api.ts";
import { loginOrigin } from "../../lib/auth/fake.ts";
import { t } from "../../lib/content.ts";
import { dateShort, documentPath, markSeen, pickBandNotice } from "../../lib/policy-notices.ts";
import type { NoticeView } from "../../lib/policy-notices.ts";
import { goBack, navigate, prevLoc } from "../../lib/router.tsx";
import { useEffect } from "react";
import { flushSync } from "react-dom";
import { useFirstFit } from "../../ui/useFirstFit.ts";
import { pickForRecord } from "../../lib/readBatch.ts";
import { tokenMs } from "../../lib/tokenMs.ts";
import type { VisitView } from "../../lib/types.ts";
import { useRemote } from "../../lib/useApi.ts";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { BlockedBanner } from "../../ui/BlockedBanner.tsx";
import { PolicyNoticeBand } from "../../ui/PolicyNoticeBand.tsx";
import { Sentences } from "../../ui/Copy.tsx";
import { clearScanResult } from "../../lib/scanResult.ts";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { showResultToast } from "../../ui/ResultToast.tsx";
import { EmptyState, SkeletonVisitMonths } from "../../ui/States.tsx";
import { VisitMonths, useInit } from "../../ui/lists.tsx";

type Body = { visits: VisitView[]; total: number; needsCheck: number; hasPlaces: boolean };
type Init = { view?: "needs-check"; blocked?: boolean };



type BandKind = "account-deleted" | "policy" | "logged-out" | "needs" | "upload-late" | "nudge";
/**
 * 띠 칸은 하나 — 저장 불가(칸을 혼자 씀) > 계정 지워짐 · 처리방침 · 로그아웃 안내(닫기 전일 때) > 식당 미정 > 올리지 못한 기록 > 로그인 권유 (27-3 · flows U-01).
 * 밀려난 띠는 닫은 것으로 세지 않는다. 종류는 목록이 처음 그려질 때 한 번 정한다(아래 HomeBody)
 */
function pickBand(a: AccountStatus | null, policy: boolean, needsCheck: number): BandKind | null {
  if (!a) return null;
  if (a.bands.accountDeleted) return "account-deleted";
  if (policy) return "policy";
  if (a.bands.loggedOut === "band") return "logged-out";
  if (needsCheck > 0) return "needs";
  if (a.bands.uploadLate) return "upload-late";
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
  // 처음 모습을 받는 짧은 사이도 빈 종이색 대신 같은 뼈대 모양을 이어 보인다 (21-11)
  if (!init) return <HomeBoot />;
  return <HomeBody init={init} />;
}

function HomeBody({ init }: { init: Init }) {
  // 보기 전환은 주소(?view=)에 남긴다 — 브라우저 뒤로 가기로 전체 기록함에 돌아온다 (rv-01)
  const fromUrl = new URLSearchParams(window.location.search).get("view") === "needs-check";
  const view: "needs-check" | undefined = init.view ?? (fromUrl ? "needs-check" : undefined);
  const [sheet, setSheet] = useState(false);
  // 정리 · 한 장 저장의 「아직 안 찍음」 표시는 기록함에 닿으면 모두 지운다 (flows · 표시의 수명)
  useEffect(() => clearScanResult(), []);
  // 기록함에 닿으면 「온보딩에서 영수증으로」 표시는 끝난다 (F3-i)
  useEffect(() => loginOrigin.setIntro(null), []);
  const data = useRemote<Body>(`/api/visits${view ? `?view=${view}` : ""}`);
  // 계정 상태 — 띠 조건은 목록과 같이 받아 둔 뒤에 그린다(띠가 뒤늦게 서서 목록을 밀어내지 않게 · 17-2)
  const account = useRemote<AccountStatus>("/api/account");
  const acct = account.status === "ready" ? account.data : null;
  const [bandClosed, setBandClosed] = useState(false);
  // 띠 종류는 목록이 처음 그려질 때 한 번 정하고 이 화면을 떠날 때까지 바꾸지 않는다(숫자 · 대상만 데이터를 따른다 · 27-3)
  const kindRef = useRef<{ view: boolean; kind: BandKind | null } | null>(null);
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
  const noticeAvail = Boolean(noticeView) && acct?.mode !== "demo";
  if (ready && !empty && (kindRef.current === null || kindRef.current.view !== Boolean(view))) {
    kindRef.current = { view: Boolean(view), kind: view || init.blocked ? null : pickBand(acct, noticeAvail, ready.needsCheck) };
  }
  const kind = kindRef.current?.kind ?? null;
  const band: BandKind | null = ready && !empty ? kind : null;
  const mainBand = band && band !== "policy" && !bandClosed && !(band === "needs" && ready !== null && ready.needsCheck === 0) ? band : null;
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
  // 빈 기록함은 종류를 따로 정하지 않는다 — 계정 지워짐 띠가 서 있으면 처리방침 띠는 서지 않는다(띠 하나)
  const noticeStands = Boolean(noticeView) && !noticeClosed && !view && acct?.mode !== "demo" && !init.blocked && ready !== null && (empty ? !(acct?.bands.accountDeleted && !bandClosed) : band === "policy");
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
      <div className="band-slot" data-testid="policy-notice-slot" data-closing={noticeClosing ? "" : undefined}>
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

  // 띠 칸 — 한 번에 하나. 위 간격은 제목 블록 아래 x3 가 맡는다(칸 자체의 위 여백 없음 · 27-3)
  const bandSlot = (
    <div className="band-slot" data-testid="band-slot" data-closing={bandClosing ? "" : undefined}>
      <Gutter>
        {mainBand === "needs" ? (
          <NeedsBand n={ready?.needsCheck ?? 0} onOpen={openNeeds} />
        ) : mainBand === "account-deleted" ? (
          <Band text={t("screens.home.default.account-deleted-band", { n: acct?.deletedBundle ?? 0 })} action={t("screens.home.default.account-deleted-band-action")} openLabel={t("screens.home.default.account-deleted-open")} dismissLabel={t("screens.home.default.account-deleted-dismiss")} openId="account-deleted-open" dismissId="account-deleted-dismiss" onOpen={() => openBand("account-deleted")} onDismiss={() => dismiss("account-deleted")} closing={bandClosing} />
        ) : mainBand === "upload-late" ? (
          <Band text={t(acct?.expired ? "screens.home.upload-late.upload-late-band-expired" : "screens.home.upload-late.upload-late-band", { n: acct?.unsent ?? 0 })} action={t(acct?.expired ? "screens.home.upload-late.upload-late-band-expired-action" : "screens.home.upload-late.upload-late-band-action")} openLabel={t("screens.home.upload-late.upload-late-open")} dismissLabel={t("screens.home.upload-late.upload-late-dismiss")} openId="upload-late-open" dismissId="upload-late-dismiss" onOpen={() => openBand("upload-late")} onDismiss={() => dismiss("upload-late")} closing={bandClosing} />
        ) : mainBand === "logged-out" ? (
          <Band text={t("screens.home.logged-out-list.logged-out-band")} action={t("screens.home.logged-out-list.logged-out-band-action")} openLabel={t("screens.home.logged-out-list.login-open")} dismissLabel={t("screens.home.logged-out-list.logged-out-dismiss")} openId="login-open" dismissId="logged-out-dismiss" onOpen={() => openBand("logged-out")} onDismiss={() => dismiss("logged-out")} closing={bandClosing} />
        ) : (
          <Band text={t("screens.home.login-nudge.login-nudge-banner")} action={t("screens.home.login-nudge.login-nudge-banner-action")} openLabel={t("screens.home.login-nudge.login-nudge-open")} dismissLabel={t("screens.home.login-nudge.login-nudge-dismiss")} openId="login-nudge-open" dismissId="login-nudge-dismiss" onOpen={() => openBand("nudge")} onDismiss={() => dismiss("nudge")} closing={bandClosing} />
        )}
      </Gutter>
    </div>
  );
  // 머리 아랫줄 흐림 (27-4) — (가) 기록이 없음: 셋 다 · (나) 식당이 정해진 방문도 식당 미정도 없음: 근처만
  const faintAll = empty;
  const faintNear = ready !== null && !empty && !ready.hasPlaces && ready.needsCheck === 0;
  const featureToast = () => showResultToast({ message: t("screens.home.empty.empty-feature-toast"), testId: "empty-feature-toast" });
  const nearbyToast = () => showResultToast({ message: t("screens.home.kept-only.nearby-faint-toast"), testId: "nearby-faint-toast" });

  // 겹침 화면 바꿔 띄우기 (6-5 ③) — 「사진」에서 위치 안내 시트가 설 때만 올리기 시트를 내리고 어둠을 넘긴다. hold = 내려가는 동안 붙들기 · gone = 새 시트가 서는 순간 숨김
  const [handoff, setHandoff] = useState<"hold" | "gone" | null>(null);
  const openUpload = () => {
    setHandoff(null);
    setSheet(true);
  };
  const handOff = async () => {
    setHandoff("hold");
    setSheet(false);
    await new Promise<void>((done) => window.setTimeout(done, tokenMs("--seed-duration-d2")));
    // 새 시트의 어둠과 같은 그림에서 바뀌어야 두 겹 · 빈 틈이 없다
    flushSync(() => setHandoff("gone"));
  };
  // 「사진」 — 안내 시트를 거친 뒤 고르지 않고 닫으면 올리기 시트는 이미 내려가 있다. 초점을 연 버튼으로 돌린다 (fr-r3-05)
  const pickFromSheet = async () => {
    let handed = false;
    const picked = await pickForRecord({
      beforeSheet: () => {
        handed = true;
        return handOff();
      },
    });
    if (picked) setSheet(false);
    else if (handed) {
      // 안내 시트가 닫히며 초점을 정리한 뒤에
      await new Promise<void>((done) => window.setTimeout(done, tokenMs("--seed-duration-d4")));
      document.querySelector<HTMLElement>('[data-testid="upload-button"]')?.focus({ preventScroll: true });
    }
  };

  // 하단 바 스크롤 숨김 (28절) — 목록이 그려진 뒤에만 판정한다. ?state=scrolled-down 은 캡처용으로 숨긴 채 고정
  const barRef = useRef<HTMLDivElement>(null);
  const frozen = new URLSearchParams(window.location.search).get("state") === "scrolled-down";
  useBarAutoHide({ barRef, enabled: Boolean(ready) && !empty, paused: sheet, resetKey: view ?? "all", frozen });

  return (
    <Frame
      className={empty ? undefined : "app-frame--overlay-bar"}
      bottom={
        empty ? null : (
          <div ref={barRef} className="bottom-bar bottom-bar--ledger">
            <ActionButton variant="brandSolid" size="large" data-testid="upload-button" onClick={openUpload} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
              <PrefixIcon svg={svgs.camera} />
              {t("screens.home.default.upload-button")}
            </ActionButton>
          </div>
        )
      }
    >
      {/* 상단 영역(고정) 두 줄 (27-1): 윗줄 = 워드마크 lockup(높이 x9) + 설정(아이콘만) · 아랫줄 head-button-row = 지도 · 검색 · 근처(아이콘 + 글자). 아랫줄은 전체 실패를 뺀 모든 상태에서 같은 자리 */}
      <ScreenTopBar
        variant="home"
        left={<img src="/assets/2d-graphic/logo/lockup-a.svg" alt={t("screens.revisit-notification.default.app-name")} style={{ display: "block", height: "var(--seed-dimension-x9)", width: "auto" }} />}
        right={
          <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label={t("screens.home.default.settings-button")} data-testid="settings-button" onClick={() => void navigate("/settings")} className="head-settings">
            <Ico svg={svgs.gear} size="x5" color="fg.neutralMuted" />
          </ActionButton>
        }
        lower={
          data.status === "failed" ? undefined : (
            <>
              <HeadButton label={t("screens.home.default.map-button")} svg={svgs.headMap} tid="map-button" faint={faintAll} onPress={() => void navigate("/map")} onFaint={featureToast} />
              <HeadButton label={t("screens.home.default.search-button")} svg={svgs.headSearch} tid="search-button" faint={faintAll} onPress={() => void navigate("/search")} onFaint={featureToast} />
              <HeadButton label={t("screens.home.default.nearby-entry")} short={t("screens.home.default.nearby-entry-short")} svg={svgs.headNearby} tid="nearby-entry" faint={faintAll || faintNear} onPress={() => void navigate("/nearby")} onFaint={faintAll ? featureToast : nearbyToast} />
            </>
          )
        }
      />

      {/* 제목 줄: 제목 + 합계(먹색) · 부제 · 이중 먹선. 부제는 목록 줄이 그려지는 상태에만 서고, loading 은 글자 없이 같은 높이 자리만 잡는다 (23-6) */}
      <VStack gap="x2" paddingX="spacingX.globalGutter" paddingTop="x2" paddingBottom="x3">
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

          {/* 띠 칸은 하나 (27-3) — 계정 지워짐 · 처리방침 · 로그아웃 안내 > 식당 미정 > 올리지 못한 기록 > 권유. 목록과 같은 응답에서 정해 처음 그림에 포함한다 */}
          {band === "policy" ? noticeEl : null}
          {mainBand ? bandSlot : null}

          <Box style={{ paddingTop: (band === "policy" && noticeStands) || mainBand !== null ? "var(--seed-dimension-x3)" : "var(--seed-dimension-x5)", paddingBottom: "var(--seed-dimension-x6)" }}>
            <VisitMonths visits={ready.visits} onOpen={openVisit} unmatchedBadge={view ? undefined : t("screens.home.default.unmatched-badge")} clue={Boolean(view)} sealMax={2} />
          </Box>
        </>
      ) : null}

      <BottomSheet.Root open={sheet} onOpenChange={setSheet}>
        <BottomSheet.Positioner>
          <BottomSheet.Backdrop data-scrim-handoff={handoff ?? undefined} />
          <BottomSheet.Content data-testid="upload-sheet">
            <BottomSheet.Handle />
            <BottomSheet.Header>
              <BottomSheet.Title>{t("screens.home.default.upload-sheet-title")}</BottomSheet.Title>
            </BottomSheet.Header>
            <BottomSheet.Body>
              <VStack gap="x2" style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
                <UploadRow icon={svgs.camera} label={t("screens.home.default.upload-photo")} body={t("screens.home.default.upload-photo-body")} tid="upload-photo" onPress={() => void pickFromSheet()} />
                <UploadRow icon={svgs.receipt} label={t("screens.home.default.upload-receipt")} body={t("screens.home.default.upload-receipt-body")} tid="upload-receipt" onPress={() => void navigate("/receipt")} />
              </VStack>
            </BottomSheet.Body>
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>
    </Frame>
  );
}

/**
 * 머리 아랫줄 버튼 (27-1 · 27-4) — 아이콘 + 글자 · 요소 높이 x12 · 보이는 면은 ::before(x10).
 * 흐린 때는 disabled 가 아니라 aria-disabled 로 둔다(초점이 가고 Enter · Space 가 같은 토스트를 띄운다). 이름은 평소와 같다.
 * testid 는 감싸개(span)에 둔다 — Playwright 의 click 은 aria-disabled 단추를 「눌 수 없음」으로 보고 기다리다 끝나, 캡처가 이 단추를 눌러 토스트를 띄울 수 없기 때문이다(감싸개를 누르면 안쪽 단추가 받는다)
 */
function HeadButton({ label, short, svg, tid, faint, onPress, onFaint }: { label: string; /** 줄이 화면에서 실제로 넘칠 때 쓰는 짧은 말 (30-9 — 화면 너비가 아니라 글씨 배율까지 본 넘침) */ short?: string; svg: ReactNode; tid: string; faint: boolean; onPress: () => void; onFaint: () => void }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [useShort, setUseShort] = useState(false);
  const [width, setWidth] = useState(() => window.innerWidth);
  useEffect(() => {
    if (!short) return;
    const onResize = () => {
      setUseShort(false);
      setWidth(window.innerWidth);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [short]);
  useLayoutEffect(() => {
    const slot = ref.current;
    const row = slot?.parentElement;
    if (!short || useShort || !slot || !row) return;
    const limit = row.getBoundingClientRect().right - parseFloat(getComputedStyle(row).paddingRight);
    const check = () => {
      if (slot.getBoundingClientRect().right > limit + 0.5) setUseShort(true);
    };
    check();
    // 글꼴이 늦게 오거나 글씨 배율이 바뀌면 버튼 너비가 달라진다 — 다시 잰다
    const ro = new ResizeObserver(check);
    for (const n of row.children) ro.observe(n);
    return () => ro.disconnect();
  }, [short, useShort, width]);
  return (
    <span ref={ref} className="head-btn-slot" data-testid={tid}>
      <ActionButton variant="ghost" size="small" layout="withText" className="head-btn" aria-label={useShort ? label : undefined} aria-disabled={faint ? true : undefined} onClick={faint ? onFaint : onPress}>
        <Ico svg={svg} size="x4_5" color={faint ? "fg.neutralSubtle" : "fg.neutral"} />
        <Text textStyle="t3Regular" color={faint ? "fg.neutralSubtle" : "fg.neutral"} className="nowrap head-btn__label">
          {useShort && short ? short : label}
        </Text>
      </ActionButton>
    </span>
  );
}

/** 식당 미정 띠 (27-3 · F-03) — 띠 전체가 button 하나. 닫기 없음 · 오른쪽 chevron · 1건이면 그 방문의 식당 정하기, 여러 건이면 식당 미정 보기 */
function NeedsBand({ n, onOpen }: { n: number; onOpen: () => void }) {
  const one = n === 1;
  return (
    <button type="button" className="needs-band" data-testid="needs-check-bundle" onClick={onOpen}>
      <Text textStyle="t3Regular" color="fg.neutral" className="copy tnum needs-band__text">
        {t("screens.home.default.needs-check-bundle", { n })}
        <span className="home-band__sep" aria-hidden />
        {t(`screens.home.default.needs-check-bundle-body-${one ? "one" : "many"}`)}
      </Text>
      <Ico svg={svgs.chevron} size="x4" color="fg.neutralMuted" />
    </button>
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
  const bandArea = extra;
  // 빈 홈 그림은 첫 화면에 다 들 때만 (30-7). 띠 상태가 바뀌면 다시 잰다
  const emptyRef = useRef<HTMLDivElement>(null);
  useFirstFit({
    enabled: !notice,
    frame: () => emptyRef.current?.closest<HTMLElement>(".app-frame") ?? null,
    steps: 2,
    resetKey: `${Boolean(noticeEl)}|${Boolean(bandArea)}|${bandClosed}`,
  });
  // 큰 로그아웃 안내 — 23-6 짜임 그대로. 영수증 길은 두지 않는다(30-7)
  if (notice)
    return (
      <EmptyState
        art="empty-records"
        image="illustrations/home-empty-photo-to-card-stamp.svg"
        tid="empty-home"
        title={t("screens.home.logged-out.logged-out-notice")}
        body={t("screens.home.logged-out.logged-out-notice-body")}
        extra={
          <HStack gap="x2" align="center" justify="center" style={{ flexWrap: "wrap" }}>
            <ActionButton variant="neutralOutline" size="medium" data-testid="login-open" onClick={onOpenLogin} style={{ minHeight: "var(--seed-dimension-x12)" }}>
              {t("screens.home.logged-out.login-open")}
            </ActionButton>
            <ActionButton variant="ghost" size="small" data-testid="logged-out-dismiss" onClick={() => onDismiss("logged-out")} style={{ minHeight: "var(--seed-dimension-x12)" }}>
              {t("screens.home.logged-out.logged-out-dismiss")}
            </ActionButton>
          </HStack>
        }
        wideExtra={bandArea}
        action={
          <VStack gap="x2" align="stretch" style={{ width: "100%" }}>
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="pick-hint" style={{ textAlign: "center" }}>
              {t("screens.home.logged-out.pick-hint")}
            </Text>
            <ActionButton variant="brandSolid" size="large" data-testid="start-photo-pick" onClick={() => void pickForRecord()} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
              {t("screens.home.logged-out.start-photo-pick")}
            </ActionButton>
          </VStack>
        }
      />
    );
  // 빈 기록함 첫 장 (30-7) — 그림 · 제목 · 입력 안내. 그림은 첫 화면에 다 들 때만, 빼고도 넘치면 간격 x3 → 본문 스크롤
  return (
    <>
      {/* 변경 안내 띠 — 화면 머리 줄 바로 아래 · 빈 그림과 안내 묶음 위 (21-2) */}
      {noticeEl}
      <div className="empty-first" data-testid="empty-home" ref={emptyRef}>
        <JournalSheet variant="first" testId="empty-art" />
        <div className="empty-first__text">
          <Text textStyle="t6Bold" color="fg.neutral" className="copy" data-testid="empty-title">
            {t("screens.home.empty.empty-title")}
          </Text>
          <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="empty-inputs-line">
            {t("screens.home.empty.empty-inputs-line")}
          </Text>
        </div>
        {bandArea ? <div style={{ width: "100%" }}>{bandArea}</div> : null}
      </div>
      <div className="bottom-bar empty-first__bottom">
        <div className="empty-first__bar">
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy center-text" data-testid="empty-photo-note">
            <Sentences text={t("screens.home.empty.empty-photo-note")} />
          </Text>
          <ActionButton variant="brandSolid" size="large" className="start-btn" data-testid="start-photo-pick" onClick={() => void pickForRecord()}>
            {t("screens.home.empty.start-photo-pick")}
          </ActionButton>
          <div className="start-second">
            <ActionButton
              variant="neutralOutline"
              size="large"
              className="start-btn"
              data-testid="start-receipt"
              onClick={() => {
                loginOrigin.setIntro(null);
                void navigate("/receipt");
              }}
            >
              {t("screens.home.empty.start-receipt")}
            </ActionButton>
            {acct?.signedIn ? null : (
              <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy center-text" data-testid="receipt-login-hint">
                {t("screens.home.empty.receipt-login-hint")}
              </Text>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

/**
 * 시작 준비 중 첫 그림 (design-rules 21-11) — 저장 되살림 · 사진 이전이 끝나기 전에 빈 종이색 대신 home.loading 과 같은 모양을 먼저 그린다.
 * 머리 · 제목 줄 · 하단 올리기 바는 실물과 같은 자리이고, 뼈대는 6-6 규칙(html[data-skeleton-wait] 동안 숨김 · 200ms 뒤 보임)을 그대로 따른다.
 * 누를 곳은 모두 반응하지 않는다(준비가 끝나면 진짜 화면이 이 자리를 대신한다). 새 문구 없음 — 로딩 상태의 기존 키만 쓴다.
 */
export function HomeBoot() {
  const k = "screens.home.default";
  const noop = () => {};
  return (
    <Frame
      className="app-frame--overlay-bar"
      bottom={
        <div className="bottom-bar bottom-bar--ledger">
          <ActionButton variant="brandSolid" size="large" onClick={noop} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
            <PrefixIcon svg={svgs.camera} />
            {t(`${k}.upload-button`)}
          </ActionButton>
        </div>
      }
    >
      <ScreenTopBar
        variant="home"
        left={<img src="/assets/2d-graphic/logo/lockup-a.svg" alt={t("screens.revisit-notification.default.app-name")} style={{ display: "block", height: "var(--seed-dimension-x9)", width: "auto" }} />}
        right={
          <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label={t(`${k}.settings-button`)} className="head-settings" onClick={noop}>
            <Ico svg={svgs.gear} size="x5" color="fg.neutralMuted" />
          </ActionButton>
        }
        lower={
          <>
            <HeadButton label={t(`${k}.map-button`)} svg={svgs.headMap} tid="boot-map-button" faint={false} onPress={noop} onFaint={noop} />
            <HeadButton label={t(`${k}.search-button`)} svg={svgs.headSearch} tid="boot-search-button" faint={false} onPress={noop} onFaint={noop} />
            <HeadButton label={t(`${k}.nearby-entry`)} svg={svgs.headNearby} tid="boot-nearby-entry" faint={false} onPress={noop} onFaint={noop} />
          </>
        }
      />
      <VStack gap="x2" paddingX="spacingX.globalGutter" paddingTop="x2" paddingBottom="x3">
        <div>
          <HStack justify="space-between" className="baseline">
            <Text textStyle="t8Bold" color="fg.neutral">
              {t("screens.home.loading.screen-title")}
            </Text>
          </HStack>
          <Text textStyle="t3Regular" color="fg.neutralMuted" className="home-head__sub" aria-hidden>
            {" "}
          </Text>
        </div>
        <div className="rule-double" aria-hidden />
      </VStack>
      <div role="status" aria-busy="true" aria-label={t("screens.home.loading.loading-text")} data-testid="boot-skeleton">
        <Box style={{ paddingTop: "var(--seed-dimension-x5)", paddingBottom: "var(--seed-dimension-x6)" }}>
          <SkeletonVisitMonths />
        </Box>
      </div>
    </Frame>
  );
}

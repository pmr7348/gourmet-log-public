import { ActionButton, Badge, Callout, HStack, List, Text, VStack } from "@seed-design/react";
import { useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import pkg from "../../../package.json";
import type { AccountStatus } from "../../lib/accountTypes.ts";
import { ApiError, api } from "../../lib/api.ts";
import { loginOrigin } from "../../lib/auth/fake.ts";
import { t } from "../../lib/content.ts";
import { fmtNumber } from "../../lib/format.ts";
import { dateShort, documentPath, pickDocumentNotice } from "../../lib/policy-notices.ts";
import type { Summary } from "../../lib/notify.ts";
import { navigate } from "../../lib/router.tsx";
import { useRemote } from "../../lib/useApi.ts";
import { AppSoonDialog } from "../../ui/AppSoonDialog.tsx";
import type { SoonFeature } from "../../ui/AppSoonDialog.tsx";
import { EraseOption, RiskAction, RiskDialog, RiskFrame, RiskNotes } from "../../ui/RiskDialog.tsx";
import { PrivacyNote } from "../../components/custom/PrivacyNote/index.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { exportWithToast, queueResultToast, showResultToast } from "../../ui/ResultToast.tsx";
import { SkeletonRows } from "../../ui/States.tsx";

type Body = { locationState: "allowed" | "ask" | "blocked" | "unknown"; visits: number; photos: number; /** 앱(안드로이드)에서만 — 알림 줄이 알림 설정으로 가는 이동 줄이 되고 요약 값이 선다. 없으면 웹의 「준비중」 줄 */ notify?: { app: boolean; summary: Summary } };
const k = "screens.settings.default";
const ks = "screens.settings.signed-in";
const kp = "screens.settings.signed-in-sync-pending";
const ke = "screens.settings.signed-in-expired";
const kx = "screens.settings.account-deleted";
/** 처리방침 · 약관 줄 아래 변경 안내 보조 문구 (21-5) — 그 문서의 변경 건이 기간 안일 때만. 접음과 무관 */
function hintFor(doc: "privacy" | "terms"): string | undefined {
  const v = pickDocumentNotice(doc);
  if (!v) return undefined;
  return t(`screens.settings.policy-notice.policy-notice-hint-${v.phase}`, { date: dateShort(v.notice.effectiveDate) });
}
/** 문의 메일 주소 — 환경 값으로 받는다 (처리방침의 [문의 이메일 주소] 와 같은 값 · 확정 전에는 비어 있다) */
const CONTACT = (import.meta.env.VITE_CONTACT_EMAIL as string | undefined) ?? "";

type Dlg = null | "logout" | "delete-all" | "delete-all-final" | "delete-account" | "delete-account-final" | "erase-deleted" | "erase-deleted-final";

export default function Settings() {
  return <SettingsPage />;
}

/** 설정 화면 본체 — 로그인 시트가 뒤에 깔 때도 같은 화면을 쓴다 */
export function SettingsPage({ behindSheet = false }: { behindSheet?: boolean }) {
  const [reload, setReload] = useState(0);
  const data = useRemote<Body>("/api/settings", reload);
  const account = useRemote<AccountStatus>("/api/account", reload);
  const [dlg, setDlg] = useState<Dlg>(null);
  const [eraseOn, setEraseOn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [syncing, setSyncing] = useState(false);
  const [soon, setSoon] = useState<SoonFeature | null>(null);
  const s = data.status === "ready" ? data.data : null;
  const a = account.status === "ready" ? account.data : null;
  const [titleEl, setTitleEl] = useState<HTMLElement | null>(null);

  const exportData = () => void exportWithToast();
  const replay = () => void navigate("/onboarding?from=settings");
  const refresh = () => setReload((n) => n + 1);
  // 로그인 시트를 연다 — 연 곳(설정)을 기억해 두면 카카오에서 돌아와도 설정으로 온다
  const openLogin = () => {
    loginOrigin.set("settings");
    void navigate("/login");
  };
  const openMigrateLater = () => {
    loginOrigin.set("settings");
    void navigate("/login?later=1");
  };

  /** 서버가 필요한 행동은 세션이 끝났으면 「먼저 다시 로그인해 주세요」 안내와 함께 로그인 시트로 간다 — 이 기기만 지우고 서버에 남는 반쪽 상태를 만들지 않는다 (pc-89) */
  const needRelogin = () => {
    setDlg(null);
    showResultToast({ message: t(`${ke}.relogin-needed-toast`), bar: true });
    loginOrigin.set("settings");
    void navigate("/login");
  };
  const guard = (fn: () => void) => () => (a?.expired ? needRelogin() : fn());

  const wipe = async () => {
    setBusy(true);
    try {
      await api("/api/records", { method: "DELETE" });
      queueResultToast({ message: t(a?.signedIn ? `${ks}.delete-all-done-toast-signed-in` : `${k}.delete-all-done-toast`), bar: true });
      void navigate("/home", { replace: true });
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) needRelogin();
      else showResultToast({ message: t(a?.signedIn ? `${ks}.delete-all-failed-toast` : `${k}.delete-all-failed-toast`), timeout: 6000, layer: "dialog" });
    }
    setBusy(false);
  };
  const logoutNow = async () => {
    await api("/api/account/logout", { method: "POST", body: { erase: eraseOn } });
    setDlg(null);
    refresh();
    showResultToast({ message: t(eraseOn ? `${ks}.logout-erase-done-toast` : `${ks}.logout-done-toast`), bar: true });
  };
  const deleteAccount = async () => {
    setBusy(true);
    try {
      await api("/api/account/delete", { method: "POST" });
      queueResultToast({ message: t(`${ks}.delete-account-done-toast`), bar: true });
      void navigate("/home", { replace: true });
    } catch (e) {
      if (e instanceof ApiError && e.status === 401) needRelogin();
      else showResultToast({ message: t(`${ks}.delete-account-failed-toast`), timeout: 6000, layer: "dialog" });
    }
    setBusy(false);
  };
  const eraseDeleted = async () => {
    setBusy(true);
    try {
      await api("/api/account/erase-deleted", { method: "POST" });
      queueResultToast({ message: t(`${kx}.erase-deleted-done-toast`), bar: true });
      void navigate("/home", { replace: true });
    } catch {
      showResultToast({ message: t(`${kx}.erase-deleted-failed-toast`), timeout: 6000, layer: "dialog" });
    }
    setBusy(false);
  };
  const syncNow = async (inDialog = false) => {
    if (a?.expired) return needRelogin();
    setSyncing(true);
    const r = await api<{ ok: boolean; sent: number; reason?: string }>("/api/account/sync", { method: "POST" });
    setSyncing(false);
    if (r.reason === "expired") return needRelogin();
    if (r.ok) {
      showResultToast({ message: t(`${kp}.sync-now-done-toast`), bar: true, ...(inDialog ? { layer: "dialog" as const } : {}) });
      refresh();
    } else showResultToast({ message: t(`${kp}.sync-now-failed-toast`), timeout: 6000, ...(inDialog ? { layer: "dialog" as const } : {}) });
  };

  // 확인 창 안 「먼저 기록 내보내기」 — 다른 내보내기 링크와 같은 일 (바로 내려받고 토스트, 링크는 그대로 · 13-4b)
  const exportLink = (label: string, testId: string, scope?: "deleted") => <RiskAction label={label} testId={testId} onPress={() => void exportWithToast(scope)} />;

  // kept 창(로그인 전 기록이 남는 모양) 「자세히」 펼침 — 펼치면 바깥 「건드리지 않아요」 줄이 「남는 것」 행으로 합쳐진다 (26-11 · qc-06)
  const [deleteDetailOpen, setDeleteDetailOpen] = useState(false);
  const mergeKept = Boolean(a?.signedIn && a.localKept > 0 && deleteDetailOpen);

  const frame = (key: string, vars: Record<string, string | number> = {}, prefix = ks) => [
    { kind: "gone" as const, value: t(`${prefix}.${key}-gone`, vars), testId: `${key}-gone` },
    { kind: "kept" as const, value: t(`${prefix}.${key}-kept`, vars), testId: `${key}-kept` },
    { kind: "undo" as const, value: t(`${prefix}.${key}-undo`, vars), testId: `${key}-undo` },
  ];

  return (
    <Frame>
      {behindSheet ? <div style={{ height: "var(--seed-dimension-x14)" }} /> : <ScreenTopBar variant="plain-title-on-scroll" title={t(`${k}.screen-title`)} titleEl={titleEl} />}
      <VStack gap="x2" paddingX="spacingX.globalGutter" paddingBottom="x6">
        <div>
          <Text ref={setTitleEl} textStyle="t8Bold" color="fg.neutral" className="copy">
            {t(`${k}.screen-title`)}
          </Text>
        </div>
        <div className="rule-double" aria-hidden />
      </VStack>

      {data.status === "loading" || account.status === "loading" ? <SkeletonRows count={5} dateColumn={false} /> : null}

      {s && a ? (
        <>
          {/* 내 데이터 — 저장 요약 → 내보내기 → 모두 지우기 */}
          <VStack gap="x3" paddingX="spacingX.globalGutter">
            <Text textStyle="t6Bold" color="fg.neutral">
              {t(`${k}.section-title`)}
            </Text>
            <StorageSummary a={a} onSync={() => void syncNow()} syncing={syncing} onMigrateLater={openMigrateLater} onExportDeleted={() => void exportWithToast("deleted")} onEraseDeleted={() => setDlg("erase-deleted")} />
            <VStack gap="x1">
              <List.Root style={{ marginInline: "calc(var(--seed-dimension-spacing-x-global-gutter) * -1)" }}>
                <List.Item role="button" tabIndex={0} className="row-press" data-testid="export-row" onClick={exportData} onKeyDown={keyPress(exportData)} style={{ minHeight: "var(--seed-dimension-x16)" }}>
                  <List.Prefix style={{ paddingRight: "var(--seed-dimension-x3)" }}>
                    <Ico svg={svgs.download} size="x6" color="fg.neutral" />
                  </List.Prefix>
                  <List.Content>
                    <List.Title>{t(`${k}.export-data`)}</List.Title>
                    <List.Detail style={{ paddingTop: "var(--seed-dimension-x1)" }}>{t(`${k}.export-data-body`)}</List.Detail>
                  </List.Content>
                </List.Item>
              </List.Root>
              <VStack gap="x1" className="export-scope" style={{ paddingLeft: "calc(var(--seed-dimension-x6) + var(--seed-dimension-x3))" }}>
                <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="export-scope-note">
                  <Sentences text={t(`${a.signedIn ? ks : k}.export-scope-note${s.visits > 0 ? "" : "-zero"}`, { n: fmtNumber(s.visits) })} />
                </Text>
                {a.signedIn && a.localKept > 0 ? (
                  <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="export-scope-kept-note">
                    <Sentences text={t(`${kp}.export-scope-kept-note`)} />
                  </Text>
                ) : null}
              </VStack>
            </VStack>
            <HStack justify="center" style={{ borderTop: "1px solid var(--seed-color-stroke-neutral-muted)", paddingTop: "var(--seed-dimension-x3)" }}>
              <ActionButton variant="ghost" size="medium" data-testid="delete-all-button" onClick={guard(() => setDlg("delete-all"))} style={{ minHeight: "var(--seed-dimension-x12)" }}>
                <span style={{ color: "var(--seed-color-fg-critical)" }}>{t(`${k}.delete-all-button`)}</span>
              </ActionButton>
            </HStack>
          </VStack>

          {/* 권한 — 위치만 (웹은 사진을 고를 때마다 허용되어 사진 줄이 없다) */}
          <VStack gap="x3" style={{ paddingTop: "var(--seed-dimension-x12)" }}>
            <Gutter>
              <Text textStyle="t6Bold" color="fg.neutral">
                {t(`${k}.permission-title`)}
              </Text>
            </Gutter>
            <List.Root>
              <List.Item data-testid="location-permission-row" style={{ minHeight: "var(--seed-dimension-x16)" }}>
                <List.Content>
                  <List.Title>{t(`${k}.permission-location`)}</List.Title>
                  <List.Detail>{t(`${k}.permission-location-body`)}</List.Detail>
                </List.Content>
                <List.Suffix>
                  {/* 현재 허용 상태를 면의 무게로 구분 — ① 허용됨 solid · ② ③ 허용 안 함 weak · ④ 알 수 없음 outline (색 구분 없음 · 23-11) */}
                  <Badge variant={s.locationState === "allowed" ? "solid" : s.locationState === "unknown" ? "outline" : "weak"} tone="neutral" size="medium" className="nowrap" data-testid="location-permission-status" data-state={s.locationState} style={{ maxWidth: "none" }}>
                    {t(`${k}.location-state-${s.locationState}`)}
                  </Badge>
                </List.Suffix>
              </List.Item>
            </List.Root>
            {s.locationState === "blocked" ? (
              <Gutter style={{ marginTop: "calc(var(--seed-dimension-x1) - var(--seed-dimension-x3))" }}>
                <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="location-blocked-note">
                  <Sentences text={t(`${k}.location-blocked-help`)} />
                </Text>
              </Gutter>
            ) : null}
          </VStack>

          {/* 서비스 구역 — 머리 → 서비스 소개 다시 보기(동작하는 줄) → 알림(준비중) */}
          <VStack gap="x3" style={{ paddingTop: "var(--seed-dimension-x12)" }}>
            <Gutter>
              <Text textStyle="t6Bold" color="fg.neutral" data-testid="service-section-title">
                {t(`${k}.service-section-title`)}
              </Text>
            </Gutter>
            <List.Root>
              <NavRow tid="replay-onboarding-row" title={t(`${k}.replay-onboarding-row`)} onPress={replay} />
              {s.notify?.app ? (
                <NotifyRow summary={s.notify.summary} onPress={() => void navigate("/notification-settings")} />
              ) : (
                <SoonRow tid="notification-row" title={t(`${k}.notification-row`)} detail={t(`${k}.notification-row-body`)} onPress={() => setSoon("notification")} />
              )}
            </List.Root>
          </VStack>

          {/* 계정 구역 (17-4) — 로그인 전: 로그인하기 줄 · 로그인 후: 닉네임(읽기) · 로그아웃 · (만료면) 다시 로그인 */}
          <VStack gap="x3" style={{ paddingTop: "var(--seed-dimension-x12)" }}>
            <Gutter>
              <Text textStyle="t6Bold" color="fg.neutral" data-testid="account-title">
                {t(`${k}.account-title`)}
              </Text>
            </Gutter>
            <List.Root>
              {a.signedIn ? (
                <>
                  <List.Item data-testid="account-name" style={{ minHeight: "var(--seed-dimension-x12)" }}>
                    <List.Content>
                      <List.Title style={{ fontWeight: "var(--seed-font-weight-bold)" }}>{t(`${ks}.account-name`, { nickname: a.nickname ?? "" })}</List.Title>
                    </List.Content>
                  </List.Item>
                  <PlainRow
                    tid="logout-button"
                    title={t(`${ks}.logout-button`)}
                    onPress={() => {
                      setEraseOn(false);
                      setDlg("logout");
                    }}
                  />
                  {a.expired ? <NavRow tid="relogin-row" title={t(`${ke}.relogin-row`)} onPress={openLogin} /> : null}
                </>
              ) : (
                <NavRow tid="account-row" title={t(`${k}.account-row`)} onPress={openLogin} />
              )}
            </List.Root>
          </VStack>

          {/* 정보 구역 — 처리방침 · 이용약관(문서 화면) · 문의하기(메일) · 앱 버전(읽기만) (13-10) */}
          <VStack gap="x3" style={{ paddingTop: "var(--seed-dimension-x12)" }}>
            <Gutter>
              <Text textStyle="t6Bold" color="fg.neutral" data-testid="info-section-title">
                {t(`${k}.info-section-title`)}
              </Text>
            </Gutter>
            <List.Root>
              <NavRow tid="privacy-row" title={t(`${k}.privacy-row`)} detail={hintFor("privacy")} detailId="policy-notice-hint" onPress={() => void navigate(documentPath("privacy"))} />
              <NavRow tid="terms-row" title={t(`${k}.terms-row`)} detail={hintFor("terms")} detailId="policy-notice-hint" onPress={() => void navigate(documentPath("terms"))} />
              <NavRow tid="contact-row" title={t(`${k}.contact-row`)} external onPress={() => (window.location.href = `mailto:${CONTACT}`)} />
              <List.Item data-testid="version-row" style={{ minHeight: "var(--seed-dimension-x12)" }}>
                <List.Content>
                  <List.Title>{t(`${k}.version-row`)}</List.Title>
                </List.Content>
                <List.Suffix>
                  <Text textStyle="t4Regular" color="fg.neutralMuted" className="tnum" data-testid="version-value">
                    {t(`${k}.version-value`, { version: pkg.version })}
                  </Text>
                </List.Suffix>
              </List.Item>
            </List.Root>
          </VStack>

          {/* 위험 구역 — 로그인 후에만, 맨 아래 (접근은 멀리 · 로그아웃은 가까이) */}
          {a.signedIn ? (
            <div className="danger-zone">
              <div className="danger-zone__rule" aria-hidden />
              <Gutter style={{ paddingTop: "var(--seed-dimension-x3)" }}>
                <ActionButton variant="ghost" size="medium" data-testid="delete-account-button" onClick={guard(() => setDlg("delete-account"))} style={{ minHeight: "var(--seed-dimension-x12)", justifyContent: "flex-start", paddingInline: 0 }}>
                  <span style={{ color: "var(--seed-color-fg-critical)" }}>{t(`${ks}.delete-account-button`)}</span>
                </ActionButton>
              </Gutter>
            </div>
          ) : null}

          <div className="screen-bottom" />

          <AppSoonDialog feature={soon} onClose={() => setSoon(null)} />

          {/* ── 로그아웃 (한 단계) — 세 줄 틀 + 한 줄 더 + 「이 기기에서 기록도 지우기」 ── */}
          <RiskDialog
            open={dlg === "logout"}
            onOpenChange={(o) => !o && setDlg(null)}
            testId="logout-dialog"
            title={t(`${ks}.logout-title`)}
            erase
            weighted
            destructive={eraseOn}
            safeLabel={t(`${ks}.logout-cancel`)}
            safeTestId="logout-cancel"
            onSafe={() => setDlg(null)}
            actionLabel={t(eraseOn ? `${ks}.logout-erase-ok` : `${ks}.logout-ok`)}
            widestActionLabel={t(`${ks}.logout-erase-ok`)}
            actionTestId="logout-ok"
            onAction={() => void logoutNow()}
          >
            <RiskFrame
              rows={frame("logout").map((r) => (r.kind === "kept" && a.unsent > 0 ? { ...r, value: [r.value, t(`${ks}.logout-kept-unsent`, { n: fmtNumber(a.unsent) })] } : r))}
            />
            <RiskNotes
              notes={[
                a.localKept > 0 ? { text: t(`${kp}.logout-after-kept-note`, { n: fmtNumber(a.localKept) }), testId: "logout-risk-note" } : { text: t(`${ks}.logout-after-note`), testId: "logout-risk-note" },
                ...(a.unsent > 0 ? [{ text: t(`${kp}.logout-unsent-note`, { n: fmtNumber(a.unsent) }), testId: "logout-sync-note" }] : []),
              ]}
            />
            {a.unsent > 0 ? <RiskAction label={t(`${kp}.sync-now`)} testId="sync-now" busy={syncing} onPress={() => void syncNow(true)} /> : null}
            <EraseOption
              label={t(`${ks}.logout-erase-option`)}
              body={t(`${ks}.logout-erase-option-body`)}
              onChange={setEraseOn}
              warning={
                <Callout.Root tone="neutral" className="risk-warning" data-testid="logout-erase-warning" aria-label={t(`${ks}.logout-erase-warning-title`)}>
                  <Callout.Content>
                    <RiskFrame
                      compact
                      rows={[
                        { kind: "gone", value: a.unsent > 0 ? [t(`${ks}.logout-erase-gone`), t(`${kp}.logout-erase-gone-unsent`, { n: fmtNumber(a.unsent) })] : t(`${ks}.logout-erase-gone`), testId: "logout-erase-gone" },
                        { kind: "kept", value: t(`${ks}.logout-erase-kept`), testId: "logout-erase-kept" },
                        { kind: "undo", value: t(`${ks}.logout-erase-undo`), testId: "logout-erase-undo", bold: true },
                      ]}
                    />
                    <Callout.Link data-testid="export-before-logout" data-hit="x12" onClick={() => void exportWithToast()}>
                      {t(`${ks}.export-before-logout`)}
                    </Callout.Link>
                  </Callout.Content>
                </Callout.Root>
              }
            />
          </RiskDialog>

          {/* ── 기록 전체 삭제 — 지금 보이는 묶음 하나만 (로그인 전 · 로그인 중 · 남겨 둔 기록이 있는 모양) ── */}
          <RiskDialog
            open={dlg === "delete-all"}
            onOpenChange={(o) => !o && setDlg(null)}
            testId="delete-all-dialog"
            title={t(a.signedIn ? `${ks}.delete-all-confirm-signed-in-title` : `${k}.delete-all-confirm-title`)}
            destructive
            safeLabel={t(`${k}.delete-all-cancel`)}
            safeTestId="delete-all-cancel"
            onSafe={() => setDlg(null)}
            actionLabel={t(`${k}.delete-all-next`)}
            actionTestId="delete-all-next"
            onAction={() => setDlg("delete-all-final")}
          >
            {/* 첫째 확인 — 결과 한 줄 + 「자세히」 접힘 (25-8 ③) · 둘째 최종 확인은 그대로 */}
            <PrivacyNote
              form="dialog"
              testId="delete-all-summary-note"
              summaryKey={a.signedIn ? `${ks}.delete-all-confirm-signed-in-summary` : `${k}.delete-all-confirm-summary`}
              summaryText={t(a.signedIn ? `${ks}.delete-all-confirm-signed-in-summary` : `${k}.delete-all-confirm-summary`, { visits: fmtNumber(s.visits) })}
              toggleKey={a.signedIn ? `${ks}.delete-detail-toggle` : `${k}.delete-detail-toggle`}
              onOpenChange={setDeleteDetailOpen}
              detail={
                a.signedIn ? (
                  <RiskFrame
                    small
                    rows={frame("delete-all-confirm-signed-in", { visits: fmtNumber(s.visits), photos: fmtNumber(s.photos) }).map((r) =>
                      r.kind === "kept"
                        ? // qc-16 · qc-18 · qc-19 — 남는 것은 늘 「계정과 로그인」 · 「계정 지우기」 안내 두 줄, 로그인 전 기록이 남을 때만 그 사이에 한 줄 (줄 끝 마침표 없음)
                          {
                            ...r,
                            value: [
                              r.value,
                              ...(a.localKept > 0 ? [t(`${kp}.delete-all-confirm-signed-in-kept-local`, { m: fmtNumber(a.localKept) })] : []),
                              t(`${ks}.delete-all-confirm-signed-in-kept-next`),
                            ],
                          }
                        : r,
                    )}
                  />
                ) : (
                  <RiskFrame
                    small
                    rows={[
                      { kind: "gone", value: t(`${k}.delete-all-confirm-body`, { visits: fmtNumber(s.visits), photos: fmtNumber(s.photos) }), testId: "delete-all-confirm-body" },
                      ...(a.hiddenAccount > 0 ? [{ kind: "kept" as const, value: t(`${k}.delete-all-confirm-kept-hidden`), testId: "delete-all-confirm-kept-hidden" }] : []),
                      { kind: "undo", value: t(`${k}.delete-all-confirm-undo`), testId: "delete-all-confirm-undo" },
                    ]}
                  />
                )
              }
            />
            {exportLink(t(`${k}.export-before-delete`), "export-before-delete")}
            <RiskNotes
              notes={
                a.signedIn
                  ? a.localKept > 0 && !mergeKept
                    ? [{ text: t(`${kp}.delete-all-confirm-signed-in-kept-local`, { m: fmtNumber(a.localKept) }), testId: "delete-all-risk-note" }]
                    : []
                  : []
              }
            />
          </RiskDialog>
          <RiskDialog
            open={dlg === "delete-all-final"}
            onOpenChange={(o) => !o && setDlg(null)}
            testId="delete-all-final-dialog"
            title={t(a.signedIn ? `${ks}.delete-all-final-signed-in-title` : `${k}.delete-all-final-title`)}
            destructive
            loading={busy}
            safeLabel={t(`${k}.delete-all-final-cancel`)}
            safeTestId="delete-all-final-cancel"
            onSafe={() => setDlg(null)}
            actionLabel={t(a.signedIn ? `${ks}.delete-all-final-signed-in-action` : `${k}.delete-all-final-action`)}
            actionTestId="delete-all-final-ok"
            onAction={() => void wipe()}
          >
            <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="delete-all-final-body">
              <Sentences text={t(a.signedIn ? `${ks}.delete-all-final-signed-in-body` : `${k}.delete-all-final-body`)} />
            </Text>
            {exportLink(t(`${k}.export-before-delete`), "export-before-delete")}
          </RiskDialog>

          {/* ── 계정 지우기 (두 단계) ── */}
          <RiskDialog
            open={dlg === "delete-account"}
            onOpenChange={(o) => !o && setDlg(null)}
            testId="delete-account-dialog"
            title={t(`${ks}.delete-account-confirm-title`)}
            destructive
            safeLabel={t(`${ks}.delete-account-cancel`)}
            safeTestId="delete-account-cancel"
            onSafe={() => setDlg(null)}
            actionLabel={t(`${ks}.delete-account-next`)}
            actionTestId="delete-account-next"
            onAction={() => setDlg("delete-account-final")}
          >
            <RiskFrame rows={frame("delete-account-confirm")} />
            <RiskNotes notes={[{ text: t(`${ks}.delete-account-confirm-kept-other-device`), testId: "delete-account-risk-note" }]} />
            {exportLink(t(`${ks}.export-before-delete-account`), "export-before-delete-account")}
          </RiskDialog>
          <RiskDialog
            open={dlg === "delete-account-final"}
            onOpenChange={(o) => !o && setDlg(null)}
            testId="delete-account-final-dialog"
            title={t(`${ks}.delete-account-final-title`)}
            destructive
            loading={busy}
            safeLabel={t(`${ks}.delete-account-cancel`)}
            safeTestId="delete-account-final-cancel"
            onSafe={() => setDlg(null)}
            actionLabel={t(`${ks}.delete-account-final-ok`)}
            actionTestId="delete-account-final-ok"
            onAction={() => void deleteAccount()}
          >
            <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="delete-account-final-body">
              <Sentences text={t(`${ks}.delete-account-final-body`)} />
            </Text>
            {exportLink(t(`${ks}.export-before-delete-account`), "export-before-delete-account")}
          </RiskDialog>

          {/* ── 이 기기에서 지우기 — 지워진 계정의 이 기기 기록 (두 단계) ── */}
          <RiskDialog
            open={dlg === "erase-deleted"}
            onOpenChange={(o) => !o && setDlg(null)}
            testId="erase-deleted-dialog"
            title={t(`${kx}.erase-deleted-confirm-title`)}
            destructive
            safeLabel={t(`${kx}.erase-deleted-cancel`)}
            safeTestId="erase-deleted-cancel"
            onSafe={() => setDlg(null)}
            actionLabel={t(`${kx}.erase-deleted-next`)}
            actionTestId="erase-deleted-next"
            onAction={() => setDlg("erase-deleted-final")}
          >
            <PrivacyNote
              form="dialog"
              testId="erase-deleted-summary-note"
              summaryKey={`${kx}.erase-deleted-confirm-summary`}
              summaryText={t(`${kx}.erase-deleted-confirm-summary`, { n: fmtNumber(a.deletedBundle) })}
              toggleKey={`${kx}.delete-detail-toggle`}
              detail={<RiskFrame small rows={frame("erase-deleted-confirm", { n: fmtNumber(a.deletedBundle) }, kx)} />}
            />
            {exportLink(t(`${kx}.export-before-erase-deleted`), "export-before-erase-deleted", "deleted")}
          </RiskDialog>
          <RiskDialog
            open={dlg === "erase-deleted-final"}
            onOpenChange={(o) => !o && setDlg(null)}
            testId="erase-deleted-final-dialog"
            title={t(`${kx}.erase-deleted-final-title`)}
            destructive
            loading={busy}
            safeLabel={t(`${kx}.erase-deleted-cancel`)}
            safeTestId="erase-deleted-final-cancel"
            onSafe={() => setDlg(null)}
            actionLabel={t(`${kx}.erase-deleted-final-ok`)}
            actionTestId="erase-deleted-final-ok"
            onAction={() => void eraseDeleted()}
          >
            <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="erase-deleted-final-body">
              <Sentences text={t(`${kx}.erase-deleted-final-body`)} />
            </Text>
            {exportLink(t(`${kx}.export-before-erase-deleted`), "export-before-erase-deleted", "deleted")}
          </RiskDialog>
        </>
      ) : null}
    </Frame>
  );
}

/** 저장 안내 요약 (17-4) — 로그인 전은 한 줄 안내 · 로그인 후는 한눈 요약(줄마다 한 가지 사실) */
function StorageSummary({ a, onSync, syncing, onMigrateLater, onExportDeleted, onEraseDeleted }: { a: AccountStatus; onSync: () => void; syncing: boolean; onMigrateLater: () => void; onExportDeleted: () => void; onEraseDeleted: () => void }) {
  const n = (v: number) => fmtNumber(v);
  const deleted =
    a.deletedBundle > 0 ? (
      <div className="summary-deleted" data-testid="summary-account-deleted">
        <Text textStyle="t4Regular" color="fg.neutral" className="copy tnum" data-testid="summary-account-deleted-text">
          {t(`${kx}.summary-account-deleted`, { n: n(a.deletedBundle) })}
        </Text>
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="export-deleted-scope-note" style={{ marginTop: "var(--seed-dimension-x1)" }}>
          <Sentences text={t(`${kx}.export-deleted-scope-note`)} />
        </Text>
        <HStack gap="x2" align="center" style={{ marginTop: "var(--seed-dimension-x2)", flexWrap: "wrap" }}>
          <ActionButton variant="neutralOutline" size="small" data-testid="export-deleted" data-hit="x12" onClick={onExportDeleted}>
            {t(`${kx}.export-deleted`, { n: n(a.deletedBundle) })}
          </ActionButton>
          <ActionButton variant="ghost" size="small" data-testid="erase-deleted-button" data-hit="x12" onClick={onEraseDeleted}>
            <span style={{ color: "var(--seed-color-fg-critical)" }}>{t(`${kx}.erase-deleted-button`)}</span>
          </ActionButton>
        </HStack>
      </div>
    ) : null;
  if (!a.signedIn) {
    return (
      <Callout.Root tone="neutral" className="storage-summary" data-testid="local-storage-note">
        <Callout.Content>
          <Callout.Description className="copy">
            <Sentences text={t(`${k}.local-storage-note`)} />
          </Callout.Description>
          {deleted}
        </Callout.Content>
      </Callout.Root>
    );
  }
  const line = (child: ReactNode, tid: string) => (
    <div className="summary-line" data-testid={tid}>
      {child}
    </div>
  );
  return (
    <Callout.Root tone="neutral" className="storage-summary" data-testid="storage-summary">
      <Callout.Content>
        {a.expired
          ? line(
              <Text textStyle="t4Regular" color="fg.neutral" className="copy">
                {t(`${ke}.summary-expired`)}
              </Text>,
              "summary-expired",
            )
          : null}
        {line(
          <Text textStyle="t4Regular" color="fg.neutral" className="copy tnum">
            {t(`${ks}.summary-account`, { n: n(a.accountCount) })}
          </Text>,
          "summary-account",
        )}
        {line(
          <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy">
            {t(`${ks}.summary-photos`)}
          </Text>,
          "summary-photos",
        )}
        {a.unsent > 0
          ? line(
              <>
                <Text textStyle="t4Regular" color="fg.neutral" className="copy tnum summary-line__text">
                  {t(`${kp}.summary-unsent`, { n: n(a.unsent) })}
                </Text>
                <ActionButton variant="neutralOutline" size="small" data-testid="sync-now" data-hit="x12" loading={syncing} onClick={onSync} className="summary-line__button">
                  {t(`${kp}.sync-now`)}
                </ActionButton>
              </>,
              "summary-unsent",
            )
          : null}
        {a.localKept > 0
          ? line(
              <>
                <Text textStyle="t4Regular" color="fg.neutral" className="copy tnum summary-line__text">
                  {t(`${kp}.summary-local-kept`, { n: n(a.localKept) })}
                </Text>
                <ActionButton variant="neutralOutline" size="small" data-testid="migrate-later-row" data-hit="x12" onClick={onMigrateLater} className="summary-line__button">
                  {t(`${kp}.migrate-later-row`)}
                </ActionButton>
              </>,
              "summary-local-kept",
            )
          : null}
        {deleted}
      </Callout.Content>
    </Callout.Root>
  );
}

const keyPress = (fn: () => void) => (e: KeyboardEvent<HTMLElement>) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    fn();
  }
};

/** 눌러서 이동하는 줄 — 오른쪽 끝 › (외부 링크는 외부 링크 아이콘) (13-8) */
function NavRow({ tid, title, onPress, external, detail, detailId }: { tid: string; title: string; onPress: () => void; external?: boolean; detail?: string; detailId?: string }) {
  return (
    <List.Item role="button" tabIndex={0} className={detail ? "row-press policy-hint-row" : "row-press"} data-testid={tid} onClick={onPress} onKeyDown={keyPress(onPress)} style={{ minHeight: "var(--seed-dimension-x12)" }}>
      <List.Content>
        <List.Title>{title}</List.Title>
        {detail ? (
          <List.Detail className="policy-hint" data-testid={detailId}>
            {detail}
          </List.Detail>
        ) : null}
      </List.Content>
      <List.Suffix>
        <Ico svg={external ? svgs.external : svgs.chevron} size="x5" color="fg.neutralSubtle" />
      </List.Suffix>
    </List.Item>
  );
}

/** 눌러서 하는 줄 — › 없음 · 눌림 바탕만 (로그아웃 · 13-8) */
function PlainRow({ tid, title, onPress }: { tid: string; title: string; onPress: () => void }) {
  return (
    <List.Item role="button" tabIndex={0} className="row-press" data-testid={tid} onClick={onPress} onKeyDown={keyPress(onPress)} style={{ minHeight: "var(--seed-dimension-x12)" }}>
      <List.Content>
        <List.Title>{title}</List.Title>
      </List.Content>
    </List.Item>
  );
}

/** 「준비중」 줄 — 눌림 가능(disabled 아님), 라벨만 보조 색, 오른쪽 끝에 글자 배지 (design-rules 12-2 · 13-3) */
function SoonRow({ tid, title, detail, onPress }: { tid: string; title: string; detail?: string; onPress: () => void }) {
  return (
    <List.Item role="button" tabIndex={0} className="row-press" data-testid={tid} onClick={onPress} onKeyDown={keyPress(onPress)} style={{ minHeight: "var(--seed-dimension-x12)" }}>
      <List.Content>
        <List.Title style={{ color: "var(--seed-color-fg-neutral-muted)" }}>{title}</List.Title>
        {detail ? <List.Detail>{detail}</List.Detail> : null}
      </List.Content>
      <List.Suffix>
        <Badge variant="outline" tone="neutral" size="medium" className="nowrap" data-testid="soon-badge">
          {t("common.soon-badge")}
        </Badge>
      </List.Suffix>
    </List.Item>
  );
}

/** 앱 기준 알림 줄 (29-11) — 보통 이동 줄 · 설명이 있어 줄 높이 x14 · 오른쪽에 요약 값 + › */
function NotifyRow({ summary, onPress }: { summary: Summary; onPress: () => void }) {
  return (
    <List.Item role="button" tabIndex={0} className="row-press" data-testid="notification-row" onClick={onPress} onKeyDown={keyPress(onPress)} style={{ minHeight: "var(--seed-dimension-x14)" }}>
      <List.Content>
        <List.Title>{t(`${k}.notification-row`)}</List.Title>
        <List.Detail data-testid="notification-row-body">{t("screens.settings.app.notification-row-body")}</List.Detail>
      </List.Content>
      <List.Suffix>
        <HStack align="center" gap="x2">
          {summary === "blocked" ? (
            <Badge variant="weak" tone="neutral" size="medium" className="nowrap" data-testid="notification-value" data-summary={summary}>
              {t("screens.settings.app.notification-value-blocked")}
            </Badge>
          ) : summary === "unsupported" ? (
            <Badge variant="outline" tone="neutral" size="medium" className="nowrap" data-testid="notification-value" data-summary={summary}>
              {t("screens.settings.app.notification-value-unsupported")}
            </Badge>
          ) : (
            <Text textStyle="t4Regular" color="fg.neutralMuted" className="nowrap" data-testid="notification-value" data-summary={summary}>
              {t(`screens.settings.app.notification-value-${summary}`)}
            </Text>
          )}
          <Ico svg={svgs.chevron} size="x5" color="fg.neutralSubtle" />
        </HStack>
      </List.Suffix>
    </List.Item>
  );
}

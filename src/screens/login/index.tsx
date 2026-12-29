import { ActionButton, BottomSheet, Callout, Text, VStack } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { KakaoLoginButton } from "../../components/custom/KakaoLoginButton/index.tsx";
import { ProgressBar } from "../../components/custom/ProgressBar/index.tsx";
import { ApiError, api } from "../../lib/api.ts";
import type { MigrateDone, MigrateInfo } from "../../lib/accountTypes.ts";
import { auth } from "../../lib/auth/index.ts";
import { loginOrigin, loginPending, usedCodes } from "../../lib/auth/fake.ts";
import type { LoginOriginName } from "../../lib/auth/fake.ts";
import { t } from "../../lib/content.ts";
import { fmtMonthDay, fmtNumber } from "../../lib/format.ts";
import { goBack, navigate, prevLoc, refreshScreen } from "../../lib/router.tsx";
import { useRemote } from "../../lib/useApi.ts";
import { Sentences, splitTail } from "../../ui/Copy.tsx";
import { queueResultToast } from "../../ui/ResultToast.tsx";
import { Spinner } from "../../ui/Spinner.tsx";
import { useInit } from "../../ui/lists.tsx";

type Phase = "default" | "loading" | "cancelled" | "error" | "migrate" | "migrating" | "migrate-error" | "migrate-done";
type Init = { phase?: Phase; reason?: "network" | "server" };
type Next = "close" | "migrate" | "migrate-done" | "migrate-error";
const k = "screens.login";
const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;
// 문장 속 자리를 링크로 바꾸기 위한 임시 표지 (화면에 보이지 않는다)
const MARK_TERMS = "\u0001";
const MARK_PRIVACY = "\u0002";
const sleep = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms));
/** 진행 표시는 200ms 뒤에 나타나고(그 안에 끝나면 보이지 않는다) 한 번 보이면 300ms 이상 남는다 (6-6) */
const SHOW_AFTER = 200;
const SHOW_MIN = 300;

/** 로그인은 화면 전환이 아니라 모달 라우트다 — 뒤 화면(연 곳)은 App 이 그대로 세워 두고 이 시트만 올린다 (6-5 · Q2-003) */
export default function Login({ closing = false }: { closing?: boolean }) {
  const init = useInit<Init>("login");
  if (!init) return null;
  return <Body init={init} closing={closing} />;
}

/** 약관 안내 문장 속 {terms} · {privacy} 자리를 밑줄 링크로 채운다 (13-3) */
function TermsNote() {
  const note = t(`${k}.default.terms-note`, { terms: MARK_TERMS, privacy: MARK_PRIVACY });
  // 끝에서 공백 제외 6자 이상(「것으로 봅니다」)은 한 덩어리로 묶어 한 낱말 줄이 남지 않게 한다 (13-7a ③)
  const { head, tail } = splitTail(note);
  const parts = head.split(/(\u0001|\u0002)/);
  const out: ReactNode[] = [];
  parts.forEach((p, i) => {
    if (p === MARK_TERMS || p === MARK_PRIVACY) {
      const terms = p === MARK_TERMS;
      // 링크 바로 뒤 조사(「과」 「에」)는 링크와 한 덩어리 — 조사가 줄 맨 앞에 혼자 남지 않게 (13-7a)
      const after = parts[i + 1] ?? "";
      const particle = /^\S*/.exec(after)?.[0] ?? "";
      parts[i + 1] = after.slice(particle.length);
      out.push(
        <span key={i} className="nowrap">
          <button type="button" className="inline-link focusable" data-testid={terms ? "terms-link" : "privacy-link"} onClick={() => void navigate(terms ? "/policy-document?doc=terms" : "/policy-document")}>
            {t(`${k}.default.${terms ? "terms" : "privacy"}-link`)}
          </button>
          {particle}
        </span>,
      );
    } else if (p) out.push(<span key={i}>{p}</span>);
  });
  return (
    <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="terms-note">
      {out}
      {head ? " " : null}
      <span className="nowrap">{tail}</span>
    </Text>
  );
}

/** 카카오 버튼 아래 — 닉네임만 받는다는 한 줄 + 약관 안내 */
function Lower({ children }: { children?: ReactNode }) {
  return (
    <>
      {children}
      <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="login-scope-note" style={{ marginTop: "var(--seed-dimension-x2)" }}>
        {t(`${k}.default.kakao-note`)}
      </Text>
      <div style={{ paddingTop: "var(--seed-dimension-x4)", paddingBottom: "var(--seed-dimension-x3_5)" /* 뒤 링크 누름 영역이 아래로 뻗을 자리 (pe-01) */ }}>
        <TermsNote />
      </div>
    </>
  );
}

function Body({ init, closing }: { init: Init; closing: boolean }) {
  const q = new URLSearchParams(window.location.search);
  const fx = q.get("fx");
  const later = q.get("later") === "1" || fx === "from-settings";
  const origin: LoginOriginName = fx === "opened-from-home" ? "home" : fx === "opened-from-receipt" ? "receipt" : fx === "from-settings" ? "settings" : loginOrigin.get();
  const [open, setOpen] = useState(true);
  const [phase, setPhase] = useState<Phase | null>(init.phase ?? null);
  const [reason, setReason] = useState<"network" | "server">(init.reason ?? "network");
  const [navigating, setNavigating] = useState(false);
  const timer = useRef(0);
  const sheetRef = useRef<HTMLDivElement>(null);
  const started = useRef(false);
  /** 이미 떠나는 중 — 시트 닫힘이 닫기 처리를 한 번 더 불러도 두 번째 이동은 하지 않는다 (끝낸 직후 도착이 흔들리지 않게) */
  const leaving = useRef(false);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // 모달이 떠 있는 동안 문서 높이를 화면 크기로 묶는다 — 뒤 화면이 길어도 문서가 늘어나지 않아 화면 크기로 찍힌다 (rv-r2-10).
  // 스크롤 위치는 본문(body) 안으로 옮겨 그대로 두고, 닫을 때 되돌린다
  useEffect(() => {
    const y = window.scrollY;
    document.documentElement.setAttribute("data-modal-clip", "");
    const rootEl = document.getElementById("root");
    if (rootEl) rootEl.scrollTop = y;
    return () => {
      const top = rootEl ? rootEl.scrollTop : 0;
      document.documentElement.removeAttribute("data-modal-clip");
      if (rootEl) rootEl.scrollTop = 0;
      // 뒤 화면에 남을 때만 되돌린다 — 시트에서 다른 화면(약관 · 처리방침)으로 가면 그 화면은 맨 위다 (gx-05)
      if (/^\/(login|settings|home|receipt)(\/|$)/.test(window.location.pathname)) window.scrollTo(0, top);
    };
  }, []);

  const busy = phase === "loading" || phase === "migrating" || phase === null;

  // 시트를 닫는 모든 방식(닫기 · 어둠 누르기 · 끌기 · Esc · 뒤로 가기)은 시트 닫힘(d4)이 끝난 뒤 주소 칸을 걷어 낸다 — 이력 규칙 ② 처리 뒤 연 곳 주소로 replace
  const leave = (to: "/home" | "/settings", toast?: string) => {
    if (leaving.current) return;
    leaving.current = true;
    setOpen(false);
    // 끝낸 곳 표지는 남기되 낡은 /login 칸의 replace 목적지는 「연 곳」(loginOrigin.get())이다 — flows F16 단계 7 · decisions aa-06 (aa-23)
    loginOrigin.finished(to === "/home" ? "home" : "settings");
    timer.current = window.setTimeout(() => {
      if (toast) queueResultToast({ message: toast, bar: true });
      refreshScreen();
      if (prevLoc()?.screen === to.slice(1)) goBack(to);
      else void navigate(to, { replace: true });
    }, 200);
  };
  /** 영수증에서 연 로그인 — 닫기 · 취소 · 오류는 login-required 로 돌아오고(앞 칸이 영수증이면 시트만 걷는다), 로그인이 끝나면 영수증을 다시 여는 것과 같다 (pc-119 · pc-128) */
  const receiptUrl = () => {
    const rid = loginOrigin.getReceiptId();
    return rid ? `/receipt/${encodeURIComponent(rid)}` : "/receipt";
  };
  const toReceipt = (toast?: string) => {
    if (leaving.current) return;
    leaving.current = true;
    setOpen(false);
    timer.current = window.setTimeout(() => {
      if (toast) queueResultToast({ message: toast, bar: true });
      refreshScreen(); // 앞 칸이 영수증이면 그 칸이 그대로 남는다 — 로그인이 끝났다는 것은 이 알림으로 영수증이 안다
      if (prevLoc()?.screen === "receipt") goBack(receiptUrl());
      else void navigate(receiptUrl(), { replace: true });
    }, 200);
  };
  const toOrigin = () => (origin === "receipt" ? toReceipt() : leave(origin === "home" ? "/home" : "/settings"));
  const toHome = (toast?: string) => {
    if (origin === "receipt") return toReceipt(toast);
    if (leaving.current) return;
    leaving.current = true;
    setOpen(false);
    loginOrigin.finished("home");
    timer.current = window.setTimeout(() => {
      if (toast) queueResultToast({ message: toast, bar: true });
      refreshScreen();
      void navigate("/home", { replace: true });
    }, 200);
  };
  const cleanUrl = () => void navigate(`/login${later ? "?later=1" : ""}`, { replace: true });
  const route = (next: Next) => {
    if (next === "close") toOrigin();
    else setPhase(next);
  };

  /** 이미 로그인된 채 열렸을 때 — 옮기기가 끝나지 않았으면 그 시트, 아니면 설정(연 곳)으로 replace (이력 규칙 ⑤) */
  const resolveSigned = async () => {
    const r = await api<{ signedIn: boolean; expired?: boolean; next: Next }>("/api/login/next").catch(() => ({ signedIn: false, expired: false, next: "close" as Next }));
    // 로그인이 안 됐거나 세션이 끝났으면(만료) 다시 들어올 수 있게 default 시트를 연다
    if (!r.signedIn || r.expired) return setPhase("default");
    if (later) return setPhase("migrate");
    if (r.next === "close") return toOrigin();
    setPhase(r.next);
  };

  const process = async (code: string) => {
    const t0 = Date.now();
    const settle = async () => {
      const spent = Date.now() - t0;
      if (spent > SHOW_AFTER) await sleep(Math.max(0, SHOW_AFTER + SHOW_MIN - spent));
    };
    try {
      const res = await api<{ next: Next }>("/api/login/complete", { method: "POST", body: { code } });
      await settle();
      cleanUrl();
      // 로그인으로 보이는 묶음이 바뀌었다 — 뒤에 깔린 연 곳(설정 · 기록함)이 지난 묶음 데이터를 들고 있지 않게 다시 받는다
      refreshScreen();
      route(res.next);
    } catch (e) {
      await settle();
      setReason(e instanceof ApiError && e.status === 503 ? "network" : "server");
      cleanUrl();
      setPhase("error");
    }
  };

  // 카카오에서 돌아온 결과를 읽는다 (픽스처 주소는 init.phase 가 직접 정해 주므로 건너뛴다)
  useEffect(() => {
    if (init.phase || started.current) return;
    started.current = true;
    const ret = auth.readReturn(window.location.search);
    if (ret.kind === "success") {
      // 이미 쓴 확인값은 다시 쓰지 않는다 — 새로고침해도 성공한 로그인이 오류로 보이지 않는다 (③)
      if (usedCodes.has(ret.code)) {
        cleanUrl();
        void resolveSigned();
        return;
      }
      usedCodes.add(ret.code);
      loginPending.clear();
      setPhase("loading");
      void process(ret.code);
    } else if (ret.kind === "cancelled" || ret.kind === "failed") {
      loginPending.clear();
      if (ret.kind === "failed") setReason(ret.reason);
      cleanUrl();
      setPhase(ret.kind === "cancelled" ? "cancelled" : "error");
    } else if (loginPending.has()) {
      // 결과 없이 돌아옴(카카오 화면에서 브라우저 뒤로 가기) — loading 에 머물지 않고 취소로 본다 (④)
      loginPending.clear();
      setPhase("cancelled");
    } else void resolveSigned();
  }, []);

  const goKakao = () => {
    setNavigating(true);
    loginOrigin.set(origin);
    auth.startLogin();
  };

  // 시트 높이 고정 (17-5) — 옮기는 중은 누르기 직전 시트 높이를 이어받고, 다음 상태가 그려지면 그 높이로 6절 모션(d4 · exit)을 따라 줄어든다
  const holdHeight = () => {
    const el = sheetRef.current;
    if (el) el.style.height = `${el.offsetHeight}px`;
  };
  const releaseHeight = () => {
    const el = sheetRef.current;
    if (!el || !el.style.height) return;
    const from = el.offsetHeight;
    el.style.height = "auto";
    const to = el.offsetHeight;
    const done = () => {
      el.style.transition = "";
      el.style.height = "";
    };
    if (to === from || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
    el.style.height = `${from}px`;
    void el.offsetHeight;
    el.style.transition = "height var(--seed-duration-d4) var(--seed-timing-function-exit)";
    el.style.height = `${to}px`;
    window.setTimeout(done, 260);
  };
  // 주소로 바로 열린 옮기는 중(앞 시트 없음)은 누르기 직전 높이를 모르므로, 보이지 않는 옮기기(migrate) 시트를 같은 자리에 한 번 그려 그 높이로 시작한다 (17-5 높이 고정)
  const directMigrating = useRef(init.phase === "migrating").current;
  const ghostRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!directMigrating || phase !== "migrating") return;
    const ghost = ghostRef.current;
    const sheet = sheetRef.current;
    if (!ghost || !sheet) return;
    const fit = () => {
      const h = ghost.offsetTop + ghost.offsetHeight;
      if (ghost.offsetHeight > 0) sheet.style.height = `${h}px`;
    };
    const ro = new ResizeObserver(fit);
    ro.observe(ghost);
    fit();
    return () => ro.disconnect();
  }, [phase]);
  useEffect(() => {
    // 앞 시트에서 이어진 옮기는 중은 방금 시트 높이를 그대로 이어 받는다 (holdHeight 가 이미 걸었다)
    if (phase === "migrating" && !directMigrating && !sheetRef.current?.style.height) holdHeight();
  }, [phase]);

  // 옮기기
  const startMigrate = async () => {
    await api("/api/login/migrate/start", { method: "POST", body: { later } });
    holdHeight();
    setPhase("migrating");
  };
  const retryMigrate = async () => {
    await api("/api/login/migrate/retry", { method: "POST" });
    holdHeight();
    setPhase("migrating");
  };
  const skipMigrate = async () => {
    if (later && phase === "migrate") {
      // 「나중에」 — 이미 옮기지 않은 상태라 아무것도 바뀌지 않고 설정으로
      toOrigin();
      return;
    }
    await api("/api/login/migrate/skip", { method: "POST" });
    toHome(t(`${k}.migrate.skip-migrate-toast`));
  };
  const finish = async () => {
    await api("/api/login/finish", { method: "POST" });
    toHome();
  };

  // 닫기(닫기 · 어둠 누르기 · 끌기 · Esc)
  const onClose = () => {
    if (busy) return;
    if (phase === "migrate-error") void skipMigrate();
    else if (phase === "migrate-done") void finish();
    else toOrigin();
  };

  return (
    <BottomSheet.Root open={open && !closing} onOpenChange={(o) => (o ? undefined : onClose())}>
      <BottomSheet.Positioner>
        <BottomSheet.Backdrop />
        <BottomSheet.Content ref={sheetRef} data-testid="login-sheet" className="login-sheet" data-busy={busy ? "" : undefined} data-phase={phase ?? "pending"}>
          <BottomSheet.Handle />
          {phase === null ? <div className="login-sheet__pending" aria-hidden /> : null}
          {phase === "default" || phase === "loading" ? <Entry loading={phase === "loading"} navigating={navigating} onKakao={goKakao} /> : null}
          {phase === "cancelled" ? (
            <Frame title={t(`${k}.cancelled.cancelled-title`)}>
              <Text textStyle="t4Regular" color="fg.neutral" className="copy login-cancelled-note" data-testid="login-result-note">
                {t(`${k}.cancelled.cancelled-body`)}
              </Text>
              <div style={{ paddingTop: "var(--seed-dimension-x5)" }}>
                <KakaoLoginButton label={t(`${k}.cancelled.login-kakao`)} onPress={goKakao} navigating={navigating} />
              </div>
              <Lower />
            </Frame>
          ) : null}
          {phase === "error" ? (
            <Frame title={t(`${k}.error.error-title`)}>
              <Text textStyle="t4Regular" color="fg.critical" className="copy" data-testid={reason === "network" ? "error-network" : "error-server"}>
                {t(`${k}.error.error-${reason}`)}
              </Text>
              <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="login-result-note" style={{ marginTop: "var(--seed-dimension-x1)" }}>
                {t(`${k}.error.error-records-note`)}
              </Text>
              <ActionButton variant="brandSolid" size="large" data-testid="retry-login" onClick={goKakao} style={{ ...btn, marginTop: "var(--seed-dimension-x5)" }}>
                {t(`${k}.error.retry-login`)}
              </ActionButton>
              <div style={{ paddingTop: "var(--seed-dimension-x4)", paddingBottom: "var(--seed-dimension-x3_5)" }}>
                <TermsNote />
              </div>
            </Frame>
          ) : null}
          {phase === "migrate" ? <MigrateView later={later} onMigrate={startMigrate} onSkip={skipMigrate} /> : null}
          {phase === "migrating" && directMigrating ? (
            <div ref={ghostRef} aria-hidden inert style={{ position: "absolute", insetInline: 0, visibility: "hidden", pointerEvents: "none" }}>
              <MigrateView later={later} onMigrate={() => undefined} onSkip={() => undefined} />
            </div>
          ) : null}
          {phase === "migrating" ? <MigratingView
              onDone={() => {
                refreshScreen(); // 옮기는 동안 계정 묶음 건수가 바뀌었다 — 뒤에 깔린 화면(설정 · 기록함)이 옮기기 전 숫자를 들고 있지 않게 다시 받는다
                setPhase("migrate-done");
              }}
              onFail={() => {
                refreshScreen();
                setPhase("migrate-error");
              }}
            /> : null}
          {phase === "migrate-error" ? <MigrateErrorView onRetry={retryMigrate} onSkip={skipMigrate} onReady={releaseHeight} /> : null}
          {phase === "migrate-done" ? <DoneView onFinish={finish} onReady={releaseHeight} forReceipt={origin === "receipt"} /> : null}
        </BottomSheet.Content>
      </BottomSheet.Positioner>
    </BottomSheet.Root>
  );
}

/** 제목 + 본문 블록 한 틀 — 시트 안 좌우 · 아래 여백은 SEED 시트 그대로 */
function Frame({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <BottomSheet.Header>
        <BottomSheet.Title>{title}</BottomSheet.Title>
      </BottomSheet.Header>
      <BottomSheet.Body>
        <div className="login-body" style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
          {children}
        </div>
      </BottomSheet.Body>
    </>
  );
}

/** default · loading — 카카오 버튼 하나. loading 은 버튼 · 안내 자리를 처리 중 블록으로 덮되 높이는 default 와 같다(아래 내용을 숨겨 둔 채 자리를 지킨다) */
function Entry({ loading, navigating, onKakao }: { loading: boolean; navigating: boolean; onKakao: () => void }) {
  return (
    <Frame title={t(`${k}.default.sheet-title`)}>
      <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="sheet-body">
        <Sentences text={t(`${k}.default.sheet-body`)} />
      </Text>
      <div className="login-lower" style={{ position: "relative", paddingTop: "var(--seed-dimension-x5)" }}>
        <div aria-hidden={loading || undefined} style={loading ? { visibility: "hidden" } : undefined}>
          <KakaoLoginButton label={t(`${k}.default.login-kakao`)} onPress={onKakao} navigating={navigating} />
          <Lower />
        </div>
        {loading ? (
          <div className="login-loading" role="status" aria-busy="true" data-testid="login-loading">
            <Spinner />
            <Text textStyle="t4Regular" color="fg.neutralMuted" data-testid="loading-text" style={{ marginTop: "var(--seed-dimension-x3)", textAlign: "center" }}>
              {t(`${k}.loading.loading-text`)}
            </Text>
          </div>
        ) : null}
      </div>
    </Frame>
  );
}

/** 옮기기 — 건수 · 최근 기록 · 합침 미리 알림 · 옮기지 않으면 어떻게 되는지 (혼동 방지 4) */
function MigrateView({ later, onMigrate, onSkip }: { later: boolean; onMigrate: () => void; onSkip: () => void }) {
  const info = useRemote<MigrateInfo>(`/api/login/migrate?later=${later ? 1 : 0}`);
  if (info.status !== "ready") return <div className="login-sheet__pending" aria-hidden />;
  const d = info.data;
  return (
    <Frame title={t(`${k}.migrate.sheet-title`)}>
      <Text textStyle="t4Bold" color="fg.neutral" className="tnum copy" data-testid="migrate-count">
        {t(`${k}.migrate.migrate-count`, { n: fmtNumber(d.count) })}
      </Text>
      <div className="migrate-recent" data-testid="migrate-recent-list">
        {d.recent.map((r, i) => (
          <div key={i} className="migrate-recent__row" aria-label={r.place ? t(`${k}.migrate.migrate-recent-item`, { place: r.place, date: fmtMonthDay(r.at) }) : t(`${k}.migrate.migrate-recent-item-date-only`, { date: fmtMonthDay(r.at) })}>
            {r.place ? (
              <>
                <Text textStyle="t4Regular" color="fg.neutral" className="copy migrate-recent__place">
                  {r.place}
                </Text>
                <Text textStyle="t3Regular" color="fg.neutralMuted" className="tnum nowrap">
                  {fmtMonthDay(r.at)}
                </Text>
              </>
            ) : (
              <Text textStyle="t4Regular" color="fg.neutral" className="tnum">
                {fmtMonthDay(r.at)}
              </Text>
            )}
          </div>
        ))}
      </div>
      {d.oldKept > 0 ? (
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="migrate-old-note" style={{ marginTop: "var(--seed-dimension-x2)" }}>
          {t(`${k}.migrate.migrate-old-kept-note`, { m: fmtNumber(d.oldKept) })}
        </Text>
      ) : null}
      {d.accountCount > 0 ? (
        <Text textStyle="t3Regular" color="fg.neutral" className="copy tnum" data-testid="migrate-merge-preview" style={{ marginTop: "var(--seed-dimension-x2)" }}>
          {t(`${k}.migrate.migrate-merge-preview`, { k: fmtNumber(d.accountCount) })}
        </Text>
      ) : null}
      {later ? null : (
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="migrate-skip-note" style={{ marginTop: "var(--seed-dimension-x2)" }}>
          <Sentences text={t(`${k}.migrate.migrate-skip-note`)} />
        </Text>
      )}
      <VStack gap="x2" style={{ marginTop: "var(--seed-dimension-x5)" }}>
        <ActionButton variant="brandSolid" size="large" data-testid="migrate-records" onClick={onMigrate} style={btn}>
          {t(`${k}.migrate.migrate-records`)}
        </ActionButton>
        <ActionButton variant="ghost" size="medium" data-testid="skip-migrate" onClick={onSkip} style={{ ...btn, minHeight: "var(--seed-dimension-x12)" }}>
          {later ? t(`${k}.migrate.skip-migrate-later`) : t(`${k}.migrate.skip-migrate`)}
        </ActionButton>
      </VStack>
    </Frame>
  );
}

/** 옮기는 중 — 건수와 진행 막대. 진행은 짧은 간격으로 받아 오고(막대 폭 전환 = 같은 시간 linear), 100% 가 되면 300ms 머문 뒤 다음 상태로 */
function MigratingView({ onDone, onFail }: { onDone: () => void; onFail: () => void }) {
  const [p, setP] = useState({ status: "running", total: 0, done: 0 });
  const poll = 250;
  useEffect(() => {
    let alive = true;
    const tick = async () => {
      const r = await api<{ status: "running" | "done" | "failed" | "idle"; total: number; done: number }>("/api/login/migrate/progress").catch(() => null);
      if (!alive || !r) return;
      setP(r);
      if (r.status === "done") {
        await sleep(SHOW_MIN);
        if (alive) onDone();
      } else if (r.status === "failed") onFail();
      else window.setTimeout(() => void tick(), poll);
    };
    void tick();
    return () => {
      alive = false;
    };
  }, []);
  const pct = p.status === "done" ? 100 : p.total ? Math.round((p.done / p.total) * 100) : 0;
  return (
    <Frame title={t(`${k}.migrating.migrating-title`)}>
      <Text textStyle="t4Bold" color="fg.neutral" className="tnum copy" data-testid="migrating-count">
        {t(`${k}.migrating.migrating-count`, { n: fmtNumber(p.total) })}
      </Text>
      <div style={{ marginTop: "var(--seed-dimension-x3)" }} data-testid="migrating-progress">
        <ProgressBar value={pct} label={t(`${k}.migrating.migrating-progress-label`)} step={poll} />
      </div>
    </Frame>
  );
}

function MigrateErrorView({ onRetry, onSkip, onReady }: { onRetry: () => void; onSkip: () => void; onReady: () => void }) {
  const info = useRemote<{ total: number; done: number; rest: number }>("/api/login/migrate/error");
  const ready = info.status === "ready";
  useEffect(() => {
    if (ready) onReady();
  }, [ready]);
  if (info.status !== "ready") return <div className="login-sheet__pending" aria-hidden />;
  const { total, done, rest } = info.data;
  return (
    <Frame title={t(`${k}.migrate-error.migrate-error-title`)}>
      <Text textStyle="t4Bold" color="fg.neutral" className="tnum copy" data-testid="migrate-partial-count">
        {t(`${k}.migrate-error.migrate-partial-count`, { n: fmtNumber(total), m: fmtNumber(done) })}
      </Text>
      <Text textStyle="t3Regular" color="fg.neutral" className="copy tnum" data-testid="migrate-error-note" style={{ marginTop: "var(--seed-dimension-x2)" }}>
        {t(`${k}.migrate-error.migrate-error-note`, { m: fmtNumber(done), rest: fmtNumber(rest) })}
      </Text>
      <VStack gap="x2" style={{ marginTop: "var(--seed-dimension-x5)" }}>
        <ActionButton variant="brandSolid" size="large" data-testid="retry-migrate" onClick={onRetry} style={btn}>
          {t(`${k}.migrate-error.retry-migrate`)}
        </ActionButton>
        <ActionButton variant="ghost" size="medium" data-testid="skip-migrate" onClick={onSkip} style={{ ...btn, minHeight: "var(--seed-dimension-x12)" }}>
          {t(`${k}.migrate-error.skip-migrate`)}
        </ActionButton>
      </VStack>
    </Frame>
  );
}

/** 옮긴 결과 — 조건부 줄(옮긴 건수 · 합침 · 저장 안내) 한 상태 */
function DoneView({ onFinish, onReady, forReceipt }: { onFinish: () => void; onReady: () => void; forReceipt: boolean }) {
  const info = useRemote<MigrateDone>("/api/login/done");
  const ready = info.status === "ready";
  useEffect(() => {
    if (ready) onReady();
  }, [ready]);
  if (info.status !== "ready") return <div className="login-sheet__pending" aria-hidden />;
  const d = info.data;
  return (
    <Frame title={t(`${k}.migrate-done.migrate-done-title`)}>
      <div className="login-done">
        {d.moved > 0 ? (
          <Text textStyle="t4Bold" color="fg.neutral" className="tnum copy" data-testid="migrate-done-count">
            {t(`${k}.migrate-done.migrate-done-count`, { n: fmtNumber(d.moved) })}
          </Text>
        ) : null}
        {d.merged > 0 ? (
          <Text textStyle="t3Regular" color="fg.neutral" className="copy tnum" data-testid="migrate-merged-note">
            <span className="copy-sentence">{t(`${k}.migrate-done.migrate-merged-note`, { n: fmtNumber(d.merged) })}</span>
            {d.menuMerged ? <span className="copy-sentence">{t(`${k}.migrate-done.migrate-merged-menu-note`)}</span> : null}
            {d.ratingChosen ? <span className="copy-sentence">{t(`${k}.migrate-done.migrate-merged-rating-note`)}</span> : null}
          </Text>
        ) : null}
        {d.showSplitNote ? (
          <Callout.Root tone="neutral" data-testid="storage-split-note" style={{ borderRadius: "var(--seed-radius-r3)" }}>
            <Callout.Content>
              <Callout.Description className="copy">
                <Sentences text={t(`${k}.migrate-done.storage-split-note`)} />
              </Callout.Description>
            </Callout.Content>
          </Callout.Root>
        ) : null}
      </div>
      <ActionButton variant="brandSolid" size="large" data-testid={forReceipt ? "finish-migrate-receipt" : "finish-migrate"} onClick={onFinish} style={{ ...btn, marginTop: "var(--seed-dimension-x5)" }}>
        {t(`${k}.migrate-done.${forReceipt ? "finish-migrate-receipt" : "finish-migrate"}`)}
      </ActionButton>
    </Frame>
  );
}

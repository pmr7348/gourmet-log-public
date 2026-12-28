import { ActionButton, Badge, Callout, HStack, List, Switch, Text, VStack } from "@seed-design/react";
import { useEffect, useState } from "react";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { t } from "../../lib/content.ts";
import { deriveState, isNative, missingRows, openOsSettings, pausedKinds, retry, setKind } from "../../lib/notify.ts";
import type { Facts, Kind } from "../../lib/notify.ts";
import { navigate } from "../../lib/router.tsx";
import { pickForRecord } from "../../lib/readBatch.ts";
import { useRemote } from "../../lib/useApi.ts";
import { AppSoonDialog } from "../../ui/AppSoonDialog.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";

const k = "screens.notification-settings";
const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;

/** 알림 설정 (앱) — 두 종류(재방문 · 근처)를 따로 켜고 끈다. 상태는 응답(권한 · 켠 종류 · 식당 수 · 실패)이 정한다 */
export default function NotificationSettings() {
  const [reload, setReload] = useState(0);
  const [busy, setBusy] = useState(false);
  const [soon, setSoon] = useState(false);
  const data = useRemote<Facts>("/api/notification-settings", reload);

  // 기기 설정에서 권한을 바꾸고 돌아오면 다시 읽는다 (F24-b 2)
  useEffect(() => {
    const again = () => document.visibilityState === "visible" && setReload((n) => n + 1);
    document.addEventListener("visibilitychange", again);
    return () => document.removeEventListener("visibilitychange", again);
  }, []);

  if (data.status !== "ready") return <Frame><ScreenTopBar variant="plain" title={t(`${k}.default.nav-title`)} backLabel={t("common.back")} /></Frame>;
  const f = data.data;
  const state = deriveState(f);
  const paused = pausedKinds(f);
  const rows = missingRows(f);

  // 앱이 아니면(웹 · 캡처 주소) 기기 기능 대신 「앱 출시 준비중」 안내를 띄운다 (pc-240)
  const guard = (fn: () => Promise<void> | void) => async () => {
    if (!isNative()) {
      setSoon(true);
      return;
    }
    setBusy(true);
    try {
      await fn();
    } catch (e) {
      console.error("[notify]", e);
    }
    setBusy(false);
    setReload((n) => n + 1);
  };
  const flip = (kind: Kind, on: boolean) =>
    guard(async () => {
      if ((await setKind(kind, on)) === "disclosure") await navigate("/notification-disclosure");
    })();

  const action: { key: string; testId: string; run: () => void } | null =
    state === "permission-denied"
      ? { key: `${k}.permission-denied.open-os-settings`, testId: "open-os-settings", run: guard(openOsSettings) }
      : state === "location-while-in-use"
        ? { key: `${k}.location-while-in-use.open-os-settings`, testId: "open-os-settings", run: guard(openOsSettings) }
        : state === "no-places"
          ? { key: `${k}.no-places.start-photo-pick`, testId: "start-photo-pick", run: () => void pickForRecord() } // 사진 고르기는 웹에서도 되는 일 — 「앱 출시 준비중」으로 막지 않는다
          : state === "error"
            ? { key: `${k}.error.retry`, testId: "retry", run: guard(retry) }
            : null;

  const callout = (stateKey: string, title: string, body: string | null, testId: string) => (
    <Gutter style={{ paddingTop: "var(--seed-dimension-x6)" }}>
      <Callout.Root tone="neutral" data-testid={testId} style={{ borderRadius: "var(--seed-radius-r3)" }}>
        <Callout.Content>
          <Callout.Title className="copy" style={{ paddingBottom: body ? "var(--seed-dimension-x2)" : undefined }}>
            {t(`${k}.${stateKey}.${title}`)}
          </Callout.Title>
          {body ? <Callout.Description className="copy">{t(`${k}.${stateKey}.${body}`)}</Callout.Description> : null}
        </Callout.Content>
      </Callout.Root>
    </Gutter>
  );

  const toggle = (kind: Kind) => (
    <Switch.Root
      key={kind}
      size="32"
      tone="neutral"
      checked={f[kind]}
      disabled={busy}
      onCheckedChange={(on) => void flip(kind, on)}
      data-testid={`${kind}-toggle`}
      className="notify-toggle-row"
    >
      <VStack gap="x1" flexGrow={1} style={{ minWidth: 0 }}>
        <HStack align="center" gap="x2">
          <Text textStyle="t5Regular" color="fg.neutral" className="copy">
            {t(`${k}.default.${kind}-toggle`)}
          </Text>
          {paused.includes(kind) ? (
            <Badge variant="weak" tone="neutral" size="medium" className="nowrap" data-testid={`${kind}-paused-badge`}>
              {t(`${k}.default.paused-badge`)}
            </Badge>
          ) : null}
        </HStack>
        <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy">
          {t(`${k}.default.${kind}-toggle-body`)}
        </Text>
      </VStack>
      <Switch.Control>
        <Switch.Thumb />
      </Switch.Control>
      <Switch.HiddenInput />
    </Switch.Root>
  );

  const missing = (row: (typeof rows)[number]) => {
    const body = row === "precise" ? t(`${k}.permission-denied.missing-permission-precise-body`) : null;
    return (
      <List.Item key={row} className="notify-read-row" data-testid={`missing-permission-row-${row}`} style={{ minHeight: body ? "var(--seed-dimension-x14)" : "var(--seed-dimension-x12)" }}>
        <List.Content>
          <VStack gap="x1">
            <Text textStyle="t4Regular" color="fg.neutral" className="copy">
              {t(`${k}.permission-denied.missing-permission-${row}`)}
            </Text>
            {body ? (
              <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy">
                {body}
              </Text>
            ) : null}
          </VStack>
        </List.Content>
      </List.Item>
    );
  };

  return (
    <Frame
      bottom={
        action ? (
          <div className="bottom-bar">
            <ActionButton variant="brandSolid" size="large" data-testid={action.testId} onClick={action.run} disabled={busy} style={btn}>
              {t(action.key)}
            </ActionButton>
          </div>
        ) : undefined
      }
    >
      <ScreenTopBar variant="plain" title={t(`${k}.default.nav-title`)} backLabel={t("common.back")} />
      {state === "unsupported" ? (
        <Gutter style={{ paddingTop: "var(--seed-dimension-x2)" }}>
          <Callout.Root tone="neutral" data-testid="unsupported-callout" style={{ borderRadius: "var(--seed-radius-r3)" }}>
            <Callout.Content>
              <Text textStyle="t4Regular" color="fg.neutral" className="copy">
                {t(`${k}.unsupported.unsupported-note`)}
              </Text>
            </Callout.Content>
          </Callout.Root>
        </Gutter>
      ) : (
        <>
          <VStack>
            {toggle("revisit")}
            {toggle("nearby")}
          </VStack>
          {state === "off" ? (
            <Gutter style={{ paddingTop: "var(--seed-dimension-x3)" }}>
              <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="off-note">
                {t(`${k}.off.off-note`)}
              </Text>
            </Gutter>
          ) : null}
          {state === "permission-denied" ? (
            <>
              {callout("permission-denied", "denied-title", "denied-help", "denied-callout")}
              <List.Root style={{ paddingTop: "var(--seed-dimension-x2)" }}>{rows.map(missing)}</List.Root>
              <Gutter style={{ paddingTop: "var(--seed-dimension-x3)" }}>
                <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="denied-note">
                  {t(`${k}.permission-denied.denied-note`)}
                </Text>
              </Gutter>
            </>
          ) : null}
          {state === "location-while-in-use" ? callout("location-while-in-use", "while-in-use-title", "while-in-use-help", "while-in-use-callout") : null}
          {state === "no-places" ? callout("no-places", "no-places-title", "no-places-body", "no-places-callout") : null}
          {state === "error" ? callout("error", "error-title", "error-body", "error-callout") : null}

          <VStack gap="x3" style={{ paddingTop: "var(--seed-dimension-x12)" }}>
            <Gutter>
              <Text textStyle="t6Bold" color="fg.neutral" data-testid="delivery-rules-title">
                {t(`${k}.default.delivery-rules-title`)}
              </Text>
            </Gutter>
            <VStack gap="x3" paddingX="spacingX.globalGutter" data-testid="delivery-rules">
              <Text textStyle="t4Regular" color="fg.neutral" className="copy">
                {t(`${k}.default.delivery-rule-once`)}
              </Text>
              <VStack gap="x1">
                <Text textStyle="t4Regular" color="fg.neutral" className="copy">
                  {t(`${k}.default.delivery-rule-nearby-limit`)}
                </Text>
                <Text textStyle="t4Regular" color="fg.neutral" className="copy">
                  {t(`${k}.default.delivery-rule-revisit-outside`)}
                </Text>
              </VStack>
              <Text textStyle="t4Regular" color="fg.neutral" className="copy">
                {t(`${k}.default.delivery-rule-near-first`)}
              </Text>
            </VStack>
          </VStack>
        </>
      )}
      <div className="screen-bottom" />
      <AppSoonDialog feature={soon ? "notification" : null} onClose={() => setSoon(false)} />
    </Frame>
  );
}

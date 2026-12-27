import { ActionButton, Text, VStack } from "@seed-design/react";
import { useState } from "react";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { t } from "../../lib/content.ts";
import { agreeDisclosure, declineDisclosure, isNative, openOsSettings } from "../../lib/notify.ts";
import { navigate } from "../../lib/router.tsx";
import { AppSoonDialog } from "../../ui/AppSoonDialog.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { useInit } from "../../ui/lists.tsx";

const k = "screens.notification-disclosure";
const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;
type Init = { phase?: "always-guide" };

export default function NotificationDisclosure() {
  const init = useInit<Init>("notification-disclosure");
  if (!init) return null;
  return <Inner init={init} />;
}

/** 알림 켜기 사전 고지 (플레이 정책) — 시스템 권한 창이 뜨기 전에 위치를 왜 · 어떻게 쓰는지 앱 안에서 먼저 밝힌다.
 *  「항상 허용」은 기기 설정에서 고르는 것이라 사용 중에만 허용까지 끝난 뒤 같은 화면이 안내 단계(always-guide)로 바뀐다 */
function Inner({ init }: { init: Init }) {
  const [phase, setPhase] = useState<"default" | "always-guide">(init.phase === "always-guide" ? "always-guide" : "default");
  const [busy, setBusy] = useState(false);
  const [soon, setSoon] = useState(false);
  const toSettings = () => void navigate("/notification-settings", { replace: true });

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
      toSettings();
    }
    setBusy(false);
  };
  const agree = guard(async () => {
    if ((await agreeDisclosure()) === "always-guide") setPhase("always-guide");
    else toSettings();
  });
  const decline = guard(() => {
    declineDisclosure();
    toSettings();
  });
  const openSettings = guard(async () => {
    await openOsSettings();
    toSettings();
  });
  const later = guard(toSettings);

  const guide = phase === "always-guide";
  const items = [
    { key: "disclosure-item-1", svg: svgs.pin },
    { key: "disclosure-item-2", svg: svgs.lock },
    { key: "disclosure-item-3", svg: svgs.gear },
  ];

  return (
    <Frame
      bottom={
        <div className="bottom-bar">
          <VStack gap="x3">
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid={guide ? "always-later-note" : "scope-note"}>
              {guide ? t(`${k}.always-guide.always-later-note`) : t(`${k}.default.scope-note`)}
            </Text>
            <VStack gap="x1">
              <ActionButton variant="brandSolid" size="large" data-testid={guide ? "open-os-settings" : "agree-and-continue"} disabled={busy} onClick={() => void (guide ? openSettings() : agree())} style={btn}>
                {guide ? t(`${k}.always-guide.open-os-settings`) : t(`${k}.default.agree-and-continue`)}
              </ActionButton>
              <ActionButton variant="ghost" size="large" data-testid={guide ? "later-always" : "decline-disclosure"} disabled={busy} onClick={() => void (guide ? later() : decline())} style={btn}>
                {guide ? t(`${k}.always-guide.later-always`) : t(`${k}.default.decline-disclosure`)}
              </ActionButton>
            </VStack>
          </VStack>
        </div>
      }
    >
      <ScreenTopBar variant="plain" title={t(`${k}.default.nav-title`)} backLabel={t("common.back")} />
      <Gutter style={{ paddingTop: "var(--seed-dimension-x6)" }}>
        {guide ? (
          <VStack gap="x4">
            <Text textStyle="t7Bold" color="fg.neutral" className="copy" data-testid="always-title">
              {t(`${k}.always-guide.always-title`)}
            </Text>
            <Text textStyle="t4Regular" color="fg.neutral" className="copy" data-testid="always-help">
              {t(`${k}.always-guide.always-help`)}
            </Text>
          </VStack>
        ) : (
          <VStack gap="x6">
            <Text textStyle="t7Bold" color="fg.neutral" className="copy" data-testid="disclosure-title">
              {t(`${k}.default.disclosure-title`)}
            </Text>
            <VStack gap="x5">
              {items.map((it) => (
                <div key={it.key} className="disclosure-item" data-testid={it.key}>
                  <span className="disclosure-item__icon" aria-hidden>
                    <Ico svg={it.svg} size="x6" color="fg.neutral" />
                  </span>
                  <Text textStyle="t4Regular" color="fg.neutral" className="copy">
                    {t(`${k}.default.${it.key}`)}
                  </Text>
                </div>
              ))}
            </VStack>
          </VStack>
        )}
      </Gutter>
      <div className="screen-bottom" />
      <AppSoonDialog feature={soon ? "notification" : null} onClose={() => setSoon(false)} />
    </Frame>
  );
}

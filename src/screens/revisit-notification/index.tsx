import { ActionButton, Callout, HStack, Text, VStack } from "@seed-design/react";
import { Art, art } from "../../ui/Art.tsx";
import { useEffect, useState } from "react";
import { showResultToast } from "../../ui/ResultToast.tsx";
import { NotificationPreview } from "../../components/custom/NotificationPreview/index.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { fmtLongDate, fmtTime } from "../../lib/format.ts";
import { navigate } from "../../lib/router.tsx";
import type { PlaceView, Rating } from "../../lib/types.ts";
import { useRemote } from "../../lib/useApi.ts";
import { Frame } from "../../ui/Frame.tsx";

type Body = { place: PlaceView; nth: number; photo?: string; lockAt: string; visitId: string; rated: boolean; rating: Rating | null };
const k = "screens.revisit-notification";
const RATINGS: { key: "rate-good" | "rate-so-so" | "rate-bad"; value: Rating; icon: string }[] = [
  { key: "rate-good", value: "good", icon: "icons/revisit-notification-rating-good-bowl-smile.svg" },
  { key: "rate-so-so", value: "so-so", icon: "icons/revisit-notification-rating-so-so-bowl.svg" },
  { key: "rate-bad", value: "bad", icon: "icons/revisit-notification-rating-bad-bowl-upside.svg" },
];

export default function RevisitNotification() {
  const [reload, setReload] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const data = useRemote<Body>("/api/notification", reload);
  // 평가는 누르는 즉시 바뀌고, 저장이 실패하면 되돌린 뒤 토스트로 알린다 (6-7 ② · rv-r2-16)
  const [local, setLocal] = useState<{ rated: boolean; rating: Rating | null } | null>(null);
  const serverRated = data.status === "ready" ? `${data.data.rated}-${data.data.rating}` : "";
  useEffect(() => setLocal(null), [serverRated]);
  if (data.status !== "ready") return null;
  const n = local ? { ...data.data, ...local } : data.data;

  const rate = async (r: Rating) => {
    setLocal({ rated: true, rating: r });
    try {
      await api("/api/notification/rate", { method: "POST", body: { rating: r } });
      setReload((x) => x + 1);
    } catch {
      setLocal(null);
      showResultToast({ message: t("common.toast.save-failed"), testId: "save-failed-toast" });
    }
  };
  // 평가를 바꾸려면 다시 펼쳐 고른다 (Q-015)
  const change = async () => {
    setLocal({ rated: false, rating: null });
    setExpanded(true);
    try {
      await api("/api/notification/rate", { method: "POST", body: { rating: null } });
      setReload((x) => x + 1);
    } catch {
      setLocal(null);
      showResultToast({ message: t("common.toast.save-failed"), testId: "save-failed-toast" });
    }
  };
  const dim = { color: "var(--seed-color-palette-static-white-alpha-800)" } as const;

  return (
    <Frame>
      <NotificationPreview
        place={n.place.name}
        nthLabel={t("common.nth.ordinal", { n: n.nth })}
        sentence={t("common.notification.repeat")}
        photo={n.photo}
        appName={t(`${k}.default.app-name`)}
        clock={fmtTime(n.lockAt)}
        dateLine={fmtLongDate(n.lockAt)}
        expanded={expanded}
        expandLabel={t("screens.visit-detail.default.more-button")}
        onToggle={() => setExpanded((v) => !v)}
        onOpen={() => void navigate(`/visit-detail/${n.visitId}`)}
      >
        {n.rated ? (
          <VStack gap="x3">
            <Callout.Root tone="neutral" data-testid="rated-note" style={{ borderRadius: "var(--seed-radius-r3)", alignItems: "center" }}>
              <Art src={art("icons/revisit-notification-rated-seal-check.svg")} style={{ display: "block", flex: "none", width: "var(--seed-dimension-x8)", height: "var(--seed-dimension-x8)" }} />
              <Callout.Content>
                <Callout.Title>{t(`${k}.rated.rated-note`, { rating: n.rating ? t(`screens.visit-detail.default.rating-${n.rating}`) : "" })}</Callout.Title>
              </Callout.Content>
            </Callout.Root>
            <HStack gap="x2">
              <ActionButton variant="neutralWeak" size="medium" data-testid="rated-view-record" onClick={() => void navigate(`/visit-detail/${n.visitId}`)} style={{ flex: "1 1 0", minWidth: 0, minHeight: "var(--seed-dimension-x12)", borderRadius: "var(--seed-radius-r1)" }}>
                {t(`${k}.rated.rated-view-record`)}
              </ActionButton>
              <ActionButton variant="neutralWeak" size="medium" data-testid="rated-change" onClick={() => void change()} style={{ flex: "1 1 0", minWidth: 0, minHeight: "var(--seed-dimension-x12)", borderRadius: "var(--seed-radius-r1)" }}>
                {t(`${k}.rated.rated-change`)}
              </ActionButton>
            </HStack>
            <Text textStyle="t3Regular" className="copy" data-testid="mock-note" style={{ ...dim, textAlign: "center" }}>
              {t(`${k}.default.mock-note`)}
            </Text>
          </VStack>
        ) : (
          <VStack gap="x3" data-testid={expanded ? "notification-actions" : undefined}>
            {expanded ? (
              <HStack gap="x2">
                {RATINGS.map((r) => (
                  <ActionButton key={r.value} variant="neutralWeak" size="medium" data-testid={r.key} onClick={() => void rate(r.value)} style={{ flex: "1 1 0", minWidth: 0, minHeight: "var(--seed-dimension-x12)", borderRadius: "var(--seed-radius-r1)" }}>
                    <Art src={art(r.icon)} style={{ display: "block", width: "var(--seed-dimension-x6)", height: "var(--seed-dimension-x6)" }} />
                    {t(`${k}.default.${r.key}`)}
                  </ActionButton>
                ))}
              </HStack>
            ) : (
              // 접힌 상태에도 펼치는 방법을 같은 자리에 둔다 (Q-084)
              <Text textStyle="t3Regular" className="copy" data-testid="expand-hint" style={{ ...dim, textAlign: "center" }}>
                {t(`${k}.default.expand-hint`)}
              </Text>
            )}
            <Text textStyle="t3Regular" className="copy" data-testid="mock-note" style={{ ...dim, textAlign: "center" }}>
              {t(`${k}.default.mock-note`)}
            </Text>
          </VStack>
        )}
      </NotificationPreview>
    </Frame>
  );
}

import { ActionButton, Callout, HStack, Text, VStack } from "@seed-design/react";
import { Art, art } from "../../ui/Art.tsx";
import { useEffect, useState } from "react";
import { showResultToast } from "../../ui/ResultToast.tsx";
import { MENU_MARK, NotificationPreview, RATING_MARK, REASON_MARK } from "../../components/custom/NotificationPreview/index.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { fmtLongDate, fmtMonthDay, fmtTime } from "../../lib/format.ts";
import { navigate } from "../../lib/router.tsx";
import type { PlaceView, Rating, ReasonId } from "../../lib/types.ts";
import { useRemote } from "../../lib/useApi.ts";
import { Frame } from "../../ui/Frame.tsx";
import { useInit } from "../../ui/lists.tsx";

type Body = { place: PlaceView; nth: number; photo?: string; lockAt: string; visitId: string; /** 알림이 가리키는 지난 방문의 날짜 · 첫 메뉴 · 평가 · 첫째 이유 */ visitAt: string; menu: string | null; rated: boolean; rating: Rating | null; reason: ReasonId | null };
/** 확인 문장에 메뉴를 넣을 수 있는 가장 긴 글자 수 — 넘으면 날짜 문장으로 (design-rules 22-4 · 360 에서 두 줄 이하) */
const NOTE_MENU_MAX = 12;
const k = "screens.revisit-notification";
const RATINGS: { key: "rate-good" | "rate-so-so" | "rate-bad"; value: Rating; icon: string }[] = [
  { key: "rate-good", value: "good", icon: "icons/revisit-notification-rating-good-bowl-smile.svg" },
  { key: "rate-so-so", value: "so-so", icon: "icons/revisit-notification-rating-so-so-bowl.svg" },
  { key: "rate-bad", value: "bad", icon: "icons/revisit-notification-rating-bad-bowl-upside.svg" },
];

type Init = { kind?: "passing" };

export default function RevisitNotification() {
  const init = useInit<Init>("revisit-notification");
  if (!init) return null;
  return <Inner init={init} />;
}

function Inner({ init }: { init: Init }) {
  const passing = init.kind === "passing";
  const [reload, setReload] = useState(0);
  // null = 사용자가 아직 누르지 않음 — 처음 모습은 응답이 정한다 (rated 는 펼친 모양으로 시작 · 22-1)
  const [openedByUser, setExpanded] = useState<boolean | null>(null);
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
  // 화면은 응답만 본다 — 방금 눌러 저장됨(rated) · 지난 방문에 평가가 있음(past) · 없음(unrated)
  const kind: "rated" | "past" | "unrated" = n.rated ? "rated" : n.rating ? "past" : "unrated";
  const ratingWord = n.rating ? t(`screens.visit-detail.default.rating-${n.rating}`) : "";
  const reasonWord = n.reason ? t(`screens.nearby.default.reason-short-${n.reason}`) : undefined;
  const expanded = openedByUser ?? kind === "rated";
  // 메뉴 기록이 없는 방문(비었거나 공백뿐)은 메뉴 자리에 방문 날짜를 넣는 문장으로 간다 (22-2 · 22-7)
  const menu = (n.menu ?? "").trim();
  const date = fmtMonthDay(n.visitAt);
  // 근처 알림(passing)은 passing 의 문장 키를, 재방문 알림은 default 의 문장 키를 쓴다 — 같은 말
  const sk = passing ? "passing" : "default";
  const pastKey = `${k}.${sk}.${menu ? "rated-sentence" : "rated-sentence-no-menu"}${reasonWord ? "" : "-no-reason"}`;
  const pastFull = t(pastKey, { menu, date, rating: ratingWord, reason: reasonWord ?? "" });
  // 날짜 「11월 19일」은 한 덩어리 — 안 공백을 줄 안 끊김 공백으로 (22-2)
  const pastTemplate = t(pastKey, { menu: MENU_MARK, date: date.replace(/\s/g, "\u00A0"), rating: RATING_MARK, reason: REASON_MARK });
  const noteParams = { rating: ratingWord };
  // 저장 확인은 저장된 대상이 오늘이 아니라 지난 방문임을 밝힌다 — 메뉴가 있고 12자 이하면 메뉴로, 아니면 그 방문의 날짜로 (pc-147)
  const noteText = menu && menu.length <= NOTE_MENU_MAX ? t(`${k}.rated.rated-note`, { ...noteParams, menu }) : t(`${k}.rated.rated-note-no-menu`, { ...noteParams, date });

  return (
    <Frame>
      <NotificationPreview
        place={n.place.name}
        nthLabel={t("common.nth.ordinal", { n: n.nth })}
        lastVisitLine={t(`${k}.${kind === "past" ? "default" : kind}.last-visit-line`, { date: fmtMonthDay(n.visitAt) })}
        sentence={kind === "past" ? pastFull : passing ? (menu ? t(`${k}.passing.passing-sentence`, { menu }) : t(`${k}.passing.passing-sentence-no-menu`, { date })) : t("common.notification.repeat")}
        sentenceKind={kind === "past" ? "past-rating" : "repeat"}
        sentenceTemplate={kind === "past" ? pastTemplate : undefined}
        menuText={kind === "past" ? menu : undefined}
        ratingText={kind === "past" ? ratingWord : undefined}
        reasonText={kind === "past" ? reasonWord : undefined}
        photo={n.photo}
        appName={t(`${k}.default.app-name`)}
        clock={fmtTime(n.lockAt)}
        dateLine={fmtLongDate(n.lockAt)}
        variant={passing ? "passing" : "default"}
        kindLabel={t(passing ? `${k}.passing.kind-label` : `${k}.default.kind-label`)}
        expandable={!passing && kind !== "past"}
        expanded={expanded}
        expandLabel={t("screens.visit-detail.default.more-button")}
        onToggle={() => setExpanded(!expanded)}
        onOpen={() => void navigate(`/place-detail/${n.place.id}?arrival=${encodeURIComponent(n.visitId)}`)}
      >
        {!passing && kind === "rated" ? (
          <VStack gap="x3">
            <Callout.Root tone="neutral" data-testid="rated-note" style={{ borderRadius: "var(--seed-radius-r3)", alignItems: "center" }}>
              <Art src={art("icons/revisit-notification-rated-seal-check.svg")} style={{ display: "block", flex: "none", width: "var(--seed-dimension-x8)", height: "var(--seed-dimension-x8)" }} />
              <Callout.Content>
                <Callout.Title>{noteText}</Callout.Title>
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
        ) : !passing && kind === "unrated" ? (
          <VStack gap="x3" data-testid={expanded ? "notification-actions" : undefined}>
            {expanded ? (
              <>
                {/* 접히면 같은 자리를 expand-hint 가 쓴다 — 한 번에 하나 (22-3) */}
                <Text textStyle="t4Medium" color="fg.neutralInverted" className="copy" data-testid="rate-prompt" style={{ textAlign: "center" }}>
                  {t(`${k}.unrated.rate-prompt`)}
                </Text>
                <HStack gap="x2">
                  {RATINGS.map((r) => (
                    <ActionButton key={r.value} variant="neutralWeak" size="medium" data-testid={r.key} onClick={() => void rate(r.value)} style={{ flex: "1 1 0", minWidth: 0, minHeight: "var(--seed-dimension-x12)", borderRadius: "var(--seed-radius-r1)" }}>
                      <Art src={art(r.icon)} style={{ display: "block", width: "var(--seed-dimension-x6)", height: "var(--seed-dimension-x6)" }} />
                      {t(`${k}.unrated.${r.key}`)}
                    </ActionButton>
                  ))}
                </HStack>
              </>
            ) : (
              // 접힌 상태에도 펼치는 방법을 같은 자리에 둔다 (Q-084)
              <Text textStyle="t3Regular" className="copy" data-testid="expand-hint" style={{ ...dim, textAlign: "center" }}>
                {t(`${k}.unrated.expand-hint`)}
              </Text>
            )}
            <Text textStyle="t3Regular" className="copy" data-testid="mock-note" style={{ ...dim, textAlign: "center" }}>
              {t(`${k}.default.mock-note`)}
            </Text>
          </VStack>
        ) : (
          // 지난 평가가 문장에 이미 보인다 — 평가를 다시 묻지 않는다 (펼침 단추 · expand-hint · 평가 버튼 없음)
          <Text textStyle="t3Regular" className="copy" data-testid="mock-note" style={{ ...dim, textAlign: "center" }}>
            {t(`${k}.default.mock-note`)}
          </Text>
        )}
      </NotificationPreview>
    </Frame>
  );
}

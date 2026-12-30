import { ActionButton, Badge, BottomSheet, Box, Callout, Chip, Divider, HStack, PrefixIcon, SuffixIcon, Text, VStack } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { ReceiptTable } from "../../components/custom/ReceiptTable/index.tsx";
import { SealStamp } from "../../components/custom/SealStamp/index.tsx";
import { VisitCard } from "../../components/custom/VisitCard/index.tsx";
import { api } from "../../lib/api.ts";
import { t, tOpt } from "../../lib/content.ts";
import { cleanReasons } from "../../lib/reasons.ts";
import { fmtDateTimeBy, fmtDay, fmtDow, fmtLongDate, fmtMoney, fmtNumber } from "../../lib/format.ts";
import { attachNote } from "../../lib/attachNote.ts";
import { firstSave } from "../../lib/firstSave.ts";
import { consumeVisitMark, hasVisitMark, reducedMotion } from "../../lib/scanResult.ts";
import { goBack, goToLibrary, navigate, refreshScreen } from "../../lib/router.tsx";
import type { Rating, ReasonId, VisitDetail, VisitView } from "../../lib/types.ts";
import { ConfirmDialog } from "../../ui/ConfirmDialog.tsx";
import { ScreenTopBar, TopIconButton } from "../../components/custom/ScreenTopBar/index.tsx";
import { BlockedBanner } from "../../ui/BlockedBanner.tsx";
import { Sentences } from "../../ui/Copy.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { MonthHeader, groupByMonth, nthLabel, summaryOf } from "../../ui/lists.tsx";
import { tokenMs } from "../../lib/tokenMs.ts";
import { PhotoArea } from "./PhotoArea.tsx";
import type { PhotoApi, PhotoInit, PhotoMenu } from "./PhotoArea.tsx";
import { ReasonChips } from "./ReasonChips.tsx";
import { exportWithToast, flushQueuedToast, queueResultToast, showResultToast } from "../../ui/ResultToast.tsx";

export type ReadInit = PhotoInit & { blocked?: boolean; firstSaved?: boolean };

const RATINGS: Rating[] = ["good", "so-so", "bad"];
type Sel = { rating: Rating | null; reasons: ReasonId[] };
const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;
const k = "screens.visit-detail";

export function Reader({ visit, history, init, onEdit, reload, signedIn = false }: { visit: VisitDetail; history: VisitView[]; init: ReadInit; onEdit: () => void; reload: () => void; signedIn?: boolean }) {
  const [more, setMore] = useState(false);
  // 사진 자리가 더 보기의 사진 줄을 정한다 — 시트를 여는 순간 읽고, 열려 있는 동안 줄이 바뀌지 않는다 (17-11 ①)
  const photoApi = useRef<PhotoApi | null>(null);
  const [menu, setMenu] = useState<PhotoMenu>({ big: false, restore: false });
  // 겹침 바꿔 띄우기(6-5) — 더 보기 시트의 어둠을 끄지 않고 새 겹침이 이어받는다. hold = 내려가는 동안 같은 진하기로 붙들기 · gone = 새 겹침이 서는 순간 이 어둠을 숨긴다(동시에 하나)
  const [handoff, setHandoff] = useState<"hold" | "gone" | null>(null);
  const holdScrim = () => {
    setHandoff("hold");
    window.setTimeout(() => setHandoff(null), tokenMs("--seed-duration-d2") + tokenMs("--seed-duration-d4") + 200);
  };
  const openMore = () => {
    setHandoff(null);
    setMenu(photoApi.current?.menu() ?? { big: false, restore: false });
    setMore(true);
  };
  const [del, setDel] = useState(false);
  const [delInherit, setDelInherit] = useState(false);
  useEffect(() => {
    if (!del) setDelInherit(false);
  }, [del]);
  const [photoEl, setPhotoEl] = useState<HTMLElement | null>(null);
  // 이 기기에 보여 줄 사진이 없으면 사진 자리는 접히고 상단 바는 처음부터 ③ 모양이다 (17-6 ①②) — 사진을 넣고 되돌릴 때 PhotoArea 가 알려 준다
  const [folded, setFolded] = useState(!visit.photo);
  const [nameEl, setNameEl] = useState<HTMLElement | null>(null);
  const unmatched = !visit.placeId;
  // 방문 도장 쿵 (26-5) — 정리 · 한 장 저장으로 이 방문이 처음 보이고 n번째가 2 이상일 때만 한 번. 표시는 도장이 보이는 순간 소비한다(다시 열어도 반복하지 않음)
  const [kung] = useState(() => !unmatched && visit.nth >= 2 && hasVisitMark(visit.id) && !reducedMotion());
  useEffect(() => {
    if (!unmatched && hasVisitMark(visit.id)) consumeVisitMark(visit.id);
  }, [unmatched, visit.id]);
  const kept = unmatched && Boolean(visit.kept);
  // 「자동으로 정함」 배지 · 상자는 식당이 있는 방문에만 — 정리로 만든 방문은 식당 미정이어도 auto 가 남아 있다 (sl-r1-01)
  const auto = !unmatched && Boolean(visit.auto);
  const placeName = visit.placeName ?? t("common.unmatched.title");
  // 평가 · 이유는 누르는 즉시 바뀌고 한 번에 저장한다. 저장이 실패하면 둘 다 되돌린 뒤 토스트로 알린다 (6-7 ② · rv-r2-16 · design-rules 16-5)
  const serverSel: Sel = { rating: visit.rating ?? null, reasons: cleanReasons(visit.rating, visit.rating_reasons) };
  const [pending, setPending] = useState<Sel | null>(null);
  const sel = pending ?? serverSel;
  const rating = sel.rating;
  useEffect(() => {
    if (pending && pending.rating === serverSel.rating && pending.reasons.join() === serverSel.reasons.join()) setPending(null);
  });
  // 같은 화면에 있는 동안 평가별로 고른 이유를 기억한다 — 저장하지 않고 화면을 떠나면 사라진다 (16-5 · pc-63)
  const memory = useRef<Partial<Record<Rating, ReasonId[]>>>(serverSel.rating ? { [serverSel.rating]: serverSel.reasons } : {});
  // 이 브라우저의 첫 기록이 방금 저장된 방문이면 저장 위치 안내 한 줄 (예시 모드 · 다시 열면 없음)
  const showFirst = (Boolean(init.firstSaved) || firstSave.visitId === visit.id) && !(unmatched && visit.kept);
  const sk = unmatched ? (kept ? "unmatched-kept" : showFirst ? "unmatched-first-saved" : "unmatched") : showFirst ? "first-saved" : auto ? "auto-decided" : init.blocked ? "save-blocked" : "default";
  // 상태가 바뀔 때 바뀐 덩어리는 useRemote 가 앞 · 뒤 겹쳐(d3) 바꾸고 하단 바 높이는 d4 로 바꾼다 (crossfade "bar" · rv-r2-23) — 덩어리마다 따로 나타내지 않는다
  const swapCls = "";
  /** 상태별 문구 — 그 상태 키가 없으면 default */
  const tx = (name: string, params?: Record<string, string | number>) => tOpt(`${k}.${sk}.${name}`, params) ?? t(`${k}.default.${name}`, params);

  // 다시 불러온 뒤 그려진 화면에서 대기 중이던 결과 토스트를 세운다 (rv-q19)
  useEffect(() => {
    flushQueuedToast();
  }, []);

  const patch = (body: Record<string, unknown>) => api(`/api/visits/${visit.id}`, { method: "PATCH", body });

  const saveSel = async (next: Sel, memoryBefore: Partial<Record<Rating, ReasonId[]>>) => {
    setPending(next);
    try {
      await patch({ rating: next.rating, rating_reasons: next.reasons });
      reload();
    } catch {
      memory.current = memoryBefore;
      setPending(null);
      showResultToast({ message: t("common.toast.save-failed"), testId: "save-failed-toast", bar: true });
    }
  };

  const rate = (r: Rating) => {
    const before = { ...memory.current };
    if (sel.rating) memory.current = { ...memory.current, [sel.rating]: sel.reasons };
    const next = sel.rating === r ? null : r;
    // 평가를 바꾸면 새 평가에서 전에 고른 이유가 되살아난다(없으면 모두 꺼짐) · 풀면 빈 배열
    void saveSel({ rating: next, reasons: next ? memory.current[next] ?? [] : [] }, before);
  };

  const toggleReason = (id: ReasonId) => {
    if (!sel.rating) return;
    const before = { ...memory.current };
    const reasons = cleanReasons(sel.rating, sel.reasons.includes(id) ? sel.reasons.filter((x) => x !== id) : [...sel.reasons, id]);
    memory.current = { ...memory.current, [sel.rating]: reasons };
    void saveSel({ rating: sel.rating, reasons }, before);
  };

  const remove = async () => {
    const res = await api<{ rec?: unknown }>(`/api/visits/${visit.id}`, { method: "DELETE" });
    setDel(false);
    queueResultToast({
      message: t(`${k}.default.delete-done-toast`),
      bar: true,
      undo: async () => {
        await api("/api/visits/restore", { method: "POST", body: { rec: res.rec } });
        refreshScreen(); // 기록함에 머문다 — 복원된 방문까지 다시 불러온다
      },
    });
    goToLibrary();
  };

  // 식당 정하기 · 바꾸기 — 위치를 모르는 방문은 거리순 후보를 거치지 않고 바로 식당 찾기 (Q-017)
  const openPlacePicker = () => void navigate(`/register-confirm/${visit.id}${visit.noLocation ? "?mode=find-place" : ""}`);

  const keepWithoutPlace = async () => {
    await patch({ kept: true });
    // 같은 방문 상세에 머문다 — 확인 필요에서 빠진 모습(unmatched-kept)이 그려진 뒤 토스트가 선다
    reload();
    // 화면을 다시 그리지 않고 제자리에서 갱신하므로 대기열 없이 바로 세운다 (6-7)
    showResultToast({
      message: t(`${k}.unmatched.keep-without-place-toast`),
      bar: true,
      undo: async () => {
        await patch({ kept: false });
        reload();
      },
    });
  };

  const home = () => goToLibrary();

  return (
    <Frame
      bottom={
        // 하단 고정 「기록함으로」(12-5) — 식당 없는 방문(미정)에서는 「식당 정하기」가 주 행동이라 「기록함으로」는 보조로 낮춰 아래에 둔다. 시트·확인 창이 떠도 바는 제자리에서 딤 아래에 남는다(앱 전체 한 가지 · rv-q18)
        <div className="bottom-bar">
          {unmatched && !kept ? (
            <VStack gap="x2" className={swapCls}>
              <ActionButton variant="brandSolid" size="large" data-testid="set-place" onClick={openPlacePicker} style={btn}>
                {t(`${k}.unmatched.set-place`)}
              </ActionButton>
              <HStack gap="x2">
                <ActionButton variant="ghost" size="medium" data-testid="keep-without-place-button" onClick={() => void keepWithoutPlace()} style={{ flex: "1 1 0", minWidth: 0, borderRadius: "var(--seed-radius-r1)", minHeight: "var(--seed-dimension-x12)" }}>
                  {t(`${k}.unmatched.keep-without-place-button`)}
                </ActionButton>
                <ActionButton variant="ghost" size="medium" data-testid="visit-detail-done" onClick={home} style={{ flex: "1 1 0", minWidth: 0, borderRadius: "var(--seed-radius-r1)", minHeight: "var(--seed-dimension-x12)" }}>
                  {tx("go-home-done")}
                </ActionButton>
              </HStack>
            </VStack>
          ) : (
            <div className={swapCls}>
              <ActionButton variant="brandSolid" size="large" data-testid="visit-detail-done" onClick={home} style={btn}>
                {tx("go-home-done")}
              </ActionButton>
            </div>
          )}
        </div>
      }
    >
      <ScreenTopBar
        variant="photo-detail"
        title={unmatched ? tx("place-name") : placeName}
        onBack={() => goBack("/home")}
        photoEl={photoEl}
        folded={folded}
        nameEl={nameEl}
        right={init.blocked ? null : <TopIconButton svg={svgs.more} label={tx("more-button")} testId="more-button" onPress={openMore} />}
      />
      {/* 사진은 화면 맨 위에서 시작하고 상단 바가 그 위에 겹친다 (13-14 ④). 이 기기에 보여 줄 사진이 없으면 큰 칸 없이 접힌 자리 + 「사진 추가」 (17-6) */}
      <PhotoArea visit={visit} init={init} placeName={placeName} reload={reload} setAreaEl={setPhotoEl} onFolded={setFolded} apiRef={photoApi} />

      {/* 제목 묶음 — (자동 배지) · 이름 열 + 도장 열 · 평가. 도장은 이름 옆(25-1) */}
      <VStack gap="x2" paddingX="spacingX.globalGutter" style={{ paddingTop: "var(--seed-dimension-x5)" }}>
        {auto ? (
          <HStack gap="x2" align="center" wrap>
            <Badge variant="weak" tone="neutral" size="medium" className="nowrap" data-testid="auto-badge">
              {t(`${k}.auto-decided.auto-badge`)}
            </Badge>
          </HStack>
        ) : null}
        <div data-testid="name-block" style={{ display: "grid", gridTemplateColumns: unmatched ? "minmax(0, 1fr)" : "minmax(0, 1fr) auto", columnGap: "var(--seed-dimension-x3)", alignItems: "start" }}>
          <VStack gap="x2" style={{ minWidth: 0 }}>
            <Text ref={setNameEl} textStyle="t7Bold" color="fg.neutral" className="copy" data-testid="place-name">
              {unmatched ? tx("place-name") : placeName}
            </Text>
            <Text textStyle="t3Regular" color="fg.neutralMuted" className="tnum" data-testid="visit-datetime">
              {/* 찍은 시각을 믿을 수 없는 방문은 날짜만 — 시 · 분 · 「촬영」 · 값 없음 표시 없음 (pl-06 · 19-11) */}
              {visit.timeUncertain ? t(`${k}.default.visit-datetime-date-only`, { date: fmtLongDate(visit.at) }) : fmtDateTimeBy(visit.at, visit.timeSource)}
            </Text>
            {unmatched ? (
              <Text textStyle="t3Regular" color="fg.neutralMuted" className={`copy ${swapCls}`} data-testid="unmatched-note">
                {tx("unmatched-note")}
              </Text>
            ) : null}
            {visit.timeUncertain ? (
              <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy">
                {tx("time-note")}{" "}
                <button type="button" className="inline-link focusable" data-testid="time-note-link" onClick={onEdit}>
                  {tOpt(`${k}.${sk}.time-note-link`) ?? t(`${k}.default.edit-menu-item`)}
                </button>
              </Text>
            ) : null}
          </VStack>
          {unmatched ? null : (
            <div data-testid="visit-stamp" className={kung ? "visit-stamp--kung" : undefined} style={{ paddingRight: "var(--seed-dimension-x1)" }}>
              <SealStamp label={visit.nth >= 2 ? t("common.nth.ordinal", { n: visit.nth }) : t("common.nth.first")} />
            </div>
          )}
        </div>
        {/* 한 줄 평가 — 식당 이름 묶음 안에 서서 첫 화면에서 누른 결과가 보인다 (Q-092) */}
        {unmatched ? null : (
          <div>
          <VStack gap="x2" style={{ paddingTop: "var(--seed-dimension-x2)" }}>
            <HStack gap="x2" className="baseline">
              <Text textStyle="t4Bold" color="fg.neutral">
                {t(`${k}.default.rating-title`)}
              </Text>
              <Text textStyle="t3Regular" color="fg.neutralMuted">
                {t(`${k}.default.rating-note`)}
              </Text>
            </HStack>
            <HStack gap="x2" data-testid="rating-chips" role="group">
              {RATINGS.map((r) => (
                <Chip.Root key={r} variant="outlineStrong" size="medium" className="rating-chip" aria-pressed={rating === r} data-checked={rating === r ? "" : undefined} onClick={() => rate(r)} data-testid={`rating-${r}`} style={{ flex: 1, minHeight: "var(--seed-dimension-x12)" }}>
                  <Chip.Label data-checked={rating === r ? "" : undefined}>{t(`${k}.default.rating-${r}`)}</Chip.Label>
                </Chip.Root>
              ))}
            </HStack>
          </VStack>
          {/* 이유 — 평가를 누른 뒤에만 평가 줄 바로 아래에 선다. 보조 입력이라 안 골라도 되고 독촉 글이 없다 (16) */}
          <ReasonChips rating={rating} reasons={sel.reasons} title={tx("reasons-title")} groupLabel={tx("reasons-chips")} label={(id) => tx(`reason-${id}`)} onToggle={toggleReason} />
          </div>
        )}
      </VStack>

      {/* 안내 영역 — ① 경고(저장 막힘)가 맨 위 (13-5) */}
      {init.blocked ? (
        <Gutter style={{ paddingTop: "var(--seed-dimension-x4)" }}>
          <BlockedBanner title={t(`${k}.save-blocked.blocked-banner`)} body={t(`${k}.save-blocked.blocked-banner-body`)} help={t(`${k}.save-blocked.blocked-banner-help`)} link={t(`${k}.save-blocked.blocked-export-link`)} linkTestId="blocked-export-link" />
        </Gutter>
      ) : null}

      {showFirst ? (
        <Gutter style={{ paddingTop: "var(--seed-dimension-x4)" }}>
          <Callout.Root tone="neutral" data-testid="first-save-note" style={{ borderRadius: "var(--seed-radius-r3)", alignItems: "flex-start" }}>
            <Callout.Content>
              {tOpt(`${k}.${sk}.first-save-title`) ? (
                <Callout.Title className="copy" data-testid="first-save-title" style={{ display: "block" }}>
                  {tOpt(`${k}.${sk}.first-save-title`)}
                </Callout.Title>
              ) : null}
              <Callout.Description className="copy">
                <Sentences text={tx("first-save-note")} />
              </Callout.Description>
              <Callout.Link className="nowrap" data-testid="export-from-note" onClick={() => void exportWithToast()} data-hit="x12">
                {tx("export-from-note")}
              </Callout.Link>
            </Callout.Content>
          </Callout.Root>
        </Gutter>
      ) : null}

      {auto ? (
        <Gutter style={{ paddingTop: "var(--seed-dimension-x4)" }}>
          <Callout.Root tone="neutral" style={{ borderRadius: "var(--seed-radius-r3)" }}>
            <Callout.Content>
              <Callout.Description className="copy">
                <Sentences text={t(`${k}.auto-decided.auto-note`)} />
              </Callout.Description>
              <HStack gap="x2" style={{ paddingTop: "var(--seed-dimension-x3)" }}>
                <ActionButton
                  variant="neutralOutline"
                  size="medium"
                  data-testid="confirm-auto"
                  onClick={async () => {
                    await patch({ confirmAuto: true });
                    reload();
                  }}
                  style={{ flex: "1 1 0", minWidth: 0, minHeight: "var(--seed-dimension-x12)", borderRadius: "var(--seed-radius-r1)" }}
                >
                  {t(`${k}.auto-decided.confirm-auto`)}
                </ActionButton>
                <ActionButton variant="neutralOutline" size="medium" data-testid="change-button" onClick={openPlacePicker} style={{ flex: "1 1 0", minWidth: 0, minHeight: "var(--seed-dimension-x12)", borderRadius: "var(--seed-radius-r1)" }}>
                  {t(`${k}.auto-decided.change-button`)}
                </ActionButton>
              </HStack>
            </Callout.Content>
          </Callout.Root>
        </Gutter>
      ) : null}

      {kept ? (
        <Gutter className={swapCls} style={{ paddingTop: "var(--seed-dimension-x4)" }}>
          <VStack gap="x2">
            <ActionButton variant="neutralOutline" size="medium" data-testid="set-place" onClick={openPlacePicker} style={{ ...btn, minHeight: "var(--seed-dimension-x12)" }}>
              {tx("set-place")}
            </ActionButton>
          </VStack>
        </Gutter>
      ) : null}

      {/* 메뉴 */}
      <VStack gap="x3" paddingX="spacingX.globalGutter" style={{ paddingTop: "var(--seed-dimension-x8)" }}>
        <HStack justify="space-between" align="center">
          <Text textStyle="t6Bold" color="fg.neutral" data-testid="section-title">
            {t(`${k}.default.section-title`)}
          </Text>
          {(
            <ActionButton variant="neutralWeak" size="medium" data-testid="receipt-add" onClick={() => void navigate(`/receipt/${visit.id}`)} style={{ minHeight: "var(--seed-dimension-x12)", borderRadius: "var(--seed-radius-r1)" }}>
              <PrefixIcon svg={svgs.receipt} />
              {tx("receipt-add")}
            </ActionButton>
          )}
        </HStack>
        {visit.menuLines.length || visit.total !== null ? (
          <div data-testid="visit-menu-table">
          <ReceiptTable
            mode="view"
            rows={visit.menuLines.map((m) => ({ name: m.name, qty: m.qty, amount: m.price, low: m.low }))}
            total={visit.total}
            totalNote={
              attachNote.visitId === visit.id ? (
                <Text textStyle="t3Regular" color="fg.neutralMuted" className="tnum copy" data-testid="original-total-note">
                  {t("screens.receipt.result-for-visit.original-total-note", { amount: fmtMoney(attachNote.original) })}
                </Text>
              ) : undefined
            }
            labels={{ menu: t(`${k}.default.menu-name-label`), qty: t("screens.receipt.result.col-qty"), price: t("screens.receipt.result.col-price"), total: t(`${k}.default.total-title`) }}
            money={fmtMoney}
            number={fmtNumber}
          />
          </div>
        ) : (
          <Text textStyle="t4Regular" color="fg.neutralMuted">
            {tx("menu-none")}
          </Text>
        )}
      </VStack>

      {/* 같은 식당 이력 */}
      {!unmatched && history.length ? (
        <VStack paddingX="spacingX.globalGutter" style={{ paddingTop: "var(--seed-dimension-x12)" }}>
          <Box style={{ marginInline: "calc(var(--seed-dimension-spacing-x-global-gutter) * -1)" }}>
            <Gutter>
              <ActionButton variant="ghost" size="medium" data-testid="place-link" onClick={() => void navigate(`/place-detail/${visit.placeId}`)} style={{ width: "100%", justifyContent: "space-between", paddingInline: 0, minHeight: "var(--seed-dimension-x12)" }}>
                <Text textStyle="t6Bold" color="fg.neutral">
                  {t(`${k}.default.same-place-title`)}
                </Text>
                <SuffixIcon svg={svgs.chevron} />
              </ActionButton>
            </Gutter>
          </Box>
          <VStack gap="x6" style={{ marginInline: "calc(var(--seed-dimension-spacing-x-global-gutter) * -1)", paddingTop: "var(--seed-dimension-x2)" }}>
            {groupByMonth(history).map((g) => (
              <VStack key={g.key}>
                <MonthHeader iso={g.iso} />
                {g.items.map((h) => (
                  <VisitCard key={h.id} nthAsText testId={`history-${h.id}`} place={summaryOf(h)} day={fmtDay(h.at)} dow={fmtDow(h.at)} summary={h.menus.length && h.total !== null ? fmtMoney(h.total) : ""} nth={nthLabel(h)} photo={h.photo} rail={false} onPress={() => void navigate(`/visit-detail/${h.id}`)} />
                ))}
              </VStack>
            ))}
          </VStack>
        </VStack>
      ) : null}
      <div className="screen-bottom" />

      {/* 더 보기 시트 */}
      <BottomSheet.Root open={more} onOpenChange={setMore}>
        <BottomSheet.Positioner>
          <BottomSheet.Backdrop data-scrim-handoff={handoff ?? undefined} />
          <BottomSheet.Content data-testid="more-sheet">
            <BottomSheet.Handle />
            <BottomSheet.Header>
              <BottomSheet.Title>{tx("more-sheet-title")}</BottomSheet.Title>
            </BottomSheet.Header>
            <BottomSheet.Body>
              <VStack gap="x1" style={{ paddingTop: "var(--seed-dimension-x2)", paddingBottom: "var(--seed-dimension-x4)" }}>
                <ActionButton variant="ghost" size="large" data-testid="edit-menu-item" onClick={() => { setMore(false); onEdit(); }} style={sheetItem}>
                  <MenuIcon svg={svgs.edit} />
                  {tx("edit-menu-item")}
                </ActionButton>
                {unmatched ? null : (
                  <ActionButton variant="ghost" size="large" data-testid="change-place-menu-item" onClick={() => { setMore(false); openPlacePicker(); }} style={sheetItem}>
                    <MenuIcon svg={svgs.pin} />
                    {t(`${k}.default.change-place-menu-item`)}
                  </ActionButton>
                )}
                {menu.big || menu.restore ? <Divider data-testid="more-sheet-photo-divider-top" /> : null}
                {menu.big ? (
                  <>
                    <ActionButton variant="ghost" size="large" data-testid="replace-photo-menu-item" onClick={() => { setMore(false); if (photoApi.current?.replace(() => setHandoff("gone"))) holdScrim(); }} style={sheetItem}>
                      <MenuIcon svg={svgs.image} />
                      {tx("replace-photo-menu-item")}
                    </ActionButton>
                    <ActionButton variant="ghost" size="large" data-testid="remove-photo-menu-item" onClick={() => { setMore(false); photoApi.current?.remove(); }} style={sheetItem}>
                      <MenuIcon svg={svgs.imageOff} />
                      {tx("remove-photo-menu-item")}
                    </ActionButton>
                  </>
                ) : null}
                {menu.restore ? (
                  <ActionButton variant="ghost" size="large" data-testid="restore-photo-menu-item" onClick={() => { setMore(false); photoApi.current?.restore(); }} style={sheetItem}>
                    <MenuIcon svg={svgs.undo} />
                    {tx("restore-photo-menu-item")}
                  </ActionButton>
                ) : null}
                {menu.big || menu.restore ? <Divider data-testid="more-sheet-photo-divider-bottom" /> : null}
                <ActionButton variant="ghost" size="large" data-testid="delete-menu-item" onClick={() => {
                    setMore(false);
                    holdScrim();
                    setDelInherit(true);
                    window.setTimeout(() => { setHandoff("gone"); setDel(true); }, tokenMs("--seed-duration-d2"));
                  }} style={sheetItem}>
                  <Ico svg={svgs.trash} size="x5" color="fg.critical" />
                  <span style={{ color: "var(--seed-color-fg-critical)" }}>{tx("delete-menu-item")}</span>
                </ActionButton>
              </VStack>
            </BottomSheet.Body>
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>

      <ConfirmDialog
        open={del}
        scrimInherit={delInherit}
        onOpenChange={setDel}
        testId="delete-dialog"
        destructive
        title={tx("delete-confirm-title", { place: placeName })}
        body={tx("delete-confirm-body")}
        extra={
          // 로그인 중에만 — 지운 표시가 다른 기기에 따라간다 (결정 11)
          signedIn ? (
            <div style={{ paddingInline: "var(--seed-dimension-x5)", paddingTop: "var(--seed-dimension-x2)" }}>
              <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="delete-confirm-other-device">
                {tx("delete-confirm-other-device")}
              </Text>
            </div>
          ) : undefined
        }
        safeLabel={tx("delete-confirm-cancel")}
        safeTestId="delete-cancel"
        onSafe={() => setDel(false)}
        actionLabel={tx("delete-confirm-ok")}
        actionTestId="delete-confirm-ok"
        onAction={() => void remove()}
      />
    </Frame>
  );
}

/** 더 보기 여섯 줄의 앞 아이콘 — 한 크기(--seed-dimension-x5) · 먹(fg-neutral). 지우기만 위험색(13-2) */
const MenuIcon = ({ svg }: { svg: ReactNode }) => <Ico svg={svg} size="x5" color="fg.neutral" />;
const sheetItem = { width: "100%", justifyContent: "flex-start", paddingInline: 0, minHeight: "var(--seed-dimension-x12)" } as const;

import { ActionButton, BottomSheet, Box, DatePicker, type DatePickerActions, Field, FieldButton, HStack, PrefixIcon, Text, TextField, TimePicker, VStack, dateOnOrBefore } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import { ReceiptTable } from "../../components/custom/ReceiptTable/index.tsx";
import type { DraftRow, RowErrors } from "../../components/custom/ReceiptTable/index.tsx";
import { api } from "../../lib/api.ts";
import { t } from "../../lib/content.ts";
import { commaNumber, dateInputValue, digitsOf, fmtLongDate, fmtMoney, fmtTime, moneySuffix, timeInputValue } from "../../lib/format.ts";
import { setBlocker } from "../../lib/router.tsx";
import type { VisitDetail } from "../../lib/types.ts";
import { ConfirmDialog, StackConfirmDialog } from "../../ui/ConfirmDialog.tsx";
import { Sentences } from "../../ui/Copy.tsx";
import { ScreenTopBar } from "../../components/custom/ScreenTopBar/index.tsx";
import { Frame, Gutter } from "../../ui/Frame.tsx";
import { Ico, svgs } from "../../ui/icons.tsx";
import { SheetClose } from "../../ui/SheetClose.tsx";
import { showResultToast } from "../../ui/ResultToast.tsx";

const todayDate = () => {
  const d = new Date();
  return { year: d.getFullYear(), month: d.getMonth() + 1, day: d.getDate() };
};
/** 기기 현지 날짜 YYYY-MM-DD (UTC 가 아님 · rv-r2-08) */
const localToday = () => {
  const d = todayDate();
  return `${d.year}-${String(d.month).padStart(2, "0")}-${String(d.day).padStart(2, "0")}`;
};
/** 기기 현지 지금 시각 HH:MM (rv-r2-07 · rv-r2-08 과 같은 현지 시간) */
const localNowTime = () => {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
};
/** 날짜가 오늘이고 시각이 지금보다 늦으면 미래 시각 */
const isFutureTime = (date: string, time: string) => date === localToday() && time > localNowTime();
const parseDate = (v: string) => {
  const [y, m, d] = v.split(/\D/).map(Number);
  return y ? { year: y, month: m, day: d } : undefined;
};
/** 오늘이 든 달까지만 넘길 수 있다 — 「다음 달」은 오늘 달에서 비활성 (rv-r2-47). 값이 더 뒤면 그 달까지 연다 */
const monthLimit = (value: string) => {
  const today = todayDate();
  const v = parseDate(value);
  const end = v && (v.year > today.year || (v.year === today.year && v.month > today.month)) ? v : today;
  return { yearRange: { start: today.year - 100, end: end.year }, monthRange: { start: { year: today.year - 100, month: 1 }, end: { year: end.year, month: end.month } } } as object;
};
/** 연·월 휠에서 고른 연·월을 선택 날짜에 반영 — 일은 유지하되 그 달 마지막 날 · 오늘로 자른다 (SEED DatePicker 는 휠 값을 value 에 안 넣는다) */
const withYearMonth = (value: string, year: number, month: number) => {
  const today = todayDate();
  const cur = parseDate(value);
  const last = new Date(year, month, 0).getDate();
  let day = Math.min(cur?.day ?? 1, last);
  if (year > today.year || (year === today.year && month > today.month)) return localToday();
  if (year === today.year && month === today.month) day = Math.min(day, today.day);
  return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
};
/** 휠이 열려 있으면 휠의 연·월(aria-valuetext "2026년" · "8월")을 읽는다 */
const readWheel = (root: HTMLElement | null) => {
  if (!root || root.querySelector("button[aria-expanded]")?.getAttribute("aria-expanded") !== "true") return null;
  const cols = root.querySelectorAll('[role="spinbutton"]');
  const y = parseInt(cols[0]?.getAttribute("aria-valuetext") ?? "", 10);
  const m = parseInt(cols[1]?.getAttribute("aria-valuetext") ?? "", 10);
  return y && m ? { year: y, month: m } : null;
};
const parseTime = (v: string) => {
  const [h, m] = v.split(":").map(Number);
  return { hour: h || 0, minute: m || 0 };
};

export type EditInit = { validate?: boolean; draft?: { total?: string; names?: string[]; qtys?: string[] } };

const k = "screens.visit-detail";
const btn = { width: "100%", borderRadius: "var(--seed-radius-r1)" } as const;
const isInt = (s: string) => /^\d+$/.test(digitsOf(s));
const sumRows = (rows: DraftRow[]) => rows.reduce((n, r) => n + (Number(digitsOf(r.qty)) || 0) * (Number(digitsOf(r.price)) || 0), 0);

type Errs = { total?: string; date?: string; time?: string; rows: RowErrors[] };

export function Editor({ visit, init, onClose, onSaved }: { visit: VisitDetail; init: EditInit; onClose: () => void; onSaved: () => void }) {
  const noMenu = visit.menuLines.length === 0;
  const start = {
    date: dateInputValue(visit.at),
    // 찍은 시각을 믿을 수 없는 방문은 시각 칸이 비어 있다 — 시각을 고르면 그때부터 시 · 분이 보인다 (pl-06 · 19-11)
    time: visit.timeUncertain ? "" : timeInputValue(visit.at),
    total: visit.total === null ? "" : String(visit.total),
    rows: visit.menuLines.map<DraftRow>((m, i) => ({ name: init.draft?.names?.[i] ?? m.name, qty: init.draft?.qtys?.[i] ?? String(m.qty), price: String(m.price), uid: i })),
  };
  const [date, setDate] = useState(start.date);
  const [time, setTime] = useState(start.time);
  const [directTotal, setDirectTotal] = useState(init.draft?.total ?? start.total);
  const [rows, setRows] = useState<DraftRow[]>(start.rows);
  const uidSeq = useRef(start.rows.length);
  // 날짜 · 시각 시트 — 시트 안 임시 값은 「확인」에서만 칸에 반영하고 닫기 · 밖 누름 · Esc 는 버린다 (13-8)
  const [picker, setPicker] = useState<null | "date" | "time">(null);
  const [draftDate, setDraftDateState] = useState(start.date);
  // 확인 시점에 최신 값을 읽도록 ref 로도 든다 (dp-03)
  const draftRef = useRef(start.date);
  const setDraftDate = (n: string) => { draftRef.current = n; setDraftDateState(n); };
  const [draftTime, setDraftTime] = useState(start.time);
  const dateWrap = useRef<HTMLDivElement | null>(null);
  // 휠에서 고른 연·월로 달력 머리 라벨을 맞춘다 — SEED 공식 actions (dp-01)
  const pickerActions = useRef<DatePickerActions | null>(null);
  const navTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  // 휠이 펼쳐진 순간의 연·월은 기준만 기억하고, 그 뒤 한 번이라도 달라지면(dirty) 되돌림 포함 매번 반영 (dp-02 · dp-03)
  const wheelBase = useRef<{ year: number; month: number } | null>(null);
  const wheelDirty = useRef(false);
  const resolveDate = (w: { year: number; month: number } | null) => (wheelDirty.current && w ? withYearMonth(draftRef.current, w.year, w.month) : draftRef.current);
  const [leave, setLeave] = useState(false);
  const [ask, setAsk] = useState(false);
  const [errs, setErrs] = useState<Errs | null>(null);
  const body = useRef<HTMLDivElement>(null);

  // 메뉴 줄이 있으면 합계는 줄 합으로 자동 계산·잠금, 0줄일 때만 직접 입력 (Q-010 · pc-51)
  const locked = rows.length > 0;
  const total = locked ? String(sumRows(rows)) : directTotal;
  // 합계만 있던 방문에 메뉴를 더하면 원래 합계를 보조 줄로 남기고, 줄 합과 다르면 저장 전에 한 번 묻는다 (rv-q40 · F5-f)
  const original = noMenu && visit.total !== null ? visit.total : null;
  const mismatch = original !== null && locked && sumRows(rows) !== original;

  // 줄 더하기 — 새 줄을 하단 바에 가려지지 않게 화면 안으로(바 높이 + x3 위에서 멈춤) 스크롤하고 새 줄 이름 칸에 초점 (6-8)
  const addLine = () => {
    const at = rows.length;
    setRows([...rows, { name: "", qty: "1", price: "", uid: uidSeq.current++ }]);
    window.setTimeout(() => {
      const input = document.querySelector<HTMLElement>(`[data-testid="edit-menu-name-${at}"]`);
      if (!input) return;
      input.focus({ preventScroll: true });
      const row = input.closest<HTMLElement>(".line-wrap") ?? input;
      // 펼침이 끝난 높이로 목표를 한 번에 잡고, 펼침과 같이 한 번만 스크롤한다 (6-8 · rv-r2-14 · rv-r2-58)
      const inner = (row.firstElementChild as HTMLElement | null) ?? row;
      const finalBottom = row.getBoundingClientRect().top + inner.scrollHeight;
      const probe = document.createElement("div");
      probe.style.cssText = "position:absolute;visibility:hidden;width:var(--seed-dimension-x3)";
      document.body.appendChild(probe);
      const gap = probe.getBoundingClientRect().width;
      probe.remove();
      const barTop = document.querySelector(".bottom-bar")?.getBoundingClientRect().top ?? window.innerHeight;
      const delta = Math.round(finalBottom + gap - barTop);
      if (delta <= 0) return;
      const box = document.querySelector<HTMLElement>(".app-frame__body");
      const scroller = box && box.scrollHeight > box.clientHeight ? box : null;
      const from = scroller ? scroller.scrollTop : window.scrollY;
      const put = (y: number) => (scroller ? (scroller.scrollTop = y) : window.scrollTo(0, y));
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        put(from + delta);
        return;
      }
      const ms = 250;
      const t0 = performance.now();
      const step = (now: number) => {
        const p = Math.min(1, (now - t0) / ms);
        put(from + delta * (1 - Math.pow(1 - p, 3)));
        if (p < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    }, 60);
  };

  const validate = (): Errs | null => {
    const e: Errs = { rows: rows.map<RowErrors>(() => ({})) };
    let bad = false;
    if (!locked && directTotal.trim() !== "" && !isInt(directTotal)) ((e.total = t(`${k}.editing-invalid.error-total`)), (bad = true));
    if (date > localToday()) ((e.date = t(`${k}.editing-invalid.error-date`)), (bad = true));
    if (isFutureTime(date, time)) ((e.time = t(`${k}.editing-invalid.error-time`)), (bad = true));
    rows.forEach((r, i) => {
      if (!r.name.trim()) ((e.rows[i].name = t(`${k}.editing-invalid.error-menu-name`)), (bad = true));
      if (!isInt(r.qty) || Number(digitsOf(r.qty)) < 1) ((e.rows[i].qty = t(`${k}.editing-invalid.error-qty`)), (bad = true));
      if (r.price !== "" && !isInt(r.price)) ((e.rows[i].price = t(`${k}.editing-invalid.error-total`)), (bad = true));
    });
    return bad ? e : null;
  };
  const count = (e: Errs | null) => (e ? (e.total ? 1 : 0) + (e.date ? 1 : 0) + (e.time ? 1 : 0) + e.rows.reduce((n, r) => n + (r.name ? 1 : 0) + (r.qty ? 1 : 0) + (r.price ? 1 : 0), 0) : 0);

  useEffect(() => {
    if (init.validate) setErrs(validate());
  }, []);

  const dirty = date !== start.date || time !== start.time || (!locked && directTotal !== start.total) || JSON.stringify(rows) !== JSON.stringify(start.rows) || (locked !== !noMenu);
  const attempt = () => (dirty ? setLeave(true) : onClose());
  // 브라우저·제스처 뒤로 가기도 상단 <와 같은 길 (Q-021) — 이동을 막고 확인을 거친다
  const latest = useRef(attempt);
  latest.current = attempt;
  useEffect(() => {
    setBlocker(() => latest.current());
    return () => setBlocker(null);
  }, []);

  // 고쳐서 유효해지면 오류 선 · 문구가 바로 사라진다 — 저장을 누를 때까지 남지 않는다 (Q2-032)
  useEffect(() => {
    if (errs !== null) setErrs(validate());
  }, [rows, date, time, directTotal]);

  const save = (choice?: "keep" | "replace") => {
    // 검증이 먼저다 — 이름이 빈 줄 등 오류가 있으면 창은 띄우지 않고 오류 칸으로 간다 (rv-q68)
    // 검증을 통과했는데 줄 합이 원래 합계와 다르면 어느 쪽으로 저장할지 묻는다 (고르면 이 함수가 choice 와 함께 다시 불린다)
    if (!choice && mismatch && validate() === null) {
      setAsk(true);
      return;
    }
    setAsk(false);
    void doSave(choice);
  };

  const doSave = async (choice?: "keep" | "replace") => {
    const found = validate();
    setErrs(found);
    if (found) {
      // 첫 오류 칸으로 스크롤·포커스 — 하단 바에 가리지 않게 가운데로 (13-11)
      window.setTimeout(() => {
        const el = body.current?.querySelector<HTMLElement>("[aria-invalid='true'], [data-invalid] input");
        el?.scrollIntoView({ block: "center" });
        el?.focus({ preventScroll: true });
      }, 0);
      return;
    }
    // 시각 출처(20-17): 날짜나 시각을 바꿔 저장하면 manual — 날짜만 바꾸고 시각 칸이 비어 있던(unknown) 방문은 시각이 없는 채라 unknown 그대로(고른 적 없는 12:00 을 보이지 않는다)
    const changed = date !== start.date || time !== start.time;
    const sourceNow = changed && !(visit.timeUncertain && time === "") ? "manual" : (visit.timeSource ?? (visit.timeUncertain ? "unknown" : "photo"));
    const before = { at: visit.at, total: visit.total, lines: visit.menuLines, timeSource: visit.timeSource ?? (visit.timeUncertain ? "unknown" : "photo"), ...(visit.timeUncertain ? { timeUncertain: true } : {}) };
    await api(`/api/visits/${visit.id}`, {
      method: "PATCH",
      body: { at: `${date}T${time || timeInputValue(visit.at)}`, timeSource: sourceNow, total: choice === "keep" && original !== null ? original : total.trim() === "" ? null : Number(digitsOf(total)), lines: rows.map((r) => ({ name: r.name.trim(), qty: Number(digitsOf(r.qty)), price: Number(digitsOf(r.price)) || 0 })) },
    });
    setBlocker(null);
    onSaved();
    showResultToast({
      message: t(`${k}.editing.edit-saved-toast`),
      bar: true,
      keepVisible: '[data-testid="visit-menu-table"]',
      undo: async () => {
        await api(`/api/visits/${visit.id}`, { method: "PATCH", body: before });
        onSaved();
      },
    });
  };

  const invalid = Boolean(errs);
  const nErr = count(errs);
  const sk = invalid ? "editing-invalid" : noMenu && rows.length === 0 ? "editing-no-menu" : "editing";
  const tk = (name: string) => t(`${k}.${sk}.${name}`);
  // 시트 · 피커 문구는 editing 에만 있다 — 상태와 관계없이 editing 키로 읽는다 (rv-r2-01)
  const sk2 = (name: string) => t(`${k}.editing.${name}`);
  const labels = { menu: t(`${k}.editing.menu-name-label`), menuName: t(`${k}.editing.menu-name-label`), qty: t(`${k}.editing.menu-qty-label`), price: t(`${k}.editing.menu-price-label`), total: t(`${k}.editing.total-label`), lineDelete: t(`${k}.editing.edit-line-delete`) };

  return (
    <Frame
      bottom={
        <div className="bottom-bar">
          <ActionButton variant="brandSolid" size="large" data-testid="save-edit-button" onClick={() => save()} style={btn}>
            {tk("save-edit")}
          </ActionButton>
        </div>
      }
    >
      <ScreenTopBar variant="plain" title={tk("nav-title")} onBack={attempt} />
      <div ref={body}>
        <Gutter style={{ paddingTop: "var(--seed-dimension-x3)", paddingBottom: "var(--seed-dimension-x8)" }}>
          <VStack gap="x8">
            {nErr >= 2 ? (
              <Text textStyle="t3Bold" color="fg.critical" role="alert" data-testid="edit-error-summary">
                {t(`${k}.editing-invalid.edit-error-summary`, { n: nErr })}
              </Text>
            ) : null}
            <VStack gap="x2">
            <HStack gap="x3" align="flex-start">
              <Box flexGrow={1} style={{ minWidth: 0 }}>
                <Field.Root invalid={Boolean(errs?.date)}>
                  <Field.Header>
                    <Field.Label>{tk("date-label")}</Field.Label>
                  </Field.Header>
                  <FieldButton.Root>
                    <FieldButton.Control>
                      <FieldButton.Button type="button" data-testid="edit-date-input" className="picker-field" data-invalid={errs?.date ? "" : undefined} aria-invalid={errs?.date ? true : undefined} onClick={() => { setDraftDate(date); setPicker("date"); }}>
                        <FieldButton.Value>{date ? fmtLongDate(`${date}T00:00`) : ""}</FieldButton.Value>
                        <FieldButton.SuffixIcon svg={svgs.calendar} />
                      </FieldButton.Button>
                    </FieldButton.Control>
                  </FieldButton.Root>
                </Field.Root>
              </Box>
              <Box style={{ width: "calc(var(--seed-dimension-x16) * 1.75)" }}>
                <Field.Root invalid={Boolean(errs?.time)}>
                  <Field.Header>
                    <Field.Label>{tk("time-label")}</Field.Label>
                  </Field.Header>
                  <FieldButton.Root>
                    <FieldButton.Control>
                      <FieldButton.Button type="button" data-testid="edit-time-input" className="picker-field" data-invalid={errs?.time ? "" : undefined} aria-invalid={errs?.time ? true : undefined} onClick={() => { setDraftTime(time || timeInputValue(visit.at)); setPicker("time"); }}>
                        {time ? <FieldButton.Value>{fmtTime(`2000-01-01T${time}`)}</FieldButton.Value> : <FieldButton.Placeholder data-testid="edit-time-placeholder">{tk("time-placeholder")}</FieldButton.Placeholder>}
                        <FieldButton.SuffixIcon svg={svgs.clock} />
                      </FieldButton.Button>
                    </FieldButton.Control>
                  </FieldButton.Root>
                </Field.Root>
              </Box>
            </HStack>
            {/* 날짜 · 시각 오류는 두 칸 줄 아래 전폭 한 줄 — 좁은 시각 칸 안에서 꺾이지 않게 (rv-r2-45) */}
            {errs?.date || errs?.time ? (
              <VStack gap="x1">
                {errs?.date ? (
                  <Text textStyle="t3Regular" color="fg.critical" role="alert" data-testid="edit-date-error">
                    {errs.date}
                  </Text>
                ) : null}
                {errs?.time ? (
                  <Text textStyle="t3Regular" color="fg.critical" role="alert" data-testid="edit-time-error">
                    {errs.time}
                  </Text>
                ) : null}
              </VStack>
            ) : null}
            </VStack>

            {/* 메뉴 — 0줄이어도 섹션 머리 · 더하기 버튼이 보인다 (Q-009) */}
            <VStack gap="x3">
              <Text textStyle="t6Bold" color="fg.neutral">
                {t(`${k}.default.menu-title`)}
              </Text>
              {rows.length === 0 ? (
                <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="menu-empty-note">
                  <Sentences text={t(`${k}.editing-no-menu.menu-empty-note`)} />
                </Text>
              ) : (
                <ReceiptTable
                  mode={invalid ? "edit-invalid" : "edit"}
                  draft={rows}
                  errors={errs?.rows}
                  labels={labels}
                  commas={commaNumber}
                  suffix={moneySuffix()}
                  firstPriceTestId={noMenu ? "edit-menu-price-0" : "edit-price-input"}
                  onChange={(i, patch) => setRows(rows.map((r, j) => (j === i ? { ...r, ...patch } : r)))}
                  onDelete={(i) => {
                    const gone = rows[i];
                    const next = rows.filter((_, j) => j !== i);
                    // 메뉴를 모두 지우면 합계는 비운다 — 앞 줄 합을 옮겨 적지 않는다 (pc-51)
                    const wasTotal = directTotal;
                    if (next.length === 0) setDirectTotal("");
                    setRows(next);
                    // 초점은 다음 줄 이름 칸(없으면 「메뉴 더하기」) — 접힌 줄에 남지 않는다 (6-8)
                    window.requestAnimationFrame(() => {
                      const target = document.querySelector<HTMLElement>(`[data-testid="edit-menu-name-${i}"]`) ?? document.querySelector<HTMLElement>('[data-testid="edit-line-add"]');
                      target?.focus({ preventScroll: true });
                    });
                    // 줄 지움 되돌리기 토스트 — 저장 전 고치기라 같은 자리로 되돌려 펼친다 (토스트를 먼저 내린 뒤 showResultToast 가 실행)
                    showResultToast({
                      message: t(`${k}.editing.edit-line-removed-toast`),
                      bar: true,
                      undo: () => {
                        setRows((cur) => {
                          const copy = cur.slice();
                          copy.splice(Math.min(i, copy.length), 0, gone);
                          return copy;
                        });
                        if (next.length === 0) setDirectTotal(wasTotal);
                      },
                    });
                  }}
                />
              )}
              <ActionButton variant="neutralOutline" size="medium" data-testid="edit-line-add" onClick={addLine} style={btn}>
                <PrefixIcon svg={svgs.plus} />
                {t(`${k}.editing.edit-line-add`)}
              </ActionButton>
            </VStack>

            {/* 합계 — 줄이 있으면 잠긴 자동 계산, 없으면 직접 입력 */}
            <Field.Root invalid={Boolean(errs?.total)}>
              <Field.Header>
                <Field.Label>{tk("total-label")}</Field.Label>
              </Field.Header>
              {locked ? (
                <div className="total-locked" data-testid="edit-total-field" role="textbox" aria-readonly="true" aria-label={tk("total-label")}>
                  <Text textStyle="t4Bold" color="fg.neutral" className="tnum" style={{ flex: 1, textAlign: "end" }}>
                    {commaNumber(total) || "0"}
                    {moneySuffix()}
                  </Text>
                  <Ico svg={svgs.lock} size="x5" color="fg.neutralSubtle" />
                </div>
              ) : (
                <TextField.Root>
                  <TextField.Input inputMode="numeric" className="tnum" style={{ textAlign: "end" }} value={commaNumber(directTotal)} placeholder={t(`${k}.editing.total-placeholder`)} onChange={(e) => setDirectTotal(e.target.value.replace(/[^\d]/g, ""))} data-testid="edit-total-input" />
                  <TextField.SuffixText>{moneySuffix()}</TextField.SuffixText>
                </TextField.Root>
              )}
              {locked ? (
                <Field.Footer>
                  <VStack gap="x1">
                    <Text textStyle="t3Regular" color="fg.neutralMuted" data-testid="edit-total-auto-note">
                      {t(`${k}.editing.edit-total-auto-note`)}
                    </Text>
                    {original !== null && mismatch ? (
                      <Text textStyle="t3Regular" color="fg.neutralMuted" className="tnum" data-testid="edit-total-original-note">
                        {t(`${k}.editing-no-menu.edit-total-original-note`, { amount: fmtMoney(original) })}
                      </Text>
                    ) : null}
                  </VStack>
                </Field.Footer>
              ) : null}
              {errs?.total ? (
                <Field.Footer>
                  <Field.ErrorMessage>{errs.total}</Field.ErrorMessage>
                </Field.Footer>
              ) : null}
            </Field.Root>
          </VStack>
        </Gutter>
      </div>

      <StackConfirmDialog
        open={ask}
        onOpenChange={setAsk}
        testId="total-mismatch-dialog"
        title={t(`${k}.editing-no-menu.total-mismatch-confirm-title`)}
        body={t(`${k}.editing-no-menu.total-mismatch-confirm-body`, { original: fmtMoney(original ?? 0), sum: fmtMoney(sumRows(rows)) })}
        choices={[
          { label: t(`${k}.editing-no-menu.total-mismatch-keep`), testId: "total-mismatch-keep", variant: "brandSolid", onClick: () => save("keep") },
          { label: t(`${k}.editing-no-menu.total-mismatch-replace`), testId: "total-mismatch-replace", variant: "neutralOutline", onClick: () => save("replace") },
          { label: t(`${k}.editing-no-menu.total-mismatch-continue`), testId: "total-mismatch-continue", variant: "ghost", onClick: () => setAsk(false) },
        ]}
      />

      <ConfirmDialog
        open={leave}
        onOpenChange={setLeave}
        testId="leave-dialog"
        title={t(`${k}.editing.leave-confirm-title`)}
        body={t(`${k}.editing.leave-confirm-body`)}
        safeLabel={t(`${k}.editing.leave-confirm-keep`)}
        safeTestId="leave-keep"
        onSafe={() => setLeave(false)}
        actionLabel={t(`${k}.editing.leave-confirm-discard`)}
        actionTestId="leave-discard"
        onAction={() => {
          setLeave(false);
          onClose();
        }}
      />

      <BottomSheet.Root open={picker === "date"} onOpenChange={(o) => (o ? undefined : setPicker(null))}>
        <BottomSheet.Positioner>
          <BottomSheet.Backdrop />
          <BottomSheet.Content data-testid="date-sheet">
            <BottomSheet.Handle />
            <BottomSheet.Header>
              <BottomSheet.Title>{sk2("date-sheet-title")}</BottomSheet.Title>
              <SheetClose label={sk2("sheet-close")} testId="date-sheet-close" />
            </BottomSheet.Header>
            <BottomSheet.Body>
              <VStack gap="x4" style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
                <div
                  ref={(el) => {
                    dateWrap.current = el;
                    if (el && !(el as HTMLElement & { _w?: MutationObserver })._w) {
                      wheelBase.current = null;
                      wheelDirty.current = false;
                      // 휠 스크롤이 멈춰 확정되면(aria-valuetext 바뀜) 그 연·월을 선택 날짜에 바로 반영
                      const mo = new MutationObserver(() => {
                        const w = readWheel(el);
                        if (!w) { wheelBase.current = null; wheelDirty.current = false; return; }
                        if (!wheelBase.current) { wheelBase.current = w; return; }
                        if (w.year !== wheelBase.current.year || w.month !== wheelBase.current.month) wheelDirty.current = true;
                        if (wheelDirty.current) { const n = withYearMonth(draftRef.current, w.year, w.month); if (n !== draftRef.current) setDraftDate(n); clearTimeout(navTimer.current); navTimer.current = setTimeout(() => { const p = parseDate(draftRef.current); if (p) pickerActions.current?.navigateToDate(p); }, 350); }
                      });
                      mo.observe(el, { subtree: true, attributes: true, attributeFilter: ["aria-valuetext", "aria-expanded"] });
                      (el as HTMLElement & { _w?: MutationObserver })._w = mo;
                    }
                  }}
                >
                <DatePicker
                  actionsRef={pickerActions}
                  {...monthLimit(draftDate)}
                  selectionMode="single"
                  locale="ko-KR"
                  weekStartsOn={0}
                  constraints={[dateOnOrBefore(todayDate())]}
                  value={parseDate(draftDate)}
                  onValueChange={(v) => v && setDraftDate(`${v.year}-${String(v.month).padStart(2, "0")}-${String(v.day).padStart(2, "0")}`)}
                  ariaLabels={{ root: sk2("date-picker-aria-root"), previousMonth: sk2("date-picker-aria-previous-month"), nextMonth: sk2("date-picker-aria-next-month"), yearWheel: sk2("date-picker-aria-year-wheel"), monthWheel: sk2("date-picker-aria-month-wheel") }}
                />
                </div>
                <ActionButton
                  variant="brandSolid"
                  size="large"
                  data-testid="date-sheet-confirm"
                  onClick={() => {
                    // 휠이 열린 채 확인 — 스크롤 확정(120ms) 뒤 최신 휠 값을 읽어 반영
                    const apply = () => { const w = readWheel(dateWrap.current); setDate(resolveDate(w)); setPicker(null); };
                    if (readWheel(dateWrap.current)) setTimeout(apply, 200);
                    else apply();
                  }}
                  style={btn}
                >
                  {sk2("date-sheet-confirm")}
                </ActionButton>
              </VStack>
            </BottomSheet.Body>
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>
      <BottomSheet.Root open={picker === "time"} onOpenChange={(o) => (o ? undefined : setPicker(null))}>
        <BottomSheet.Positioner>
          <BottomSheet.Backdrop />
          <BottomSheet.Content data-testid="time-sheet">
            <BottomSheet.Handle />
            <BottomSheet.Header>
              <BottomSheet.Title>{sk2("time-sheet-title")}</BottomSheet.Title>
              <SheetClose label={sk2("sheet-close")} testId="time-sheet-close" />
            </BottomSheet.Header>
            <BottomSheet.Body>
              <VStack gap="x4" style={{ paddingBottom: "var(--seed-dimension-x4)" }}>
                <TimePicker
                  locale="ko-KR"
                  minuteStep={1}
                  value={parseTime(draftTime)}
                  onValueChange={(v) => setDraftTime(`${String(v.hour).padStart(2, "0")}:${String(v.minute).padStart(2, "0")}`)}
                />
                {date === localToday() ? (
                  <Text textStyle="t3Regular" color="fg.neutralMuted" className="copy" data-testid="time-sheet-future-note">
                    {sk2("time-sheet-future-note")}
                  </Text>
                ) : null}
                <ActionButton variant="brandSolid" size="large" data-testid="time-sheet-confirm" onClick={() => {
                  // 오늘이면 지금 이후 시각은 막는다 — 시각 칸에 오류를 보이고 저장은 되지 않는다 (rv-r2-07)
                  setTime(draftTime);
                  setPicker(null);
                  if (isFutureTime(date, draftTime)) setErrs((cur) => ({ ...(cur ?? { rows: rows.map<RowErrors>(() => ({})) }), time: t(`${k}.editing-invalid.error-time`) }));
                }} style={btn}>
                  {sk2("time-sheet-confirm")}
                </ActionButton>
              </VStack>
            </BottomSheet.Body>
          </BottomSheet.Content>
        </BottomSheet.Positioner>
      </BottomSheet.Root>
    </Frame>
  );
}

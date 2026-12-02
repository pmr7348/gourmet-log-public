import { ActionButton, Badge, Box, Field, HStack, PrefixIcon, Text, TextField, VStack } from "@seed-design/react";
import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Ico, svgs } from "../../../ui/icons.tsx";

export type TableRow = { name: string; qty: number; amount: number; low?: boolean };
export type DraftRow = { name: string; qty: string; price: string; /** 줄 신원 — 지우고 되돌려도 같은 줄로 보이게 */ uid?: number };
export type RowErrors = { name?: string; qty?: string; price?: string };

type Labels = {
  menu: string;
  qty: string;
  price: string;
  total: string;
  /** 읽은 값이 흐릿한 줄에 붙는 보조 글자 */
  low?: string;
  remove?: string;
  menuName?: string;
  /** 고치기: 줄 지우기 */
  lineDelete?: string;
  /** 읽은 결과 고치기: 이름 칸 접근성 이름 · 이름 비움 오류 (20-6) */
  nameLabel?: string;
  nameError?: string;
};

type ViewProps = {
  mode: "view";
  rows: TableRow[];
  total?: number | null;
  labels: Labels;
  money: (n: number) => string;
  number: (n: number) => string;
  onRemove?: (index: number) => void;
  /** 흐릿한 줄을 눌러 수량 · 단가를 고친다 (receipt.result-row-edit · Q-067) */
  onEditRow?: (index: number) => void;
  editingIndex?: number | null;
  onRowChange?: (index: number, patch: { qty?: number; price?: number; name?: string }) => void;
  /** 이름이 비어 오류를 보이는 줄 (붙이기를 누를 때 · 20-6) — 그 줄은 고치기 모양으로 서고 오류 문구가 붙는다 */
  nameErrors?: number[];
  /** 합계 줄에 흐림 배지 + 줄 바로 아래 안내 (total-check-note · 20-5) */
  totalLow?: boolean;
  totalNote?: ReactNode;
  /** 메뉴 줄이 없고 합계만 읽힘 — 표 머리 · 빈 줄 없이 안내 + 합계만 (no-rows-note · 20-5) */
  noRowsNote?: ReactNode;
};

type EditProps = {
  mode: "edit" | "edit-invalid";
  draft: DraftRow[];
  errors?: RowErrors[];
  labels: Labels;
  onChange: (index: number, patch: Partial<DraftRow>) => void;
  onDelete?: (index: number) => void;
  /** 숫자 칸 쉼표 · 접미 글자 */
  commas: (raw: string) => string;
  suffix: string;
  /** 첫 줄 금액 칸의 testid — 처음부터 메뉴가 있던 방문 = edit-price-input, 메뉴 없이 시작한 방문 = edit-menu-price-0 (screens.json 여는 조작) */
  firstPriceTestId?: string;
};

const rowLine = "1px solid var(--seed-color-stroke-neutral-muted)";

function Cell({ children, width, align = "end" }: { children: ReactNode; width?: string; align?: "end" | "start" }) {
  return (
    <Box flexShrink={0} style={{ width, textAlign: align }}>
      {children}
    </Box>
  );
}

function ViewTable({ rows, total, labels, money, number, onRemove, onEditRow, editingIndex, onRowChange, nameErrors, totalLow, totalNote, noRowsNote }: ViewProps) {
  const qtyW = "var(--seed-dimension-x10)";
  const priceW = "calc(var(--seed-dimension-x16) * 1.5)";
  // 줄 지우기 × 자리를 모든 줄과 합계 줄에 같은 폭으로 비워 열을 맞춘다 (Q-068)
  const slot = onRemove ? ({ width: "var(--seed-dimension-x12)", flexShrink: 0, marginInlineEnd: "calc(var(--seed-dimension-x3) * -1)" } as const) : null;
  return (
    <VStack>
      {rows.length === 0 && noRowsNote ? noRowsNote : null}
      {rows.length > 0 ? (
      <HStack gap="x3" align="center" style={{ paddingBlock: "var(--seed-dimension-x2)", borderBottom: "1px solid var(--seed-color-fg-neutral)" }}>
        <Box flexGrow={1}>
          <Text textStyle="t2Medium" color="fg.neutralMuted">
            {labels.menu}
          </Text>
        </Box>
        <Cell width={qtyW}>
          <Text textStyle="t2Medium" color="fg.neutralMuted">
            {labels.qty}
          </Text>
        </Cell>
        <Cell width={priceW}>
          <Text textStyle="t2Medium" color="fg.neutralMuted">
            {labels.price}
          </Text>
        </Cell>
        {slot ? <Box aria-hidden style={slot} /> : null}
      </HStack>
      ) : null}
      {rows.map((r, i) => {
        const editing = editingIndex === i;
        const invalid = Boolean(nameErrors?.includes(i));
        const pressable = Boolean(onEditRow);
        const removeBtn =
          onRemove && (r.low || editing || invalid) ? (
            <ActionButton variant="ghost" size="small" layout="iconOnly" aria-label={labels.remove} data-testid={editing || invalid ? "row-remove" : undefined} onClick={() => onRemove(i)} style={{ minWidth: "var(--seed-dimension-x12)", minHeight: "var(--seed-dimension-x12)", marginInlineEnd: "calc(var(--seed-dimension-x3) * -1)" }}>
              <Ico svg={svgs.close} size="x5" color="fg.neutralMuted" />
            </ActionButton>
          ) : slot ? (
            <Box aria-hidden style={slot} />
          ) : null;
        if ((editing || invalid) && onRowChange)
          return (
            <VStack key={`edit-${i}`} gap="x2" data-testid={`edit-row-${i}`} style={{ paddingBlock: "var(--seed-dimension-x2)", borderBottom: rowLine }}>
              <HStack gap="x3" align="center">
                <input
                  className="cell-input cell-input--text"
                  aria-label={labels.nameLabel}
                  aria-invalid={invalid ? true : undefined}
                  aria-describedby={invalid ? `row-edit-name-error-${i}` : undefined}
                  data-testid="row-edit-name"
                  value={r.name}
                  onChange={(e) => onRowChange(i, { name: e.target.value })}
                />
                {removeBtn}
              </HStack>
              {invalid ? (
                <Text id={`row-edit-name-error-${i}`} textStyle="t3Regular" color="fg.critical" className="copy" data-testid="row-edit-name-error">
                  {labels.nameError}
                </Text>
              ) : null}
              <HStack gap="x3" align="center" justify="flex-end">
                <Cell width={qtyW}>
                  <input className="cell-input" inputMode="numeric" aria-label={labels.qty} data-testid={`row-qty-${i}`} value={String(r.qty)} onChange={(e) => onRowChange(i, { qty: Number(e.target.value.replace(/\D/g, "")) })} />
                </Cell>
                <Cell width={priceW}>
                  <input className="cell-input" inputMode="numeric" aria-label={labels.price} data-testid={`row-price-${i}`} value={number(r.amount)} onChange={(e) => onRowChange(i, { price: Number(e.target.value.replace(/\D/g, "")) })} />
                </Cell>
                {slot ? <Box aria-hidden style={slot} /> : null}
              </HStack>
            </VStack>
          );
        const content = (
          <>
            <VStack gap="x1" flexGrow={1} align="flex-start" style={{ minWidth: 0 }}>
              <Text textStyle="t4Bold" color="fg.neutral" className="copy">
                {r.name}
              </Text>
              {r.low && labels.low ? (
                <Badge variant="weak" tone="neutral" size="medium" className="nowrap">
                  {labels.low}
                </Badge>
              ) : null}
            </VStack>
            {(
              <>
                <Cell width={qtyW}>
                  <Text textStyle="t4Regular" color="fg.neutral" className="tnum">
                    {number(r.qty)}
                  </Text>
                </Cell>
                <Cell width={priceW}>
                  <Text textStyle="t4Regular" color="fg.neutral" className="tnum">
                    {money(r.amount)}
                  </Text>
                </Cell>
              </>
            )}
          </>
        );
        return (
          <HStack key={`${r.name}-${i}`} gap="x3" align="center" style={{ minHeight: "var(--seed-dimension-x12)", paddingBlock: "var(--seed-dimension-x2)", borderBottom: rowLine }}>
            {pressable && !editing ? (
              <button type="button" className="press focusable" data-testid={`low-row-${i}`} onClick={() => onEditRow?.(i)} style={{ alignItems: "center", gap: "var(--seed-dimension-x3)", flex: 1, minWidth: 0 }}>
                {content}
              </button>
            ) : (
              <HStack gap="x3" align="center" flexGrow={1} style={{ minWidth: 0 }}>
                {content}
              </HStack>
            )}
            {removeBtn}
          </HStack>
        );
      })}
      {total !== undefined && total !== null ? (
        <>
          <HStack gap="x3" align="center" data-testid="receipt-total-row" style={{ minHeight: "var(--seed-dimension-x14)", paddingTop: "var(--seed-dimension-x1)" }}>
            <HStack gap="x2" align="center" style={{ flex: 1, minWidth: 0 }}>
              <Text textStyle="t5Bold" color="fg.neutral">
                {labels.total}
              </Text>
              {totalLow && labels.low ? (
                <Badge variant="weak" tone="neutral" size="medium" className="nowrap" data-testid="total-low-badge">
                  {labels.low}
                </Badge>
              ) : null}
            </HStack>
            <Text textStyle="t5Bold" color="fg.neutral" className="tnum nowrap" style={{ textAlign: "end" }}>
              {money(total)}
            </Text>
            {slot ? <Box aria-hidden style={slot} /> : null}
          </HStack>
          {totalNote ? <div style={{ marginTop: "var(--seed-dimension-x3)" }}>{totalNote}</div> : null}
        </>
      ) : null}
    </VStack>
  );
}

/** 줄 한 칸 — 들어옴(투명도 + 높이 펼침 d4) · 나감(투명도 d2 → 높이 접힘 d4). 접히는 동안 누름을 받지 않는다 (6-8) */
function LineWrap({ animateIn, leaving, children }: { animateIn: boolean; leaving: boolean; children: ReactNode }) {
  const [entering, setEntering] = useState(animateIn);
  useEffect(() => {
    if (!entering) return;
    const id = window.requestAnimationFrame(() => window.requestAnimationFrame(() => setEntering(false)));
    return () => window.cancelAnimationFrame(id);
  }, []);
  return (
    <div className="line-wrap" data-entering={entering ? "true" : "false"} data-leaving={leaving ? "true" : "false"} aria-hidden={leaving ? true : undefined}>
      <div style={{ paddingBottom: "var(--seed-dimension-x4)" }}>{children}</div>
    </div>
  );
}

function EditTable({ draft, errors, labels, onChange, onDelete, commas, suffix, firstPriceTestId = "edit-price-input" }: EditProps) {
  const mounted = useRef(false);
  useEffect(() => {
    mounted.current = true;
  }, []);
  const [leaving, setLeaving] = useState<number | null>(null);
  // 지우기: 줄이 접힌 뒤(d2 + d4)에 실제로 지운다. 그동안 다른 「지우기」도 받지 않는다 — 아랫줄이 손가락 아래로 올라와 연달아 지워지지 않게
  const remove = (i: number) => {
    if (leaving !== null) return;
    setLeaving(draft[i].uid ?? i);
    window.setTimeout(() => {
      setLeaving(null);
      onDelete?.(i);
    }, 260);
  };
  return (
    <VStack style={{ marginBottom: "calc(var(--seed-dimension-x4) * -1)" }}>
      {draft.map((r, i) => {
        const e = errors?.[i] ?? {};
        return (
          <LineWrap key={r.uid ?? i} animateIn={mounted.current} leaving={leaving !== null && leaving === (r.uid ?? i)}>
          <VStack gap="x3" data-testid={`edit-line-${i}`} style={{ padding: "var(--seed-dimension-x3)", borderRadius: "var(--seed-radius-r3)", border: rowLine }}>
            <Field.Root invalid={Boolean(e.name)}>
              <Field.Header>
                <HStack justify="space-between" align="center" style={{ width: "100%" }}>
                  <Field.Label>{labels.menuName}</Field.Label>
                  {onDelete ? (
                    <ActionButton variant="ghost" size="small" fontWeight="regular" data-testid="edit-line-delete" className="line-delete" onClick={() => remove(i)} style={{ minHeight: "var(--seed-dimension-x12)", minWidth: "var(--seed-dimension-x12)" }}>
                      <PrefixIcon svg={svgs.trash} />
                      {labels.lineDelete}
                    </ActionButton>
                  ) : null}
                </HStack>
              </Field.Header>
              <TextField.Root>
                <TextField.Input value={r.name} onChange={(ev) => onChange(i, { name: ev.target.value })} data-testid={`edit-menu-name-${i}`} />
              </TextField.Root>
              {e.name ? (
                <Field.Footer>
                  <Field.ErrorMessage>{e.name}</Field.ErrorMessage>
                </Field.Footer>
              ) : null}
            </Field.Root>
            <HStack gap="x3" align="flex-start">
              <Box style={{ width: "calc(var(--seed-dimension-x16) * 1.5)" }}>
                <Field.Root invalid={Boolean(e.qty)}>
                  <Field.Header>
                    <Field.Label>{labels.qty}</Field.Label>
                  </Field.Header>
                  <TextField.Root>
                    <TextField.Input inputMode="numeric" className="tnum" style={{ textAlign: "end" }} value={r.qty} onChange={(ev) => onChange(i, { qty: ev.target.value })} data-testid={`edit-menu-qty-${i}`} />
                  </TextField.Root>
                </Field.Root>
              </Box>
              <Box flexGrow={1} style={{ minWidth: 0 }}>
                <Field.Root invalid={Boolean(e.price)}>
                  <Field.Header>
                    <Field.Label>{labels.price}</Field.Label>
                  </Field.Header>
                  <TextField.Root>
                    <TextField.Input inputMode="numeric" className="tnum" style={{ textAlign: "end" }} value={commas(r.price)} onChange={(ev) => onChange(i, { price: ev.target.value.replace(/[^\d]/g, "") })} data-testid={i === 0 ? firstPriceTestId : `edit-menu-price-${i}`} />
                    <TextField.SuffixText>{suffix}</TextField.SuffixText>
                  </TextField.Root>
                </Field.Root>
              </Box>
            </HStack>
            {/* 수량 오류 문구는 수량 칸 바로 아래 전폭으로 (Q-066 · 13-11) */}
            {e.qty || e.price ? (
              <VStack gap="x1">
                {[e.qty, e.price].filter(Boolean).map((m) => (
                  <Field.Root key={m} invalid>
                    <Field.Footer>
                      <Field.ErrorMessage>{m}</Field.ErrorMessage>
                    </Field.Footer>
                  </Field.Root>
                ))}
              </VStack>
            ) : null}
          </VStack>
          </LineWrap>
        );
      })}
    </VStack>
  );
}

/** 메뉴 · 수량 · 금액 표 — 보기 / 고치기 / 고치기(잘못된 값). 이름 t4Bold · 수량 단가 t4Regular · 합계 t5Bold (Q-061). 신뢰도 낮은 줄은 색이 아니라 보조 글자로 표시 */
export function ReceiptTable(props: ViewProps | EditProps) {
  return props.mode === "view" ? <ViewTable {...props} /> : <EditTable {...props} />;
}

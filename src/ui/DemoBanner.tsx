import { ActionButton, Text } from "@seed-design/react";
import { useEffect, useState } from "react";
import { ConfirmDialog } from "./ConfirmDialog.tsx";
import { api } from "../lib/api.ts";
import { t } from "../lib/content.ts";
import { navigate, useLoc } from "../lib/router.tsx";
import { useRemote } from "../lib/useApi.ts";

type Status = { demo: boolean; edited: boolean };

/**
 * 예시 모드(?demo=1) 띠 — 모든 화면 맨 위에 고정 (design-rules 12-3). 예시가 아니면 아무것도 그리지 않는다.
 * 「예시 끝내고 내 기록 시작」은 보조 버튼이고, 예시에서 만들거나 고친 것이 있을 때만 확인 창을 거친다.
 */
export function DemoBanner() {
  const loc = useLoc();
  const status = useRemote<Status>("/api/demo/status", loc.key);
  const [confirm, setConfirm] = useState(false);
  const on = status.status === "ready" && status.data.demo;

  // 띠가 서면 화면 높이에서 띠 높이만큼 뺀다 (app.css 의 .demo-on)
  useEffect(() => {
    document.documentElement.classList.toggle("demo-on", on);
    return () => document.documentElement.classList.remove("demo-on");
  }, [on]);

  const exit = async () => {
    setConfirm(false);
    const r = await api<{ next: string }>("/api/demo/exit", { method: "POST" });
    // 예시 모드 표지를 지웠으니 주소에서도 demo=1 을 걷고 첫 방문 규칙의 화면으로 간다
    const url = new URL(window.location.href);
    url.searchParams.delete("demo");
    window.history.replaceState(window.history.state, "", url.pathname + url.search);
    void navigate(r.next, { replace: true });
  };

  const press = async () => {
    // 누르는 순간의 최신 값으로 판단한다 (방금 만든 것이 있는지)
    const now = await api<Status>("/api/demo/status");
    if (now.edited) setConfirm(true);
    else await exit();
  };

  return (
    <>
      {on ? (
        <div className="demo-banner" data-testid="demo-banner">
          <Text textStyle="t3Regular" color="fg.neutral" className="nowrap">
            {t("common.demo-banner")}
          </Text>
          <ActionButton variant="neutralOutline" size="small" data-testid="demo-exit-button" onClick={() => void press()} className="nowrap hit-extend" style={{ borderRadius: "var(--seed-radius-r1)" }}>
            {t("common.demo-exit-button")}
          </ActionButton>
        </div>
      ) : null}

      <ConfirmDialog
        open={confirm}
        onOpenChange={setConfirm}
        testId="demo-exit-dialog"
        title={t("screens.home.demo-edited.demo-exit-title")}
        body={t("screens.home.demo-edited.demo-exit-body")}
        safeLabel={t("screens.home.demo-edited.demo-exit-cancel")}
        safeTestId="demo-exit-cancel"
        onSafe={() => setConfirm(false)}
        actionLabel={t("screens.home.demo-edited.demo-exit-confirm-action")}
        actionTestId="demo-exit-confirm-action"
        onAction={() => void exit()}
      />
    </>
  );
}

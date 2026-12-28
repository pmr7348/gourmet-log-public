import { ActionButton, Text, VStack } from "@seed-design/react";
import { Component } from "react";
import type { ReactNode } from "react";
import { t } from "../lib/content.ts";
import { Sentences } from "./Copy.tsx";

/**
 * 앱 전체 오류 화면 (design-rules 30-15) — 그리다 멈춘 어떤 화면에서도 빈 화면 대신 선다.
 * 멈춘 화면의 상태 · 데이터 · 라우터에 기대지 않는다. 기록 · 저장소는 건드리지 않는다
 */
export class AppErrorBoundary extends Component<{ children: ReactNode; /** 오류 화면이 섰을 때 (앱의 시작 화면 걷기) */ onShow?: () => void }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch() {
    this.props.onShow?.();
  }
  render() {
    return this.state.failed ? <AppError /> : this.props.children;
  }
}

function AppError() {
  return (
    <div className="app-frame app-frame--bar app-error" data-testid="app-error">
      <div className="app-frame__body app-error__body">
        <VStack className="app-error__group" role="alert" gap="x2" align="center">
          <Text textStyle="t5Bold" color="fg.neutral" className="copy" data-testid="app-error-title">
            {t("common.app-error.title")}
          </Text>
          <Text textStyle="t4Regular" color="fg.neutralMuted" className="copy" data-testid="app-error-description">
            <Sentences text={t("common.app-error.description")} />
          </Text>
        </VStack>
      </div>
      <div className="bottom-bar">
        {/* 앱 안 이동이 아니라 문서째 새로 연다 — 뒤로 가도 멈춘 화면으로 돌아가지 않는다 */}
        <ActionButton variant="brandSolid" size="large" className="wrap-btn" data-testid="app-error-home" onClick={() => window.location.replace("/home")} style={{ width: "100%", borderRadius: "var(--seed-radius-r1)" }}>
          {t("common.app-error.home-button")}
        </ActionButton>
      </div>
    </div>
  );
}

/** 개발 서버에서 오류 화면을 확인하는 길 — 주소에 ?__crash 가 있으면 그리다 멈춘다. 배포본에는 들어가지 않는다 */
export function DevCrash(): null {
  if (new URLSearchParams(window.location.search).has("__crash")) throw new Error("dev crash");
  return null;
}

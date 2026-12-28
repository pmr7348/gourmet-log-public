import { Router } from "./lib/router.tsx";
import type { Loc } from "./lib/router.tsx";
import Home from "./screens/home/index.tsx";
import Onboarding from "./screens/onboarding/index.tsx";
import Scan from "./screens/scan/index.tsx";
import RegisterConfirm from "./screens/register-confirm/index.tsx";
import VisitDetail from "./screens/visit-detail/index.tsx";
import Receipt from "./screens/receipt/index.tsx";
import Search from "./screens/search/index.tsx";
import PlaceDetail from "./screens/place-detail/index.tsx";
import Settings from "./screens/settings/index.tsx";
import MapScreen from "./screens/map/index.tsx";
import RevisitNotification from "./screens/revisit-notification/index.tsx";
import Nearby from "./screens/nearby/index.tsx";
import Login from "./screens/login/index.tsx";
import NotificationSettings from "./screens/notification-settings/index.tsx";
import NotificationDisclosure from "./screens/notification-disclosure/index.tsx";
import { useEffect, useRef, useState } from "react";
import PolicyDocument from "./screens/policy-document/index.tsx";
import { DemoBanner } from "./ui/DemoBanner.tsx";
import { PhotoLocationSheet } from "./ui/PhotoLocationSheet.tsx";
import { ResultToastProvider, flushQueuedToast } from "./ui/ResultToast.tsx";
import { loginOrigin } from "./lib/auth/fake.ts";
import { settleSkeletonWait } from "./lib/useApi.ts";

function pick(loc: Loc) {
  switch (loc.screen) {
    case "onboarding":
      return <Onboarding />;
    case "scan":
      return <Scan />;
    case "register-confirm":
      return <RegisterConfirm id={loc.id} />;
    case "visit-detail":
      return <VisitDetail id={loc.id} />;
    case "receipt":
      return <Receipt id={loc.id} />;
    case "search":
      return <Search />;
    case "place-detail":
      return <PlaceDetail id={loc.id} />;
    case "settings":
      return <Settings />;
    case "map":
      return <MapScreen />;
    case "revisit-notification":
      return <RevisitNotification />;
    case "nearby":
      return <Nearby />;
    case "notification-settings":
      return <NotificationSettings />;
    case "notification-disclosure":
      return <NotificationDisclosure />;
    case "login":
      return <Login />;
    case "policy-document":
      return <PolicyDocument />;
    case "home":
    default:
      return <Home />;
  }
}

// 화면은 주소가 바뀔 때마다 새로 그린다 (key = 주소) — 처음 모습은 /api/ui/{screen} 응답이 정한다
function Screen({ loc }: { loc: Loc }) {
  // 로그인은 모달 라우트 — 뒤 설정을 그대로 두고 시트만 올린다. 시트 닫힘(d4)이 끝날 때까지는 같은 시트가 남아 닫히는 모션을 그린다
  const [prevScreen, setPrevScreen] = useState(loc.screen);
  const [ghost, setGhost] = useState(false);
  if (prevScreen !== loc.screen) {
    setPrevScreen(loc.screen);
    if (prevScreen === "login" && (loc.screen === "settings" || loc.screen === "home" || loc.screen === "receipt")) setGhost(true);
  }
  useEffect(() => {
    if (!ghost) return;
    const id = window.setTimeout(() => setGhost(false), 260);
    return () => window.clearTimeout(id);
  }, [ghost]);
  const modal = loc.screen === "login";
  // 연 곳(설정 · 기록함) → 로그인 → 연 곳 동안 같은 key 를 쓴다 — 뒤 화면이 다시 마운트되지 않아 스크롤 · 불러온 내용이 그대로다 (rv-r2-03).
  // 앞 칸 없이 /login 을 열면 기억해 둔 연 곳(없으면 설정)을 뒤에 깐다 (pc-60 · 이력 규칙 ①)
  const behindKey = useRef<string | null>(null);
  const behindScreen = useRef<"settings" | "home" | "receipt" | null>(null);
  const behindId = useRef<string | undefined>(undefined);
  if (loc.screen === "settings" || loc.screen === "home" || loc.screen === "receipt") {
    behindKey.current = loc.key;
    behindScreen.current = loc.screen;
    behindId.current = loc.id;
  }
  const fxParam = new URLSearchParams(loc.search).get("fx");
  const fxHome = fxParam === "opened-from-home";
  const fxReceipt = fxParam === "opened-from-receipt";
  // 앞 칸 없이 처음 연 /login 의 뒤 화면은 처음 한 번 정해 두고 바꾸지 않는다 — 연 곳 표지가 지워져도 시트가 다시 마운트되지 않게
  if (behindScreen.current === null && modal) {
    const origin = fxHome ? "home" : fxReceipt ? "receipt" : loginOrigin.get();
    behindScreen.current = origin;
    behindId.current = origin === "receipt" ? loginOrigin.getReceiptId() : undefined;
    behindKey.current = origin === "receipt" ? `/receipt${behindId.current ? `/${behindId.current}` : ""}` : `/${origin}`;
  }
  const behind: "settings" | "home" | "receipt" = behindScreen.current ?? "settings";
  const behindNode = behind === "home" ? <Home /> : behind === "receipt" ? <Receipt id={behindId.current} /> : <Settings />;
  // 도착 화면이 그려진 뒤 대기 중이던 결과 토스트를 한 번 세운다 (flows 「결과 토스트」)
  useEffect(() => {
    flushQueuedToast();
  }, [loc.key]);
  if (modal || (ghost && (loc.screen === "settings" || loc.screen === "home" || loc.screen === "receipt"))) {
    return (
      <div key={behindKey.current ?? `/${behind}`}>
        {modal ? behindNode : pick(loc)}
        <Login closing={!modal} />
      </div>
    );
  }
  return <div key={loc.key}>{pick(loc)}</div>;
}

export default function App() {
  // 처음 받는 요청이 하나도 없는 화면이면 index.html 이 켜 둔 뼈대 숨김을 끈다 (rv-r2-03) — 이 효과는 자식의 요청 시작(레이아웃 효과) 뒤에 돈다
  useEffect(() => {
    settleSkeletonWait();
  }, []);
  return (
    <Router>
      {(loc) => (
        <ResultToastProvider>
          <DemoBanner />
          <Screen loc={loc} />
          <PhotoLocationSheet />
        </ResultToastProvider>
      )}
    </Router>
  );
}

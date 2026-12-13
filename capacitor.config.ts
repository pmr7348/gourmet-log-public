import type { CapacitorConfig } from "@capacitor/cli";

// 안드로이드 앱 포장 설정 — 앱 origin 은 https://localhost (기본 https 스킴 유지)
const config: CapacitorConfig = {
  appId: "com.refeat.app",
  appName: "먹었지",
  webDir: "dist",
  plugins: {
    // 상태바·내비게이션 바 글자·아이콘을 어둡게 (앱은 밝은 모드 고정 · 바탕 #FFFDF8 = brand.css --op-paper)
    // 시작 화면은 첫 화면을 그릴 준비(저장 되살림 · 사진 이전)가 끝날 때까지 유지 — JS 가 hide() 로 걷는다 (design-rules 21-11)
    SplashScreen: { launchAutoHide: false, launchShowDuration: 1, launchFadeOutDuration: 0 },
    SystemBars: { style: "LIGHT", initialViewportFitValueHint: "cover" },
  },
};

export default config;

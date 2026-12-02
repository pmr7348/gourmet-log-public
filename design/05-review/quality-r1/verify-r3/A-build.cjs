// A 묶음 3라운드 판정 파일 만들기 (node A-build.cjs)
const fs = require("fs");
const path = require("path");
const ev = "design/04-build/evidence/";
const ev3 = "design/05-review/quality-r1/verify-r3/evidence/";
const cap = (s, st, ov) => [`${s}--${st}${ov ? "--" + ov : ""}@mobile.png`, `${s}--${st}${ov ? "--" + ov : ""}@mobile-min.png`];
const R = (target, sc, files, note) => {
  const [h, r, d, c, u, w] = sc;
  return { target, sizes: ["390", "360"], scores: { hierarchy: h, readability: r, density: d, consistency: c, usability: u, writing: w }, files, note };
};

const reviewed = [
  R("onboarding.default", [4, 5, 4, 5, 5, 5], cap("onboarding", "default"), "앞 라운드와 같음. 360 본문 「다시 간 식당에서 지난번에 / 먹은 메뉴를 바로 떠올려요」 의미 단위 꺾임. 본문 아래 ~ 페이지 점 사이 빈 자리 큼(눈대중, 앞 라운드와 같음)"),
  R("onboarding.page-2", [4, 5, 4, 5, 5, 5], cap("onboarding", "page-2"), "앞 라운드와 같음"),
  R("onboarding.page-3", [5, 5, 4, 5, 5, 5], cap("onboarding", "page-3"), `안심 상자 두 문장이 두 크기 모두 한 줄씩(각 높이 19 — 측정 ${ev}V3A-rvq12--onboarding--page-3@mobile-min--audit.json). 왼쪽 카드 접시 · 오른쪽 카드 그릇이 카드 안에 온전히 들어가 가운데 카드 뒤에서 끊기지 않음(rv-q46). 360 제목 「먹은 음식 사진을 / 골라 기록을 시작해요」`),
  R("onboarding.permission-denied", [4, 5, 4, 5, 5, 5], cap("onboarding", "permission-denied"), "390 도 두 문장이 한 줄씩 「사진 접근을 허용하지 않아도 괜찮아요. / 기록함에서 사진을 골라 주세요」로 바뀜(공통 줄바꿈 효과). 그림 위 빈 자리 큼(앞 라운드와 같음)"),
  R("login.default", [4, 5, 4, 5, 4, 5], cap("login", "default"), `login-note 「로그인은 준비중이에요. / 지금은 계정 없이 쓸 수 있어요」 — 앱 출시 표현 없음, content 그대로. 약관 안내 2줄 「계속하면 이용약관과 / 개인정보 처리방침에 동의한 것으로 봅니다」(높이 36 — 측정 ${ev}V3A-rvq63--login--default@mobile--audit.json) — 한 낱말 줄 없음. 첫 줄이 짧아 균형은 덜하지만(눈대중) 읽기 문제 없음. 소셜 세 버튼 글자만(로고 파일 전 — 규칙 13-3, 범위 밖). 사용성 4 는 세 버튼 모두 준비중인 제품 상태(지적 아님)`),
  R("login.default.app-soon-login", [4, 5, 4, 5, 5, 5], cap("login", "default", "app-soon-login"), `제목 「로그인 준비중이에요」(title-login) · 본문 두 문장 한 줄씩. 설명 아래 끝 422 ↔ 닫기 윗면 438 = 16(측정 ${ev}V3A-rvq15--login--default--app-soon-login@mobile--audit.json · 360 도 16)`),
  R("login.migrate", [5, 4, 4, 5, 5, 5], cap("login", "migrate"), "「방문 13건」 = 기록함 「전체 13건」(rv-q78). 360 둘째 문장이 「옮기지 않아도 이 / 브라우저 기록은 그대로예요」로 관형사 「이」가 줄 끝에 홀로 남음 → V3A-002"),
  R("login.loading", [4, 5, 4, 5, 4, 5], cap("login", "loading"), "기본과 같은 시트 · 제목 · 안내 · 약관에서 버튼 세 자리만 뼈대(rv-q14 login 자리 유지)"),
  R("scan.default", [5, 5, 4, 5, 5, 5], cap("scan", "default"), `단계 2 「같은 식당, 같은 시간대의 / 사진은 한 방문으로 묶어요」(높이 38 두 줄 — 측정 ${ev}V3A-rvq12--scan--default@mobile--audit.json) — 「한 / 방문」 꺾임 사라짐(rv-q12)`),
  R("scan.default.app-soon-scan-all", [4, 5, 4, 5, 5, 5], cap("scan", "default", "app-soon-scan-all"), `본문 「사진첩 전체 자동 정리 기능은 / 앱 출시 후에 쓸 수 있어요. / 지금은 사진 고르기로 기록할 수 있어요」 마침표 · 문장마다 줄. 설명 ↔ 닫기 16(측정 ${ev}V3A-rvq15--scan--default--app-soon-scan-all@mobile--audit.json)`),
  R("scan.loading", [4, 5, 4, 5, 5, 5], cap("scan", "loading"), "앞 라운드와 같음. 그림 아래 ~ 나가기 안내 사이 빈 자리 큼(눈대중)"),
  R("scan.done", [4, 5, 4, 5, 5, 5], cap("scan", "done"), "방문 11건 = 썸네일 4칸 + 「+7」(rv-q03). 확인 필요 1건 줄"),
  R("scan.done-first-saved", [4, 5, 4, 4, 5, 5], cap("scan", "done-first-saved"), "방문 3건 = 썸네일 3칸. 저장 안내 상자가 한 문장인데 글 칸 높이 38(빈 둘째 줄) · 글 ↔ 링크 23 으로 부풂 → V3A-001 (rv-q13 이 자리 회귀)"),
  R("scan.empty", [4, 5, 4, 5, 5, 5], cap("scan", "empty"), "앞 라운드와 같음. 두 문장 한 줄씩"),
  R("home.default", [4, 5, 4, 5, 5, 5], cap("home", "default"), `상단 고정(로고 + 미식 지도 · 검색 · 설정) 높이 390 = 56 · 360 = 48, 하단 바 84(측정 ${ev}V3A-gnb--home--default@mobile--audit.json · @mobile-min). 스크롤 400 · 끝까지 내려도 상단 윗면 y 0, 맨 위 경계 투명 → 스크롤 중 1px rgb(216,208,195) 구분선, 맨 위로 돌아오면 다시 투명(Playwright — ${ev3}V3A-scroll--home-default@mobile-min.png · A-scroll.mjs). 360 확인 필요 상자 본문 「식당을 아직 / 정하지 못한 방문이에요」(오른쪽 링크 때문에 글 칸 211 — 측정 같은 파일 @mobile-min) — 부사와 동사가 갈리지만 읽힘(참고, V3A-002 와 같은 원인)`),
  R("home.default.upload-sheet", [4, 5, 4, 5, 5, 5], cap("home", "default", "upload-sheet"), "딤이 고정 상단까지 덮음(13-14 ⑤ⓕ). 사진 · 영수증 두 줄"),
  R("home.needs-check", [4, 5, 4, 4, 5, 5], cap("home", "needs-check"), "「21:10 · 사진 1장」 유지. 상단 왼쪽이 로고가 아니라 뒤로(back-to-all) — 13-14 ③ · seed-map 은 home 전 상태 로고 → V3A-005. 내용이 짧아 스크롤 없음(구분선 안 나옴 — 정상)"),
  R("home.demo-edited", [4, 5, 4, 5, 5, 5], cap("home", "demo-edited"), `예시 띠(48) 바로 아래 상단(390 56 · 360 48)이 붙고 스크롤 뒤에도 띠 y 0 · 상단 y 48 그대로(Playwright — ${ev3}V3A-scroll--home-demo-edited@mobile.png). 띠 + 상단 + 하단 바 = 390 188/844(22.3%) · 360 180/800(22.5%) → V3A-003`),
  R("home.demo-edited.demo-exit-confirm", [4, 5, 4, 5, 5, 5], cap("home", "demo-edited", "demo-exit-confirm"), `가로 두 칸 · 같은 폭 151.5(360 138) · 설명 아래 끝 ↔ 버튼 윗면 16(측정 ${ev}V3A-rvq15--home--demo-edited--demo-exit-confirm@mobile--audit.json · 360 도 16). 본문 「예시에서 바꾼 내용은 지워져요. / 내 기록은 그대로예요」`),
  R("home.loading", [4, 5, 4, 5, 4, 5], cap("home", "loading"), "월 머리 줄 · 타임라인 선 · 점 · 날짜 열 · 썸네일 · 두 줄 막대가 실제 행과 같은 열로 그려짐, 360 시작선 어긋남 없음(rv-q14 home 자리 고쳐짐). 다만 실제 화면의 「근처에서 가본 곳」 줄 자리가 뼈대에 없어 불러온 뒤 목록이 아래로 밀림(눈대중) → V3A-006"),
  R("home.empty", [5, 5, 4, 4, 5, 5], cap("home", "empty"), "상단 오른쪽이 설정 하나뿐(지도 · 검색 없음) — 13-14 ③ · seed-map 과 다름 → V3A-005. 본문 「사진을 올리면…」 ↔ 버튼 「사진 고르기」는 rv-q47(Polish, 범위 밖 — 점수에 넣지 않음)"),
  R("home.error", [4, 5, 4, 4, 5, 4], cap("home", "error"), `저장 불가 상자 네 줄(제목 경고색 + 아이콘 → 본문 두 문장 → 도움 줄 muted → 「지금 내보내기」 굵은 밑줄), 제목 · 본문 · 도움 줄 · 링크 시작 x 모두 61, 도움 줄 ↔ 링크 8(측정 ${ev}V3A-rvq13--home--error@mobile--audit.json · 360 같음). 링크를 누르면 주소 그대로(설정으로 가지 않음) · 토스트가 뜸(Playwright — ${ev3}V3A-export-toast--home-error@mobile.png). 토스트 글이 「기록을 내보냈어요」로 content 의 의도 값 「내려받기 폴더에 저장했어요 ({file})」과 다름 → V3A-004. 상단 고정 · 구분선은 home.default 와 같음(${ev3}V3A-scroll-end--home-error@mobile.png)`),
];

const verify = [
  { id: "rv-q03", status: "fixed", evidence: "scan--done@mobile.png · @mobile-min.png (11건 = 4칸 + 「+7」) · scan--done-first-saved@… (3건 = 3칸)", note: "「+n」 칸이 생겨 썸네일 수가 방문 수와 맞음" },
  { id: "rv-q04", status: "fixed", evidence: "scan--default--app-soon-scan-all@mobile.png · @mobile-min.png", note: "이 묶음 자리(사진첩 준비중 창): 문장 사이 마침표 · 문장마다 줄 · 「쓸 / 수」 꺾임 없음. settings 알림 창 자리는 다른 묶음" },
  { id: "rv-q12", status: "fixed", evidence: `scan--default@… · ${ev}V3A-rvq12--scan--default@mobile--audit.json · onboarding--page-3@mobile-min.png · ${ev}V3A-rvq12--onboarding--page-3@mobile-min--audit.json`, note: "scan 단계 2 「같은 식당, 같은 시간대의 / 사진은 한 방문으로 묶어요」(두 크기) · onboarding.page-3 360 두 문장 각 한 줄(높이 19 · 19). 이 묶음 밖 자리(receipt · visit-detail · nearby · settings)는 다른 묶음. 공통 처리가 새로 만든 꺾임 하나는 V3A-002" },
  { id: "rv-q13", status: "regressed", evidence: `${ev}V3A-001--scan--done-first-saved@mobile--audit.json · @mobile-min · ${ev}V3A-rvq13--home--error@mobile--audit.json · @mobile-min`, note: "이 묶음 자리 셋 중 home.error 는 고쳐짐(링크 x 61 = 글 x 61 · 도움 줄 아래 8). login 약관은 앞 라운드에 고쳐진 그대로. scan.done-first-saved 저장 안내 상자는 2라운드 높이 68 → 89 로 다시 부풂(한 문장 글 칸이 빈 둘째 줄을 가짐 · 글 ↔ 링크 23) → V3A-001" },
  { id: "rv-q14", status: "fixed", evidence: "login--loading@… · home--loading@mobile.png · @mobile-min.png", note: "login.loading 유지 · home.loading 이 월 머리 · 타임라인 선 · 점 · 같은 열 행으로 바뀜. 남은 작은 차이(근처 줄 자리 없음)는 V3A-006 으로 따로 올림. visit-detail.loading 등 다른 자리는 다른 묶음" },
  { id: "rv-q15", status: "fixed", evidence: `${ev}V3A-rvq15--login--default--app-soon-login@mobile(-min)--audit.json · ${ev}V3A-rvq15--home--demo-edited--demo-exit-confirm@mobile(-min)--audit.json · ${ev}V3A-rvq15--scan--default--app-soon-scan-all@mobile(-min)--audit.json`, note: "이 묶음의 창 셋 × 두 크기 모두 설명 아래 끝 ↔ 첫 버튼 윗면 16 (2라운드 32)" },
  { id: "rv-q46", status: "fixed", evidence: "onboarding--page-3@mobile.png · @mobile-min.png", note: "접시 · 그릇이 각 카드 안에 온전히 들어가 가운데 카드 뒤에서 끊기지 않음. 스캔선은 가운데 카드 사진 칸 안(눈대중)" },
  { id: "rv-q47", status: "not-fixed", evidence: "home--empty@mobile.png · @mobile-min.png", note: "Polish — 사용자 방침으로 이번 범위 밖. 지적 아님" },
  { id: "rv-q63", status: "fixed", evidence: `${ev}V3A-rvq63--login--default@mobile--audit.json · @mobile-min · login--default@… · login--default--app-soon-login@… · login--loading@…`, note: "약관 안내 두 크기 모두 2줄(높이 36) 「계속하면 이용약관과 / 개인정보 처리방침에 동의한 것으로 봅니다」 — 끝 「봅니다」 홀로 줄 없음" },
  { id: "rv-q78", status: "fixed", evidence: "login--migrate@mobile.png · home--default@mobile.png · src/screens/login/index.tsx:66 (/api/settings)", note: "옮기기 시트 「방문 13건」 = 기록함 「전체 13건」. 고정값 11 제거" },
  { id: "rv-q06", status: "fixed", evidence: "login--default@mobile.png · @mobile-min.png", note: "resolved 유지 — 빈 들여쓰기 없이 글자 가운데 · 배지 오른쪽. 로고 파일은 사용자가 넣을 예정(범위 밖)" },
  { id: "rv-q41", status: "fixed", evidence: "home--demo-edited--demo-exit-confirm@…", note: "resolved 유지" },
  { id: "rv-q42", status: "fixed", evidence: "src/screens/onboarding/index.tsx:35-37 (goBackTo settings)", note: "resolved 유지 (코드 확인 — 흐름은 다시 돌리지 않음)" },
  { id: "rv-q43", status: "fixed", evidence: `home--demo-edited@… · ${ev}V3A-003--home--demo-edited@mobile--audit.json`, note: "resolved 유지 — 띠 버튼 테두리가 띠 끝에 닿지 않음(눈대중)" },
  { id: "rv-q44", status: "fixed", evidence: "home--needs-check@…", note: "resolved 유지 — 「21:10 · 사진 1장」" },
  { id: "rv-q45", status: "fixed", evidence: "login--migrate@…", note: "resolved 유지 — 그림이 화면 왼쪽 끝에 붙지 않음(이번엔 재지 않음, 눈대중)" },
];

const issues = [
  {
    id: "V3A-001", target: "scan.done-first-saved", sizes: ["390", "360"], area: "density", severity: "Minor", tags: ["ui-detail:B", "law:근접의 법칙"],
    observation: `저장 안내 상자(first-save-note)가 한 문장인데 글 칸(.seed-callout__description) 높이 38 = 두 줄이고 문장(.copy-sentence)은 19 — 빈 둘째 줄이 생겨 글 아래 끝 571 ↔ 링크 윗면 594 = 23 (12-4 · R3 규칙: 설명 아래 x1). 상자 높이 89 (2라운드 68). 측정: ${ev}V3A-001--scan--done-first-saved@mobile--audit.json · @mobile-min--audit.json. 원인 추정(코드로 확인하지 않음): 13-7 공통 CSS 가 Callout 설명을 block 으로 만들었는데 설명 안 마지막 자식이 block 문장 span 이라, 그 뒤에 남는 인라인 조각이 빈 줄을 만든다. 같은 부품을 쓰는 visit-detail.first-saved · unmatched-first-saved(다른 묶음)도 같은지 확인 필요 — rv-q13 의 이 자리 회귀`,
    suggestion: "Callout 설명이 Sentences 로 끝날 때 빈 줄이 생기지 않게 한다 — 글 칸 높이 = 문장 높이, 글 ↔ 링크 x1(4) 을 measure 로 확인",
    owner: "prototype-builder", designFileChange: false,
  },
  {
    id: "V3A-002", target: "login.migrate", sizes: ["360"], area: "readability", severity: "Minor", tags: ["ui-detail:G", "usability:이해가능성"],
    observation: `옮기기 시트 설명 둘째 문장이 「옮기지 않아도 이 / 브라우저 기록은 그대로예요」로 꺾여 관형사 「이」가 줄 끝에 홀로 남는다(문장 높이 44 = 두 줄 — 측정 ${ev}V3A-002--login--migrate@mobile-min--audit.json, 390 은 한 줄 22). Sentences 가 끝 「기록은 그대로예요」만 묶고 balance 가 나머지를 반씩 나눈 결과로 보임 — 13-7a 공통 처리가 새로 만든 꺾임. 같은 원인의 약한 예: home.default · demo-edited · error 360 확인 필요 상자 「식당을 아직 / 정하지 못한 방문이에요」(읽기 문제는 적음)`,
    suggestion: "한 글자 관형사 · 지시어(이 · 그 · 저 · 새 · 각 · 한 등)는 뒤 낱말과 묶는다(Sentences 공통 처리에 한 줄) — 360 에서 「옮기지 않아도 / 이 브라우저 기록은 그대로예요」처럼 꺾이는지 다시 캡처",
    owner: "prototype-builder", designFileChange: "선택 — 코드만으로 고칠 수 있음. 공통 규칙으로 남기려면 rules-builder 가 13-7a 에 한 줄 보강",
  },
  {
    id: "V3A-003", target: "home.demo-edited", sizes: ["390", "360"], area: "density", severity: "Minor", tags: ["ui-detail:M", "llm-inferred"],
    observation: `예시 띠 48 + 고정 상단 + 하단 바 84 = 390 188/844(22.3%) · 360 180/800(22.5%) — 13-14 ⑤ⓖ 「상단 + 하단 바 ≤ 17%」를 넘는다(13-14 는 띠와 상단을 한 고정 묶음으로 정함). 측정: ${ev}V3A-003--home--demo-edited@mobile--audit.json · @mobile-min. 덧붙여 하단 바가 84 로 13-14 ① 계산식의 80(52 + 12 + 16)과 4 다름 — 띠 없는 home.default 는 390 140/844 · 360 132/800 으로 17% 안(${ev}V3A-gnb--home--default@…). 예시 모드는 ?demo=1 사용성 테스트 링크에서만 보이는 상태라 영향은 작음`,
    suggestion: "규칙 쪽 판단: 예시 띠가 있는 상태를 17% 계산에서 빼는 예외로 적거나, 띠를 스크롤과 함께 올라가게 하거나 띠 높이를 줄인다. 하단 바 높이 계산식(80 vs 84)도 맞춘다",
    owner: "rules-builder", designFileChange: true,
  },
  {
    id: "V3A-004", target: "home.error", sizes: ["390", "360"], area: "writing", severity: "Minor", tags: ["writing:원칙8", "usability:일반화 가능성"],
    observation: `「지금 내보내기」를 누르면 토스트가 「기록을 내보냈어요」(Playwright — ${ev3}V3A-export-toast--home-error@mobile.png). 코드는 common.toast.exported 를 부르는데 content.json common 안에 평평한 키 "toast.exported"(「기록을 내보냈어요」)와 중첩 키 toast.exported(「내려받기 폴더에 저장했어요 ({file})」 — 노트 Q-078 이 정한 값)가 함께 있어 앞의 옛 값이 잡힌다. 그래서 파일이 어디에 저장됐는지 말하지 않고, 같은 내보내기인 설정의 토스트(「내려받기 폴더에 저장했어요 (…)」)와 문구가 갈린다. visit-detail.save-blocked(다른 묶음)도 같은 부품이라 같을 것으로 보임`,
    suggestion: "content.json common 의 중복 키를 하나로 정리(옛 평평한 키 \"toast.exported\" 삭제 또는 값 통일) — 정리 뒤 home.error · save-blocked 토스트가 파일 이름 · 위치를 말하는지 확인",
    owner: "ux-writer → prototype-builder(확인)", designFileChange: true,
  },
  {
    id: "V3A-005", target: "home.needs-check · home.empty", sizes: ["390", "360"], area: "consistency", severity: "Minor", tags: ["usability:일반화 가능성", "llm-inferred"],
    observation: "13-14 ③ 과 seed-map screen-top-bar(home 전 상태: 왼쪽 로고 · 오른쪽 미식 지도 · 검색 · 설정)와 화면이 다르다: needs-check 는 왼쪽이 로고 대신 뒤로(back-to-all · 계약에 없는 testid), empty 는 오른쪽이 설정 하나뿐(src/screens/home/index.tsx:70-90). 두 화면 모두 그 자체로는 말이 되는 선택(묶음 보기에서 돌아가기 · 빈 기록에서 지도/검색 숨김)이라 사용 문제는 작고, 계약과 코드가 갈라진 것이 문제",
    suggestion: "어느 쪽이 맞는지 정해 한쪽으로 맞춘다 — 지금 화면을 유지하면 13-14 ③ · seed-map 에 needs-check(뒤로 + 세 버튼) · empty(설정만) 예외를 적고 back-to-all 을 등록",
    owner: "rules-builder (→ structure-builder testid 등록)", designFileChange: true,
  },
  {
    id: "V3A-006", target: "home.loading", sizes: ["390", "360"], area: "usability", severity: "Minor", tags: ["usability:반응성", "llm-inferred"],
    observation: "뼈대가 제목 줄 바로 아래에서 월 머리로 시작한다. 실제 기록함(default)은 제목 줄과 월 머리 사이에 「근처에서 가본 곳」 줄(과 있으면 확인 필요 상자)이 있어, 다 불러오면 목록이 그 높이만큼 아래로 밀린다(눈대중 — 근처 줄 한 칸 높이 정도)",
    suggestion: "방문이 있을 때 늘 서는 「근처에서 가본 곳」 줄 자리를 뼈대에도 둔다(확인 필요 상자는 데이터에 따라 달라 빼도 됨)",
    owner: "prototype-builder", designFileChange: false,
  },
];

const out = {
  group: "A",
  round: 3,
  targets: ["onboarding", "login", "scan", "home"],
  reviewedAt: "2026-11-08",
  codeHash: "sha256:7cc6517fe5806376dea2c68424f78ce5af89b63fcaae92d22dec5cc1ab8377d6",
  currentHash: "sha256:7cc6517fe5806376dea2c68424f78ce5af89b63fcaae92d22dec5cc1ab8377d6",
  captureCount: 44,
  extraEvidenceViewed: [
    `${ev3}V3A-scroll--home-default@mobile-min.png`,
    `${ev3}V3A-scroll--home-demo-edited@mobile.png`,
    `${ev3}V3A-scroll-end--home-error@mobile.png`,
    `${ev3}V3A-export-toast--home-error@mobile.png`,
  ],
  reviewed,
  verify,
  issues,
};
fs.writeFileSync(path.join(__dirname, "A.json"), JSON.stringify(out, null, 2) + "\n");
console.log("reviewed", reviewed.length, "verify", verify.length, "issues", issues.length);

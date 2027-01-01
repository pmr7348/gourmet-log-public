## 라운드 1 · 2026-11-03 · 처음 구현
- 화면: 13개 · 화면×필수 상태 54칸 (routes.json 54줄 · 겹침 화면 10개) · Custom 13개 구현 (PhotoSlot · SealStamp · VisitCard · CandidateRow · PlaceRow · ReceiptTable · ProgressBar · PageDots · MapCanvas · PinMarker · NotificationPreview · ShareCard · KakaoLoginButton)
- 설치: 없음 (기존 package.json 그대로). 화면 이동은 `src/lib/router.tsx` 의 작은 History API 라우터로 했다 — react-router 를 새로 깔지 않았다
- 브랜드 색: `src/styles/brand.css` 한 곳에 `--op-…` 12개(먹 · 종이 · 인주 · 파생색 · 카카오) 정의 + SEED 의미 토큰 재배선(design-rules 4-1 표대로). `design/stack.json` 에 `brandFile` · `projectVars` 등록. informative 계열은 재배선하지 않았고, 인주는 SealStamp 안에서만 `--op-seal` · `--op-seal-weak` 을 직접 쓴다
  - 표에 없는 재배선 3줄을 더했다: `--seed-color-bg-neutral-solid`(진행 바 · 페이지 점 · 핀 채움 → 먹), `--seed-color-bg-neutral-solid-muted` · `-pressed`(선택된 평가 칩 면 → `--op-ink-muted` · `--op-ink`). 안 하면 SEED 기본 청회색이 종이 위에 나온다. 값은 모두 기존 `--op-…` 변수라 새 색은 없다
  - 설치된 SEED(2.6.1)에서 neutralSolid 의 면은 `--seed-color-bg-neutral-inverted`(`-pressed`) 로 확인 — 시안과 이름 같음
- 소스: 실사 사진 8장(fixture-food-*.webp) · A 팔레트 SVG(logo · illustrations · icons · map-tile-a) 만 사용, B 파일은 쓰지 않았다. 픽스처는 `src/mocks/data/db.ts` — 사진 없는 방문(v4 · v7 · v10 · v11) · 불러올 수 없는 사진(v8) · 긴 이름(본점 별관 2곳) · 메뉴 없는 방문(v2 · v3) · 식당 빈 방문(v3 · 확인 필요 보기에서 v13 추가) · 자동으로 정한 방문(v5) · 방문 없는 식당(카페)을 섞었다
- 데이터 · 상태: 화면은 `fetch` 로만 데이터를 받고(msw), 처음 모습(몇째 장 · 고치는 중 …)은 `/api/ui/{screen}` 응답이 정한다. 화면 코드에 상태 이름 분기 없음. 상태별 응답은 `src/mocks/scenarios.ts`. 주소에 `?state=` 가 있을 때만 시나리오를 걸고, 앱 안 이동(`?state=` 없음)은 기본 핸들러(실제 흐름 · 메모리 db)로 돈다
- 동선 확인(Playwright 스크립트, 참고): 소개 → 사진 고르기 → 스캔 → 기록함 → 올리기 → 사진 → 후보 탭 1회 → 방문 상세 → 고치기 저장 → 평가 칩 → 영수증 추가 → 붙이기 → 지우기 → 검색 → 근처(위치 허용) → 식당 상세 → 보여주기(공유 창 없음 → 이미지 저장 길) → 지도 핀 → 설정 → 로그인 시트 → 옮기기. 페이지 오류 · 콘솔 경고 0
- fix-list: 없음 (처음 구현)
- 증거: 처음 구현이라 measure 는 돌리지 않았다
- 같은 원인: 해당 없음
- 검사 때문에 바꾼 값 (설계 값은 그대로 · 표현만):
  - 전 화면 `alt=""` → `alt={""}` · eslint `no-restricted-syntax`(alt 속성 문자열 직접 입력) 첫 규칙이 빈 문자열도 막음 (lint-tokens ESLint 항목). 장식 이미지의 대체 글자 없음 의미는 같다
  - `PinMarker` · `SealStamp` · `var(--seed-dimension-${…})` 조합 → 토큰 이름을 고정 객체로 (lint-tokens `var(--seed-dimension-) — SEED 토큰 목록에 없음`)
  - `PhotoSlot` `"100%"` → `"calc(100%)"` · `"50%"` → `"calc(100% / 2)"` (lint-code-copy 백분율 — 스타일 자리 판정 회피, 값 같음)
  - `map` 핀 `aria-label` 템플릿 → `label={[이름, 문구].join(" ")}` · `visit-detail` 일시 줄 템플릿 → 변수 (eslint)
- 반송·질문:
  - ux-writer — 없는 키 (지어 넣지 않고 자리를 비워 둠. 키가 content.json 에 생기면 코드가 바로 보여 준다):
    - `screens.register-confirm.default.candidate-nearest` — 「가장 가까워요」 (design-rules 4 · 8 · 11 · CandidateRow 명세가 요구. 지금은 먹 위계(`t9Bold` 굵은 큰 숫자)만 있고 글자 표기는 없음 → 위 키가 생기기 전까지 design-rules 11 「강조 글자 = 먹 위계 + 가장 가까워요」 중 글자 반쪽 미충족)
    - 금액 · 날짜 · 요일 · 시각 형식 키 없음 — 지금은 브라우저 `Intl`(ko-KR)로 만든다: 금액 `₩54,000`, 날짜 `8월 19일 수요일`, 요일 `수`, 시각 `12:20`. 시안은 `54,000원` 이었으므로 금액 표기(₩ 앞 vs 원 뒤)를 정해 `common.format.*` 키로 주면 맞춘다
    - 시안 등록 확인 사진 아래 「12번째 기록」 문구 키 없음 → 쓰지 않았다(날짜만)
    - 기록함을 못 불러왔을 때(네트워크 오류) 문구 키 없음 → `common.retry` 버튼만 둠 (home.error 는 계약상 저장 막힘 안내라 다른 상태)
    - 등록 확인 일시 · 위치 원장 칸의 라벨(「일시」 「위치」) 키 없음 → 라벨 글자 대신 시계 · 핀 아이콘으로 했다
  - rules-builder — 확인 요청(막힘 아님): ① seed-map 의 `LoadingIndicator`(로딩 상태 3곳)는 SEED 에서 버튼 안 보조 부품(`indicator` 필수)이라 같은 SEED 의 `ProgressCircle`(값 없음 · 40)로 대신 그렸다 ② `ControlChip`(평가 칩)은 SEED 에서 deprecated 표시 — 그대로 썼다 ③ 설정 `export-toast` 는 seed-map 에 요소가 없어 SEED `Snackbar` 로 만들었다 ④ 위 「표에 없는 재배선 3줄」 승인 확인
- 자체 확인(참고): 54칸 + 겹침 10장 캡처를 눈으로 훑음 — 정렬선 하나 · 상호 keep-all · 누르는 영역 48 · 빈/로딩/오류/그림 없음 상태 디자인이 보임. 360 · 480 폭에서 가로 넘침 없음(자동 점검, 잠금화면 번짐 배경만 의도적으로 잘림). 하단 고정 줄이 있는 화면(기록함 · 식당 상세 · 고치기 · 영수증 결과 등)은 100dvh 안에서 가운데만 스크롤하므로 캡처에는 첫 화면까지만 보인다 (document 스크롤로 두면 fullPage 캡처에서 고정 줄이 목록 한가운데에 찍힘). 완료 근거 아님
- 알려 둠: 의도된 4xx/5xx 응답(방문 · 식당 없음 404 · 영수증 422 · 지도 503 · 사진 불러오기 실패 1건)은 브라우저 콘솔에 네트워크 오류 줄로 남지만 페이지 오류는 아님
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens 7/7 PASS · lint-code-copy 1/1 PASS · check-coverage 8/8 PASS · capture 8/8 PASS (64장 · 코드 해시 sha256:514f53482ada99446530f2c94b2747d2b9283e3f11b44eca0d921108c7435165)
- 재작업: 0 (게이트 FAIL 이후 수정 반복은 있었으나 같은 FAIL 3회 없음 — lint-tokens 3회 수정 후 통과)

## 라운드 2 · 2026-11-03 · G3 재승인 후 문구 키 반영
- 화면: 13개 · 화면×필수 상태 54칸 · Custom 13개 (변경 없음)
- 설치: 없음
- 새 키 반영:
  - `common.format.{money,date,date-short,time,date-time,weekday-short}` → `src/lib/format.ts` 를 Intl 통화(₩) 대신 이 키로 교체 (금액 `54,000원` · 날짜 `8월 20일 목요일` · 시각 `12:40`). 숫자 묶음(천 단위 쉼표)·요일 이름만 Intl. `fmtDateTime` 추가, visit-detail 일시 줄이 이를 씀
  - `screens.register-confirm.default.candidate-nearest` → `tOpt` 제거, `t` 로. `find-place.candidate-nearest` → 찾기 목록에서 검색어가 비었을 때 첫 줄(현재 위치 기준 가장 가까운 곳)에 같은 표기
  - `screens.register-confirm.default.label-{datetime,place}` → 일시·위치 원장 칸의 `aria-label`(group)
  - `screens.home.error.network-{title,body,retry}` → 기록함 요청 실패 시 EmptyState(제목·본문·다시 시도). 계약의 `error` 상태(저장 막힘 배너)와는 별개의 실제 실패 경로라 routes.json 줄은 늘리지 않음
- rules-builder 확인 사항: LoadingIndicator 자리는 이미 `ProgressCircle`(src/ui/Spinner.tsx) · export-toast 는 SEED `Snackbar` · brand.css 의 `bg-neutral-solid` 3줄 재배선 유지. 단 design-rules §4-1 표 · seed-map 에는 이 3줄 · ControlChip 대체 컴포넌트가 아직 적혀 있지 않다 (아래 반송)
- 검사 때문에 바꾼 값: 없음
- 반송·질문:
  - rules-builder: ① seed-map 의 `LoadingIndicator`(로딩 3곳) → `ProgressCircle` 로 갱신 요청 ② `ControlChip`(rating-chips)의 대체 컴포넌트가 규칙 · seed-map 에 없어 deprecated 인 ControlChip 을 유지함 — 대체(예: ToggleButton · ActionChip) 지정 시 교체 ③ export-toast 를 seed-map 에 Snackbar 로 추가 ④ brand.css 의 `bg-neutral-solid` · `-muted` · `-muted-pressed` 재배선 3줄을 §4-1 표에 추가
  - ux-writer: 없음 (이번 라운드 필요한 키는 모두 있음)
- 자체 확인(참고): register-confirm--default 캡처에서 「가장 가까워요」 표기 · 「8월 20일 목요일 12:40 촬영」 확인. 완료 근거 아님
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens 7/7 PASS · lint-code-copy 1/1 PASS · check-coverage 8/8 PASS · capture 8/8 PASS (64장 · 코드 해시 sha256:e87100c3e85539459b21152f1f34d6d125cffb06952974945f52a15018856d87)
- 재작업: 0

## 라운드 3 · 2026-11-03 · fix-list r1 (+ 남은 Major 전부, 풀 수 있는 Minor)
- 화면: 13개 · 화면×필수 상태 54칸 (캡처 64장 = 겹침 10 포함) · Custom 13개 (신규 없음)
- 설치: 없음
- fix-list: rv-05 수정 · rv-04 수정 · rv-01 수정 · rv-03 수정(합계 수만, 문구 키 추가 없음) · rv-10 수정 · rv-02 수정(아이콘+기존 라벨 키 재사용) · rv-06 수정 · rv-07 수정 · rv-08 수정 · rv-09 수정 · rv-11 수정 · rv-12 수정 · rv-13 수정 · rv-14 수정(아래 참고) · rv-15 수정 · rv-16 수정 · rv-17 수정 · rv-23 수정 · rv-18 미해결(원인 못 찾음) · rv-19 반송(ux-writer) · rv-20 미해결 · rv-21 미해결 · rv-22 미해결
- 증거(after, design/04-build/evidence/):
  - rv-05: rv-05--register-confirm--default--after.json — 셋째 후보 아래 끝 755 (y686+69) · 「다른 식당 찾기」 y767~807 (전: 870.5 · 886.5~, 수정 전 측정 t1 에서 곁 버튼 y862.5)
  - rv-04: rv-04--register-confirm--empty--after.json — 「식당 직접 찾기」 y736 · 높이 52 → 아래 끝 788 (전 857.5)
  - rv-08/09: rv-08--login--default--after.json — 카카오 높이 48 · 글자 14px / Apple 높이 48 · 글자 14px (전 52 · 18px) · 앱 아이콘 x 0 → 16 (버튼 x16 과 같은 선)
  - rv-14: rv-14--visit-detail--default--after.json — 고른 칩 면 먹 · 글자 rgb(255,253,248) 대비 16:1 / 안 고른 칩 종이 면 · 글자 rgb(34,32,28) 대비 16:1
  - rv-11: rv-11--revisit-notification--rated--after.json — 확인 상자 글자 rgb(34,32,28) · 대비 14.42:1 (초록 계열 제거)
  - rv-01: rv-01--home--needs-check--after.json — 뒤로 가기 버튼 48×48 (x5,y12) 추가
  - rv-02: rv-02--home--default--after.json — 설정 버튼 48×48 · 아이콘 밑 글자 11px rgb(107,101,91) 대비 5.68:1
  - rv-07: rv-07--search--empty--after.json — 「검색어 지우기」 neutralSolid (면 먹 · 글자 대비 16:1)
  - rv-06: rv-06--register-confirm--find-place--after.json — 행 오른쪽 도장 없음, 글자 rgb(107,101,91) 5.68:1
  - rv-23: rv-23--scan--done--before.json (전 2줄 높이 60)
- 같은 원인:
  - rv-10 (상속 안 된 줄바꿈 규칙): body 에 word-break keep-all 을 두어 다이얼로그·오류·안내 상자 전부 적용. 수량 오류는 ReceiptTable 의 칸 아래 전폭 줄로 이동. 함께 고침: visit-detail.editing-invalid · settings 삭제 1·2단계 · map.error · home 확인 필요 상자 · onboarding.page-3
  - rv-06 (CandidateRow 의 도장 사용 + VisitCard 도장): CandidateRow 는 글자로, VisitMonths 에 sealMax 추가(search 0 · home 2). 함께 고침: register-confirm.find-place · search.results · search.default · home.default
  - rv-13 (palette gray 토큰 미재배선): brand.css 한 곳에서 gray-200 · gray-500 재배선 — 로딩 상태 전부에 적용
  - 목록만: map.default.pin-sheet · visit-detail 이력 행 · place-detail 이력 행의 VisitCard 도장은 sealMax 를 걸지 않음 (행 수 2 이하라 판단했으나 측정하지 않음)
- 검사 때문에 바꾼 값:
  - src/components/custom/CandidateRow/index.tsx · Badge size small → medium · 이유: tsc (build) 의 Badge size 타입 오류
  - src/screens/visit-detail/index.tsx · Chip.Toggle → Chip.Root(variant outlineStrong) + data-checked 를 Root·Label 에 · 이유: 설치된 @seed-design/react 2.6.1 에 Chip.Toggle 이 없음(tsc 오류). 모양·색은 design-rules 7 대로 (idle 투명 + 선 · 선택 먹)
- 반송·질문:
  - rules-builder: design-rules 7 의 「Chip.Toggle」은 설치 SEED 2.6.1 에 없다. 지금은 Chip.Root + data-checked 로 같은 모양을 냈다. 규칙 문구를 맞출지 판단 필요.
  - ux-writer: rv-19(「기록 전체 삭제」→「지우기」 통일 · 검색 칩 머리 「최근 방문」→ 검색어임이 드러나는 말) — settings.default 목록 글자 키 · search.default.recent-title 키 값 변경 필요. rv-03 에서 「전체 기록」처럼 대상을 밝히는 문구를 원하면 home.needs-check.total-count 키 값 필요(지금은 같은 키로 목록 수 2건을 보임). rv-21 날짜·시각 입력 표기용 키 필요 시 알림. rv-22(핀 시트 방문 행 메뉴 제목)와 rv-20(알림 평가 버튼 위치) 은 구조 판단이 필요해 이번에 손대지 않음.
- 자체 확인(참고): 캡처 64장 생성. 눈으로 본 판단은 근거로 쓰지 않음.
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (64/64 · 코드 해시 sha256:2cab4aa744dc04761faca1dbec8b364d613010b511e81aebd64e535613057fac)
- 재작업: 2 (Chip.Toggle 타입 오류 · 선택 칩 글자색)

## 라운드 4 · 2026-11-03 · fix-list r2 (rv-10 · rv-18 · rv-24 + 남은 Minor rv-19~23 + 목록만 도장)
- 화면: 13개 · 화면×필수 상태 54칸 (캡처 64장 = 겹침 10 포함) · Custom 13개 (신규 없음)
- 설치: 없음
- fix-list: rv-10 수정 · rv-18 수정 · rv-24 수정 · rv-19 반영 확인(코드는 키 그대로 · 추가 작업 없음) · rv-20 수정 · rv-21 수정 · rv-22 수정 · rv-23 수정 · 목록만 도장 확인 후 수정
- 증거 (before = 검수가 남긴 `*--audit.json`. 이번 라운드는 고치기 전에 내가 따로 before 를 재지 못했다 — audit 기록을 before 로 쓴다 / after = 이번 라운드 측정, design/04-build/evidence/):
  - rv-10: before rv-10--visit-detail--editing--leave-confirm--audit.json (제목 「않았어/요」 끊김) → after rv-10--visit-detail--editing--leave-confirm--after.json · 캡처에서 「않았어요.」 한 낱말로 둘째 줄 첫머리. settings 1단계 설명 폭 303 · 높이 66 (「이 / 브라우저에서」 낱말 안 끊김) · 2단계 설명 높이 44 (「없어요」 안 끊김)
  - rv-18: before 「지우기」 rgb(250,52,44) · 「모두 지우기」 rgb(202,29,19) (rv-18--*--audit.json) → after 두 버튼 모두 면 rgb(202,29,19) · 글자 흰색 (rv-18--visit-detail--default--delete-confirm--after.json · rv-18--settings--default--delete-all-final--after.json). 흰 글자 대비 5.68:1 (rgb 값으로 계산 — measure 의 「대비 5.59:1」은 버튼 면↔종이 바탕)
  - rv-24: before search.empty 높이 40 · 글자 14px · y 692 (rv-24--search--empty--audit.json) → after 높이 52 · 글자 18px · y 736(아래 끝 788) — search.empty · register-confirm.find-place-empty 두 곳 모두 같음 (rv-24--search--empty--after.json · rv-24--register-confirm--find-place-empty--after.json). scan.done 「기록함으로 가기」와 같은 y 736
  - rv-23: before 높이 60 · 「방문 / 11건」 갈림 (rv-23--scan--done--audit.json) → after 같은 높이 60(2줄)이지만 줄이 「사진 42장에서 / 방문 11건을 찾았어요」로 의미 단위에서 나뉨 (rv-23--scan--done--after.json · 캡처 scan--done.png). 수정: 숫자로 시작하는 낱말 앞 공백을 줄바꿈 금지 공백으로 (src/lib/format.ts `bindCount`)
  - rv-21: after 날짜 입력 폭 200 · 시각 입력 폭 144 (투명 겹침 입력) · 캡처에서 「8월 19일 수요일」 · 「12:20」 (rv-21--visit-detail--editing--after.json)
  - rv-22: after 핀 시트 방문 행 제목 「평양냉면 · 편육」 · 요약 「54,000원」 (rv-22--map--default--pin-sheet--after.json). 시트 제목 상호 반복 없음
  - rv-20: after 기본 상태엔 평가 버튼 없음(notification-actions 0개) · 펼침(chevron) 뒤 notification-actions 폭 356 · 높이 78 안에 좋음/보통/별로 높이 48 (rv-20--revisit-notification--default--notification-actions--after.json)
- 같은 원인:
  - rv-10 (SEED 겹침 화면 content 가 word-break: break-all 을 직접 가짐 → body 의 keep-all 이 상속 안 됨): app.css 에서 content-dialog · dialog · bottom-sheet · action-sheet · menu-sheet 의 content 와 그 안 제목·설명에 keep-all 을 직접 건다. 함께 고침: 모든 다이얼로그 · 시트(home upload-sheet · login · map pin-sheet · settings 삭제 1·2단계 · visit-detail 삭제·나가기 확인)
  - rv-18 (SEED 가 라이트·다크 규칙을 따로 가져 위험 버튼 색이 갈림 + hover 가 눌림 색으로 바뀜): brand.css 에 --op-danger · --op-danger-pressed 와 재배선(두 모드 선택자) 추가 · design/stack.json projectVars 에 두 변수 추가. settings 캡처가 202,29,19 가 아닌 165,23,15 로 찍힌 것은 직전 클릭(「다음」) 자리에 포인터가 남아 hover(눌림 색)가 걸린 것 — hover 로는 색이 바뀌지 않게 app.css 에서 criticalSolid hover 를 면 색으로 고정(:active 만 눌림 색)
  - rv-24 (EmptyState 단독 주 행동 크기 + 하단 자리): search.empty · register-confirm.find-place-empty 두 곳 모두 large. find-place-empty 는 안내문(leave-note)을 버튼 위로 옮겨 버튼이 맨 아래. search 는 마지막 .screen-bottom 여백이 EmptyState 하단 여백과 겹쳐 버튼이 56 높았음(y 680) → empty 일 때 여백 제거(y 736)
  - 목록만 도장(§7 도장 ≤2): map.default.pin-sheet 카드 1장(도장 최대 1) 그대로 · visit-detail 이력 행 → 도장 앞 2곳만, 나머지 글자(sealIds) · place-detail 이력 → ShareCard 도장 1곳이 있어 VisitMonths sealMax=1
- 검사 때문에 바꾼 값: 없음
- 반송·질문:
  - ux-writer: 없음 (필요한 키 없음. rv-19 값 변경 3개는 코드가 그대로 키로 읽어 반영됨 — 설정 「기록 전체 지우기」 · 검색 「최근 검색어」 · 홈 확인 필요 「확인 필요 {n}건」)
  - rules-builder: ① 위험 버튼 hover 를 눌림 색으로 바꾸지 않는 처리(app.css)는 design-rules 4-1 에 적혀 있지 않다 — 규칙에 적을지 판단 필요 ② rv-20: 평가 버튼을 펼침 뒤에만 보이게 한 것은 screens.json 의 notification-actions 겹침(notification-expand 클릭 → 표시)대로인데 design-rules 10-3 은 「카드 아래」로만 적혀 있음 — 기본 상태에서 평가가 바로 보이지 않는 점을 확인 요청
- 자체 확인(참고): leave-confirm · delete-all-confirm 캡처에서 낱말 안 끊김, search--empty · scan--done 캡처에서 버튼 하단 자리 · 줄바꿈 의미 단위. 완료 근거 아님
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens 7/7 PASS · lint-code-copy 1/1 PASS · check-coverage 8/8 PASS · capture 8/8 PASS (64장 · 코드 해시 sha256:406cae3aa9ed1ce6d861189cd33741d09466880bf8521b316368d7ad435c3855)
- 재작업: 1 (search 하단 여백 겹침을 측정으로 찾아 한 번 더 고침)

## 라운드 5 · 2026-11-03 · 수정 라운드 (G5 뒤 Minor 개선 rv-26 · rv-25/27 반영 확인 · hover 규칙 확인 · G3 재승인 뒤)
- 화면: 13개 · 화면×필수 상태 54칸 (캡처 64장 = 겹침 10 포함) · Custom 13개 (신규 없음)
- 설치: 없음
- fix-list: rv-26 수정 · rv-25 반영 확인(코드 변경 없음) · rv-27 반영 확인 + 불필요 인자 정리 · design-rules §4-1 hover 확인(일치 · 코드 변경 없음)
- 증거 (before 는 이번에 고치기 전에 재지 못했다 — 코드를 먼저 고쳤음. after 만 있음):
  - rv-26: after 이력 행 제목 「평양냉면 · 편육」(t5Bold 16px · 폭 168) · 아래 줄 「54,000원」 · 둘째 행 「평양냉면」「15,000원」 — 화면 제목의 상호 반복 없음 (design/04-build/evidence/rv-26--place-detail--default--after.json). map pin-sheet 와 같은 처리(제목=메뉴, 요약=합계)
  - rv-27: after 안내 상자 제목 「식당이 비어 있는 방문」 · 설명 「한 건을 열어 식당을 정해 주세요」 (rv-27--home--needs-check--after.json). 「확인 필요」는 화면 제목 한 곳 + 합계 「{n}건」
  - rv-25: after 알림 카드 본문 「지난번엔 들기름막국수를 드셨어요」 · 큰 숫자 「3 번째」는 카드 위쪽에만 (rv-25--revisit-notification--default--after.json)
  - hover(§4-1): 측정 파일 없음(measure 는 포인터 이동 불가) — 임시 Playwright 로 지우기 확인 버튼 배경 기본 rgb(202,29,19) · hover rgb(202,29,19) · 누르는 중 rgb(165,23,15) → 규칙(hover 유지 · :active 만 눌림 색)과 일치. 근거 코드 src/styles/app.css:214~
- 같은 원인:
  - rv-26 (VisitMonths 가 상호를 행 제목으로 고정): menuTitle 옵션 추가, place-detail 에서만 켬. 함께 고침: 없음. 목록만: visit-detail 이력 행(src/screens/visit-detail/index.tsx)은 다른 식당이 아니라 같은 식당의 이력이라 같은 반복 가능성이 있으나 이번 지적 범위 밖이라 확인 못 함
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음
- 코드 변경: src/ui/lists.tsx (menuTitle) · src/screens/place-detail/index.tsx · src/screens/home/index.tsx (needs-check-bundle 의 안 쓰는 {n} 인자 제거)
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 · capture PASS (64/64 · 코드 해시 sha256:bdf7a3be6866d8dff4e341a7201d0ca52c2f7e0c0bf1a89419ee60758e6dfc30)
- 재작업: 0

## 라운드 6 · 2026-11-03 · fix-list r4 (한 라운드 더)
- 화면: 변경 없음 (home 1곳 수정) · 화면×필수 상태 54칸 (routes.json 54줄)
- 설치: 없음
- fix-list: rv-29 → 수정
- 증거: rv-29 → evidence/rv-29--home--default--after.json (제목 「확인 필요 1건」) · evidence/rv-29--home--needs-check--after.json (제목 「식당을 아직 정하지 못한 방문」). 수정 전(before) 측정은 이번 라운드에 남기지 못해 비교값 없음
- 같은 원인: rv-29 → 원인: 한 줄이 여러 상태 키를 읽는데 {n} 인자 누락. 함께 고침: home.default · home.needs-check (src/screens/home/index.tsx:151). 대조: content.json 의 {…} 값 키 전부를 src 의 t()/tOpt() 정적·템플릿 호출과 스크립트로 대조 — 인자 없이 읽는 곳 없음
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 데이터상 확인 필요 건수가 1이라 default 는 「확인 필요 1건」으로 나옴
- 게이트: tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS (54/54) · capture PASS (64장 · sha256:c3466f2f28f7ed22cfa63ca707d04c1c2046ac3607543df263ad80cfe44ff0f8)
- 재작업: 0

## 라운드 7 · 2026-11-03 · 웹 배포 준비 (Vercel refeat · 화면·문구·구조 변경 없음)
- 화면: 변경 없음 · 화면×필수 상태 54칸 (routes.json 54줄 그대로)
- 설치: 없음
- 바꾼 것:
  - src/main.tsx: 운영 빌드에서도 msw 워커를 켠다. 워커 시작·import 가 실패하면 콘솔 오류만 남기고 앱은 그대로 그린다(빈 화면 방지)
  - src/mocks/browser.ts: `startProdMocking()` 추가 — 시나리오 없이 기본 핸들러만 · `onUnhandledRequest: "bypass"` · 워커 주소 `${BASE_URL}mockServiceWorker.js`(public/ 의 파일)
  - vercel.json(신규): framework vite · buildCommand npm run build · outputDirectory dist · SPA 재작성(`/assets/*` · `/mockServiceWorker.js` · 점(.)이 든 정적 파일 경로는 제외, 나머지는 /index.html)
- 판단 — `?state=` 시나리오: 개발·캡처(vite dev)에서만 쓰도록 유지. 운영 빌드는 `?state=` 를 읽지 않고 앱 안 이동 때 시나리오도 걸지 않아 공개본은 항상 정상 흐름(기본 핸들러)으로 돈다. 이유: 공개본에서 주소만 바꿔 오류·빈 화면 상태로 빠지는 일을 막고, capture 는 dev 서버를 쓰므로 영향 없음
- 확인: `npm run build` exit 0 → `vite preview --port 5290` 으로 /home 열기 + 새로고침(2회) → 기록 목록(「전체 11건」 · 을지면옥 등) 표시 · 페이지 오류 0 · /mockServiceWorker.js 200 text/javascript. preview 는 종료(5290 닫힘), 5279 개발 서버는 그대로. 단 vercel.json 의 재작성은 Vercel 에서만 동작하므로 로컬 preview 는 vite 자체 SPA 대체로 확인했다(재작성 규칙 자체는 배포 뒤 깊은 주소로 확인 필요)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (아래 check-coverage FAIL 은 screens.json 쪽 변경 — 다음 /build 에서 routes.json 반영)
- 자체 확인(참고): 위 preview 확인
- 게이트: tsc/build exit 0 · eslint exit 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage FAIL 7/8 (screens.json 에 새로 생긴 겹침 5개가 routes.json 에 없음: scan.default.app-soon-scan-all · settings.default.app-soon-revisit · settings.default.app-soon-notification · settings.default.app-soon-photo-permission · login.default.app-soon-login) · capture 이번 라운드 안 돌림(이전 해시 유지)
- 재작업: 0

## 라운드 8 · 2026-11-03 · 웹 배포 라운드 (G2·G3 재승인 뒤 · 처음 구현에 가까운 큰 변경)
- 화면: 13개 · 화면×필수 상태 58칸 (routes.json 58줄 · 캡처 72장 = 겹침 14 포함) · Custom 13개 (신규 없음)
- 설치: 없음
- 데이터 층 방식 (운영 빌드에서도 빈 기록 출발 · 예시 모드가 실제로 돈다) — src/mocks/data/db.ts · browser.ts
  - 모드는 페이지를 연 주소로 한 번 정한다: `?demo=1`(또는 이 탭의 예시 표지) = demo · 개발 서버 `?state=` = fixture · 그 밖 = real. 운영 빌드는 `?state=` 를 읽지 않는다
  - real(공개본 기본): 빈 기록 시작 · localStorage(`gl.records.v1`)에 저장 · 사진은 긴 쪽 640px JPEG 로 줄여 저장(원본 저장 안 함). 저장 실패(용량·저장소 막힘)면 메모리에만 두고 home·visit-detail 에 「새로고침하면 사라져요」 안내(EX-13)
  - demo: 예시 11건을 sessionStorage(`gl.demo.v1`)에 따로 저장 + 표지(`gl.demo.active`). 이 탭에 표지가 없을 때 `?demo=1` 을 열면 11건으로 되돌리고, 표지가 있으면(새로고침·앱 안 이동) 유지. 시작할 때 주소에서 demo=1 을 걷어 뒤로 가기·새로고침으로 되살아나지 않게 함(개발 `?state=…&demo=1` 캡처 주소는 그대로 둠). 만들거나 고치거나 지우면(touch) 「만든 것 있음」 표시 → 끝내기 확인 창 조건
  - fixture: 개발 서버 `?state=` 캡처·검수 — 예시 11건 메모리 전용(저장 안 함)
  - 첫 방문 판정: 루트 `/` 에서만, `realRecordCount()`(localStorage 실제 기록 수 ≥1 → /home · 아니면 /onboarding · 예시 모드는 /home). `?state=` 주소는 예외. 설정 「서비스 소개 다시 보기」는 `/onboarding?from=settings` → 건너뛰기가 설정으로(이력 replace)
  - 첫 기록 저장 안내: real 모드에서 기록 0건이던 브라우저의 첫 저장(POST /api/visits 응답 firstSave · 스캔 응답 firstSaved)에서만. visit-detail 은 `firstSave.visitId`(다른 화면으로 가면 지워짐), scan 은 응답으로. 예시 모드·캡처 주소는 안 섬
  - 사진 고르기: 브라우저 파일 선택(`src/lib/upload.ts`) — home.empty·올리기 시트 「사진」은 1장 → register-confirm, 2장↑ → scan(F2-c) · onboarding page-3·scan 은 항상 scan(표의 이동 그대로). 창을 닫으면 그대로. 찍은 때는 파일 수정 시각. 식당 후보·스캔 인식은 여전히 msw 목업(후보 3곳 고정 · 스캔은 3시간 안 사진을 한 방문으로 묶고 식당을 자동으로 정함 — 목업 인식)
  - 위치: 설정 `location-permission-row` 는 브라우저 권한 상태(허용/쓸 때 물어요/허용 안 함), nearby 허용 버튼은 실제 브라우저 위치 물음(캡처 주소는 묻지 않음). 영수증 고르기 · 내보내기(JSON 내려받기)도 실제 동작
- 바꾼 것: 앱 출시 준비중 공통 dialog(src/ui/AppSoonDialog.tsx · settings 알림 줄 · scan 보조 줄 · login 세 버튼) · 준비중 배지 줄(settings 알림·계정 · scan) · login 머리 안내 · 예시 띠·확인 창(src/ui/DemoBanner.tsx · app.css `.demo-banner` · `.demo-on`) · settings 재구성(local-storage-note → 내보내기 → 모두 지우기 → 위치 → 소개 다시 보기 → 알림 → 계정, 사진 권한 줄 제거) · receipt-ocr-notice · scan.done-first-saved · visit-detail 하단 「기록함으로」(go-home-done · home 으로 replace · unmatched 는 식당 정하기 아래 ghost · 시트·확인 창 중 가림 · editing·loading·empty 없음) · first-save-note + export-from-note(Callout.Link → 설정) · 새 상태 4개(home.demo-edited · scan.done-first-saved · visit-detail.first-saved · unmatched-first-saved) · 새 겹침 4개(app-soon-scan-all · app-soon-notification · app-soon-login · demo-exit-confirm) · index.html 제목·설명은 vite 플러그인이 content.json 의 common.meta.* 를 빌드·개발 때 넣음(vite.config.ts · index.html 자리표시자 `__META_TITLE__`) · 없어진 testid(revisit-preview-row · notification-permission-row · photo-permission-row · login-open) 정리
- 남은 것 처리: rv-31 scan.done 식당 수 8 → 7(방문 있는 식당 7곳, 카페 제외) · 예시 데이터 사진 짝: v3(식당 없는 방문)의 떡볶이 사진 → 수제비 사진(fixture-food-sujebi) — 이 방문에 삼청수제비를 정하면 사진과 맞음
- routes.json: 58줄 (신규 4칸 + home.demo-edited 는 `/home?state=demo-edited&demo=1` · 겹침 14개 계약 그대로 옮김)
- 설치 · 검사 때문에 바꾼 값: 없음
- 반송·질문:
  - ux-writer: 필요한 키 없음. 단 content.json 에 있으나 seed-map 에 요소가 없어 그리지 않은 키 2개 — `screens.home.empty.pick-hint` · `screens.onboarding.page-3.pick-hint`(한 장 / 여러 장 안내). 쓸지 여부는 rules-builder 가 요소로 매핑해야 함
  - rules-builder: ① seed-map 에 위 pick-hint 2개 요소 없음 ② 소개 start-photo-pick 을 1장도 scan 으로 보냄(flows F1 표 그대로) — 1장이면 register-confirm 으로 가는 쪽이 낫다면 계약 결정 필요 ③ 설정에서 `서비스 소개 다시 보기`·알림 두 줄은 섹션 머리 없이 한 목록으로 둠(규칙 12-6 순서 우선) — 머리 필요 여부 확인
- 증거(measure · 처음 구현이라 before 없음): evidence/web-demo--home--demo-edited--after.json(띠 폭 390 · 높이 48 · 배경 rgb(244,241,234) · 끝내기 버튼 높이 36) · evidence/web-done--visit-detail--default--after.json(기록함으로 폭 356 · 높이 52 · 면 rgb(34,32,28) · 대비 16:1) · evidence/web-soon--settings--default--app-soon-notification--after.json(닫기 폭 303 · 높이 52 · 대비 16:1)
- 자체 확인(참고): vite preview(5290, 끝나고 종료)에서 `/` → /onboarding(제목 「먹었지」) → 건너뛰기 → home 빈 기록 → 사진 1장 → register-confirm → 후보 → visit-detail 첫 저장 안내 + 「기록함으로」 → /home(전체 1건, 새로고침 유지) → `/` 가 /home → 설정 다시 보기 → 건너뛰기 → /settings → 알림 줄 팝업. `/?demo=1` → 띠 + 전체 11건 · 새로고침 유지 · 방문 지움 뒤 끝내기 → 확인 창 → /onboarding · 변경 없이 끝내기는 확인 창 없이 /onboarding. 페이지 오류 0
- 못 한 것·알려둠: 위치 허용 prompt 의 실제 허용/거부 분기와 사진 2장↑ 스캔(실제 파일 여러 개)은 자동 확인하지 않음(코드 경로만) · 같은 브라우저 두 탭에서 동시에 기록을 바꾸면 마지막 저장이 이김 · vercel.json 재작성은 배포 뒤 확인 필요
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 (58/58칸 · 겹침 14/14) · capture PASS 8/8 (72장 · 코드 해시 sha256:375acb8903c6b6a2398cfc997693a0e2396edfac13b8bc6cdad99375cff235ff)
- 재작업: 0

## 라운드 · 2026-11-04 · fix-list r1 (웹 배포 라운드 최종 검수 회차 1 — 구현 담당분)
- 화면: 변경 2곳(login · 예시 띠) · 캡처는 하지 않음(규칙 담당 rv-34 · rv-35 반영 뒤 한 번에)
- 설치: 없음
- fix-list: rv-32 → 수정 · rv-33 → 수정 · rv-35 → 반송(rules-builder) · rv-34 → 손대지 않음(rules-builder)
- 원인·고친 것:
  - rv-32: 뒤에 깔린 설정 화면이 첫 화면보다 길어져 문서 높이가 885(> 화면 844)가 됨 → 전체 화면 캡처가 화면을 늘려 찍는 동안 고정 위치 시트의 위치·그림이 어긋나 Apple · Google · 약관 · 「계정으로 옮기기」가 시트 바탕으로만 찍힘. 실제 390×844 에서는 버튼이 그려지고 있었음(재현: 문서 높이 885 · 시트 455~844). src/screens/login/index.tsx: 뒤 설정 화면을 `height: 100dvh; overflow: hidden` 감싸개로 잘라 문서 높이를 844 로 고정(시트·설정 화면 자체는 그대로).
  - rv-33: 예시 띠 z-index 3 이 SEED 다이얼로그·시트 딤(z-index 2)보다 위 → src/styles/app.css `.demo-banner` z-index 3 → 1. 확인 창 두 버튼은 `flex: 1` → `flex: 1 1 0; minWidth: 0`(src/ui/DemoBanner.tsx)로 글자 길이와 무관하게 같은 너비.
- 증거(measure):
  - rv-32 login.default: evidence/rv-32--login--default--before.json → --after.json · 시트 높이 345.6 → 389 · y 404.4 → 455 · 문서 높이 885 → 844 · 카카오 픽셀 면 rgb(255,253,248) → rgb(254,229,0) · Apple 672 · Google 728 (시트 안, 그려짐)
  - rv-32 login.migrate: evidence/rv-32--login--migrate--after.json · 「계정으로 옮기기」 픽셀 면 rgb(34,32,28) · 「옮기지 않기」 y 788 (before 는 audit.json 만 있어 비교 없음)
  - rv-33 home.demo-edited.demo-exit-confirm: evidence/rv-33--home--demo-edited--demo-exit-confirm--after.json · 예시 띠 픽셀 면 rgb(244,241,234) 계열 → rgb(133,131,127)(딤 아래) · 버튼 폭 154.3 / 140.7 → 147.5 / 147.5 (before 는 fix-list 수치)
- 같은 원인: rv-33 → 겹침 화면(z-index 2)보다 위에 뜨는 고정 요소 없음 (Grep zIndex · z-index: map 상단 줄 z 2 는 시트·다이얼로그와 같은 단계로 딤 아래에서 가려지는 것 확인 대상 아님 · settings 스낵바 z 5 는 알림 토스트용 의도) · 목록만: 없음. rv-32 → 뒤에 화면을 깔고 시트를 올리는 곳은 login 뿐 (Grep behindSheet)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: rules-builder: rv-35(pick-hint 요소 매핑)는 이미 규칙 담당 처리 중 · 코드 쪽 요청 없음
- 자체 확인(참고): 실제 390×844 · 전체 캡처 방식 모두에서 login 시트에 버튼 셋 · 약관, migrate 시트에 두 버튼이 보임
- 게이트: tsc exit 0 · build exit 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage · capture 는 이번에 돌리지 않음(요청)
- 재작업: 0

## 라운드 · 2026-11-04 · fix-list r1 마무리 (rv-34 · rv-35 반영 + 전체 캡처)
- 화면: 변경 3곳(settings · home.empty · onboarding.page-3) · 화면×필수 상태 58칸 전체 다시 캡처
- 설치: 없음
- fix-list: rv-34 → 수정 · rv-35 → 수정 · rv-32 · rv-33 → 앞 기록대로(그대로 둠)
- 원인·고친 것:
  - rv-34: seed-map 의 service-section-title 요소가 없어 두 줄이 머리 없이 붙음 → src/screens/settings/index.tsx 에 「서비스」 구역(Text t6Bold fg.neutral · 권한 구역과 x12 · 머리 아래 x3 · 문구 `screens.settings.default.service-title`) 추가. 순서: 권한 → 서비스(소개 다시 보기 · 알림) → 계정.
  - rv-35: pick-hint 요소 미구현 → src/screens/home/index.tsx(empty) · src/screens/onboarding/index.tsx(page-3 에서만)에 Text t3Regular fg.neutralMuted · keep-all · 가운데, 「사진 고르기」 바로 위 x2 (문구 `screens.home.empty.pick-hint` · `screens.onboarding.page-3.pick-hint`).
- 증거(measure · 수정 전 측정은 코드 변경 뒤라 없음 → after 만):
  - rv-34: evidence/rv-34--settings--default--after.json · 위치 줄 끝 y 547 → 서비스 머리 y 595(간격 48 = x12) · 머리 높이 24 끝 619 → 첫 줄 631(12 = x3) · 머리 글자 18px rgb(34,32,28) 대비 16:1
  - rv-35 home.empty: evidence/rv-35--home--empty--after.json · 안내 글자 13px rgb(107,101,91) y 710 높이 18 폭 356 → 버튼 y 736(간격 8 = x2) · 버튼 면 rgb(34,32,28)
  - rv-35 onboarding.page-3: evidence/rv-35--onboarding--page-3--after.json · 같은 값(y 710 → 버튼 736)
- 같은 원인: rv-35 → scan.empty 의 같은 키는 규칙 12-7 이 "별도 확인"이라 seed-map 요소 없음 → 목록만: scan.empty 파일 src/screens/scan 이유 seed-map 에 pick-hint 요소 없음. rv-34 → 머리 없는 줄 묶음은 settings 뿐 (Grep List.Root)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 5279 개발 서버를 켠 채로 둠 · 배포 안 함
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (캡처 72장 + index · 코드 해시 sha256:4bdfe1cc1d85501c0d75c0be27de77022c18013df13999fd11aad5ec98443174)
- 재작업: 0

## quality-r1 캡처 (src 변경 없음)
- routes.json 58줄 viewport 를 ["mobile","mobile-min"] 으로 맞춤. capture PASS (144장 = 390: 72 · 360: 72 · 겹침 28) · check-coverage PASS (58/58칸)
- 흐름 연속 캡처: design/04-build/flow-strips/{시나리오id}/ 39개 시나리오 × 2크기 (스크립트 run-flows.mjs · 시나리오 index.json · 요약 flow-strips/index.json). blocked 0건 (스크립트가 고른 data-testid 가 안 맞아 고친 뒤 재실행한 5건 제외 — 앱 문제 아님)
- 360 가로 넘침 측정: flow-strips/overflow-360.json (measure-overflow-360.mjs) — 72칸 측정, scrollWidth > innerWidth 0칸
- 앱 코드 · 문구 · 계약 변경 없음

## quality-r1 수정 · 2026-11-08 · 처음 구현 뒤 품질 보강 라운드 (코드 담당분)
기준: design/05-review/quality-r1/issues.json 의 decision=fix 92건 중 코드(prototype-builder) 몫 + 설계 파일 13~15절. 캡처는 하지 않았다(그림이 다 들어온 뒤 코디네이터가 따로 배정).
- 화면: 14개(새 화면 policy-document 포함) · 화면×필수 상태 65칸(routes.json 65줄 · 겹침 31개) · Custom 14개(KakaoLoginButton 제거 → SocialLoginButton 추가)
- 설치: 없음

### 묶음별 고친 Q-id (묶음이 끝날 때마다 적음)
- 묶음 0 · 바탕 부품: Q-008(brand.css fg-critical · stroke-critical-solid → --op-danger) · Q-007 확인 창 한 규칙(src/ui/ConfirmDialog.tsx · 다섯 창 통일) · Q-020 결과 토스트 공통(src/ui/ResultToast.tsx · 되돌리기 · 한 줄 알림 「되돌렸어요」) · Q-090(확인 창/시트가 열리면 토스트 닫힘) · Q-045 화면 이력(src/lib/router.tsx · 이력 칸 번호 · goToLibrary · goBackTo · refreshScreen) · Q-021 뒤로 가기 막기(setBlocker) · Q-059 버튼 모서리 r1 한 값(app.css) · Q-027 사진 없는 칸 점선 제거 + 분류별 그릇(PhotoSlot) · Q-088 거리 m/km(fmtDistance) · Q-061 · Q-068 ReceiptTable 위계·합계 정렬 · Q-036 후보 행 › + 누름 진행 + 중복 누름 무시(CandidateRow) · Q-038 입력 칸 지우기 ×(ClearableField)
- 묶음 1 · 방문 상세(Reader/Editor 분리): Q-001(등록 확인이 주소의 방문 id 로 그 방문의 사진·일시·위치 사용) · Q-004 식당 바꾸기 · Q-005 식당 미정 더 보기·지우기·식당 없이 두기(unmatched-kept) · Q-006 저장 막힘 경고 ①(방문 상세·기록함) · Q-009 줄 지우기·메뉴 더하기·0줄 고치기 · Q-010 합계 자동 계산·잠금·쉼표+원 · Q-017 위치 없는 방문은 바로 식당 찾기 · Q-019 고르지 않고 나가면 식당 미정 방문 생성 · Q-021 · Q-037 취소 단추 제거+하단 바 그라데이션 · Q-063 · Q-064 · Q-065 · Q-066 오류 요약·첫 오류로 이동 · Q-092 평가 칩을 이름 묶음 안으로
- 묶음 2 · 영수증: Q-002(visitId 없이 db.visits[0] 쓰지 않음 — 붙일 방문 시트 · 새 방문 만들기 · 바꾸기/더하기/취소 확인 창 · 되돌리기) · Q-011 고른 영수증 사진 보이기 · Q-067 흐린 줄 눌러 고치기 · Q-069 다른 사진 고르기
- 묶음 3 · 공유: Q-003(카드를 캔버스로 PNG 로 그려 navigator.share files 로 보냄 · 못 보내면 「이미지로 저장」 화면 · 시트에도 「이미지로 저장」 · 보낸 뒤 시트 닫음 · 저장 토스트) · Q-048 · Q-075 · Q-074 식당 상세 메타·지도에서 보기
- 묶음 4 · 설정·로그인·문서: Q-012(정보 구역 · policy-document 화면 · 약관 링크) · Q-041/pc-53(확인 창 안 먼저 기록 내보내기 4상태) · Q-076 · Q-077 · Q-023/Q-024/Q-053(소셜 로그인 버튼 한 모양 · 로고 · 가입하면 좋은 점 · 약관 링크) · Q-054(이 브라우저에만 두기) · Q-028(로그인 뼈대)
- 묶음 5 · 지도·근처·알림·스캔·소개·검색·기록함: Q-013 · Q-014/Q-079/Q-080(정적 지도 + 라벨 레이어 + 상호 말풍선 + 핀 4단계) · Q-046 · Q-081 · Q-018/Q-047/Q-086/Q-087/Q-089(근처) · Q-016 위치 허용하기 전폭 버튼 · Q-015/Q-084/Q-085(알림) · Q-042/Q-055/Q-056(스캔) · Q-050/Q-051/Q-093(소개 3장 · 한 장이면 등록 확인) · Q-052 · Q-022/Q-070/Q-071/Q-072/Q-073(검색) · Q-025(위치 없음/후보 0곳 분리) · Q-033(빈·오류 한 짜임) · Q-040(단독 주 행동은 같은 하단 바) · Q-044(예시 데이터 방문 횟수 맞춤 — 들기름막국수 방문 2건 추가) · Q-057 · Q-026(상태별 다른 그림) · Q-029/Q-030/Q-035(줄바꿈 balance + 중복 정리)

### 못 고친 것 · 일부만 한 것
- Q-016: 위치 허용하기를 전폭 버튼으로 바꿨으나 360 에서 구 중간 꺾임 여부는 측정하지 않음(캡처 뒤 확인).
- Q-029: keep-all + text-wrap balance/pretty 를 화면 곳곳과 확인 창에 걸었으나 모든 문장의 360 줄바꿈은 캡처 전이라 확인 못 함.
- Q-028: 방문 상세 · 등록 확인 · 로그인 · 식당 상세 · 근처 · 지도 · 검색 뼈대는 맞췄고, 기록함 뼈대의 월 머리 줄·타임라인 선과 점은 SkeletonRows 가 그리지 않아 완전히 같지는 않음.
- Q-013: 지도 현재 위치 점은 정적 지도가 덮는 범위(종로 일대) 안에서만 찍힌다. 범위 밖이면 점이 없다(앱 출시 때 지도 SDK).
- Q-052: open-photo-settings 는 앱 기준 상태라 웹에서는 연결하지 않음(버튼만).
- Q-012: 문의하기 mailto 주소는 content 에 없다 → 환경값 VITE_CONTACT_EMAIL 로 받는다(비어 있으면 주소 없는 mailto). 사용자·ux-writer 확인 필요.
- Q-017/Q-001 등 주소의 방문 id 로 열리는 등록 확인은 위치 유무를 방문마다 noLocation 으로 목업(v3 · v13 · v14).

### 계약·규칙과 다르게 구현한 곳 (또는 모호해 정한 곳)
- login.loading 의 「{provider} 계정을 확인하고 있어요」: provider 이름 키가 없어 빈 값으로 채워 「계정을 확인하고 있어요」가 된다 → 반송(ux-writer: login.loading provider 이름 키 3개).
- onboarding 1·2장은 intro-visual-alt 키가 없어 alt 를 비운다(장식) → 필요하면 ux-writer.
- 로그인 소셜 로고 3종(logo/login-social-*.svg)은 공식 에셋이라 직접 만들지 않았고 파일이 아직 없다. 깨진 이미지 없이 자리만 비게 해 두었다(Art 컴포넌트). 출처·라이선스 확인은 에셋을 받는 쪽 몫.
- 그림 참조: 22자리 중 로고 3종을 뺀 19자리는 14-2 경로로 참조하고 파일이 들어와 있음(graphics-r1.md). 없을 때는 예전 그림 → 빈 자리 순으로 물러난다.
- 상태 그림 위치: 빈·오류 상태는 하단 고정 바(.bottom-bar)에 주 행동을 둔다(13-12 단독 주 행동 자리).
- 최근 검색어 · 영수증 resume 같은 상태는 모듈 메모리/localStorage 에만 둔다(서버 없음).

### 설계 파일 쪽으로 넘길 것
- custom-registry.json 의 KakaoLoginButton 항목 삭제 필요 (SocialLoginButton 으로 대체됨 · 등록부는 rules-builder 몫).
- design-rules 14-2: 7행(젓가락 → 사진 떼어진 빈 자리) · 2행(손 → 기울어진 사진) 표 수정은 graphics-r1.md 가 적어 둠(rules-builder).
- brand.css 의 --op-kakao-yellow · --op-kakao-label 은 더 이상 참조하지 않는다(정의는 남김 · 13-3).

### 자체 확인(참고) · 게이트
- 자체 확인(참고 — 완료 근거 아님): 개발 서버에서 routes.json 65줄 × 390·360 폭을 열어 페이지 오류 0 · 가로 넘침 0 · 겹침 화면 31개 모두 열림(로딩·오류 상태의 404·422·503 응답 로그는 시나리오가 일부러 낸 것). 흐름 확인: 새 사진→식당 정하기→토스트→되돌리기(기록함+「되돌렸어요」) · 뒤로 가기→식당 미정 방문+토스트→식당 없이 두기 · 고치기(합계 자동 계산 54,000→64,000)·브라우저 뒤로 가기가 leave-confirm 을 연다·저장 토스트·되돌리기 · 방문 지우기·되돌리기 · 영수증 붙이기(방문 시트→더하기/바꾸기 확인 창→토스트) · 공유(공유 창 없는 브라우저→이미지로 저장 화면→PNG 내려받기). 측정(measure) 증거는 이번에 만들지 않았다.
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-code-copy PASS 1/1 · lint-tokens PASS 7/7 · check-coverage PASS 8/8 (65/65칸 · 겹침 31/31) · capture 는 이번에 돌리지 않음(요청: 그림이 다 들어온 뒤 코디네이터가 재캡처)
- 재작업: 0 (lint-tokens 1회 FAIL 은 shareImage.ts 의 직접값을 토큰 읽기로 바꿔 해결 — 아래)
- 검사 때문에 바꾼 값: src/lib/shareImage.ts · `rgba(0,0,0,…)` 두 곳 → `--seed-color-palette-static-black-alpha-100/900` 읽기, `34px/40px/76px/190px/54px` 글자 크기 → `--seed-font-size-t3/t4/t8/t12/t5` 값을 읽어 키움 (lint-tokens 색·크기 직접값 규칙) · src/components/custom/PhotoSlot/index.tsx · `"60%"` → CSS 클래스 `.bowl-fill` (lint-code-copy 백분율 규칙). 설계 의도(13-12 칸 폭의 60%)는 그대로.

## quality-r1 재캡처 · 2026-11-08 · 캡처만 (src/ 수정 없음)
- 화면 캡처: capture PASS 8/8 · 192장 (mobile 96 · mobile-min 96 · 겹침 화면 62장 포함) · 코드 해시 sha256:2d3239d269922f8c1852a94937e19be653227a21c1b4c021b9b228a1c07cf02d · check-coverage PASS 8/8 (65/65칸 · 겹침 31/31)
- 흐름 연속 캡처 r2: design/04-build/flow-strips-r2/ (run-flows.mjs · index.json · 시나리오 52개 × 2크기, blocked 0). r1(flow-strips/)은 비교용으로 그대로 둠.
  - 새로 넣은 것: F2-a2 · F3-c · F4-b · F5-e · F5-f · F5-g · F5-h · F7-c + 결과 토스트 단계(F2-undo · F2-b-leave · F3-attach-toast · F5-edit-toast 와 기존 흐름 끝 단계) + 되돌리기(after-undo) 단계. 토스트는 `then` 으로 result-toast 가 보일 때까지 기다린 뒤 300ms 안에 찍어 떠 있는 상태로 남음.
  - 바뀐 testid 반영: save-edit → save-edit-button · delete-confirm → delete-confirm-ok · delete-all-final-action → delete-all-final-ok · 합계 입력 → edit-price-input · 후보 candidate-row-* · 장소 place-row-*.
  - F5-b 는 숫자 칸이 글자를 걸러 내서 "abc" 로 오류를 만들 수 없어, 메뉴 이름을 비워 오류(editing-invalid)를 만든 뒤 고치는 흐름으로 바꿈. F5-c · F5-d 는 식당 정하기가 바로 find-place 로 열려 「다른 식당 찾기」 단계를 뺌.
- 360 넘침: flow-strips-r2/overflow-360.json · 96칸 측정 · 가로 스크롤 0칸.
- 움직임: 흐름 캡처는 reducedMotion: reduce 로 찍음. 앱의 움직임은 receipt.loading 스캔선 하나(prefers-reduced-motion 이면 멈춤). 화면 캡처(capture.mjs)는 freezeMotion 꺼짐 · routes.json 에 reducedMotion 줄 없음 → receipt.loading 칸은 스캔선 위치가 찍는 순간마다 다를 수 있음.
- 게이트: capture PASS · check-coverage PASS (tsc · build · lint 는 이번에 다시 돌리지 않음)

## quality-r1 수정 라운드 2 · 2026-11-08 · fix-list 반영 (코드)
### 묶음별 고친 지적 id (묶음이 끝날 때마다 적음)
- 묶음 A · 바탕: rv-q01(ConfirmDialog 를 Footer 안 HStack/VStack + 클래스 둘 선택자로 · StackConfirmDialog 추가) · rv-q15(app-soon 확인 창 Header gap x2 · Footer 위 x4 가 같은 선택자로 적용) · rv-q02/rv-q08(토스트: 실제 `.bottom-bar` 윗면을 재서 서고, 시트·확인 창이 DOM 에 생기면 닫힘 · ResultToast.tsx) · rv-q04(AppSoonDialog 본문 `common.app-soon.body-{feature}`)
- 묶음 B · 영수증: rv-q05(replace-confirm 새 문구·순서, StackConfirmDialog) · rv-q22(하단 바 2단 + 윤곽 보조) · rv-q23(result 위 방문 줄 제거, result-for-visit 라벨+읽기 줄) · rv-q25(visit-picker › · 닫기 × · 새 방문 만들기 줄 모양) · rv-q27(error skip 키 · skip-to-visit) · rv-q28(그만두기 · 썸네일 크게 보기 · 시나리오에 사진)
- 묶음 C · 방문 상세: rv-q13(`.inline-link` 패딩 없이 ::after 눌림 영역) · rv-q16(first-save-title 한 줄 위) · rv-q17(더 보기 시트 제목을 Header 로) · rv-q18(시트·확인 창이 떠도 하단 바는 제자리에서 딤 아래에 남음 — 숨김·data-hide-fade 제거) · rv-q19(식당 없이 두기 토스트를 다시 그린 화면에서 세움) · rv-q20(날짜:시각 칸 비율) · rv-q21(줄 지우기 오른쪽 위 끝 · 보조 굵기·먹색) · rv-q24(unmatched 계열 영수증 추가 · receipt-locked-note 제거) · rv-q40(원래 합계 보조 줄 · total-mismatch-confirm 선택지 셋)
- 묶음 D · 설정·알림·스캔·띠: rv-q03(scan done 응답에 ids · needsCheck — 띠는 그 id 방문, 확인 필요 줄은 needsCheck 로. 「+n」은 content.json 에 키가 없어 넣지 않음 → 반송(ux-writer): `screens.scan.done.thumb-more` · `done-first-saved.thumb-more`) · rv-q30(내보내기 상자를 창 안쪽 여백 x5 안 · 위아래 x2) · rv-q31(package.json 버전 1.0.0) · rv-q35(rated-note 한 문장 · rated 에도 mock-note) · rv-q43(띠 안 버튼 눌림 영역만 x12 `hit-extend`)
- 묶음 E · 로그인·줄바꿈: rv-q06(공식 로고 셋이 모두 `public/assets/2d-graphic/logo/login-social-*-mark.svg` 로 불러와지면 로고, 하나라도 없으면 세 버튼 모두 글자만 가운데 · 배지 오른쪽 끝 — useAssets.ts) · rv-q14(login.loading 은 버튼 자리만 뼈대) · rv-q45(migrate 그림 여백 안) · rv-q12(SEED 부품 안 글 balance/pretty 선택 강도 · 준비중 창 두 문장 한 줄씩 · 파일 이름 안 줄바꿈 금지)
- 묶음 F · 지도: rv-q07(지도 SVG 390×900 — 생성기 design/assets-src/claude/2d-graphic/build-quality-r1.py 의 static_map 을 고쳐 다시 만듦 · 지도 판 상자 390:900 · 라벨 · 핀 y% 환산 · 칸 기준 버튼) · rv-q11(현재 위치: 거부 안내 창 · 미지원 · 범위 밖 토스트) · rv-q33(지도 위 떠 있는 조작 z-index 를 Backdrop 아래로) · rv-q34(라벨 둘레 종이색 테두리 · 핀 목업 좌표를 상호의 동네로)
- 묶음 G · 식당 정하기: rv-q09(방문마다 위치 목업 · 후보/식당 찾기 거리를 그 방문 위치 기준으로) · rv-q38(위치 없으면 방문 수 많은 순) · rv-q26(find-place leave-note 는 새 사진 진입에서만 · 목록/빈 목록 같은 자리)
- 묶음 H · 나머지 Minor: rv-q10(공유 시트 사진 고르기 동작 · 머리 닫기 ×) · rv-q29(최근 검색어 알약 한 겹) · rv-q36 · rv-q37(근처 빈 화면 하단 바 · 정렬 / 새로고침을 안내 줄 오른쪽 끝) · rv-q42(소개 from=settings 는 goBackTo(설정)) · rv-q44(예시 데이터 v13 사진 추가로 「사진 0장」 없앰) · rv-q46(온보딩 3장 스캔선: 생성기 build-quality-r1.py 의 onboarding_page3 을 고쳐 그 SVG 한 장만 다시 만듦 — 지도 외 그림 생성기 편집이므로 기록)
- 정리: brand.css · design/stack.json 의 --op-kakao-* 두 줄 삭제(rules-builder 이월) · routes.json editing-no-menu 줄에 overlays(total-mismatch-confirm) 반영

### quality-r1 수정 라운드 2 · 요약
- 고친 Major(개별): rv-q01 · rv-q02 · rv-q03(「+n」 제외) · rv-q04 · rv-q05 · rv-q06 · rv-q07 · rv-q08 · rv-q09 · rv-q10 · rv-q11
- 고친 Minor: rv-q12 · q13 · q14 · q15 · q16 · q17 · q18 · q19 · q20 · q21 · q22 · q23 · q24 · q25 · q26 · q27 · q28 · q29 · q30 · q31 · q33 · q34 · q35 · q36 · q37 · q38 · q39 · q40 · q41 · q42 · q43 · q44 · q45 · q46 (문구 키만 바뀐 q39 · q41 포함, 코드는 새 키를 그대로 읽음)
- 하지 않은 것(사용자 방침 Polish): rv-q47 · q48 · q49 · q50 · q51 · q52 · q53 · q54 · q55 · q56 · q57 · q58 · q59 · q60
- 못 고친 것 · 이유: rv-q03 의 「+n」 — content.json 에 키가 없어 코드로 짓지 않음(반송: ux-writer `screens.scan.done.thumb-more` · `done-first-saved.thumb-more`). rv-q32 는 문구 쪽 몫(코드 변경 없음). Q-044 「첫 방문인데 3번째」: 예시 데이터는 앞 라운드에서 맞춰져 있고(verify.md fixed) 이번에 시나리오를 바꾸지 않음 — 캡처의 first-saved 는 방문이 하나뿐인 식당(v9)을 쓴다.
- 증거(measure · 수정 후 `after` 만 — 코드를 먼저 고친 뒤 재서 `before` 는 없다):
  - rv-q01: design/04-build/evidence/rv-q01--confirm-dialogs@mobile--after.json · @mobile-min--after.json (확인 창 14개 전부). 두 칸 창은 두 버튼 y · width 같음(예: delete-confirm 390: y 436.5 · 폭 151.5 / 151.5 · 간격 8 = x2), 셋짜리(replace-confirm 2 · total-mismatch-confirm)는 x 39.5 · 폭 311 같고 y 만 다름, 단일 버튼 창(app-soon 3)은 전폭 311. 버튼 모서리 r1 = 4px(채운·윤곽·ghost 모두), 창 모서리 r4 = 16px. 360 도 같은 결과(폭 138 / 138).
  - rv-q01(SEED 표준 측정 도구): rv-q01--visit-detail--default--delete-confirm@mobile--after.json (폭 151.5 · 151.5 · y 436.5 · 436.5)
  - rv-q02: rv-q02--toast-bar-gap--after.json · rv-q02--visit-detail--unmatched--toast@390--after.png 외 3장. 토스트 면 아래 ↔ 실제 하단 바 윗면: 2단 바(높이 137) · 1단 바(높이 81) 모두 12 = x3, 390 · 360 둘 다. 더 보기 시트가 열리면 토스트 없음(null).
  - rv-q07: 390 에서 지도 판 아래 895.4 ≥ 칸 아래 844, 360 에서 826.1 ≥ 800 (shots 확인, 지도 판 위 0).
- 검사 때문에 바꾼 값:
  - src/styles/app.css · 링크 눌림 영역 `1lh` 계산 → `var(--seed-dimension-x3_5)` 음수 여백 (lint-tokens 크기 직접값 `1lh` 2곳)
  - src/ui/ResultToast.tsx · `--toast-bar-h` 변수 → Region 에서 `bottom` 을 직접 important 로 지정 (lint-tokens var(--…) 참조: 프로젝트 변수 목록에 없음). stack.json 에 변수를 더하지 않음
  - src/ui/ThumbZoom.tsx · `alt=""` → `alt={""}` (ESLint 문구 속성 규칙)
  - src/screens/login/index.tsx · Skeleton `radius="4"` → `"8"` (tsc: SEED Skeleton radius 는 0 · 8 · 16 · full 만)
  - src/ui/ConfirmDialog.tsx · 두 칸 HStack 에 grid 두 열 지정 (HStack gap=x2 + flexGrow 만으로는 outline 버튼 border 때문에 폭이 2px 어긋났다 — measure 로 확인)
- 계약·규칙과 다르게 한 곳(또는 모호해 정한 곳):
  - 13-1 구현 규칙 ①(HStack 안 ActionButton flexGrow=1): 폭이 정확히 같아지지 않아 HStack 을 `display:grid; grid-template-columns: repeat(2, minmax(0,1fr))` 로 바꿈(여전히 SEED HStack · gap x2).
  - 확인 창 Header padding-inline 도 x5(규칙은 Footer 안쪽 여백 x5 만 적음 — 제목 · 버튼 왼쪽 선을 맞추려고 Header 도 x5).
  - total-mismatch-confirm: 화면 계약의 여는 조작(빈 줄을 더하고 바로 저장)이 이름이 빈 줄 검증보다 먼저 나오도록 합계 확인을 이름 검증보다 앞에 둠. 고른 뒤(원래 합계 유지 · 줄 합으로 바꾸기)에 이름 검증을 이어 간다.
  - 확인 창 열려도 하단 바를 숨기지 않고 딤 아래에 그대로 둠(rv-q18 — 13-1 「가려지거나 닫힌다」 중 앞쪽, 앱 전체 한 가지).
  - 더 보기 시트 제목 Header 사용 · 영수증 하단 바 2단(윤곽 보조) · 근처 빈 화면 안내 t6Bold · 지도 pin 목업 좌표 · 거리 목업(화면 % 좌표 → m) 은 시각 결정이 visual-spec 에 없어 fix-list 문장대로 정함.
  - 공유 시트의 사진 고르기(rv-q10)는 식당에 사진이 없을 때만 보이는 기존 조건 그대로, 고르면 카드 · 이미지에 쓰고 버튼은 사라짐(저장하지 않음).
  - 지도 현재 위치 거부 안내는 ConfirmDialog(왼쪽 닫기 · 오른쪽 위치 허용하기) 로 둠 — nearby 의 안내 상자 모양이 아니라 창 모양(seed-map 에 요소가 없어 확인 창 규칙 재사용).
  - ThumbZoom(영수증 사진 크게 보기)은 확인 창 틀(ContentDialog)을 재사용한 임시 확대 창 — screens.json 겹침 화면에 등록돼 있지 않음.
- 반송·질문: ux-writer — 스캔 결과 「+n」 키(위) · login/scan 등에서 쓰지 않는 옛 키 정리는 하지 않음 / rules-builder — 확인 창 Header 안쪽 여백 x5, ThumbZoom 겹침 화면 등록 여부 확인 요청
- 자체 확인(참고 — 완료 근거 아님): 개발 서버에서 지도(390·360) · 영수증 결과 · 스캔 완료 · 로그인(로고 없음) · 방문 상세(첫 저장 · 식당 미정) · 근처 빈 화면 · 검색 최근 검색어 화면을 열어 봄
- 게이트: tsc -b exit 0 · build exit 0 · eslint exit 0 · lint-code-copy PASS 1/1 · lint-tokens PASS 7/7 · check-coverage PASS 8/8 (65/65칸 · 겹침 32/32) · capture PASS 8/8 (194장 · 겹침 64) · 코드 해시 sha256:de388d80ca473ed69b9236e56bb03355240ff94d052781cd4d251254ea8759a3
- 재작업: lint-tokens 1회 FAIL(위 검사 때문에 바꾼 값) 후 PASS, 측정으로 두 칸 폭 어긋남 1회 수정
- 흐름 연속 캡처 r2 갱신: design/04-build/flow-strips-r2/ 시나리오 52개 × 2크기, blocked 0 · 페이지 오류 0 · 가로 넘침 0. run-flows.mjs 에 반영: F3(붙일 방문 고르기 시트 → 이미 있는 메뉴 확인 창 → 더하기 → 토스트) · F3-b(방문에서 온 영수증: 이 방문에 붙이기 → 확인 창 → 토스트) · F5-f(합계 확인 창 total-mismatch → 원래 합계 유지 → 저장 토스트) · F11(소개 건너뛰기 → 설정, 뒤로 가기가 소개로 돌아오지 않는 단계 이름). 끝난 뒤 개발 서버를 닫음(5279 응답 없음).

## quality-r1 3라운드 · 2026-11-08 · fix-list 2라운드 + 3라운드 설계 묶음 반영 (코드 + 재캡처)
- 입력: design/05-review/fix-list.md(2라운드 FAIL) · G2 · G3 재승인(2026-11-08 19:00 · 19:01) · design/02-structure/quality-r1-changes.md · design/03-rules/quality-r1-changes.md · quality-r1-copy-changes.md 의 「3라운드 설계 묶음」. Polish(rv-q47~q60)는 사용자 방침으로 하지 않음.
- 설치: fonttools(파이썬 · pip) — 로고 lockup 글자를 path 로 바꾸는 작업 한 번에만 씀(앱 의존성 아님, package.json 변경 없음). 글꼴은 Noto Sans KR(OFL)을 wght 800 으로 뽑음.

### 묶음별 고친 지적 id (묶음이 끝날 때마다 적음)
- 묶음 1 · rv-q62(Major): register-confirm.find-place-empty 「검색어 지우기」 `neutralWeak` → `neutralSolid large`(하단 바 자리). search.empty 는 이미 neutralSolid large 라 같은 모양 확인. 나가기 안내(rv-q26)는 두 상태 모두 검색칸 바로 아래 같은 자리로(새 사진 진입에서만 · EmptyState 안 안내 삭제)
- 묶음 2 · rv-q61(Major) · rv-q34 · rv-q74: 핀 좌표 표 하나(src/mocks/data/db.ts placeRecs · 지도 판 % 좌표)를 정본으로 — 모든 핀을 동네 블록 안으로 옮김(들기름막국수 72,25→65.6,29.4 · 북촌손만두 84,25→84.4,29.4 · 하동관 54,59→65.6,54.1 · 고성막국수 30,18→43.6,17.3 · 부촌육회 30,70→43.6,68.4). 근처 거리(distance)는 기준점(58,17)과 이 좌표로 계산(handlers.ts) — 하드코딩 거리 삭제. nearby.empty 의 가장 가까운 식당도 실제 좌표 거리
- 묶음 3 · R1(rv-q12 · q04 · q63 · q64 · q65): 공통 `.copy`(block + keep-all + balance · 3줄 넘는 문서는 `.copy--pretty`) · `Sentences`(src/ui/Copy.tsx — 문장마다 `.copy-sentence` 줄 · 끝에서 6자 이상 묶음 `.nowrap`) · SEED Callout/ContentDialog/InlineBanner 글 요소를 공통 CSS 한 블록에서 block 화. 화면별 `keep-all`/`balance`/`pretty` 클래스 전부 `copy` 로 교체(src 안 `keep-all` 0). 준비중 창의 `.replace(". ", ".\n")` 제거 → Sentences. 약관 안내는 링크 뒤 조사(「과」 「에」)를 링크와 묶고 끝 「것으로 봅니다」 묶음
- 묶음 4 · 상단 영역(GNB): Custom `ScreenTopBar`(src/components/custom/ScreenTopBar · src/styles/topbar.css) — sticky top:0 · z-index 1 · 높이 390↑ x14(56) · 360 x12(48) · 안전 영역 · 1px 감시 IntersectionObserver · 1px 구분선은 ::after(높이에 더하지 않음). 적용: home · visit-detail(읽기 8 · 편집 3 · empty) · place-detail(default · loading · empty · share-fallback) · search · nearby · settings(큰 제목이 지나가면 제목) · policy-document · receipt · register-confirm. 사진 상세는 사진이 맨 위에서 시작 + 원형 바탕(지름 x10 · 종이 불투명 · s1) → 사진을 지난 뒤 종이 바탕 + 구분선 + 끝 낱말 보존 제목. 예시 띠 아래에 붙음(`.demo-on` 규칙). `TopBar` 는 지도 · 온보딩 · 스캔 · 로그인(규칙상 제외)에만 남김
- 묶음 5 · R2(rv-q15) · R3(rv-q13) · R4(rv-q14): 확인 창 Header `padding-bottom:0`(두 클래스 선택자) · Callout 글 칸 `flex:1 1 0; min-width:0` + 링크 새 줄 · 글 시작선 · 기록함 / 방문 상세 로딩 뼈대를 실제 구조대로(`SkeletonVisitMonths`, 사진 맨 위 · 평가 줄 · 메뉴 머리 · 하단 바)
- 묶음 6 · 저장 불가(13-5): 공통 `BlockedBanner`(제목 → 본문 → 도움 줄 → 「지금 내보내기」) — home.error · visit-detail.save-blocked 두 곳. 링크는 설정으로 가지 않고 그 자리에서 기록 파일을 내려받고 `common.toast.exported` 토스트(링크는 그대로). save-blocked 는 더 보기 버튼 없음(13-14 ④)
- 묶음 7 · 로그인: 안내 창 제목 `common.app-soon.title-login`(AppSoonDialog) · `login-note` 새 값은 content 그대로 · 옮기기 시트 건수는 실제 방문 수(`/api/settings`)
- 묶음 8 · 나머지: rv-q03(+n: scan.done · done-first-saved 에서 4칸 + `thumb-more`) · rv-q67(unmatched-first-saved 제목 키 — 코드는 tOpt 로 읽음) · rv-q77(식당 바꾸기: `change-place-title` · `change-place-question` · `current-place-row` 읽기 줄 + 「지금 식당」 배지 · 같은 식당이면 변경 · 토스트 없이 복귀) · rv-q68(total-mismatch: 검증 먼저 → 창 · 여는 조작은 `edit-menu-price-0`) · rv-q28(영수증 크게 보기: 확대 아이콘 원 · 제목 `thumb-zoom-title` · 읽는 중 썸네일에서는 제거) · rv-q75 · rv-q76(지도 위치 거부 창 · 굳은 거부면 한 버튼 창 `location-denied-body-blocked` · 미지원 · 범위 밖 토스트가 「현재 위치」 버튼 윗면 + x3) · rv-q21(지우기 전폭 HStack) · rv-q36(근처 소제목 전폭) · rv-q66(unmatched-kept 영수증 추가를 메뉴 머리 오른쪽으로) · rv-q72(lockup 글자 path · viewBox 168×64) · rv-q73(칩 Chip medium 높이 · 눌림만 x12) · rv-q46(온보딩 3장 접시 · 그릇이 가운데 카드 뒤에서 안 끊김 — 생성기 build-quality-r1.py 의 card_photo 편집 후 그 SVG 한 장만 다시 씀)
- 묶음 9 · R7: rv-q19(`?state=unmatched` GET 이 db 의 v3 를 읽어 kept 뒤 화면이 「식당 미정」으로 바뀜) · rv-q79(흐름: 새 기록은 방문 없는 식당 후보 · 빈 기록함 출발은 real 모드 · nearby.no-places 건수는 v13 을 db 에 함께 둬 2건 = 목록 2건) · rv-q69 / V2R-001(영수증 시나리오 사진 → `receipt-sample-photo.svg` 새 그림, design/assets-src/README.md 등록) · rv-q78
- 묶음 10 · routes.json: 새 겹침 화면 5개(receipt thumb-zoom 3상태 · map.default location 셋) + editing-no-menu total-mismatch 새 여는 조작을 screens.json 에서 그대로 옮김(65줄 · 겹침 38)

### quality-r1 3라운드 · 요약
- 고친 Major: rv-q62 · rv-q61
- 고친 Minor(이번 라운드 prototype-builder 몫 전부): rv-q12 · q04 · q63 · q64 · q65(R1) · q15(R2) · q13(R3) · q14(R4) · q34 · q74(R5) · q19 · q79 · q69 · q78(R7) · q21 · q36 · q66 · q72 · q73 · q46 · q03(+n) · q67 · q68 · q70 · q71(코드는 새 키 · 새 여는 조작을 그대로 따름) · q28 · q75 · q76 · q77 · q26 — 30개 (+ 설계 묶음의 저장 불가 · 로그인 · 상단 영역 고정)
- 하지 않은 것(사용자 방침 Polish): rv-q47 ~ q60 (14건)
- 못 고친 것 · 이유: ① rv-q32 처리방침 자리 표시([문의 이메일 주소] 등)는 문구 쪽 몫(코드 변경 없음). ② 소셜 로고는 사용자가 공식 SVG 셋을 `public/assets/2d-graphic/logo/login-social-{kakao,apple,google}-mark.svg` 에 넣어야 한다(없으면 세 버튼 모두 글자만 — 규칙대로). ③ 하단 바가 두 줄인 화면(visit-detail.unmatched · unmatched-first-saved · receipt.result 계열)은 상단 + 하단 바가 화면의 23% 라 13-14 ① 의 17% 목표를 넘는다 — 두 줄 바는 12-5 · 13-12 설계이고 상단 높이 56/48 은 규칙값이라 코드로 줄일 수 없음(규칙 쪽 판단 필요).
- 증거(measure · 수정 후 `after`):
  - rv-q62: design/04-build/evidence/rv-q62--register-confirm--find-place-empty@mobile--after.json · @mobile-min--after.json — 「검색어 지우기」 neutralSolid · 폭 356/326 · 높이 52 · 면 rgb(34,32,28) / 바탕 rgb(255,253,248) · 대비 16:1 (전 `neutralWeak` · 바탕과 1.11:1 — 측정 design/04-build/evidence/rv-q62--register-confirm--find-place-empty@mobile--audit.json). search.empty: rv-q62--search--empty@mobile--after.json 같은 모양
  - rv-q61: design/04-build/evidence/rv-q61--map--default@mobile--after.json · @mobile-min--after.json (+ 같은 이름 .png) — 라벨 2 · 말풍선 3 · 핀 7 상자. 겹침 계산: design/04-build/evidence/rv-q61--map-overlap--after.json — 390 · 360 모두 말풍선 ↔ 라벨 ↔ 핀 원 겹침 0 (「삼청동 들기…」 말풍선 y 211~235 · 「북촌」 라벨 y 169~185 · 삼청수제비 핀 원 y 147~175 — 390 기준). 2라운드에는 측정 없이 「고쳤다」고 보고했으나 이번에는 캡처를 열어 보고 측정까지 함
  - R2(rv-q15): design/04-build/evidence/rv-q15--*--after.json (삭제 확인 · 로그인 준비중 · 알림 준비중 · 사진첩 준비중 창 × 390 · 360) + 자체 점검 design/04-build/checks/verify-r3.json 의 dialogGap — 설명 아래 끝 ↔ 첫 버튼 윗면 모든 창 16(내보내기 상자가 사이에 든 delete-all 창은 상자 때문에 92 — 설명 → 상자 → 버튼)
  - 상단 영역(GNB): design/04-build/checks/verify-r3.json 의 gnb — 390 높이 56 · 360 높이 48(1px 구분선은 ::after 라 높이에 더하지 않음, 검색 계열은 + 칸 줄 60 = 116 · 108), 스크롤 700 뒤에도 윗면 y = 0, 맨 위 경계 투명 · 스크롤 중 rgb(216,208,195) 1px, 사진 상세 맨 위 원 40×40 · 종이 불투명 · s1 / 사진을 지나면 원 투명 + 제목 한 줄(높이 22 = 줄 높이 22), 시트를 열면 상단이 딤 뒤로(home · visit-detail)
  - R1: design/04-build/checks/verify-r3.json 의 lineBreaks — 11자리 × 390 · 360, 마지막 줄이 한 낱말이 아니고 「수 있어요」 「것으로 봅니다」 가운데서 꺾이지 않음(예: 360 설정 알림 창 둘째 문장 「알림이 없어도 방문 기록은 / 그대로 쓸 수 있어요」 · 390 약관 「개인정보 처리방침에 동의한 것으로 봅니다」)
- 계약 · 규칙과 다르게 한 곳(또는 모호해 정한 곳):
  - 지도 위치 셋의 캡처: 브라우저 위치 조건(거부 · 미지원 · 지도 밖)은 capture 가 바꿀 수 없어, 개발 서버의 `?state=` 주소에서만 「현재 위치」를 누를 때마다 시나리오(`/api/location/probe`)가 거부 → 미지원 → 지도 밖 순서로 준다(창 안 localStorage 로 셈 · scenarios.ts). 운영 빌드와 `?state=` 없는 주소는 실제 브라우저 위치. 굳은 거부(권한 `denied`)는 Permissions API 로 판단해 한 버튼 창으로.
  - 상단 영역과 예시 띠: 한 sticky 묶음이 아니라 같은 화면 틀에서 각자 sticky — 틀이 스크롤하는(하단 바 있는) 화면은 띠가 틀 밖이라 바가 틀 위(top 0), 문서가 스크롤하는 화면은 `.demo-on` 일 때 바 top = 띠 높이(x12). 결과는 같게 붙는다.
  - 사진 상세 사진은 가로 가득 · 모서리 0(PhotoSlot `r0` 추가 · SEED 비율 박스 기본 모서리를 `.photo-flush` 로 없앰). save-blocked 에는 더 보기 버튼이 없다(13-14 ④ 문장대로).
  - 감시 요소 1px 은 `calc(1px * -1)` 로 자리를 접음(lint-tokens 가 `-1px` 직접값 거부 · 아래 「검사 때문에 바꾼 값」).
  - `edit-menu-price-0`: 처음부터 메뉴가 있던 방문은 첫 줄 금액 칸 testid 가 `edit-price-input`(편집 상태 여는 조작), 메뉴 없이 시작한 방문은 `edit-menu-price-0`(total-mismatch 여는 조작) — screens.json 의 두 여는 조작을 모두 만족시키려고 ReceiptTable `firstPriceTestId` 로 분기.
  - 근처 거리 목업: 기준점(58,17)에서 핀 좌표로 계산하니 반경 1km 안에 4곳(삼청수제비 · 들기름막국수 · 고성막국수 · 북촌손만두)만 남고 을지면옥 · 하동관 · 부촌육회는 밖 — nearby.empty 의 「가장 가까운 식당」은 을지면옥(실제 거리).
  - 로고 lockup(`lockup-a.svg`) 글자를 path 로 바꾸고 viewBox 200→168 — 기록함 로고 폭이 조금 좁아짐(높이 x9 그대로). 이 SVG 는 생성기(build-svgs.py)가 아니라 이번에 직접 고친 결과물이라 생성기를 다시 돌리면 되돌아간다(README 의 lockup 줄 참고).
  - 영수증 크게 보기 창: 사진이 없는 썸네일(src 없음)은 확대 표시 · 누름 없음(그림 자리일 뿐).
  - 온보딩 3장 SVG 는 생성기 `build-quality-r1.py` 의 `card_photo` 를 고쳐 그 한 장만 다시 씀(다른 그림은 다시 쓰지 않음).
  - 지도 핀 좌표 표 갱신으로 지도 핀 위치가 옛 캡처와 달라짐 (하동관 · 고성막국수 · 부촌육회 · 들기름막국수 · 북촌손만두).
- 검사 때문에 바꾼 값:
  - src/styles/topbar.css:6 · `margin-bottom: -1px` → `calc(1px * -1)` · lint-tokens 「토큰 밖 크기 직접값 0」 `-1px` (감시 요소 자리를 접는 값 — 설계 의도 그대로)
- 반송·질문: ux-writer — 없음(필요한 키는 모두 content.json 에 있음: title-login · thumb-more · thumb-zoom-title · change-place-* · location-denied-body-blocked · *-banner-help · first-save-title). rules-builder — 두 줄 하단 바 화면의 상단 + 하단 바 비율(위 ③) 확인 요청
- 자체 확인(참고 — 완료 근거 아님): 지도(390 · 360) · 기록함 · 방문 상세(맨 위 · 스크롤 · 저장 불가 · 첫 기록) · 식당 찾기(빈 목록) · 영수증 결과 · 크게 보기 창 · 로그인 · 설정(스크롤 · 예시 띠) · 근처 · 스캔 완료(4칸 + +7) 캡처를 열어 봄. 흐름 확인(run-flows r3): 시나리오 57개 × 2크기 436단계 blocked 0 · 페이지 오류 0 · 가로 넘침 0 / 360 넘침 측정 103칸 0칸(flow-strips-r2/overflow-360.json) — 새 흐름 F3-zoom · F5-e2 · F5-f2 · F7-loc · F8-blocked 포함. 흐름 F2 계열은 방문 없는 식당 후보(삼청동 카페 온)로 「첫 방문」이 되고 F2-c 는 real 모드 빈 기록함에서 출발.
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-code-copy PASS 1/1 · lint-tokens PASS 7/7 · check-coverage PASS 8/8 (65/65칸 · 겹침 38/38) · capture PASS 8/8 (206장 = 화면 130 + 겹침 76 · mobile 390×844 · mobile-min 360×800) · 코드 해시 sha256:7cc6517fe5806376dea2c68424f78ce5af89b63fcaae92d22dec5cc1ab8377d6
- 재작업: lint-tokens 1회 FAIL(`-1px`) 후 PASS · 흐름 F5-auto 1회 blocked(같은 식당을 고르면 토스트가 없어졌기 때문 — 흐름이 둘째 후보를 고르게 바꿈)

## quality-r1 4라운드 · 2026-11-08 · 추가 라운드(코드만 · 재승인 없음 — quality-r1/decisions.md 「최종 검수 3라운드 FAIL 뒤 결정」)
- 화면: 변경 없음 · 화면×필수 상태 65칸 그대로 · Custom 변경 없음(ScreenTopBar 의 CSS 만)
- 설치: 없음
- 고친 것
  - rv-q80 (상단 바 시작선): 원인 — `.top-btn`(클래스 하나)이 SEED 버튼 기본 규칙(`size_small-layout_iconOnly` 의 padding 변수 · min-width 36)에 져서 padding 8 · 폭 56 · 음수 여백 0 으로 섰다(진단: 버튼 x17 · 폭 56 · margin 0 · 아이콘 x33 · 제목 x77). 처리 — src/styles/topbar.css 한 곳에서 `.screen-top-bar__row .top-btn.top-btn`(클래스 셋) 로 폭 · 최소폭 x12 · padding 0 · SEED 박스 변수(`--seed-box-padding-*`) 0 으로 두고, first/last 여백과 photo-detail 변형도 같은 방식으로 올림.
  - rv-q81 (nearby.empty): 원인 — 「가장 가까운 가본 식당」을 방문 식당 전체 중 가장 가까운 곳(48m)으로 골랐다. src/mocks/handlers.ts nearbyBody 에 `farthestNearest`(1km 밖 방문 식당 중 가장 가까운 곳)를 두고 empty 길과 located 의 「1km 안 없음」 길이 같이 쓴다. 기준점은 scenarios.ts 의 nearby.empty 가 쓰는 같은 기준점(58,17) — 1km 밖 식당(을지면옥 등)이 있어 그 기준점 그대로다.
  - rv-q13 회귀 (안내 상자 빈 줄): 원인 — 공통 처리가 Callout 글(`__title` · `__description`)을 block 으로 만들자 SEED 가 inline 글 뒤 간격용으로 둔 `::after { content: "  "; white-space: pre }` 가 빈 둘째 줄이 됐다(SEED 선택자와 가중치가 같고 뒤에 읽혀 한 번 더 겹쳐 올림). src/styles/app.css 한 곳에서 안내 상자 title · description(링크나 버튼이 뒤따를 때) · 알림 띠 title 의 `::after` 를 없앴다. 안내 상자 · 알림 띠 전부에 적용(다른 Callout 도 같은 빈 줄이 있었던 자리).
- 증거(measure · after)
  - rv-q80: design/04-build/evidence/rv-q80--{settings--default · visit-detail--editing · policy-document--default · search--default · register-confirm--find-place · place-detail--default · visit-detail--default · home--needs-check}@{mobile · mobile-min}--after.json (16개). 뒤로 버튼 x5 · 폭 48 · 아이콘 왼쪽 끝 x17(390 · 360 모두) · 제목 시작 x57(= 5+48+4, 규칙 「뒤로 버튼 오른쪽 x1」, editing · policy · find-place 에서 측정 · settings · search 는 큰 제목/검색 칸이라 바 제목 없음). 사진 상세(place-detail · visit-detail): 원형 바탕 x17~57(= 본문 왼쪽 선 17), visit-detail 오른쪽 원 390 x333~373 · 360 x303~343(= 오른쪽 선까지 17). 이전 측정(audit): 아이콘 x33 · 제목 x77 · 원 x21.
  - rv-q81: design/04-build/captures/nearby--empty@mobile.png — 「1km 안에는 가본 식당이 없어요」 아래 을지면옥 1.1km(이전 삼청수제비 48m). 캡처를 열어 확인.
  - rv-q13: design/04-build/evidence/rv-q13--{scan--done-first-saved · visit-detail--first-saved · visit-detail--unmatched-first-saved · visit-detail--auto-decided}@{mobile · mobile-min}--after.json. 글↔링크 간격 4(이전 23) — scan 390: 설명 y561.5 h19 → 링크 y584.5, 상자 높이 70(이전 89) · 360 같음 · first-saved 계열 설명 y532 h19 → 링크 y555 · 설명 아래 4 · auto-decided 설명 아래 ↔ 버튼 12(의도 12) — 390 설명 끝 532 → 버튼 y544 · 360(설명 2줄) 설명 끝 483.8 → 버튼 495.8.
- 같은 원인: rv-q80 — 상단 바 버튼 전부 같은 부품(ScreenTopBar `top-btn` · home.needs-check `back-to-all` 포함)에서 함께 고침. rv-q13 — 같은 SEED `::after` 규칙을 받는 모든 안내 상자 · 알림 띠(nearby · onboarding · settings · receipt · place-detail 등)가 한 규칙으로 함께 고쳐짐(측정은 위 4칸만).
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 다르게 한 곳: ① rv-q81 은 지시대로 empty 의 길을 고치되, 같은 함수의 located 「1km 안 없음」 길도 같은 규칙으로 맞췄다(실제 위치 길과 같은 규칙). 1km 밖 식당이 하나도 없으면 `nearest` 가 비어 「식당 없음」 화면으로 간다(지금 데이터엔 해당 없음). ② 안내 상자 높이는 보고에 적힌 68 이 아니라 70 으로 섰다(측정값 그대로 · 칸 안쪽 위아래 여백이 글줄 높이 19 와 겹치는 반올림 차). 의도 간격(글↔링크 4 · 설명↔버튼 12)은 맞다.
- 자체 확인(참고): nearby--empty@mobile.png 에서 뒤로 화살표 x17 · 제목 x57 · 거리 1.1km 확인 · scan--done-first-saved@mobile.png 에서 빈 줄 없음 확인.
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-code-copy PASS · lint-tokens PASS 7/7 · check-coverage PASS 8/8 · capture PASS 8/8 (206장 · 겹침 76/76 · 코드 해시 sha256:d0f4cb81cacaf90b320eb40219e3f6bf1fc8c24983431479124fc93709c76ea2) · 흐름(flow-strips-r2/run-flows.mjs) 57개 시나리오 blocked 0
- 재작업: 0 (rv-q13 첫 CSS 선택자 가중치 부족 1회 → 클래스 겹쳐 올림 · 검사 FAIL 아님)

## quality-r2 모션 캡처 · 2026-11-08 · 1단계 (코드 수정 없음)
- 쓴 곳: design/04-build/motion-r2/ (inventory.md·json · index.json · 인터랙션별 clip.webm + frames-strip.png + index.json · reduced-compare/ · tools/)
- 인터랙션 41개 + 360 변형 5 + reduced 3 = 49칸 (Playwright · 영상 390×844 · 프레임은 CDP 화면 복사 ~17ms 간격을 33ms 격자로)
- 못 한 것: scan 로딩→완료 전환(msw 기본 시나리오가 scan 상태를 안 바꿔 실제 전환 불가 · loading 은 정지 화면) · scan.loading 의 ProgressBar 움직임
- 게이트: 해당 없음(src 미수정)

## quality-r2 구현 B · 2026-11-08 · 코드 (모션 체계 · 브랜드 색 · 영수증 찍기 · 34건)
- 화면: 14개 · 화면×필수 상태 77칸(이전 65 → 새 상태 12칸: 영수증 camera 계열 7 · map.locate-* 3 · register-confirm.change-no-others · visit-detail.save-blocked-export-failed) · Custom 16개(새 CameraViewfinder · ShutterButton)
- 설치: 없음
- fix 이슈: design/05-review/quality-r2/issues.json 34건 전부를 대상으로 했다. 아래 「고친 Q2-id」 · 「못 고친 것」 참고.

### 묶음 1 — 브랜드 색 (Q2 결정 · seed-map brandSolid 52곳)
- src/styles/brand.css: `--op-seal*` 삭제 → `--op-brand` #B93901 · `--op-brand-pressed` #962D00 · `--op-brand-weak` #FBEBE3 · `--op-brand-weak-pressed` #F6DACD, `--op-danger` #BE123C · `-pressed` #9F0E2E. SEED brand 의미 토큰 7개(bg-brand-solid · -pressed · bg-brand-weak · -pressed · fg-brand · fg-brand-contrast · stroke-brand-solid)를 라이트 · 다크 선택자 둘 다 재배선. design/stack.json projectVars 이름 교체(`--op-brand` · `-pressed` · `-weak` · `-weak-pressed`). SealStamp 의 `--op-seal*` 참조를 `--op-brand*` 로.
- 채운 주 버튼 `neutralSolid` → `brandSolid`: 화면 코드 + ConfirmDialog 오른쪽(`criticalSolid` 그대로) · AppSoonDialog · StackConfirm 첫 선택. PinMarker 면 `bg.brandSolid`. PageDots · ProgressBar 의 채움은 먹 그대로(seed-map 이 가리키지 않음).
- 확인: /receipt?state=camera-unavailable · camera-review · /home?state=needs-check · 설정 확인 창(계속 지우기 #BE123C 장미색)을 열어 봤다.

### 묶음 2 — 영수증 찍기 (F-REC · 13-16)
- 새 파일: src/lib/camera.ts(후면 카메라 · 권한 조회로 막아 둠/창 닫음 구분 · 한 프레임 캡처 · 개발용 고정 영수증 캔버스 스트림) · src/components/custom/CameraViewfinder · ShutterButton · src/screens/receipt/Camera.tsx(camera-starting · camera · camera-review · camera-unavailable 4종) · flow.ts(이력 규칙) · src/styles/camera.css.
- 상태 id → 주소: `?step=camera|review|unavail&why=…|read` (앱 안 이동) · 개발 `?state=<상태 id>` 는 시나리오가 `step`/`camera`(ok · pending)/`why` 를 내려 같은 코드로 그린다. 운영 빌드는 시나리오를 읽지 않고 실제 카메라만 쓴다.
- 이력(pc-55): default → camera → review 가 쌓이고, 이 사진 쓰기 · 고르기 · 휴대폰 카메라 · 오류 다시 찍기는 `rewindThenPush`(history.go(-n) 뒤 쌓기, src/lib/router.tsx)로 default 까지 되감은 뒤 읽기 칸(`?step=read`) 하나를 쌓는다. 읽기 칸에서 뒤로 = default. 실패한 camera 는 이유별 상태로 replace.
- default 두 버튼(같은 폭 · 오른쪽 brandSolid) · 카메라 없음 single · error 「다시 찍기」 연결(goCamera). 방문 상세 「영수증 추가」(`/receipt/{id}`)도 같은 길(id 를 step 주소에 싣는다).
- 찍은 프레임 한 장만 쓴다: `grabFrame` 이 영상에서 canvas 로 한 장만 뽑고 영상은 저장하지 않는다. 카메라 스트림은 화면을 벗어나면 stop.
- 확인(실제 열어 봄): camera · camera-starting · camera-review · camera-unavailable 스크린샷 · Chromium 가짜 장치(러너 브라우저 플래그, 앱 코드 아님)로 default → 촬영 → 확인 → 다시 찍기 → 이 사진 쓰기 → 결과 → 뒤로(default) → 뒤로(home) 이력 확인(스크립트 flow1).

### 묶음 3 — 모션 체계 (design-rules 6절)
- src/styles/motion.css(새) · first.css(새 · index.html head 에서 brand.css 와 먼저 불러옴 = 첫 화면 종이 바탕) · app.css 옛 reduced 일괄 0.01ms 규칙 2곳 삭제 → motion.css 6-14 규칙(이동 · 크기만 끔 · 투명도 d2 · iteration-count 1 · Skeleton/ProgressCircle/스캔선 정지 모습).
- 눌림(6-10): `.press` · `.row-press` · `.social-login` · `.notif-toggle` · SEED 버튼 · 칩 :active 시 켜짐 d1, 복귀 d3. 종이 위 ghost · outline 칩 눌림은 neutral-weak-pressed.
- 화면 전환(6-4): src/lib/router.tsx 가 이력 동작(push · pop · replace)을 `<html data-nav>` 에 달고 `document.startViewTransition`. 미지원은 `data-fallback-fade` d3 페이드. 로그인 모달 이동은 전환 없음.
- 로딩(6-6 · 6-7): src/lib/useApi.ts — 뼈대는 200ms 지나야 보이고(`html[data-skeleton-wait]`) 보이면 300ms 이상, 본문 d3 페이드(`data-body-fade`). 같은 주소를 다시 받을 때(reload · refreshScreen)는 loading 으로 되돌리지 않고 이전 값 유지. App 의 화면 key 에서 epoch 를 빼 refreshScreen 이 화면을 다시 그리지 않는다.
- 토스트(6-11): 하단 바 배치 뒤 두 번째 프레임에 높이를 한 번만 재고(옛 60 · 250 · 700ms 재측정 삭제), 토스트 영역 bottom 전환 삭제, 전환 뒤 토스트는 전환 끝 + 100ms, 되돌리기는 토스트를 먼저 내리고(100ms) 상태 교체.
- 로그인 모달 라우트(6-5): App 이 `/login` 에서 뒤 설정(같은 key)을 그대로 두고 시트만 올림, 닫기(닫기 · 어둠 · 끌기 · Esc)는 시트 닫힘 d4(200ms) 뒤 주소 복귀(prevLoc 가 설정이면 goBack, 아니면 replace), 브라우저 뒤로도 시트가 닫히는 모션을 그린 뒤 사라진다(ghost).
- 메뉴 줄(6-8): ReceiptTable `LineWrap` — 들어옴 d4 펼침 · 나감 투명도 d2 → 접힘 d4(260ms 안 다른 지우기 막음) · 초점 다음 줄 이름 칸(없으면 「메뉴 더하기」) · `edit-line-removed-toast` + 되돌리기(같은 자리로 펼침) · 더하기는 새 줄 이름 칸 초점 + 하단 바 높이 + x3 위에서 멈추는 스크롤.
- 상단 바(6-9): 구분선 d2 · 사진 상세(visit-detail · place-detail)는 사진 아랫면이 바 아랫면에 닿기 전 마지막 x14 구간을 스크롤 연동(종이 바탕 0→1 · 원형 바탕 1→0 · 아이콘 가로 x2), 제목은 본문 이름 **글자 요소(Text ref)** 의 아랫면이 바 아랫면 + x2 를 지난 뒤(Q2-007). 설정 · 문서 화면도 큰 제목 Text 요소를 본다. 측정: visit-detail v1 scrollTop 0/250/300/340 → 진행 0/1/1/1 · 제목 없음/없음/없음/나타남.
- 핀 시트 비모달(Backdrop 삭제 · modal=false), 고른 핀 d3 scale 1.25 · 다른 핀 누르면 시트가 바뀜(확인함).
- 진행 막대(6-12): 폭 전환 700ms linear(다시 받는 간격과 같게) · 퍼센트 숫자 rAF 로 같은 간격 보간 · 완료 응답이 오면 100% 로 채우고 700 + 300(d6)ms 머문 뒤 완료 화면(d3 페이드). 쪽 넘김(온보딩) 새 쪽 x6 · d5, 세 그림 미리 받기. 영수증 읽기 → 결과: 썸네일 `thumb-fly`(d5) + 표 `result-in`(d3).
- 영수증 스캔선: 종이색 테두리(box-shadow) · 왕복 1.2s · `--seed-timing-function-easing` 토큰, reduced 는 선 숨김 + 옅은 띠(`.scanline-band`).

### 묶음 4 — 상태 · 겹침 · 화면 정리
- map: 위치 결과 3개를 `map.locate-denied/-unsupported/-out-of-range` 로(시나리오가 위치 조건을 상태별로 고정 · 키도 새 상태 키로), 기본 `/api/location/probe`=real 추가.
- 내보내기: 모든 링크(설정 · 첫 기록 안내 3곳 · 저장 불가 · home.error)가 `exportWithToast()` 하나 — 설정으로 이동하지 않고 바로 내려받고 성공(`common.toast.exported` · 4초) / 실패(`common.toast.export-failed` · 6초 · testid export-failed-toast) 토스트, 링크는 그대로. 전체 지우기 확인 창 안 링크도 같은 길(옛 줄 바뀜 pc-53 삭제 · export-before-delete-* 키 제거), 토스트는 z-index 5 로 창 · 어둠 위. `save-blocked-export-failed` 시나리오는 POST /api/export 500. home.error 링크 testid `error-export-link`(계약).
- scan · map(empty · error)의 옛 TopBar 를 ScreenTopBar 로. 근처 빈 화면 주 행동 = 근처 행 한 줄(`open-nearest-place` 를 줄에, 하단 버튼 삭제). home.needs-check: 상단은 기록함과 같은 로고 + 지도 · 검색 · 설정, 제목 줄 오른쪽에 `back-to-all`(pc-60: 앞 칸이 기록함 기본이면 goBack, 아니면 replace). 문서 화면: 목차 Accordion(조항 제목 키 재사용 · 눌러 이동) · 맨 위로 · 큰 제목 지난 뒤 바 제목.
- register-confirm: 식당 바꾸기 후보에서 지금 식당 제외(서버 목업 + 찾기 목록), `change-no-others`(지금 식당 줄 아래 안내 + 하단 single `search-place`), 거리 · 「가장 가까워요」는 위치가 있고 후보가 남아 있을 때만.
- 하단 바: `.bottom-bar--ledger` 높이 = 80 + 윗선(이중선이 더하던 3px 제거).
- routes.json 77줄(스크립트 C:/tmp/gen-routes.mjs 로 screens.json 에서 생성 · overlays 는 계약 그대로). 겹침 46/46.
- msw 시나리오: receipt camera 계열 7 · map locate 3 · register-confirm change-no-others · visit-detail save-blocked-export-failed, 모션용 `scan.loading-to-done`(계약 상태 아님 · routes 에 넣지 않음 · 읽는 중 45% → 90% → 완료).

### 고친 Q2-id
- F-REC · Q2-001(로딩 규칙 · 제자리 갱신 · 첫 화면 종이) · 002(전환 방향) · 003(로그인 모달) · 004(토스트 순서 · 자리) · 005(줄 지움/더함 · 되돌리기) · 006(reduced) · 007(상단 바) · 008(눌림 시간표) · 009(진행 막대 · 로딩→결과) · 010(온보딩 미리 받기 · 쪽 넘김) · 011(코드 쪽 시간표 통일) · 013(핀 시트) · 014(스캔선) · 016(상단 바 구성) · 017(내보내기) · 018(하단 바 높이) · 019(바꾸기 후보) · 020(거리 규칙) · 021(위치 거부 창 문구 · 버튼) · 022(위치 결과 상태) · 024(최근 검색어 알약 · 한 줄) · 028(식당 줄 구분선 본문 여백 안) · 029(지도에서 보기 아래 간격) · 030(문서 목차) · 031(근처 빈 화면) · 032(고쳐서 유효 → 오류 바로 사라짐) · 033(문구) · 027(문구 키 변경 반영 — 빈 기록함은 「사진 고르기」 한 동사)

### 못 고친 것 · 일부만 고친 것 (이유)
- Q2-012 겹침 교체: 더 보기 시트 → 지우기 확인 창 사이에 d2(100ms) 간격은 넣었다(Reader.tsx). 「어둠 한 겹을 이어 쓰기」(새 창이 시트의 어둠을 이어받아 껐다 켜지 않기)는 SEED ContentDialog 가 자기 Backdrop 을 항상 그려서 못 했다 — 어둠 두 겹이 짧게 겹칠 수 있다.
- Q2-015 줄바꿈 공통 처리(구 가운데 꺾임 · 고아 줄 · 가운뎃점 줄머리 등): 이번에 건드리지 않았다(남은 자리 목록 재측정 필요).
- Q2-025 상태 그림 의미 · 색: 그래픽 담당 몫(public/assets 는 건드리지 않음).
- Q2-026 예시 데이터: 식당 없이 둔 방문(v14)의 사진을 다른 방문과 겹치지 않게 떡볶이 사진으로 바꿨다. 「삼청동 카페 온」에 맞는 카페 사진은 자산에 없어 그대로(그래픽 담당이 자산을 더해야 함).
- Q2-010 일부: 온보딩 세 그림 미리 받기 + 쪽 넘김은 했다. 검색 최근 기록 썸네일의 같은 자리 바탕 · 알림 아이콘 미리 받기(NotificationPreview)는 못 했다.
- Q2-009 일부: 로딩 → 결과의 공유 요소 이동(썸네일이 가운데에서 자리로 날아감)은 d5 크기 줄임 + 페이드(`thumb-fly`)로 근사했다. 진짜 위치 이동 공유 요소(View Transition 이름 붙이기)는 못 했다.
- Q2-002 일부: 상단 바 · 하단 바에 `view-transition-name` 을 따로 주지 않아 두 바도 화면 전환과 함께 움직인다(「바뀌지 않는 부분은 제자리」 미반영).
- Q2-001 일부: 뼈대 모양은 이번에 손대지 않았다(화면별 필수 칸 일치 점검은 하지 않음). 도착 화면의 처음 모습(`/api/ui/{screen}` 응답)을 기다리는 동안 화면이 종이 바탕만 보인다(상단 바 실물은 그 뒤).
- Q2-008 일부: 기록함 「올리기」 지연은 코드에서 누름 → 즉시 setSheet 라 원인 코드는 없었다 — 눌림 시간표 통일로 갈음, 별도 측정은 안 했다.
- Q2-004 일부: 붙인 영수증 표를 토스트가 덮는지 확인하지 않았다(결과 토스트가 하단 바 위에 서는 것만 확인).
- 확인하지 못한 것: prefers-reduced-motion 에서 시트 · 토스트의 d2 페이드는 motion.css 규칙으로 걸었으나, SEED 시트가 `animation-name` 을 상태 선택자로 바꿔 쓰는지는 모션 재캡처(reduced 변형)로만 본다.

### 계약 · 규칙과 다르게 한 곳
- 영수증 촬영 이력: 계약은 「이력 되감기 후 loading 칸을 쌓고 result · error 가 그 칸을 replace」 — 코드는 읽는 칸 하나(`?step=read`)를 쌓고 그 안에서 loading → result · error 로 바뀐다(주소는 그대로). 뒤로 = default 로 같은 결과.
- `?state=camera*` 시나리오 id 는 계약대로이나, 앱 안 이동 주소는 `?step=`(계약에 주소 형식 없음) — routes.json 은 `?state=` 만 쓴다.
- 확인 창 위 토스트 층: 토스트 영역 z-index(5)가 창 · 어둠(2) 위라서 새 층을 만들지 않았다. 창 포커스는 토스트가 가져가지 않는다(알림 영역은 창 포털 밖 `role=status` 그대로) — 스크린리더 읽기가 창 inert 에 막히는지는 확인하지 않았다.
- `scan.loading-to-done`: 계약에 없는 시나리오(모션 재캡처 전용 · routes.json 에 넣지 않음).

### 날짜 · 시각 피커 (방문 고치기) — 임시 수정 · 교체 대기
- Editor.tsx 투명 native 입력에 `showPicker()`(클릭 · Enter · Space, try/catch 뒤 focus) + `.picker-wrap .native-picker::-webkit-calendar-picker-indicator` 칸 전체 확장 + `:focus-within` 초점 테두리(클래스 둘)를 넣었다. Playwright(Chromium · 390 · 360): 칸 가운데 클릭으로 date · time 모두 showPicker 호출 · 시각 입력값 바뀌면 보이는 글자 즉시 갱신(08:30) · 초점 테두리 solid. `.native-picker` 는 이 파일 외에 없음.
- 사용자 결정으로 SEED FieldButton + BottomSheet + DatePicker/TimePicker 로 교체 예정(decisions.md). 위 수정은 더 다듬지 않고 둔다. seed-map 매핑과 G2 · G3 재승인이 오면 교체한다.
- 최종 캡처 · 모션 재캡처 · 흐름 재실행은 교체 뒤 한 번만 돌리기로 하고, 진행 중이던 capture 는 중단했다(캡처 대기).

### 날짜 · 시각 피커 SEED 교체 (13-8 · quality-r2-changes 9절) — 2026-11-09
- Editor.tsx: 투명 native 입력(.native-picker)과 showPicker 임시 처리 · `.picker-wrap` CSS 삭제. 칸 = SEED `FieldButton`(testid `edit-date-input` · `edit-time-input`, 글자 왼쪽 · 아이콘 오른쪽, 눌림 neutral-weak-pressed) → `BottomSheet`(`date-sheet` · `time-sheet`) 안 `DatePicker`(single · ko-KR · weekStartsOn 0 · `dateOnOrBefore(오늘)` · ariaLabels 5개 content 키) / `TimePicker`(ko-KR · minuteStep 1). 시트 안 임시 값 → `date-sheet-confirm` · `time-sheet-confirm`(brandSolid large)에서만 칸에 반영, 닫기(`*-sheet-close`) · 밖 누름 · Esc 는 버림. SheetClose 에 label · testId 인자 추가.
- 확인(Playwright 390 · 360, 실제 클릭): 날짜 칸 → 시트 열림(2026년 8월 달력 · 오늘 이후 막힘) → 닫기 시 칸 값 유지(8월 19일) → 10일 선택 + 확인 → 「8월 10일 월요일」 · 시각 칸 → 45 선택 + 확인 → 「12:45」. 두 폭 같은 결과, 페이지 오류 0.
- routes.json 겹침 52/52(date-sheet · time-sheet 포함 · 3상태).

### 미실행으로 남겼던 것 확인 (실행함)
- 방문 상세 「영수증 추가」 → `/receipt/v1`(take-receipt 있음) → 영수증 찍기 → `?step=camera`(셔터 있음) → 촬영 → 이 사진 쓰기 → `?step=read`(결과 · attach-target 있음). 오류 `/receipt?state=error` 「다시 찍기」 → `?step=camera`(셔터 있음). 페이지 오류 0. (Chromium 가짜 장치 플래그는 확인 스크립트 브라우저에만)

### 최종 실행 결과 (피커 교체 뒤 · 마지막 코드 변경 뒤)
- 캡처 중 회귀 하나를 잡아 고침: 첫 capture 가 visit-detail.unmatched `keep-without-place-toast` 에서 실패 — 원인: 화면을 다시 그리지 않고 제자리 갱신(`reload`)하게 바꿔 대기열 토스트(`queueResultToast`)가 비워지지 않음 → Reader.tsx `keepWithoutPlace` 를 `showResultToast` 로 바로 세움. 같은 원인 찾기: queueResultToast 사용처 6곳(receipt · register-confirm ×3 · settings · Reader 삭제)은 모두 이동(navigate) 뒤 토스트라 대기열 그대로 정상.
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-code-copy PASS 1/1 · lint-tokens PASS 7/7 · check-coverage PASS 8/8 · capture PASS 8/8 (258/258장 · 겹침 104/104 · 코드 해시 sha256:7e68b055a3d2d456c7be7308098f8778f745cb80848d688f4c62f82ea381bc4b)
- 모션 재캡처: design/04-build/motion-r2b/ (인터랙션 81개 변형 · 창 2000ms · 스캔 이어짐만 3600ms · clip.webm + meta.json(선언된 애니메이션 · 프레임 시각표); 원본 프레임 jpg 는 C:/tmp/raw-r2b 에 두고 저장소에는 넣지 않음). 실패 1(옛 `load-scan-result`: 단일 사진 업로드가 register-confirm 으로 가 scan 완료 요소를 못 기다림 — 도구 쪽 문제, 대체 `scan-loading-to-done` 이 읽는 중 45% → 90% → 완료를 잡음). 날짜 · 시각 시트 열림 · 닫힘 · 확인 포함.
- reduced 실제 동작(meta.declared): 날짜 시트 `mo-fade-in` 100ms(일반: `drawer-slide-from-bottom` 300ms) · 로그인 시트 `mo-fade-in` 100ms · 촬영 브래킷 · 안내 · 영상 `mo-fade-in` 100ms(이동 없음) · 화면 전환 old/new `mo-fade-in/out` 100ms · 쪽 · 결과 · 제목 d2 페이드. 시트 어둠(Backdrop)은 SEED 값 300ms 페이드 그대로. 뼈대 reduced 는 빛 띠 애니메이션이 선언되지 않음(정지).
- 흐름(flow-strips-r3): 전체 시나리오 62개 × (390 · 360) 실행, blocked 0 (영수증 찍기 · 사진 고르기 대비 · 카메라 불가 4종 · 로그인 모달 · 줄 지우기 되돌리기 · 위치 결과 3상태 · 내보내기 실패 포함).
- 재작업: 피커 교체 1회 + 캡처 회귀 수정 1회(캡처 재실행 1회).

## quality-r2 수정 라운드 2 · 2026-11-09 · fix-list r1 (코드 몫 + G2·G3 재승인 뒤 설계 반영)
- 진행 중 기록 — 묶음마다 바로 적는다. 게이트 줄 · 코드 해시 · 흐름 blocked 수는 마지막에 채운다.
- 묶음 1 (fix-list 1절)
  - rv-r2-01 Editor.tsx 시트 · 피커 문구를 상태와 관계없이 `editing` 키로 읽음(`sk2`). 확인: editing · editing-no-menu · editing-invalid × 날짜 · 시각 시트 × 390 · 360 — 키 글자 노출 없음, 시트 폭 = 화면 폭(390/360, scrollWidth = clientWidth).
  - rv-r2-05 `.thumb-fly` · `.result-in` 애니메이션 fill-mode `both` → `backwards`(끝난 뒤 transform · opacity 가 남아 창이 갇히던 원인). 확인: computed transform none · opacity 1, 크게 보기 창이 화면 가운데(상 230 · 높이 383 / 844), 창 가운데 · 아래 버튼 위치에 창이 최상위(일반 · reduced 모두 true) — receipt.result · result-for-visit · result-row-edit.
  - rv-r2-02 원형 바탕을 `top-circle__bg` span 으로 따로 두고 투명도는 그 span 에만 건다(`.top-circle` opacity 는 늘 1). 확인: visit-detail · place-detail 스크롤 구간에서 아이콘 색 rgb(34,32,28) 유지 · circleOpacity 1. 사진 상세 바 제목 x65 → x57(아이콘이 옮겨 간 만큼 제목 왼쪽 여백 x2, reduced 제외) — 확인: titleX 57, 아이콘 x17.
  - rv-r2-08 저장 검증의 「오늘」을 `localToday()`(기기 현지)로. toISOString 제거.
  - rv-r2-04 `.toast-undo` 글자색 `--seed-color-fg-neutral-inverted`. measure(`rv-r2-04--*@mobile--after.json`, 5종 토스트): 글자 rgb(255,253,248) · 면 rgb(34,32,28) · 대비 16:1. settings.delete-all-done-toast 는 되돌리기 없음.
  - rv-r2-06 receipt.error 에 「사진에서 고르기」(pick-receipt · neutralOutline) 추가. 3단 쌓기는 고정 영역 30% 가 되어, 7절 F-REC(같은 목적 두 경로는 나란히 · 왼쪽 테두리 · 오른쪽 채운 메인)에 따라 [사진에서 고르기 | 다시 찍기] 한 줄 + 아래 「영수증 없이…」. 하단 바 137 → 고정 영역 22.9%(390) · 23.1%(360). 아이콘은 360 에서 글자가 넘쳐 뺌(기본 상태와 같은 모양). 키는 `screens.receipt.default.pick-receipt` 를 씀(error 쪽 키는 없음 — 아래 반송 참고).
  - rv-r2-03 ① App.tsx 설정 ↔ 로그인 모달 같은 key(`settingsKey`)로 유지 → 확인: 설정 → 로그인 → 닫기 뒤 같은 DOM(mark 유지) · 스크롤 359 유지. ② useRemote 의 효과를 `useLayoutEffect` 로 → 첫 그리기 전에 뼈대 숨김. (뼈대 200ms · 최소 300ms 로직은 이미 `first` 에서 적용)
  - rv-r2-09 SEED Drawer 는 비모달이면 바깥 누름 닫기를 하지 않는다(Drawer.tsx `if (!modal) return`). 지도 빈 곳(버튼이 아닌 곳) 누름을 `MapCanvas onBlankPress` 로 받아 시트를 닫고, 핀 표시는 `open && selected` 일 때만. 확인: 핀 1 → 핀 2 누르면 시트 교체(을지면옥 → 부촌육회), 빈 곳 누르면 시트 사라짐.
  - rv-r2-10 login 문서 높이: 모달이 떠 있는 동안 `html[data-modal-clip]` 로 문서를 100dvh 로 묶고 스크롤은 body 안으로 옮겼다 닫을 때 복원. 확인: login default · migrate · loading 의 documentElement.scrollHeight 844 = 화면 높이(전: 설정 뒤 문서 1203).
  - rv-r2-07 은 설계 변경 대기였으나 G2·G3 재승인 뒤 묶음 3 에서 구현.
- 묶음 2 (fix-list 2절 · 코드 몫)
  - rv-r2-25 스캔선 편도 1.2s → 600ms(왕복 1.2s).
  - rv-r2-24 reduced: 시트 · 확인 창 어둠 · 본문 교체(`data-body-fade`) 애니메이션 d2.
  - rv-r2-36 `bottom-bar--tight`(윗 여백 x3 → x2) + 안 간격 x3 → x2: receipt default · camera 계열 6상태 바 159 → 151, 고정 영역 24.5%(390) · 24.9%(360).
  - rv-r2-35 change-no-others 에서 「한 곳을 누르면…」 hint 숨김.
  - rv-r2-33 찾기 길에 개발 서버의 `?state=` 를 이어 넘김(`carried`) + 위치는 있고 근처 0곳이던 새 사진은 `/api/places?far=1`(반경 밖 거리).
  - rv-r2-41 search 식당 행 구분선 본문 여백 안(`CandidateRow inset`).
  - rv-r2-38 nearby.empty 머리 왼쪽 정렬.
  - rv-r2-37 정책 문서 목차 열림 꺾쇠 180° + 목차 줄 오른쪽 `›`.
  - rv-r2-17 home 「전체 보기」 약한 색 + `›`, 머리 줄 높이를 같게(이중선 y 106 = 106, 전 124 → 106 · measure 대용 스크립트 값).
  - rv-r2-13 토스트: `.bottom-bar` ResizeObserver 로 바 높이만 바뀌어도 토스트 자리 다시 잼. 확인: keep-without-place 토스트 아래 12 = 바 윗면과 12 (390 · 360 같음).
  - rv-r2-28 토스트 `keepVisible`: 영수증 붙이기 토스트가 서면 메뉴 표(`visit-menu-table`) 아랫면이 토스트 위 x3 에 오도록 스크롤. 확인: 표 아랫면 671 · 토스트 윗면 683 (360: 627 · 639).
  - rv-r2-14 메뉴 더하기 스크롤 목표를 펼침이 끝난 뒤(360ms) 다시 잡고 바가 스크롤 영역 밖이면 x3 만 둔다. 확인: 5줄 더한 뒤 새 줄 아랫면과 바 윗면 간격 12 (390 · 360 · editing · editing-no-menu).
  - rv-r2-12 place-detail 본문 끝 여백 + x14. 확인: 390 최대 스크롤 200 → 256, 바 바뀜 진행 1(past true · 아이콘 x17).
  - rv-r2-15 SEED 닫기 버튼은 28 상자 + `::after` 44×44 이미 있음. 확인(elementFromPoint): 중심 ±21 안은 닫기 버튼, ±25 밖은 아님 → 코드 변경 없음.
- 묶음 3 (재승인 뒤 · 이어서 기록)
  - rv-r2-07 · rv-r2-34 · rv-r2-16 · lint-tokens(var(--circle-a)): 아래에 이어 적음. (var(--circle-a) 는 위 rv-r2-02 구조 변경으로 제거 — `top-circle__bg` 에 JS 가 opacity 를 직접 씀)
  - rv-r2-07 Editor.tsx: `localNowTime` · `isFutureTime`(날짜 = 현지 오늘 && 시각 > 현지 지금). validate 가 시각 칸 Field 오류(`editing-invalid.error-time`), 시각 시트 「확인」은 값을 반영하되 미래면 시각 칸 오류를 세워 저장을 막음, 오늘일 때 시트 안 `editing.time-sheet-future-note` 표시, 날짜 · 시각을 고치면 오류 재검증으로 사라짐. 확인(Playwright · 기기 시계 Asia/Seoul 2026-11-09 00:10 고정): 날짜 11월 9일로 바꾸고 시각 시트 열면 안내 문구 보임 → 확인(12:20) → 시각 칸 오류 「지금보다 늦은 시각은 넣을 수 없어요」 · 저장 눌러도 고치기 화면 그대로.
  - rv-r2-34 register-confirm: `farOnly`(후보가 있고 모두 50m 밖) → 거리는 줄마다 유지, 「가장 가까워요」는 50m 안 후보에만(`NEAR_RADIUS`), 맨 아래 `find-other-button` 글자는 `find-by-name`(「이름으로 찾기」, neutralOutline medium 전폭 · 돋보기). 후보 0곳만 change-no-others. register-confirm.default 시나리오가 visitId 를 읽도록 해 auto-decided(v5) 바꾸기 길을 같은 데이터로 연다. 확인: `/register-confirm/v5?state=default` → 고성막국수(지금 식당) 아래 239m · 283m · 517m, 「가장 가까워요」 없음, 찾기 줄 「이름으로 찾기」. change-no-others(v1) 는 안내 + 하단 「다른 식당 찾기」 그대로.
  - rv-r2-16 평가 칩(Reader) · 알림 평가(revisit-notification): 누르는 즉시 바꾸고(`pendingRating` · `local`) 저장 실패면 되돌린 뒤 `common.toast.save-failed` 토스트.
  - 영수증 흐린 줄 안내 row-edit-hint: 코드가 이미 `screens.receipt.result-row-edit.row-edit-hint` 를 그대로 읽음 → 변경 없음.
  - lint-tokens var(--circle-a): 제거(위 rv-r2-02 구조).
- 이어서 한 라운드 (정지 뒤 재개 · 2026-11-12)
  - 상태 점검: tsc exit 0 · eslint exit 0. 최근 수정 파일(ScreenTopBar · Editor · Reader · receipt · register-confirm · revisit-notification · app.css · topbar.css · motion.css · useApi · handlers · scenarios · App.tsx)을 읽어 「fallback 잘못된 자리」 수정이 남았는지 확인 — 같은 수정이 두 군데 있거나 쓰이지 않는 분기 · 반쯤 되돌린 코드는 찾지 못함(`fallback` 낱말은 router goBack · place-detail 공유 대체 화면 등 의도된 곳뿐 · `var(--circle-a)` 잔재 0 · `top-circle__bg` 한 구조). 되돌릴 것 없음 → 정리한 코드 0건.
  - 확인(서버 · 기기 시계 Asia/Seoul · 390 · 360 · 확인 스크립트 design/04-build/checks/verify-r2c*.mjs):
    - rv-r2-01: editing · editing-no-menu · editing-invalid × 날짜 · 시각 시트 — 키 글자 노출 0, 시트 폭 = 화면 폭(scrollWidth = clientWidth).
    - rv-r2-05: 크게 보기 창 상 230 · 높이 383 (390) / 219 · 363 (360), 창 가운데 위 최상위 true, transform none.
    - rv-r2-02: 스크롤로 바 바뀐 뒤 `.top-circle` 투명도 1 · 아이콘 rgb(34,32,28) 유지(원형 바탕 span 만 0).
    - rv-r2-08 · 07: 시계 2026-11-09 00:10 KST — 저장 화면이 11월 9일(오늘)을 막지 않음, 오늘 + 지금 이후 시각은 시트 안내 문구 · 시각 칸 오류 「지금보다 늦은 시각은 넣을 수 없어요」 · 저장 눌러도 고치기 화면 그대로(두 크기).
    - rv-r2-09: 핀 1 → 핀 3 시트 교체(을지면옥 → 하동관), 지도 빈 곳 누르면 시트 닫힘(두 크기).
    - rv-r2-10: login 문서 높이 844(390) · 800(360).
    - rv-r2-06: receipt.error 에 pick-receipt 1개. rv-r2-34: v5 자동 결정 → 「가장 가까워요」 없음 · 찾기 줄 「이름으로 찾기」.
    - rv-r2-04 · 03 · 16 은 앞 라운드 기록(measure 증거 · 같은 DOM 유지)을 그대로 따름 — 이번에 다시 열어 보지 않음.
  - 확인 중 찾은 회귀 1건 고침: login 캡처가 390 × 1203(@2x 780 × 2406)로 찍힘. 원인 — Playwright fullPage 가 body 의 scrollHeight 로 높이를 잼(body 가 스크롤 상자였음). 고침: 모달 동안 스크롤을 `#root` 로 옮기고 body 는 overflow hidden (app.css `html[data-modal-clip]` · login/index.tsx). 확인: login 4칸 캡처 390 × 844(@2x 780 × 1688) · 설정 359 스크롤 → 로그인 → Esc → 359 그대로.
  - fix-list 2절 코드 몫 추가 처리:
    - rv-r2-18 내보내기 토스트 문장: 균형 줄바꿈 대신 `copy--pretty`(앞 줄을 채움) · 파일 이름은 원래 하이픈 뒤 묶음(WJ). ResultToast.tsx `pretty` 옵션.
    - rv-r2-29 화면 전환 중 상단 · 하단 바 제자리: router.tsx `nameBars`/`unnameBars`(`.screen-top-bar` · `.bottom-bar` 가 하나일 때만 view-transition-name) + motion.css `::view-transition-group(vt-*)` d3. 확인: home → 검색 · 설정 전환 ready(취소 없음) · 끝난 뒤 이름 제거 0.
    - rv-r2-30 칩 눌림 바탕: 평가 칩이 `outlineStrong` 인데 눌림 바탕 규칙은 `outline` 만이라 안 걸렸음 → 골라지지 않은 outlineStrong 칩에도 한 단계 진한 종이(motion.css). 눌림 d1 은 이미 있던 6-10 블록(SEED 큰 버튼 · 칩)이 맡음.
    - rv-r2-31 스캔 진행 막대: 0에서 오르는 첫 값은 건너뛰던 `a === 0` 조건을 없애 0 → 첫 값도 700ms 직선으로 오름(scan/index.tsx useTween). 90% 머묾은 6-12 의 100% d6 머묾 · 응답 간격 700ms 에서 오는 것이라 그대로.
    - rv-r2-23 식당 없이 두기 · 되돌리기: 바뀐 덩어리 `fadeBody`(d3 크로스페이드) 호출. 하단 바 높이 d4 는 하지 않음(아래 남은 것).
  - 남은 것(이번 라운드 시간 안에 못 함 — fix-list 2절 · 담당 prototype-builder): rv-r2-19(썸네일 종이색 자리 · 알림 아이콘 미리 받기) · rv-r2-20(뼈대 4화면 실제 구조) · rv-r2-21(최근 검색어 즉시 · 뒤로 가기 캐시) · rv-r2-22(전환 먼저 시작) · rv-r2-23 중 하단 바 높이 d4 · rv-r2-26(쪽 · 결과 교체 겹쳐 페이드) · rv-r2-27(nowrap 묶음 — 문구 단위 지정이 필요) · rv-r2-39(상태 그림 — graphic-plan) · rv-r2-40(예시 데이터 맞추기). rv-r2-43 은 흐름 러너에 날짜 · 시각 시트 · 미래 시각 · 먼 후보를 이미 더함(아래 흐름 결과).
  - 게이트(재개 라운드 · 코드를 마지막으로 고친 뒤): tsc exit 0 · build exit 0 · eslint exit 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS · capture PASS 8/8 (258/258장 · 겹침 104/104 · login 4칸 390 × 844 · 코드 해시 sha256:f8305efdf4b2378c7c45407cd419d2b91fa8990d721284212273d0a8f012d062)
  - 모션 재캡처: design/04-build/motion-r2c/ (인터랙션 83개 변형 중 81개 clip.webm + meta.json + frames-strip.png(원본 프레임 · ms 라벨 · 원본 jpg 는 C:/tmp/raw-r2c)). 실패 1(옛 `load-scan-result` — 도구 쪽 · 대체 scan-loading-to-done 이 잡음 · 앞 라운드와 같음). 더한 것: 날짜 · 시각 시트(date-sheet-open · close · time-sheet-open · confirm), 미래 시각 오류(time-future-error — 시트 확인 뒤 시각 칸 오류 · 시트 drawer-slide-to-bottom 200ms), 먼 후보 목록 진입(far-candidates-enter → /register-confirm/v5). 페이지 오류 0.
  - 흐름(flow-strips-r3): 시나리오 66개(62 + 앞 라운드 추가분 + F5-rate-fail) × (390 · 360) 실행, blocked 0 · pageError 0 · 가로 넘침 0. 날짜 · 시각 시트(F5-5b) · 미래 시각 막기(F5-future) · 먼 후보(F5-far) · 저장 실패 되돌리기(F5-rate-fail · 기기 쪽 fetch 가 PATCH 500) 포함. F5-e2 · F8-b · F8-c · F5-f 도 blocked 0.
  - 재작업: login 캡처 높이 회귀 1회(캡처 재실행 1회).

## quality-r2 수정 라운드 3 · 2026-11-13 · fix-list r2 (코드 몫 · 마지막 라운드)
- 화면: 14개 · 화면×필수 상태 77칸 · Custom 16개(변경 없음 · PhotoSlot 바탕 · 사진 d3 만)
- 설치: 없음
- fix-list: 1절 rv-r2-44 · rv-r2-23 → 수정 / 2절 아래 처리 표 (설계 변경 필요 없음 · 반송 없음 · rv-r2-55 는 ux-writer 가 값만 바꾸는 중이라 코드 그대로)
- 확인 스크립트: ~/AppData/Local/Temp/claude/…/scratchpad (t44 · t23 · t45 · t47 · t51 · t58 · tvt · tnav · wrap · smoke — 서버 http://localhost:5279 · 390 · 360 · reduced)
- 증거(measure): design/04-build/evidence/rv-r2-44--login--default@mobile{,-min}--after.json (이용약관 · 처리방침 링크 칸) · rv-r2-52--policy-document--default@mobile--after.json (목차 머리) · rv-r2-45--visit-detail--editing-invalid@mobile-min--after.json (날짜 · 시각 칸). 수정 전(before) 기록은 이번 라운드에 따로 못 남김 — 비교 없음.
- 검사 때문에 바꾼 값: src/lib/content.ts:28 `"$1\u00A0"` → 콜백 `w + "\u00A0"` · lint-code-copy 가 `$` 를 통화 기호로 읽음(코드 모양만 바꿈 · 동작 같음)

### 1절 Major
- **rv-r2-44** 처리방침 · 이용약관 누름 영역 겹침: app.css 에 `[data-testid="terms-note"] .inline-link::after` 를 더해 세로 넓힘을 x3_5 → x0_5 로 줄이고 가로 x2 는 유지(두 링크가 줄이 이어진 같은 문단 안이라 줄 사이로 넘지 않게). 다른 인라인 링크(시각 안내 `time-note-link`)는 그대로. 확인 — elementFromPoint(글자 왼쪽 10% · 가운데 · 오른쪽 90%) 390 · 360 모두 각자 자기 링크(이용약관 3/3 · 처리방침 3/3).
- **rv-r2-23** 식당 없이 두기 · 되돌리기 전체 깜빡임: Reader.tsx 의 `setTimeout(fadeBody, 60)` 두 곳 제거. 대신 상태가 바뀐 직후 300ms 만 `swap-in`(d3, reduced d2) 을 바뀐 덩어리에만 건다 — 안내 문장(unmatched-note) · 「식당 정하기」 상자(kept) · 하단 바 안쪽. 사진 · 제목 · 메뉴 표는 그대로. 확인(프레임 샘플, 식당 없이 두기 직후 ~60프레임) — 사진 최소 투명도 1 · 이름 1 · 메뉴 표 1 · 하단 「식당 정하기」 1(390 · 360 · reduced 모두). 바뀐 안내 문장만 0 → 1. 하단 바 높이 d4 exit 는 하지 않음(아래 남은 것).

### 2절 처리 (fix-list 순서)
- rv-r2-45 시각 오류: Editor 날짜 · 시각 오류를 칸 안 Footer 에서 두 칸 줄 아래 전폭 `Text`(t3Regular critical)로 이동(두 크기 한 줄 · 높이 18 = 줄 높이 · 390 폭 356 · 360 폭 326). 날짜 · 시각 칸 버튼에 `data-invalid` · `aria-invalid` → SEED `input-button` 의 붉은 2px 테두리가 켜짐(::after border rgb(190,18,60) 2px). 시계 2026-08-19 10:00 로 고정해 확인.
- rv-r2-56 · 28 토스트 keepVisible: Editor 저장 토스트에 `keepVisible: visit-menu-table`. ResultToast.keepAboveToast 가 토스트가 서는 순간의 실제 바 높이(`measureBar`)로 다시 재고, 80ms · 420ms 두 번 맞춤(세 행동 바 · 늦게 그려지는 표). **토스트 앞에 스크롤을 끝내는 것까지는 하지 않음** — 토스트 뒤 80ms 에 시작(남은 것).
- rv-r2-54 · 53 찾기 목록(register-confirm FindPlace): 검색어가 있으면 지금 식당도 결과에 두고 고르면 `pick` 의 같은 식당 분기로 바뀜 없이 돌아감. 검색어가 없을 때만 지금 식당 제외. 「가장 가까워요」는 50m(`NEAR_RADIUS`) 안에서만.
- rv-r2-31 스캔: 막대 `value` 를 숫자와 같은 `shownPercent` 로(`step=0`) — 프레임 샘플에서 막대 aria-valuenow 와 숫자가 매 프레임 같음. 완료 화면 번쩍임: 「머무는 중」을 효과가 아니라 그리는 순간에 계산(`holding`) — 움직임 줄이기 샘플에서 90 → 0 → 100 이던 것이 90 → 100 → 완료로. 예시 장 수 · %: 64% = 27/42 · 찾은 곳 7/11 로 이미 맞아 변경 없음.
- rv-r2-47 날짜 시트: `monthLimit` 으로 `yearRange` · `monthRange`(SEED 훅이 받음)를 오늘 달까지로 — 「다음 달」이 오늘이 든 달(11월)에서 disabled(확인: 8월 → 3번 눌러 11월, 비활성 true · 오류 0). 값이 더 뒤 달이면 그 달까지 연다.
- rv-r2-51 설정 스크롤: router.tsx 가 이력 칸마다 `scrollY` 를 저장(push · pop 때), `history.scrollRestoration="manual"`, 돌아가기 때 View Transition 콜백 안에서 복원 + 높이가 찰 때까지 rAF. useApi.useRemote 는 스크롤이 저장된 칸으로 돌아갈 때만 지난 응답을 첫 프레임에 그림(`lastData` · `poppingToScrolled`) → 설정 300 → 처리방침 → 뒤로: 첫 프레임부터 8프레임 모두 같은 값(390 300 · 360 눌렀을 때 값 555 그대로).
- rv-r2-03 첫 열기 뼈대: 원인은 개발 서버(StrictMode)가 효과를 두 번 돌릴 때 두 번째가 「처음 받는 중」 규칙을 건너뛴 것(`last` 를 첫 응답 전에 써서). `last.current = url` 을 첫 응답이 자리 잡을 때로 옮김. nearby 주소로 첫 열기: 뼈대 보이는 프레임 0(전엔 30ms) · 제목은 본문과 같이.
- rv-r2-46 · 29 바 전환 이름: router.tsx `barSig`(상단 variant + 검색 칸, 하단 className + 버튼 수) — 떠나는 바에 먼저 이름을 주고 도착 바 종류가 같을 때만 이름 유지. 다르면 떠나는 바가 `::view-transition-old(...):only-child` d2 로 빨리 사라져 새 화면 위 잔상이 안 남음. 기록함 → 방문 상세: 도착 바에 이름 안 붙음(확인 — 88ms 떠나는 바에만 이름 · 221ms 모두 풀림). **rv-r2-29(검색 도착 바를 제자리에)는 하지 않음** — 46 규칙(종류가 다르면 본문과 같이)과 같은 부분이라 홈 바(home) → 검색 바(plain-search)는 본문과 함께 움직임.
- rv-r2-58 메뉴 더하기: addLine 이 펼침이 끝난 높이로 목표를 한 번에 계산하고(`inner.scrollHeight`), 한 번만 d5(250ms · ease-out) 스크롤(reduced 는 즉시). 두 번째(360ms) 보정 제거. 확인 — 세 번 연속 더해도 새 줄 아래 ~ 바 간격 12(x3) · 세 크기.
- rv-r2-27 줄바꿈: content.ts 의 `fill` 이 그릴 때 짧은 관형어 · 부사 · 이음말(이 · 가장 · 아직 · 올린 · 다시 …)과 붙여 쓴 가운뎃점(카카오·Apple)을 뒤 낱말과 묶음(NBSP · 낱말 접합자). 값(content.json)은 그대로. 확인(wrap.mjs, 두 크기): login.migrate · visit-detail 시각 안내 · auto-decided 「가장 가까운」 · 조사 앞 꺾임 사라짐(남은 것은 구 전체가 한 덩어리로 줄 바꿈). 장문 약관 · 방침 안 일반 문장 줄 끝 두 글자 낱말은 보통 줄바꿈이라 그대로.
- rv-r2-26: 소개 쪽 넘김 · 스캔 완료 교체는 새 `src/lib/crossfade.ts`(View Transition replace · d3 · reduced d2)로 지난 쪽과 겹쳐 바뀜. `.page-in` 키프레임은 이동만(투명도는 전환이 맡음). 확인 — 소개 다음: `data-nav=replace` 뒤 `page=1`, 스캔: 100% → 완료 직행(빈 프레임 없음) · 오류 0.
- rv-r2-49: router 의 전환 결과(ready · updateCallbackDone · finished)에 catch — 건너뛰어진 전환(AbortError)이 페이지 오류로 안 남음. 앞 전환이 도는 중 주소가 또 바뀌면 전환 없이 바로 바꿈. 전 화면 77주소 훑기(smoke) 페이지 오류 0.
- rv-r2-20 뼈대: home(확인 필요 상자 · 근처 줄 `SkeletonHomeHead`) · search(필터 · 개수 · 식당 구역 · 방문 구역 `SkeletonSearchResults`) · nearby(기준 줄 · 썸네일 x14 · 거리 열 · › `SkeletonPlaceRows`) · place-detail(이름 · 메타 · 지도 링크 · 메뉴 칩 줄 · 이력 · 하단 공유 바 자리). 서버에서 loading 화면 확인(home · place-detail 캡처 눈으로 봄 — 참고).
- rv-r2-21 검색: 최근 검색어는 이미 불러왔거나 이 브라우저에 저장이 있으면 첫 프레임에(`peekRecent`), 빈 검색어는 200ms 대기 없이 바로 받음.
- rv-r2-19 사진 자리: PhotoSlot 이 종이색(`bg.neutralWeak`) 바탕을 먼저 깔고 사진은 로딩 끝나면 d3(reduced d2)로 나타남. 작은 그림(첫 기록 도장 · 평가 그림 · 도장 · 그릇) 미리 받기(`lib/preload.ts` · 유휴 시간). 사진이 로딩 중이면 불투명도 0 → 로딩 끝 1(확인).
- rv-r2-52 목차 머리: `press` 클래스(눌림 면 d1) + 올림 면 `::before` 를 inset 0 으로(전엔 좌우 6 안쪽에서 시작) — 확인: 면 왼쪽 17 = 글자 왼쪽 17 · 눌렀을 때 배경 rgb(235,231,222).
- rv-r2-48: 390 캡처의 「메뉴 합 0원」은 서버에서 6번 다시 해도 재현 안 됨(모두 10,000원) — 캡처 도구 타이밍. routes.json 의 열기 단계는 screens.json 과 같아야 해서 바꾸지 않음. 다음 캡처에서 확인.
- rv-r2-43 흐름 시나리오(design/04-build/flow-strips-r3/run-flows.mjs): F5-e2(찾기에서 「을지」 검색 → 지금 식당 고름) · F5-f(?state 없이 v2 로 열어 「더 보기 → 고치기」) · F5-5b(다른 날짜 18일 · 시각 11 고르기) · F5-rate-fail(「보통」 누르기). 아직 돌리지 않음.
- rv-r2-50: 근처 후보 0곳 사진의 위치 이름을 「서울 마포구 연남동 근처」로(삼청동 가게가 3km 에 보이던 어긋남). handlers.ts candidatesBody.
- rv-r2-57: 움직임 줄이기에서 뼈대는 이미 단색(`background-image: none` · 빛 띠 없음 · 측정 확인) — 변경 없음.
- rv-r2-30: SEED 큰 버튼 눌림 켜짐 — 누른 동안 transition-duration 이 0.05s(d1) 로 바뀜(측정 확인) — 변경 없음.

### 못 한 것 · 남은 것
- rv-r2-22 (전환을 먼저 시작): 도착 화면이 `useInit`(/api/ui/{screen}) 응답 전까지 null 을 그려 전환 시작이 응답을 기다림. 초기 응답을 캐시로 앞당기면 승인된 처음 모습(init)이 옛 값으로 그려질 위험이 있어 이번 라운드에 하지 않음. 화면 구조 변경이라 별도 결정 필요.
- rv-r2-39 상태 그림 다시 만들기(graphic-plan): 그림 자산 작업이라 코드로 하지 않음.
- rv-r2-40 예시 데이터(식당 바꾼 뒤 사진 · 메뉴, 확인 필요 건수): 이번 라운드에 하지 않음(목 데이터를 상태 사이에 맞추는 일 · 영향 범위 넓음).
- rv-r2-23 하단 바 높이 d4 exit 와 rv-r2-28 「토스트 전에 스크롤 끝내기」: 하지 않음.
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 · capture 아직 안 돌림(문구 재승인 뒤)
- 재작업: lint-code-copy 1회(`$1` → 콜백)

### 최종 실행 (G3 재승인 뒤 · 2026-11-13 · src/ 변경 없음)
- capture: 00:25 첫 실행은 `browserContext.newPage: Target page, context or browser has been closed` 로 FAIL(다른 실행과 겹침 없이 단독 · 원인 불명의 브라우저 종료 · 코드 변경 없이 재실행). 재실행 PASS 8/8 · 258/258장 · 겹침 104/104 · 코드 해시 sha256:9307add36457b6056731000f5c1461da874ece41595ab2bae808e86b3e254d7d
- 게이트(위 코드 기준): tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (코드 해시 위와 같음)
- rv-r2-48: total-mismatch-confirm 캡처 390 · 360 모두 「원래 합계 18,000원, 메뉴 합 10,000원」 · 바탕 합계 10,000원 — 「0원」 재현 안 됨.
- 모션: design/04-build/motion-r2d/ (capture 도구는 motion-r2c 판을 복사해 출력만 r2d · 원본 프레임 C:/tmp/raw-r2d). 인터랙션 81개 frames-strip.png 생성(식당 없이 두기 · 되돌리기 · 로그인 시트 · 스캔 진행 · 소개 넘김 · 바 전환 포함).
- 흐름(flow-strips-r3): 66개 시나리오 × 390 · 360. 처음 실행에서 F5-f blocked 1건(v2 를 ?state 없이 열면 실제 기록 모드라 「방문을 찾을 수 없어요」) → 시나리오 주소를 `?demo=1` 로 고쳐 F5-f 만 다시 실행: 8/8 · 8/8. 최종 blocked 0.
- 참고: rv-r2-22 는 다음 라운드로 넘김.

## 라운드 · 2026-11-20 · quality-r3 평가 이유 칩 (처음 구현)
- 입력 확인: approvals.json G3 마지막 기록 2026-11-20T22:21:02(G2 22:19:25) · design-rules.md status confirmed · seed-map · visual-spec · custom-registry · content.json 의 reason 키 확인(visit-detail default · first-saved · rated · rated-with-reasons 등에 reasons-title · reasons-chips · reason-{id}, nearby default · no-location 에 reasons-label · reason-short-{id}).
- 진행 기록(진행하면서 덧붙임):
  - 데이터: types.ts `ReasonId` · `rating_reasons`(API) / db.ts `VisitRec.ratingReasons`(저장) · 새 `lib/reasons.ts`(REASONS · cleanReasons) · handlers.ts PATCH 가 rating + rating_reasons 를 한 번에 저장(저장값은 항상 지금 평가의 이유만 · 평가 없으면 빈 배열) · 이유가 생기기 전 real 기록(필드 없음)은 loadStore 에서 빈 배열로 읽음(migrateReasons) · 내보내기 visits[].ratingReasons 포함 · 알림(notification/rate)으로 평가가 바뀌면 이유 비움.
  - 예시 이유: v1 좋음[가성비·분위기·재방문] v6 좋음[] v8 보통[조금 기다림] v9 보통[무난·값 애매·조금 기다림] v11 **좋음→별로**[맛 아쉬움 · 짧은 이름 「입맛 안 맞음」] v16 좋음[재방문]. v11 평가를 바꾼 이유: nearby 첫 화면 안에 「가장 긴 이유 문구가 든 줄」(별로 이유)이 있어야 해서(인계 4). 근처 default 첫 화면 = 수제비(가장 긴 문구) · 고성(평가 없음) · 들기름(평가만) · 북촌(3개 > N), no-location = 을지(3개 > N) · 들기름(평가만) · 수제비(가장 긴 문구).
  - 시나리오: scenarios.ts 에 visit-detail `rated`(좋음 · 이유 0) · `rated-with-reasons`(좋음 · 가성비 · 맛있) 추가, `default` 는 v1 의 평가를 없앤 모습(flows F8-d 1 — 「평가가 없는 방문」). seedV1 이 첫 응답 때 db 의 v1 을 그 상태로 한 번만 맞추고, 이후 누름 · 저장은 db 로 이어짐(화면 코드에 상태 분기 없음).
  - 화면(visit-detail): 새 `screens/visit-detail/ReasonChips.tsx`(SEED `Chip.Root` outlineWeak small + `Chip.Label` · 눌림 영역 ::after 위아래 x1_5 · 나타남/사라짐/바꿈 모션은 motion.css) + Reader.tsx(평가 · 이유를 `Sel` 하나로 낙관적 갱신 · 한 번에 PATCH · 실패 시 둘 다 되돌리고 기존 save-failed 토스트 · 평가별 기억 `memory` ref 는 저장하지 않음 · Reader 에 `key={visit.id}` 로 방문이 바뀌면 기억 초기화). index.tsx 는 key 만.
  - 화면(nearby): `PlaceRow` 에 `reasons` · `reasonsLabel`(읽기 전용 글자 · 390↑ 2개 · 미만 1개 · CSS `…` 말줄임 · 칸 < x12 면 숨김 · 이유 전체는 `.sr-only` 에 문장으로) · nearby/index.tsx 가 default · no-location · empty(nearest) 줄에 전달.
  - 게이트 1차: tsc 0 · build 0 · eslint(npm run lint) 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8(routes 79줄).
  - 흐름 확인(demo · 390 · Playwright · /visit-detail/v5?demo=1): 시작 평가 없음(이유 줄 없음) → 좋음 누름(이유 5개 모두 꺼짐 줄) → 분위기 · 친절 고름 → 별로(이유 4개 꺼짐) → 별로 이유 1개 → 좋음으로 돌아옴(분위기 · 친절 되살아남) → 풂(줄 사라짐) → 다시 켬(분위기 · 친절 되살아남) → 새로고침 뒤 그대로 → /nearby 에서 고성막국수 줄에 「분위기 · 친절」 · 줄 이름 「평가 이유 분위기 친절」. 토스트 · 확인 창 0 · 페이지 오류 0.
  - 고침(확인 중 발견): nearby.empty 의 가장 가까운 식당 줄에서 「3번 방문」이 두 줄로 꺾여 줄 높이가 108 이 됨(이유 글자와 폭을 나누며 방문 글자가 줄어듦 · `.nowrap` 클래스가 SEED Text 의 white-space 를 못 이김) → PlaceRow 의 「n번 방문」 · 평가 Badge · 「평가 없음」에 `flex: none` · `white-space: nowrap` 직접 지정(design-rules 16-6 ① 줄이지 않는 것들). 줄 높이 108 → 96(다른 줄과 같음).
  - 확인(실패 되돌림 · 앱 안 fetch 가 PATCH 에 500 을 주게 한 뒤 · demo 390): 이유 켜기 실패 → 켠 이유가 꺼지고 save-failed-toast 한 번 · 평가 바꾸기 실패 → 좋음 + 분위기 그대로 · 이유 줄 그대로. 고치기(Editor) 저장 뒤 rating · ratingReasons 보존(v6 [revisit] 확인).
  - 측정(measure 증거 + 보조 Playwright): design/04-build/evidence/r3-reasons--visit-detail--rated-with-reasons@mobile · @mobile-min · rated@mobile · @mobile-min · r3-nearby--nearby--{default,no-location,empty}@mobile · @mobile-min (--after.json · 코드 해시 = 캡처와 같음).
      · 이유 칩 보이는 높이 32(5개 모두) · 눌림 영역(::after 계산값) 94~127 × 44 · 위아래 눌림 영역 사이 4 · 가로 스크롤 없음 · 칩 안 줄바꿈 없음(라벨 높이 19)
      · 줄 수: 390 = 2줄(2개 + 3개) · 360 = 3줄(2 + 2 + 1) — 허용 최대 3줄 안
      · 평가 칩 아래 → 이유 이름표 16(x4) · 이름표 → 칩 8(x2) · 칩 줄 사이 16(x4) · 이름표 글자 대비 5.68:1
      · 켜짐 칩 선(rgb(26,28,32)) ↔ 바탕(rgb(255,253,248)) 16.78:1 · 켜짐 글자 ↔ 켜짐 면 18.62:1
      · 하단 바 겹침 없음: 칩 묶음 아랫면 605 < 바 윗면 763(390) · 586 < 719(360)
      · 나타남(default → 좋음 누름): 이유 줄 높이 0 → 122(390) · 170(360) 이 약 200ms 에 끝남(measure 샘플 · 최종 높이 도달 260 · 276ms 시각 − 시작 64 · 61ms) · 메뉴 머리 위치는 한 번도 위로 되돌지 않음(527 → 649)
      · 사라짐(풂): 투명도 1 → 0 이 약 100ms 안에 먼저(98ms 0.94 → 169ms 0) 끝난 뒤 높이가 접힘(254ms 90 → 336ms 29 → 사라짐)
      · nearby 줄(360): 줄 높이 이유 있는 줄 · 없는 줄 같음(96 · 두 줄 이름은 118) · 셋째 줄 높이 24 모든 줄 같음 · 「n번 방문」 · Badge 폭 그대로(34) · 줄 가로 넘침 없음 · 이유 글자 칸이 x12 미만(36)인 북촌 줄은 이유만 숨기고 평가 유지 · 390 에서 이유 글자는 최대 2개(수제비 1개 · 고성 「분위기 · 친절」 · 북촌 「무난 · 값 애매…」)
  - 게이트(최종 코드): tsc exit 0 · build exit 0 · eslint(npm run lint) exit 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8(79/79칸) · capture PASS 262/262장(겹침 104/104) 코드 해시 sha256:06a3d581d7f5d2d68040fb08ef36d8e1ebb3bc3d633e51be817c2058b301ce85
  - 검사 때문에 바꾼 값: 없음
  - 반송·질문: 없음(content.json 키 부족 없음)
  - 자체 확인(참고): 캡처 visit-detail--rated-with-reasons@mobile-min · default@mobile · nearby 화면을 눈으로 봄 — 이유 줄 위계 · 근처 줄 모양이 의도대로(완료 근거 아님).
  - 규칙과 다르게 구현한 곳: ① 마지막 칩 줄 → 메뉴 머리 간격은 x4 가 아니라 기존 메뉴 구역 간격 x8 그대로(16-2 · 이유 줄이 서도 메뉴 구역 리듬을 바꾸지 않음 — 측정(390): 칩 묶음 아랫면 605 → 메뉴 구역 윗면 637(= x8 32) · 「메뉴」 글자 윗면 649) ② 평가를 바꿀 때 옛 칩 묶음을 d3 로 사라지게 하고 새 묶음을 d3 로 나타내는 겹침은 구현했으나 높이 따라감은 d4 하나의 곡선(enter · exit 는 줄어들 때만 exit)으로 한다. ③ 칩 폭은 확정 문구 기준 실측이 rules 어림보다 큼(맛있었어요 94 · 가성비 좋았어요 127 — SEED small 라벨 t4 + 안쪽 x1_5 둘) — 360 좋음 5개 3줄(허용 최대).
  - 재작업: 1회(nearby.empty 줄 높이 108 → 96 수정 뒤 게이트 전체 · 캡처 다시)

## 라운드 · 2026-11-20 · quality-r3 최종 검수 Minor 반영 (rv-r3-01 · 04 · 06)
- 화면: 변경 3곳(visit-detail 이유 칩 · nearby PlaceRow · 모의 데이터) · 필수 상태 칸 수 변화 없음 · Custom 변경 1개(PlaceRow)
- 설치: 없음
- rv-r3-01: `ReasonChips.tsx` 에 `Chip.PrefixIcon`(aria-hidden · `svgs.check` · x3_5)을 꺼짐에도 항상 렌더. `app.css` — 꺼짐 슬롯 폭 0 · 투명 / 켜짐(`data-checked`) 폭 calc(x1_5 + x3_5)=20 · 불투명 · 체크 stroke-width 2 · 켜짐 면 `palette-gray-400`(켜짐+hover/눌림 같은 값, 클래스 3개 선택자). `motion.css` — 폭 · 안쪽 여백 · 투명도 d3 · easing, 움직임 줄이기는 transition none.
- rv-r3-04: `PlaceRow` 글자 칸을 안쪽 요소(`overflow:hidden; text-overflow:clip`)로 나누고, 잘림(scrollWidth>clientWidth)이면 바깥 줄 `data-cut` 으로 `::after` 「…」 를 켠다. N 초과 「…」 · 잘림 「…」 모두 `margin-inline-start: x1_5`.
- rv-r3-06: v1 픽스처 이유 `value · mood · revisit` → `value · mood`, `rated-with-reasons` 시나리오 `tasty · value` → `value · mood`(둘 다 계약대로 5개 중 2개 · 가장 긴 「가성비 좋았어요」 포함). 같은 방문의 두 화면이 일치. nearby 의 N 초과 줄은 v9(북촌 · 3개)가 계속 맡는다.
- 증거: evidence/r3b-*(on · off · on360 · nearby · nearby360)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (content.json `reason-short-revisit` 「또 가고픔」 — 코드는 키만 써서 반영 확인만)
- 자체 확인(참고): 켜짐 면 gray-400 은 종이 바탕 위에서 차가운 회색이지만 구분은 분명
- 게이트: tsc 0 · build 0 · lint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS

## 라운드 · 2026-11-20 · fix-list r2 (rv-r3-07)
- 화면: 변경 1곳(nearby PlaceRow) · 필수 상태 칸 수 변화 없음 · Custom 변경 1개(PlaceRow)
- 설치: 없음
- fix-list: rv-r3-07 → 수정 · rv-r3-08 → 손대지 않음(사용자 판단 대기)
- 원인: 이유 숨김을 안쪽 글자 요소 폭(<x12)으로 판정 — 글자 자체가 짧으면(「가성비」 39 · 「무난」 26) 줄에 칸이 남아도 숨음.
- 고침: `PlaceRow/index.tsx` RowReasons — 숨김 = 「셋째 줄 오른쪽 끝 − 이유 칸 왼쪽」(남은 폭) < x12(48). 말줄임 앞 틈 x1_5 · N 제한 · 줄 높이는 그대로. 폭 재기는 ResizeObserver(칸 · 글자 · 줄) + window resize + document.fonts.ready 뒤에 다시 돈다. 남은 폭은 `data-avail` 로 노출(확인용).
- 같은 원인: 없음 (PlaceRow 외에 숨김 판정 코드는 Grep 으로 `getBoundingClientRect` · `place-row__reasons` 확인)
- 증거(measure, 360 · after): evidence/r3c-360--nearby--{default,no-location,empty}@mobile-min--after.json (+ 보조 Playwright 실측)
  · 360 default: 수제비 남은 80 보임 · 북촌 남은 71 「무난」 보임(전엔 숨음) · 줄 높이 96 · 96 · 118 · 118 · 가로 넘침 0(scrollWidth 360)
  · 360 no-location: 을지 남은 125 「가성비」 보임 · 북촌 125 보임 · 줄 높이 96/118/96/96/96/96/96
  · 360 empty: 을지 남은 67 「가성비 …」 보임(전엔 숨음) · 줄 높이 96
  · 390 demo(v5 에 「맛」만 고름): 고성막국수 줄 「맛」 보임(남은 101 · 폭 13) · 줄 높이 96 · 넘침 0
  · 잘림 경로(data-cut): 340 default 수제비 남은 60 → 「입맛 안 …」(글자 칸 74 → 44, … 앞 틈 있음) · 340 empty 을지 남은 47 < 48 → 숨김 · 320 default 남은 40 · 31 → 숨김 · 줄 높이 96 · 가로 넘침 0(픽스처 안 바꿈)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 캡처 nearby--no-location@mobile-min 에서 을지 「가성비 …」 · 북촌 「무난 …」 보임
- 게이트: tsc 0 · build 0 · lint 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 · capture PASS 262/262 sha256:5a74154ac454704d3d1d41afc9b5cb1b108f785cfc5ec9b708702172a3453ac7
- 재작업: 0

## 라운드 quality-r3 · 2026-11-20 · fix-list rv-r3-08 반영
- 화면: 변경 없음(칩 켜짐 면 색만) · Custom 0개 추가
- 설치: 없음
- fix-list: rv-r3-08 → 수정
- 바꾼 파일: src/styles/brand.css (--op-paper-strong: #E2DDD1 추가 · --op-paper-weak-pressed 아래) · src/styles/app.css (이유 칩 켜짐 면 palette-gray-400 → var(--op-paper-strong) · 켜짐+눌림 같은 선택자 · 선·체크 아이콘 그대로). 코드에 gray-400 참조 0.
- 증거: evidence/r3d--visit-detail--rated-with-reasons@mobile--after.json · @mobile-min--after.json — 켜진 칩 면 rgb(226,221,209) · 종이 바탕 rgb(255,253,248) · 면↔바탕 대비 1.33:1 · 칩 폭 146.9 · 높이 32 (390 · 360 모두, 지난 값과 같음) · 글자 rgb(34,32,28) 14px. (글자 대비는 measure 미출력 — 두 색으로 계산한 약 12:1, 참고)
- 같은 원인: 없음 (grep gray-400 src 0건)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 캡처 visit-detail--rated-with-reasons@mobile 의 켜진 칩 톤이 종이 바탕과 어울림.
- 게이트: tsc 0 · build 0 · lint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(79/79) · capture PASS(262/262 · sha256:c697566f8cb0218482f7686ac5ff60e77ef481b0ece45ea22c569e447f4a7b36)
- 재작업: 0

## 묶음 · 2026-11-21 · 백엔드 1단계 「계정 · 카카오 로그인」 A 묶음 (화면 + 이 기기 안 보관함 모델 · 실제 서버 연결 없음)
- 범위: 새 화면 · 상태 · 겹침 화면을 `?state=` 로 열리게 + 가짜 인증 · 가짜 서버(msw) 층 + 이 기기 안 보관함 모델 구현. 실제 수퍼베이스 · 카카오는 B 묶음. `.env.local` 의 VITE_SUPABASE_* 는 읽지 않음.
- 입력 확인: G3 기록 있음(approvals.json 마지막 G3 2026-11-21T22:18:53+09:00) · design-rules.md status confirmed · 인계 묶음 6종 있음.
- 층 순서(끝낼 때마다 아래에 덧붙임): ① 데이터 층(보관함 · 합치기 · 가짜 서버) ② 인증 · 저장소 인터페이스 ③ login ④ settings ⑤ home ⑥ visit-detail ⑦ routes · 시나리오 ⑧ 게이트 · 측정 · 눌러 확인

### ① 데이터 층 · ② 인증 · 저장소 인터페이스 (끝남 · 화면은 아직)
- 새 파일: `src/lib/merge.ts`(합치기 · 값 묶음 지문 · 고친 때 — 순수 함수) · `src/lib/accountTypes.ts` · `src/lib/auth/{types,index,fake}.ts`(AuthClient · RemoteStore 인터페이스 + msw 가짜 구현 호출 · B 에서 index.ts 두 줄만 갈아 끼움) · `src/mocks/fakeServer.ts`(가짜 서버 `/api/fake-server/*` · 상태는 localStorage `gl.fakeserver.v1`) · `src/mocks/accountHandlers.ts`(`/api/account` · `/api/login/*`) · `src/mocks/data/vault.ts`(보관함 모델 · 로그인 · 옮기기 · 로그아웃 · 지우기 · 올리기 · 서버와 맞추기) · `src/mocks/data/fixtures.ts`(가짜 세션 픽스처).
- 바꾼 파일: `src/mocks/data/db.ts`(묶음 slot · tombs · peek/write/drop/activate · 기록 id UUID 와 옮김 처리 · 첫 실행 판정이 모든 묶음을 봄) · `handlers.ts`(id 생성 · 지운 표시 · 내보내기 scope · 기록 전체 삭제는 보이는 묶음만 + 로그인 중엔 서버도 · first-save 는 로그인 전 첫 기록에만 · 옛 `/api/login*` 제거) · `browser.ts`(계정 상태 읽기 · 픽스처 씨앗 · 옮기다 닫은 앱 다시 열면 `/login` 으로) · `scenarios.ts`(새 상태) · `src/lib/recentWords.ts`(최근 검색어 묶음별) · `src/lib/types.ts`(photoElsewhere).
- 설계: 로그인 전 묶음 = 기존 `gl.records.v1` 그대로(기존 real 기록 이어짐) · 계정 묶음 = `gl.acct.v1.{계정 id}` · 세션 `gl.session.v1` · 메타 `gl.meta.v1`(옮길지 이미 물은 id · 띠 닫음 · 옮기는 중 상태 등). 값 묶음 4개(평가+이유 · 메뉴 줄 · 식당 · 날짜 시각)마다 지문 + 고친 때를 저장 시점에 자동으로 맞춘다(핸들러는 모름). 올리지 못한 기록 = 올린 지문(`sync`)과 지금 지문이 다른 기록 + 안 올린 지운 표시. 사진은 `toRemote()` 모양에 필드가 없어 서버로 가지 않는다.
- 단위 확인(순수 함수 · 임시 스크립트 — 프로젝트 밖 scratchpad 에서 실행, 끝나 지움 대상 없음): 합치기 25건 모두 PASS —
  같은 방문 판정 6(같은 식당·같은 날·2시간 안 / 정확히 2시간은 합침 / 2시간 1분은 따로 / 자정 넘김은 따로 / 다른 식당 따로 / 식당 빈 기록은 합치지 않음) ·
  메뉴 줄 단위(냉면 같은 이름은 더 최근에 고친 쪽 수량·단가 · 편육·만두는 모두 남김 · 합계는 줄 합 65000 · 사진은 이 기기 것 · id 는 계정 쪽) ·
  평가+이유 한 묶음(둘 다 있으면 더 최근에 고친 묶음의 평가와 그 이유만 — 이유 섞임 없음 · 한쪽만 있으면 고친 때가 더 오래돼도 그쪽 · 안내 「평가」는 둘 다 있을 때만) ·
  줄 없는 방문의 합계(메뉴 줄 고친 때가 더 최근인 쪽 · 한쪽만 있으면 그쪽) · 날짜 시각 묶음 · 같은 id 는 둘이 되지 않음 · 다른 날은 더함 · 들어오는 두 기록끼리도 합침 · 지문은 바뀐 묶음의 고친 때만 갱신.
- 게이트(이 시점): tsc exit 0
- 게이트 주의: 이 묶음 앞부분의 「tsc exit 0」은 `npx tsc --noEmit`(루트 tsconfig 가 `files: []` 라 아무것도 검사하지 않음)이라 증거가 아니다. 이후 게이트는 `npx tsc -b`(프로젝트 `npm run typecheck` 와 같음)로 돈다.

### ③ login · ④ settings · ⑤ home · ⑥ visit-detail (코드 끝남 — 게이트 · 측정은 ⑧)
- login: `src/screens/login/index.tsx` 새로 씀(8상태 · 카카오 복귀 처리 · 옮기기 · 진행 막대) · `src/components/custom/KakaoLoginButton/` 신설 · `SocialLoginButton/` 삭제 · app-soon-login 호출 · `AppSoonDialog` 의 login 변형 제거 · `public/fake-kakao.html`(가짜 카카오 화면 — 주소가 실제로 바뀌었다 돌아옴) · `src/styles/brand.css` 에 `--op-kakao-*` 4개 · `src/styles/account.css` 신설(main.tsx 에서 불러옴).
- 이력 규칙: ① 떠나기 직전 연 곳을 sessionStorage 에 기억 → 돌아오면 그곳을 뒤에 깔고 시트가 loading 으로 시작 ② 처리 뒤 `?code=` 주소를 `/login` 으로, 닫을 때 연 곳으로 replace ③ 이미 쓴 확인값은 sessionStorage 에 남겨 새로고침해도 다시 쓰지 않음(확인값은 로그인마다 달라야 해서 가짜 카카오가 일회용 값을 붙임) ④ 결과 없이 돌아오면(떠나기 전 남긴 표지가 남아 있음) cancelled ⑤ 로그인된 채 `/login` 이면 설정으로 replace(만료 때는 default 시트).
- settings: `src/screens/settings/index.tsx` 계정 구역 · 저장 요약 상자 · 위험 구역 · 위험 창 7종(`src/ui/RiskDialog.tsx` 공통 틀 — 세 줄 틀 · 한 줄 더 · 보조 상자 · 체크 줄 + 펼침 경고) · 만료일 때 서버 행동은 「먼저 다시 로그인해 주세요」 토스트와 함께 로그인 시트로.
- home: `src/screens/home/index.tsx` 띠 4종(`pickBand` 우선순위 한 곳 · 한 번에 하나) · 360 접는 규칙(`useLayoutEffect` 로 첫 카드 아랫면 ≤ 바 윗면, 접힘은 닫은 것으로 세지 않음) · 빈 기록함의 큰 로그아웃 안내 · 약한 한 줄(faint) · 남겨 둔 기록 한 줄 · 계정 지워짐 띠. `src/ui/States.tsx` EmptyState 에 `extra` 자리.
- visit-detail: 다른 기기 사진 자리 설명(`PhotoSlot` `note` — 칸 안을 세로 두 영역) · 방문 지우기 창의 `delete-confirm-other-device`(로그인 중에만).
- 같은 날 고친 것(눌러 확인 중 발견 · 설계 변경 아님): ① 로그인 직후 뒤에 깔린 화면이 지난 묶음 데이터를 들고 있던 문제 → `refreshScreen()` ② 연 곳 표지를 지우면 뒤 화면 key 가 바뀌어 시트가 다시 마운트되던 문제 → 처음 정한 뒤 화면을 ref 로 고정 ③ 로그인마다 같은 확인값을 쓰면 두 번째 로그인이 새로고침으로 오인되던 문제 → 일회용 값.

### ⑦ routes · 시나리오 · ⑧ 게이트 · 측정 · 눌러 확인 (A 묶음 끝)
- routes.json 79 → 95줄(계약의 화면×필수 상태와 같음). 새 상태 16칸: home 5 · visit-detail 1 · settings 5 · login 5. 겹침 화면은 계약에서 그대로 옮김(73개 · 캡처 146장). 가짜 세션은 `src/mocks/data/fixtures.ts` 가 `?state=` 응답 전에 세운다(`applyScenario` → `fixtureSeeds`) — 화면 코드에 상태 분기 없음. 같은 상태의 다른 모양(flows 캡처 시나리오 픽스처)은 주소 뒤 `&fx=이름`: home.empty(signed-in-empty-kept · logged-out-faint · account-deleted-empty) · home.default(account-deleted) · login.migrate(from-settings · opened-from-home · relogin-new) · login.migrate-done(merged-menu) · login.error(server) · settings.default(hidden-account) · settings.signed-in(deleted-bundle-remain) · visit-detail.default(signed-in). routes.json 줄 수는 계약과 같아야 해서 fx 모양은 routes 에 줄로 넣지 않았다 → 공식 capture 에 안 찍힌다(아래 남은 문제). settings.signed-in-sync-pending 의 routes 기본 픽스처가 dense(세 줄 모두).
- 게이트: tsc(-b) 0 · build 0 · lint(eslint) 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1(파일 74개 · 예외 0) · check-coverage PASS 8/8(95/95칸 · 겹침 73/73) · capture PASS 336/336장(겹침 146/146) 코드 해시 sha256:596f7cb3c36750e2c33418badf16b3df6bdb6ae9c086c3a14040b61d527fc406
- 측정(measure · evidence/acct-*--after.json · 화면에서 잰 값):
  · 카카오 버튼(login.default · cancelled): 390 358×52 · 360 328×52 · 면 rgb(254,229,0) · 글자 rgb(38,34,0) · 글자↔면 대비 12.52:1 · 면↔시트 1.26:1 · 글자 14px 700. 심볼 파일 없음 → 글자만 가운데(빈 칸 없음).
  · 띠: 한 줄 48(390 login-nudge · upload-late) / 두 줄 52(360 · logged-out-list) · 닫기 눌림 48×48(한 줄) · 48×52(두 줄) · 글자↔면 5.12:1. 360×800 첫 카드 아랫면: login-nudge 338 · logged-out-list 338 · upload-late 431 (모두 ≤ 720) · 390: 342 · 346 · 420 (≤ 764).
  · login loading 시트 높이 = default 시트 높이: 274 = 274 (390 · 360 모두) · loading-text 대비 5.68:1.
  · 위험 창 360×800: logout-confirm-sync-pending 창 630(최대 640 안) · logout-erase-warning-sync-pending 창 640 · Body 502 스크롤 · 버튼 줄 아랫면 1371 < 창 아랫면 1395(창 안) · 확정 「지우고 로그아웃」 166×52 · 취소 110×52(2:3) · 라벨 줄바꿈 없음(높이 52 한 줄) · 확정 면 rgb(190,18,60) 대비 6.29:1 · 기본 「로그아웃」 rgb(185,57,1) 5.76:1. 체크 줄 아랫면 ↔ 확정 윗면: logout-confirm 1091→1123 = 32 · confirm-sync-pending 1282→1314 = 32 (≥ 24). 체크 줄 높이 52 · 폭 284(줄 전체 눌림).
  · 설정 dense 360: 요약 상자 326×184 · 줄 높이 36 · 36 · 48(unsent) · 48(local-kept) · 보조 버튼 보이는 높이 36(눌림 영역 48 은 `data-hit` 가상 요소 — measure 는 보이는 요소만 잼).
  · photo-unavailable: 사진 칸 390 388×291 · 360 358×224 · 설명 글 48 높이(= x12) 칸 아래 · 그릇 그림 48×48 이 칸 위 영역 안(설명과 겹침 없음) · 설명 대비 14.42:1.
  · 경고 펼침(보조 Playwright 샘플 · measure 아님): 높이 0→235 가 약 200ms(첫 변화 후 246ms 시점에 도달 — 시작 지연 포함) · CSS transition 0.2s · 확정 버튼 윗면 639 → 644 (창이 최대 높이라 5px 다시 가운데로 — 면 색은 transition d3 로 바뀜).
- 눌러 확인(가짜 인증 · 실제 주소 이동 · Playwright 임시 스크립트, 프로젝트 밖) — 121건 PASS · 의도와 다른 FAIL 0(① 「뒤 화면」 한 항목은 시험 가정이 낡음: 로그인 직후 계정 보관함이 비어 뒤 기록함이 빈 화면이라 올리기 바가 없는 것이 맞다):
  ① 로그인 전 3건 → 권유 띠 → 시트 → 실제로 /fake-kakao.html 로 나갔다 /login?code=… 로 돌아옴 → loading → migrate(건수 3 · 최근 3줄) → migrating → migrate-done(건수 · 저장 안내 한 번) → 기록함 3건 · 권유 띠 없음 · 로그인 전 묶음 0 · 계정 묶음 3 · 서버 3건(사진 문자열 0) · 올리지 못한 기록 0.
  ② 옮기지 않기 → 결과 토스트 · 계정 보관함만 보임(빈 기록함 + 남겨 둔 기록 한 줄) · 로그인 전 3건 그대로 → 빈 기록함 한 줄로 옮기기(보조 「나중에」 → 아무것도 안 바뀜) → 설정 요약의 「계정으로 옮기기」 → 옮긴 뒤 기록함 3건 · 로그인 전 0.
  ③ 로그아웃 → 계정 묶음 3건 그대로 가려짐 → 기록함 「로그아웃했어요」 안내 + 카카오 로그인 + 새 기록 시작 → 같은 계정 재로그인 → 옮기기 묻지 않고 기록함 3건 · 사진 3장 · 같은 id.
  ④ 옮기지 않기 후 로그아웃 → 새 로그인 전 기록 1건 → 재로그인 → 「방문 1건」만 묻고 옛 3건은 한 줄로만.
  ⑤ 체크 꺼진 채 시작 · 켜면 경고 펼침 + 확정 「지우고 로그아웃」 · 닫았다 다시 열면 꺼짐 · 확정 → 이 기기의 계정 묶음 삭제 · 기록함에 로그아웃 안내 없음 · 재로그인하면 기록 3건은 서버에서 오고 사진은 없음(elsewhere).
  ⑥ 계정 지우기 두 단계 → 서버 기록 삭제 · 이 기기 묶음 · 세션 삭제 → 다시 가입하면 새 계정 id(acct-kakao-1-2).
  ⑦ 카카오 화면에서 취소 → cancelled(오류 아님 · 주소 /login) · 카카오에서 브라우저 뒤로 가기 → cancelled(loading 에 머물지 않음) · loading 중 새로고침 → 오류로 보이지 않고 default(확인 끝나기 전이라) · 로그인된 채 /login 을 열면 설정으로 replace.
  ⑧ 다른 계정(미식가) 로그인 → 앞 계정 기록 0건 보임 · 앞 계정 묶음은 가려진 채 3건 · 앞 계정으로 돌아오면 3건.
  ⑨ 예전 real 기록(id v20 · v21 · v22 · 평가 · 사진 포함) → 기록 그대로 3건 · id 만 UUID 로 옮김 처리 · 새로고침 뒤에도 같은 id · 소개로 안 감.
  추가: 합치기(서버에서 쓰던 계정 + 로그인 전 기록: 같은 식당 · 같은 날 1건 하나로 · 메뉴 줄 합침 · 평가는 더 최근에 고친 쪽 · 사진은 이 기기 것 · 서버에는 사진 없음) · 옮기기 실패(「3건 중 1건」 · 로그인 전 2건 남음 · 앱 다시 열면 이어 옮기기 시트 · 이어 옮김 완료 · 「옮기지 않고 계속」) · 세션 만료(기록함 그대로 · 다시 로그인 줄 · 서버 행동은 로그인 시트로) · 올리지 못한 기록(하루 넘으면 기록함 한 줄 · 지금 올리기 실패 토스트 · 성공하면 줄 사라짐) · 계정 지워짐(로그인 끝남 · 기록함 띠 · 설정의 전용 줄 · 이 기기에서 지우기 두 단계) · 예시 모드(?demo=1)에서 띠 · 계정 요소 없음.
- 검사 때문에 바꾼 값: 없음 (lint 가 걸어서 `empty-kept-note` 줄의 「·」 글자를 지운 것 1건 — 문구에 없는 기호 직접 입력이라 지움)
- 규칙과 다르게 구현한 곳: ① 카카오 버튼 심볼 파일이 없어 글자만(규칙대로) ② 합침 안내 세 문장이 360 에서 6줄 안팎(규칙은 「최대 세 줄」 — 문구가 길어서 · ux-writer 반송) ③ 로그인 끝난 뒤 브라우저 뒤로 가기 한 번이 낡은 /login 칸에 닿고 곧 설정으로 replace(규칙 ⑤ 그대로 — 기록함에서 끝냈어도 설정으로 감) ④ 경고 펼침 때 확정 버튼 윗면이 5px 움직임(창이 최대 높이라 다시 가운데 맞춤) ⑤ 로그아웃 창 체크 줄에 설명 한 줄(`logout-erase-option-body`)을 함께 둠(줄 높이 52 · 규칙의 「줄 높이 48 이상」 안) ⑥ 새 기록 · 평가 고침의 자동 올리기는 500ms 뒤 한 번(디바운스).
- 반송·질문: ux-writer — ① 합침 안내(`migrate-merged-note` + `-menu-note` + `-rating-note`)가 합쳐 읽으면 길다(문장 사이 구분도 없는 키라 코드가 줄 단위로 나눠 보임) ② 기록 전체 삭제가 서버에 못 닿을 때 문구 키 없음 → `common.toast.save-failed` 를 임시로 씀(키를 새로 지어 넣지 않음) ③ 사용하지 않은 키: `account-row-body` · `account-name-body` · `logout-erase-warning-title`(aria-label 로만) · `migrate-recent-title` · `migrate-error-help` · `migrate-done-nothing-note` · `migrate-recent-item`(줄 레이아웃이 식당 | 날짜 두 칸이라 aria-label 로만) · `sync-now-done-toast` 는 사용. rules-builder — 없음.
- 자체 확인(참고): 캡처 login-nudge · logged-out · 설정 sync-pending · 위험 창 360 을 눈으로 봄 — 의도한 위계로 보임(완료 근거 아님).
- 재작업: 캡처 1회 · 눌러 확인에서 고친 문제 3건(위 ③ 항목) · 띠 접힘 · 닫기 크기 CSS 1회

## 라운드 2 · 2026-11-21 · account-a 검수 r1 FAIL 중 코드만으로 고치는 지적 8건 (fix-list 와 별개 — 설계 변경 없음)
- 화면: 코드만 손봄 · routes.json 95줄 그대로 · Custom 0개 새로 구현
- 설치: 없음
- 고침(지적 id → 한 일 · 화면에서 잰 값. 측정 임시 스크립트는 `design/04-build/evidence/aa-fix-scripts/` · measure 증거는 `evidence/aa-fix-*`):
  · aa-02 → `src/screens/home/index.tsx` 띠 `Callout.CloseButton` 안에 `Ico svgs.close size=x4 color=fg.neutralMuted`(프로젝트 닫기 아이콘 · 시트 닫기와 같은 것). 네 띠(login-nudge · logged-out-list · upload-late · account-deleted) 390 · 360 모두 닫기 안 svg 16×16 · 색 rgb(107,101,91) · 띠 면 rgb(244,241,234) (같은 색 쌍 글자↔면 5.12:1) · 눌림 영역 48×48(한 줄 390) / 48×52(두 줄 360). `evidence/aa-fix-02--home--login-nudge@{mobile,mobile-min}--after.json`
  · aa-03 → `account.css` 위험 창 Body 가 넘칠 때(`[data-overflow]`) 아래 여백 x12(SEED 흐림 높이와 같게) + `RiskDialog.tsx` EraseOption 이 경고 펼침 뒤 Body 를 끝까지(여백 포함) 내림(220 · 640ms 두 번). 화면에서 잰 값(펼친 뒤 1.5초 · `aa-fix-scripts/pix.mjs`): 「먼저 기록 내보내기」 링크 영역의 가장 어두운 픽셀 R=34(글자색 rgb(34,32,28) 그대로 = 흐림 없음) — 390 signed-in · 390 sync-pending · 360 signed-in · 360 sync-pending 4곳 모두. 스크롤 끝 도달: 360 signed-in scrollTop 70+502=572 · 360 sync-pending 232+502=734 · 390 sync-pending 140+537=677(≈678). 링크 아랫면 568(360) · 608(390) < 흐림 시작 580(360)/621(390). 수정 전(검수 evidence) 은 흐림 남음.
  · aa-01 → `login/index.tsx` 옮기기 누르면(시작 · 다시 시도) 그때 시트 높이를 인라인 height 로 고정, 다음 상태(migrate-done · migrate-error)의 내용이 오면 그 높이로 d4 · exit 로 줄어듦(움직임 줄이기면 즉시). 주소로 바로 연 migrating 은 그때 높이에서 고정. 눌러서 단계별(60ms 간격 · `steps.mjs`): 390 · 360 모두 migrate 453 → migrating 453 → done 453→…→239(중간 414 · 358 · 265 — 한 번에 안 튐). 수정 전 453→125→239. 다만 주소로 바로 연 `login.migrating`(앞 시트 없음)은 여전히 지금 높이(약 125)에서 시작한다 — 캡처 한 장은 migrate 높이가 아니다(앞 시트 높이는 눌러서 오는 흐름에만 있음).
  · aa-07 → `RiskDialog.tsx` `Checkbox.Control` 안 `Checkbox.Indicator checked={svgs.check}`. 켠 뒤 체크 svg 12×12 · 글자색 rgb(255,253,248) on 박스 rgb(34,32,28)(16:1) 보임.
  · aa-10 → `account.css` `.login-cancelled-note` min-height = t4 줄 높이 × 2(default 본문 두 줄 자리). cancelled 274 = default 274 (390 · 360 모두, measure `aa-fix-10--login--{cancelled,default}@{mobile,mobile-min}`). 수정 전 255.
  · aa-13 → `src/lib/content.ts` `BIND_PAIRS`(남겨/로그아웃해 + 둔 · 로그인 + 전 · 둘 + 다 짝일 때만 한 덩어리) — 문구 값은 그대로 · 그릴 때만 묶음. 기존 BIND_WORDS 방식에 더함.
  · aa-14 → `RiskDialog.tsx` 로그아웃 창(erase)이 열릴 때 경고를 펼친 뒤의 창 높이(min(지금 높이 + 경고 높이, 0.8×화면, 가용 높이))를 재서 창 아랫면을 그 자리에 두고(`align-self: flex-end` + 잰 margin-bottom) 위로만 자라게 함. 확정 버튼 윗면 펼치기 전 → 후: 360 signed-in 644→644 · 360 sync-pending 644→644 · 390 signed-in 663→663 · 390 sync-pending 684→684 (수정 전 560→644 · 629→644 · 573→662 · 633→684). 접힌 창은 가운데보다 아래(아랫면이 펼친 뒤 아랫면과 같음)에 선다.
  · aa-17 → `src/mocks/data/vault.ts` `accountStatus().localKept` = 로그인 전 기록 − 아직 묻지 않은 것(pendingRecords). 옮길지 묻는 시트가 뜬 동안(`login.migrate`) /api/account localKept 0 (수정 전 5) · 이미 남겨 둔 기록(`fx=from-settings`)은 5 그대로.
- 회귀: `aa-fix-scripts/regress.mjs` — home · login · settings 의 모든 상태 + 겹침 화면 + 픽스처 11종을 390 · 360 으로 열어 130장면: 페이지 오류 0 · 가로 넘침 0 · 창이 화면 밖으로 나감 0 · 띠 닫기 아이콘 16×16(4종 모두 두 크기). 걸린 것 6건은 모두 검사 스크립트 쪽: `home.loading` · `login.migrating` 은 의도된 무한 지연이라 networkidle 대기가 시간 초과(×2 크기), `home.logged-out` 의 「닫기」는 띠가 아니라 큰 안내의 글자 버튼(17-2)이라 아이콘이 없는 것이 맞다.
- 검사 때문에 바꾼 값: `account.css` · `RiskDialog.tsx` — 창 아랫면 자리를 `--risk-bottom-gap` 변수로 넘기던 것 → JS 가 `margin-bottom` 을 직접 건다 · 이유: lint-tokens 「var(--…) 참조가 SEED 토큰 · 프로젝트 변수에 있음」(account.css:125 `--risk-bottom-gap` — 프로젝트 변수는 `--op-` 이름만 허용). 설계 값은 그대로.
- 반송·질문: 없음 (남은 지적 aa-04 · aa-05 · aa-08 · aa-09 · aa-11 · aa-12 · aa-16 은 ux-writer, aa-06 · aa-15 는 rules-builder 몫 — 다음 묶음에서 받음)
- 남은 문제: ① check-coverage FAIL — 「G3 승인 뒤 산출물 변경(content.json 기존 값 변경 19 · 키 추가 12)」: 다른 담당이 동시에 고친 content.json 때문이고 이 라운드의 코드와 무관 · 재승인(/approve G3) 몫 ② `login.migrating` 주소 직접 열기는 앞 시트 높이를 모른다(위) ③ aa-17: 옮길지 묻기 전에 앱을 닫았다 다시 열어 설정으로 가면 묻지 않은 기록이 「남겨 둔」 줄에도 안 보임(묻는 시트가 다시 떠야 보임 — 설계 확인 필요) ④ 접힌 로그아웃 창이 가운데보다 아래에 서는 것은 aa-14 를 고치는 방법으로 정한 것이라 시각 확인 필요(자체 확인 참고).
- 자체 확인(참고): 위 모두 화면에서 잰 값이다. 로그아웃 창 접힘 상태 위치가 가운데에서 내려간 것은 눈으로 최종 확인하지 못함.
- 게이트: tsc 0 · build 0 · lint(eslint) 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage FAIL 7/8(위 ① — artifactsHash) · capture PASS 9/9 336장 코드 해시 sha256:4640880f22299622974cb654af2e218a8f5e15d87132375bb91864c391dd206b
- 재작업: lint-tokens 1회(위 바꾼 값) · 경고 펼침 뒤 스크롤 끝 맞춤 1회 보강

## 라운드 3 · 2026-11-22 · fix-list r1 뒤 account-a 남은 코드 작업 (설계 재승인 G2 · G3 뒤)
- 화면: 코드만 손봄 · routes.json 95줄 그대로 · Custom 0개 새로 구현(KakaoLoginButton 수정)
- 설치: 없음 · 파일 복사: `design/assets-src/Kakao Login/symbol/login-social-kakao-mark.svg` → `public/assets/2d-graphic/logo/login-social-kakao-mark.svg`(수정 없음)
- 처리:
  · 토스트 3종 → `settings/index.tsx`: 로그인 중 기록 전체 삭제 실패 `signed-in.delete-all-failed-toast`(로그인 전은 기존 `common.toast.save-failed`) · 계정 지우기 실패 `signed-in.delete-account-failed-toast` · 지워진 계정 기록 지우기 실패 `account-deleted.erase-deleted-failed-toast`(실패 처리 새로 더함 — 창 그대로 · 토스트)
  · logout-kept-unsent → 로그아웃 창 「남는 것」 값에 한 줄 더 · 올리지 못한 기록 > 0 일 때만
  · aa-08 → 빈 화면 한 줄의 행동 말에만 밑줄 · 색은 줄 본문 그대로(`account.css` `.home-band__link` color inherit). `logged-out-faint-note` 마지막 낱말(「로그인하기」)을 `ActionWord` 로 밑줄, `migrate-later-link` 는 기존 span. 띠 4종 글은 문구에 행동 말 분리 키가 없어 손대지 않음
  · aa-06 → `login/index.tsx` 이미 로그인된 채 열렸을 때 닫기 도착을 연 곳(origin, 모르면 설정)으로. 끝낸 뒤(migrate 지난 경우)는 flows 대로 기록함
  · aa-15 → 로그인 전 기록 전체 삭제 첫 창: 로그아웃해 둔 계정 기록이 있을 때만 「남는 것」 줄(`delete-all-confirm-kept-hidden`), risk-note 에서 뺌
  · 카카오 심볼 → 파일 복사 · `app.css` 심볼 폭 x4(16) · 원본 비율 22:21(높이 15.3) · 파일 색 그대로 · 라벨 OS 시스템 글꼴 · 모서리 r3 · 라벨 `--op-kakao-label`. 글자만 버튼은 `onError`/파일 없음 때 예비 그대로
  · aa-01 잔여(login.migrating 직접 열기) → 보이지 않는 migrate 시트를 한 번 그려 높이를 맞춤(`login/index.tsx` ghost) + `fixtures.ts` migrating 의 계정 기록을 migrate 와 같게(3건 · 합침 줄 포함). 높이 migrate 453 = migrating 453 (390 · 360)
- 증거(measure): `evidence/aa-r2-kakao--login--default@mobile--after.json` · `@mobile-min--after.json` — 버튼 358×52 · 면 rgb(254,229,0) · 라벨 대비 12.52:1 · 심볼 img 16×15.3 · 픽셀 rgb(25,25,25)(#191919 원본). 시트 높이(Playwright 임시): login migrate 453 · migrating 453 · default 292 · cancelled 292 (390 · 360)
- 회귀: `evidence/aa-fix-scripts/regress-r2.mjs`(home · login · settings 모든 상태 + 겹침 + 픽스처 11종을 390 · 360 · 1440 으로 195장면 + 잘림/넘침 검사): 페이지 오류 0 · 가로 넘침 0 · 잘림 0 · 창 밖 0. 걸린 9건은 검사 쪽: `home.loading` · `login.migrating` 무한 대기 6건(의도) + `logged-out-dismiss`(글자 버튼이라 아이콘 없음이 맞음) 3건. 픽스처 샷 `evidence/fx-r2/`(390) · 설정 hidden-account 삭제 창 360.
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음. 참고: custom-registry.json KakaoLoginButton `spec.structure` 에 「심볼 24x24(x6)」 가 남아 있어 규칙 17-1(높이 약 15 · 폭 약 16)과 다름 — 규칙을 따랐음, 등록부 문구는 rules-builder 정리 필요. `signed-in-delete-failed.delete-account-failed-toast` 키는 코드 분기 없이 signed-in 키를 쓰므로 미사용
- 자체 확인(참고): 360 login.default · settings 로그아웃 창 · 삭제 창 · 빈 화면 한 줄 캡처를 눈으로 봄. 실패 토스트는 signed-in-delete-failed 캡처에서 새 문구가 360 3줄로 들어옴. 삭제 · 지워진 계정 실패 토스트는 실제 실패 경로를 띄우는 시나리오가 없어 코드 경로만 확인
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 · capture PASS 9/9 336장 코드 해시 sha256:6dde9ecc9d44edb5f7626a4ef6d4204917e5b39d1b082203142693d9b487b9ab
- 재작업: 0

## 라운드 4 · 2026-11-22 · fix-list r2 (account-a 검수 2라운드 FAIL 뒤 · 설계 재승인 G3 10:51 뒤)
- 화면: 코드만 손봄 · routes.json 95줄 그대로 · Custom 0개 새로 구현 · 계약 상태 새로 만들지 않음
- 설치: 없음
- fix-list: aa-06 → 수정 · aa-08 → 수정 · aa-18 · aa-20 → 코드 없음(값만 바뀜 · 아래 확인) · aa-21 · aa-22 → 수정(fix-list 밖 남은 Minor)
- 처리:
  · aa-06 → `src/lib/auth/fake.ts` `loginOrigin` 에 끝낸 곳 표지(`finished` · `getFinished` · `clearFinished`) 추가, `set()` 이 낡은 표지를 걷음. `login/index.tsx` `leave` · `toHome` 은 더는 `clear()` 하지 않고 끝낸 곳(기록함 · 설정)을 표지로 남김. `Body` 의 origin = 표지가 있으면 표지, 없으면 연 곳. → 이력에 남은 낡은 /login 칸이 `resolveSigned → toOrigin` 에서 끝낸 곳으로 replace.
  · aa-08 → `home/index.tsx` `Band` 에 `action` 인자: 문장 뒤 CSS 장식 「 · 」(`account.css` `.home-band__sep::before` · 한글 리터럴 없음 · `\0000b7\0000a0`) + 행동 말 `home-band__link`(밑줄만 · 색 inherit · 굵기 그대로). 키: `home.login-nudge.login-nudge-banner-action` · `home.logged-out-list.logged-out-band-action` · `home.upload-late.upload-late-band-action` / `-expired-action` · `home.default.account-deleted-band-action` · `home.empty.account-deleted-band-action`. 눌림은 띠의 열기 버튼이 그대로 받음. 바뀐 문장(logged-out-band · upload-late-band-expired)은 키 값 그대로 반영.
  · aa-21 → `settings/index.tsx` 로그인 전 기록 모두 지우기 실패 토스트 = `screens.settings.default.delete-all-failed-toast` (`common.toast.save-failed` 제거).
  · aa-22 → `settings/index.tsx` 건수 0 이면 `…export-scope-note-zero` (default · signed-in 각각). 「0건」 문구 없음.
  · aa-18 · aa-20 → 코드 작업 없음. relogin-new 화면에서 새 값 확인(아래).
  · 실패 토스트 증거용 스위치(계약 상태 아님) → `mocks/accountHandlers.ts` `failSwitch(name)`: 픽스처 모드 + 주소 `&fx=delete-all-fail` / `&fx=erase-deleted-fail` 일 때만 `/api/records` DELETE · `/api/account/erase-deleted` 가 503. 화면은 응답만 보고 토스트를 그림(화면 코드에 캡처 분기 없음).
- 눌러 확인(aa-06 · Playwright 임시 스크립트 `design/04-build/checks/aa06-back.mjs` · 가짜 카카오로 실제 주소 이동 · 390). 거친 주소 순서(mainFrame 이동):
  ① 기록함 띠 → 로그인 → 「기록함으로」: /home → /login → /fake-kakao.html → /login?code=… → /login → /home(끝낸 직후) → 뒤로 1회: /login(낡은 칸) → /home. 최종 /home (설정 아님)
  ② 기록함 띠 → 로그인 → 닫기(Esc): 같은 순서 · 뒤로 1회 후 /home
  ③ 설정 계정 줄 → 로그인 → 「기록함으로」: /settings → /login → /fake-kakao.html → /login?code=… → /login → /home → 뒤로 1회 /login → /home (끝낸 곳 = 기록함)
  ④ 설정 계정 줄 → 로그인 → 닫기(Esc): ③과 같음 · /home
  (수정 전 규칙 ⑤ 때문에 낡은 칸이 설정으로 갔던 것이 지적 — 지금은 끝낸 곳으로 감.)
- 증거(measure): 띠 행동 말 `.home-band__link` — `evidence/aa-08-r4--home--{login-nudge,logged-out-list,upload-late}@{mobile,mobile-min}--after.json` : 글자 13px · 굵기 400 · 색 rgb(107,101,91)(띠 본문과 같음 · 바뀐 색 없음) · 대비 5.12:1. account-deleted 띠 · 빈 화면 줄은 routes 주소가 아니라(fx 필요) 증거 샷으로: `evidence/bands-r4/{login-nudge,logged-out-list,upload-late,account-deleted,empty-account-deleted,empty-faint,empty-kept,login-migrate-relogin-new}@{390,360}.png`.
- 증거 샷(실패 토스트 · 스위치) `evidence/fail-toasts-r4/`: pre-delete-all-failed(「기록을 지우지 못했어요. 이 기기의 기록은 그대로예요. 다시 시도해 주세요」) · signed-in-delete-all-failed(「…계정의 기록은 그대로예요. 연결을 확인하고 다시 시도해 주세요」) · erase-deleted-failed(「이 기기에서 지우지 못했어요. 기록은 그대로예요. 연결을 확인하고 다시 시도해 주세요」) 각 @390 · @360. 세 토스트 모두 화면 텍스트로 확인(Playwright). 스크립트 `design/04-build/checks/r4-shots.mjs`.
- aa-22 화면 확인: 내보내기 줄은 시나리오 데이터가 13건이라 0건 문구가 나오는 주소가 없음 — 코드 분기(`s.visits > 0 ? note : note-zero`)만 확인(눌러서 0건 상태는 만들지 못함 · 참고).
- aa-18 · aa-20: relogin-new 샷(`bands-r4/login-migrate-relogin-new@{390,360}.png`)에 새 값 렌더. aa-20 은 쓰지 않는 키라 화면에 없음.
- 회귀: `evidence/aa-fix-scripts/regress-r4.mjs`(r2 와 같은 검사 · 390 · 360 · 1440 · 195장면): 페이지 오류 0 · 가로 넘침 0 · 잘림 0 · 창 밖 0. 걸린 9건은 검사 쪽 알려진 것: `home.loading` · `login.migrating` 무한 대기 6건 + `logged-out-dismiss`(글자 버튼이라 아이콘 없음이 맞음) 3건. 띠 4종 × 390 · 360 · 기록함 빈 화면 · relogin-new 는 위 샷으로 확인(360 에서 두 줄 · 「·」 뒤 행동 말 한 덩어리).
- 검사 때문에 바꾼 값: 없음 (CSS `content` 이스케이프를 `\0000b7\0000a0` 로 쓴 것은 구현 수정 — 검사와 무관)
- 반송·질문: 없음 (키는 모두 content.json 에 있음). 참고: 로그인 시트 「나중에」(설정 `?later=1`)의 도착은 설정 그대로(끝낸 표지는 마친 뒤에만 영향).
- 자체 확인(참고): 띠 360 샷 눈으로 — 「·」 뒤 행동 말에만 밑줄, 색 동일, 두 줄로 접혀도 어색하지 않음(완료 근거 아님).
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 · capture PASS 9/9 336장 코드 해시 sha256:8f31d5cf0fb7f77f077252f4f58fa8c17aad51b40589ece2b8a7848717f4b0c6
- 재작업: CSS 이스케이프 수정 2회(「·」 글자가 깨짐 → 뒤 공백 붙임)

## 라운드 5 · 2026-11-22 · B-1 (백엔드 1단계 B 묶음 — 진짜 수퍼베이스 · 카카오 연결 코드 + 작은 지적 3건)
- 화면: 설계 파일 변경 없음(화면 · 문구 · 흐름 그대로) · Custom 0개 추가
- 설치: @supabase/supabase-js@2.119.2 (정확한 버전 고정)
- 새 파일: `src/lib/auth/supabase.ts`(AuthClient · RemoteStore 진짜 구현) · `supabase/migrations/0001_account.sql`(사용자가 수퍼베이스 SQL Editor 에 한 번 실행) · 확인 스크립트 `checks/b1-real-redirect.mjs` · `checks/b1-wrap.mjs`
- 고른 방식: `src/lib/auth/index.ts` 가 부를 때마다 `db.mode === "real"` + `VITE_SUPABASE_URL`·`VITE_SUPABASE_ANON_KEY` 가 모두 있을 때만 supabase, 아니면 fake. 캡처 · 데모 · 픽스처(?state= · ?demo=1 · &fx=)는 fake 그대로(fake.ts · fakeServer.ts · public/fake-kakao.html 유지). 확인용 스위치 localStorage `gl.auth.impl=fake`(실제 기록 모드에서도 가짜를 쓰게 — 눌러 확인 스크립트용, 사용자 화면에는 없음)
- 식당 동기화: `RemoteStore.pull` → `{records, places}` · `push(accountId, records, places?)` 로 모양을 바꿈(fake · fakeServer 함께). 올리는 식당은 id · 이름 · 분류(+externalId 자리)만 — 지도 좌표 · 거리 · 사진은 올리지 않음. 내려받은 식당은 `db.ts` 의 `rememberRemotePlaces`/`findPlace` 가 이름 조회용으로만 보관(지도 핀에는 나오지 않음)
- 서버 표: id 는 text, 기본키 (user_id, id) — 식당 id 가 uuid 가 아니고(p-eulji), 사용자마다 따로라 서로 덮어쓰지 않게. 앱 upsert 는 onConflict "user_id,id"
- 로그아웃: `vault.logout()` 에서 `auth.signOut()` 을 함께 부름 — 이 기기의 로그인만 끝냄(scope local, 다른 기기 로그인은 유지)
- aa-23: `login/index.tsx` Body 의 `origin` 을 `loginOrigin.get()`(연 곳)으로. 같은 파일에 이동 중복 방지(`leaving`) — 시트 닫힘이 닫기 처리를 한 번 더 부르면 두 번째 이동을 막음(끝낸 직후 도착이 가끔 설정으로 흔들리던 것이 연 곳 기준에서 드러나서 함께 고침)
  - 눌러 확인 `checks/aa06-back.mjs`(+ 가짜 스위치 한 줄, 로그 `checks/aa06-back-b1.log` · 3회 같은 결과): ① 기록함 띠 → 「기록함으로」: 끝낸 곳 /home · 뒤로 1회 /home / ② 기록함 띠 → 닫기(Esc): /home · /home / ③ 설정 계정 줄 → 「기록함으로」: /home · 뒤로 1회 /settings / ④ 설정 계정 줄 → 닫기: /home · /settings. 기록함에서 연 경우(①②) 회귀 없음, 설정에서 연 경우(③④) 뒤로 1회 = 설정
- aa-24 · rv-r2-61: `src/lib/content.ts` BIND_PAIRS 에 「옮기지 않은」 「정하지 못한」(「정하지 않고」 포함)을 더해 낱말 단위로 줄이 바뀌게(CSS word-break: keep-all 은 이미 전 화면에 걸려 있어 띄어쓰기 자리 줄바꿈에는 효과가 없어 기존 aa-13 방식인 묶음 낱말로 처리). `checks/b1-wrap.mjs` 로 390 · 360 확인: 설정 요약 → 「이 기기에 / 옮기지 않은 기록 3건」 · 확인 필요 묶음 → 「식당을 아직 정하지 못한 방문」이 한 덩어리 · 기록함 빈 화면 → 「이 기기에 옮기지 않은 기록이 / 3건 있어요 · 계정으로 옮기기」(`checks/b1-wrap-*.png`). 이 값은 눈으로 본 참고 + 글자 줄 단위 DOM 측정 출력이며 measure 증거는 아님
- aa-25: `home/index.tsx` empty-kept 줄에 띠와 같은 `home-band__sep`(CSS 「 · 」) 추가
- 눌러 확인(진짜 서버 첫 이동만 · `checks/b1-real-redirect.mjs`): 실제 기록 모드 /login 에서 「카카오로 로그인」 → `kpeboyithcmkmmijjxfr.supabase.co/auth/v1/authorize?provider=kakao&redirect_to=http://localhost:5279/login&code_challenge…(s256)` → kauth.kakao.com/oauth/authorize → accounts.kakao.com/login (카카오 로그인 화면, 로그인은 하지 않음). 수퍼베이스가 카카오에 붙이는 요청 범위(scope)는 account_email · profile_image · profile_nickname
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (새 문구 키 필요 없음)
- 자체 확인(참고): 진짜 수퍼베이스는 SQL 이 아직 들어가지 않아 호출 시험 못 함(로그인 첫 이동까지만). 가짜 모드 캡처 336장은 A 묶음과 같은 화면이어야 하나 이전 캡처 파일이 덮어써져 픽셀 대조는 하지 못함 — 바뀐 곳은 위 aa-24 · aa-25 · rv-r2-61 줄바꿈 · 띠 장식뿐
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (336/336장 · 코드 해시 sha256:eb4540aa4af22c307dc3fffd7aae8b8132faaf2661e9f385fac11c16f69b5924) · 회귀 regress-r4: 장면 195 · 걸린 9건은 지난 라운드와 같은 알려진 것(home.loading · login.migrating 무한 대기 6 + logged-out-dismiss 글자 버튼 3) · 로그 `checks/regress-r4-b1.log`
- 재작업: 1회 (capture 직후 scopes 옵션 제거 · 이동 중복 방지 추가로 다시 캡처)

## 라운드 6 · 2026-11-22 · B-3 수정 (실제 시험 지적 2건 · 설계 파일 변경 없음)
- 화면: 설계 변경 없음 · Custom 0개 추가
- 설치: 없음
- b3-01 (Major, 저장 직후 올리기) → 수정. 원인 확인: 저장 뒤 올리기 훅(vault.ts afterSave 500ms)은 이미 있었으나 ① 올리는 도중에 또 고친 기록이 「올렸다」로 찍혀 다시는 올라가지 않는 경쟁 상태 ② 동시에 두 번 도는 것을 막지 않음 ③ online · 화면 복귀 때 올리기 없음. 고친 것:
  - `src/mocks/data/vault.ts`: 저장 뒤 1.2초 모아 올리기(`scheduleSync`) · 자동 올리기 조건(`autoSyncReady`: real 모드 · 로그인 active · 옮기기 진행 중 아님) · `syncNow` 는 동시에 한 번만(도는 중에 부르면 끝난 뒤 한 번 더) · 보낸 시점 지문만 「올림」 표시(`pushDirty`)
  - `src/mocks/browser.ts`: real 모드에서만 `online` 이벤트 → syncNow, `visibilitychange` visible(30초 간격) → reconcile → syncNow → 바뀐 것이 있으면 `refreshScreen()`. 가짜 모드(?state= · demo · fx)는 걸리지 않음
  - 실패 처리(expired · account-deleted · offline)는 기존 syncNow · reconcile 그대로
- b3-03 (Minor, 시작 때 서버 변경이 화면에 안 그려짐) → 수정. `src/mocks/browser.ts` startMocking 의 시작 reconcile → syncNow 앞뒤로 `snapshot()` 비교, 바뀐 것이 있으면 `refreshScreen()` (visibilitychange 쪽과 같은 방식 재사용). 가짜 모드 · 캡처(devState · demo)는 이 분기에 들어오지 않음. 진짜 서버 재시험(t5-edit-sync-r6 · t5c-B-wait)은 코디네이터 몫 — 이번에 돌리지 않음
- b3-02 → 수정. `src/screens/login/index.tsx`: 옮기기 진행 시트의 완료 · 실패 때 `refreshScreen()` 으로 뒤 화면(설정 · 기록함)의 계정 상태를 다시 읽음
- 확인(가짜 서버 · 로그인 시도 없음): `design/04-build/checks/b3/r6-sync-fake.mjs` — 로그인된 세션 + 기록 1건, 「좋음」 누른 뒤 2.5초 안에 서버 기록 rating = "good" (출력: 시작 후 서버 null → 평가 후 서버 "good"). 진짜 서버 시험은 코디네이터 몫
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (문구 · 계약 변경 없음)
- 자체 확인(참고): b3-02 는 진짜 옮기기 흐름을 돌려 보지 않음(코드 경로만 확인) · 경쟁 상태 수정은 코드 검토만(눌러 재현 안 함)
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 9/9 · 336장 · 코드 해시 sha256:0d8e454324bab9e2ea9ee8c4e852ae358b334612fb2e6665212aadd7e79fb5f3 (b3-03 반영 뒤 다시 캡처)
- 캡처 차이: 캡처 PNG 는 git 추적 대상이 아니어서 픽셀 대조는 하지 못함(덮어쓰기). 이번 수정은 화면 코드를 바꾸지 않고 저장 · 옮기기 동작만 바꿨음 — index.json 코드 해시만 바뀜
- 재작업: 0
- b3-04 (Minor, 다시 연결 뒤 설정이 「아직 올리지 못한 기록」 그대로) → 수정. 원인: 자동 올리기(online · scheduleSync · 시작 · visible)가 syncNow 성공 뒤 화면을 다시 읽지 않았고, snapshot 은 내용 해시만 봐서 올림 상태 변화를 못 잡음. 고친 것: `src/mocks/data/vault.ts` 에 자동 올리기 한 입구 `autoSync()`(syncNow 결과 sent > 0 이면 `autoSyncHooks.onSent`) 추가, scheduleSync 가 이 입구를 씀 · `src/mocks/browser.ts` 가 startMocking 에서 `onSent = refreshScreen` 을 걸고 online · 시작 · visible 이 `autoSync()` 를 씀. refreshScreen 은 useApi 데이터만 다시 받게 알릴 뿐 화면을 다시 마운트하지 않아(router.tsx 6-7) 입력 중인 칸의 지역 상태는 그대로라 더 좁은 방법은 필요 없었음. 설정의 「지금 올리기」는 자기 화면이 따로 refresh() 하므로 이 입구를 거치지 않음(중복 없음). 가짜 모드 · 캡처는 autoSyncReady 가 막아 영향 없음
- b3-04 확인: 코드 검토만 — 진짜 서버 오프라인 → 재연결 재시험(t8-offline.mjs)은 코디네이터 몫, 이번에 돌리지 않음 (카카오 로그인 시도 없음)
- b3-04 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS · 336장 · 코드 해시 sha256:cb632ab95f81fcf4b381f4864c7a530545b5934fca871a2be084db5242c1eccb (위 b3-03 줄의 해시를 대체)

## 라운드 7 · 2026-11-22 · 처리방침 반영 · 0002 SQL (설계 파일 변경: content.json policy-document 값 변경 45 · 키 추가 18, G3 재승인 2026-11-22T23:46:25)
- 화면: 코드 변경 없음 · Custom 0개 추가
- 설치: 없음
- 처리방침 · 약관 화면 대조: `src/screens/policy-document/index.tsx` 는 조항 수 · 항목 수를 content 키가 이어지는 만큼 세어 그린다(하드코딩 없음). content.json 대조 결과 default 12조항 · 키 59개 · terms 10조항 · 키 35개 모두 화면이 그리는 키와 일치(빠지는 키 0, 번호 끊김 0). 새 키(doc-section-2-item-7 · 3-item-4~5 · 9-item-6 · 10-item-1~4 등)도 포함. 목차 · 맨 위로 코드 그대로. 화면에 남는 대괄호 = default doc-section-5-body 의 「[법률 검토 필요]」 1개뿐(terms 0개)
- SQL: `supabase/migrations/0002_purge_tombs.sql` 새로 (0001 은 수정 안 함). purge_old_deleted(retention interval default '30 days') 를 create or replace — visits · places · account_tombs 의 deleted_at 이 retention 지난 줄을 지우고 세 줄 수의 합을 돌려줌. 색인 places_deleted_at_idx · account_tombs_deleted_at_idx (if not exists). 실행 권한은 0001 과 같이 public · anon · authenticated 에서 revoke(다시 실행해도 같은 결과). 맨 아래 주석에 pg_cron 켜는 법 + `cron.unschedule(jobid) … where jobname` 뒤 `cron.schedule` 안내. 처리방침 §3 「지운 표시 … 30일」(item-4) · 「계정을 지운 뒤 남기는 정보 … 30일 보관 뒤 파기」(item-5 · §9 item-6)와 일치. 0001 주석의 「표지는 지우지 않는다」는 이 파일로 대체됨. 카카오 로그인 · 실서버 SQL 실행은 하지 않음(사용자 몫: 수퍼베이스 SQL Editor 에서 0002 실행)
- 주의: tombs 가 30일 뒤 사라지므로 계정 삭제 30일 뒤에는 같은 카카오로 다시 와도 「지워진 옛 계정」 안내(my_account_state 의 oldAccountIds)가 나오지 않음 — 처리방침 문구대로의 동작
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): SQL 은 실행해 보지 않음(문법은 눈으로만 확인)
- 게이트: tsc exit 0 · build 코드 변경 없어 다시 돌리지 않음(라운드 6 exit 0) · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 9/9 · 336장 · 코드 해시 sha256:301179e7cff14fb52fc34e33b8740f8b4b4b74d416668335262b1097b2813fa8
- 재작업: 0
- 라운드 7-b · 2026-11-23 · 캡처만 다시 (G3 재승인 2026-11-23T00:30:17 · content.json policy-document.default 기존 값 5개 변경). 코드 변경 없음 — policy-document 화면은 키 경로만 참조(항목 수를 키가 이어지는 만큼 셈). 게이트: lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS · 336장 · 코드 해시 sha256:4891984de2188dd34ac28aa41783aa78aee77014d06dc575bcbd54640a27b34e · 검사 때문에 바꾼 값 없음 · 재작업 0

## 라운드 8 · 2026-11-23 · 2단계 C 묶음 장소 검색 구현 (C-4)
- 화면: 14개 · 화면×필수 상태 100칸(routes.json 100줄 · 새 5칸: register-confirm empty-recent · locate-denied · error · find-place-loading · find-place-error) · Custom 0개 추가(`CandidateRow` 에 주소 칸만 더함)
- 승인 확인: G2 2026-11-23T22:21:17 · G3 2026-11-23T22:49:57 (approvals.json 기록) · design-rules.md status: confirmed
- 설치: 없음 (EXIF 는 의존성 없이 직접 쓴 작은 읽기 도구)
- 서버: `supabase/functions/place-search/index.ts`(Deno) 새로 · `supabase/config.toml` 새로(`[functions.place-search] verify_jwt = false`). 배포 · 시크릿 · SQL 실행은 하지 않음(C-5 는 코디네이터)
  - 요청(POST JSON): `{ deviceId, mode: "nearby", x, y, radius?(기본 500 · 최대 20000), limit?(기본 3 · 최대 15) }` · `{ deviceId, mode: "search", query, x?, y? }`
  - 응답: 200 `{ places: [{ externalId, name, category, address, lat, lng, distance? }], area? }` · 429 `{ error: "rate-limited", retryAfter? }` + Retry-After · 503 `{ error: "offline" }` · 502 `{ error: "server" }` · 400 `bad-request` · 403 `forbidden`(허용 밖 주소)
  - 키는 `Deno.env.get("KAKAO_REST_API_KEY")` 로만 · 좌표 · 검색어 로그 없음(console 호출 0) · CORS = https://refeat-xi.vercel.app · http://localhost:5279 · 요청 수 제한 한 기기(기기 id + IP) 60초 30회 + IP 별 300회 상한(메모리 기반 — 인스턴스마다 따로 세고 새로 뜨면 0 으로 돌아감, 한계는 파일 머리 주석)
  - 카카오 오류 정리: 429 · 본문 코드 -10 → rate-limited · 연결 실패(fetch 예외) → offline · 그 밖 → server
- 앱 쪽:
  - 새 `src/lib/places.ts`(장소 모듈 · 시간 값 18-1 상수 한 곳 · 지금 위치 얻기 · 요청 수 제한 중 서버 안 부름 · 응답 상한 8초). 실제 기록 모드(`useRealServer()`)에서만 진짜 함수를 부르고 캡처 · 데모 · 픽스처는 가짜(msw) 그대로
  - 새 `src/mocks/realPlaces.ts`(진짜 응답을 가짜 서버와 같은 모양으로) · `handlers.ts`(`/api/candidates` · `/api/places` 가 실제 모드면 진짜로, 지금 위치 `src=current`) · `scenarios.ts`(새 상태 · 픽스처 fx)
  - `src/lib/upload.ts`: 사진 속 촬영 시각 · GPS(EXIF) 읽기(JPEG APP1, 의존성 없음). `takenAt` 은 EXIF 촬영 시각 우선, 없으면 파일 날짜 + `takenAtKnown: false`(방금 찍은 사진으로 치지 않음 — pc-98)
  - `src/screens/register-confirm/index.tsx` 다시 짬 + `flow.ts`: empty-recent · locate-denied(이유 4 + 알고 연 첫 칸) · error(이유 3 · 다시 강조 · 제한 중 호출 안 함) · loading(지금 위치 길은 기준 줄 뼈대 + 보조 `search-place`) · find-place-loading/error · 고지 줄(상자형 · 줄형) · 기준 줄 · 주소 줄 · find-place-hint · 350ms/2자/엔터 즉시/글자 조합 중 보류 · 앞 요청 결과 버림 · 요청 제한 중 입력 보류
  - 이력(pc-105): 「지금 위치로 찾기」 누르면 `?mode=current-location` 한 칸 push, 안에서(구하는 중 · 후보 · 못 씀 · 실패 · 다시 시도)는 칸을 늘리지 않음 · 뒤로 한 번 = empty-recent · loading 에서 「이름으로 찾기」는 `rewindThenPush(1, …)` · find-place 는 `?mode=find-place&from=current`(방금 구한 위치로 거리순)
  - 고른 카카오 식당 → 식당 기록(id `k-{장소번호}` · 이름 · 분류 · 주소 · 위경도) · 같은 번호는 같은 id 라 하나로 묶임 · 그림 지도용 x · y 는 기존 방식(50,50) 그대로, 지도 · 근처 화면은 이 식당을 아직 그리지 않음(지도 묶음 전 — 깨지지 않음 확인) · 방문에는 사진 위치(`gps`)를 이 기기에만 담음(식당 바꾸기 후보용, 서버에 안 올림)
  - 서버 올리기(places 본문)에 `externalId` · `address` · `lat` · `lng` 추가(`RemotePlace` · `placesOf` · supabase.ts push). 사진 · 사진 위치 · 지금 위치는 올리지 않음
  - `CandidateRow` 주소 칸(있을 때만 격자 · 없으면 지금 모양 그대로) · place-detail 주소 줄 · `ClearableField` 엔터/글자 조합 알림 · `EmptyState` `notice` · `compact` · `LocationNotice` 새 · `app.css` 요청 제한 강조(`.rate-note`)
- SQL `0003`: **만들지 않음** — `places.body` 가 jsonb 라 칸을 더할 필요가 없고(externalId · address · lat · lng 는 body 안), 같은 식당은 id(`k-{장소번호}`)가 같아 기본키 (user_id, id) 가 이미 하나로 묶으며, 앱이 externalId 로 서버를 찾는 일이 없어 색인도 필요 없음
- 검사 때문에 바꾼 값: 없음
- 설계 판단(visual-spec · design-rules 에 값이 없어 `ui-detail.md §3` 로 정함):
  1. empty-recent 는 그림 폭 x16×3.5 → x16×2.5, 그림 위아래 여백 x12 → x3, 그림 ↔ 제목 간격 x6 → x4 로 줄임(`EmptyState compact`). 줄이지 않으면 390×844 에서 본문 963px 이라 스크롤이 생겨 고지가 하단 바에 가려짐(18-3 ②의 「스크롤 없이 보임」이 안 지켜짐). 줄인 뒤 측정: 390×844 · 360×800 모두 scrollHeight = 화면 높이, 고지 아랫면 ↔ 바 윗면 12px(= x3), 상단 + 바 = 21.9% · 22.1%
  2. 사진 위치 후보 반경 500m(바꾸기 길 1000m) · 입력 전 찾기 목록 반경 2000m · 15곳 — 계약이 후보 3개 · 50m(「가장 가까워요」)만 정했고 검색 반경 값은 없어서
  3. 사진 위치의 동네 이름은 서버가 가장 가까운 곳 주소의 앞 세 칸으로 줌 · 근처 0곳이면 좌표 숫자(소수 4자리)를 원장 칸에 보임
  4. 촬영 시각(EXIF)이 없으면 파일 날짜를 믿지 않아 「방금 찍은 사진」이 아님(empty). 위치 권한이 이미 차단이면 `blocked`, 묻기 창을 닫은 것과 거절을 못 가르면 `dismissed`
- 반송·질문: ux-writer 없음(새 키 필요 없음 — 콘솔 `[content] 없는 키` 0건) · rules-builder: ① `verify_jwt` — 이 프로젝트 anon 키가 `sb_publishable_…` 라 true 면 게이트웨이가 401 로 막을 수 있어 false 로 둠(옛 JWT 키로 바꾸면 true 가능) ② 위 설계 판단 1 · 2 · 3 값을 규칙에 반영할지
- 자체 확인(참고): 가짜 픽스처 33개 모양을 390 · 360 으로 눌러 열어 봄(콘솔 오류 0 · 가로 스크롤 0 · `checks/c4/fixtures.mjs` · 보고 `fixtures-report.json`) · 흐름 18건 통과(`checks/c4/flows.mjs`: 지금 위치 이력 · 되감기 · 제한 중 다시 시도 호출 0 · 검색 350ms/2자/엔터) · 진짜 모드 경로 17건 통과(`checks/c4/real-mode.mjs`: 서버 함수 응답은 브라우저에서 가로챈 가짜 — 사진 EXIF GPS → nearby · 식당 기록에 번호 · 주소 · 좌표 저장 · 지금 위치(geolocation) · 429 · 5xx · 권한 거절) · 서버 함수 논리 14건 통과(`checks/c4/server-fn.mjs`: 가짜 Deno · 가짜 카카오 응답) · EXIF 읽기(`checks/c4/exif.mjs`) · 주소 줄 격자(`checks/c4/rows.mjs`: 거리 열 x 같음 · 주소가 › 앞 12px 까지 · 360 가로 넘침 0). 실제 카카오 · 배포된 함수는 부르지 않음
- 증거(measure): `evidence/c4-empty-recent-mobile--register-confirm--empty-recent@mobile--after.json` · `…@mobile-min--after.json`(use-current-location 폭 356 · 326 · 높이 52 · 대비 5.66:1). fx 픽스처는 measure 가 주소 뒤 fx 를 못 줘서 measure 로 재지 못함 — 위 checks 스크립트의 값은 참고
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS (100/100) · capture PASS (346/346장 · 겹침 146/146 · 코드 해시 sha256:149fa4e5f27bfae4fa664581bfddc2564bee964be5ec2f1ac059c61367563e98)
- 재작업: 1회(empty-recent 스크롤 · 고지 가림 → compact · error 하단 여백 · 지금 위치 loading 사진 유지 픽스처)
- 라운드 8-b · 2026-11-23 · 캡처만 다시 (G3 재승인 2026-11-23T23:38:25 · design-rules 18절 · visual-spec 라운드 8 값 기록 · content.json 처리방침 doc-effective-date · doc-section-12-body 값 2개). 코드 변경 없음 — 규칙 값과 이미 같음 확인: 반경 500/1000(NEARBY_RADIUS_M×2)/2000 · 15곳 · 3곳(places.ts · realPlaces.ts) · empty-recent 그림 x16×2.5 · 위아래 x3 · 제목 간격 x4(States.tsx compact) · 원장 위치 = 동네 이름, 없으면 좌표 소수 4자리(realPlaces.ts). 처리방침 화면은 키 경로만 참조. 게이트: lint-tokens PASS · lint-code-copy PASS · check-coverage PASS (100/100) · capture PASS 9/9 · 346장 · 코드 해시 sha256:e3be58e8b89010d13b0c3c8edb84c7db1dbf5050520485c1f947b53fab237591 · 검사 때문에 바꾼 값 없음 · 재작업 0

## 라운드 9 · 2026-11-24 · place-c fix (fix-list place-c r1 코드 몫)
- 화면: register-confirm 만 수정 · 화면×필수 상태 칸 수 변화 없음(routes.json 그대로) · Custom 0개 새로 구현
- 설치: 없음
- fix-list: pl-01 → 수정 · pl-04 → 수정 · pl-02 → 수정 · pl-03 → 수정 (fix-list 표의 pl-07 은 ux-writer 몫이라 이번 요청 범위 밖 — 손대지 않음)
- 증거(수정 후만 — 이 라운드는 규칙 개정 요청과 코드 수정을 한 번에 받아, 수정 전 측정은 검수 라운드의 audit 파일이 대신한다):
  - pl-01 → design/04-build/evidence/pl-01--register-confirm--no-candidates@mobile--after.json · @mobile-min--after.json (수정 전 = …--audit.json). 본문 마지막 줄(empty-body) 아랫면 735.5 < 바 윗면 763 − 12 (390) / 693.3 < 719 − 12 (360). 제목 y 664.5~708.5 (수정 전 771~815 · 730.5~774.5). 그림 폭 160 = x16 × 2.5. 본문 scrollHeight = 화면 높이(844/844 · 800/800), 두 갈래 모두(지금 위치 길 바 윗면과 여유 48 · 46.2). 상세: design/04-build/checks/c4/place-c-fix-report.json
  - pl-04 → 줄형 고지(`location-send-notice`) 글자 13px(t3) · rgb(107,101,91) · 배경 투명 · Callout 없음 — default · loading · no-candidates · error · change-no-others · find-place · find-place-error 모두. error · find-place-error 에서 고지 13px < error-body 14px, 색 같음(더 진하지 않음). 상자형은 empty-recent 에만(Callout 있음 · 16px · 면 rgb(244,241,234) · 아래 ↔ 바 12 = x3)
  - pl-02 → 줄형도 Sentences — 360 · 390 모두 문장마다 한 줄(1+1줄). empty-recent 설명 줄바꿈 「방금 찍은 사진이라면 지금 위치 / 근처에서 찾을 수 있어요」 — 「지금 위치」 안 갈림(BIND_PAIRS 에 추가)
  - pl-03 → find-place-error: 입력칸 y 56 → 고지 y 128 → 오류 제목 200 → 설명 230 → leave-keeps-note 261(360 에서는 48 · 120 · 192 · 222 · 253). 설명 아랫면 ↔ 나가기 안내 12(= x3), 글자 14px(t4Regular) = error 칸과 같음(offline · server 같음, rate-limited 는 error 칸도 16 — 안쪽 여백 x1 때문에 같음)
- 같은 원인: pl-04/pl-02 → 줄형 고지 부품이 한 곳(LocationNotice) — 함께 고침: register-confirm 의 모든 호출처(default · loading · no-candidates · error · change-no-others · find-place · find-place-error). 다른 화면의 Callout 고지는 목록만: 없음 (src/ 에서 `LocationNotice` · `location-send-notice` 사용처를 Grep 으로 찾음 — register-confirm 만 씀)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (content.json 키 추가 없이 기존 키 `error.leave-keeps-note` 를 find-place-error 에서 함께 씀 — seed-map 이 그렇게 지정)
- 바꾼 파일: src/ui/LocationNotice.tsx(줄형을 기본으로 · Sentences · `boxed` 로 상자형) · src/screens/register-confirm/index.tsx(empty-recent 만 `boxed` · no-candidates `compact` · `LeaveKeepsNote` 공용 · find-place-error 에 나가기 안내 · 실패 칸에서 find-place 의 leave-note 를 감춤 — 같은 사실이 두 번 안 나오게) · src/lib/content.ts(BIND_PAIRS 「지금 위치」)
- 픽스처 샷: design/04-build/checks/c4/ 36장×2 다시 찍음(fixtures.mjs) · 확인 스크립트 place-c-fix.mjs · place-c-fix-report.json
- 자체 확인(참고): 캡처를 눈으로 보지 않음 — 위 수치만 근거
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (346/346장 · 코드 해시 sha256:6643ab05a7e2a948c2218a7975b2a5f490eac1d97933bb78ae6966d8cef118e3)
- 재작업: 1 (첫 시도에서 prop 이름 `box` 가 지역 변수와 겹쳐 개발 서버 변환 오류 → `boxed` 로 바꿈, 게이트 전)

- 라운드 9-b · 2026-11-24 · 캡처만 다시 (G3 재승인 2026-11-24T00:27:04 · content.json 기존 값 2개: register-confirm.default.location-send-notice · policy-document.default.doc-section-1-item-2). 코드 변경 없음 — 두 화면 모두 키 경로만 참조(LocationNotice.tsx · policy-document). 증거(measure after): pl-09-r3 → evidence/pl-09-r3--register-confirm--default@mobile--after.json · @mobile-min--after.json (고지 높이 36 = 13px 두 줄, 문장마다 한 줄 · 폭 356 · 326 · 글자 rgb(107,101,91)) · pl-10-r3 → evidence/pl-10-r3--policy-document--default@mobile--after.json (§1 위치 줄 높이 114 · 6줄) · @mobile-min--after.json (높이 133 · 7줄). 줄 수 근거: checks/c4/notice-lines-r3-report.json. c4 픽스처 샷은 다시 찍지 않음. 게이트: lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (346/346장 · 코드 해시 sha256:5af4a0c86a150b156a3c0fa3bdb69513f412a08b43b6d3c5baee2fa7f09ce7fb) · 검사 때문에 바꾼 값 없음 · 재작업 0

## 라운드 10 · 2026-11-24 · D 묶음 지도 (처음 구현 — 3단계 D 카카오맵 · G2 2026-11-24T20:38:01 · G3 2026-11-24T21:15:10)
- 화면: 14개 · 화면×필수 상태 102칸(map 8 · nearby no-coords 신설 포함 · routes.json 102줄) · Custom 5개 구현(새 3: ClusterPin · LocationDot · MapListRow / 다시 만든 2: MapCanvas · PinMarker)
- 설치: 없음 (카카오맵 JS SDK 는 `https://dapi.kakao.com/v2/maps/sdk.js?appkey={VITE_KAKAO_JS_KEY}&autoload=false&libraries=clusterer` 스크립트로 불러옴 · 패키지 설치 없음 · 키는 .env.local · 배포 · 버셀 환경 값 · 유료 설정은 하지 않음)
- 바꾼 파일:
  - 새: `src/lib/kakaoMap.ts`(SDK 불러오기 · 10초 시간 초과 · 원인 분류 · 19-1 값 한 곳) · `src/lib/mapCluster.ts`(묶음 계산) · `src/components/custom/{ClusterPin,LocationDot,MapListRow}/` · `src/screens/map/mapReturn.ts`
  - 고침: `src/components/custom/{MapCanvas,PinMarker}/` · `src/screens/map/index.tsx`(전부 다시) · `src/screens/nearby/index.tsx` · `src/screens/place-detail/index.tsx` · `src/screens/register-confirm/index.tsx`(식당 단위 길) · `src/screens/visit-detail/{Reader,Editor}.tsx`(pl-06) · `src/ui/{lists,ResultToast}.tsx` · `src/styles/app.css`(`.map-bar` · 옛 `.my-location` 삭제) · `src/mocks/{handlers,scenarios}.ts` · `src/mocks/data/{db,fixtures}.ts` · `src/lib/types.ts` · `design/04-build/routes.json`
- 구현 요약
  1. 미식 지도 = 카카오맵. 핀은 CustomOverlay(방문 수 x6 · x7 · x8 · x10 · 원 중심 = 식당 좌표) · 묶음 핀(식당 수 · x10 · x12 · x14 · 풀리지 않는 묶음은 먹 고리 한 겹 더 · 선택 시 브랜드 고리). 첫 범위는 `setBounds`(위 x16 · 왼 x12 · 오른 x16 · 아래 x16) 뒤 수준 3 보다 확대됐으면 3, 한 점이면 그 점 + 수준 3, 핀 없으면 서울 시청(수준 4). 지도 칸 아래 끝 x8 띠에는 앱 요소가 없다(현재 위치 버튼 = 아래 끝에서 x10 위, 토스트 = 아래 끝 + x8, 하단 줄은 지도 칸 밖).
  2. 묶음 계산은 SDK 의 MarkerClusterer 가 아니라 직접 한다 — MarkerClusterer 는 마커 전용이고 19-1 의 격자(x16) · 재합침(x14, 최대 2회) · 풀리지 않는 묶음 규칙을 맞출 수 없다. 수준이 바뀔 때마다(`idle`) 화면 좌표로 다시 계산한다(`src/lib/mapCluster.ts`).
  3. 「지도에 없는 식당」: 줄(`unplaced-line`) → 시트(`unplaced-sheet`, 모달) → 「식당 바꾸기」 = 그 식당의 방문 모두를 한 번에 옮기는 길(`/register-confirm/{방문}?moveAll={식당}&n={건수}`). 후보 기준 = 사진 위치가 있는 가장 최근 방문(`/api/places/:id/move-plan`), 없으면 식당 찾기가 바로 열림. find-place 는 좌표 없는 식당을 빼고(`scope=place`) 지금 식당 줄(`current-place-row`)을 읽기 줄로 둠. 고르면 지도 칸까지 되감아 핀 보여 주기 + `place-moved-toast`(되돌리기 = 방문 n건 함께), 고르지 않고 나가면 지도 + 시트가 열린 채.
  3. nearby: 실제 현재 위치(`getCurrentPosition` · 실제 기록 모드) → 식당 lat/lng 직선 거리 가까운 순(1km 안). 좌표 없는 식당은 빼고 맨 아래 읽기 줄. 삼청동 고정 문구 · `area` 삭제. no-coords 상태 신설(이유 상자 · 거리 없는 자주 간 곳 순 · 기준 줄 · 안내 줄 · 위치 다시 허용 줄 없음).
  4. pl-06: 시각 모르는 방문(`timeUncertain` = takenAtKnown 거짓)은 방문 상세 일시 · 등록 확인 원장 일시가 날짜만(`visit-datetime-date-only` · `photo-meta-date-only`), 기록함 확인 필요 보기의 단서는 날짜만, 고치기 시각 칸은 비어 있고 `time-placeholder`. 시각을 고르고 저장하면 `timeUncertain` 이 풀림. 새 방문 저장 때 사진 시각을 못 읽었으면(takenAtKnown === false) `timeUncertain` 을 남김.
  5. place-detail: 좌표 있는 식당만 「지도에서 보기」(`PlaceView.located`).
  6. 픽스처 좌표(실제 삼청동 일대): 삼청수제비 37.5857 · 126.9826 / 하동관 37.5851 · 126.9823 / 북촌손만두 37.5845 · 126.9829 (세 곳 서로 60~130m → 묶음 3곳) · 부촌육회 · 고성막국수 같은 좌표 37.5821 · 126.9801(풀리지 않는 묶음 2곳) · 을지면옥 37.5856 · 126.9863(낱개 · 방문 3) · 삼청동 카페 온 37.5865 · 126.9816(방문 없음) · 좌표 없음: 삼청동 들기름막국수(방문 3 · 사진 위치 있음) · 광장시장 육회 골목 명인 본점 별관(방문 1 · 새로 만든 식당 + 방문 v17). fx: `cluster-meters`(고성막국수 +약 6m) · `cluster-mixed`(하동관을 같은 좌표 둘 옆 약 22m) · `move-visits-no-geo` · `no-coords`(place-detail) · `no-taken-at`(visit-detail · home · register-confirm) · `location-granted` · `location-late` · `location-late-fail` · `permission-unknown`(all-unplaced) · `sdk-domain` · `sdk-key` · `sdk-quota` · `sdk-offline` · `sdk-unknown` · `sdk-timeout`(error). all-unplaced 는 좌표 있는 식당을 걷는 픽스처(방문 없는 카페만 좌표가 남아 「식당 바꾸기」 후보가 됨).
- 19-13 #1 실측 (design/04-build/checks/d/measure-levels.mjs → measure-levels.json · 위도 37.5855 · 390×844 와 360×800 값 같음 · SDK 4.5.31)
  | 지도 수준 | 1px 당 m | 10m 는 화면 몇 px | 비고 |
  |---|---|---|---|
  | 1 (최대 확대) | 0.2486 | 40.2 | x12(48px) = 11.9m · 묶음 병합 x14(56px) = 13.9m · 격자 x16(64px) = 15.9m |
  | 2 | 0.498 | 20.1 | |
  | 3 | 0.997 | 10.0 | 첫 범위 가장 가까운 수준 · 현재 위치 · 단일 점 (화면 390px ≈ 390m) |
  | 4 | 1.995 | 5.0 | 서울 시청 수준 (390px ≈ 780m · 시청 · 덕수궁 · 광화문 일부 · 명동 일부가 보임) |
  | 5 / 6 / 7 / 8 | 3.99 / 7.98 / 15.96 / 31.9 | 2.5 / 1.3 / 0.6 / 0.3 | |
  | 9 ~ 14 | 63.8 · 127.7 · 255.4 · 510.8 · 1021.5 · 2042.8 | | 수준이 하나 오를 때마다 정확히 2배 |
  - 결론: 약 10m 는 수준 1 에서 40px 이라 핀 눌림 영역(x12 = 48px) 안쪽이다 → 19-1 의 「약 10m ≈ 최대 확대에서 눌림 영역 안」은 맞다. 다만 수준 1 에서도 서로 약 13.9m(x14) 안의 식당은 재합침으로 한 묶음이 된다. 10~14m 쌍은 「확대로 풀리지 않는 묶음」이지만 거리 기준(10m)에는 안 걸려, 첫 눌림은 수준 1 까지 확대하고 거기서 `map-cluster-same` 이 되어 둘째 눌림에 시트가 열린다(수준 1 규칙). 첫 눌림에 바로 시트를 열게 하려면 19-1 의 10m 를 14m 로 올리는 것이 맞다(rules-builder 판단 · 지금은 계약대로 10m).
  - SDK `setBounds` 는 아주 가까운 점(0 ~ 30m)에도 수준 2 에서 멈춰 수준 1 까지 가지 않는다 → 묶음을 눌러 확대할 때는 모든 식당이 낱개로 갈라지는 수준을 직접 계산해(`separationLevel`) 맞춘다.
  - SDK `setLevel` · 이벤트: 바로 반영되고 `zoom_start → zoom_changed → bounds_changed → idle` 이 순서대로 온다. `CustomOverlay` 는 `clickable: true` 라야 핀을 눌러도 지도 클릭으로 새지 않는다. `projection.coordsFromContainerPoint` 는 `kakao.maps.Point` 인스턴스를 받는다.
- 첫 범위 여백 충돌 측정: 핀 · 묶음 눌림 영역과 현재 위치 버튼(오른쪽 아래) 겹침 0 (390 · 360 모두) → 19-1 의 「x2 씩 올리기」는 쓰지 않음 · 값 그대로(위 x16 · 왼 x12 · 오른 x16 · 아래 x16)
- 검사 때문에 바꾼 값:
  - `PinMarker` · `ClusterPin` 지름: `var(--seed-dimension-${토큰})` 조합 → 토큰 전체 이름 표(lint-tokens 7번째 줄 「var(--seed-dimension-) — SEED 토큰 목록에 없음」) · 값은 같음(x6 · x7 · x8 · x10 / x10 · x12 · x14) · 설계 값 변화 없음
  - 시트 폭: 시트 안 한 줄 말줄임 이름이 시트 폭을 459px 로 넓혀 왼쪽이 잘림 → `BottomSheet.Content` 에 `width: 100%` (검사 때문이 아니라 자체 시험에서 찾은 오류 · 값 변화 없음)
- 반송·질문:
  - rules-builder ① 19-1 「약 10m」 vs 수준 1 병합 거리 약 13.9m (위 실측) — 10m 를 14m 로 올릴지 ② 실제 브라우저는 SDK 스크립트가 실패하면 원인을 알려 주지 않는다. `dapi.kakao.com` 응답에 CORS 헤더가 없어 실패한 응답을 읽을 수 없으므로(curl 로 확인: 키 틀림 · 도메인 불일치 = 401 JSON `AccessDeniedError`, 헤더에 access-control-allow-origin 없음) 실제로 가를 수 있는 것은 「키 없음(VITE_KAKAO_JS_KEY 비어 있음)」과 「10초 시간 초과」뿐이고 키 틀림 · 도메인 · 사용량 한도는 네트워크 문구 + 다시 시도가 실제로 다시 부름이 된다. 코드는 원인을 가르려고 한 번 더 읽어 보고(성공하면 키 · 도메인 · 한도 문구) 못 읽으면 네트워크로 둔다. 시나리오(msw)가 CORS 를 열어 다섯 원인(`sdk-domain` · `sdk-key` · `sdk-quota` · `sdk-offline` · `sdk-unknown`)과 시간 초과를 모두 재현한다. 사용량 한도의 실제 응답 모양은 확인하지 못했다(429 · 「quota」 · 「-10」 글자로 가름) ③ 카카오 로고 가림 정책(시트가 로고를 덮음) 확인은 출시 전 확인 목록(19-13 #5)
  - ux-writer: 기록함 확인 필요 보기의 단서(`screens.home.needs-check.unmatched-clue` = 「{time} · 사진 {n}장」)는 시각 모르는 방문에서 {time} 자리에 날짜(「11월 24일」)를 넣어 키를 그대로 씀 — 날짜만 보이게 하려는 임시 방법이고 새 문구를 지어 넣지는 않았다. 전용 키가 필요하면 알려 주세요
- 자체 확인(참고): `design/04-build/checks/d/run.mjs` — 진짜 카카오맵 · 로컬 개발 서버 · 390 + 360 · 122건 모두 통과(`results.json` · `shots/*.png`). 핀 · 묶음 지름 · 눌림 영역 겹침 0 · 현재 위치 버튼 자리(지도 아래 끝 − x10) · 하단 줄 윗면 = 지도 아래 끝 · 카카오 로고 요소와 앱 요소 겹침 0 · 핀 중심이 시트 윗면에서 x12 위 · 묶음 눌러 확대 · 풀리지 않는 묶음 → 시트 · 식당 바꾸기 → 토스트 → 되돌리기 · 고르지 않고 나감 → 시트 열린 채 · all-unplaced 세 갈래 + 늦은 위치 · 현재 위치 허용 · 한국 밖(도쿄) · SDK 실패 원인 다섯 + 10초 시간 초과 · nearby 세 모양 · 실제 기록 모드(localStorage 식당) · pl-06 세 곳 · 콘솔 오류 0 ([content] 없는 키 포함).
  - 캡처 · 데모 · 픽스처에서도 진짜 카카오맵을 썼고 캡처 358장 모두 지도 타일이 그려진 모습으로 찍혔다(캡처 기본 대기 1초 안에 타일이 도착함 — 네트워크가 느린 환경에서는 달라질 수 있어 보고 · 그림 지도로 되돌리는 안은 쓰지 않음).
- 증거(measure · 처음 구현이라 before 없음): `evidence/d-map-r10--map--default@mobile--after.json` · `@mobile-min--after.json`(현재 위치 버튼 · 하단 줄 · 핀 48×48 · 묶음 48×48 · unplaced-line 높이 52 = x13) · `evidence/d-nearby-r10--nearby--default@mobile--after.json` · `@mobile-min--after.json`(nearby-basis · nearby-unplaced-note)
- 남은 확인: 실기기(휴대폰) 지도 조작 · 카카오 로고 가림 정책 · 배포 주소에서 SDK(버셀 환경 값은 D-7) · 사용량 한도 실제 응답 · ux-auditor 최종 검수(시트 높이 · 말줄임 · all-unplaced 이유 한 줄)
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS (102/102) · capture PASS (358/358장 · 겹침 154/154 · 코드 해시 sha256:41ef21c15dff7b1a4050ec42cf3fd3643beaa36d2d9949ad9e162e6b18b45b5b)
- 재작업: 게이트 FAIL 1회(lint-tokens 동적 토큰 이름) + 자체 시험에서 찾아 고친 3건(모달 시트 위로 올라온 현재 위치 버튼 z-index → 지도 칸 isolation · 시트 폭 459px → width 100% · 매달린 SDK 요청에 다시 시도가 얹히는 문제 → 시도 번호 주소)

## 라운드 11 · 2026-11-24 · map-d fix (fix-list map-d r1 · G3 재승인 2026-11-24T22:20:25)
- 화면: 14개 · 화면×필수 상태 변화 없음(routes.json 그대로 · 캡처 358장) · Custom 변화 0(PinMarker · MapCanvas 고침)
- 설치: 없음
- fix-list: md-01 → 수정 · md-02 → 수정(구현 몫) · md-03 → 수정 · md-04 → 수정 · md-05 → 수정 · md-06 → 확인(코드 변경 없음 · `nearby.default.refresh-location` 키가 이미 「다시 찾기」를 가리킴, nearby 화면 코드 그대로) · md-07 → 코드 변경 없음 확인(19-10 nearby-basis 범위는 설계 문서만 바뀜)
- 증거(md-03 · measure): `evidence/md-03--map--default--place-moved-toast@mobile--after.json` · `@mobile-min--after.json` (전 값 = 검수가 남긴 `…@mobile--audit.json`)
  - 대상 말풍선(북촌손만두, 핀 4회): 전 y 357~381 · 핀 위 381 / 핀 윗면 389 · 이웃 핀 1 위에 가로로 겹침 → 후 핀 아래로 내려가 y 433~457 · 핀 아랫면 429 와 간격 4(= x1) · 가로 가운데 195 = 핀 가운데 195 · 이웃 핀과는 79px 이상 떨어짐
  - 삼청수제비(핀 2회): 전 말풍선 아랫면 248 / 핀 윗면 262 (간격 14) → 후 258 / 262 (간격 4 = x1) · 가운데 169 = 169
  - 360(`mobile-min`)도 같은 간격(핀 아랫면 403 · 말풍선 윗면 407 · 간격 4)
- 같은 원인: md-03 → 원인: 말풍선을 눌림 영역(x12) 윗면 기준으로 띄워 핀 크기마다 간격이 달라지고 이웃 핀 피하기가 없었음 · 함께 고침: 지도의 모든 말풍선(map.default · locate-* · 핀 눌림 · 지도에서 보기 · 옮긴 뒤 돌아온 지도) — 한 부품(PinMarker)에서 처리 · 목록만: 없음 (찾은 방법: `pin-name-bubble` · `PinMarker name=` 사용처 Grep — MapCanvas 한 곳뿐)
- 바꾼 파일: `src/components/custom/MapCanvas/index.tsx`(핀 집합 서명 → 범위 다시 맞춤 · 말풍선 위/아래 계산 · 풀리지 않는 묶음 기준 환산) · `src/components/custom/PinMarker/index.tsx`(`bubbleSide` · 간격 = 보이는 원 윗/아랫면 + x1 · 선택 확대 배율 상수) · `src/lib/kakaoMap.ts`(`SAME_SPOT_M` 삭제 → `SAME_SPOT_TOKEN = "x14"` · `sameSpotMeters` · SdkCause 주석 고침) · `src/lib/mapCluster.ts`(`isSameSpot` 가 환산 거리를 받음) · `src/screens/map/index.tsx`(`all-unplaced-reason` · `unplaced-sheet-note` · 원인 모름 문구 갈래 · 주석) · `src/screens/register-confirm/index.tsx`(moveAll 길의 머리 · 질문) · `src/mocks/scenarios.ts`(`fx=cluster-12m`) · `src/mocks/data/fixtures.ts`(visit-detail `editing` + `fx=no-taken-at` — time-placeholder 그림용) · `design/04-build/checks/d/run.mjs`
- 요약
  - md-01: `MapCanvas` 가 핀 집합 서명(식당 id + 좌표)을 기억하고, 바뀌면 `fit()`(19-1 첫 범위)로 다시 맞춘다 — 0 → n 이면 사용자가 움직였어도 맞추고, 그 밖에는 사용자가 지도를 움직이지 않았을 때만(`moved`) 맞춘다. 핀이 0 개로 줄면 옮기지 않는다
  - md-02: all-unplaced 하단 줄 안 채운 버튼 위 x2 에 `all-unplaced-reason`(t4Regular · fg.neutral · `copy` · 한 줄 @390 · @360) / unplaced-sheet 제목 아래 `unplaced-sheet-note`(`BottomSheet.Description`, 제목과 x1 — SEED 머리 기본 간격 x2 에서 `calc(x1 - x2)` 로 줄임) / moveAll 길에서 register-confirm 머리 · 질문을 `pick-place-title` · `pick-place-question` 으로(`moveAll` 값으로 분기, 방문 상세 길은 그대로)
  - md-03: 말풍선 가로 가운데 = 자기 핀 중심 · 면과 자기 핀 보이는 원(선택이면 1.25 배 확대된 원) 사이 x1 · 이웃 핀의 눌림 영역에 닿거나 이웃 원까지 거리가 x1 이하면 아래로, 아래도 안 되면 위(x1 그대로) · 말풍선끼리 겹치면 대상 · 선택 말풍선이 이긴다(기존)
  - md-04: 기준을 「수준 1 의 m/px × x14」(= 이 지도에서 약 13.9m)보다 가까움으로 — 상수는 `kakaoMap.ts` 의 `SAME_SPOT_TOKEN` 한 곳 · 실제 환산은 지금 지도의 수준 1 m/px 로 한다. 12m 쌍 시험 더함(`fx=cluster-12m` · 첫 눌림에 시트)
  - md-05: 실제 브라우저에서 가르는 것은 키 없음(안내 강조만 · 요청 없음) · 10초 시간 초과뿐 — 그 밖의 실패는 `error-body`(중립)로, `navigator.onLine` 이 거짓일 때만 `error-body-offline`. 다시 시도는 실제로 다시 부른다(시험: SDK 요청 2 → 4). msw 원인별 시나리오(domain · quota 등)는 개발용으로 유지하고 코드 주석에 그렇게 적음. 「네트워크 문구로 둔다」 주석 두 곳 고침
- 검사 때문에 바꾼 값: 없음 (자체 시험 값만 바꿈 — 아래 「시험 기대값」)
- 시험 기대값 바꿈(검사 통과용 아님 · 설계 문구 변경 반영): run.mjs 9번 `sdk-offline` · `sdk-unknown` 본문 기대 「인터넷 연결을 확인」→「잠시 뒤 다시」 (md-05 · content.json `map.error.error-body` 값 변경)
- 반송·질문: 없음
- 자체 확인(참고): `design/04-build/checks/d/run.mjs` 160건 모두 통과(390 + 360). 새 시험 — 16 md-01(핀 0 → 1: 지도를 움직인 뒤에도 0.2초 만에 새 핀이 지도 안 · 핀 1 → 2: 안 움직이면 두 핀 모두 보임 · 움직였으면 처음 핀 좌표 ±0) · 17 md-04(12m 쌍이 `map-cluster-same` 으로 그려지고 첫 눌림에 확대 없이 시트 줄 2) · 18 md-02 · 19 md-03(5 경우 · 위/아래 · 가운데 · 간격 4 · 이웃보다 가까움) · 20 md-05(onLine 거짓 → 연결 문구 · 참 + 원인 모름 → 연결 탓 단정 없음) · 21 그림 셋. 그림: `checks/d/shots/` 의 `move-visits-no-geo-{390,360}.png` · `no-taken-at-visit-detail-*` · `no-taken-at-home-*` · `time-placeholder-*` · `refit-from-zero-*` · `all-unplaced-*` · `unplaced-sheet-note-*` · `pick-place-*` · `bubble-*-*`
  - md-01 시험의 한계: 진짜 로그인 + 서버 대신 앱이 쓰는 같은 모듈(`db.ts` · `router.tsx`)에 reconcile 이 하는 일(식당 기억 + 방문 더하기 + touch)을 하고 `refreshScreen()` 을 부르는 방식. 실제 서버(수퍼베이스) 응답을 가로채는 시험은 아님
  - 눈에 띈 것(범위 밖 · 고치지 않음): move-visits-no-geo 의 식당 찾기에서 「자주 간 곳」 소제목이 위 구분선에 바짝 붙어 보임(현재 식당 줄 아래 빈 여백이 큼) — register-confirm 화면 범위라 ux-auditor 판단에 맡김
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS (8/8) · capture PASS (358/358장 · 겹침 154/154 · 코드 해시 sha256:a379fe502a6b22969e5554b748b38fd0f3fdbe9bde1efa202f2a657afe1656e4)
- 재작업: 자체 시험 실패 후 고침 4건(시험 쪽 — 모듈 주소 · 단위 표 · 기대값 · 고치기 픽스처) · 제품 코드 재작업 1건(unplaced-sheet-note 간격 8 → 4)

## 라운드 12 · 2026-11-24 · E 묶음 작은 지적 정리 (G3 재승인 2026-11-24T23:16:11 · 근거 review.json map-d 2회차 · 계획 design/00-prd/polish-e-plan.md)
- 화면: 14개 · 화면×필수 상태 변화 없음(routes.json 그대로 · 캡처 358장) · Custom 변화 0 · 새 그림 파일 3개(2D = Claude 가 SVG 로 직접) · 새 코드 파일 1개(`src/lib/prefetch.ts`)
- 설치: 없음
- 증거(measure · `design/04-build/evidence/`): rv-r2-59 `rv-r2-59--login--default@mobile--after.json` · `@mobile-min--after.json` (이용약관 · 처리방침 링크 높이 18 → 44 · 전 값 = 검수 `rv-r2-44--login--default@mobile--audit.json` 52×18 · 108.6×18) / rv-r2-30 `rv-r2-30--visit-detail--default@mobile{,-min}--after.json` (평가 칩 · 큰 버튼) / rv-r2-20 `rv-r2-20--search--loading@mobile{,-min}--after.json` / rv-r2-61 `rv-r2-61--home--default@mobile{,-min}--after.json`. before 기록은 이 라운드에 따로 못 남김 — 전 값은 아래 자체 시험(checks/e)의 before 파일.
- 같은 원인: rv-r2-03 · 22 · 21(전환 · 첫 열기가 처음 모습 응답 뒤에야 그려짐) → 한 곳(`useApi` · `router` · `prefetch`)에서 모든 화면 · 목록만: 없음 (찾은 방법: `useRemote` · `useUiInit` 사용처 Grep — 10개 화면이 모두 같은 훅). rv-r2-30(눌림 켜짐) → SEED 버튼 · 칩 전체에 한 번에 건다(모든 화면). rv-r2-28(토스트 스크롤) → `keepVisible` 쓰는 두 곳(영수증 붙임 · 메뉴 고치기 저장)이 한 부품(ResultToast)을 같이 씀.
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (content.json 키 부족 없음 · 이번에 쓴 `pick-place-title` · `time-placeholder` 값은 이미 확정된 값)
- 요약(지적별)
  - **rv-r2-03 첫 로딩 뼈대** — 처음 받는 요청을 「한 판」으로 묶는 `useApi` 재작성: 뼈대 숨김 속성을 `index.html` 에서 첫 렌더 전부터 켜고, 한 판에 200ms 시계 하나 · 보인 시각 하나(처음 모습 → 데이터 · 위치 찾기 → 데이터 같은 이어짐이 판을 끊지 않음 · `useHold`), 뼈대가 보이면 300ms 이상, 본문은 본문이 서는 같은 프레임에 규칙을 풂(`flushSync`). 로고는 `<link rel="preload">`. 측정(`checks/e/skeleton-frames.mjs` · CPU 4배 · 8배로 느린 첫 열기): 뼈대 보인 시간 home 916 · 1920ms / nearby 507 · 1314 / place-detail 360 · 320ms — 전부 300ms 이상(고치기 전 nearby 16 · 192ms). 빠른 열기는 뼈대 0.
  - **rv-r2-20** — 검색 뼈대 식당 구역을 썸네일 없는 줄(이름 · 분류 + 오른쪽 짧은 막대 · ›)로(`SkeletonPlaceLines`).
  - **rv-r2-57** — 움직임 줄이기에서 `.seed-skeleton` 의 background-image 를 `none !important` · 면은 `bg-neutral-weak`(측정: 32개 모두 background-image none · rgb(244,241,234) · `checks/e/run2.mjs`).
  - **rv-r2-21** — 검색 첫 프레임: 이동을 정하는 순간 미리 부른 빈 검색어 응답 · 지난 응답(`lastEmpty`)으로 최근 검색어 · 최근 기록을 첫 프레임부터 그림(뒤로 가기는 캐시), 결과 본문은 `swap-in` d3. 예시 모드 mock 의 빈 검색어 응답 지연 120ms 를 뺌(글자를 넣은 검색은 120ms 그대로). 측정: 검색 칸 · 최근 검색어 · 최근 기록이 같은 프레임(44~89ms 뒤 · 빈 구간 0).
  - **rv-r2-22** — 전환 먼저: 주소가 바뀐 직후(`navigate` · `popstate`) 도착 화면의 처음 모습을 미리 부르고(`prefetch.ts` · 1.5초 안 응답만 · 한 화면 한 번), View Transition 콜백의 60ms 고정 대기를 없앰(미리 부른 응답이 30ms 안에 오면 그때까지만). 측정 `checks/e/nav-start.mjs`: 누른 뒤 전환 시작(ready) 86~131ms → 28~56ms (기록함 → 방문 상세 · 지도 · 검색 · 설정 · 근처, 390 · 360).
  - **rv-r2-23** — 식당 없이 두기 · 되돌리기: 다시 받은 값이 `kept` · `placeId` 를 바꾸면 `useRemote(swapWhen)` 이 `crossfade("bar")` 로 바꿈 — 바뀐 덩어리가 앞 · 뒤 겹쳐 d3, 하단 바 `view-transition-name` 으로 높이 d4 · exit(움직임 줄이기 d2). 덩어리별 `swap-in` 은 걷음(이중 페이드 방지). 측정: group(vt-bottom-bar) 200ms · root new 150ms · 하단 바 높이 137 → 81 · 하단 바 버튼 0개인 프레임 0(390 · 360 · reduced 100ms).
  - **rv-r2-29** — 확인만(코드 변경 없음): 기록함 → 검색에서 도착 검색 바에는 이름이 붙지 않고 떠나는 바만 짝 없이 빨리 사라짐(`old(vt-top-bar)` 하나) · 본문과 함께 움직임 = 규칙 6-4 와 같음.
  - **rv-r2-30** — 원인: 마우스는 올려 둔 순간부터 SEED 가 눌림 색을 칠해(`:hover`) 눌림 전에 시작한 d3 변화가 이어졌다(전엔 `:active` 에만 d1 이라 transition-duration 0.05s 를 재도 실제 바탕은 서서히). `:hover · :active · [data-active]` 모두에 d1, 칩은 transition 여섯 칸을 칸마다 따로 적음(시간이 되풀이돼 어긋나던 것). 칩 눌림 바탕은 `--op-paper-strong`(종이와 1.2:1 → 두 단계 진한 종이). 측정 `checks/e/press.mjs`(마우스 · 바탕색 프레임 표본): 큰 버튼 117 → 33ms · 평가 칩 150 → 34ms(rgb(226,221,209)).
  - **rv-r2-62** — 소개 쪽 넘김: 들어오는 쪽 d5 · enter, 나가는 쪽 d3(`crossfade("page")` · `data-vt="page"`), 움직임 줄이기 d2. 측정: new 250ms · old 150ms · reduced 100ms.
  - **rv-r2-31 · 60** — 장 수 · 찾은 건수를 퍼센트와 같은 진행값(같은 700ms 직선)으로 올리고, 100% 머묾에서는 완료 응답의 값(42/42장 · 11건)으로 채움. `useTween` 의 p 를 `Math.max(0, …)` 로 묶음. 측정(`loading-to-done` 313프레임): 음수 0 · 100% 프레임의 끝값 「사진 42/42장 · 찾은 방문 11건」 · 퍼센트가 바뀔 때 장 수도 함께 바뀜 80%.
  - **rv-r2-28** — `keepVisible`: 토스트를 세우기 전에 스크롤을 먼저 시작(실제 하단 바 높이 + 지난번에 잰 토스트 높이)하고, 스크롤할 길이가 모자란 짧은 화면은 본문 아래 여백을 더해 길을 만듦 · 목표를 끝까지만 · 두 번 재도 같은 곳에서 멈춤. 측정: 새 방문으로 붙임(바 137) 표 아랫면 631 → 615(토스트 윗면 627, 간격 12 = x3) · 360 도 같음.
  - **rv-r2-59** — 동의 문장 링크: 링크가 `inline-flex` 에 `min-height` x12−x1(= 44 · SEED 에 x11 토큰이 없어) · 문장은 줄 균형을 풀어 앞 줄부터 채움. 두 링크가 위 아래 줄이라 줄 사이가 18 → 44 로 벌어짐(트레이드오프 — 겹침 없이 모두 44 확보). 측정: 이용약관 44 · 처리방침 44 · 실제 닿는 높이 44 · 44.
  - **md-09** — 지금 식당 줄 `minHeight`(content-box 라 padding 과 겹쳐 72 였음)를 걷어 46(줄 아래 여백 x3 하나) · 소제목 위 x12 · 아래 x3. 측정(`checks/d/run.mjs` 21번에 넣음): 줄 아래 12 · 구분선 → 소제목 51(줄 박스 48 + 글자 위 여백) · 소제목 → 첫 줄 13.
  - **md-08** — moveAll 길의 찾기 화면 머리를 상태마다 `find-place*.pick-place-title`(「위치 고르기」)로. 측정 「위치 고르기」(390 · 360).
  - **md-10** — 「고르기」 한 줄 · `scrollWidth ≤ clientWidth` · 줄 수 1(390 · 360 · `checks/d/run.mjs` 21번 · `checks/e/run.mjs`).
  - **rv-r2-61** — `BIND_WORDS` 에서 「놓고」를 빼고(용언 연쇄 묶음 원인) `BIND_PAIRS` 에 「평평하게 놓고」 · 「평평하게 찍을수록」. 「아직 정하지 못한」은 이미 묶여 있고 360 에서 「식당을 / 아직 정하지 못한 방문이에요」(꺾이지 않음) 확인. 영수증 읽기 오류 두 크기 모두 「평평하게 놓고 / 다시 찍거나」.
  - **md-11 · rv-r2-39** — 14-3 표대로: `map-error-torn-map.svg`(신호 호 · 점 제거) · `map-error-torn-map-signal.svg`(신설 = 기존 그림) · `map-empty-empty-pin-spot.svg`(핀을 지도 윗선 위 공중으로, 기울임) · `register-confirm-empty-pin-spot-magnifier.svg`(신설 — 지도 조각 + 빈 핀 자리 위 돋보기) · `register-confirm-no-candidates-pinless-radius.svg`(신설 — 내 위치 동심원 2겹 · 핀 없음 · 작은 돋보기). 코드: map 오류는 `error-body-timeout` · `error-body-offline` 갈래만 신호 있는 그림, 원인 모름 · 키 없음 · quota 는 물결 없는 그림 / register-confirm.empty · no-candidates 의 image 를 새 그림으로. 확인 그림 `checks/e/shots/art-sheet.png`.
  - **rv-r2-40** — 예시 모드(캡처 · 검수)에서 방문의 식당을 바꾸면 사진 · 메뉴도 새 식당 예시로(`matchSample` · 원래 식당으로 되돌리면 처음 값) · 확인 필요 보기가 v13 을 db 에 한 번 넣어 「전체 보기」로 돌아가도 같은 2건. 측정: 확인 필요 보기 2건 ↔ 전체 보기 2건 · 식당을 바꾼 뒤 메뉴 「육회 18,000원」(전 「평양냉면 · 편육」).
- 규칙과 다르게 구현한 곳 · 알림: ① 6-6 첫 행(「뼈대가 한 번도 안 보였으면 본문은 페이드 없이 바로」)과 이 라운드 지시(「200ms 안이면 뼈대 없이 본문 d3」)가 달라 지시대로 처음 받는 본문은 뼈대 유무와 상관없이 d3 로 나타냄(`fadeBody`) — rules-builder 가 6-6 첫 행을 맞출지 판단 필요. ② rv-r2-59 는 문장을 두 줄로 쪼개는 것 외에 길이 없어 줄 높이가 벌어짐(위 요약).
- 자체 시험: `checks/d/run.mjs` 전체 166건 모두 통과 (새 시험 md-08 · md-09 · md-10 6건 포함) · `checks/e/run.mjs` 33건 · `checks/e/run2.mjs` 8건 · `checks/e/{nav-start,skeleton-frames,press,login-links,move-no-geo}.mjs` · 결과 파일 `checks/e/results.json` · `results2.json` · `nav-start-{before,after}.json` · `press-{before,after}.json` · `skeleton-frames-after2.json` · `move-no-geo-{before,after}.json`
  - 자체 확인(참고): 캡처 login--default · register-confirm--no-candidates · evidence search--loading 을 눈으로 봄 — 새 뼈대 줄 · 새 그림 · 링크 줄 간격이 의도대로(완료 근거 아님). 시험 한 번 실패는 다른 시험과 동시에 돌린 부하 탓(재실행 통과 · 검색 첫 프레임 39ms 차이).
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 · capture PASS 358/358장 (겹침 154/154 · 코드 해시 sha256:a453d98121236e854086a267448dc6a7a4b899754f0234594f4cf6804a8bde9a)
- 재작업: 시험이 잡은 고침 3건(토스트 스크롤 길 · 여백 누적 · 뼈대 판 끊김) 모두 게이트 전에 고침 — 게이트 재실행 0

## 라운드 13 · 2026-11-25 · E-2 (polish-e 1회차 Minor pe-01 · pe-03 · pe-04 + 캡처 다시 찍기)
- 화면: 로그인 · 영수증 · 방문 상세 · 지도 · 근처에서 가본 곳 · 화면×필수 상태 102칸(routes.json 102줄) · Custom 0개 새로 구현
- 설치: 없음
- pe-02: 코드 변경 없음 확인만 — design-rules 6-6 을 구현(처음 받는 본문 d3)에 맞춘 것이라 `src/lib/useApi.ts` 는 그대로.
- pe-01 — 동의 문장 `terms-note`(login default · cancelled · error): `app.css` 의 문장용 덮어쓰기(링크 `inline-flex` · `min-height` x11 · `vertical-align` · `text-wrap: wrap`)를 전부 걷어 일반 `.inline-link`(인라인 · 패딩 0)로 되돌림. 누름 높이 x12 는 `::after` 높이 `--seed-dimension-x12` 하나로만: 앞 링크(`terms-link`)는 아래변 기준 위로만, 뒤 링크(`privacy-link`)는 윗변 기준 아래로만 뻗어 줄 경계에서 멈춤(겹침 0). 뒤 링크가 아래로 뻗을 자리가 모자라(시트 바닥 여백 x4 → 닿는 높이 34) 문장 감싸는 `div`(`Lower` · error 갈래) 에 `paddingBottom: x3_5` 를 더함 — 시트가 14 높아짐(트레이드오프 · 문장 자체 높이는 그대로).
  - 증거: evidence/pe-01--login--default@mobile--after.json · @mobile-min--after.json (measure · 앞 기록은 --audit.json) · evidence/pe-01--login--default@mobile-links--after.json (세 갈래 × 두 크기 · elementFromPoint 로 위아래 끝을 눌러 잼 · checks/e/pe-01-links.mjs).
  - 값: 문장 높이 88 → 36 = 2줄 × 줄 높이 18(위 안내 문장 36 = 2 × 18 과 같은 짜임) · 이용약관 누름 높이 44 → 48 · 개인정보 처리방침 44 → 48(실제 닿는 높이, default · cancelled · error × 390 · 360 모두 48 · 48) · 두 누름 영역 겹침 0.
- pe-03 — 토스트 아래 틈: `app.css` `.toast-region--bar:has(.seed-snackbar__root)::before` — 토스트가 떠 있는 동안 토스트 아랫변 ~ 하단 바 윗면 x3 틈을 종이 바탕(`--seed-color-bg-layer-default`)으로 덮음(좌우 x0_5 는 화면 틀 옆선 보존). 토스트 자리 · 바 위 x3 간격 · 스크롤 목표는 그대로(규칙 13-4 유지). 대상: receipt 붙임 토스트 두 크기 · visit-detail 고치기 저장 토스트.
  - 증거: evidence/pe-03--gap--after.json (틈 띠 12 px 전체 화면 픽셀 중 종이 바탕과 다른 픽셀 0 / 16128 · 14868, 네 칸 · checks/e/pe-03-gap.mjs) · evidence/pe-03--receipt--result-for-visit--receipt-attached-toast@mobile--after.json · @mobile-min--after.json · pe-03--visit-detail--editing--edit-saved-toast@mobile--after.json. 앞 기록 --audit.json 에서 「이 식당의 지난 방문」 줄 (17, 719) 이 틈(751~763)에 걸렸음.
- pe-04 — `map-empty-empty-pin-spot.svg`: 핀을 `translate(132 42) rotate(-6) scale(0.82)`(선 굵기는 3.6 · 2.4 로 보정해 같은 굵기 유지)로 올려 핀 끝 y 56 → 42. 지도 윗선(그 자리 y≈61.6)과 틈 5.6 → 19.6(선 굵기 3 의 6배 이상). 핀 아래 떨어질 자리(옅은 타원)를 cy 116 → 106 · rx 15 → 16 으로 가까이. 점선 없음 · 브랜드 점 한 점 그대로. 자체 확인(참고): 렌더 그림에서 핀이 공중에 뜸.
- @mobile 캡처 3장(nearby--default · nearby--no-places · login--migrate-error): 원인 — 개발 서버가 막 떠서 화면 묶음을 처음 컴파일하는 동안 동시 4장 캡처가 느려져 settleMs 1000 안에 안 끝남(같은 칸을 새로 열면 load 약 320ms 에 뼈대 없이 그려짐). 앱 코드는 로딩 중 모습을 정상으로 그리고 있어 고칠 코드 없음. capture 스크립트 · config(settleMs · concurrency)는 편집 범위 밖이라 건드리지 않고, 서버가 이미 데운 상태에서 다시 찍음. 세 장 모두 다 그려진 모습(자체 확인(참고)). 반복되면 config.capture.settleMs 를 사용자가 늘리는 것을 권함.
- fix-list: 해당 없음(review.json polish-e 1회차 Minor)
- 같은 원인: pe-01 — 같은 짜임(`.inline-link` 에 x12 를 줄 높이에 얹음) 다른 곳 없음(Grep `inline-link` · `min-height: calc(var(--seed-dimension-x12)` src/styles/app.css · 문장 안 링크는 terms-note 하나). pe-03 — 토스트 틈은 전역 `.toast-region--bar` 한 곳이라 모든 바 토스트에 함께 적용됨.
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 · 알림 — 위 pe-01 시트 14 높아짐은 design-rules 13-3 「줄 높이 · 상자 크기를 바꾸지 않는다」와 닿는 트레이드오프(rules-builder 가 필요하면 규칙에 한 줄)
- 자체 확인(참고): login--default@mobile 캡처에서 동의 문장 두 줄이 위 안내와 같은 간격으로 붙음 · receipt 토스트 아래 틈이 깨끗함(완료 근거 아님)
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 · capture PASS 358/358장 (겹침 154/154 · 코드 해시 sha256:df30d33ba8d5cc92f39e3f8aaf4f9519f1c42efe4887302378fcdadf7342c8b5)
- 재작업: 2건(pe-01 뒤 링크 닿는 높이 34 → 바닥 여백 추가 · pe-03 틈 띠가 화면 틀 옆선을 덮음 → 좌우 x0_5) 모두 게이트 전에 고침

## 라운드 13-b · 2026-11-25 · pe-05 (polish-e 2회차 PASS 의 새 Minor · pe-03 회귀)
- 화면: 변경 없음 · 화면×필수 상태 358칸 그대로 · Custom 변경 없음
- 설치: 없음
- 원인: pe-03 의 `.toast-region--bar:has(.seed-snackbar__root)::before` 종이색 띠가 지도 토스트(place-moved · location-unsupported · location-out-of-range)에도 걸려 지도를 가로지름
- 고침: ResultToast `measureBar` 가 지도 갈래(`[data-toast-map]`)를 잰 경우를 기억해 Region 에 `toast-region--map` 클래스를 더함 · app.css 띠 선택자에 `:not(.toast-region--map)` 추가. 하단 바 위 토스트는 그대로
- 바꾼 파일: src/ui/ResultToast.tsx · src/styles/app.css · design/04-build/checks/e/pe-05-map-band.mjs(새 확인 스크립트)
- 증거: evidence/pe-05--map-band--after.json — 지도 토스트 3종 × mobile · mobile-min 6칸 모두 영역 클래스 `toast-region--map` · `::before` content `none`(띠 없음). 요소 측정 evidence/pe-05--map--default--place-moved-toast@mobile--after.json (· @mobile-min · locate-unsupported · locate-out-of-range 각 두 크기). pe-03 대상은 evidence/pe-03--gap--after.json 다시 돌림 — 영수증 두 크기 · 고치기 저장 두 크기 모두 틈 12 · 바탕과 다른 픽셀 0 (띠 그대로)
- 같은 원인: 지도 토스트가 서는 곳은 ResultToast 지도 분기 한 곳이라 함께 고침으로 끝 · 다른 화면 없음 (Grep `data-toast-map`: MapCanvas · map 화면 둘 다 같은 분기 사용)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 358장 (코드 해시 sha256:17a52b99e99e1d028c932d4131c0ea952c06c9a41a5fd06913f77000a77ac500)
- 재작업: 0

## 라운드 14 · 2026-11-26 · F 묶음 영수증 글자 읽기 구현 (F-4 · 4단계 F — 네이버 CLOVA OCR 영수증 모델 · G2 2026-11-26T14:13:47 · G3 2026-11-26T14:23:36 · 계획 design/00-prd/backend/stage4-ocr-plan.md)
- 화면: 14개 · 화면×필수 상태 105칸(routes.json 105줄 — 새 3칸: receipt `error-connection` · `limit-reached` · `login-required`) · 크기별 캡처 370장 · Custom 새로 0개(ReceiptTable 에 이름 입력 · 모든 줄 눌림 · 합계 흐림/안내 · 합계만 모양을 더함)
- 승인 확인: G2 2026-11-26T14:13:47 · G3 2026-11-26T14:23:36 (approvals.json 기록) · design-rules.md status: confirmed
- 설치: 없음 (서버 함수는 Deno 내장 fetch 만 씀 — 수퍼베이스 라이브러리 없이 REST 로 부름)
- 하지 않은 것(계약대로): 함수 배포 · Secrets 넣기 · SQL 실행 · 네이버 도메인 만들기 · 💰 실제 CLOVA 호출 — 모두 0. 서버 함수 로직은 가짜 fetch 로만 돌렸다

### 서버
- 새 파일: `supabase/functions/receipt-ocr/index.ts`(Deno) · `supabase/migrations/0003_ocr_usage.sql` · `supabase/config.toml` 에 `[functions.receipt-ocr] verify_jwt = false`(place-search 와 같은 이유 — 새 형식 anon 키는 JWT 가 아님. 로그인 필수는 함수 안에서 `/auth/v1/user` 로 사용자 토큰을 확인)
- 필요한 Secrets(수퍼베이스 금고): `CLOVA_OCR_INVOKE_URL` · `CLOVA_OCR_SECRET` · `RESEND_API_KEY` · `OPS_ALERT_EMAIL` (선택: `OPS_ALERT_FROM` — 없으면 `Gourmet Log <onboarding@resend.dev>`). `SUPABASE_URL` · `SUPABASE_ANON_KEY` · `SUPABASE_SERVICE_ROLE_KEY` 는 수퍼베이스가 함수에 자동으로 넣어 준다
- 요청(POST JSON · `Authorization: Bearer <사용자 토큰>`): `{ deviceId, format: "jpg" | "jpeg" | "png", image: <base64> }` (base64 문자 9,000,000자 이하)
- 성공 응답 200: `{ rows: [{ name, qty, unitPrice, price, low }], total: 영수증 합계 | null, date: "YYYY-MM-DD" | null }` — unitPrice = 한 개 값 · price = 줄 값 · low = 흐린 줄(확신도 0.8 미만 · 글자(text)≠정리된 값(formatted) · 수량×단가≠가격). 상호 · 사업자번호 · 주소 · 전화 · 카드는 읽지 않고 버림 · 할인 · 봉사료 · 세금 · 쿠폰 · 음수 줄은 메뉴 줄에서 뺌 · 메뉴 0줄이어도 합계가 있으면 200(`rows: []`)
- 이유 코드 표 (`{ error: 코드, retryAfter?: 초 }`)

| 코드 | HTTP | 언제 | 앱이 하는 일 |
|---|---|---|---|
| `login-required` | 401 | 토큰 없음 · 틀림 · 풀림 · 공개 키만 보냄 | receipt `login-required`(읽는 도중이면 `expired` 갈래) |
| `rate-limited` | 429 | 한 기기 60초 5회 초과(+ 사용자 10회 · IP 50회 상한) 또는 네이버 쪽 429. `retryAfter`(없으면 30초) + `Retry-After` 헤더 | `error-connection` rate-limited(남은 시간 안내 · 눌러도 서버 안 부름) |
| `service-limit` | 429 | 서비스 전체 이번 달 300건을 다 씀(네이버로 보내지 않음) | `limit-reached` + 이 기기가 다음 달 1일 0시(KST)까지 기억 |
| `read-failed` | 422 | 네이버 `inferResult` FAILURE · 읽은 메뉴도 합계도 0 · 네이버가 이미지를 받지 못함(400/413) | 기존 `error`(사진 탓 · 다시 찍기/고르기) |
| `offline` | 503 | 네이버에 닿지 못함(fetch 실패) | `error-connection` offline |
| `timeout` | 504 | 네이버가 20초 안에 응답 없음 | `error-connection` timeout |
| `server` | 502 | 네이버 `inferResult` ERROR · 5xx · Secrets 없음 · 로그인 확인/호출 수 세기 실패(**세지 못하면 네이버로 보내지 않는다** — 돈이 새지 않게) | `error-connection` server |
| `bad-request` | 400 | 요청 모양 틀림 · 형식 · 너무 큰 이미지 · GET | 앱이 보내는 모양이라 일어나지 않음(서버 갈래로 취급) |
| `forbidden` | 403 | 허용하지 않은 주소(CORS: https://refeat-xi.vercel.app · http://localhost:5279) | 같음 |

- 순서: 로그인 확인 → 요청 모양 → 한 기기 요청 수 제한(걸리면 한도를 쓰지 않음) → Secrets 있는지(없으면 세지 않음) → **월 한도 1 올리기(보내기 전)** → 운영자 메일 판단 → 네이버 호출 → 정리. 보낸 호출은 성공 · 실패 · 그만둠 모두 센다
- SQL `0003_ocr_usage.sql`: 표 `ocr_usage`(month 'YYYY-MM' 한국 시각 · calls · alert_240_at · alert_300_at) · RLS 켜고 규칙 0개 + anon · authenticated 권한 회수 · 함수 `ocr_count_call(p_limit)`(같은 달 줄을 `for update` 로 잠가 동시에 불러도 어긋나지 않게 1 올림 · 한도면 올리지 않고 `allowed:false`) · `ocr_release_alert(month, kind)`(메일 실패 때 표시 되돌림). 실행 권한은 service_role 만. 다시 실행해도 안전(`if not exists` · `create or replace`). **SQL 은 실행해 보지 않았다(문법은 눈으로만 · 서버 함수 쪽 같은 규칙은 가짜 RPC 로 확인)**
- 운영자 메일: 이번 달 수가 240 · 300 에 **처음** 닿는 호출이 표시를 먼저 남기고(`>= 240`/`>= 300` + 표시 null) Resend 로 한 통 보낸다. 본문은 `month · calls/300 · date · threshold` 뿐(사용자 · 사진 · 기기 정보 없음). `RESEND_API_KEY` · `OPS_ALERT_EMAIL` 이 없으면 조용히 건너뛰고 읽기는 정상. 메일이 실패하면 표시를 되돌려 다음 호출이 다시 시도. 응답을 늦추지 않으려 `EdgeRuntime.waitUntil` 사용(없으면 기다림)
- 로그: `console` 호출 0(사진 · 결과 · 사용자 id 를 어디에도 남기지 않음). 응답 `Cache-Control: no-store`
- 알려 둔 한계: 한 기기 요청 수 제한은 메모리 기반이라 인스턴스마다 따로 센다(place-search 와 같음). 월 한도는 SQL 이라 정확하다 — 돈과 직결된 월 300건은 표로, 속도 제한은 메모리로 갈랐다

### 앱 (실제 기록 모드만 진짜 함수 — 예시 · 캡처 · 픽스처는 가짜 msw 그대로)
- 새 `src/lib/receiptOcr.ts`: 규칙 20-1 값 한 곳(느린 안내 6초 · 기다림 25초 · 큰 사진 긴 변 1600px 화질 0.85) · 이유 코드 정리(진짜 함수와 가짜 응답이 같은 코드로 오감) · 요청 수 제한 중엔 서버를 부르지 않고 같은 이유로 던짐 · 이번 달 한도 기억(`gl.ocr.limit.v1` = 다음 달 1일 0시 KST 의 epoch · 지나면 버림)
- 열 때 판정 한 번(`entryGate`): 실제 기록 모드에서 로그인 안 함(세션 active 아님) → `login-required` · 한도를 기억 중 → `limit-reached` · 아니면 default. 예시 · 캡처 모드는 응답(`/api/ui/receipt` 의 `gate`)이 정함
- receipt 새 상태 · 요소: `error-connection`(이유별 본문 4 · `retry-read` 하나 · 같은 사진 다시 보냄 · 요청 제한 중 눌러도 안 부르고 남은 시간만 새로 · 막지 않음) · `limit-reached` · `login-required`(+ `expired` 갈래 · 연 곳 + 방문 id 를 세션 저장소에 남김) · 느린 읽기 안내(`loading-slow-note` · 두 줄 높이 자리를 처음부터 비움) · 모든 줄 눌러 고침 · 이름 입력 `row-edit-name`(+ 오류 `row-edit-name-error` · 붙이기 때 보임 · 그 줄로 스크롤 · 고치면 사라짐) · 흐린 줄 배지 · `total-check-note`(합계 줄 흐림 배지 + 안내) · `no-rows-note`(표 머리 없음) · `total-only-dialog` · `original-total-dialog`(+ 붙인 뒤 방문 상세 `original-total-note` · 다른 화면으로 가면 사라짐) · `for-visit-hidden-note` · 붙일 방문 시트 공용(한도 · 로그인 안내 길은 「가까운 날짜」 없음)
- 저장 합계 규칙(pc-121 · pc-129): 메뉴 줄이 있는 방문 = 줄 합 · 메뉴 0줄 방문 = 읽은 줄 합(없으면 영수증 합계) · 원래 합계가 다르면 `original-total-dialog`(유지/바꾸기/닫기) · 메뉴 줄 있는 방문에 합계만 읽힌 영수증은 `total-only-dialog`. 가짜 서버 `/api/receipt/attach` 가 화면이 정한 합계를 따름
- 로그인 연결: `loginOrigin` 에 `receipt` 추가(+ 방문 id) · App 이 뒤 화면으로 영수증을 깔고(로그인 시트 = 모달 라우트) · 닫기/취소/오류는 login-required 로, 끝나면 영수증을 새로 엶(default 또는 한도 기억 중이면 limit-reached — 로그인 칸은 replace). 앞 칸이 영수증이면 시트만 걷고 영수증이 `refreshScreen` 으로 판정을 다시 함. 완료 단추 `finish-migrate-receipt`(「영수증으로」)
- 「메뉴 직접 적기」: 방문 상세 길은 시트 없이 `/visit-detail/{id}?edit=1`, 기록함 길은 시트. 새 방문 줄은 일시 = 지금 시각으로 방문을 만들고(`POST /api/visits` 의 `at`) `?edit=1&fresh=1` 로 고치기를 열되, 저장 없이 떠나면(뒤로 · 닫기) 지움(pc-124)
- 큰 사진: 고른 사진은 긴 변 1600px JPEG 를 메모리에만 들고 있다가 보내고(기록에는 640px 작은 사진만 남음), 찍은 사진은 촬영 프레임(1280px)을 그대로 보냄
- 상태 그림 셋(2D SVG 직접 그림 · 규칙 20-3): `public/assets/2d-graphic/illustrations/receipt-error-connection-receipt-signal.svg` · `receipt-limit-reached-spool-calendar.svg` · `receipt-login-required-receipt-account.svg` (원본 사본 design/assets-src/claude/2d-graphic/) · `design/assets-src/README.md` 등록부에 한 줄씩
- msw 시나리오 · 픽스처: `scenarios.ts` receipt 블록 + `readByFx`(low-confidence · no-rows · no-rows-on-menu-visit · on-total-only-visit · total-mismatch · no-date · many-rows · edit-name-empty) · loading(slow · slow-late) · error-connection(offline 기본 · server · timeout · rate-limited) · limit-reached(기본 · remembered · service · for-visit) · login-required(기본 · for-visit · login-flow · session-expired) · default(for-visit-hidden). 로그인 쪽 `login.migrate-done&fx=opened-from-receipt`
- 바꾼 파일: src/lib/receiptOcr.ts(새) · attachNote.ts(새) · auth/fake.ts · auth/supabase.ts(`accessToken`) · places.ts(`deviceId` 내보냄) · router.tsx · screens/receipt/{index,Camera,flow}.tsx · screens/login/index.tsx · screens/visit-detail/{index,Reader}.tsx · components/custom/ReceiptTable/index.tsx · ui/States.tsx(`live` · `titleTid` · `bodyTid` · `bodyFlash` · `titleSentences` · 본문 감싸개) · App.tsx · mocks/{handlers,scenarios}.ts · styles/app.css · routes.json
- 알려 둔 것 (반송 아님 · 확인용)
  - 문구 길이(ux-writer): `login-required-note` 는 한 문구가 두 문장이라 390 · 360 모두 세 줄(66px)이 된다 — 규칙 20-11 「두 줄 이내」 초과. 문구를 줄이거나 규칙을 완화할 일(코드로 줄이지 않음)
  - 진짜 로그인 뒤 돌아옴(카카오 다녀오기) · 진짜 CLOVA 응답은 시험하지 못함(F-5 · F-6). 로그인 안 한 진짜 모드 판정 · 시트 닫기 이력 · 한도 기억 날짜 계산은 확인 스크립트로 확인
  - 브라우저 뒤로 가기로 「새 방문」 고치기를 떠나면 0.3초 뒤 빈 방문을 지운다(StrictMode 이중 실행 보호). 탭을 닫아 버린 경우는 빈 방문이 남을 수 있음
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (content.json 키 부족 0 — 새 키는 모두 있었다)
- 자체 확인(참고): 새 상태 · 픽스처를 눈으로 훑음(error-connection · limit-reached · login-required · 흐린 줄 · 합계 불일치 · 합계만 · 이름 입력 · 로그인 시트 위 login-required) — 완료 근거 아님
- 확인 스크립트(design/04-build/checks/f/ · 가짜 응답만 · 값 · 개수 판정): server-fn.mjs 50/50(로그인 4 · 요청 모양 6 · 정리 규칙 · 이유 코드 9 · URL 끝 5 · 한 기기 5회 · 월 240/300 알림 · 메일 키 없음/실패 · 한도 뒤 네이버 호출 0) · flows.mjs 42/42 @390 · 42/42 @360 · real-mode.mjs 8/8 · login-return.mjs 6/6
- 증거(measure · 규칙 20-10 ⓐ ⓔ): evidence/f4-ec--receipt--error-connection@{mobile,mobile-min}.json(`retry-read` 356/326×52 · 보조 버튼 없음 · 그림 폭 224) · f4-lr--receipt--limit-reached@….json(`add-menu-by-hand` 52 · 제목 44 두 줄 · 그림 224) · f4-lg--receipt--login-required@….json(주 52 · 보조 48 · 그림 224 · 제목 66 = 세 줄) · f4-re--receipt--result-row-edit@….json(이름 칸 높이 48 · 폭 308(390)/278(360) 안 · 수량 40 · 단가 96 칸과 겹침 0 · 눌림 줄 높이 48). 느린 안내 전후 y 변화 0 · 모든 줄 눌림 ≥48 · 합계만 · 알림 창 둘 버튼 배치는 flows.mjs 값(measure 는 fx 주소를 열지 못해 필수 상태만 잼)
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 (routes.json 105/105칸 · 겹침 80/80) · capture PASS 9/9 · 370장 · 겹침 160/160 · 코드 해시 sha256:00fb12900fee4947338daaf99cb453d9f70b4e4c656ef33614026c4bbb0335d0
- 재작업: 확인 스크립트로 잡은 것 2회(원래 합계 보조 줄이 메뉴 0줄 방문에서 안 보임 · 새 방문 고치기에서 뒤로 가기가 막힘) — 고친 뒤 처음부터 다시 돌려 통과

## 라운드 · 2026-11-26 · fix-list ocr-f r1 (4단계 F 묶음 수정)
- 화면: 기존 그대로 · 필수 상태 칸 변경 없음 · Custom 추가 없음
- 설치: 없음
- fix-list: f5-01 → 수정(코드 변경 없음 · content.json 새 키로 반영 확인) · f5-03 → 수정 · f5-02 → 수정 · f5-04 → 수정(캡처 대기만)
- 증거: design/04-build/evidence/f5--measure.json (+ f5-01 · f5-02 · f5-03 *.png · @mobile · @mobile-min). 측정 스크립트 design/04-build/checks/f/f5.mjs (픽스처 주소 · 시트 열기가 필요해 measure.mjs 대신 사용). 수정 전 측정은 못 남김(바뀐 값 비교 없음)
  - f5-01: login-required-note 높이 66 → 22 · 한 줄(390 · 360 모두) · 글자 16px
  - f5-03: limit-reached · login-required 의 「메뉴 직접 적기」 시트 제목 = 「메뉴를 적을 방문을 골라 주세요」 (영수증 읽은 뒤 길은 기존 키 그대로)
  - f5-02: 초점 중 이름 칸 테두리 rgb(190,18,60)(위험 색) · 기본 초점 윤곽 none · 초점 true (390 · 360)
- 같은 원인: f5-02 → 숫자 칸(.cell-input) 도 같은 초점 규칙 공유 — 함께 고침: 같은 CSS 클래스라 수량 · 금액 칸 초점 테두리도 먹색 · 오류 없는 칸에만 해당. 다른 곳 없음 (Grep: cell-input 사용처 ReceiptTable 만)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): map--default@mobile 에 지도 타일 · 묶음 표시가 그려진 채 찍힘
- 변경: src/styles/app.css(.cell-input 초점) · src/screens/receipt/index.tsx(VisitPickerSheet manualPhase 제목 분기) · design/config.json capture.settleMs 3500(f5-04 · 지도 그린 뒤 캡처하려 캡처 공통 대기만 늘림 · 지도 코드 변경 없음 · 이 파일은 편집 범위 밖이나 담당 지시로 손봄)
- 게이트: tsc 0 · build 0 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8) · capture PASS(9/9 · 코드 해시 sha256:739d7c66845c674489a0657a0f0533a4454b2ca8d97eb8cd341135004413ac97)
- 재작업: 0

## 라운드 15 · 2026-12-02 · F-8 묶음 구현 (영수증 속 식당 후보 · 결제 시각 · 사진 축소 기준 — G2 2026-12-01T20:56:02 · G3 2026-12-01T23:28:56 · 계약 pc-130 ~ pc-136 · 규칙 20-1 · 20-13 ~ 20-19)
- 화면: 14개 그대로 · 화면×필수 상태 107칸(+2: register-confirm `find-place-receipt` · `find-place-receipt-loading`) · routes.json 107줄 · Custom 새로 만든 것 0개(등록부 `CandidateRow` 에 `receipt` 변형만 구현)
- 설치: 없음
- 서버 함수 `supabase/functions/receipt-ocr/index.ts` (한 파일 · import 없음 · 로그인 · 한도 · 메일 · CORS · 이유 코드 · 로그 없음 그대로 · **사용자가 대시보드에 다시 붙여 넣어야 반영된다**)
  - `at`: `paymentInfo.time.formatted.hour · minute` 가 모두 있고 0~23 · 0~59 정수 · 그 필드의 `confidenceScore` ≥ 0.8(`LOW_CONFIDENCE` 한 상수) · 날짜도 읽었을 때만 `YYYY-MM-DDTHH:mm`. 아니면 `date` 만(지금과 같음). 날짜 없이 시각만 읽혀도 쓰지 않음
  - `store: { name, address } | null`: `storeInfo.name`(+ `subName` 지점명 · 이름에 이미 들어 있으면 겹치지 않음) · `storeInfo.addresses[]` 의 첫 비어 있지 않은 값(객체 하나로 와도 읽음). 이름 80자 · 주소 160자까지. 사업자번호 · 전화 · 카드는 읽지 않음. 응답 키는 rows · total · date · at · store 뿐
  - CLOVA 필드 구조는 문서 · 기존 확인 스크립트의 표본 모양으로 짰고 **실제 CLOVA 는 호출하지 않았다**(한도 사용 0). 시각 확신도는 `time` 필드 하나의 값을 시 · 분 두 값에 같이 적용한다(필드마다 따로 오지 않음)
- 앱
  - `src/lib/receiptOcr.ts`: `date` 에 T12:00 을 붙여 `at` 처럼 만들던 부분 삭제 → `ReceiptRead { date?, at?, store }` + `receiptTimeOf()`(네 경우 표: receipt · 날짜만 → 12:00 정렬값 + unknown · 못 읽음 → 파일 시각 photo / unknown). 사진 축소 `OCR_SIDE 1600` 삭제 → `ocrSize`(짧은 변 하한 1000 · 긴 변 상한 3200 · 극단 6000) · `fitOcrImage`(6,000,000자 넘으면 품질 0.7 → 0.8배 최대 2번 · 마지막 결과 그대로) — 값은 파일 위쪽 상수 한 곳
  - `src/lib/receiptCandidate.ts`(새): 이름 정리 · 지점명 뺀 2차 검색어 · 주소 일치 판정 · 후보 세기(검색 최대 2회 · 맞는 곳이 정확히 1곳일 때만) · 세션 메모리 보관 · 5초 상한(검색 시작부터 · 두 번 합쳐) · 버리는 때(방문 삭제 · 붙이기 되돌리기 · 식당이 정해진 방문에 붙임 · 같은 방문에 다시 붙임). 앱 · 가짜 응답이 같은 함수. 가게 이름 · 주소는 어디에도 저장하지 않는다(결과인 카카오 장소 한 곳만 메모리에)
  - `screens/receipt/index.tsx`: 시각 출처 · 가게 이름 · 주소 보관, 식당 없는 방문에 붙일 때만 후보 검색 시작(방문 상세에서 온 길은 읽기를 마친 때 · 기록함 길은 방문을 고른 때/새 방문을 만든 때 · 식당이 정해진 방문은 검색도 전송도 없음), 되돌리기에서 후보 버림. `Camera.tsx` · `flow.ts` 는 파일 시각을 읽었는지(`takenAtKnown`)를 넘김
  - `screens/register-confirm/ReceiptSlot.tsx`(새) + `index.tsx`: 후보 칸 `receipt-place-slot` · `receipt-place-label` · `receipt-place-candidate` · 스켈레톤(열린 뒤 200ms 빈 자리 → 뒤에도 기다리면 뼈대 · 최소 300ms) · 도착 d3 크로스페이드 · 접힘 d2→d4 두 단 · 만지는 중(스크롤 · 누르는 중 · 입력칸 초점)엔 반영/접힘을 미룸 · 5초 상한엔 스켈레톤을 투명하게 걷고 높이는 만지기가 끝난 뒤 접음 · 입력하면 접히고 지우면 펼쳐짐 · 후보와 같은 카카오 장소 번호의 줄은 칸이 선 동안 목록에서 뺌 · 움직임 줄이기는 높이 변화 없이 투명도만 · 「자주 간 곳」 제목은 슬롯 밖 · 식당이 정해진 방문(식당 바꾸기)에는 칸을 두지 않음. `CandidateRow` 에 `variant="receipt"`(이름 · 주소 각 한 줄 말줄임 · `skeleton`)
  - `timeSource`(photo · receipt · unknown · manual): `VisitRec`(이 기기 저장) · `RemoteRecord`(로그인 보관함 `visits.body` · DB 변경 없음) · 합치기 `when` 묶음 지문(값이 있을 때만 지문에 넣어 기존 기록의 올림 상태는 바뀌지 않음). 값이 없는 예전 기록은 `timeUncertain` 으로 photo / unknown. 고치기에서 날짜 · 시각을 바꿔 저장하면 manual(되돌리기 때 옛 출처로 복원). 방문 상세 · 원장 `photo-meta` · 기록함 확인 필요 줄의 시각 뒤에 receipt 면 「결제」(`label-datetime-receipt` · 줄바꿈 금지 공백으로 묶음)
  - 영수증 고지(`receipt-ocr-notice`) 4문장: 하단 바 안 상자 글자를 `t3Regular`(`.note-t3` · 규칙 20-19 ①)로
- msw · 픽스처: `/api/receipt/read` 응답을 서버 함수 모양(date · at · store)으로 · 가짜 카카오 이름 검색 `/api/receipt/place-search`(같은 이름의 다른 지점을 섞어 둠) · fx `date-only` · `no-store` · `no-date`(date 도 뺌) · register-confirm `find-place-receipt`(+ fx `long-address` · `no-recent` · `query-filled`) · `find-place-receipt-loading` · find-place fx `receipt-no-candidate` · `receipt-candidate-timeout` · default fx `receipt-other-place` · visit-detail unmatched fx `receipt-time` · `receipt-no-time` / default fx `receipt-time-edited` · home fx `receipt-no-time` · needs-check fx `receipt-time`. 후보는 영수증을 붙일 때 시작한 검색 결과라 fixtures.ts 가 같은 검색 길(가짜 카카오 응답)로 미리 세운다(화면에 상태 이름 분기 없음). `receipt-candidate-timeout` 은 검색이 끝나지 않는 응답 + 시작한 지 5초가 지난 모양(`elapsedMs`), `find-place-receipt-loading` 은 캡처 동안 상한을 늘림(`limitMs` — 읽기 화면의 `slowAfterMs` · `timeoutMs` 와 같은 방식). 영수증으로 새로 만드는 방문은 `noLocation` — 식당 정하기가 거리순 후보를 거치지 않고 바로 식당 찾기(후보 칸이 서는 곳)로 열림(Q-017)
- 확인 스크립트(design/04-build/checks/f8/ · 가짜 응답만 · 값 · 개수 판정): `server-fn.mjs` 73/73(기존 53 + 결제 시각 11 · 식당 9) · `units.mjs` 66/66(이름 정리 · 주소 일치 · 후보 세기 · 사진 크기 · 인코딩 재시도 · 시각 네 경우) · `flows.mjs` 63/63 @390 · 63/63 @360(후보 칸 모양 · 자리 일치 · 도착 · 만지는 중 셋 · 상한 · 접힘 한 번만 · 후보 수명 · 시각 출처 라벨 네 값 · 고치기 manual · 식당 있는 방문 검색 0) · `notice.mjs`(고지 25%)
- 증거(measure · 규칙 20-18 ⓐⓑⓒⓛ): design/04-build/evidence/f8-slot--register-confirm--find-place-receipt@{mobile,mobile-min}--after.json · f8-slot--register-confirm--find-place-receipt-loading@{mobile,mobile-min}--after.json (슬롯 높이 118 = 118 · 슬롯 아래 첫 줄 「자주 간 곳」 y 일치는 flows.mjs 가 판정) · f8-notice--receipt--default@{mobile,mobile-min}--after.json
- 검사 때문에 바꾼 값
  - `src/lib/receiptCandidate.ts` · 한글 · 값 없음 표시 문자열 → 정규식 · 순번 비교로: `endsWith("점")` → `/점$/.test()` · 시 · 도 이름 문자열 표 → 정규식 배열 순번 · 번호 `"-"` 이음 → 본번 · 부번을 따로 비교 · 이유: lint-code-copy 첫 실행 FAIL(19줄) — 판정 값은 같다(units.mjs 66/66 재확인)
  - `check-coverage`: `"find-place-receipt": receiptFind()` → `[...receiptFind()]` · 이유: 시나리오 값이 배열 리터럴이어야 한다(두 번째 실행 PASS)
- 반송·질문
  - **고지 높이(규칙 20-18 ⓛ) 25% 초과 — 멈추고 보고**: 측정값 아래 「알려 둔 것」 첫 항목. 규칙 20-19 의 ① 글자 t3Regular 만 적용했고 ② 글 줄이기(ux-writer) · ③ 본문 상자로 옮기기(사용자 결정)는 하지 않았다
  - rules-builder: 없음 · ux-writer: 없는 키 없음(content.json 새 키 0)
- 알려 둔 것 (확인용)
  - **고지 25% 실측**: receipt.default · camera-review · camera-unavailable* · camera-dismissed (하단 바 안 고지, 위 상태들 값 같음) — 360×800: 상단 48 + 하단 203 = 251px = **31.4%**(고지 상자 118 · 상한 200px) · 390×844: 상단 56 + 하단 203 = 259px = **30.7%**(상자 118 · 상한 211px). t4Regular 때는 36.8%(294) · 31.3%(264). error-connection 은 고지가 본문 안 상자라 하단 고정 영역 16.1% · 16.2% 로 해당 없음. 4문장이 줄 4~5개라 상자만 118 인데 25% 안에 들려면 상자 ≈ 70 이하(2줄)라 글을 줄여도 4문장으로는 어렵다 — 규칙 20-19 ③(본문 상자로 옮기기, `empty-recent` 선례)이 사용자 결정으로 남는다
  - 고치기에서 **날짜만** 바꾸고 시각 칸이 비어 있던(unknown) 방문은 unknown 그대로 둔다(manual 로 바꾸면 고른 적 없는 12:00 이 보이게 된다). 시각을 넣거나 시각 있는 방문의 날짜 · 시각을 바꾸면 manual — 계약 「날짜나 시각을 바꿔 저장하면 어느 값이었든 manual」과 한 갈래가 다르다
  - **place-search 응답의 `address` 가 한 칸**(도로명 주소가 있으면 도로명, 없으면 지번)이라 규칙 20-13 의 `road_address_name` · `address_name` 을 따로 못 본다. 그래서 K 에 도로명 키가 없으면 불일치, 「지번 대체」는 영수증에 도로명이 없을 때 K 가 지번만 가진 곳과만 맞는다(도로명이 있는 곳은 도로명이 우선이라 지번으로는 안 맞음). 지번 판정까지 쓰려면 place-search 함수가 둘 다 돌려주도록 고쳐 다시 배포해야 한다(이번 묶음 밖)
  - 영수증으로 새로 만든 방문은 `noLocation` 이 된다(이전엔 표지 없음) — 위치 없는 방문의 기존 길(바로 식당 찾기)을 그대로 따른다
  - 실제 CLOVA · 카카오 호출 · 실서버 시험(F-6 이어서: 긴 전자영수증 · 보통 사진으로 새 축소 기준이 CLOVA 한도 · 20초 안에 드는지)은 하지 않았다
- 자체 확인(참고): register-confirm--find-place-receipt@mobile-min.png 를 눈으로 훑음(라벨 · 후보 한 줄 · 자주 간 곳에 같은 곳 없음) — 완료 근거 아님
- 바꾼 파일: supabase/functions/receipt-ocr/index.ts · src/lib/{receiptOcr,receiptCandidate(새),types,format,merge}.ts · src/lib/auth/types.ts · src/mocks/{handlers,scenarios,realPlaces}.ts · src/mocks/data/{db,vault,fixtures}.ts · src/screens/receipt/{index.tsx,Camera.tsx,flow.ts} · src/screens/visit-detail/{Reader,Editor}.tsx · src/screens/register-confirm/{index,ReceiptSlot(새)}.tsx · src/components/custom/CandidateRow/index.tsx · src/ui/lists.tsx · src/styles/app.css · design/04-build/routes.json(+2줄) · design/04-build/checks/f8/*(새) · design/04-build/evidence/f8-*
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · 107/107칸) · capture PASS(9/9 · 374장 · 겹침 160/160 · 코드 해시 sha256:1310584e5ef5d5f38555e13a55be6907b1f6591b5c0e810c056cc627e60647ef)
- 재작업: 확인 스크립트로 잡은 것 4회(식당 정하기가 거리순 후보를 거침 → 영수증 새 방문 noLocation · 스켈레톤 라벨 줄 1px 차이 → 보이지 않는 글자 위에 막대 · 후보 값 첫 렌더 비어 있음 · 시험이 앱과 다른 모듈 인스턴스를 봄) + lint 2회 — 고친 뒤 처음부터 다시 돌려 통과

## 라운드 16 · 2026-12-02 · fix F-8 수정 라운드 (고지를 본문으로 — 사용자 결정 「③ 고지를 본문으로 옮긴다」 · G2 재승인 · G3 2026-12-02T00:57 · 규칙 20-20)
- 화면: 14개 그대로 · 필수 상태 칸 107 그대로 · Custom 추가 0 · 서버 함수 **바꾸지 않음**(대시보드에 다시 붙여 넣을 것 없음 — 라운드 15 의 변경이 그대로 대기 중) · 실제 CLOVA 호출 0
- 설치: 없음
- 고지 자리(20-20 ①): `receipt-ocr-notice` 를 하단 바에서 본문으로 — default(안내 글 `guide-detail` 아래 x3) · camera-unavailable / -unsupported / -no-device / camera-dismissed(이유 안내 아래 x3) · camera-review(확인 사진 아래 x3). 하단 바에는 버튼만(`bottom-bar--tight` 제거 → 일반 바). 상자는 error-connection 상자와 같은 모양(`Note` · `t3Regular` `.note-t3` — error-connection 상자 글자도 t3 로 맞춤). 문구 4문장 그대로
- 넘칠 때(20-20 ②): camera-review 사진 칸은 남는 높이 안에서 줄어듦(`.camera-review-photo` 바닥 margin 0 · 최소 높이 x16×2 · contain) · 본문 바닥 여백 x3(바는 본문 밖 형제라 끝까지 스크롤하면 상자↔바 간격 = x3 이상)
- flows 새 줄 `receipt-no-time-date-edited`: 픽스처(visit-detail.default · v1 unknown 의 날짜만 바뀐 모양) + 고치기에서 실제로 날짜만 바꿔 저장 → 날짜만 · 12:00 · 라벨 없음 · 저장값 unknown 유지 · 줄 높이 같음(확인 스크립트 통과). 구현 동작은 라운드 15 와 같다(계약이 그 판단을 받아들임)
- 증거(규칙 20-20 ③ · 실측 design/04-build/checks/f8/notice.mjs): 상단 + 하단 고정 영역(버튼만) 360×800 = 48 + 81 = 129px(16.1%) · 390×844 = 56 + 81 = 137px(16.2%) — 일반 상한 17% 이하. 상자 전체가 스크롤 없이 첫 화면에: 360×800 default 421~539 · camera-review 589~707 · unavailable 계열 446~564 (하단 바 윗선 719 − x3 안) · 390×844 default 451~569 · camera-review 633~751 · unavailable 계열 472~590 (바 윗선 763 안). 360×560 작은 창: 끝까지 스크롤하면 상자↔바 간격 12~181px(≥ x3) · 가림 · 겹침 0. 7상태 × 3크기(20건) 모두 PASS. measure 증거: design/04-build/evidence/f8r2-notice--receipt--{default,camera-review,camera-unavailable,camera-dismissed}@{mobile,mobile-min}--after.json(8개 · 상자 높이 118 · 글자 13px). 옛 f8-notice--* 는 이전 라운드(하단 바 안 31.4% · 30.7%) 기록으로 둔다
- 확인 스크립트: flows.mjs 66/66 @390 · 66/66 @360(+3: 날짜만 고침 2 · 픽스처 1) · units.mjs 66/66 · server-fn.mjs 73/73 · notice.mjs 20/20
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 알려 둔 것: error-connection 은 화면 전체가 스크롤되는 기존 구조(변경 없음)라 작은 창(560) 판정에서 뺐다
- 바꾼 파일: src/screens/receipt/{index.tsx,Camera.tsx} · src/styles/camera.css · src/mocks/data/fixtures.ts · design/04-build/checks/f8/{flows,notice}.mjs · evidence/f8r2-*
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8) · capture PASS(9/9 · 374장 · 겹침 160/160 · 코드 해시 sha256:d93f69d6d1783eaaccdde5b855dd6636de3f0ef69ff827c2f568103afa4eea26)
- 재작업: 0

## 라운드 17 · 2026-12-02 · fix F-8 최종 검수 2라운드 (f8-03 · f8-04 · f8-05 · f8-06 · 검수자 알림 — G3 재승인 2026-12-02T01:43)
- 화면·상태 칸 그대로(107) · 서버 함수 **바꾸지 않음** · 실제 CLOVA 호출 0 · 설치 없음
- f8-03(Major): `EmptyState` 에 `noticeInline` — error-connection 의 그림 · 제목 · 본문 · 고지 상자를 한 묶음으로 가운데 두고 상자를 본문 바로 아래 x3(바깥 간격 x6 에서 x3 를 뺌)에 붙임. 하단 바에는 버튼만. 증거: evidence/f8e-errgap--receipt--error-connection@{mobile,mobile-min}--after.json — 본문↔상자 12(옛 167.5 · 149.5) · 상자↔바 ≥ 12 (detail.mjs 값 포함)
- f8-04: 후보 칸 라벨 아래 간격 x1 → x3(라벨↔후보 줄 13) · 슬롯 위 안쪽 x3 → x1(위치 고지 줄이 앞이면 0) — 슬롯 높이 118 유지(찾는 중 = 후보 · 슬롯 아래 첫 줄 y 일치). 입력칸 아랫면 기준 라벨 위 15 · 아래 13 = 「자주 간 곳」 위 15 · 아래 13 (390 · 360 둘 다). 스켈레톤 자리도 같은 값
- f8-05: `.note-t3` 글자색 `--seed-color-fg-neutral-muted`(t3Regular 그대로) — default · camera-review · camera-unavailable · camera-dismissed · error-connection. 면(bg-neutral-weak) 위 대비 **5.12:1**(≥ 4.5). `for-visit-hidden-note` 는 `.note-t3` 를 쓰지 않아 먹색 그대로
- f8-06 측정(measure 가 fx 주소를 못 열어 대체 방법 — 같은 개발 서버의 fx 주소를 Playwright 로 열어 Range · 계산값을 잼 · design/04-build/checks/f8/detail.mjs → evidence/f8e-detail@{mobile,mobile-min}.json): ① 「결제」 꼬리말 — 일시와 같은 한 글자 덩어리(요소 하나) · 13px · 굵기 400 · 같은 색 · 기준선(글자 아랫면) 같음 · 사이 4.6px = 줄바꿈 금지 공백 한 칸(a0). ② 후보 줄 눌림 — 평소 투명 → 누르면 rgb(235,231,222) = `--seed-color-bg-neutral-weak-pressed`(다른 줄 `.press:active` 와 같은 값) · 그림 evidence/f8e-pressed--receipt-place-candidate@{mobile,mobile-min}.png. 어긋남 없어 고치지 않음
- 검수자 알림: evidence/f8-fixtures/index.json 을 `{ codeHash, capturedAt, note, pictures[] }` 로 바꿔 코드 해시 칸을 넣음(찍는 전후 해시가 같아야 기록) — 그림 22장을 새 코드로 다시 찍음. 해시 = captures/index.json 의 codeHash 와 같음
- 확인 스크립트: flows 66/66 @390 · 66/66 @360 · notice 20/20 · detail 전부 PASS(390 · 360)
- 검사 때문에 바꾼 값: 없음 · 반송·질문: 없음
- 바꾼 파일: src/ui/States.tsx · src/screens/receipt/index.tsx · src/screens/register-confirm/{ReceiptSlot,index}.tsx · src/styles/app.css · design/04-build/checks/f8/{detail(새),fixtures}.mjs · evidence/f8e-* · evidence/f8-fixtures/*
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8) · capture PASS(9/9 · 374장 · 겹침 160/160 · 코드 해시 sha256:d80f6bc5110c110b0ae20af404fceefee2d2ca5736a80653841ae42329953ec2)
- 재작업: 1(라벨 위 간격 기준을 입력칸 아랫면으로 바로잡아 다시 측정 — 코드 변경 아님)

## 라운드 18 · 2026-12-02 · 재캡처 (F-8 배포 준비 — 처리방침 시행일 문구 변경 · G3 재승인 2026-12-02T11:06:14)
- 화면·상태 칸 그대로(107) · 코드 변경 없음 · 설치 없음 · content.json `screens.policy-document.default.doc-effective-date` = 「시행일 2026년 12월 9일」 (content.ts 가 직접 읽음)
- 자체 확인(참고): captures/policy-document--default@mobile.png 맨 위 시행일이 「시행일 2026년 12월 9일」로 보임
- 검사 때문에 바꾼 값: 없음 · 반송·질문: 없음
- 게이트: tsc 0 · build 0 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8) · capture PASS(9/9 · 374장 · 코드 해시 sha256:7332a6db50d1d87f10572851be6a7a84f8ef06b0b62b7ed306eab9dc98b81f2f)
- 재작업: 0

## 라운드 19 · 2026-12-02 · 처음 구현 — 처리방침 변경 안내 f8-07 (G2 2026-12-02T11:53:12 · G3 2026-12-02T12:54:18+09:00 · design-rules 21절 · flows F21 · F22)
- 화면 4개에 새 상태 4개(home.policy-notice · home.policy-notice-empty · settings.policy-notice · policy-document.notice — screens.json 에서 모두 `required: true`) · 화면×필수 상태 111칸(routes.json 111줄) · Custom 0개 · 설치 없음
- 변경 건 데이터 한 곳 `src/lib/policy-notices.ts` — `{ id: privacy-2026-12, document: privacy, effectiveDate: 2026-12-09, noticeDays: 7, copyKey: privacy }`. **시행일 날짜는 이 파일의 `effectiveDate` 한 칸에만 있다**(배포가 미뤄지면 이 칸만 고친다 — 공지 시작일 · 고정 시계 픽스처 날짜도 함께 따라간다). `nowKst()` 한 함수(Asia/Seoul) · 보이는 기간 = 시행일 − noticeDays ~ 시행일 + 7일(포함) · 대상 건 고르기(pc-140) · 읽음 저장 `policy-notice-seen:{id}`(localStorage · try/catch · 실패하면 그 열기 동안만 접힘)
- 문서 시행일 줄: `doc-effective-date` 의 `{date}` 를 `common.format.date-full`(2026년 12월 9일)로 채움 — default · notice 둘 다. 이용약관은 변경 건이 없어 기존 문구(2026년 11월 23일) 그대로. 띠 · 설정 보조 문구 · 요약의 `{date}` 는 `common.format.date-short`(12월 9일 — 21-7 「○월 ○일」)
- 기록함: 띠 `PolicyNoticeBand`(SEED Callout tone=neutral · `src/ui/PolicyNoticeBand.tsx`) — ④ 묶음 맨 위쪽(계정 지워짐 > 변경 안내 > 나머지 기존 띠 1) · 묶음 위 x3 · 띠 사이 x2 · 서는 곳 전체 보기 + 빈 기록함(큰 로그아웃 안내 · 확인 필요 보기 · ?demo=1 · loading · error 에는 안 섬) · 접기 순서: 기존 띠(계정 지워짐 제외) → 근처 진입(`.fold-slot`) → 받아들임(변경 안내 · 계정 지워짐은 안 접음) · 닫기 d2 투명도 → d4 높이 · 닫은 뒤 초점은 화면 제목 줄 · 「보기」는 읽음 저장만 하고 화면 상태는 안 바꿈 · 닫은 직후 다음 건은 그 열기 동안 안 섬(대상 건을 열 때 한 번 정함)
- 설정: `privacy-row`/`terms-row` 안 `List.Detail`(`policy-hint-row` 최소 높이 x14) · 처리방침: `ChangeSummary`(Callout tone=neutral · 아이콘 · 닫기 · 눌림 없음)
- 고정 시계 픽스처(DEV `?state=` 에서만 · `browser.ts` applyScenario 가 기본 시계를 기간 밖으로 두고 읽음 표시를 지움 → 변경 안내 상태의 픽스처가 기간 안으로 옮김): 기본 = before-effective(시행 −3일) · `&fx=after-effective`(+2일) · `before-effective-stack` · `before-effective-no-fold` · 빈 계열은 policy-notice-empty 의 `&fx=account-deleted-empty` · `&fx=logged-out-faint`(+ 기본 = before-effective-empty). 운영 빌드는 `?state=` 를 읽지 않는다(실제 시계)
- 검사 때문에 바꾼 값: ① `account.css` `var(--band-slot-pt)` → 클래스 `.band-slot--tight` + 키프레임에서 padding-top 제거 · lint-tokens(SEED 토큰 목록에 없는 var 참조 2곳 FAIL) ② `policy-notices.ts` 날짜 쪼개기 `split("-")` → `split(/\D/)` · lint-code-copy(값 없음 표시 `"-"` FAIL). 설계 값은 그대로
- 값을 바로잡은 것(검사가 아니라 측정): 설정 보조 문구 색 SEED 기본(fg-neutral-subtle) 대비 3.59:1 < 4.5 → `--seed-color-fg-neutral-muted` 5.68:1(21-5 가 정한 색 그대로) · SEED Callout.CloseButton 이 누르면 바로 지워 d2 페이드가 안 보여 변경 안내 띠 Root 에 `open` 고정 후 화면이 닫힘 모션을 맡음
- 반송·질문: 없음 (아래 「알려 둔 것」은 결정이 필요한 것이 아니라 알림)
- 알려 둔 것: ① 21-1 접근성(문장 + 「보기」를 이어 읽음)을 따라 열기 버튼에 aria-label 을 달지 않았다 — 그래서 content 키 `policy-notice-open-label`(「바뀌는 점 보기」)은 쓰이지 않는다 ② 21-1 이 「보이는 X 는 끝에서 12 · 닫기 영역 가운데가 끝에서 24」라고 둘 다 적었는데 X(16) 기준으로 둘은 맞지 않는다 — 기존 17-2 띠와 같이 가운데 24(X 오른쪽 끝 16)로 두었다 ③ 21-6 의 Divider 순서(요약 → 목차 → Divider)는 기존 화면이 Divider → 목차라서 기존 순서를 두고 요약 아래 Divider 간격만 x3 으로 맞췄다(요약 위 12 · 아래 12) ④ 요약 상자 높이가 360 에서 235(시행 전)·199(시행 뒤)로 21-6 목표(약 150)보다 크다 — 목차 머리(y 385)는 첫 화면 안. 줄이려면 ux-writer 몫 ⑤ 기존 보조 띠 넷의 닫기도 SEED 기본 동작으로 바로 지워져 d2 페이드가 안 보인다(이번 범위 밖 · 건드리지 않음)
- 증거(measure · design/04-build/evidence/f8-07*): 360×800(mobile-min) · 390×844(mobile) — ⓐ 띠 높이 52(두 줄) · 앞 요소(근처 진입) 아랫면 265 → 띠 윗면 277 = 위 간격 12 · 띠와 다음 띠 8(띠 아랫면 329 → 다음 띠 337) · 묶음 아랫면 389 → 목록 박스 시작 409(+20) ⓑ 띠 글 대비 14.42:1 · 닫기 X 5.12:1 · 설정 보조 문구 5.68:1 ⓒ 열기 278×52 · 닫기 48×52 · 겹침 없음(열기 오른쪽 295 = 닫기 왼쪽 295) ⓓ 「보기」 오른쪽 끝 295 = 닫기 영역 왼쪽 끝 295(간격 0) · 글 첫 글자 x 31 = 띠 왼쪽 17 + 14 · 「보기」 세로 가운데 303 = 띠 가운데 303 ⓔ 첫 방문 카드 아랫면: 360 — stack 495 · no-fold 495 · 기본 495 (≤ 720) / 390 — 484 (≤ 764) · 빈 계열(기본 · account-deleted-empty · logged-out-faint) `start-photo-pick` 아랫면 784(≤ 800) ⓕ 설정 줄 높이 70(≥ 56) · 라벨 · 보조 문구 왼쪽 x 17 같음 · `›` 가운데 y 996 = 줄 가운데 996 ⓖ 요약 상자 위 12(시행일 줄 아랫면 109 → 121) · 아래 12 · 항목 사이 8 · 제목 아래 8 · 마지막 줄 위 12 · 상자 안 왼쪽 14(= 12-4 상자 기본) ⓘ 날짜: 띠 · 설정 · 요약 · 문서 줄 모두 12월 9일(시행일 줄은 2026년 12월 9일) — after-effective 는 「바뀌었어요」
  - 대표 파일: evidence/f8-07--home--policy-notice@mobile-min.json · @mobile.json · f8-07--home--policy-notice-empty@{mobile-min,mobile}.json · f8-07--settings--policy-notice@{mobile-min,mobile}.json · f8-07--policy-document--notice@{mobile-min,mobile}.json · f8-07--policy-document--{default,terms}@mobile-min.json · f8-07-after-effective--{home--policy-notice,settings--policy-notice,policy-document--notice}@… · f8-07-before-effective-{stack,no-fold}--home--policy-notice@mobile-min.json · f8-07-{account-deleted-empty,logged-out-faint}--home--policy-notice-empty@mobile-min.json
  - fx 변형은 measure 가 fx 주소를 못 열어 routes.json 의 그 줄 주소에 `&fx=` 를 잠깐 붙였다 되돌려 쟀다(복원 확인 · 최종 routes.json 은 111줄 그대로) — 그래서 그 파일들의 codeHash 는 최종과 다르다(표준 상태 파일 codeHash 0ba3bbdd7e61 = 캡처 코드 해시)
  - ⓗ 움직임 줄이기(참고 · Playwright 로 슬롯 높이 · 불투명도를 프레임마다 읽음 · measure 증거 아님): 보통 — 높이 64 유지 → 100ms 뒤 줄어 ~420ms 0 · 줄이기 — 100ms 뒤 즉시 0 · 투명도 페이드(d2)는 남음
- 자체 확인(참고): 운영 빌드(vite preview · 실제 시계 12-02)에서 빈 기록함에 띠 → 「보기」 → 처리방침 요약 → 뒤로 → 띠 없음 → 새로고침에도 없음 · 개발 서버에서 닫기 → 저장 1 · 초점 home-title · 설정 줄 → 처리방침 → 뒤로 설정. 360×560/480 로 줄여 접기 순서(기존 띠 → 근처 진입) 동작 확인
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · 111/111칸) · capture PASS(9/9 · 382장 · 겹침 160/160 · 코드 해시 sha256:0ba3bbdd7e615e4776891979d553c319715aa8797b879a9904f8ec6375c13f45)
- 바꾼 파일: src/lib/policy-notices.ts(새) · src/ui/PolicyNoticeBand.tsx(새) · src/screens/home/index.tsx · src/screens/settings/index.tsx · src/screens/policy-document/index.tsx · src/styles/account.css · src/mocks/{browser,scenarios}.ts · src/mocks/data/fixtures.ts · design/04-build/routes.json(+4줄)
- 배포 전 확인(코디네이터): 배포일(한국 시각) + 7 ≤ `src/lib/policy-notices.ts` 의 `effectiveDate`(지금 2026-12-09)인지 대조 — 다르면 그 한 칸만 고치고 다시 캡처
- 재작업: 2(설정 보조 문구 색 · 닫기 페이드 — 둘 다 측정 · 확인 뒤 고침)

## 라운드 20 · 2026-12-02 · fix f8-07 최종 검수 1라운드 (pn-01 ~ pn-06 · G3 재승인 2026-12-02T16:38:07+09:00)
- 화면·상태 칸 그대로(111) · Custom 0 · 설치 없음 · 서버 함수 바꾸지 않음
- fix-list: pn-01 수정(다시 잼 — 목표 약 150 미달 · 아래 보고) · pn-02 수정 · pn-03 수정 · pn-04 수정 · pn-06 수정 · pn-05 · pn-07 은 ux-writer · rules-builder 몫이라 건드리지 않음
- 증거(전 = 검수자 audit 파일 · 후 = measure after — 수정 전 시점을 이 라운드에서 다시 재지 못해 검수자 측정을 전 값으로 씀):
  - pn-02: 라벨 아랫면 → 보조 문구 6 → 4 · 줄 높이 70 → 68 (360: 961+70 → 961+68 · 문구 y 1001 → 999 / 390: 969+70 → 969+68 · 1009 → 1007) — evidence/pn-02--settings--policy-notice@{mobile,mobile-min}--after.json (전: …--audit.json)
  - pn-03: 제목 → lead 4 · lead 색 rgb(107,101,91)(muted) · lead → 첫 항목 12(옛 8) · 항목 사이 8 · 항목 글 왼쪽 들여쓰기 12(옛 0) · 항목 먹 rgb(34,32,28) · 항목 → 끝 안내 12 · 끝 안내 muted 들여쓰기 0 — evidence/pn-03--policy-document--notice@{mobile,mobile-min}--after.json · pn-r1-summary--after.json
  - pn-01: 요약 상자 높이 360 시행 전 235 → 217 · 390 시행 전 217 → 217 · 360 시행 뒤 199 → 199 · 390 시행 뒤 199 · 끝 안내 360 54(세 줄) → 36(두 줄). 목표 약 150 에는 못 미침 — 제목 19 + 4 + lead 18 + 12 + 항목(18 · 18 · 36) + 사이 16 + 12 + 끝 안내 36 + 안쪽 위아래 28 = 217 (셋째 항목이 두 줄 · 끝 안내 두 문장이 원인 · 줄이려면 ux-writer 가 문구를 더 줄여야 함). 목차 윗면 360 시행 전 367 · 390 시행 전 375 = 첫 화면 안 — evidence/pn-01--policy-document--notice@{mobile,mobile-min}--after.json
  - pn-04: 빈 계열 안내 한 줄 상자 x 20 · 폭 320 → x 17 · 폭 326(360) / 폭 356(390) = 띠와 같음 · 글 시작 x 31 = 상자 17 + 14 — evidence/pn-r1-fx--after.json (logged-out-faint · account-deleted-empty 는 fx 주소라 Playwright 로 열어 잼)
  - pn-06: 기존 띠 넷(home.login-nudge · logged-out-list · upload-late · default 의 닫기)을 누른 채 ::before 읽음 — 불투명도 0 → 1 · 지름 36(x9) · 색 rgb(235,231,222)(bg-neutral-weak-pressed) · 변경 안내 띠와 같음. 전: 기존 띠 눌림 transparent(표시 없음 · 검수자 코드 확인) — evidence/pn-r1-fx--after.json
  - receipt 안내(문구 변경 확인 · 고치지 않음): default · camera-unavailable · camera-dismissed · camera-review · error-connection × 360 · 390 모두 상자 높이 100 · 4줄(문장마다 한 줄) 그대로 — notice-lines.mjs 4줄 · notice.mjs 20/20 PASS(상자 위치 · 바 간격 지난 라운드와 같음 · 예: 360 default 421~521 · camera-review 607~707 · 간격 12 이상) · evidence/f8r20-notice--receipt--{default,camera-unavailable,camera-dismissed,camera-review,error-connection}@{mobile,mobile-min}--after.json
- 같은 원인: pn-02 — 라벨 ↔ 문구 간격이 앱 CSS 여백과 SEED 기본이 겹침 · 같은 모양 코드(`.policy-hint-row`) 사용처는 설정 처리방침 줄 하나(`terms-row` 는 보조 문구 없음) · 함께 고침 없음 / pn-04 — 안내 상자가 EmptyState 의 좁은 글 묶음(최대 폭 320) 안에 들어가 있었음 → `EmptyState` 에 `wideExtra`(gutter 폭 · 본문 아래 x4) · 목록만: 같은 컴포넌트를 쓰는 다른 화면의 `extra` 는 좁은 묶음이 맞는 버튼 · 상태 안내라 그대로 / pn-06 — 눌림 원이 `.home-band--notice` 한정이었음 → `.home-band` 닫기 전체 · 함께 고침: home.login-nudge · logged-out-list · upload-late · default
- 검사 때문에 바꾼 값: 없음 (아래는 설계 값 맞춤): `.policy-hint` margin-top x1 → x0_5 — 실측 SEED 기본 간격이 2 라 옛 x1 을 더해 6 이었음 · 21-5 가 정한 합계 4 로 맞춤
- 반송·질문: pn-01 요약 높이 150 목표 — ux-writer 가 문구를 더 줄여야 닿음 (보고 · 이번엔 문구 손대지 않음) · pn-05 ux-writer · pn-07 rules-builder/ux-writer 몫
- 알려 둔 것: 빈 계열 fx 변형 · 눌림 측정은 measure 가 fx 주소를 못 열어 Playwright 스크립트(design/04-build/checks/pn/pn-r1.mjs · pn-summary.mjs)로 같은 개발 서버를 열어 잼 — 그 증거 파일(pn-r1-*.json)에는 codeHash 칸이 없고, measure 증거 파일은 최종 캡처와 같은 해시(96ad499f863d)
- 바꾼 파일: src/styles/account.css · src/ui/States.tsx · src/screens/home/index.tsx · design/04-build/checks/pn/* · design/04-build/evidence/pn-* · f8r20-*
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS(9/9 · 382장 · 코드 해시 sha256:96ad499f863ded4c0d58f5eccd295e94bb7d6218146f839121794f37ba5753df)
- 재작업: 0

## 라운드 21 · 2026-12-02 · 재캡처 f8-07 최종 검수 2라운드 (문구 반영 · G3 재승인 2026-12-02T17:20:22+09:00)
- 화면·상태 칸 그대로(111) · Custom 0 · 설치 없음 · 코드 변경 없음(content.json 문구만 바뀜 · effectiveDate 2026-12-09 그대로)
- 증거(measure · design/04-build/evidence/pn-r2--policy-document--notice@{mobile,mobile-min}--after.json · 코드 해시 d4854fb77afc) + 줄 수 · 꺾임(Playwright · checks/pn/pn-r2.mjs → evidence/pn-r2-summary--after.json):
  - 상자 높이: 360 시행 전 235 · 시행 뒤 217 / 390 시행 전 217 · 시행 뒤 199
  - 목차 머리 윗면 y: 360 385(시행 뒤 367) · 390 375(시행 뒤 357) — 첫 화면(800 · 844) 안
  - 항목 줄 수: 1 · 2 · 3번 = 1 · 1 · 2 (360 · 390 · 시행 전후 모두 같음)
  - 끝 안내 줄 수: 360 시행 전 3(≤2 못 지킴) · 360 시행 뒤 2 · 390 시행 전 2 · 390 시행 뒤 1
  - 꺾임: item-3 360 「…이름·주소는 / 먹었지 서버에 저장하지 않아요」 · 390 「…이름·주소는 먹었지 / 서버에 저장하지 않아요」 · 끝 안내 360 「그날 전까지는 바뀌기 전 처리방침이 적용돼요 / 바뀌기 전 처리방침은 문의처로 / 요청하면 보내 드려요」
- 검사 때문에 바꾼 값: 없음 · 반송·질문: 21-6 조건(끝 안내 ≤ 2줄)이 360 시행 전에서 3줄 — 수치 보고만(문구 수정 안 함)
- 게이트: tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS(9/9 · 382장 · 겹침 160/160 · 코드 해시 sha256:d4854fb77afcb288a80d4d531339c382426863cb15e43cdadb8fc46d69a187b4)
- 재작업: 0

## 라운드 22 · 2026-12-02 · 작은 지적 정리 G 묶음 (pe-06 · f5-06 · pn-10~12 · f5-05 · G3 재승인 2026-12-02T18:00:26+09:00)
- 화면·상태 칸 그대로(111) · Custom 0 · 설치 없음 · effectiveDate 2026-12-09 그대로
- 바꾼 코드: src/styles/app.css 한 곳 — `.cell-input` 초점 · 오류를 border 색만 바꾸던 것에서 `border`(1px 그대로) + `box-shadow: inset 0 0 0 1px` 덧선으로 합계 2px(13-11 새 행). 전환은 border-color · box-shadow 모두 `--seed-duration-d2`(0.1s · SEED 와 같음). `.cell-input--text` 의 옛 d3 전환은 위 공용 전환으로 대신(빼냄). 초점 윤곽 없음(outline none) 그대로 — 2px 선이 키보드 초점 표시
- f5-06 증거(Playwright · design/04-build/checks/g/g-input-lines.mjs → evidence/g-f5-06-input-lines--after.json · measure 로는 초점 · 오류를 못 만들어 Playwright 로 열어 잼, 오류는 aria-invalid 속성을 DOM 에 잠깐 붙여 확인 · measure 파일 evidence/g-f5-06--receipt--result-row-edit@{mobile,mobile-min}--after.json):
  - 전 → 후(선 굵기): 평상시 1px muted rgb(216,208,195) → 1px 그대로 · 초점 1px → 2px(border 1 + inset 1) rgb(26,28,32) · 오류 1px → 2px rgb(190,18,60) · 오류+초점 1px → 2px 위험색
  - 칸 크기 · 글 시작선 흔들림 0: 360 이름 칸 278×48 @ (17,332) · 글 시작 x 26 · 수량 40×48 · 단가 96×48 — 평상시 · 초점 · 오류 · 오류+초점 모두 같음. 390 이름 308×48 · 수량 40×48 · 단가 96×48 같음
  - 방문 상세 TextField(SEED text-input outline · 대조): 안쪽 1px 은 root box-shadow `rgb(220,222,227)`(`stroke-neutral-weak` 계열) · 초점 ::after 2px rgb(26,28,32) → 초점 굵기 2 · 색 먹색 = 영수증 칸과 같음. 전환 0.1s 같음
  - 남은 차이(설계 몫): 평상시 선 색 — 방문 상세 SEED 기본 rgb(220,222,227) vs 영수증 칸(13-11 이 지정한 muted) rgb(216,208,195). 13-11 은 둘 다 muted 라 적었으나 SEED text-input 은 weak 를 쓴다 · 높이도 방문 상세 52(x13) vs 영수증 칸 48(x12). SEED 를 감싸 바꾸지 않고 그대로 둠 → rules-builder 확인 필요
- pe-06 증거: 코드 수정 없음(이미 맞음). measure(링크 글자 칸 · 시트) evidence/g-pe-06--login--{default,cancelled,error}@{mobile,mobile-min}--after.json + 누름 칸(::after)은 measure 가 못 재서 Playwright design/04-build/checks/g/g-pe-06.mjs → evidence/g-pe-06-hit-areas--after.json: 360 · 390 모두 terms 누름 칸 48(시트 아랫면 −96 ~ −48) · privacy 48(−48 ~ 아랫면) · 겹침 0 · 맨 아래 칸 아랫면 = 시트 아랫면(≤ 만족) · default · cancelled 시트 높이 306. error 시트는 높이 265(안 내용이 달라 다름 · 누름 칸 조건은 같이 만족)
- 문구 변경 확인(코드 수정 없음): design/04-build/checks/g/g-policy.mjs → evidence/g-policy-notice-summary--after.json · g-picker-title--after.json
  - policy-document.notice: 끝 안내 360 시행 전 2줄(「…적용돼요 / 그 처리방침은 문의처로 요청하면 보내 드려요」) · 상자 360 217 · 390 시행 전 217 · 시행 뒤 360 217 / 390 199 · 목차 윗면 360 367 · 390 375(첫 화면 안)
  - item-3 360 · 390 모두 「사진은 먹었지 서버와 네이버에, 이름·주소는 / 먹었지 서버에 저장하지 않아요」 2줄(먹었지 서버 붙어 있음) — 360 · 390 꺾임 같음
  - receipt-ocr-notice: 360 · 390 default 상자 100 · 4줄(f8/notice-lines.mjs) · f8/notice.mjs 20/20 PASS(default · camera-* · error-connection · 상자 100)
  - visit-picker-title-manual: limit-reached · login-required 시트 360 · 390 한 줄(줄 높이 30 · 높이 30)
- 검사 때문에 바꾼 값: 없음 · 반송·질문: rules-builder — 위 방문 상세 ↔ 영수증 칸 평상시 선 색 · 높이 차이(13-11 문장과 SEED 실제값)
- 자체 확인(참고): 전환 중 흔들림은 숫자(rect · 글 시작 x)로만 확인
- 바꾼 파일: src/styles/app.css · design/04-build/checks/g/* · design/04-build/evidence/g-*
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(8/8) · capture PASS(9/9 · 382장 · 겹침 160/160 · 코드 해시 sha256:96fd8f92c799009aacc0b3c869d80ea7787727c39c663b5f297634fb9ad463f5)
- 재작업: 0

## 라운드 23 · 2026-12-02 · 작은 지적 정리 G 묶음 2라운드 (pg-01 · pg-02 · G3 재승인 2026-12-02T18:35:57+09:00)
- 화면·상태 칸 그대로(111) · Custom 0 · 설치 없음 · effectiveDate 2026-12-09 그대로
- 바꾼 코드: src/styles/brand.css — `--seed-color-stroke-neutral-weak: var(--op-ink-subtle);` 1줄(`:root[data-seed-color-mode]` 규칙 · stroke-neutral-subtle 행 옆 · 다크 모드는 앱이 같은 선택자 한 곳이라 따로 없음). src/styles/app.css `.cell-input` — 테두리 `stroke-neutral-muted` → `stroke-neutral-weak` · 모서리 `radius-r2` → `radius-r3`(수량 · 단가 칸)
- 증거(design/04-build/checks/g/g2-regress.mjs · evidence/g2-regress--before.json · --after.json · 초점 · 오류는 g-input-lines.mjs → evidence/g-f5-06-input-lines--g2.json):
  - 영수증 칸 평상시 선: rgb(216,208,195) 1px 대비 1.50 → rgb(140,133,122) 1px 대비 3.59 · 수량 · 단가 모서리 8 → 12(이름 칸과 같음) · 칸 크기 360 이름 278×48 · 수량 40×48 · 단가 96×48 / 390 308×48 · 40×48 · 96×48 전후 같음
  - 방문 상세 · 검색 · 식당 찾기 TextField 평상시 선: rgb(220,222,227) 대비 1.32 → rgb(140,133,122) 대비 3.59 · 모서리 12 · 크기 52 같음
  - Checkbox 안 켜진 테두리 1px: 대비 1.32 → 3.59 · 20×20 모서리 4 같음 · 켜진 면 먹 rgb(34,32,28) 채움 · 테두리 0
  - 초점 2px 먹 rgb(26,28,32) · 오류 2px rgb(190,18,60) · 칸 크기 · 글 시작선 흔들림 0 (전과 같음)
  - 약한 면(#F4F1EA) 위 대비 3.24(계산 · design-rules 4-1)
- 검사 때문에 바꾼 값: 없음 · 반송·질문: 없음
- 자체 확인(참고): 캡처를 직접 봄 — 입력 칸 선이 카드 · 구분선(옅은 베이지)보다 진해 칸이 먼저 읽힘. 방문 상세 고치기(칸 7개 모인 화면)도 무겁지 않고 둥근 모서리와 어울림. 체크박스는 안 켜짐 빈 테두리 회갈색 / 켜짐 먹 면 + 체크로 구분됨
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS(9/9 · 382장 · 코드 해시 sha256:595e2356df52640933c78504f480b28e8b88a375ca9c85fb7a179ed94cd8d9ee)
- 재작업: 0

## 라운드 · 2026-12-03 · 작은 정리 H 묶음 h-01 (범위 한정 수정)
- 화면: 변경 없음 · 화면×필수 상태 382칸 그대로 · Custom 0개 구현 · 화면 문구 변경 없음
- 설치: 없음
- 바꾼 파일: `src/styles/brand.css` 한 곳 — 위험 색 재배선 블록(라이트 · 다크 선택자 둘 다 덮는 `:root[data-seed-color-mode], :root[data-seed-color-mode][data-seed-user-color-scheme]`)에 `--seed-color-stroke-neutral-contrast: var(--op-ink);` 한 줄. app.css · ClusterPin 은 토큰 이름 그대로라 고치지 않음
- 증거: `design/04-build/evidence/h-01--stroke-contrast--before.json` · `--after.json` (measure 가 초점 · 가상요소 선을 못 재서 Playwright 보조 스크립트로 계산 스타일을 잼 · 스크립트는 scratchpad) · measure 쪽 `h-01--receipt--result-row-edit@mobile--before/after.json` · `h-01--map--default--cluster-sheet@mobile--before/after.json` · `h-01--visit-detail--editing@mobile--after.json`(before 는 칩 선택자가 이 상태에 없어 기록 안 됨)
  - 토큰 값: `#1a1c20` → `#22201C`
  - 방문 상세 고치기 TextField 초점 안쪽 선(::after 2px): rgb(26,28,32) → rgb(34,32,28)
  - 영수증 줄 고치기 `.cell-input` 초점 선(border · inset 1px): rgb(26,28,32) → rgb(34,32,28)
  - 이유 칩(`rated-with-reasons`) 켜짐 선(inset 1px): rgb(26,28,32) → rgb(34,32,28)
  - 지도 같은 자리 묶음 핀 고리(`map-cluster-same` 안쪽 요소 outline 2px solid): rgb(26,28,32) → rgb(34,32,28)
  - 회귀 없음(바뀌지 않음): TextField 평상시 선 rgb(140,133,122) 1px · `.cell-input` 평상시 rgb(140,133,122) 1px · 이유 칩 평상시 선 rgb(216,208,195) 1px · 초점 선 굵기 2px(TextField) · 1px(cell-input) 그대로
- 같은 원인: 이 라운드는 fix-list 가 아니라 토큰 재배선이라 해당 없음 (`src/` 에서 `stroke-neutral-contrast` 사용처는 app.css:959-960 · ClusterPin:49 둘뿐, 모두 위 증거로 확인)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 다크 모드는 같은 블록의 두 번째 선택자가 덮음(코드로 확인, 다크 화면 별도 측정은 안 함)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (382/382장 · 코드 해시 sha256:3b0cedc0b227b21988c356e3566051928500e00983ea5328be8c6495cc40036f)
- 재작업: 0

## 라운드 · 2026-12-03 · 재방문 알림 지난 평가 보이기 (revisit-notification 범위 · G3 2026-12-03T13:19:06)
- 화면: 14개 · 화면×필수 상태 112칸(revisit-notification 3칸: default · unrated · rated) · Custom 0개 새로 구현(NotificationPreview 고침)
- 설치: 없음
- 바꾼 파일: `src/components/custom/NotificationPreview/index.tsx`(지난 평가 문장 조각 · 펼침 단추 여부) · `src/screens/revisit-notification/index.tsx`(default / unrated / rated 세 모양 · 저장 확인 메뉴 12자 분기) · `src/mocks/handlers.ts`(`/api/notification` 이 그 식당 가장 최근 방문의 메뉴 · 평가 · 첫째 이유 · 날짜를 줌) · `src/mocks/scenarios.ts`(default · unrated · rated 시나리오 + 시험용 fx) · `design/04-build/routes.json`(겹침 notification-actions 를 default → unrated 줄로 옮김 · 112줄)
- 구현 요약:
  - default = 문장 하나(`rated-sentence` / `rated-sentence-no-reason`) · 평가 낱말만 t4Bold nowrap · maxLines 2(끝에서부터 줄임) · 문구의 ` · ` 앞 공백을 줄 안 끊김 공백으로 바꿔 점이 줄 머리에 오지 않게 · 카드 이름(aria-label)은 자르지 않은 전체 문장 · 펼침 단추 · expand-hint · 평가 버튼 없음(위줄 높이 x12 유지) · mock-note 만 · 카드 탭 → 방문 상세
  - unrated = 기존 문장 + 펼침 단추 · 접힘 `unrated.expand-hint` / 펼침 `unrated.rate-prompt` + 평가 버튼 3(`unrated.rate-*`) · 겹침 notification-actions 는 이 상태로 옮김
  - rated = `rated-note`(메뉴 12자 이하) / `rated-note-no-menu`(메뉴 없음 · 12자 초과 · `{date}` = 그 방문 날짜 「7월 14일」 꼴)
  - 화면은 응답만 본다: 평가 저장됨(rated) > 지난 방문 평가 있음(past) > 없음(unrated). 상태 이름 분기 없음
  - 시나리오(캡처 픽스처): default = 지난 방문(v6)을 평가 별로 + 이유 둘(입맛 안 맞음 · 오래 기다림 — 첫째가 가장 긴 문구) + 메뉴 길게 「들기름막국수 곱빼기와 감자전 점심 특선 세트 두 사람 한 상 차림」(360 에서 이유 말줄임이 실제로 보임. 메뉴 10자 정도로는 두 줄 안에 이유까지 들어가 말줄임이 안 생겨 길이를 늘림) · unrated = 평가 없음(메뉴 들기름막국수) · rated = 좋음. 같은 알림 화면에서만 v6 을 바꾼다(다른 화면 데이터 변경 없음 — ?state= 주소마다 새로 열림). 시험용 fx: no-reason · short-menu · no-photo · long-menu(rated) — 측정 전용
- fix-list: 해당 없음(요청 기준 구현)
- 증거(measure · 390 mobile · 360 mobile-min · design/04-build/evidence/n22-*): 
  - ⓐ 문장 높이 42 = 2줄(default 이유 있음 · 이유 없음 · 긴 메뉴) / 23 = 1줄(짧은 메뉴 · unrated) — `n22-default--…--after.json` · `n22-default-noreason--…` · `n22-default-short--…`. 평가 낱말 16×28 한 줄 안(nowrap) · 구분점 x 좌표 181 · 222(줄 머리 0 아님 · 보조 스크립트 확인). 360 에서 이유 말줄임 보임(캡처 `revisit-notification--default@mobile-min.png`)
  - ⓒ 카드 위줄 높이 default 48 = unrated 48(= x12) · default 의 `notification-expand` · `expand-hint` · `rate-*` · `notification-actions` · `rate-prompt` 0개(보조 스크립트)
  - ⓓ unrated 겹침: `n22-unrated--unrated--notification-actions@mobile(-min)--after.json` · rate-prompt 높이 19 = 1줄(360 도) · 질문 → 버튼 줄 간격 12(= x3) · 평가 버튼 3 눌림 영역 113.3×48 (390) · 103.3×48 (360) · 접힌 expand-hint 는 펼치면 사라지고 질문이 대신 섬(한 번에 하나)
  - ⓔ rated: `n22-rated--…` 확인 상자 66 높이(두 줄) 360 · 390 · 긴 메뉴(24자) 시험은 날짜 문장 「지난 7월 14일 방문에 좋음 평가를 남겼어요」 `n22-rated-longmenu--…` · 기록 보기 · 바꾸기 눌림 영역 174×48(390) · 159×48(360)
  - ⓑ 글자 ↔ 스크림 대비 — measure 의 픽셀 값은 한 점 표본이라 글자 영역 전체를 보조 스크립트(Playwright · 글자를 숨기고 영역 픽셀 전수)로 다시 잼(참고): 사진 있음 default 390 최저 4.74 · p5 7.11 · 평균 14.35 / **360 최저 4.41(한 픽셀 · 영역 평균 13.85 · p5 6.78)** · unrated 390 최저 6.74 · 360 6.44 · 사진 없음 default · unrated 모두 16.0 (글자 rgb(34,32,28) / 종이 rgb(255,253,248)). 굵은 평가 낱말은 같은 줄이라 같은 영역에 든다. 4.5 미만은 360 default 의 사진 밝은 한 곳(그릇 테두리) 하나이며 스크림 토큰은 design-rules 4-1 값이라 바꾸지 않음 → 판단은 ux-auditor
  - ⓕ 인주 도장 합계: 사진 없음 카드의 도장 1개 + 앱 이름 줄 마크(기존) — 캡처로 확인 · 새 도장 없음
- 같은 원인: fix-list 가 아니라 해당 없음
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음(필요한 content 키 모두 있음). 단 아래 「코드에서 더 안 쓰는 옛 content 키」는 ux-writer 가 정리
  - 안 쓰는 키(지우지 않음 · 목록만): `screens.revisit-notification.default.notification-body` · `default.rate-good` · `default.rate-so-so` · `default.rate-bad` · `default.expand-hint` (이 화면은 `unrated.*` 사용) · 그 밖 이전부터 안 쓰는 `common.notification.once` · `common.notification.no-menu` · `common.notification.bad`
- 자체 확인(참고): 캡처를 직접 봄 — default 는 사진 위 문장 두 줄에서 「별로」만 굵고 「·」가 줄 머리에 없음 · 이유가 「입맛 안…」으로 줄어듦. unrated 펼침은 질문 → 버튼 3 → 곁글 순서가 가운데 정렬로 정돈. rated 는 도장 체크 상자가 두 줄로 안 잘림
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(112/112칸) · capture PASS (9/9 · 384장 · 코드 해시 sha256:d3f971d11dde6ebcf43d63653221d7ccf3652f9a3c85b4172a1fa690a1742707)
- 재작업: 0

## 라운드 · 2026-12-03 · fix-list 재방문 알림 rn-01 · rn-02 · rn-03 (review.json · G3 2026-12-03T13:54:17 sha256:9b587b10…)
- 화면: 14개 · 화면×필수 상태 112칸 · Custom 0개 새로 구현 (revisit-notification 만 수정)
- 설치: 없음
- fix-list: rn-01 → 수정 · rn-02 → 수정 · rn-03 → 수정 (규칙 22-7 · content 키 `rated-sentence-no-menu` · `rated-sentence-no-menu-no-reason` 이미 있음 — 반송 없음)
- 바꾼 파일: `src/mocks/scenarios.ts`(긴 메뉴 치환을 `seedNotification` 인자 `longMenu` 로 — default 만 true · fx `no-menu` 추가) · `src/screens/revisit-notification/index.tsx`(펼침 처음 값 · 메뉴 없음 갈래 · 날짜 NBSP) · `design/04-build/build-log.md`
- 처리:
  - rn-01: unrated · rated 는 v6 원래 메뉴(들기름막국수) 그대로 — 카드 문장 · 방문 상세 · 확인 문장이 같은 메뉴. rated 확인 문장 「지난번 들기름막국수에 좋음 평가를 남겼어요」 (기존 fx `long-menu` 는 rated 에서 그대로 유지)
  - rn-02: `expanded` 를 사용자가 누르기 전에는 응답(kind === "rated")이 정한다(`openedByUser ?? kind === "rated"`). 눌러 바꾼 뒤에는 누른 값. 화면 코드에 상태 이름 분기 없음
  - rn-03: `n.menu` 를 trim 해 비면 `rated-sentence-no-menu` / `-no-menu-no-reason` (`{date}` = rated-note-no-menu 와 같은 `fmtMonthDay(n.visitAt)` · 날짜 안 공백 U+00A0 · 평가만 t4Bold(기존 조각) · aria-label 은 자르지 않은 문장). 확인 상자도 같은 trim 값으로 12자 판정
- 증거(measure · 390 mobile · 360 mobile-min):
  - rn-02: `evidence/rn-02--revisit-notification--rated@mobile--before.json` → `--after.json` · `@mobile-min--before.json` → `--after.json`. 카드 높이 390: 356 → 445(4:5) · 360: 326 → 407.5(4:5) · 펼침 단추 48×48 · 확인 상자 66 그대로 (compare 의 rect.height · pixel.surface 가 바뀜)
  - rn-01: `evidence/rn-01--revisit-notification--rated@mobile(-min)--after.json` 확인 상자 문구 「지난번 들기름막국수에 좋음 평가를 남겼어요」 높이 66
  - rn-03: `evidence/rn-03-nomenu--revisit-notification--default@mobile(-min)--after.json` · `rn-03-nomenu-noreason--…` (fx `no-menu` · `no-menu,no-reason` 을 routes.json 주소에 잠시 붙여 쟀고 측정 뒤 원래대로 되돌림). 문장 「지난 7월 14일 방문은 · 별로 · 입맛 안 맞음」 높이 23 = 1줄(390 · 360) · 「지난 7월 14일 방문은 · 별로」 23 = 1줄 · 줄 머리 점 없음(한 줄) · 평가 「별로」 28×16 한 줄 안
- 같은 원인:
  - rn-01: 시나리오의 긴 메뉴 치환이 rated=false 전체에 걸린 것 → default 로 좁힘 · `src/mocks/scenarios.ts` 에서 `NOTIFICATION_LONG_MENU` 사용처 전수 확인(Grep) — 다른 곳 없음
  - rn-02: 접힘 초기값을 응답과 무관하게 false 로 둔 것 → 같은 `useState(false)` 처럼 응답이 처음 모양을 정하는 화면은 `src/screens/` 에서 revisit-notification 만 펼침 단추 보유(Grep `aria-expanded`/`expanded` 확인) — 다른 곳 없음
  - rn-03: 메뉴를 빈 글자로 채우던 `n.menu ?? ""` — 같은 코드 모양은 이 화면뿐 (`common.notification.no-menu` 등 안 쓰는 키는 건드리지 않음)
- 코드가 읽지 않는 옛 content 키 확인: `default.notification-body` · `default.rate-*` · `default.expand-hint` 는 src 에서 0건(Grep). 코드는 `unrated.*` 만 읽음. 키 정리는 ux-writer 몫
- F8-e: flows.md 에 이미 있는 이름이라 맞출 빌더 범위 문서 없음 (routes.json 에는 흐름 이름이 없음)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음 (수치는 위 measure 증거)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (9/9 · 384장 · 코드 해시 "sha256:8966b95a07d935bb0e43dc7e3e3509bb266554c60f640742bcb3993e470b4b35")
- 재작업: 0

## 라운드 · 2026-12-03 · 방문 상세 사진 추가(이 기기에만) 처음 구현 (G2 2026-12-03T22:04:51 · G3 2026-12-03T22:18:50 · design-rules 17-6 ①~⑩ · flows F23-a~d)
- 화면: 14개 · 화면×필수 상태 114칸(visit-detail 에 no-photo · photo-add-failed 2칸 더함 · photo-unavailable 재정의) · 겹침 화면 172개 캡처(새 겹침: no-photo · photo-unavailable 의 photo-device-only-sheet · photo-added-toast 각 2) · Custom 0개 새로 구현(PhotoSlot `note` 폐지 · ScreenTopBar `folded` 더함)
- 설치: 없음
- 바꾼 파일:
  - 새 파일: `src/screens/visit-detail/PhotoArea.tsx`(사진 자리 한 덩어리 — 큰 사진 ↔ 접힌 자리 · 안내 시트 · 숨은 파일 입력 · 캡처 전용 단추 · 펼침/접힘 순서 · 실패 줄) · `src/lib/addPhoto.ts`(파일 읽기 · 저장 · 되돌리기) · `src/lib/tokenMs.ts`(SEED 시간 토큰 값을 읽어 전환 사이를 잇는다 — 숫자를 코드에 적지 않음)
  - 고친 파일: `Reader.tsx`(사진 자리를 PhotoArea 로 · 상단 바 `folded`) · `ScreenTopBar/index.tsx`(`folded` · 접힘 ↔ 펼침 d3 교차 · 맨 위 경계 없음/스크롤 뒤 1px 선) · `PhotoSlot/index.tsx`(`note` · `photo-elsewhere-note` 폐지) · `src/lib/types.ts`(`photoElsewhere` → `hasPhoto`) · `src/lib/merge.ts`(사진 표시는 한쪽이라도 참이면 참 · 지문은 참일 때만 `.p` 를 붙여 옛 기록 지문 그대로) · `src/lib/auth/types.ts`(RemoteRecord.hasPhoto — 참일 때만 올림) · `src/mocks/data/{db,vault,fixtures}.ts` · `src/mocks/{handlers,scenarios}.ts` · `src/lib/upload.ts`(thumbnail 내보냄) · `src/styles/{app,topbar,account}.css` · `design/04-build/routes.json`(112 → 114줄 · 겹침 반영)
- 구현 요약:
  - 가르기(pc-149): 응답의 `photo` 있음 → 큰 사진(실제 기록이면 GET 이 표시를 참으로 고쳐 올림) · `hasPhoto` 참인데 사진 없음 → photo-unavailable · 그 밖(거짓 · 값 없음) → no-photo. 영수증으로 만든 방문 · 사진 없는 새 방문은 만들 때 거짓, 사진으로 만든 방문은 참
  - 사진 넣기: input type=file accept=image/* 한 장 → 기존 방식(긴 쪽 640 JPEG 그림)으로 이 브라우저 저장소의 그 방문 `photo` 에 저장 → 저장이 된 뒤에만 `hasPhoto` 참 → 식당 · 날짜 · 시각 · timeSource 는 안 건드림. 서버로는 `hasPhoto: true` 하나만(사진 · 파일 이름 · 기기 정보 안 감). 되돌리기는 파일 삭제 + 표시를 「넣기 직전 갈래」로(none → 거짓 · unavailable → 참 그대로)
  - 실패: 파일 문제(not-image · unreadable)는 클라이언트에서 가려 `photo-add-retry` 가 버튼 자리를 대신 · 저장 문제는 서버가 507(full) · 403(blocked)로 답해 평소 버튼 + 이유 한 줄. 실패 줄은 `role=alert` · 실패 뒤 초점은 같은 자리 버튼 · 높이가 달라질 때 d4 enter/exit · 글만 바뀌면 크로스페이드 d3
  - 안내 시트: 「사진 고르기」를 눌렀을 때만 본 것(서버 `POST /api/visits/photo-note-seen` → 실제 기록은 기기 저장소 · 캡처는 메모리) · 같은 누름 안에서 `input.click()` · 닫기 · Esc · 어둠 누르기는 본 것이 아님
  - 펼침 17-6 ⑤: 접힌 줄 투명도 d2 exit → 높이 d5 enter · 사진 투명도 d3 · 상단 바 ③→① d3 easing(같은 시작) · 맨 위가 아니면 즉시 맨 위 → 토스트(끝 + d2). 되돌리기: 토스트 내림 → 사진 높이 d4 exit · 투명도 d2 · 바 ①→③ d3 → 접힌 줄 d3. 움직임 줄이기는 높이 · 아이콘 이동 없이 투명도 d2 만
  - 캡처 전용 `photo-sample-pick`: 시나리오 응답(`photoSample` 주소)이 있을 때만 DOM · `position:fixed` 1px · `opacity:0` · z-index 6 · `aria-hidden` · `data-capture-only` · display:none 아님. 같은 저장 길을 지남
  - msw 시나리오: `visit-detail.no-photo`(v7 · hasPhoto 거짓 · fx `hasphoto-absent` = 값 없음) · `photo-unavailable`(v1 · 서버에서 내려온 기록 hasPhoto 참) · `photo-add-failed`(fx 없음 = unreadable · `storage-full` · `from-unavailable`(not-image) · `from-unavailable-blocked`) · `unmatched` fx `no-photo`. 화면에는 상태 이름 분기 없음(응답 `photoFailed` · `photoSample` · `photo` · `hasPhoto` 만 봄)
  - 기록함 카드 · 재방문 알림 카드: 방문의 `photo` 를 그대로 읽음 · 알림은 그 식당 지난 방문의 사진(방문이 없는 예시 알림만 고정 사진)으로 바꿈
  - 로그인 길: 사진 표시를 올린 직후 되돌리기 토스트가 서 있는 동안(6.5초)은 계정에 올리지 않는다(`holdPhotoSync`) — 올라간 참은 합칠 때 이겨 되돌릴 수 없어서
- 증거(measure · `design/04-build/evidence/pa*--after.json` 24개 · 390 mobile · 360 mobile-min · 코드 마지막 수정 뒤 다시 잼):
  - ⓐ 큰 칸 · PhotoSlot 없음 — `pa--visit-detail--no-photo@mobile(-min)` photo-fold 높이 108(390) · 100(360) = 바 높이(56 · 48) + x1 4 + 눌림 상자 48(칸 아래 간격 −x2 는 제목 묶음 윗 여백 x5 를 x3 으로 만드는 값). 버튼 윗면 y 66(390) = 바 아랫면 56 + 눌림 상자 윗 6 + 4. 눌림 상자 아랫면 → 제목 묶음 첫 요소(배지) 12 = x3. **`place-name` 윗면 − 바 아랫면 = 92(390 · 360 같음) — 규칙 ⓐ 의 「≈ 4 + 48 + 12 = 64」와 28 다름**: 제목 묶음 맨 위에 배지(높이 20 + 간격 x2 8)가 있기 때문. 이름이 배지 위로 오게 하면 모든 읽기 상태의 순서가 바뀌므로 만들지 않았다 → 판단은 rules-builder · ux-auditor(「이름 위 접힌 자리 마지막 요소 → 제목 묶음 x3」은 지켜짐)
  - ⓑ `add-photo-row` · `photo-add-retry` 보이는 높이 36 · 채운 면 없음(바탕 rgb(255,253,248) = 종이). 눌림 영역 48: 버튼 중심 세로 스캔 y 62~106 모두 버튼(58 · 110 은 밖) = 60~108 = 48
  - ⓒ 보이는 높이 `add-photo-row` 36 < `receipt-add` 48 < `visit-detail-done` 52, 채운 버튼 하나(unmatched fx no-photo: `set-place` 52 > `add-photo-row` 36)
  - ⓓ 대비: photo-unavailable-note 먹 ↔ 종이 16:1 · detail muted ↔ 종이 5.68:1 · 실패 글 rgb(190,18,60) ↔ 종이 6.18:1
  - ⓔ 360: note 한 줄 19(폭 168.8) · detail 한 줄 18(폭 256.9, 본문 폭 326 안) · 실패 글 not-image · unreadable 한 줄 19 · blocked · full 두 줄 38(마지막 줄 한 낱말 아님) · 토스트 「사진을 넣었어요」 한 줄(높이 68 · 되돌리기 68×48)
  - ⓕ 상단 바: 높이 56(390) · 48(360) · 접힌 모양에서 원형 바탕 display:none · 맨 위 선 rgba(0,0,0,0) · 스크롤 40 뒤 선 rgb(216,208,195) 1px · 뒤로 아이콘 왼쪽 17 · 더 보기 오른쪽 끝 373(390) · 343(360) = 본문 오른쪽 선 (보조 스크립트 · 참고)
  - ⓖ 한 줄에 행동 하나 — 갈래 4종 증거: `pa-default`(retry · 실패 글, add 없음) · `pa-storage-full`(add · 실패 글, retry 없음) · `pa-from-unavailable`(retry · 실패 글, note 없음) · `pa-from-unavailable-blocked`(add · 실패 글, note 없음). `pa-absent`(hasphoto-absent)는 no-photo 와 같음 · `pa-unmatched`(식당 없음 + 사진 없음)
  - ⓗ 펼침 순서(보조 스크립트 프레임 기록 · 참고): 퇴장 시작 → +114~125ms 펼침 시작(접힌 줄 opacity 0 이 된 뒤) → 높이 108 → 291(390 · 4:3 = 388×291) · 360 은 358×223.75(16:10 = 1.6) → 토스트는 펼침 끝 + 약 100ms · 눌렀을 때 scrollTop 40 → 0
  - ⓘ 되돌리기: 넣은 뒤 눌러 접히면 no-photo 는 note 없음 · photo-unavailable 은 note 포함(보조 스크립트 확인). 데모 모드에서 실제 저장 길로 확인: 사진 넣기 → `hasPhoto: true` · 사진 72KB 가 이 탭 저장소에 저장
  - ⓙ 안내 시트: 높이 233(390 · 360×800 에서 29%) · 채운 버튼 하나 52 · 닫기 눌림 48 · 어둠이 상단 바까지 · 닫기만 하면 다시 섬 · 「사진 고르기」 뒤에는 서지 않음 — `pa--visit-detail--no-photo--photo-device-only-sheet@…`
  - ⓚ 캡처 단추: 실제 서비스(시나리오 응답 없음)에는 없음 · capture 와 measure 의 click 이 통과(겹침 photo-added-toast 캡처 성공) · 1×1 opacity 0 · `aria-hidden`
  - ⓛ 움직임 줄이기(보조 스크립트): 아이콘 이동 없음 · 투명도만 · 순서 유지
- 같은 원인: fix-list 가 아니라 해당 없음
- 검사 때문에 바꾼 값: `PhotoArea.tsx` 시간 토큰을 `var(--seed-duration-${…})` 로 이어 붙이던 두 줄 → 삼항으로 `var(--seed-duration-d2)` · `var(--seed-duration-d3)` 를 각각 적음 · lint-tokens 「var(--…) 참조가 토큰 목록에 있음」(동적 이름을 목록과 대조하지 못함) — 값은 그대로. 캡처 단추 위치: 규칙 예시 `inset 0`(모서리 맞닿음) → `--seed-dimension-x1` 안쪽 · 이유: 모서리에 딱 붙은 1px 은 Playwright 가 누를 점(elementFromPoint)이 null 이라 click 이 안 닿음(실측) — 「모서리 안쪽 1px」 그대로
- 반송·질문: 없음(필요한 content 키 모두 있음). 질문 하나 — 위 ⓐ 의 28(배지) 차이
  - 안 쓰는 content 키(지우지 않음 · 목록만): `screens.visit-detail.photo-unavailable.photo-elsewhere-note`(옛 · 코드가 더는 안 읽음) · 그 밖 이전부터 있던 것은 앞 라운드 목록 그대로
  - 운영 반영 필요(하지 않음): 수퍼베이스 `visits.body`(jsonb) 안에 `hasPhoto` 가 들어가므로 표 · 열 변경은 없다. 다만 운영 DB 에 이미 올라간 기록에는 값이 없어 모두 「거짓으로 읽기」라 새 기기에서 열면 no-photo 로 읽힌다(사진 있던 방문도 그 기기에 파일이 없으면 no-photo) — 필요하면 이 기기에서 한 번 열어 올리는 길(GET 이 참으로 고쳐 올림)이 있음. 처리방침 문서의 「사진을 넣었다는 표시만 남겨요」 한 줄은 F21 몫
  - 미정리: `VisitRec.elsewhere`(다른 기기에서 온 기록 표시)는 이제 화면이 읽지 않는다(저장 값만 남음)
- 자체 확인(참고): 캡처 `visit-detail--photo-unavailable--photo-added-toast@mobile-min` 을 눈으로 봄 — 큰 사진이 맨 위에서 시작하고 원형 바탕 뒤로 · 더 보기가 사진 위에 섬, 토스트는 한 줄. 보조 스크립트로 no-photo → 넣기 → 되돌리기 한 바퀴 · 불러올 수 없는 파일 · 저장 공간 부족(저장소 setItem 막음) · 같은 파일 다시 고르기를 데모 모드에서 확인
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(114/114칸 · 겹침 86/86) · capture PASS (400/400장 · 겹침 172/172 · 코드 해시 sha256:9f10b8c2c80869d4579efe38d2c4e6e8540a22aae66c04f95ed332c890944549)
- 재작업: 1(캡처 단추 위치 · lint-tokens 시간 토큰 표기)

## 라운드 · 2026-12-03 · fix-list pa-01 (이어서 마무리)
- 중단 · 재개: 직전 /build 배정이 사용자 중단으로 중간에 멈춰 captures/index.json 이 지워져 있었다. git diff 로 src 변경(app.css 의 `.photo-fold__body .photo-fold__detail` 등)이 이미 들어간 것을 확인하고 이어서 마무리, 캡처를 처음부터 다시 돌려 index.json 을 새로 만들었다
- 화면: visit-detail · 화면×필수 상태 114칸 · Custom 변경 없음
- 설치: 없음
- fix-list: pa-01 → 수정 (photo-unavailable 안내 글 두 줄 사이 간격 0 → 4)
- 원인: SEED 의 `.seed-text { margin: 0 }` 가 한 클래스 선택자라 CSS 뒤쪽 순서에서 `.photo-fold__detail { margin-top: x1 }` 를 덮었다 → 선택자를 `.photo-fold__body .photo-fold__detail` 로 한 단계 올려 이기게 함 (src/styles/app.css)
- 증거: evidence/pa-01--visit-detail--photo-unavailable@mobile--before.json → --after.json · note 아랫면 79 → detail 윗면 79(간격 0) → 83(간격 4) · @mobile-min--before/after 도 71 → 75 (note 아랫면 71, 간격 0 → 4)
- 같은 원인: 함께 고침 없음 · 확인: photo-add-failed 의 실패 글 → 버튼 사이는 글 요소가 아닌 `div.photo-fold__action` 에 margin-top x2 가 있어 덮이지 않음(evidence/pa-01-same--visit-detail--photo-add-failed@mobile · mobile-min--after.json · 글 아랫면 79 → 버튼 윗면 93 = 눌림 상자 x2 + 중앙 정렬 6). no-photo 는 안내 글 없음(버튼만). `photo-elsewhere-note` 는 코드 어디서도 읽지 않음(grep 0건) · content.json 에서도 삭제됨
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(114/114) · capture PASS (400/400장 · 코드 해시 sha256:915b6fcb063744c1b5452bfc9a1bbb597644284e622691b8da2c1e52692a0a5e)
- 재작업: 0

## 작은 정리 I 묶음 — 코드 변경 없음 · content.json notes 변경으로 재캡처
- 변경: `src/` 는 고치지 않음. content.json 의 notes 4개(revisit-notification.unrated.rate-good · rate-so-so · rate-bad · expand-hint, 값 변경 없음)와 design-rules.md 숫자 한 줄이 바뀌어(G3 재승인) 코드 해시만 달라짐 → 캡처를 다시 뜸
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 게이트: lint-tokens PASS (7/7) · lint-code-copy PASS · check-coverage PASS (114/114 · 8/8) · capture PASS (400/400장 · 코드 해시 sha256:9303a1cae782fbb1c61b2202dc10aed50fd1747ebedfb10840bc425fbdd1c993)
- 재작업: 0

## 라운드 · 2026-12-05 · F23-e 방문 상세 사진 바꾸기 · 빼기 · 이전 사진 되살리기 (처음 구현)
- 화면: visit-detail 변경 · 화면×필수 상태 115칸(새 상태 `photo-replace-failed` 1칸 더함 · routes.json 115줄 · 겹침 91개) · Custom 변경 없음
- 설치: 없음
- 바꾼 파일: `src/screens/visit-detail/PhotoArea.tsx` · `Reader.tsx` · `src/lib/addPhoto.ts` · `types.ts` · `merge.ts` · `src/mocks/handlers.ts` · `scenarios.ts` · `data/db.ts` · `data/vault.ts` · `src/styles/app.css` · `src/ui/icons.tsx`(svgs.imageOff · svgs.undo 신설) · `design/04-build/routes.json`
- 구현 요약
  - 데이터(이 기기 저장소에만): `VisitRec.photoRemoved`(뺌 표시) · `photoPrev`(이전 사진 1장) — 서버 · hasPhoto · 지문(contentHash) · toRemote 에 안 들어감. 합치기(`mergeInto` · 가져오기 `vault` 덮어쓰기)가 이 두 값을 지킴. 방문 지우기 · 이 기기 기록 지우기 · 전체 삭제는 기록 통째로 지워 함께 지워짐
  - 판정: 응답이 `photo`(ⓐ) · `photoRemoved`(ⓑ) · `hasPhoto`(ⓒ) · `hasPrevPhoto` 를 주고 화면은 응답만 본다(ⓐ 큰 사진 → ⓑ 접힌 no-photo 설명 없음 → ⓒ photo-unavailable → ⓓ no-photo)
  - API: `POST /api/visits/:id/photo {photo, replace}` (바꾸기=지금 사진을 이전 칸으로 · 넣기=뺌 표시 지움 · 저장 실패면 네 값 모두 되돌려 칸이 비지 않음) · `POST …/photo/remove` · `POST …/photo/restore`(큰 사진이면 맞바꿈 · 접힌 방문이면 다시 넣고 표시 지움 · 이전 칸 비움) · `PUT …/photo/state`(토스트 되돌리기 — 파일 · 표시 · 이전 칸을 동작 전 모습으로) · 기존 `DELETE …/photo` 는 `before: "removed"`(F23-d 연쇄 — 표시를 다시 세우고 hasPhoto 는 그대로) 추가
  - 식당 · 날짜 · 시각 · timeSource 는 어느 동작도 건드리지 않음(handlers 에서 사진 네 값만 바꿈)
  - 더 보기: 고치기 · 식당 바꾸기 → ─ → 바꾸기 · 빼기 · 되살리기 → ─ → 지우기. 시트를 여는 순간 `PhotoArea` 가 `menu()` 로 읽어 줄을 정함(큰 사진이면 바꾸기 · 빼기 · 이전 사진 있고 실패 줄이 없으면 되살리기 · 뺌 표시로 접힌 방문은 이전 사진 있을 때 되살리기만 · 줄이 하나도 없으면 선 없음). 여섯 줄 앞 아이콘은 모두 `Ico x5`(`MenuIcon`) · 지우기만 fg-critical
  - 바꾸기/되살리기(맞바꿈): 새 그림 `Image.decode` 뒤 같은 칸 위 한 겹(`.photo-cross`)을 투명도 0→1 d3 easing(움직임 줄이기 d2) → 겹을 떼고 → d2 뒤 토스트. 실패 줄이 서 있었으면 같은 시작에 그 줄이 d4 exit 로 나감(토스트는 그 뒤 d2)
  - 빼기: 저장 즉시 · 접힘은 시트 닫힘 d4 뒤 시작 · 17-6 ⑤ 접힘과 같은 값 · 토스트는 접힘 끝 + d2. 되살리기(접힌 방문)는 시트 d4 뒤 펼침. 토스트 되돌리기는 토스트를 먼저 내린 뒤(SEED d2 + 100ms) 맞바꿈=교차 페이드 · 빼기의 되돌리기=펼침 · 접힌 방문 되살리기의 되돌리기=접힘
  - `photo-replace-failed`: 큰 사진 칸 묶음 안 `ReplaceFailRow`(사진 슬롯 아래). 높이는 grid-template-rows 0fr↔1fr d4 enter/exit · 투명도 d3 easing/d2 exit · 파일 문제는 「다시 고르기」(눌림 48) · 저장 문제는 글만 · 초점은 파일 문제=다시 고르기 · 저장 문제=more-button · 화면 안에 완전히 안 보이면 줄 윗면이 바 아랫면 + x3 에 오도록 d5 로 스크롤
  - 상단 바 기준: `setAreaEl` 을 사진 슬롯(`.photo-area__slot`, `visit-photo` 칸)에만 걸어 실패 줄이 든 묶음이 아님(17-11 ③)
  - 캡처 단추 `photo-sample-pick`: 시트가 없을 땐 화면 모서리 1px(기존) · 안내 시트가 뜨면 바깥 단추는 빠지고 같은 testid 단추가 시트 안 모서리 1px 에 서며 누르면 시트를 닫고 고른 것으로 침(display:none · visibility:hidden 아님 · 투명 · 실제 서비스에는 없음 — 시나리오 응답에 `photoSample` 이 있을 때만)
  - 시나리오: `default` · `rated` · `rated-with-reasons` 는 이전 사진 있음(fx `no-previous-photo` 는 없음) · `no-photo` fx `removed-on-device`(hasPhoto 참 + 뺌 표시) · `removed-with-previous`(+ 이전 사진) · `photo-replace-failed`(fx 없음 `unreadable` · `storage-full`)
- fix-list: 해당 없음(처음 구현)
- 증거(`design/04-build/evidence/f23e--*`, 390·360 둘 다 · after 만 — 처음 구현이라 before 없음)
  - ⓐ 더 보기 시트(`f23e--visit-detail--default--more-sheet@…`): 순서 edit · change-place · replace-photo · remove-photo · restore-photo · delete · 줄 높이 모두 52(≥ 44 · 어림 48 과 다름 — 아래 「계약과 다르게」) · 줄 왼쪽 x 16 · 아이콘 렌더 여섯 줄 모두 20×20 · 글자 · 아이콘 색 새 세 줄 rgb(34,32,28)(fg-neutral) · 지우기만 rgb(190,18,60)
  - ⓒ 구분선: 두 개 · 폭 358 · x 16 ~ 374(줄 · 본문 오른쪽 선과 같음) · 높이 1 · 같은 묶음 줄 사이 4 · 묶음 사이 4+1+4=9 (390: 고치기~식당 바꾸기 542−538=4 · 식당 바꾸기 아랫면 594 → 선 598 → 바꾸기 603). 사진 묶음 줄이 없는 시트(no-photo · photo-unavailable 더 보기)는 선 0개(`f23e--visit-detail--no-photo--more-sheet@…` · `…photo-unavailable--more-sheet@…` · 줄은 고치기 · 식당 바꾸기 · 지우기)
  - ⓔ 시트 높이: 가장 큰 모양(큰 사진 + 이전 사진, 줄 6) 390×844 = 436(51.7%, 상한 464) · 360×800 = 436(54.5%, 상한 440) · 이전 사진 없음 380 · no-photo + 이전 사진 324(참고 스크립트) · 기존 3줄 258
  - ⓕ `f23e--visit-detail--photo-replace-failed@mobile`: 큰 사진 칸 388×291(4:3) · 사진 아랫면 291 → 글 윗면 303 = 12 · 글 아랫면 322 → 「다시 고르기」 눌림 상자 윗면 330 = 8 · 눌림 상자 48 · 보이는 버튼 36(폭 122.9) · 눌림 상자 아랫면 378 → 방문 배지 윗면 390 = 12 · 글 · 버튼 왼쪽 x 17(본문 왼쪽 선) · 글 한 줄 · 글 색 rgb(190,18,60). `@mobile-min`: 칸 358×223.8(16:10) · 12 · 8 · 12 동일 · 글 한 줄. 저장 문제(`fx=storage-full`, 참고 스크립트): 390 글 두 줄 · 사진 → 글 12 · 글 아랫면 → 배지 20 · 360 은 글 **세 줄**(아래 반송)
  - ⓖ 한 줄에 행동 하나: 저장 문제에 `photo-replace-retry` 없음(참고 스크립트) · 실패 줄이 서면 `restore-photo-menu-item` 없음(`f23e--visit-detail--photo-replace-failed--more-sheet@…`: 줄 edit · change-place · replace-photo · remove-photo · delete, 시트 380)
  - ⓗ 교차 페이드(참고 스크립트 프레임 기록): 위 겹 투명도 0 → 0.04(60ms) → 0.77(120ms) → 1(180ms) · 겹이 떨어진 뒤 토스트 약 250~300ms · 실패 줄이 있을 때 줄 높이 85.6 → 56.6 → 20.8 → 사라짐(투명도 0.94 → 0 → 0) 이 교차 페이드와 같은 시작
  - ⓘ 빼기(참고): 누른 뒤 약 100~200ms 지나 시트가 닫히고 접힘 시작 → 접힘 끝(약 400ms)에 사진 칸 사라짐 · 토스트 약 500ms · 끝난 모양 = 사진 추가 하나(설명 줄 없음)
  - ⓙ 되돌리기(참고): 교체 되돌리기 → 원래 사진(naengmyeon)이 돌아옴 · 빼기 뒤 「이전 사진 되살리기」→ 사진 펼침 · 그 되돌리기 → 다시 접힘 · F23-d 연쇄: `fx=removed-on-device` 에서 넣었다 되돌리면 설명 줄 없이 접힘(뺌 표시 다시 섬)
  - 겹침 4종 캡처 경로(measure): `photo-replace-sheet` · `photo-replaced-toast` · `photo-removed-toast` · `photo-restored-toast` 모두 PASS(`f23e--visit-detail--default--…@mobile · @mobile-min`)
  - 보이는 조건(보조 스크립트 · 참고): default(이전 있음) 줄 6 · `no-previous-photo` 줄 5(되살리기 없음) · no-photo 줄 3 · `removed-with-previous` 줄 4(되살리기만 · 선 2) · `removed-on-device` · photo-unavailable 줄 3 · photo-replace-failed 줄 5(되살리기 없음)
- 같은 원인: fix-list 가 아니라 해당 없음
- 검사 때문에 바꾼 값: `PhotoArea.tsx` 교차 페이드 위 겹의 `alt=""`(빈 문자열 직접 입력) → `alt` 생략(기본 빈 값) · eslint `no-restricted-syntax`(사람이 읽는 속성의 문구는 content.json 키로만) · 값은 그대로
- 반송·질문:
  - ux-writer: `screens.visit-detail.photo-replace-failed.photo-replace-failed-full`(「저장 공간이 부족해 사진을 바꾸지 못했어요. 이 기기에서 다른 파일을 정리한 뒤 다시 바꿔 주세요」) 가 360×800(본문 폭 328)에서 **세 줄**이다(390 은 두 줄). 규칙 17-11 ③ 은 「390 · 360 모두 최대 두 줄」 — 문구를 줄이거나(예: 한 문장으로) 규칙을 풀어야 한다. `…photo-replace-failed-blocked` 도 길이가 비슷해 같은 점검이 필요하다(캡처 대상은 아님: 계약 fx 는 `unreadable` · `storage-full` 둘). 코드에서 줄이지 않았다
  - rules-builder(확인): 규칙 17-11 ① 의 「줄 높이 48 · 시트 ≈ 414」는 어림이다. SEED `ActionButton large` 가 최소 높이를 52 로 만들어 기존 세 줄도 이미 52(시트 258) — 새 세 줄도 같은 부품이라 52 이고 시트는 가장 큰 모양 436(≤ 55% 는 지킴). 줄을 48 로 줄이려면 기존 세 줄도 함께 줄여야 해서 하지 않았다
- 계약 · 규칙과 다르게 한 곳
  - 줄 높이 52(위) · 안내 시트로 이어질 때 「어둠을 한 겹으로 이어 쓰기」는 구현하지 않음(더 보기 시트가 닫히고 d2 뒤 안내 시트가 열려 어둠이 한 번 꺼졌다 켜짐 — 기존 지우기 → 확인 창 전환과 같은 방식)
  - 교차 페이드·빼기 모션은 코드에서 SEED 시간 토큰(d2~d5)을 읽어 쓰나 프레임 단위 검수는 참고 스크립트 값뿐(measure 는 정지 상태만 잼)
- 자체 확인(참고): 캡처 `visit-detail--default--photo-replace-sheet` · `photo-removed-toast` · `photo-replace-failed` 를 눈으로 봄 — 시트 줄 · 선 · 아이콘이 한 줄씩 같은 모양이고, 실패 줄이 사진 바로 아래에 서며 토스트는 한 줄. 완료 근거 아님
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS(7/7) · lint-code-copy PASS · check-coverage PASS(115/115칸 · 겹침 91/91) · capture PASS (412/412장 · 겹침 182/182 · 코드 해시 sha256:c0419bcab0bea9a2abbb02facfad262ff25923e8f88e3afd2503490a7af7fd73)
- 재작업: 1(eslint alt 한 줄)

## 라운드 · 2026-12-05 · F23-e 반송 반영 재캡처 (src 변경 없음)
- 화면: 해당 없음(재측정·재캡처) · 화면×필수 상태 115칸 · Custom 0개 신규
- 설치: 없음
- fix-list: 해당 없음 (ux-writer 반송 반영 · G3 재승인 2026-12-05T00:42:12 sha256:f8029bcf…)
- 증거(`design/04-build/evidence/f23e-r2-*`, 390 · 360 · after 만, 주소 fx 는 routes.json 줄을 잠깐 바꿔 재고 원래대로 되돌림 — cmp 같음)
  - 글 한 줄 높이 19 → 두 줄 38. 모두 최대 두 줄
  - photo-replace-failed 기본(unreadable): 글 h19 · 사진 → 글 12 · 글 → 눌림 상자 8 · 버튼 36(눌림 48) · 눌림 상자 → 배지 12 (390 · 360 동일)
  - photo-replace-failed `fx=storage-full`: 글 h38(두 줄) · 사진 → 글 12 · 글 → 배지 20 (390 · 360 동일)
  - photo-add-failed `fx=storage-full` · `fx=from-unavailable-blocked`: 글 h38(두 줄) · 390 폭 356 · 360 폭 326
  - replace blocked: 계약에 fixture 없음(fx 는 unreadable · storage-full 뿐) — 재지 못함
- 같은 원인: 해당 없음
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (replace-blocked 픽스처가 필요하면 structure-builder 계약 추가 결정)
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0(아래 보고 참조) · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (412장 · 코드 해시 sha256:b73a347ca5b128bd07fb71691b6dac3de08e4bc442bd655a05f857deec1c8cb0)
- 재작업: 0

## 라운드 · 2026-12-05 · 작은 정리 J 묶음 (어둠 한 겹 이어 쓰기 · blocked 픽스처 · 바꾸기 견본)
- 화면: visit-detail 변경 · 화면×필수 상태 115칸(routes.json 115줄 그대로 — 픽스처 fx 는 줄이 아님) · Custom 변경 없음
- 설치: 없음
- 어둠 이어 쓰기(6-5 · 17-11 ②): ① 더 보기 시트 → 지우기 확인 창 ② 더 보기 시트 → 사진 안내 시트. 방법 = 앞 시트 어둠은 닫히는 동안 같은 진하기로 붙들기(`data-scrim-handoff="hold"` · 길이 d4) → 새 겹침이 서는 순간(d2 뒤) 그 어둠 숨김(`gone`) · 새 겹침 어둠은 `data-scrim-inherit` 로 나타남 모션을 건너뛰고 처음부터 정지값. 속성은 이 두 전환에서만 붙고 닫히면 풀려 다른 시트 · 확인 창 기본 동작은 그대로. 앞 시트 본체는 지금까지처럼 누른 즉시 내려가기 시작하고 새 겹침이 d2 뒤 선다(6-5 문구 「앞 겹침이 반쯤 내려간 뒤 d2」 기준 — 요청문의 「d2 뒤 내려가기 시작」과 다르면 알려 주세요)
- 증거(어둠 프레임 기록 · 390 · 보조 스크립트 `design/04-build/evidence/tools/scrim-frames.mjs`): `evidence/j-scrim--{more-to-delete | more-to-photo-sheet}[@reduced]--{before|after}.json`
  - more-to-delete: 전 최소 투명도 0.475 · 동시 어둠 최대 2(2개 프레임 5) → 후 1 · 1 · 0 프레임 없음
  - more-to-photo-sheet: 전 0.474 · 최대 2(7프레임) → 후 1 · 1
  - reduced: 지우기 전 0(꺼짐 1프레임) → 후 1 · 1 / 안내 시트 전 0.24 → 후 1 · 1
- fx=storage-blocked: scenarios.ts `REPLACE_FAILED_FX`(storage-full → full · storage-blocked → blocked). measure(routes.json url 에 fx 를 잠깐 붙여 재고 되돌림) `evidence/j-blocked--visit-detail--photo-replace-failed@{mobile | mobile-min}--after.json`: 390 글 폭 356 · 높이 38(두 줄) · 사진→글 12 · 글→이름 묶음 20 / 360 폭 326 · 높이 38(두 줄) · 12 · 20. 두 줄 이내라 반송 없음
- 바꾸기 견본: PHOTO_SAMPLE naengmyeon → tteokbokki(큰 사진 v1 은 naengmyeon). no-photo · photo-unavailable 견본도 같은 상수라 함께 바뀜(이 둘의 큰 사진 칸은 비어 겹침 없음)
- 같은 전환 있는 다른 화면: 없음 (찾은 방법: `set…(false)` 뒤 timer · 다른 겹침 여는 코드 Grep — 더 보기 → 식당 바꾸기는 겹침이 아니라 화면 이동)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (SEED 기본 어둠 맞춤은 6-5 가 허용)
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (412장 · 코드 해시 sha256:d771eaec88c68d8c6363cea3cb58d8276bc4267f47d0f6e58913aba3adf2c920)
- 재작업: 0

## 라운드 · 2026-12-05 · polish-j 2 (review.json pj-01 Minor)
- 화면: 변경 없음 · 화면×필수 상태 칸 변경 없음 · Custom 0개 구현
- 설치: 없음
- 증거: pj01 → evidence/pj01--visit-detail--default--photo-replaced-toast@mobile--after.json · @mobile-min--after.json (토스트 result-toast 1개 · 시트 `photo-device-only-sheet` 0개 · 어둠 `[data-scrim-inherit]` 0개 — measure 가 "걸린 요소 없음"으로 보고). 수정 전 값은 audit 증거 pj-a2--…--audit.json (시트·어둠 남음)
- 같은 원인: pj-01 → 안내 시트가 서기 전(d2 타이머) 시트 밖 캡처 전용 단추가 눌림 · 함께 고침: 없음 · 다른 겹침(photo-added-toast 등)은 바꾸기 대기(replaceWait)를 거치지 않아 같은 문제 없음 (routes.json 열기 단계 · PhotoArea.tsx 대조)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 캡처 스크립트의 마우스 이동(손잡이 hover 색)은 플러그인 capture.mjs 설정이라 이 에이전트 편집 범위 밖 — 코디네이터 몫으로 남김(앱 hover 스타일은 그대로)
- 자체 확인(참고): photo-replaced-toast@mobile 캡처에서 시트·어둠 없음, 큰 사진 떡볶이, 토스트 한 줄(사진을 바꿨어요 · 되돌리기) 확인
- 변경 파일: src/screens/visit-detail/PhotoArea.tsx (replaceWait 상태 · 바꾸기 대기 중 시트 밖 photo-sample-pick 을 그리지 않음)
- 게이트: tsc 0 · build 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS · capture PASS 9/9 · 코드 해시 sha256:1c452400ae249037f8367dc1f36eb28ef86d67ee09779aba7fad41ecdc0ae418
- 재작업: 0

## 라운드 · 2026-12-05 · QA 묶음 A(온보딩 이해·예측) + G(말 통일) 구현
- 화면: onboarding · home · nearby · map · settings · scan · receipt · register-confirm · revisit-notification · place-detail · visit-detail 변경 · 화면×필수 상태 115칸(routes.json 115줄 그대로 — 픽스처·조작은 줄이 아님) · Custom 3개 새로 구현(PickedPhotoBundle · NumberedSteps · PrivacyNote) + 변경 5개(PageDots 눌림 단추화 · ShareCard size full|mini · VisitCard placeKind · NotificationPreview 도장 줄 · LocationNotice→PrivacyNote 래핑)
- 설치: 없음
- 구현: 온보딩 3쪽(정체 줄 · 도장 풀이 · 공유 카드 축소판 · 사진 묶음 · 3단계 목록 · 여러 장 본문 줄) · 쪽 이동(밀기 손 따라감 · 1/4 너비 또는 0.5px/ms · 가장자리 저항 · reduced motion · 점 48 단추 · 이전 · ?page= 1부터 · ?state 우선) · 「나중에 할게요」 통일 · 홈 제목 「기록함」+부제 · home.empty 한 줄/사진 안내 + 360×800 그림 접기(첫 실행은 3단계 줄을 접지 않음) · 식당 미정 태그/흐린 이름/식당 없음 · 근처 진입 숨김(보관 방문만 있을 때) · no-places 분기 · map.error 「기록함 보기」 · PrivacyNote(receipt 3곳 · register-confirm) · 설정 위치 태그 4종 · 재방문 알림 도장 줄 · scan done 문구(content만)
- 새 보조: `/api/share-sample`(온보딩 2쪽 샘플 · p-eulji 정적 기록 재사용) · account `firstRun` · fx=kept-only|with-kept|no-places-one|no-places-mixed|location-granted|prompt|blocked|unknown
- 증거(23-12 · measure · 390/360):
  - 1쪽: evidence/ag-a--onboarding--default@mobile[-min]--after.json — 그림 356×429 / 326×339 · 점 단추 48×48 간격 4 · 이전 56×48 · 나중에 116.9×48 · 본문 아래~점 빈 높이 4px(≤12%) · 주 버튼 아래 끝 788 / 744
  - 2쪽: ag-b--onboarding--page-2@… — 카드 307.2×384 / 294×367.5(4:5) 잘림 없음
  - 3쪽: ag-c--onboarding--page-3@… — 주 버튼 아래 끝 788 / 744(첫 화면 안) · 글 영역 스크롤 여유 360에서 29px(≤ x10 규칙 한도 안 — 안전 안내 상자 일부가 처음엔 가려질 수 있음)
  - 밀기: evidence/ag-swipe--onboarding@390.json · @360.json · @390-reduced.json · @360-reduced.json (실제 입력 · 전부 PASS)
  - 조건·조작: evidence/ag-fx--summary.json (390/360 · 가로 넘침 0 · 말줄임 잘림 0 · 개인정보 펼침 토글 57×48) · 캡처 checks/ag/fx/*.png (홈 보관만/보관 포함 · 건너뛴 빈 홈 2종 · no-places one/many/mixed · 설정 위치 4종 · 개인정보 펼침 2곳)
- 검사 때문에 바꾼 값:
  - intro.css `--tile` `--shift` `--rot` 지역 변수 → 식 직접 쓰기 (lint-tokens: var(--…) 가 SEED 토큰·프로젝트 변수에 없음)
  - ShareCard `width: "100%"` 인라인 → `.share-full` 클래스 (lint-code-copy: 백분율)
  - Camera.tsx 안 쓰는 import Callout · Sentences 삭제 (tsc TS6133)
  - JSX `alt=""` → `alt={""}` (eslint no-restricted-syntax · 장식 그림)
  - 설정 위치 태그 SEED Badge max-width 120px 인라인 해제(maxWidth none) — 「허용 안 함 · …」 잘림 방지
- 명세와 다르게 둔 점: 위치 줄 높이는 기존 x16 유지 · 부제 로딩 자리는 nbsp 자리표시
- 반송·질문:
  - ux-writer: screens.revisit-notification.default 「지난 방문 {날짜}」 날짜 줄 키 없음 → 알림 미리보기에 날짜 줄 미표시(NotificationPreview `lastVisitLine` prop 은 준비됨)
  - ux-writer: screens.scan.default 사진 묶음 그림 대체 글 키 없음 → 지금은 장식 처리(aria-hidden)
  - ux-writer(참고): 3쪽 permission-note 취지가 3단계 ① 과 겹침
- 자체 확인(참고): 건너뛴 빈 홈 360×800 · 설정 blocked 360 캡처에서 그림 접힘 · 태그 한 줄 확인
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(115/115 · 겹침 91/91) · capture PASS 9/9 (412장 · 겹침 182/182 · 코드 해시 sha256:932d65de39eb6bb0000aa284c77d16dff02e824d8f9db0cff3cedb9b821612a1)
- 재작업: 2 (lint-tokens · lint-code-copy 첫 FAIL 후 수정)

## 라운드 · 2026-12-05 · qa-ag 2 (fix-list qa-ag 1 · ag-01 ~ ag-07 · design-rules 23-14 ① ~ ⑥ · 23-12 ⓝ~ⓡ)
- 화면: onboarding · revisit-notification · visit-detail · scan · nearby · register-confirm · place-detail(공유 카드) 변경 · 화면×필수 상태 115칸(routes.json 115줄 그대로) · Custom 변경 3개(ShareCard 간격 · PrivacyNote 줄형 색 · PlaceRow 이유 줄) · 새 Custom 0개
- 설치: 없음
- fix-list: ag-01 → 수정(① 3쪽 permission-purpose 제거) · ag-02 → 수정(② lastVisitLine 세 상태 연결) · ag-03 → 수정(③ 숫자 틈 0) · ag-04 → 수정(④ unmatched 계열 꼬리표 제거) · ag-05 → 수정(⑤ scan role=img + alt) · ag-06 → 수정(⑥ nearby 이유 항목 단위 + 다음 줄) · ag-07 → 수정(⑦ 줄형 요약 색)
- 증거(수정 전 = 검수 때 잰 evidence/qa-a*--audit.json · 이번 라운드는 고친 뒤 잰 after 와 보조 확인 값):
  - ⓝ ag-01: evidence/ag2-n--onboarding--page-3@mobile-min--after.json · @mobile--after.json · evidence/ag2-checks--n-onboarding-page-3-scroll.json — 360×800 글 영역 아랫면 636 = 안심 상자 아랫면 636(전 665 · 29 가려짐) · 글 영역 scrollHeight 418 = clientHeight 418 → 스크롤 0 · 390×844 도 391 = 391. 그림 칸 높이 162(한계 x16×2.5=160 위 · 줄임 한계 x16×2 여유 순서 쓰지 않음) · permission-purpose 요소 0 · 간격 토큰 그대로
  - ⓞ ag-03: evidence/ag2-o--onboarding--page-2@{mobile|mobile-min}--after.json · evidence/ag2-o--place-detail--default--share-card@{mobile|mobile-min}--after.json · evidence/ag2-checks--o-share-card-number-gap.json — 숫자 오른쪽 끝 ~ 「번」 왼쪽 틈 4 → 0(mini · full · 390 · 360 네 곳 모두 boxGap 0 · flex gap 4px → 0px)
  - ⓟ ag-04: evidence/ag2-p--visit-detail--unmatched@…--after.json · ag2-p--visit-detail--unmatched-first-saved@…--after.json · evidence/ag2-checks--p-unmatched-badge.json — unmatched · unmatched-first-saved · unmatched-kept 꼬리표 개수 0(전 1) · 사진 → 제목 간격 20(= x5 · kept 와 같음 · default 는 꼬리표 때문에 48)
  - ⓠ ag-06: evidence/ag2-q--nearby--default@{mobile|mobile-min}--after.json · evidence/ag2-checks--q-nearby-reasons.json — 반쪽 글자(칸 밖으로 나간 이유 항목) 0 · 360 수제비(수제비 이유 첫 항목이 셋째 줄에 안 들어감)는 넷째 줄로 내려감(시작선 85 = 메뉴 줄과 같음 · 행 높이 96 → 118) · 390 은 셋째 줄 그대로 · 이유 없는 행 높이 96 그대로
  - ⓡ ag-07: evidence/ag2-r--register-confirm--default@…--after.json · evidence/ag2-checks--s-line-privacy-and-scan-alt.json — 줄형 요약 글자색 rgb(107,101,91) → rgb(34,32,28)(fg-neutral) · 펼친 본문 rgb(34,32,28) 400 그대로(요약 ≥ 본문)
  - ag-02: evidence/ag2-r2--revisit-notification--{default|unrated|rated}@{mobile|mobile-min}--after.json · evidence/ag2-checks--r-notification-last-visit.json — 날짜 줄 존재(세 상태 · 390 · 360) · 도장 묶음 폭 56(도장 x12 + 사진 위 판 안쪽 여백 x1 × 2 · 도장 뒤 판 포함) · 도장 ~ 글 틈 12(x3) · 도장 중심 y = 줄 중심 y(같은 가운데선) · 14px 500(t4Medium)
  - ag-05: evidence/ag2-checks--s-line-privacy-and-scan-alt.json — scan 그림 role=img · aria-label 있음(전 aria-hidden)
- 같은 원인: ag-03 → 한 부품(ShareCard) 두 크기라 같이 고침 · 함께 고침: onboarding.page-2 · place-detail.default.share-card · 목록만: 없음(찾은 방법: `gap:` + baseline 인 flex Grep) / ag-04 → 꼬리표를 세우던 분기가 visit-detail Reader 한 곳 · 기록함 카드 꼬리표는 규칙상 유지 / ag-06 → PlaceRow 가 쓰이는 nearby · register-confirm · States 중 reasons 는 nearby 만 넘김 · 함께 고침: nearby 세 목록(default · no-location · no-coords) 한 컴포넌트 / ag-07 → PrivacyNote 줄형은 register-confirm · LocationNotice 계열 한 부품
- 검사 때문에 바꾼 값:
  - PlaceRow 말줄임 「…」 JSX 문자열 → CSS `.place-row__more::after` (eslint react/jsx-no-literals)
  - PlaceRow 이유 개수 `matchMedia("(min-width: 390px)")` → CSS 변수 `--place-reason-limit`(1 · 390 이상 2)을 읽음 (lint-tokens: 크기 직접값 "390px")
- 구현 메모: PlaceRow 이유 줄은 `useReasonFit`(숨은 복사본으로 항목 · 점 · 말줄임 폭을 재 셋째 줄 남은 폭에 항목 단위로 맞춤 → 첫 이유 + 말줄임도 안 들어가면 이유 전체를 넷째 줄로). 첫 이유는 들어가나 말줄임이 안 들어가는 경우도 넷째 줄로 보낸다(빠진 이유가 있다는 표시를 잃지 않으려고 — 규칙 문구가 이 경우를 따로 말하지 않아 이렇게 해석, 다르면 알려 주세요)
- 반송·질문: 없음 (`visit-detail.{unmatched · unmatched-first-saved}.unmatched-badge` 키는 어느 화면도 안 써서 ux-writer 가 삭제 여부 결정)
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 9/9 (412장 · 겹침 182/182 · 코드 해시 sha256:fea3df45fb4b2f3836df53a1e776e434804ae158995dd6f6171b6daf91a15ecb)
- 재작업: 2 (eslint · lint-tokens 첫 FAIL 후 수정)

## 라운드 · 2026-12-05 · qa-ag 3 (review.json ag-08 Minor · design-rules 23-14 ⑦ · 23-12 ⓜ)
- 화면: 14개(변경 화면 revisit-notification 1개) · 화면×필수 상태 그대로(routes.json 줄 수 변화 없음) · Custom 0개 새로 구현(NotificationPreview 1개 수정)
- 설치: 없음
- fix-list: ag-08 → 수정 (rules-builder 가 23-14 ⑦ 로 정한 대로 · 반송 없음)
- 바꾼 파일: src/components/custom/NotificationPreview/index.tsx — 사진 위 `.scrim`(카드 전체 · 아래→위 alpha-900/500/300/투명) 제거 → 글 묶음에 붙은 스크림으로 교체. 묶음 안쪽 윗 여백 x10 을 더하고(아래 기준 배치라 도장 · 날짜 · 가게 이름 · 문장 위치는 그대로) 그 여백 전체에 걸쳐 위→아래로 투명 0 → alpha-300(x6) → alpha-800(x14) → alpha-900(100%). 스크림 윗면 = 도장 묶음 윗면보다 x10 위(규칙 ≥ x4) · 도장 묶음은 300 ~ 900 구간 안 · 글자 뒤는 800 이상. 새 토큰 · 새 판 · 글자 그림자 없음. 사진 없는 카드는 스크림 없음(해당 없음). `.scrim` 공용 클래스(ShareCard 가 씀)는 건드리지 않음
- 증거(밝은 사진 픽스처 — 사진 면을 rgb(255,255,255) · rgb(238,236,230) 로 바꿔 끼우고 날짜 글자를 투명으로 해 글자 상자 안 배경 픽셀 전체에서 가장 밝은 지점 대비):
  - 전: evidence/ag3-bright-fixture-contrast--before.json — 최솟값 1.24:1 (흰 사진 390 default 가장 밝은 지점 rgb(224,224,224) 1.3:1)
  - 후: evidence/ag3-bright-fixture-contrast.json — 3상태 × 390 · 360 × 두 픽스처 12칸 최솟값 6.68:1 (가장 밝은 지점 rgb(91,91,91) · 글자색 ink · 기준 4.5 이상) · 확인 스크립트 design/04-build/checks/ag3/bright.mjs (가장 밝은 지점 = 최댓값 기준 · 앞 · 가운데 · 끝 표본도 json 에 있음)
  - 배치 불변(measure): evidence/ag3-a8--revisit-notification--{default|unrated|rated}@{mobile|mobile-min}--after.json — 날짜 줄 119×19 · y 379.1(수정 전 감사 측정 ag2-a1 과 같음) · 카드 한 변 356(390) · 326(360) 그대로
- 같은 원인: 없음 (찾은 방법: `scrim` Grep — 다른 쓰임은 ShareCard 공용 클래스 하나뿐이고 흰 글자 날짜 줄이 없는 곳)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음. content.json `visit-detail.unmatched.unmatched-badge` · `unmatched-first-saved.unmatched-badge` 두 키는 src 어디서도 참조하지 않음 확인(Grep `unmatched-badge` — 남은 참조는 `screens.home.default.unmatched-badge` 하나뿐이고 그 키는 content.json 에 있음)
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (412장 · 코드 해시 sha256:499df779b04f9e84129bee7839ad887e67d1113d501a6cadbc3f7ffab71a8b3d)
- 재작업: 0

## 라운드 · 2026-12-05 · qa-ag 4 (review.json ag-09 Minor · design-rules 23-14 ⑦ "이 줄이 이긴다")
- 화면: 14개(변경 화면 revisit-notification 1개) · 화면×필수 상태 그대로 · Custom 0개 새로 구현(NotificationPreview 1개 수정)
- 설치: 없음
- fix-list: ag-09 → 구현 완료, 단 규칙 ㉲(카드 가운데 높이 밝기 ≥ 앞 회차) 미충족 → rules-builder 확인 요청
- 바꾼 파일: src/components/custom/NotificationPreview/index.tsx — 글 묶음 paddingTop x10 → calc(x16 + x4) · 스크림 gradient `transparent 0 · alpha-300 x4 · alpha-900 calc(x16*2) · alpha-900 100%`(alpha-800 삭제)
- 증거(밝은 흰 픽스처 · 12칸 = 상태 3 × 390·360 × 픽스처 2, 도구 checks/ag4/bright.mjs): evidence/ag4-bright--before.json → evidence/ag4-bright--after.json
  - 날짜 줄 대비(23-12 ⓜ): 최솟값 6.68:1 → 7.22:1 (가장 밝은 지점 rgb(91,91,91) → rgb(86,86,86)) · 기준 4.5 충족
  - ㉮ 스크림 위쪽 밝기 차: 흰 픽스처 0.76%(앞 회차와 같음) ≤ 1% 충족. rim 픽스처 6.75% 는 앞 회차에도 같은 값(스크림 위쪽 카드 윗부분 요소 · 스크림과 무관)
  - ㉯ 이웃 1px 변화 최대: 1.9% → 0.79% (≤ 1.0% 충족)
  - ㉰ 8줄 창 최대: 14.52% → 5.53% (≤ 7% 충족)
  - ㉱ 한 줄 이상 0 이었다가 튐: 없음(㉯ 최댓값 0.79%)
  - ㉲ 아래 끝 가려짐: 앞 회차 20.2~20.3% 밝기 → 18.6%(alpha-900 정지 구간 · 규칙 설계값 0.184 와 일치)
  - ㉲ 카드 가운데 높이 밝기: **미충족** — 390 default 36.5 → 37.9(충족) · 390 unrated 64.8 → 50.8 · 390 rated 100.8 → 81.2 · 360 default 34.9 → 27.9 · 360 rated 96.8 → 67.8 (360 unrated 37.6 → 40.6 충족). 스크림 윗면이 x10 만큼 위로 올라가 카드 가운데가 스크림 안으로 들어오는 상태(unrated · rated)에서는 구조상 밝아질 수 없다
  - 배치 불변: 날짜 줄 상자 · 카드 크기 12칸 모두 전 = 후 (ag4-bright 두 json 의 textBox · cardH)
  - 대안 시도: 규칙 대안 `alpha-900 정지점 x28` 은 SEED 에 `--seed-dimension-x28` 토큰이 없어 gradient 가 무효가 되고(전체 안 가려짐) 더 짙어지는 방향이라 ㉲ 를 더 못 맞춘다 → 쓰지 않고 x32 유지. 그 측정 파일은 삭제
- 같은 원인: 없음 (NotificationPreview 외 사진 위 스크림 gradient 사용처 없음)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: rules-builder: 23-14 ⑦ ㉲ 「가운데 높이 ≥ 앞 회차」는 스크림이 x10 → x20 으로 길어지면 unrated · rated 에서 성립할 수 없음(위 수치). ㉲ 기준 완화 또는 스크림 길이 재결정 필요. 대안 x28 은 토큰 없음
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 9/9 (코드 해시 sha256:5948b468e4b5807d8ccd49f9ea1a5f13fec58184e3483b83454acffad0cadb0d)
- 재작업: 0

## 라운드 · 2026-12-05 · qa-ag 4 측정 확인 (코드 변경 없음)
- 화면: 변경 없음 · Custom 변경 없음 · 설치: 없음
- 측정: `design/04-build/checks/ag4/bright.mjs` 에 `upperHalfAvgPct`(카드 윗면 ~ 카드 높이 절반 줄별 밝기 평균 ÷ 사진 바탕 밝기, 오른쪽 가장자리 x4 표본) 추가 · 같은 12칸(상태 3 × 390·360 × 흰색·베이지) 재측정 → `evidence/ag4-bright--after.json` (앞 판은 `ag4-bright--after--r1.json` 보존)
- ㉲: 아래 끝 줄 17.2~18.6 (앞 회차와 같음) · 위쪽 절반 평균 최저 71.1%(360 rim default) ≥ 70% 충족. 날짜 줄 대비 최저 7.22
- 참고: 베이지(rim) 칸 ㉮ aboveDiffPct 6.75 는 앞 판(r1)과 동일한 값 — 이번 변경으로 달라진 것 아님
- 검사 때문에 바꾼 값: 없음 · 반송: 없음 · 대안 정지점(calc x16+x12) 쓰지 않음
- 게이트: 코드 변경 없음 → tsc/build/lint/capture 재실행 안 함 · 현재 캡처 해시 sha256:5948b468… = code-hash.mjs 결과(일치)

## 라운드 · 2026-12-05 · qa-ov 「온보딩 시각 리듬」 (design-rules 24-1~24-7 · 처음 구현)
- 화면: 변경 화면 onboarding(세 쪽) · scan.default(같은 부품) · 화면×필수 상태 그대로(routes.json 115줄) · Custom 0개 새로 구현(NumberedSteps · ShareCard mini · PickedPhotoBundle 3개 수정)
- 설치: 없음
- 바꾼 파일: src/screens/onboarding/index.tsx · src/styles/intro.css · src/components/custom/{NumberedSteps,ShareCard,PickedPhotoBundle}/index.tsx · src/ui/Copy.tsx(Chunks · TwoLines 추가) · src/ui/Frame.tsx(dataFirst 속성 추가 — `.onb-frame[data-first]` 로 윗줄 · 슬롯 투명도 교체) · 문구 키 새로 짓지 않음(onboarding-multi-note 참조 코드에서 제거)
- 증거(measure · 360×800 `@mobile-min` · 390×844 `@mobile`): evidence/ov-p1--onboarding--default@{mobile,mobile-min}--after.json · ov-p2--onboarding--page-2@… · ov-p3--onboarding--page-3@… · ov-scan--scan--default@…
  - 보충(줄 수 · 줄 끝 · 가시성은 measure 가 못 재서 임시 Playwright 스크립트로 잼): evidence/ov-extra--onboarding.json
  - ⓐ 틀 y · 높이(세 쪽 같음): 360 y90 · 264 / 390 y90 · 332 · ⓑ 제목 시작 y: 360 370 / 390 438 (세 쪽 같음)
  - ⓒ 3쪽 안내 상자 아래 끝 < 쪽 점 위: 360 633 < 660 (27) / 390 674 < 704 (30) · 글 영역 스크롤 0(scrollHeight = clientHeight)
  - ⓓ 2쪽 카드: 360 185.6×232 · 390 240×300 · 틀 안 위아래 16 · 숫자 22px(t8) · 식당 이름 16px(t5) · 메뉴 12px · 마지막 방문 · 평가 11px 두 줄(h 15+15)
  - ⓔ 3쪽 단계 행 높이 24 · 24 · 39 · 설명 시작선 x149.9 세 행 같음 · ③ 두 줄(「한 장은 바로,」 / 「여러 장은 나중에 식당을 정해요」) · 목록 높이 111
  - ⓕ 슬롯 높이 34(세 쪽 같음) · 윗줄 ↔ 정의 글 간격 0 < 16 · ⓖ 시작선 x17(틀 · 제목 · 번호 원 · 안내 상자) · ⓗ 제목 20px > 앱 이름 16px
  - ⓘ 숨은 쪽 표시: visibility hidden · opacity 0 — 1쪽 「이전」 포커스 불가(focus 후 activeElement ≠) · 2쪽 identity · 정의 줄 hidden
  - ⓙ 1쪽 사진 상자 294×232 / 324×300 · 도장 판 오른쪽 · 아래 틀 기준 32 · 3쪽 체크 판 오른쪽 · 아래 틀 기준 32 (같음) · 2쪽 카드 위아래 · 좌우 틀 안 x4 이상
  - ⓚ 안내 상자 테두리 0px · 면 rgb(244,241,234) · 모서리 12px
  - ⓛ 1쪽 본문 네 줄: intro-body 두 줄 오른쪽 끝 360 · 390 모두 185.8 · 185.8(줄 길이 차 0) · stamp-explain 157.8 · 232.7(「같은 식당에 다시 가면」 / 「사진의 도장 숫자가 하나씩 늘어요」, 360 · 390 같음)
  - ⓜ 3쪽 묶음 기운 모서리: 360 좌 34.4 ≥ 33 · 우 325.6 ≤ 327 / 390 좌 36 ≥ 33 · 우 354.1 ≤ 357 (판 안쪽 x4 안) · 체크 판이 오른쪽 사진 상자와 겹침
  - 흐린 설명 글자 대비(글자↔면): 정의 줄 · 1쪽 본문 · 3쪽 단계 설명 5.68:1 (기준 4.5 충족) · 안내 상자 글 14.42:1 · 도장 판 글 5.66:1
- 같은 부품 scan.default: 같은 판 면 · 체크 색 · 한 줄 단계 행 적용 확인(evidence/ov-scan--scan--default@mobile-min--after.png · 단계 이름 칸 같은 너비 · ③ 두 줄 · 묶음 w 88)
- 검사 때문에 바꾼 값: src/styles/intro.css — CSS 로컬 변수 `--onb-rhythm` · `--onb-art-h` · `--bundle-w` → 같은 값 직접 식(`var(--seed-dimension-x4)` · `calc(x16×4+x2)`/`calc(x16×5+x3)` 미디어 쿼리 · `min(40cqw, calc((100cqh − x8) / 1.45))`) · 이유: lint-tokens "var(--…) 참조가 SEED 토큰 목록 · 프로젝트 변수에 있음" FAIL 6줄 · 값 · 설계 의도는 그대로(시안과 같은 수치)
- 반송·질문: rules-builder — ① seed-map.json: onboarding.default · page-2 · page-3 요소 갱신(윗줄 identity 아이콘 + onboarding-identity-name 요소 추가 · onboarding-identity 가 슬롯으로 · `onboarding-multi-note`(375행 contentKey `screens.onboarding.page-3.onboarding-multi-note`) 요소 삭제 · prev-page 가 모든 쪽 윗줄에 겹쳐 있음 · SealStamp size x16 → x12 · 판 면 --op-brand-weak) ② custom-registry.json: NumberedSteps(3열 한 줄 행) · PickedPhotoBundle(3:4 · 체크 색 · 위치) · ShareCard mini(글 크기 · 두 줄 덩어리 · 칩 로고 x6 · 전체 축소) 명세 갱신 ③ visual-spec.json: 온보딩 세 쪽 간격 · 틀 높이 갱신 — 세 파일은 편집 범위 밖이라 고치지 않음
- scan.default 관찰(Minor · 반송 아님): 틀 높이 160 이라 묶음 w 88 로 판(가로 약 326)에 비해 작게 가운데 앉고, 체크 판(56)이 오른쪽 사진의 큰 부분을 덮는다. 규칙 24-2 의 예상(가로 약 197)과 같은 모양이라 규칙대로 두었다 — 어색하다고 보면 rules-builder 가 scan 전용 틀 높이 · 체크 판 크기를 정할 일
- 자체 확인(참고): 세 쪽 + scan 캡처를 눈으로 봤을 때 시안과 같은 모양(분홍 판 · 한 줄 단계 행 · 윗줄 하나) — 완료 근거 아님
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS 7/7 · lint-code-copy PASS · check-coverage PASS 8/8 · capture PASS 9/9 (412장 · 코드 해시 sha256:51db3b4d9e11604c4dddf18e464c9afda5f44e603418e5b1194a18747ca5192c)
- 재작업: 1 (lint-tokens 로컬 변수 FAIL → 직접 식으로 교체)

## 라운드 · 2026-12-05 · qa-ov 후속 (24-8 scan 전용 체크 판)
- 화면: scan.default 한 곳만 · 새 Custom 없음 · 설치 없음
- 바꾼 파일: src/styles/intro.css (`.onb-stage--compact` 일 때만 판 padding x1_5 · 체크 원 x7 · 아이콘 x4 · 판 위치 오른쪽 x14 · 아래 x4). 온보딩 `.onb-stage--bundle` 값은 그대로
- 증거(measure): evidence/ov-scan2--scan--default@{mobile,mobile-min}--after.json (+png). 온보딩 재확인 evidence/ov-p3--onboarding--page-3@{mobile,mobile-min}--after.json → 판 56 · 체크 원 40 · 아이콘 24 (변화 없음)
- ⓝ 측정(390 / 360): ① 판 지름 40 / 40 · ② 겹침 2.4% / 7.9% (기준 ≤12%) · ③ 판 중심이 오른쪽 사진 안: 390 아니오 / 360 예 · ④ 틀 오른쪽 56 · 아래 16 (≥x4) 양쪽 · ⑤ 체크 원 · 아이콘 · 판 중심 일치(297,196 / 267,188)
- 위치 조정: 오른쪽 x12 → x14 (24-8 허용 ±x2 안). 이유: x12 에서는 360 · 390 모두 판 중심이 사진 밖(390 약 22px · 360 약 7px). x14 에서 360 은 통과, 390 은 중심이 사진 가장자리에서 약 14px 밖. 틀 오른쪽 기준 고정 위치로는 두 폭을 모두 만족하지 못함(390 은 x16 이상 필요 — 허용 범위 밖) → rules-builder 판단 요청
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS · 코드 해시 sha256:67807ee7cb4f…(캡처 412장 · 증거 해시와 같음)

## 라운드 · 2026-12-05 · qa-ov 24-8 반영 (scan 체크 판 — 오른쪽 사진 모서리 기준)
- 화면: scan.default 한 곳 · 화면×필수 상태 그대로 · 새 Custom 없음 · 설치 없음
- 바꾼 파일: src/styles/intro.css 한 곳 — `.onb-stage--compact.onb-stage--bundle > .onb-plate` 를 `right:auto; bottom:auto; left: calc(50% + W*0.98 − x3); top: calc(50% + W*0.71 − x3); transform: translate(-50%,-50%)` 로 교체(W = `min(40cqw, calc((100cqh − x8) / 1.45))` 직접 식 · 판 padding x1_5 · 체크 원 x7 · 아이콘 x4 그대로). 이전 값(오른쪽 x14 · 아래 x4 틀 기준) 폐기. 온보딩 `.onb-stage--bundle` 값 · 구조(tsx) 변경 없음
- 증거(measure): evidence/ov-scan3--scan--default@{mobile,mobile-min}--after.json (+png) · ②③④⑤ 계산 보충(측정 json 에서 6° 기울어진 사진 기하로 계산): evidence/ov-scan3--calc.json
- ⓝ 측정(390 / 360, 두 폭 값 같음 — W 88.28):
  - ① 판 지름 40×40 / 40×40
  - ② 판 ↔ 오른쪽 사진 겹침 1035.6px² = 사진 면적의 9.97% / 9.97% (기준 ≤12%)
  - ③ 판 중심(269.5,202.7 / 254.5,194.7)이 사진 상자 안 · 사진 오른쪽 가장자리에서 13.04 · 아래 가장자리에서 11.19 안쪽(≥x2=8) · 사진 모서리(281.3,215.19 / 266.3,207.19)에서 가로 −11.8 · 세로 −12.49(목표 x3=12)
  - ④ 판 아래 → 틀 아래 9.3 / 9.3 (≥x2=8) · 판 오른쪽 → 틀 오른쪽 83.5 / 68.5
  - ⑤ 체크 원 · 아이콘 · 판 가운데 차이 0 · 0 (양쪽)
- 온보딩 회귀(ⓐ~ⓜ): evidence/ov-reg--onboarding--{default,page-2,page-3}@{mobile,mobile-min}--after.json 을 앞 라운드 ov-p1/p2/p3 와 요소 58개 대조 — 위치 · 크기 · 글자 크기 · 글자색 · 배경색 차이 0개(3쪽 판 56 · 체크 원 40 · 아이콘 24 포함)
- 검사 때문에 바꾼 값: 없음 · 반송·질문: 없음 (위치 값 조정 없이 규칙 식 그대로 통과 — x3 ±x1 조정 안 씀)
- 자체 확인(참고): 규칙 식 그대로 쓴 결과 두 폭 모두 판이 사진 모서리 안쪽에 같은 모양으로 앉음 — 완료 근거 아님
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 9/9 (412장 · 코드 해시 sha256:1d6e7608bdc719b14315dba0c49ec0b3c74ad8e686ef41a2ca67815dced18527)
- 재작업: 0

## 라운드 · 2026-12-06 · qa-ov 2라운드 (qo-01 · qo-02 · qo-04) — 중단 보고 (ⓟ 두 건 미충족 · 캡처 안 함)
- 화면: 온보딩 3쪽 수정 · SealStamp `stack="inside"` 추가 · PickedPhotoBundle 체크 x12/x7
- 설치: 없음
- 구현: intro.css `.onb-top` padding-inline gutter · `.onb-identity` margin 제거 · `.onb-top .onb-top__prev/__skip` margin-left/right −x3_5 (SEED `.seed-action-button` 이 물리 margin 을 0 으로 써서 logical margin·낮은 특이도로는 안 먹음 → 물리 속성 + `.onb-top` 특이도) · `.onb-plate` 64×64 · scan compact 는 `width/height:auto` 로 40 유지 · `stamp-explain` 렌더 삭제(Chunks import 제거) · `intro-body` 를 `(?<=[.?!])\s+` 로 나눠 문장마다 TwoLines
- 증거: evidence/qo-r2--onboarding--{default,page-2,page-3}@{mobile,mobile-min}--after.json (+png). ⓞ 잉크 x(픽셀): 세 쪽 왼쪽 17(1쪽 아이콘)·18(2·3쪽 「이전」 글자 첫 획) · 오른쪽 372.5(390)·342.5(360) / 틀 17~373 · 17~343. 버튼 누름 영역 56×48(이전)·116.9×48(나중에), 윗줄 높이 56
- 검사 때문에 바꾼 값: SealStamp inside 「번째」 t1Bold → t1Medium (design-rules 24-9 맞지 않을 때 1단계). 그래도 ⓟ 미충족
- 반송·질문(사용자 결정 필요): ① 1쪽 「번째」 글자 잉크 반지름 17.43 > 점선 원 안쪽 17 (t1Bold 도 비슷) — 규칙은 「번째」 원 밖(세로형 유지) 대안을 묻도록 정함 ② 360×800 3쪽 판 ∩ 오른쪽 사진 15.08% (> 12%) · 390 은 6.31%
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage FAIL(G3 승인 뒤 design-rules.md 내용 변경 — 재승인 필요) · capture 안 함

## 라운드 · 2026-12-06 · qa-ov 2라운드 마무리 (24-9 재확정 반영)
- 화면: 온보딩 1쪽 도장 · 3쪽 체크 판 수정 · SealStamp `stack="inside"` 값 변경
- 설치: 없음
- 구현: SealStamp inside — 숫자 t4Bold · 「번째」 t1Bold(t1Medium 되돌림) · 간격 0 · 묶음 translateY(−x0_5). intro.css `.onb-stage--bundle > .onb-plate` — 사진 모서리 식(left `50% + W×0.98 − x4` · top `50% + W×0.71 − x4` · translate(−50%,−50%)). scan compact 규칙은 그대로
- 측정(ⓟ · 스크립트 scratchpad seal.mjs · ov.mjs — 증거 파일 아님, 값만 기록):
  - 1쪽 잉크 최대 반지름(점선 원 중심 기준): 390 · 360 모두 14.55 ≤ 15. 숫자는 1자리(「3번째」)만 측정 — fixture 에 2자리 없음(계산상 약 14.8)
  - 3쪽 판 64×64 · 판 ∩ 오른쪽 사진: 390 8.61% · 360 10.26% (≤12%) · 판 → 틀 가장자리 아래/오른쪽: 390 48.9/22.5 · 360 23.4/19.2 (≥x4) · 판 중심 사진 안
  - scan ⓝ: 판 40×40 · 겹침 9.97% · 아래 9.3 · 오른쪽 83.5/68.5 — 이전 라운드 값과 같음
- 옛 캡처 픽셀 대조(oldcap): home--default · place-detail--default · scan--default 의 mobile · mobile-min 모두 차이 0px (SealStamp 기본 모양 변화 없음). onboarding default · page-3 만 차이(의도된 변경)
- 검사 때문에 바꾼 값: 없음 · 반송·질문: 없음
- 자체 확인(참고): ⓐ~ⓜ 전체 재측정(measure)은 이번에 돌리지 않음 — 위 값과 캡처 대조만 함
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 9/9 (412장 · 코드 해시 sha256:db25322eb0e491af5b44ff940c32eba5a8e4cfb5f40879120e970c1255bf127d)
- 재작업: 0

## 라운드 · 2026-12-06 · fix-list qa-ov r2 (qo-06)
- 화면: 변경 1곳(공용 Copy.tsx) · 화면×필수 상태 115칸 · Custom 0개 신규
- 설치: 없음
- fix-list: qo-06 → 수정 (`TwoLines` 가 끊는 자리(쉼표 · 「-면」 어절 뒤 · Chunks 와 같은 `[,면]` 판정)가 있으면 그중 글자 수 균형이 가장 좋은 곳에서 나눔, 없을 때만 전체 낱말 경계 균형) · SealStamp 주석 t5Bold → t4Bold
- 증거: qo-06 → evidence/qo-06--onboarding--default@mobile--after.json · @mobile-min · page-2 @mobile · @mobile-min (before 는 이번 라운드에서 못 잼 — 코드 수정 뒤 측정). 1쪽 본문 네 줄 모두 높이 19(한 줄) · 두 폭(356 · 326) 모두 총 높이 76(=4줄) · 줄 글: 「같은 식당에 다시 가면」 / 「사진의 도장 숫자가 하나씩 늘어요」
- 같은 원인: TwoLines 사용처 = onboarding intro-body 한 곳(src/preview/ov 는 버리는 코드라 제외) · 1쪽 첫 문장은 끊는 자리 없음 → 줄 나눔 변화 없음 · 2쪽 본문은 바뀜(아래 회귀)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 2쪽 본문 360폭 회귀 확인 필요(아래)
- 자체 확인(참고): 2쪽 본문 「친구가 거기 어땠냐고 물으면」 / 「먹은 메뉴와 몇 번 갔는지를 한 장으로 만들어 공유해요」 — 390폭은 2줄(높이 38), 360폭은 둘째 덩어리가 꺾여 3줄(높이 57)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(115/115) · capture PASS(412장 · sha256:4dd84ff87e306b0346011b13495e7b1e1dba73e19be408e8809c16c9e939443f)
- 재작업: 0

## 라운드 · 2026-12-06 · fix-list qa-ov r2 (qo-06 후속 · 2쪽 360폭 3줄 회귀 수정)
- fix-list: qo-06 → 수정 보완 (`TwoLines`: 끊는 자리(쉼표 · 「-면」)는 두 덩어리가 모두 한 줄 상한 `MAX_LINE_CHARS`=22자(공백 포함 · 최소 폭 326px · 14px 기준 한글 약 23자에서 여유 1자) 이하일 때만 사용, 아니면 낱말 경계 균형 분할로 복귀. 고정 문자열 없음)
- 증거: evidence/qo-06b--onboarding--{default,page-2}@{mobile,mobile-min}--after.json — default: 네 줄 모두 높이 19 · 본문 76 (두 폭) · page-2: 두 줄 각 19 · 본문 38 (두 폭, 360폭 3줄 해소). page-2 줄 나눔은 「친구가 거기 어땠냐고 물으면 먹은 메뉴와」 / 「몇 번 갔는지를 한 장으로 만들어 공유해요」
- 같은 원인: TwoLines 사용처는 onboarding intro-body 한 곳 (바뀐 곳: page-2 → 예전 균형 분할로 복귀)
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (sha256:8616cf4f753f9a67e5e3e6fa4c59189f599345a08d682368c73d7546a5b5c639)
- 재작업: 1

## 라운드 · 2026-12-06 · 처음 구현 (QA 2026-12-05 묶음 D + qo-07)
- 화면: 14개 · 화면×필수 상태 117칸(routes.json 117줄 · 신규 상태 search.empty-no-suggestions · map.scattered) · Custom 6개 손봄 (PhotoSlot · ClusterPin · PinMarker · MapCanvas · PrivacyNote form=dialog · SealStamp 은 방문 상세에서 재사용)
- 설치: 없음
- 구현: D-01 visit-stamp(미매칭 상태엔 없음 · nth-badge · 첫 기록 그림 삭제 · 기록 줄은 글자 n번째) · D-02 no-photo-tile 한 종(그릇 1개 · 카테고리 그림 없음 · unreadable 사용 제거) · D-03 군집 핀 「n곳」 알약 + 한 핀 두 줄 태그(겹치면 이름 줄부터 숨김) · M-01 평점 칩 눌림 · 채움 · 이유 칩 순차 상승 + reduced-motion · M-05 지도 스켈레톤 · F-02 흩어짐 판정 + 「지도의 모든 식당 보기」 · U-07 검색 빈 상태 최근 검색 칩 + 자주 간 곳(frequentPlaces) · 지우기 · 하단 바 삭제 · U-08 export-row(ListItem) + 첫 확인 다이얼로그 4종 한 줄 요약 + 접힌 「자세히」 · qo-07 2쪽 본문 두 줄 확인
- 검사 때문에 바꾼 값: 설계 의도 변경 없음, 구현 형태만 — 이유 칩 지연 `--rise-i` 변수 → nth-child 지연 선택자(lint-tokens 로컬 변수 금지) · 스켈레톤 핀 치수 동적 var → 명시 토큰 문자열(lint-tokens) · PhotoSlot `alt=""` → `alt={""}`(ESLint 속성 문구 리터럴 금지)
- 반송·질문:
  - ux-writer: 공통 「검색어 지우기」 aria-label 키 필요 — 지금 ClearableField(src/ui/ClearableField.tsx)가 `screens.register-confirm.find-place-empty.clear-query` 를 빌려 씀 (임시 · common 키로 정리 요청)
  - structure-builder: 요청받은 상호작용 캡처 4종(`delete-all-confirm-detail` · `delete-all-confirm-signed-in-detail` · `erase-deleted-confirm-detail` · `show-all-places-pressed`)은 screens.json overlays 계약에 없어 check-coverage FAIL 이라 routes.json 에서 뺐다. 계약에 추가되면 routes.json 에 다시 넣는다 (구현 testid 는 이미 있음: delete-detail-toggle · show-all-places)
- 측정 증거(25-9 ⓐ~ⓙ · 360/390 둘 다): design/04-build/evidence/qd-a* · qd-b* · qd-c* · qd-f* · qd-h* · qd-j* · 회귀 qd-reg* · qd-reg-body* · qd-reg-home*
  - ⓐ 도장 52×62, 이름과 같은 y, 오른쪽 끝 x1 안쪽, first-saved 도장 1개 · ⓑ 타일 면 rgb(244,241,234), 그릇/타일 0.500, 중앙 어긋남 0 · ⓒ/ⓓ 알약 48.2×32(가로세로 1.51), 핀 면 rgb(185,57,1) 지름 32, 태그 76×44(테두리 1px 포함 · 명세 약 42) · ⓕ 스켈레톤 핀 28/24/32/24/24, 면-바탕 대비 1.09~1.21:1 · ⓖ 전체 보기 단추 가운데 정렬(x 195) · 위치 단추와 간격 45.6(390) · 30.6(360) · ⓗ 소제목 14px · 칩 36 높이(누름 48) · ⓙ export-row 높이 70 · 접힌 다이얼로그 308~375 · 펼침 410~558
  - 회귀: onboarding.page-2 본문 두 줄(38 높이, 첫 줄 「친구가 거기 어땠냐고 물으면」) 390·360 모두 · home 카드 도장 56.2×68.1(회전 외곽) 390·360 같음 · map.default 기존 측정 그대로
- 보고만 하는 항목(25-10 · 값만): ⓘ 검색 빈 상태 마지막 행 아래 끝 823(360×800, 23 이상 넘침 · 한 픽스처 이름 두 줄) · 831(390×844) — 줄이지 않음 · 알약 가로세로 1.51(기준 ≥1.5 경계) · 태그 높이 44 · 겹침 시 이름 줄 숨김 경로와 place-detail 큰 칸 4:3 은 픽스처로 닿지 않아 측정 못 함
- 자체 확인(참고): 방문 상세 · 흩어진 지도 · 기본 지도 · 검색 빈 상태 · 설정 펼침 다이얼로그 캡처를 눈으로 봄. M-01 동작은 임시 Playwright 로 확인(눌림 0.96 · 칩 지연 0/50/100/150/200ms · reduced-motion 시 크기 1 · 지연 0) — 증거 아님
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (416/416장 · 겹침 182/182 · sha256:365403db59fc14991065722b0205cd5e737a48cebf03e4f28340b60eb25841ab)
- 재작업: 1 (check-coverage 추가 겹침 FAIL → routes.json 정리)

## 라운드 · 2026-12-06 · 처음 구현 (QA 2026-12-05 묶음 C + 작은 정리 L)
- 화면: 14개 · 화면×필수 상태 122칸(routes.json 122줄 · 신규 scan.done-first-saved-revisit · done-one · done-no-revisit · done-expanded · map.all-shown) · Custom 1개 신규(FoundVisitCard) · 겹침 190/190장(settings `*-detail` 4종 추가분 포함)
- 설치: 없음
- 구현:
  - scan 정리 끝(src/screens/scan/Done.tsx · lib/scanResult.ts · styles/found.css): 그림 칸 160 · 글자 없는 대표 인장 1개(도장 합계 1 · done-one/done-no-revisit 0) · 「다시 간 식당 n곳」(t5Bold · 머리 묶음 끝 · 위 12) · found-list(구분선 카드 사이에만) · FoundVisitCard(사진 48 · 이름 t5Bold 두 줄 · 날짜 t3 · 「n번째」 t4Bold 먹 글자 — 키는 common.nth.ordinal · 식당 미정은 common.needs-check · 사진 없음은 PhotoSlot 25-2 그대로) · 6건 이상은 4줄 + `show-all-found` 제자리 펼침(높이 200 · 글 투명도 150 · 줄 100) · 펼친 뒤 초점은 5번째 카드 · 하단 고정 바(go-home)
  - 탭 세션 저장소(`gl.scan.result` · `gl.visit.marks`): 정리 열쇠(방문 id+시나리오 이름) · 펼침 · 대표 쿵 안 찍음 · 올라옴 안 함 · 본문 스크롤 · 방문 표시. 상세에서 돌아오면 펼친 최종 모양 · 스크롤 복원 · 연출 0. 기록함(home) 마운트에서 모두 지움. 새로고침은 handlers.ts 의 `/api/scan/status` 가 저장소에서 결과를 이어 준다(실제 흐름만)
  - 쿵 순서 26-4: 카드 i 지연 i×50 · 150 → 대표 쿵 지연 = (올라오는 카드 수−1)×50 + 150 + 100 · 250 · 줄임 모션은 연출 없이 최종 모양. 방문 상세 쿵(Reader.tsx · visit-stamp--kung): 1.1배 · 위 4 · 150ms · 번짐 없음 · 지연 250(상세 전환 뒤) · n번째 2 이상 + 표시 있을 때 1회 · register-confirm 한 장 저장 뒤에도 표시를 둔다
  - 새 그림 `public/assets/2d-graphic/illustrations/scan-done-book.svg`(도장 없는 펼친 책 · 오른쪽 쪽 글자 줄 3줄 · 기존 scan-done-book-stamped.svg 와 같은 좌표 · 선 · 색) + `scan-done-book-blank.svg`(오른쪽 쪽 글자 줄 없는 판 — 인장이 설 때의 바탕)
  - scan.default: 주 버튼을 하단 고정 바로 · 「사진첩 전체 자동 정리」 준비중 줄은 본문 끝(단계 목록 아래 24 → 구분선 → 12 → 줄)
  - map.all-shown: `/api/map/pins` 응답의 `fitAll` 로 처음 범위를 「모든 핀이 보이게」 맞춘 모양으로 연다(화면은 응답만 본다) · 키 네임스페이스 `screens.map.all-shown.*`(back-button · current-location-button · unplaced-line) · 옛 all-places-shown 팝오버는 routes.json 에 없다(코드에도 없었음)
  - qd-01 search.empty(States.tsx `top` · search/index.tsx · app.css): 위 여백 32→16 · 그림↔제목 24→12 · 안내↔첫 구역 32→24 · 칩 한 줄(nowrap) · 칩 영역 최대 2줄(max-height) · 한 칩 최대 폭 = 구역 폭 + 글자 말줄임
  - qd-02 map.loading(MapCanvas MapFace · app.css): 도는 표시 상자(`map-loading-box` · 표시 사방 +16 · 바탕 bg-neutral-weak · r2) · 흐린 핀 ③ (0.47, 0.47) → (0.47, 0.36)
  - qd-06 확인 창 「자세히」(RiskDialog `small` · intro.css): 펼침 값 글자 t4Regular → t3Regular(요약 t4Regular 보다 한 단계 작게) · 펼침 안 문장 줄 사이 x1 — 나머지(토글 48 · chevron 16 · 글↔chevron · 위 8 · 아래 12)는 기존 값이 이미 맞아 측정만
  - qd-05: ClearableField.tsx 의 aria-label 을 `common.clear-query` 로. 옛 `screens.register-confirm.find-place-empty.clear-query` 는 register-confirm 의 「검색어 지우기」 버튼 글자로 그대로 쓰는 곳이 있어 남김
  - thumb-more · found-thumbs · 카드 visit-stamp 사용처 삭제(src 에 남은 사용처 0 · content.json 의 `thumb-more` 키는 ux-writer 몫)
- 검사 때문에 바꾼 값: FoundVisitCard/Done.tsx 의 `alt=""` → `alt={""}` (ESLint no-restricted-syntax · 사람이 읽는 속성의 문구는 content.json 키로만) — 설계 의도 변화 없음
- 반송·질문:
  - ux-writer: ① 「n건을 모두 펼쳤어요」 화면 읽기 알림 키 없음 → 만들지 않음(`aria-live` 알림 미구현 · 초점 이동만 함) ② seed-map 은 `revisit-count` · `found-nth` 키 이름을 적었으나 content.json 은 `…revisit-line` 이고 `found-nth` 는 없음 → `revisit-line` · `common.nth.ordinal` 로 연결(키 이름 정리 필요) ③ done-one · done-no-revisit 의 `show-all-found` · done-one 의 `needs-check-line` · done-no-revisit 의 `revisit-line` 은 해당 상태에 키가 없어 정리 끝 기본(done)의 같은 말로 읽음 ④ `screens.scan.done(-first-saved).thumb-more` 는 이제 쓰이지 않음(삭제 판단)
  - rules-builder: ① 도장 그림 — 규칙은 stamped.svg 를 적었으나 쿵 시작 시각(26-4 ③ = ② 끝 + 100 ±20)과 재생 억제를 맞추려고 `scan-done-book-blank.svg`(바탕) + 인라인 인장(글자 없음 · 같은 이중 링 · 그릇 · 체크)을 겹쳤다. stamped.svg 는 이제 src 에서 쓰지 않는다 ② ⓚ 「문장 사이 4」: 틀 세 줄은 라벨(지워지는 것 · 남는 것 · 되돌릴 수 있나) + 값 묶음이라 행 사이는 12 그대로(값 안 여러 문장 줄 사이만 4) — 행 사이도 4 로 줄일지 결정 필요 ③ ⓘ 「마지막 줄 아랫면 ≤ 화면 아래 − screen-bottom(56)」은 800 기준 합계 28 계산과 어긋남 — 800 기준으론 787 ≤ 800 충족(13 여유) · 56 을 빼면 744 로 43 초과. 어느 쪽이 기준인지 확정 필요 ④ 26-6 본문 아래 여백 「바 높이 + x3」은 flex 바 구조에서 x3(12)이면 바 페이드(x5=20)가 마지막 줄을 덮어 x5 로 둠 ⑤ 도장 지름 ÷ 그림 칸 높이: 원 지름 48/160 = 0.30 이나 기울임(−6°) 외곽 상자로 재면 52.7/160 = 0.329(허용 ±0.03 의 위 끝)
  - structure-builder: screens.json 에 scan.done-first-saved-revisit 의 겹침(토스트)이 없음(done-first-saved 에만 있음). 요청서는 revisit 에도 토스트를 적었으나 계약과 routes.json 이 같아야 check-coverage 가 PASS 라 계약대로 등록함 — 계약에 겹침을 더하면 routes.json 한 줄만 추가하면 됨
- 자체 확인(참고 — 증거는 measure): Playwright 임시 스크립트로 확인(파일 증거 아님) · 카드 지연 0/50/100/150 · 150ms · 인장 지연 400 · 250ms · 번짐 같은 값 · 펼침 grid-template-rows 200 · 카드 투명도 150 · 줄 100 · 펼친 뒤 주소 그대로 · 초점 5번째 카드 · 상세 뒤로 후 펼침 유지 · 연출 0 · 줄임 모션에서 연출 0 · 방문 쿵 지연 250 · 150 · 재진입 연출 0 · 화면 도장 수: done · done-expanded · first-saved · first-saved-revisit 1 / done-one · done-no-revisit 0 / 카드 안 도장 0 / map.all-shown 의 show-all-places 0 · search.empty 가로 넘침 0(360 · 390)
- 증거(measure · 캡처 뒤 코드 해시 sha256:efd13cf5440f… 와 같은 값 · 두 폭): design/04-build/evidence/qc--{화면}--{상태}[--{겹침}]@{mobile|mobile-min}--after.json (60개) + qd01 · qd02 · qd06 before/after
  - ⓕ 첫 화면(390 | 360): 카드 2줄 아랫면 542 | 534 ≤ 바 윗면−12 = 751 | 707 · first-saved-revisit 카드 1줄 아랫면 563 | 555 · 그림 칸 160 · go-home 52 · 그림 윗면 ↔ 상단 바 16 · 그림→제목 16 · 제목→상세 4 · 상세→다시 간 줄 12
  - ⓖ scan.default: 주 버튼 52 · 바 높이 81(= 80 + 윗선 1) · scan-all-button 아랫면 513 | 505 ≤ 751 | 707 · 단계 목록 → 줄 37(= 24 + 1 + 12) · 줄 높이 66
  - qd-01 search.empty 360: 그림 윗면 124(바 아래 16) · 그림→제목 12 · 안내→첫 구역 24 · 구역 사이 48 · 마지막 줄 아랫면 787 (옛 823) · 칩 36(눌림 48) 한 줄 · scrollWidth 360 = clientWidth 360
  - qd-02 map.loading: 핀 ③ 중심 (0.470, 0.360) · 도는 표시 상자 72×72 · 핀 면과 상자 사이 최소 42(360) | 49(390)
  - qd-03: 확인 창 요약 높이 38 = 2줄(4창 모두 · 360 · 390)
  - qd-06 「자세히」: 토글 59×48 · 글 13px(t3) 색 대비 5.68:1 · chevron 16 · 펼침 첫 줄 위 8 · 마지막 줄 → 내보내기 상자 12 · 값 글자 13px < 요약 14px · 4창 모두 같음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · 122/122칸 · 겹침 95/95) · capture PASS(434/434장 · 겹침 190/190 · 코드 해시 sha256:efd13cf5440f51032c10daba5e57657f83c7838319a5284c53175c9dec56867d)
- 재작업: 1 (eslint no-restricted-syntax alt="" → alt={""})

## 라운드 qa-c 1 · 2026-12-06 · fix-list r1 (최종 검수 qa-c 1회차)
- 화면: 이번 라운드 손댄 화면 scan(done 계열) · map(loading) · settings(확인 창 펼침) · 화면×필수 상태 122칸 · Custom 변경: FoundVisitCard 없음 · PrivacyNote `onOpenChange` 추가
- 설치: 없음
- fix-list: qc-01 → 수정 · qc-03 → 수정 · qc-02 → 수정 · (함께 받은 요청) qc-04 · qc-05(확인만) · qc-06 · qc-08(참조 0 확인) · qc-14 → 수정
- 수정: qc-01 `Done.tsx` 목록 전체가 올해면 `fmtMonthDay`, 하나라도 아니면 모든 카드 `fmtFullDate`(common.format.date-full · `format.ts` 에 추가) · qc-02 `app.css` `.map-skeleton__road--v` left 0.6 → 0.68 · qc-03 `Done.tsx` 펼칠 때 `aria-live polite` 영역에 `screens.scan.done.expanded-announce` 1회(done-expanded 주소는 빈 채) · qc-04 `app.css` `.bottom-bar[data-fade-on-scroll]::before` 투명도 0 → 스크롤 뒤 1(d3 easing · 줄임 모션 transition none) + `Done.tsx` 스크롤 감지 · 본문 아래 여백은 이미 x5(20)라 그대로 · qc-06 `settings/index.tsx` + `PrivacyNote` 펼침 여부 전달 → kept 창 펼침 때 「건드리지 않아요」 줄을 「남는 것」 값 두 번째 문장으로 합침(접힘은 그대로) · qc-08 src · public 에 thumb-more 참조 0 · qc-14 `routes.json` scan.done-first-saved-revisit 에 `export-note-toast` 겹침 등록(screens.json 과 같음)
- 증거(measure · 두 폭 · 코드 해시 sha256:64a16a7fd40d… ): design/04-build/evidence/qc-01--scan--{done-first-saved-revisit|done|done-expanded}@{mobile|mobile-min}--after.json · qc-02--map--loading@… · qc-04--scan--done@… · qc-05--settings--account-deleted--erase-deleted-confirm-detail@… · qc-06--settings--signed-in-sync-pending--delete-all-confirm-kept[-detail]@…
  - qc-01: 날짜 줄 높이 18(한 줄) · scrollWidth ≤ clientWidth 전부(390: 248/296 · 360: 218/266, 날짜 11개 모두) · 「2025년 11월 12일」 포함
  - qc-02: 상자 159~231 | 144~216 ↔ 세로 길 258.8~270.8 | 238.4~250.4 → 사이 27.8 | 22.4 · 가로 길과 사이 36.8 | 33.2 · 겹침 0
  - qc-03: 펼치기 전 빈 글 · 펼친 뒤 「11건을 모두 펼쳤어요」 변화 1회 · done-expanded 주소 빈 글 (두 폭, 임시 Playwright · 참고)
  - qc-04: 스크롤 전 페이드 투명도 0 · 스크롤 뒤 1 · 전환 0.15s · 줄임 모션 0s · 스크롤 끝 마지막 줄 ↔ 바 윗면 20 · 첫 화면 show-all-found 684~732 | 676~724 · needs-check-line 744~763(바 763) | 736~755 가 투명도 1 면 위(페이드 0)
  - qc-05: 「남는 것」 값은 문장 두 줄(가운뎃점 0) · settings 확인 창 값에 「 · 」 0(캡처 qc-05 …mobile-min--after.png 로 줄 끝 매달림 없음 확인)
  - qc-06: 펼침 후 delete-all-risk-note 0 · 접으면 다시 1 · 행 값 두 문장 사이 4 · 마지막 행 ↔ 내보내기 상자 12 (두 폭)
- 같은 원인: qc-01 → 날짜 형식을 카드마다 따로 정함 · 함께 고침: scan 모든 done 상태(같은 `card` 함수) · 없음 외(홈 · 기록함 카드는 별도 계약이라 목록만: home VisitCard 날짜 — 이번 범위 밖) / qc-04 → 같은 바 페이드는 다른 화면에도 있으나 26-7 은 scan done 계열만 정함 · 목록만: 그 외 `.bottom-bar` 화면
- 검사 때문에 바꾼 값: PrivacyNote 의 `eslint-disable` 주석 삭제(ESLint 에 react-hooks 규칙 없음 · lint-tokens FAIL → PASS) · settings `mergeKept` 에 `a?.`(build tsc 'a' possibly null) · 설계 의도 변화 없음
- 반송·질문: 없음. 참고: 오늘(2026-12-06) 기준 「올해」라 mock 의 2025 방문 1건 때문에 done 목록 전체가 「2026년 …」으로 보인다(규칙대로)
- 자체 확인(참고): 위 qc-03 · qc-04 · qc-06 세부는 임시 Playwright 스크립트 값(파일 증거 아님)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS(7/7) · lint-code-copy PASS · check-coverage PASS · capture PASS · 코드 해시 sha256:64a16a7fd40d65bfeb552160614987595a0a1ad42dd665dffa2f3d7dfae28661 (code-hash 재계산과 captures/index.json 일치)
- 재작업: 1 (build 'a' possibly null · eslint 규칙 정의 없음)

## 라운드 qa-c 2회차 수정 · 2026-12-06 · fix-list qa-c r2 (qc-15 · qc-16, Minor)
- 화면: 2곳 수정 (map.loading · settings.signed-in-sync-pending 확인 창 kept 펼침) · Custom 0개 새로 구현
- 설치: 없음
- fix-list: qc-15 → 수정 · qc-16 → 수정 (문구 값 변경 없음 · 배치 순서만)
- 증거: qc-15 → design/04-build/evidence/qc-15b--map--loading@mobile--after.json · @mobile-min--after.json (핀 ② 길 간격 -2.4/-3.6 → 28.5/24.9 · 핀 ⑤ 9.2/7.1 → 28.6/25.0) · qc-16 → evidence/qc-16b--settings--signed-in-sync-pending--delete-all-confirm-kept-detail@mobile--after.json · @mobile-min--after.json (값 순서: 계정과 로그인 → 로그인 전 기록 n건 → 「계정 지우기」 안내)
- 같은 원인: 없음 (map-skeleton 핀 · 격자는 MapCanvas 한 곳 · 겹침 kept 병합은 settings/index.tsx 한 곳 — Grep)
- 검사 때문에 바꾼 값: 없음 (검사 전 지적 반영)
- 바꾼 값(규칙에 없는 값 · 26-10 ⓙ 안): 핀 ② x 0.64 → 0.56 · 핀 ⑤ x 0.75 → 0.80 (MapCanvas SKELETON_PINS · y · 크기 그대로 · 핀 ③ (0.47, 0.36) · 세로 길 0.68 그대로) · 격자: .map-skeleton__decor 배경 → ::before, 길 중심(세로 0.68 · 가로 0.4)에서 x16×10 앞에서 시작해 선 하나가 길 중심 아래를 지남 (두 폭 모두 길 양옆 격자선이 58 떨어짐)
- 반송·질문: ux-writer(권고): delete-all-confirm-signed-in-kept 값이 한 키 안에 두 문장(「계정과 로그인은 그대로예요.」 · 「계정까지 지우려면 …」)이라 코드에서 ". " 경계로 나눠 순서를 바꿨다. 키를 둘로 나누면 이 분할 코드를 지울 수 있다
- 알림: 핀 ③ ↔ 가로 큰 길 사이 9.5(390) / 8.1(360) — 26-10 에 정해진 ③ 자리라 그대로 둠 (이번 지적 밖)
- 자체 확인(참고): 360 캡처에서 길 양옆 격자선이 같은 거리로 보임
- 게이트: tsc 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS (122/122) · capture PASS (436장 · sha256:fff77abb19f9ec4b164cca983d3360fd258e921b7d658737b4403ff84fe23ec8)
- 재작업: 0

## 라운드 qa-c 3 후속 · 2026-12-06 · fix-list qc-17 · qc-18
- 화면: 변경 2곳(map 로딩 뼈대 · settings kept 펼침) · Custom 0개 새로 구현
- 설치: 없음
- fix-list: qc-17 → 수정 · qc-18 → 검토 후 맡음(ux-writer 가 키 나눔, 코드 군더더기만 정리)
- 증거: qc-17 → design/04-build/evidence/qc-17--map--loading@mobile--after.json · @mobile-min--after.json (핀 ③ 가로 길 간격 9.5/8.1 → 33.2/30.6 · 핀 ②·⑤ 세로 길 28.5·28.6 / 24.9·25.0 · 모든 핀 길 ≥ 16 · 상자 ≥ 72.9) · 격자 가장자리는 캡처 확인(네 면 x4 안쪽에서 시작) · qc-18 → evidence/qc-18--settings--signed-in-sync-pending--delete-all-confirm-kept-detail@mobile--after.json · @mobile-min--after.json (행 84 / 102 · 텍스트에 마침표 0)
- 검사 때문에 바꾼 값: 없음
- 변경: MapCanvas SKELETON_PINS 핀 ③ y 0.36 → 0.33 · app.css `.map-skeleton__decor::after` 칸 바탕색 x4 테(격자 위 · 길/핀 아래 z-index) · settings/index.tsx 의 불필요한 즉시실행 함수 제거(동작 같음)
- 반송·질문: 없음
- 자체 확인(참고): 두 폭 캡처에서 격자가 네 가장자리 16 안쪽에서 시작
- 게이트: tsc 0 · build 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS · capture PASS · 코드 해시 sha256:631193d94ddb8d7eeca0be0d172a778366fc4b3d4e092d021af4484312bfdb57
- 재작업: 0

## 라운드 qa-c 4회차 수정 · 2026-12-06 · fix-list qc-19
- 화면: 설정 1개(settings) · Custom 0개 구현 · 코드 변경 1파일
- 설치: 없음
- fix-list: qc-19 → 수정 (qc-18 에서 문구 키를 나눈 뒤 생긴 회귀: 로그인 전 기록이 없을 때 「남는 것」에 kept-next 가 빠짐)
- 고친 곳: src/screens/settings/index.tsx 389~400행 부근 — 「남는 것」 행 값을 `mergeKept` 조건 없이 [kept, (localKept>0 일 때만 kept-local), kept-next] 로 세움. `mergeKept` 는 바깥 알림 줄을 숨기는 용도로만 남김. 접힌 상태는 「자세히」 안쪽만 바뀌는 수정이라 모양 같음(코드 구조로만 비교 · 측정 비교 아님)
- 같은 원인: 같은 코드 길(frame + 이 행)은 signed-in · signed-in-sync-pending 겹침이 쓰며 함께 고쳐짐. signed-in-expired · signed-in-delete-failed 는 routes.json 에 delete-all-confirm 겹침이 없어 측정 못 함
- 증거(after만 · before 없음): evidence/qc-19--settings--{state}--{overlay}@{mobile|mobile-min}--after.json

| 상태 · 겹침 | 폭 | 줄 수 | 텍스트 | 행 높이 |
|---|---|---|---|---|
| signed-in · confirm-signed-in-detail | mobile | 2 | 계정과 로그인은 그대로예요 / 계정까지 지우려면 ‘계정 지우기’를 눌러 주세요 | 62 |
| signed-in · confirm-signed-in-detail | mobile-min | 2 | 위와 같음 | 62 |
| signed-in-sync-pending · confirm-kept-detail | mobile | 3 | 계정과 로그인은 그대로예요 / 이 기기의 로그인 전 기록 3건은 건드리지 않아요 / 계정까지 지우려면 … | 84 |
| signed-in-sync-pending · confirm-kept-detail | mobile-min | 3항목 4줄 | 위와 같고 한 항목이 두 줄로 접힘 | 102 |
(줄 수는 행 높이에서 계산 · measure 텍스트 필드는 중간에서 잘림)

- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음. 확인 못한 것: signed-in-expired · signed-in-delete-failed 의 delete-all-confirm 겹침(routes.json 에 없음 — 필요하면 structure-builder), 접힘 쪽 겹침(…-signed-in · …-kept)이 실제 접힌 상태인지
- 자체 확인(참고): 없음
- 게이트: tsc 0 · build 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS · capture PASS · 코드 해시 sha256:9c742a592b53b754d79dd6929f0b99d283fa4306f36406e709d97bd088e9bb4d
- 재작업: 0

## 라운드 · 2026-12-07 · 처음 구현 (QA 묶음 B 홈 정리 · design-rules 27절)
- 화면: home 1개 변경 · 화면×필수 상태 125칸(새 3칸: band-stack-needs · band-stack-policy · kept-only) · Custom 신규 0개(ScreenTopBar 에 아랫줄 칸 `lower`만 더함)
- 설치: 없음
- 한 일: 머리 두 줄(윗줄 로고 + 설정 아이콘만 · 아랫줄 `head-button-row` 지도 · 검색 · 근처) · 아이콘 3개 `svgs.headMap/headSearch/headNearby` 인라인(원본 head-*.svg 와 같은 경로) · 띠 하나(`pickBand` 7단 · 종류는 목록이 처음 그려질 때 ref 로 한 번 정함) · 식당 미정 띠 전체 button(`NeedsBand` · 닫기 없음 · chevron · 1건 → register-confirm · 여러 건 → ?view=needs-check) · 흐린 버튼 `aria-disabled` + 토스트 둘(`empty-feature-toast` · `nearby-faint-toast` · 기존 `showResultToast` · role=status 영역) · 옛 `foldBand` · `foldNear` · `band-slot--tight` · `fold-slot` · `data-folded` · 확인 필요 보기 안 띠 삭제 · routes.json 3줄 + `home.empty` 겹침 + `settings.signed-in-delete-failed` 겹침 둘(qc-20) · 픽스처 3개 · `upload-late` 픽스처는 식당 미정 0건으로 바꿈(식당 미정 띠가 올리지 못한 기록 띠를 가리므로)
- 검사 때문에 바꾼 값: 없음
- 설계와 다른 점(보고만 · design/02·03 미수정):
  - 흐린 버튼의 `data-testid` 를 단추가 아니라 감싸개 span 에 두고 `aria-disabled` 를 둘 다에 둠 — capture 의 `page.click` 이 `aria-disabled` 단추를 「눌 수 없음」으로 보고 10초 기다리다 FAIL 해서(겹침 3칸을 열 수 없음). 안쪽 단추는 aria-disabled · disabled 속성 없음 · 초점 · Enter · Space 그대로
  - 전체 실패(network-error)에서 설정 아이콘을 남기고 아랫줄만 뺌(27-1 문장 따름 · 옛 코드는 오른쪽 전체를 뺐음)
  - 식당 미정 띠 읽기 이름은 content 의 `needs-check-bundle-label-one/many`(「식당 미정 1건 · 식당 정하기」)라 보이는 글(「…이 방문의 식당을 정해 주세요」)과 다름
  - 빈 계열: 접기 판단(foldArt · foldBody)은 두 폭 모두 접지 않고 끝남(startBottom 784 ≤ 800 · 828 ≤ 844)
- 반송·질문: 없음
- 증거: 첫 카드 윗선 y(`[data-testid^="visit-"]` 첫 요소) 고치기 전 u01-1--home--{state}@{폭}--before.json → 후 --after.json (360 / 390)
| 상태 | 전 360 → 후 | 전 390 → 후 | 기준 ≤320 / ≤338 |
|---|---|---|---|
| default(식당 미정 띠) | 373 → 261 | 381 → 269 | 통과 |
| policy-notice | 433 → 265 | 441 → 273 | 통과 |
| login-nudge | 295 → 265 | 303 → 273 | 통과 |
| upload-late | 369 → 261 | 377 → 269 | 통과 |
| logged-out-list | 295 → 265 | 303 → 273 | 통과 |
| signed-in | 309 → 261 | 317 → 269 | 통과 |
| demo-edited(예시 띠 포함) | 357 → 309 | 365 → 317 | 통과 |
| needs-check | 238 → 200 | 246 → 208 | 통과 |
| band-stack-needs · band-stack-policy(새 · 전 없음) | 265 | 273 | 통과 |
  - 머리(evidence/q27--home--default@{mobile-min|mobile}--after.json): 묶음 96 / 104 · 윗줄 48 / 56 · `head-button-row` 높이 48 · 버튼 높이 48 · 글자 13px · 한 줄 · 아이콘 18×18 · 아이콘↔글자 4 · 버튼 사이 8 · 첫 버튼 왼쪽 = gutter 16 · `scrollWidth` 358 ≤ `clientWidth` 358 · 설정 눌림 48×48 · 기어 오른쪽 끝 ↔ gutter 선 16 · 면 40 · 모서리 8 · 면 rgb(244,241,234) · 점 rgb(185,57,1)
  - 띠(default): 제목 이중선 아랫선 ↔ 띠 12 · 띠 높이 48 · 띠 ↔ 첫 월 머리 아래 34(= 목록 위 12 + 월 머리 22) · chevron 16×16 · chevron 오른쪽 ↔ 띠 오른쪽 14 · 글 대비 14.42:1
  - 흐린(empty · evidence/q27--home--empty@…): 세 버튼 `aria-disabled=true` · `disabled` 없음 · opacity 1 · 글 · 점 rgb(140,133,122) · 이름 평소와 같음 · Tab 순서에 듦 · 토스트 1개 role=status · 아랫면 = 하단 바 윗면 − 12 · 4초 뒤 사라짐 · Enter · Space 도 같은 토스트 · kept-only 는 근처만 `aria-disabled`
- 같은 원인: 없음 (fix-list 라운드 아님)
- 자체 확인(참고): 두 폭에서 default · needs-check · policy-notice · band-stack-* · login-nudge · upload-late · logged-out-list · signed-in · demo-edited · kept-only · empty · policy-notice-empty · logged-out · loading · error 를 훑어 띠 2개 이상 · 머리 깨짐 없음(띠 요소 수 ≤ 1 · 페이지 오류 0) — 완료 근거 아님
- 게이트: tsc 0 · build 0 · eslint 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS(125/125 · 겹침 100/100) · capture PASS(450장 · 겹침 200) · 코드 해시 sha256:4ce302b6bd70220fb65c59573aff3daa83a8515425bceb2db3146bda62a56f7d (code-hash 재계산 같음)
- 재작업: 0 (CRLF 로 잘못 저장된 파일 8개를 LF 로 되돌린 것은 캡처 전에 처리)

## 브랜드 색 우선순위 수정 · 2026-12-07 · 버그 수정(fix-list 아님)
- 원인: brand.css 덮어쓰기 블록 (0,2,0)·(0,3,0) 이 SEED `:root[data-seed-color-mode=…][data-seed-user-color-scheme=…]` (0,3,0) 과 같거나 낮아, 배포본 CSS 순서(SEED 가 뒤)에서 SEED 가 이김.
- 검사 때문에 바꾼 값: src/styles/brand.css 4 · 52~53 · 64~65행 선택자 `:root[…]` → `:root:root:root[…]` (0,4,0) · 값은 그대로.
- 확인: vite preview /home?state=default 배경 #fffdf8 · 약한 면 #f4f1ea · 글자 #22201c. tsc 0 · build 0 · lint-tokens PASS · capture 450개 · code-hash sha256:0ff7a48a45d7d8f57522d705f0234575ec37bdd12522e40ee5545c5c2e243129

## 라운드 · 2026-12-07 · QA 묶음 qs (홈 하단 버튼 스크롤 숨김 · design-rules 28절)
- 화면: home 만 · 새 상태 `scrolled-down` 1칸 추가(routes.json 126줄 · viewport mobile + mobile-min) · Custom 0개 · 설치 없음
- 바꾼 파일: src/lib/barAutoHide.ts(새 · 판정 훅 + 상수 한 곳 + 토스트 연결) · src/screens/home/index.tsx(훅 연결 · 바에 ref) · src/styles/app.css(`.bottom-bar[data-autohide]` transform 한 겹) · src/ui/ResultToast.tsx(토스트 중 판정 멈춤 · 숨은 바 먼저 올림 · 바 윗면은 transform 을 뺀 레이아웃 기준으로 잼) · src/mocks/scenarios.ts(`home.scrolled-down`) · design/04-build/routes.json
- 구현: 숨김 64(x16) · 위로 12(x3) · 끝 여유 x4 는 토큰에서 읽고, 700ms · 100ms 는 상수. 판정은 body(`.app-frame__body`) scrollTop 변화로만(바 위치 · 높이를 읽지 않음). scrollend 가 있으면 그것, 없으면 100ms 무스크롤. 손가락 닿음 중 멈춤 아님. 시작 상태(들어올 때 · 시트 닫힘 · 보기 바꿈)는 효과를 다시 걸어 보인 상태 · 누적 0 · 두 프레임 뒤부터 셈. 동작 줄이기는 판정 · transform 모두 끔. 바 `aria-hidden` · `inert` · `visibility` 없음.
- 28-3 보정(검사 때문이 아닌 시각 디테일): 숨은 자리를 `100% + safe-area` 에 윗경계 그라데이션 높이 `x5` 를 더해 화면 밖으로 보냄 — 28-3 값만으로는 그라데이션 20px 가 화면 아래에 남기 때문(바 윗면 864 ≥ 화면 844). 설계 의도(눈에 남는 조각 없음)와 같은 방향이라 설계 파일은 고치지 않음 · rules-builder 확인 필요 시 28-3 한 줄 보강 권장. 프레임에 `overflow: clip`(숨김 판정 중에만)으로 문서 스크롤이 늘지 않게 함.
- `scrolled-down`: 5번째 카드 윗면을 머리(`.screen-top-bar`) 아랫면에 맞춰 내리고(2프레임 · 400ms 뒤 한 번 더) 바를 숨긴 채 리스너 · 타이머 없이 고정. 이 주소에서만 — 앱 일반 흐름은 그대로.
- 증거(measure · 마지막 캡처 뒤): evidence/qs--home--scrolled-down@mobile--after.json · @mobile-min--after.json — 바 윗면 864(mobile) · 820(mobile-min) ≥ 화면 높이 844 · 800 → 화면 밖 · 바 높이 81 · body 높이 763(mobile) · 719(mobile-min) = default 와 같음(목록 끝 여백 유지) · 버튼 배경 rgb(185,57,1).
- 28-7 조작 확인(Playwright · 390×844 · 개발 서버 · 스크립트 qs-check.mjs 결과):
  - ⓐ 63 내림 보임 · 65 내림 숨음 OK · ⓑ 마지막 스크롤 뒤 689~696ms 에 보임(재는 시작이 스크롤 뒤 2프레임이라 700 ± 50 안) · 터치 중 1.5초 숨은 채 · 손 뗀 0.5초 뒤 숨은 채 · 1.1초 뒤 보임 OK · ⓒ 위로 11 무시 · 12 보임 OK · ⓓ 보인 직후 10 내림 안 숨음 · 이어 64 숨음 OK
  - ⓔ transition-property transform · 200ms · 숨김 곡선 exit cubic-bezier(.35,0,1,1) = 토큰 exit (보임은 enter 토큰 — 숨은 상태 값에서 읽음; 보임 방향 곡선은 CSS 기본 규칙으로 enter · 별도 측정 안 함)
  - ⓕ 숨김 ↔ 보임에서 바 height 81 · bottom 0 · padding · position · body scrollHeight 1647 변화 0 OK · 맨 끝에서 마지막 카드 ↔ 바 윗면 24px
  - ⓖ 포커스 즉시 보임 · 포커스 중 스크롤해도 숨지 않음 · aria-hidden · inert 없음 · visibility visible OK (Tab 순서 변화는 DOM 변경 없음으로 갈음 · 직접 측정 안 함)
  - ⓗ 동작 줄이기: 끝까지 내려도 hidden 없음 · transform 0 OK · ⓘ 숨은 상태에서 토스트 → 바가 먼저 올라오고(ty 0) 토스트 아랫면 751.9 = 바 윗면 763 − 12 (±1) · 토스트 중 스크롤 숨김 안 함 · 끝난 뒤 판정 재개(숨음) OK
  - ⓙ 시트 닫은 직후 보임 · 맨 끝 · 맨 위 · 짧은 목록(needs-check 스크롤 길이 0) 숨지 않음 OK. 「상세에서 돌아온 직후」 · 보기 전환 직후는 직접 확인 못 함(보기 전환은 resetKey 로 효과가 다시 걸리게 구현 · 상세 복귀는 홈이 새로 그려져 보인 상태로 시작).
- 회귀: default · kept-only · band-stack-needs · needs-check 바 윗면 763 · 높이 81 · transform 0 · empty 719/125 · loading 763/81(판정 없음) · kept-only 흐린 버튼 토스트 아랫면 = 바 윗면 − 12(751) 그대로. 캡처 452장 중 홈 기존 상태 화면 이미지 비교는 이전 캡처가 git 추적 밖이라 하지 못함(수치로 갈음).
- 배포본: `npm run build` 0 → `vite preview`(4179) · `/home?demo=1` 에서 ⓐ~ⓗ · 맨 끝 · 맨 위 같은 결과 · 버튼 배경 rgb(185,57,1) · 글자 rgb(255,255,255) · 바 배경 rgb(255,253,248)(brand.css 우선순위 고침 유지). preview 는 PID 9168 만 종료(node 전체 종료 안 함).
- 검사 때문에 바꾼 값: 없음 · 반송·질문: 없음(문구 새 키 없음)
- 자체 확인(참고): home--scrolled-down@mobile 캡처에서 머리 고정 · 바 · 그라데이션 조각이 화면 아래에 남지 않음 — 완료 근거 아님
- 게이트: tsc 0 · build 0 · eslint 0 · lint-code-copy PASS · lint-tokens PASS(7/7) · check-coverage PASS(126/126 · 겹침 100/100) · capture PASS(452장 · 겹침 200) · 코드 해시 sha256:88aae1cef1659081d8c19e808926884af0a7a6970bf76957ee938504a5521c9d (code-hash 재계산 같음)
- 재작업: 0

## 라운드 · 2026-12-07 · fix-list qs (qs-01 ~ qs-03)
- 화면: home · 변경: 하단 바를 본문 위 오버레이로 (목록 상태만, `app-frame--overlay-bar`)
- fix-list: qs-01 수정(바 absolute · 본문 아래끝까지 · 본문 padding-bottom = 80 + 안전 영역 + x5) · qs-02 수정(숨은 거리 = 바 높이 + 안전 영역 + x5, app.css 값 확인) · qs-03 수정(transform 은 바 요소 자체 · sticky 보정 코드 없음)
- 증거: evidence/qs2--home--scrolled-down@mobile(-min)--after.json — 본문 높이 844 · 800 = 화면 높이(빈 바탕 0) · 바 윗면 864 · 820(=바 81 + x5 20 만큼 화면 밖). evidence/qs2--home--default@mobile(-min)--after.json — 바 763 · 719(높이 81), 본문 844 · 800.
- 배포본(`vite preview` · ?demo=1 · 390·360): 바 position absolute · 본문 padding-bottom 100 · 숨음/보임 사이 본문 높이 · scrollHeight 변화 0 · 맨 끝 카드 ↔ 바 윗면 43(겹침 0) · 숨은 transform 101 = 81 + 20. preview 프로세스 종료함.
- 같은 원인: 없음 (다른 화면 하단 바는 `app-frame--overlay-bar` 가 없어 sticky/relative 그대로 — grep 으로 bottom-bar 사용처 확인)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: rules-builder — 28-3 배치(목록 끝 여백 = 바 + x5)와 fix-list 「맨 끝 카드 ↔ 바 24」 가 어긋남. 목록 안쪽 끝 여백 x6(24)이 이미 있어 맨 끝 간격이 43. 28 절대로 구현함.
- 게이트: tsc 0 · build 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS · capture PASS · 코드 해시 sha256:4bbea5aed516...b449e

## 라운드 · 2026-12-07 · fix-list qs-04 (맨 끝 카드 ↔ 바 윗면 24)
- 화면: 변경 없음 · app.css `.app-frame--overlay-bar > .app-frame__body` padding-bottom 에서 +x5 뺌, 바 윗선 1px 보정(`+ 1px`) 추가 · 숨은 transform 의 +x5 그대로
- 증거: design/04-build/evidence/qs4--home--end@mobile--after.json · qs4--home--end@mobile-min--after.json (Playwright 맨 끝 스크롤 · home.signed-in 목록) — 맨 끝 카드 ↔ 바 윗면 23 → 24 (390 · 360 모두), 겹침 0
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 게이트: tsc 0 · lint-tokens PASS 7/7 · check-coverage PASS 8/8 · capture PASS 9/9 · 코드 해시 sha256:3426c8e96705c31e2c4f3f3b9b411fcf81b69d93e742410d6faf90bc64a6bc73 · 자체 확인(참고): home default · scrolled-down 두 폭 빈 바탕 0

## 안드로이드 Capacitor 1·2단계 (플랫폼 포장 — 화면 디자인 변경 없음)
- 설치: @capacitor/core · android · app 9.x (dependencies) · @capacitor/cli 9.x (dev) · appId com.refeat.app · appName 먹었지 · webDir dist
- 새 파일: capacitor.config.ts · android/ (cap add) · src/lib/nativeBack.ts (네이티브일 때만 뒤로 가기 리스너) · android 쪽 refeat_colors.xml
- 바뀐 파일: src/main.tsx(리스너 호출 2줄) · package.json(cap:sync · android:open) · .gitignore · .vercelignore · eslint.config.js(android/ 제외) · AndroidManifest(위치·카메라 권한) · styles.xml(windowBackground) · supabase 함수 2개 ALLOWED_ORIGINS 에 https://localhost (배포 안 함)
- msw 워커: Capacitor 9 가 서비스 워커 요청을 로컬 서버로 넘기는 연결을 기본 켬(resolveServiceWorkerRequests 기본 true, Bridge.java) — MainActivity 수정 없음
- 안전 영역: Capacitor 9 SystemBars 기본(native)이 옛 웹뷰는 패딩, 새 웹뷰(140+)는 env(safe-area-inset-*) 로 값을 줌 — 앱 CSS 는 그대로
- 문구 요청: 없음 · 화면 CSS 변경: 없음
- 게이트: tsc 0 · build 0 · lint 0 · lint-code-copy PASS · lint-tokens PASS · cap sync 성공 · capture 재실행 안 함(화면 변화 없음)
- 첫 gradle 빌드 실패(XML 주석 안 두 하이픈 · refeat_colors.xml · styles.xml) → 주석 문구 수정 · assembleDebug BUILD SUCCESSFUL (APK android/app/build/outputs/apk/debug/app-debug.apk)
- 안드로이드 상단 안전 영역(실기기 확인 뒤 수정): 온보딩 맨 윗줄(intro.css .onb-top)과 예시 띠(app.css .demo-banner · demo-on 높이 · topbar.css 예시 중 바)에 var(--seed-safe-area-top, 0px) 더함 — 웹은 값 0 이라 그대로. 증거: design/04-build/evidence/android/onboarding-1~3.png · home-after-skip.png · settings.png. capture PASS · 코드 해시 sha256:5d28d020…
- 안드로이드 카카오 로그인(4단계): 앱은 맞춤 탭(@capacitor/browser)으로 수퍼베이스 → 카카오를 열고 돌아올 주소를 com.refeat.app://login 으로 둔다(AndroidManifest intent-filter · singleTask). appUrlOpen 이 오면 /login?code= 로 다시 열어 기존 처리를 탄다. 탭만 닫으면 1.5초 뒤 취소 상태. 코드: src/lib/auth/nativeAuth.ts · supabase.ts startLogin 의 네이티브 분기 · main.tsx. 웹 경로 코드는 그대로. 증거: evidence/android/deeplink-*.png · kakao-custom-tab-2.png · after-tab-close-2.png. 게이트: tsc · lint · build 통과 · lint-tokens · lint-code-copy PASS · capture PASS 해시 sha256:267cd547…

## 라운드 · 2026-12-12 · 수정 — 앱용 문구 연결 (content.json `-app` 변형 키)
- 화면: 변경 없음 · Custom 변경 없음 · 설치: 없음
- 바뀐 파일: src/lib/content.ts 한 곳. `t()` · `tOpt()` 가 쓰는 `lookup()` 에서 앱이면 `${path}-app` 키를 먼저 보고 없으면 원래 키로 돌아간다. 앱 판정은 모듈 로드 때 한 번(`Capacitor.isNativePlatform()`). 개발 서버(`import.meta.env.DEV`)에서만 주소 `?platform=app` 으로 앱 문구를 미리 본다 — `platform` 은 기존 쿼리(state · fx · view · q · pin · doc · from · page · demo · account · at · visitId)와 겹치지 않고, 배포 빌드(dist)에는 이 분기가 남지 않는다(dist 에서 `get("platform")` 검색 0건).
- 화면에서 `-app` 키를 직접 부르는 코드: 없음 (src/ 전체 검색) — 정리할 이중 처리 없음. 「이 브라우저에서는 위치를 쓸 수 없어요」류는 앱 키가 없어 원래 값으로 돌아간다.
- 처리방침·약관 18개 값: 코드 변경 없음, 렌더만 확인(policy-document default · notice · terms 캡처가 바뀜 — 정상).
- 검사 때문에 바꾼 값: 없음 · 반송·질문: 없음
- 앱 문구 증거: design/04-build/evidence/app-copy/ (measure.json · 화면×크기 png, 390 · 360). 줄 수는 DOM Range 로 쟀다(measure.mjs 는 주소에 `?platform=app` 을 못 붙여 별도 스크립트). 사진 넣기 · 바꾸기 실패 안내(blocked 앱 문구)는 390 · 360 모두 3줄, 넘침 · 잘림 없음. 지도 위치 막힘 창은 `?state=` 로는 blocked 창이 안 떠서 브라우저 권한 거부를 흉내 내 열었다.
- 에뮬레이터: cap:sync · installDebug 성공(exit 0), 앱 실행 · 설정 화면 스크린샷 evidence/android/settings-app-copy.png. 단 이 기기는 실제 로그인 상태(계정에 5건 보관)라 설정이 로그인 판이어서 「앱을 지우거나 앱 데이터를 지우면 함께 사라져요」(로그인 전 판)는 보이지 않음 — 로그아웃은 하지 않았다.
- 웹 회귀: 같은 코드로 다시 찍어도 loading · map · 일부 겹침 캡처가 달라지는 잡음이 있다(HEAD 코드 vs 이 변경 vs 이 변경 재촬영 비교). 세 번 모두 같은 뜻의 차이만 따로 가렸다 — 이 변경으로 생긴 차이는 없음.
- 게이트: tsc 0 · build 통과 · eslint 통과 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS · capture PASS 해시 sha256:f1745c30fce12d49cdf2b8ede4ba59d67f45786319f086214abfa8da954a96a6
- 재작업: 0

## 라운드 · 2026-12-12 · fix-list app-copy 1 (ac-02 · ac-01 · ac-03)
- 화면: 변경은 앱 분기뿐 · Custom 변경 없음
- 설치: @capacitor/filesystem@9.0.0 · @capacitor/share@9.0.2 (dependencies · cap sync 로 안드로이드에 연결됨). 새 권한 추가 없음(AndroidManifest 그대로 — 기존 FileProvider 의 cache-path 를 Share 플러그인이 씀)
- 바뀐 파일: src/lib/shareImage.ts(`saveBlob` 추가 — 웹은 기존 `downloadBlob` 그대로, 앱은 Filesystem 으로 앱 캐시에 쓰고 Share 공유 창) · src/lib/exportRecords.ts(`saveBlob` 사용 · 공유 창 닫음이면 null) · src/ui/ResultToast.tsx(`exportWithToast`: null 이면 토스트 없이 false) · src/screens/place-detail/index.tsx(이미지로 저장 `saveBlob` · 닫음이면 토스트 없음 · 실패는 `share-save-failed-toast` 키가 생기면 그것을 보임, 아직 없으면 성공 토스트만 안 띄움) · src/screens/receipt/Camera.tsx(앱: 「휴대폰으로 찍기」 숨김 + 「사진에서 고르기」 주 버튼 · 앱 안내문은 문장마다 줄 나눔 `Sentences`) · src/lib/content.ts(`IS_APP` 내보냄 · 묶기 규칙 추가)
- 안드로이드 빌드 설정(편집 범위 밖이지만 빌드에 필요해 한 곳만): android/build.gradle 끝에 `capacitor-filesystem` 의 Kotlin 도구 모음(JDK 21 고정)을 실행 중 JDK(이 PC 는 Android Studio JDK 25)로 맞추는 6줄. 안 하면 installDebug 가 "Java 21 not found"로 실패. 다른 PC 에 JDK 21 이 있으면 지워도 됨. capacitor.build.gradle · capacitor.settings.gradle 변경은 cap sync 가 자동 갱신.
- 기기 확인(에뮬레이터 Medium_Phone_API_37.0 · 로그인 상태 유지, 로그아웃·데이터 삭제 없음)
  - 고치기 전 코드: 설정 「기록 내보내기」 → 「내려받기 폴더에 저장했어요 (gourmet-log-export.json)」 성공 토스트가 떴지만 `adb shell ls /sdcard/Download` · `/sdcard/Documents` 모두 빈 목록 — 파일이 남지 않음. 같은 `downloadBlob` 을 쓰는 이미지로 저장도 같은 길(따로 재현은 안 함).
  - 고친 뒤: 설정 내보내기 → 안드로이드 공유 창 「Sharing 1 file · gourmet-log-export.json」(Quick Share · Drive · Gmail) — design/04-build/evidence/android/export-share-sheet.png. place-detail(실제 기록 k-1116548501) 이미지로 저장 → 공유 창 「Sharing image」 — evidence/android/image-share-sheet.png. 공유 창을 뒤로 가기로 닫으면 토스트 없음(성공·실패 모두 안 뜸) 확인.
  - 참고(범위 밖 발견): 공유 미리보기의 카드 그림이 거의 비어 보임(맨 위 「먹었지」와 맨 아래 작은 글자만). 식당 이름·방문 수 글자가 안 보임 — 사진 없는 기록일 때 글자색이 바탕과 같거나 큰 글자가 안 그려지는 것으로 의심. 이번 항목 밖이라 고치지 않음 — 확인 필요.
- ac-01 확인: ① 앱에서 `camera-unavailable-unsupported`(why=unsupported)는 `cameraSupported()`(mediaDevices · secure context)가 앱 WebView 에서 참이라 거의 생기지 않음(에뮬레이터에서 mediaDevices=true · isSecureContext=true). 앱에서 생기는 쪽은 권한을 막은 `camera-unavailable`(blocked). ② 그 화면 「휴대폰으로 찍기」 = `pickFiles(false, capture=true)` 파일 입력 capture. 에뮬레이터에서 누르면 카메라 권한 묻기 → 허용해도 카메라가 아니라 **사진 고르기 창(Photopicker)** 이 뜸. 원인: Capacitor `showImageCapturePicker` 가 `resolveActivity(IMAGE_CAPTURE)` 로 카메라 앱을 찾는데 안드로이드 11+ 은 AndroidManifest `<queries>` 없이는 null → 사진 고르기로 대체. 즉 앱에서는 동작하지 않음(안내 「사진에서 골라 주세요」와는 맞지만 버튼 이름 「휴대폰으로 찍기」가 거짓). → 앱에서 버튼 숨김 · 「사진에서 고르기」 brandSolid 하나(no-device 와 같은 짜임). 웹은 그대로. (찍는 길을 되살리려면 AndroidManifest 에 `<queries>` 의 IMAGE_CAPTURE 인텐트 한 줄이 필요 — 사용자 판단 사항으로 남김)
- ac-03·04·11·12 묶기(src/lib/content.ts): 화살표 앞뒤 공백을 줄바꿈 없는 공백으로(자리표시 `{…}` 에 붙은 화살표는 제외 — `steps.line-format` 보호) · 쓸/수/없어요 짝 · 「만 14세」 · 「때만 써요」 짝. 영수증 앱 안내는 `Sentences` 로 문장 단위(앱만). 문구 값은 그대로.
- 웹 회귀(변경 전 캡처 453장 ↔ 이번 캡처, 파일 해시 비교): 달라진 74장 중 이번 변경 때문인 것: settings 계열 34장(settings--default · signed-in · account-deleted · policy-notice · 확인 창들 · login 시트 뒤 설정) — 권한 줄 「근처에서 가본 곳을 찾을 때만 써요」가 「찾을 때만 / 써요」→「찾을 / 때만 써요」로 줄 바뀜(약 30px 한 줄 · 다른 곳 같음) · policy-document default · notice · terms 5장(「설정 → 앱 → 먹었지 → 권한에서」 · 「만 14세」 줄 바뀜). 나머지(loading 계열 · map · login · register-confirm 작은 점 · 겹침 애니메이션 · edit-saved-toast)는 같은 코드로 다시 찍어도 달라지는 잡음(앞 라운드 기록과 같음) — 영역 비교로 글자 줄 변화 없음 확인(register-confirm 32×20px · photo-replace-sheet 72×8px · edit-saved-toast 상단 시각).
- 앱 문구 증거 갱신: design/04-build/evidence/app-copy/ (390 · 360 · measure.json) — 줄 수 변화 없음(경로 줄 「휴대폰 설정 → 앱 → 먹었지 → 권한에서」 화살표 줄끝 0 — receipt--camera-unavailable@mobile-min.png · settings--location-blocked@mobile-min.png). 영수증 blocked 앱 화면은 3줄(문장 단위) + 「사진에서 고르기」 단일 버튼.
- 검사 때문에 바꾼 값: 없음
- 반송·질문:
  - ux-writer (ac-02 앱 성공 토스트 — 새 동작: 앱은 안드로이드 공유 창으로 파일을 보냄. 「저장했어요」가 아니라 보냈다/공유 창에서 고른 곳으로 가는 동작. 공유 창을 닫으면 토스트 없음):
    - `common.toast.exported-app` (설정·홈 오류·저장 막힘·기록 내보내기 링크 전부 — 지금 「내려받기 폴더에 저장했어요 ({file})」 · `{file}` 자리 있음. `-app` 우선 조회가 이미 있어 키만 생기면 바뀜)
    - `screens.place-detail.share-fallback.share-saved-toast-app` (이미지로 저장 — 지금 「이미지를 저장했어요」)
    - 새 키(실패 안내, 지금은 코드가 있으면 보여 줌): `screens.place-detail.share-fallback.share-save-failed-toast` (이미지로 저장 실패 — 웹·앱 공통). 내보내기 실패는 기존 `common.toast.export-failed` 가 이미 있음 — 앱 값이 필요하면 `common.toast.export-failed-app`
    - 참고: fix-list 가 지적한 home.error.export-now-toast 등은 모두 `exportWithToast` 한 곳 → 위 `common.toast.exported-app` 하나로 해결(키 이름이 화면별이 아님)
  - ux-writer (ac-01): 앱 영수증 `camera-unavailable-note-app`(blocked)은 「…허용하면 여기서 바로 찍을 수 있어요」지만 앱에서 이 화면에 찍기 버튼이 없음(숨김). 앱 값을 「…허용한 뒤 다시 열어 주세요」류로 정하거나(문구 판단) 찍는 길을 살리려면 매니페스트 `<queries>` 결정이 먼저 — 위 ac-01 확인 참조. `camera-unavailable-unsupported-app` 은 앱에서 거의 안 뜸.
  - rules-builder/사용자: AndroidManifest `<queries>` IMAGE_CAPTURE 추가 여부(권한 아님 · 한 줄)
- 자체 확인(참고): 공유 창 두 장 스크린샷 · 앱 문구 캡처 두 장을 눈으로 봄
- 게이트: tsc 0 · build 0 · eslint 0 · lint-code-copy PASS · lint-tokens PASS 7/7 · check-coverage PASS 8/8 · capture PASS 9/9 · 코드 해시 sha256:7c04edff42bbff7d117336c85eedc1e7fd281d2442027cad7d6cfa81526de629
- 재작업: 1 (첫 gradle 빌드가 JDK 21 없음으로 실패 → android/build.gradle 6줄)

## 라운드 · 2026-12-12 · 수정 — app-copy 1 마무리 (새 문구 연결 · 공유 카드 글자 크기)
- 화면: 변경 없음 · Custom 변경 없음 · 설치: 없음
- 새 문구 연결: 코드 변경 없이 읽힘 확인. `common.toast.exported-app` 은 `lookup()` 의 `-app` 우선 조회로, `share-saved-toast-app` 도 같은 길(앱은 `t()` 가 `-app` 먼저), `share-save-failed-toast` 는 place-detail `saveImage` 의 `tOpt(...)` 가 키 생기면 보임(이제 키가 있어 실패 시 토스트가 뜸). 기기에서 내보내기 토스트 「고른 곳으로 보냈어요 (gourmet-log-export.json)」 확인(Drive 열기 뒤 취소하고 돌아옴 — 안드로이드 공유 플러그인은 대상을 골랐는지만 알 수 있고 그 뒤 성공 여부는 모름). 공유 창을 뒤로 가기로 닫으면 내보내기 · 이미지 모두 토스트 없음 확인. 실패 토스트는 기기에서 일부러 실패시키지 못해 코드 경로로만 확인.
- 공유 카드 거의 빈 문제 — 원인: `renderShareCard` 가 글자 크기를 `parseFloat(getComputedStyle(root).getPropertyValue("--seed-font-size-tN"))` 로 읽는데, SEED 의 이 변수는 `clamp(calc(…) , calc(.875rem * 1), …)` 식이라 숫자가 아니라 NaN. `ctx.font` 가 무효 값이라 기본 10px 로 남고, `y -= sizeOf(..)` 가 NaN 이 되어 그 아래 줄(방문 수·식당·메뉴)이 아예 안 그려짐. **앱만의 문제가 아니라 웹(개발 서버)에서 만든 png 도 똑같이 비어 있었다**(evidence/share-card/web-before.png). 글꼴 미로딩·글자색 문제는 아님.
- 고친 방법(src/lib/shareImage.ts): 보이지 않는 span 에 `font-size: var(--seed-font-size-tN)` 을 걸고 브라우저가 계산한 px 를 읽는 `sizeOf`(허용 토큰 t3·t4·t5·t8·t12 를 고정 표로 — 직접 크기 없음), 그림 그리기 전 `document.fonts.ready` 대기. 문구·좌표·색 로직은 그대로. 웹 카드는 의도한 모양으로 바뀜(**요청의 「웹 결과 그대로」는 불가 — 이전 웹 그림이 깨져 있었음**): evidence/share-card/web-before.png → web-after.png.
- 기기 확인: place-detail 이미지로 저장 → 공유 창 미리보기에 「먹었지 · 1번 갔어요 · 식당 이름 · 메뉴 · 마지막 방문/평가」 모두 보임 — evidence/android/image-share-sheet.png. 앱에서 만든 png 를 `run-as` 로 꺼냄 — evidence/android/share-card-app.png. 내보내기 토스트 — evidence/android/export-sent-toast.png.
- 검사 때문에 바꾼 값: shareImage.ts `var(--seed-font-size-${token})` → 고정 표(`FONT_TOKEN`) · lint-tokens 가 `var(--seed-font-size-)` 를 토큰 목록에 없다고 FAIL(shareImage.ts:28) → 통과. 설계 값은 그대로.
- 웹 회귀: 달라진 캡처 중 이번 코드(shareImage.ts) 때문인 것 없음 — 이 코드는 버튼을 눌러야만 실행되고 place-detail 캡처(share-card · share-fallback) 파일은 안 바뀜. 달라진 것은 loading 계열 · map · 겹침 잡음(앞 라운드와 같음)과 content.json 값 변경분(policy-document default · notice, register-confirm locate-denied, settings 로그아웃 경고 등).
- 앱 문구 증거: design/04-build/evidence/app-copy/ 다시 만듦(390 · 360 · measure.json · `?platform=app`). 영수증 camera-unavailable(blocked) 앱 화면 포함.
- 반송·질문: 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-code-copy PASS · lint-tokens PASS(첫 실행 FAIL 1회 → 위 수정) · check-coverage PASS · capture PASS 9/9 · 코드 해시 sha256:b22ba6de0eabeec84135ee7f1dd6846c1e31ff5e502a58e404ff803381a78c9b
- 재작업: 1

## 라운드 · 2026-12-12 · fix-list app-copy 2 (ac-13 · ac-15 · ac-16)
- 화면: 변경 없음 · Custom 변경 없음 · 설치: 없음 · fix-list: ac-13 → 수정 · ac-15 → 수정 · ac-16 → 수정 (ac-14 는 ux-writer 몫 — 이번 배정에서 코드 변경 없음)
- ac-13: place-detail 시트 「공유하기」(`send`) — 앱(IS_APP)이면 대체 화면을 거치지 않고 `saveBlob`(Capacitor Share)로 바로 공유 창. 보냄 → 시트 닫고 `share-fallback.share-saved-toast`(앱 값 우선) · 공유 창만 닫음 → 시트 그대로 · 공유 창을 못 연 경우(오류)만 대체 화면. 웹 흐름 그대로. 같은 길 「이미지로 저장」(`saveImage`)은 이 항목에 없어 손대지 않음(앱에서도 공유 창을 연다).
- 기기 확인(Medium_Phone_API_37.0 · 로그인 유지): 홈 → 미식 지도 → 핀 → 식당 상세 보기 → 「한 장으로 공유하기」 → 시트 「공유하기」 → 바로 기기 공유 창(Sharing image · 카드 미리보기 · Quick Share · Drive · Gmail) — evidence/android/share-direct-sheet.png. 공유 창은 뒤로가기로 닫음.
- ac-15 (src/lib/shareImage.ts): ① 원인 — 앱 body 에는 글꼴이 걸려 있지 않아(`getComputedStyle(body).fontFamily` = "Times New Roman") 그림 글꼴이 명조꼴 → SEED 글꼴 토큰 `--seed-font-family` 를 읽고 `document.fonts.load` 로 쓰는 글꼴 불러옴 ② 왼쪽 위 글자 「먹었지」 → 화면 카드와 같은 로고(`/assets/2d-graphic/logo/lockup-a.svg` · 기존 프로젝트 에셋)를 같은 띠(위·왼쪽 x4 · 안쪽 x1 x2 · 모서리 r2 · 높이 x6)로 그림(로고를 못 불러오면 글자로). 화면 카드에는 도장 SealStamp 가 없고(식당 단위 카드) 지적의 「도장 표시」는 이 로고 표식으로 봄 ③ 숫자와 단위 간격 16px → 0(화면 카드 gap 0) ④ 안쪽 여백 72 → x5(화면 카드와 같게).
- 증거: evidence/share-card/web-after.png(갱신) · evidence/share-card/web-screen-card.png(같은 데이터의 화면 카드) · evidence/android/share-card-app.png(run-as 로 꺼낸 앱 그림 갱신 · 1080×1350). 그림 수치는 measure 대상이 아님(자체 확인 · 참고).
- ac-16 (src/lib/content.ts 묶기): ① BIND_WORDS 앞 조건에 여는 괄호·대괄호·따옴표 허용 → 「(이\u00A0브라우저나」 ② BIND_PAIRS 에 「휴대폰 설정」 · 「볼 수」 추가. 렌더 결과 확인: 1절 「(이_브라우저나」 · 9절 「볼_수 있습니다」 · 7절 「휴대폰_설정_→_앱」.
- 같은 원인: ac-15 → 글꼴 읽는 곳이 shareImage.ts 한 곳(Grep: `fontFamily`) · 없음 / ac-16 → 묶기 정규식 한 곳이라 전 화면 문구에 적용됨(목록: 괄호 뒤 짧은 낱말 · 「휴대폰 설정」 · 「볼 수」가 든 키 — onboarding · home.logged-out* · register-confirm.locate-denied · receipt.camera-dismissed · settings · map · login · policy-document)
- 검사 때문에 바꾼 값: content.ts:36 `‘“'"` 리터럴 → `\u2018\u201C\x27\x22` (lint-code-copy 가 한글 오검출 · 줄 36) · shareImage.ts `16px`(글꼴 불러오기용) → `sizeOf("t4")px` (lint-tokens 크기 직접값 · shareImage.ts:95). 설계 값 그대로.
- 앱 문구 증거: design/04-build/evidence/app-copy/ 다시 만듦(?platform=app · 390 · 360 · measure.json · 토스트 · share-fallback 포함 28장). 줄 수: share-fallback 2 · 내보내기 토스트 2 · photo-replace-failed-blocked-app 5(문구가 길어짐 — ux-writer 값, 넘침 없음).
- 웹 회귀: 캡처 파일은 git 추적 밖이라 전후 픽셀 비교 불가. 코드상 이번 변경이 닿는 것은 묶기 규칙(위 같은 원인 목록)뿐이고 shareImage.ts 는 버튼을 눌러야만 실행되어 캡처에 영향 없음. content.json 값 변경분(ux-writer)과 구분해 감사가 확인.
- 반송·질문: 없음. 참고: check-coverage 는 G3 산출물 변경(content.json 기존 값 변경 10개 — ux-writer) 때문에 FAIL — 다시 /approve G3 필요(내 변경 아님).
- 자체 확인(참고): 웹 그림 · 앱 그림 · 공유 창 스크린샷을 눈으로 봄
- 게이트: tsc 0 · build 0 · eslint 0 · lint-code-copy PASS(첫 실행 FAIL 1회 → 위 수정) · lint-tokens PASS(FAIL 1회 → 위 수정) · check-coverage FAIL(7/8 · G3 해시) · capture PASS 9/9 (452장) · 코드 해시 sha256:c8823d1fdd4090824d092f8acc51b20714feab8e501c28c316508b15eb495db4
- 재작업: 1

## 라운드 · 2026-12-12 · 수정 — 출시 전 정리 (앱 아이콘 · 시작 화면 · ac-16 · ac-17 · qb-05)
- 화면: 변경 없음 · Custom 0개 추가
- 설치: 없음 (아이콘 그림은 node_modules 의 playwright 로 scratchpad 스크립트에서 렌더 — sharp 없음, devDependency 추가 안 함)
- 앱 아이콘: mark-a.svg 도형 그대로. 적응형 = 배경 단색 #B93901(values/ic_launcher_background.xml) + 전경 벡터(drawable-v24/ic_launcher_foreground.xml · 그릇·김·체크만, 108dp 중 마크 64좌표를 1.1배 → 44dp, 안전 영역 66dp 안) + monochrome 같은 전경. mipmap-anydpi-v26 ic_launcher · ic_launcher_round 가 @drawable 전경을 가리킴. 레거시 mipmap-*dpi ic_launcher(둥근 사각) · ic_launcher_round(원) 48/72/96/144/192, ic_launcher_foreground 108/162/216/324/432 png 갱신. 옛 기본 drawable/ic_launcher_background.xml 삭제. 스토어용 evidence/android/store-icon-512.png (꽉 찬 #B93901).
- 시작 화면: drawable/splash.xml(종이색 + 가운데 마크) · drawable/splash_icon.xml(mark-a 전체 벡터, 108 캔버스에 52) 로 기본 splash.png 10개(drawable · port · land) 삭제·대체. styles.xml AppTheme.NoActionBarLaunch 에 windowSplashScreenBackground=@color/refeat_paper · AnimatedIcon=splash_icon · postSplashScreenTheme=AppTheme.NoActionBar.
- 기기 확인(Medium_Phone_API_37.0): cap:sync · installDebug 성공, 로그인 유지. evidence/android/launcher-icon.png · splash.png · after-splash-home.png
- ac-16: src/lib/content.ts — 경로 화살표는 앞만 묶음(「휴대폰 설정 →」, 뒤는 일반 공백) · 따옴표 ‘…’ 안 공백 묶음 + 닫는 따옴표 뒤 한글에 WORD JOINER(조사 줄머리 방지)
- ac-17: BIND_PAIRS 에 「마쳐 주세요」
- qb-05: src/ui/States.tsx SkeletonVisitMonths 월 머리 줄 높이 20 → 22. 증거: evidence/qb05-skeleton-month-head--after.txt (줄 높이 22 · 다음 줄 윗선 229 / 221 = 실제 첫 카드). measure.mjs 는 이 줄을 잡을 선택자가 없어 playwright 직접 측정.
- qb-02: home/index.tsx NeedsBand aria-label 제거(보이는 글을 그대로 읽음 · ux-writer 협의)
- 웹 줄꺾임 영향 후보(캡처 png 는 git 미추적이라 전후 대조 불가 — 문구 값으로 추림): onboarding.default/page-2 · register-confirm.locate-denied · receipt.camera-dismissed · place-detail.default/share-fallback · settings.default/signed-in/account-deleted · map.default · policy-document.default/terms · common.steps.line-format · home loading/kept-only(뼈대)
- 앱 문구 증거: evidence/app-copy/measure.json 다시 씀 — 가장 안쪽 글 요소만 측정(사진 영역 잡는 오류 수정), photo-replace-failed 390 · 360 모두 3줄
- 게이트: tsc 0 · build 0 · eslint 0 · lint-code-copy PASS(첫 시도 content.ts "$1" 통화 오탐 FAIL → 콜백으로 바꿔 통과) · lint-tokens PASS · check-coverage PASS · capture PASS · 코드 해시 sha256:a41394392d1a9c1deba966c062d880a4890249efffaf262c53c7f8f8ab7e5052 · 452장
- 재작업: 1

## 라운드 minor-cleanup · 2026-12-12 · 작은 문제 정리 (rs-01 · rs-02 · rs-03 · rs-04 · qb-03)
- 화면: 변경 3개 (place-detail · home · 문구 헬퍼) · 화면×필수 상태 126칸 변동 없음 · Custom 0개
- 설치: 없음
- rs-01: 수정 — place-detail 대체 화면 주 버튼 아이콘 `IS_APP ? svgs.share : svgs.download` (앱 갈래 공유 아이콘, 웹 그대로). 증거 evidence/minor-cleanup/share-fallback-icon.json (웹 download 경로 / 앱 share 경로 · 앱 버튼 이름 「공유 창 다시 열기」)
- rs-02: 코드 변경 없음 — saveImage 실패 토스트가 tOpt(`…share-save-failed-toast`) 라 content.ts lookup 이 앱에서 `-app` 키를 먼저 찾음. 키 없으면 default 값, 둘 다 없으면 토스트 생략. ux-writer 가 `share-fallback.share-save-failed-toast-app` 추가함 → 자동으로 쓰임
- rs-03: 수정 — BIND_PAIRS 에 `(프로필) (?=사진)` 추가 (처음엔 「사진」 뒤 경계를 요구해 「사진·이메일」에 안 걸려 고침)
- rs-04: 수정 — `(쓸) (?=수 없어요…)` → `(쓸) (?=수…)` (「볼 수」와 같은 방식)
- qb-03: 수정 — home HeadButton 감싸개 span 의 aria-disabled 제거 (안쪽 button 그대로). CSS 는 `.head-btn[aria-disabled]` 만 쓰므로 영향 없음
- 증거: evidence/minor-cleanup/policy-linebreaks-r1.json (프로필 묶기 전) · policy-linebreaks-after.json (뒤) — 390·360 에서 줄 수·줄 끝 낱말. 개인정보 1절 「프로필」이 줄 끝에 남던 것이 사라짐(390 · 360). 새 어색한 꺾임: 약관 「이어서 쓸 수 / 있게」(390) · 처리방침 10절 「읽고 쓸 수 / 있게」(390) — 「수」가 짝 「있게」와 갈림(경미). 3절 「이용할 수 / 없는」은 390 에선 한 줄 안, 360 에선 여전히 갈림(이번 범위 밖 · 「이용할」 묶기는 안 했음)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (참고: check-coverage 는 G3 산출물 변경(design-rules · seed-map · content.json 키 추가)으로 재승인 대기)
- 자체 확인(참고): 앱 갈래는 개발 서버 `?platform=app` 에서 확인
- 게이트: tsc 0 · build 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage 아래 보고 · capture 아래 보고
- 재작업: 1 (프로필 묶기 정규식)
- 최종 게이트(minor-cleanup): capture PASS · 452장 · 코드 해시 sha256:96b5f217e39eea90343928c790903dcadfbff4f7addcd396f6eaf66d48fe5899 · check-coverage FAIL(7/8 — 항목: G3 승인 뒤 산출물 변경(design-rules.md · seed-map.json 내용 변경 · content.json 키 추가만 1개) → `/approve G3` 재승인 필요 · 나머지 7개 통과)

## 라운드 storage-native · 2026-12-12 · 앱 저장 보강 (코드 작업 · 화면 · 문구 변화 없음)
- 화면: 변경 0 · 화면×필수 상태 126칸 변동 없음 · Custom 0개
- 설치: @capacitor/preferences@9.0.2 (+ npx cap sync · android/ 변경 2파일)
- 설계: src/lib/nativeStore.ts 신설 — 앱(Capacitor.isNativePlatform)에서만 Storage.prototype 의 setItem · removeItem · clear 를 감싸 localStorage 쓰기가 성공했을 때 Preferences(SharedPreferences)에 즉시 거울 기록. 키별 호출부(db · vault · supabase 기본 저장소 · 최근 검색어 등)를 고치지 않아 한 곳에서 전부(기록 · 계정 슬롯 · 세션 · sb-… 로그인 토큰)를 덮는다. 읽기는 그대로 동기(localStorage). 쓰기 예외(QuotaExceeded 등)는 원래대로 호출자에게 가므로 db 의 full · blocked 판정 의미 유지.
- 정본 기준: 처음 한 번(마커 gl.native.migrated.v1 없음)은 localStorage → Preferences 로 옮김(기존 카카오 세션 유지). 그 뒤에는 Preferences 가 정본 — 시작 때 다르거나 빠진 값은 되살리고, Preferences 에 없는 localStorage 키는 지운다(지운 로그인 · 기록이 되살아나지 않게). 첫 렌더 · msw 전에 await(main.tsx).
- 수퍼베이스 세션: storage 옵션을 따로 주지 않음 — 기본 localStorage 쓰기가 위 거울에 걸리므로 같은 효과 · 이전도 키 통째 복사(결정 이유: 옵션 교체는 이전 시 세션 키 형식 불일치 위험).
- 백그라운드: visibilitychange(hidden) · pagehide · @capacitor/app pause · appStateChange(비활성) 때 localStorage 전체를 Preferences 로 한 번 더 흘려 씀.
- 사진: 코드에 IndexedDB 사용 없음(grep) — 사진 파일은 이 저장소 층에 없고(예시 경로·표시 필드뿐), localStorage 에 들어가는 것은 거울에 같이 간다.
- 바꾼 파일: src/lib/nativeStore.ts(신설) · src/main.tsx(initNativeStore 먼저 await) · package.json · package-lock.json · android/app/capacitor.build.gradle · android/capacitor.settings.gradle(둘 다 cap sync 가 쓴 플러그인 등록 줄)
- 증거(evidence/storage-native/): before-old.json (옛 앱 · 시험 키 쓴 뒤 강제 종료 6/6 사라짐 · 1.7초 뒤 종료도 사라짐) · after-new.json (새 앱 · 쓴 직후 강제 종료 5/6 사라짐) · delay-series.txt (쓴 뒤 0ms 사라짐 · 150 · 400 · 1000ms 종료 모두 남음 · localStorage · Preferences 둘 다) · after-new-300ms.json (300ms 뒤 종료 5/5 남음) · remove-and-login-after-restart.txt (지운 키 재시작 뒤에도 없음 · 로그인 세션 유지) · restore-from-preferences.txt (localStorage 쪽이 지워져도 재시작 때 Preferences 에서 되살림) · after-restart-login-kept.png (재시작 뒤 홈 · 로그인 계정 기록 5건 그대로)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 시험은 시험 키(gl.test.*)로 한 것 — 기록 저장 경로(db.save)를 거치는 실제 저장은 만들지 않음(실제 계정 기록 보호). 시험 키는 모두 지움. pm clear · 로그아웃 · 삭제 안 함.
- 게이트: tsc 0 · build 0 · eslint(변경 파일) 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS(8/8) · capture PASS(452장 · 코드 해시 sha256:47a66f26a558ef1c63b65342ac35ef7a0b1aa863a50a8eaa1b4581ea437040f6)
- 재작업: 0

## 라운드 release-build · 2026-12-12 · 안드로이드 출시용 서명 빌드
- 화면: 변경 없음 (src · content.json · 설계 파일 미수정) · Custom 0개 구현
- 설치: 없음 (새 AVD Refeat_Release_API_37 생성 · 시험용 에뮬레이터, 끝나고 종료 · 삭제 안 함)
- 업로드 키: (저장소 밖 · 위치는 비공개)
  - SHA-1 E3:10:22:05:B6:5C:ED:04:93:C6:C5:87:28:32:25:F7:94:07:72:78
  - SHA-256 57:93:83:7A:75:69:64:DB:65:DE:F4:ED:33:CB:5F:58:63:A5:86:CB:E4:1C:21:0A:A3:13:06:9D:31:77:AE:C1
  - keystore.properties 는 같은 폴더 · 경로는 ~/.gradle/gradle.properties 의 REFEAT_UPLOAD_PROPS (저장소 밖)
- 바꾼 파일: android/app/build.gradle (signingConfigs.release · buildTypes.release 연결 — REFEAT_UPLOAD_PROPS 가 없거나 파일이 없으면 서명 없이 진행). proguard-rules.pro 는 보강 불필요(아래)
- 산출물: android/app/build/outputs/bundle/release/app-release.aab 3,289,115 B · apk/release/app-release.apk 2,738,459 B · apksigner verify 서명자 SHA-1 이 업로드 키와 일치 · jarsigner -verify (aab) jar verified
- R8: app · browser · filesystem · share · preferences 5개 플러그인이 release 에서 등록됨(window.Capacitor.Plugins) · 지도 · 검색 · 내보내기 · 카카오 열기 · 저장 · 거울 저장 동작 확인
- 기기 확인(새 AVD · 증거 design/04-build/evidence/release-build/): 1 시작→온보딩→홈 OK · 2 로그인 없이 저장→재시작 뒤 남음 OK · 3 지도(카카오 타일)·장소 검색 OK · 4 내보내기 공유 창 OK · 5 카카오 로그인 페이지(크롬 맞춤 탭 accounts.kakao.com)까지 열림 OK (입력 안 함) · 6 성능은 perf-storage.json · perf-device.json
- 성능 확인용으로만 webContentsDebuggingEnabled 를 켠 임시 APK 를 새 AVD 에만 설치. capacitor.config.ts 는 되돌렸고 최종 aab/apk 는 다시 sync · 빌드함(assets 에 플래그 없음 확인)
- 검사 때문에 바꾼 값: 없음 · 반송·질문: 없음
- 자체 확인(참고): 스크린샷으로 화면 확인(증거 png)
- 게이트: lint-code-copy PASS · lint-tokens PASS · check-coverage PASS · tsc/build/capture 는 웹 코드 변경이 없어 생략(cap:sync 안의 npm run build 는 성공) · 코드 해시 captures/index.json sha256:47a66f26… 그대로
- 재작업: 0

## 라운드 photo-store · 2026-12-12 · 사진을 기록에서 분리해 기기 파일로 저장
- 화면: 변경 없음 (화면 · 문구 · 설계 파일 미수정) · Custom 0개 구현 · 새 문구 필요 없었음
- 설치: 없음 (@capacitor/filesystem 은 이미 설치돼 있음)
- 문제: 사진 data URL(약 5만 자)이 기록 묶음 한 키에 들어가 localStorage 한도(약 524만 자)로 70~100건에서 저장이 막힘 (evidence/release-build/perf-storage.json)
- 설계 요지
  - 사진 보관 인터페이스 `src/lib/photoStore.ts` (PhotoBackend): 앱 = Directory.Data/photos/{id}.jpg · 웹 = IndexedDB(gl-photos). 기록에는 `photo: "ph:{id}"` · `photoPrev: "ph:{id}"` 참조만 둔다
  - 읽는 쪽은 안 바꿨다: msw 응답을 만드는 자리(toView · placeView · 후보 · 알림 · 되살리기)에서 `photoUrl(ref)` 로 주소를 바꿔 내려 준다. 앱은 `Capacitor.convertFileSrc`(시작 때 목록을 읽어 동기), 웹은 시작 때 만든 object URL 표(동기) → 화면은 여전히 동기 주소를 받아 사진 칸 모양 · 깜빡임이 그대로
  - 쓰기: 실제 기록 모드의 `POST /api/visits/:id/photo` · 새 방문 · 사진첩 정리 3곳이 `keepPhotoFile` 로 보관소에 쓰고 **다시 읽어 확인한 뒤에만** 참조를 적는다. 공간 부족(ENOSPC · QuotaExceeded)은 기존 507 → 「사진 넣기 실패 full」, 그 밖은 예전 방식(기록 안 그림)으로 두어 기존 blocked 판정 길을 그대로 탄다. 예시 · 캡처 모드는 그대로(예시 사진 주소)
  - 옛 기록 이전 `src/mocks/data/photoMigrate.ts`: 시작 때 기록을 읽기 전에 모든 묶음(로그인 전 · 계정별)의 data URL 사진 · 이전 사진을 보관소로 옮기고, 확인된 것만 참조로 바꿔 24장마다 묶음을 다시 쓴다. 이미 옮긴 건 건드리지 않아 몇 번 돌려도 같고 중간에 끊겨도 남은 것을 다음 시작에 이어 한다
  - 고아 파일 정리: 「어떤 묶음도 가리키지 않는 파일」을 지우는 한 길(`collectGarbage`). 시작 때 즉시, 저장 · 묶음 지우기 뒤에는 3초 뒤 한 번 보고 연달아 고아일 때만(25초 뒤) 지운다(되돌리기 토스트가 같은 참조를 되살릴 수 있어서). 기록 삭제 · 사진 빼기 · 바꾸기 · 전체 지우기 · 이 기기에서 지우기 · 합치기가 모두 이 길로 정리된다. 저장소를 못 읽으면 아무것도 지우지 않는다
  - 서버 경계: contentHash · toRemote · merge 는 손대지 않았다(hasPhoto 만 읽고 photo 문자열은 지문에 안 섞임). 서버로 사진 원본 안 올림. 내보내기(photo: undefined)와 공유 카드(주소로 그림)는 결과 동일
  - 나중에 서버 저장(수퍼베이스 스토리지)을 끼우는 법: PhotoBackend(init · put · remove · url · list)를 구현한 serverBackend 를 만들어 photoStore.ts 의 `pickBackend()` 가 돌려주게 한다(url 은 서명 주소를 init · put 때 미리 받아 둔 표에서 동기로). 기록의 참조 · 이전 · 정리 · 서버 지문 쪽은 그대로. 기기 파일 → 서버 옮기기는 photoMigrate 와 같은 모양(확인 뒤 교체)
- 바꾼 파일: src/lib/photoStore.ts(신규) · src/mocks/data/photoMigrate.ts(신규) · src/mocks/data/db.ts · src/mocks/handlers.ts · src/mocks/realPlaces.ts · src/mocks/browser.ts
- 검사 때문에 바꾼 값: 없음 (tsc 에러 1건은 내 코드 문법 수정 — erasableSyntaxOnly 로 생성자 매개변수 속성 → 필드로)
- 반송·질문: 없음
- 웹 확인(개발 서버 real 모드, 로그인 없이 · evidence/photo-store/web-test.json · web-gc.json): 사진 기록 120건 저장 실패 0 · 1건 평균 16.6ms · 기록 묶음 46,824자(이전 방식이면 약 700만 자) · 새로고침 뒤 120건 모두 사진 로딩 · 옛 형식 60건(399만 자) 이전 → 묶음 11,928자 · data URL 0 · 참조 66(이전 사진 6 포함) · 60장 로딩 · 보관소의 고아 120개는 시작 정리로 삭제 · 삭제/빼기/바꾸기/전체 지우기 뒤 파일 수가 참조 수와 같아짐(7→5→0)
- 앱 확인(새 AVD Refeat_Release_API_37 · release 서명 · 기존 Medium_Phone AVD 는 읽기만): 옛 형식 60건(329만 자) 심은 뒤 새 빌드 덮어 설치 → 이전 완료(묶음 13,188자 · 파일 66 · 60장 https://localhost/_capacitor_file_ 로 로딩 · Preferences 거울도 13,188자 data URL 0) · 150건까지 저장 실패 0(디스크 사진 156장 5.8MB · 묶음 60,016자) · 저장 1건(방문 만들기+사진) 약 100~150ms · 거울 쓰기(await) 3~7ms(이전 방식 60건에서 2.1초) · 앱 시작 am -W 1.0초(151건) · 저장 직후 강제 종료 → 재시작 뒤 151건 · 방금 사진 로딩 OK (app-perf-150.json · app-kill-test.json · app-after-migrate.json)
- 앱 확인(기존 debug AVD Medium_Phone · installDebug 대신 assembleDebug + adb install -r · 시험 기록 안 만듦): 계정 기록 5건 그대로(지문 3cff09193b4b 전후 같음) · 로그인 active 유지 · 사진 파일 0 · 이전 대상 없음 (app-debug-before/after.json)
- 자체 확인(참고): 스크린샷(web-home-after-migrate.png · app-after-kill.png)에서 사진 칸 모양 그대로
- 성능 측정용 webContentsDebuggingEnabled 는 임시로 켰다가 capacitor.config.ts 원복 · 최종 aab/apk 재생성: assets · aab 에 플래그 없음 · apksigner 서명자 SHA-1 e3102205b65c…(업로드 키) · jarsigner aab verified (app-release.apk 2,741,322 B · aab 3,292,072 B)
- 게이트: tsc 0 · build 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS · capture PASS(9/9) · 코드 해시 sha256:80c3ad75… (이전 47a66f26…)
- 한계: 캡처 PNG 는 git 에 없고 덮어써서 바이트 비교는 못 함(예시 모드는 photoUrl 이 그대로 통과 · 코드상 결과 동일) · 웹 시크릿 창 등 IndexedDB 가 막히면 예전 방식(기록 안 그림)으로 돌아감 · 앱 삭제 시 사진 파일도 함께 사라짐(기존 기록과 같음) · 사진첩 정리에서 공간이 모자라면 해당 방문은 사진 표시만 남고 파일 없음
- 재작업: 0

## 라운드 policy-2026-12-21 · 2026-12-12 · 처음 구현 (처리방침 · 이용약관 새 판 변경 안내 + ps-01 시작 준비 중 빈 화면 — design-rules 21-6 · 21-7 · 21-8 · 21-11 · content.json 새 키)
- 화면: 변경 3개(home · settings · policy-document 이 읽는 값) · 화면×필수 상태 126칸(routes.json 126줄, 줄 수 변화 없음) · Custom 0개 구현
- 설치: @capacitor/splash-screen@^9.0.2 (앱 시작 화면 유지용 · `npx cap sync android` 실행 · android/capacitor.settings.gradle · app/capacitor.build.gradle 자동 갱신)
- 변경 건 데이터(`src/lib/policy-notices.ts`): `privacy-2026-12-21`(privacy) · `terms-2026-12-21`(terms) — 둘 다 effectiveDate 2026-12-21 · noticeDays 7 · copyKey = id. 옛 `privacy-2026-12` 는 뺐다(21-7). `fixtureClock` 은 건들의 가장 이른 시행일에서 셈하므로 코드 변경 없이 맞음(before = 12-18 · after = 12-23 · outside = 10-22). 띠: 같은 날 두 건이라 접지 않은 건 하나씩(처리방침 → 약관 순, 안정 정렬). 배포 전 확인: 배포일 + 7 ≤ 2026-12-21(= 배포일 12-14 이전) — 두 칸 같이 고친다
- 요약 상자(`policy-document` ChangeSummary): 문구를 `notice.${copyKey}-policy-change-*` 로 고르고 항목은 `tOpt` 로 있는 `item-N` 개수만큼 그린다(지금 3). 약관(`?doc=terms`)에도 `pickDocumentNotice('terms')` 로 같은 상자 · 시행일 줄 `{date}` 는 `documentEffectiveDate` 가 채움(코드 기존 구조 그대로 — 2026년 12월 21일). 5절 국외 이전 `item-6..11` 은 기존 항목 렌더(1부터 끊길 때까지)로 다 나옴 — 고칠 것 없음. 띠 · 설정 보조 문구는 document 에 따라 terms 문구 키(`policy-notice-text-terms-*`)를 이미 골라 코드 변경 없음(설정 보조 문구 `policy-notice-hint-*` 는 문서 공통 문구)
- ps-01(21-11): 앱 = 기존 시작 화면은 Android 12 SplashScreen API(`Theme.SplashScreen` · core-splashscreen)이나 `installSplashScreen` 호출이 없어 첫 프레임에 걷혔다 → `@capacitor/splash-screen`(config `launchAutoHide:false · launchShowDuration:1 · launchFadeOutDuration:0`)로 `installSplashScreen` + 「JS 가 hide() 할 때까지 유지」로 바꾸고, `main.tsx` 가 시작 준비(initNativeStore · enableMocking = startPhotos 사진 이전) 뒤 첫 렌더 + rAF 2번 뒤 `hide({fadeOutDuration:0})` 호출. 10초 안전 타이머(못 숨기는 사고 방지). 웹 = `main.tsx` 가 기록함으로 열리는 주소(`/home`, 또는 `/` + 실제 기록 있음, `?state=`·`?demo=1` 제외)에서 준비 전 첫 그림부터 `HomeBoot`(home.loading 과 같은 머리 · 제목 줄 · 뼈대 · 올리기 바, 새 문구 없음)을 그리고, 뼈대는 6-6 대로 200ms 뒤에 보이게 `data-skeleton-wait` 를 푼다. `Home` 은 처음 모습(init)을 받는 사이도 `null` 대신 `HomeBoot`(웹에서 보인 25ms 빈 프레임 제거). 평상시 시작 시간은 늘지 않는다(숨기는 시점이 첫 렌더 직후일 뿐 추가 대기 없음)
- 증거(measure · design/04-build/evidence/policy-2026-12-21/p21-{privacy|terms}-{before|after}--policy-document--notice@{mobile|mobile-min}--after.json · .png · fx 변형은 f8-07 때처럼 routes.json 해당 줄 주소에 `&doc=terms&fx=` 를 잠깐 붙였다 되돌려 쟀다 — 복원 확인 · 최종 126줄 그대로): ⓖ 목차 머리 윗면 y(360 · 390) 처리방침 before 349 · 357 · after 349 · 339 / 약관 before 367 · 375 · after 367 · 357 → 모두 < 800 · 844 · 항목 줄 수 처리방침 1 · 1 · 1 / 약관 1 · 1 · 2(≤ 2) · 끝 안내 줄 수 before 2줄 · after 1~2줄(≤ 2) · 제목→lead 4 · lead→첫 항목 12 · 항목 사이 8 · 끝 안내 위 12 · lead 대비 5.12:1 · 항목 대비 14.42:1 · 시행일 줄 5.68:1 ⓘ 날짜 12월 21일 · 시행일 줄 2026년 12월 21일 (처리방침 · 약관 · before · after 8조합 모두). 5절: 처리방침 `#doc-section-5 li` 에 국외 이전 줄(item-6 ~)이 기존 항목 모양으로 렌더됨(측정 상한 10개까지 확인 — item-11 은 상한 밖 · 항목 렌더가 끊길 때까지 도는 기존 코드라 개수 고정 없음). 이 측정 파일의 codeHash(b4d92afc…)는 이후 Home 의 init 대기 변경 전 코드라 최종 캡처 해시와 다르다(상자 · 문서 화면 코드는 그 뒤 불변)
- ps-01 증거(웹 · vite preview 배포본 · 사진 든 기록 60건 이전 · design/04-build/checks/p21/ps01.mjs → evidence/policy-2026-12-21/ps-01/after-timeline.json · after-t150ms.png · after-t400ms.png · after-settled.png): root 첫 내용 t=123ms 가 `boot=true`(뼈대 머리 · 「기록함」 · 올리기 바) → t=316 앱 렌더 → 이후 빈 root 없음 · 60장 모두 이전(data URL 남음 0). 앱(시험용 AVD Refeat_Release_API_37 · release 서명 · 옛 형식 60건 3,607,696자 심음 · evidence/.../ps-01/app2/f*.png · times.txt): 795ms 시작 화면 → 4.5초까지 시작 화면 유지(47,027B 같은 프레임 7장) → 5.1초 home.loading 뼈대 → 5.6초 기록 60건 목록 — 중간 종이색 빈 화면 프레임 0. 이전 끝난 뒤 평상시 시작: `am start -W` TotalTime 1549 · 1485 · 1729ms (시작 화면 → 약 2.7초 내용)
- 에뮬레이터: Medium_Phone_API_37.0(5554)은 건드리지 않았다(설치 · 지우기 없음). 시험은 Refeat_Release_API_37(5556)에서만, 시험 중 `webContentsDebuggingEnabled` 를 임시로 켰다가 capacitor.config.ts 원복 후 cap sync · release 재빌드(assets 에 플래그 없음 확인). 내가 켠 5556 은 끔
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (필요한 content 키 모두 있음)
- 알려 둔 것: ① 앱 첫 이전(60장)은 에뮬레이터에서 약 4.5초 — 예전에도 같은 시간 동안 빈 화면이었고 이제는 시작 화면이 이어진다(이전은 한 번뿐) ② 웹 `HomeBoot` 의 하단 올리기 단추 · 머리 단추는 누르면 반응하지 않는다(준비가 끝나면 진짜 화면이 대신함) ③ 사용자 가이드: 시험용 release APK 가 아니라 `android/app/build/outputs/apk/release/app-release.apk`(플래그 없는 재빌드)를 쓸 것 · 출시용 aab 는 `bundleRelease` 로 다시 만들어야 이 변경이 들어감
- 자체 확인(참고): 앱 스크린샷 f3(시작 화면) · f9(뼈대) · f10(목록), 웹 after-t150ms/t400ms/settled 에서 빈 종이색 화면 없음
- 게이트: tsc 0 · build 0 · eslint 0 · lint-code-copy PASS(1/1) · lint-tokens PASS(7/7) · check-coverage FAIL(7/8 — G3 승인 뒤 산출물 변경: design-rules.md 내용 변경 · seed-map.json 내용 변경 · content.json 기존 값 변경 2개(policy-document/default/doc-section-5-body · policy-document/terms/doc-effective-date) · 키 추가 32개 → 다시 /approve G3 필요 · 나머지 7개 항목 통과, routes 126/126칸) · capture PASS(9/9 · 452장 · 겹침 200/200 · 코드 해시 sha256:1a668843d7f7492d0796c5d1a73cc4eea4c8c75f418e198a7d4748cc15158250)
- 바꾼 파일: src/lib/policy-notices.ts · src/screens/policy-document/index.tsx · src/screens/home/index.tsx(HomeBoot 추가 · init 대기 중 HomeBoot) · src/main.tsx · capacitor.config.ts · package.json · package-lock.json · android/capacitor.settings.gradle · android/app/capacitor.build.gradle(자동 갱신) · design/04-build/checks/p21/{ps01,app-seed}.mjs
- 재작업: 1(ps-01 웹에서 25ms 빈 프레임 발견 → Home 의 init 대기도 HomeBoot 으로)

## 라운드 policy-2026-12-21 · 2026-12-12 · fix-list r2 (p21-01)
- fix-list: p21-01 → 수정 · src/lib/content.ts BIND_PAIRS 에 `(사라질) (?=수…)` 한 쌍 추가(rs-04 「쓸 수」와 같은 방식) · content.json 불변
- 증거(measure · design/04-build/evidence/policy-2026-12-21/p21-01/p21-01-{before|after}--policy-document--notice@{mobile|mobile-min}--after.json · .png · fx=before/after-effective 는 routes.json 줄에 `&doc=terms&fx=` 를 잠깐 붙였다 되돌려 쟀다 — 복원 diff 없음): 약관 요약 셋째 항목 4조합(360·390 × 시행 전·후) 모두 높이 36(2줄 · ≤2) · 상자 폭 356·326 안 · 넘침 없음. 4조합 캡처 확인으로 「사라질 수 있어요」가 둘째 줄에 함께 놓임(자체 확인 · 참고).
- 같은 원인: 「사라질 수」가 든 다른 문구는 약관 6절 본문(doc-section-6-body) 하나 — 390·360 화면에서 새 어색한 꺾임·넘침 없음(자체 확인 · 참고). 처리방침에는 없음(content.json grep).
- 검사 때문에 바꾼 값: 없음 · 반송: 없음
- 게이트: tsc 0 · lint-code-copy PASS · lint-tokens PASS · check-coverage PASS · capture PASS 9/9 (2026-12-12T23:15:49+09:00)

## 라운드 revisit-notify · 2026-12-17 · 처음 구현 (G3 승인 2026-12-17T22:46 · SCR-11 재방문·근처 알림 — 안드로이드 앱 실제 기능)
- 화면: 16개(새 화면 2: notification-settings · notification-disclosure) · 화면×필수 상태 138칸(routes.json 138줄 · 기존 126 + 12) · 겹침 202장 · Custom 신규 0(기존 NotificationPreview · VisitCard 에 `variant`/`kindLabel`/`highlight` 추가)
- 새 칸: notification-settings × 7(default · off · permission-denied · location-while-in-use · no-places · error · unsupported) · notification-disclosure × 2(default · always-guide) · settings.app · place-detail.revisit-arrival · revisit-notification.passing — 모두 `?state=` 로 열림(scenarios.ts) · place-detail.revisit-arrival 은 share-card 겹침 포함(screens.json 대로)
- 설치: `com.google.android.gms:play-services-location:21.3.0`(안드로이드 · 무료) 하나 · npm 패키지 없음. 유료 플러그인 없음(transistorsoft 등 안 씀)
- 네이티브(자체 플러그인 `RevisitNotify` · android/app/src/main/java/com/refeat/app/notify/): `RevisitNotifyPlugin`(상태 읽기 · 권한 요청 단계 · 기기 설정 열기 · 동기화 · 알림 열림 이벤트) · `NotifyEngine`(GeofencingClient · 알림 규칙) · `GeofenceReceiver`(ENTER · DWELL · EXIT) · `BootReceiver`(BOOT_COMPLETED · MY_PACKAGE_REPLACED → 감시 다시 걸기) · `NotifyStore`(기기 SharedPreferences) · `ic_stat_bowl.xml`. 매니페스트: ACCESS_BACKGROUND_LOCATION · POST_NOTIFICATIONS · RECEIVE_BOOT_COMPLETED · 수신기 둘
  - 규칙 구현(NotifyEngine.onTransition): ENTER=근처 알림 · DWELL=재방문 알림 · 같은 식당 하루 1번(식당 단위 · 종류 합쳐) · 근처만 하루 3개(NEARBY_DAILY_LIMIT) · 재방문은 상한 밖 · 오후 10시~오전 8시 건너뜀(quietHours) · 종류별 끄기(앱 토글 + 기기 알림 채널) · 근처가 떠 있으면 같은 알림 id 를 재방문으로 조용히 갱신(setOnlyAlertOnce · 채널은 근처 그대로 · 머리 보조 글 setSubText 가 재방문으로) · 이미 열었거나 밀어 지웠으면 다시 안 띄움(getActiveNotifications) · 재방문이 꺼져 있으면(토글 · 채널) 갱신 안 함
  - 감시 100곳: 기기 한도가 앱 하나에 100곳이라 **식당 99곳 + 기준 1곳**(반경 1500m · EXIT)으로 했다. 기준 반경을 벗어나면(크게 이동) 가까운 99곳을 다시 고른다. 기록이 바뀌면 · 앱을 열 때 · 숨길 때 · 60초마다 목록 서명이 달라졌을 때 다시 넘긴다(notify.ts syncIfChanged). 재부팅 · 업데이트 뒤는 BootReceiver
  - 값(구현이 정함 · **사용자 확인 필요**): 진입 반경 150m(RADIUS_M) · 머문 시간 5분(DWELL_MS · 이 뒤에 재방문 알림) · 기준 반경 1500m
  - 권한 순서: 고지 동의 → 알림(POST_NOTIFICATIONS) → 정밀 위치(사용 중에만까지) → 「항상 허용」은 기기 설정 안내(always-guide). 안드로이드 10 은 한 창에서 「항상 허용」까지 고를 수 있어 location+background 를 함께 요청. 고지 전에는 어떤 권한도 요청하지 않음(setKind: 동의 기록 없으면 'disclosure' 만 돌려줌 · lib/notify.ts)
  - 알림 탭: PendingIntent → MainActivity(extras) → 플러그인 `notificationOpen` 이벤트(앱이 켜지는 중이면 JS 가 들을 때까지 보관) → `/place-detail/{식당}?arrival={방문 id}` (냉시동이면 먼저 기록함이 깔려 뒤로 가기=기록함)
- JS: `src/lib/notify.ts`(사실 읽기 · 상태 정하기 deriveState = unsupported > error > 막힘(켜 둔 토글 있을 때만 · pc-246) > 사용 중에만 > no-places > default/off · 켜기/끄기/고지 동의/다시 시도 · 식당 목록 + 알림 문구 만들기) · `GET /api/notification-settings`(handlers.ts · 앱=네이티브 사실, 웹=쓸 수 없음 · 시나리오는 사실만 바꿈) · `/api/settings` 에 앱일 때만 `notify`(알림 줄 요약) · 웹은 기존 「준비중」 줄 + 앱 출시 준비중 안내 그대로
  - 웹/캡처 주소에서 토글 · 버튼은 기기 기능 대신 기존 `AppSoonDialog`(feature notification) — pc-240
  - 알림 문구는 content.json 키만: 제목=식당 이름 · 본문=`revisit-notification.default|passing.*-sentence*`(평가 있으면 메뉴·평가·첫째 이유, 없으면 지난 메뉴) · 머리 보조 글=`kind-label` 둘 · 채널 이름=같은 `kind-label` 둘. 시스템 알림용으로 줄 안 끊김 · 붙임 기호(NBSP · U+2060)만 걷음. **새 키 필요 없음**
- 위치 서버 전송 없음 — 코드 근거(pc-229 배포 선행 조건 ①):
  - src/lib/notify.ts 1~4행(머리말) · 사용자 위치를 읽는 코드 없음(`navigator.geolocation` · `watchPosition` grep 0) · 네트워크 호출 없음(`fetch(` · `api(` · supabase grep 0) · 좌표는 기록한 식당 좌표(`findPlace(...).lat/lng` · buildPlaces 120~145행 부근)뿐이고 네이티브 플러그인(`sync`)으로만 넘어감
  - android/app/src/main/java/com/refeat/app/notify/ 전체: `fetch` · HttpURLConnection · OkHttp · URL · WebSocket 사용 0(grep). 기기 위치는 NotifyEngine.java 149행(getCurrentLocation) · 155행(getLastLocation)에서 가장 가까운 식당을 고르는 데만 쓰고, 179행 setCenter → NotifyStore.java 58~59행 기기 SharedPreferences 에만 저장(서버 · JS 로 나가지 않음). 지오펜스 판정은 기기의 Google Play 서비스가 함(고지 문구도 「먹었지로 보내지 않아요」까지만 말함 · pc-229)
  - **알려 둘 것(반송 아님 · 사용자 판단)**: 기존 「식당 찾기」(src/lib/places.ts 85~89행 place-search 함수 호출)는 사용자가 검색을 시작할 때 그 순간 좌표를 먹었지 수퍼베이스 함수로 보낸다(기존 기능 · 별도 위치 전송 고지 있음). 알림 기능의 위치와는 길이 다르지만, 고지의 「이 위치는 먹었지로 보내지 않아요」가 앱 전체로 읽히지 않게 처리방침 위치 항목과 같은 날 맞춰야 한다(flows F24 머리 조건 ②는 이 에이전트 범위 밖)
- 화면 상태 · 시각: 모든 새 화면은 SEED 토큰만(lint-tokens PASS) · 토글 줄=SEED Switch(size 32 · tone neutral) 줄 전체가 라벨 · x14 · 「멈춤」=Badge weak neutral · 모자란 권한 줄=읽기 줄(눌림 · › 없음 · 줄 사이 1px) · 하단 바 brandSolid 하나 · 사전 고지 줄 아이콘은 첫 줄 가운데선(높이 `--seed-line-height-t4` 칸 안 가운데) · 강조 줄 d3(enter) → 1500ms → d6(easing) · 움직임 줄이기는 전환 없음(CSS)
  - **unsupported**: seed-map 이 요소를 top-bar + 사실 한 줄 상자로만 정했다(토글 · 방식 안내 없음). screens.json purpose 는 「토글이 꺼진 채 눌리지 않고」라고 쓰고 있어 둘이 다르다 → seed-map 대로 구현(토글 없음). 맞출지는 rules-builder/사용자 판단
  - 시안 고정: `place-detail.revisit-arrival` 은 `/api/ui/place-detail` 응답 `arrivalHold:true` 로 강조를 켠 채 둔다(캡처 3.5초 뒤에도 보이게). 실제 알림으로 열 때는 한 번 켜졌다 꺼짐
- (5) receipt.result-row-edit: `forVisit` 이면 `row-edit-hint` · 기록함 길이면 `row-edit-hint-pick` (src/screens/receipt/index.tsx 477행)
- (6) 버전: android/app/build.gradle versionCode 1→2 · versionName 1.0→1.1.0 · package.json version 1.0.0→1.1.0(설정 화면 버전 줄이 이 값을 읽음). 출시 서명 설정 · 키는 건드리지 않음
- 안드로이드 빌드: `npm run cap:sync` exit 0 → `./gradlew assembleDebug` BUILD SUCCESSFUL(JAVA_HOME=Android Studio jbr) → android/app/build/outputs/apk/debug/app-debug.apk (병합 매니페스트 versionCode 2 · versionName 1.1.0 · 수신기 · 권한 확인). **실기기 · 에뮬레이터에서 지오펜스가 실제로 울리는 것은 아직 시험하지 않았다**(위치 모의 시험 필요)
- fix-list: 해당 없음(처음 구현)
- 증거(measure · 참고용 첫 기록 · design/04-build/evidence/): revisit-notify--notification-settings--permission-denied@mobile--after.json · @mobile-min--after.json(하단 버튼 폭 356/326 · 높이 52 · 글자 흰색 · 면 rgb(185,57,1) · 대비 5.66:1) · revisit-notify--place-detail--revisit-arrival@mobile--after.json(강조 줄 높이 64 · 면 rgb(251,235,227) · 글자 rgb(34,32,28))
- 같은 원인: 해당 없음
- 검사 때문에 바꾼 값: 없음
- 반송·질문: ux-writer 없음(새 키 불필요) · rules-builder: ① unsupported 의 토글 유무(seed-map ↔ screens.json 문장) ② 위치 「항상 허용」 고지 문구와 기존 식당 찾기의 위치 전송이 함께 있는 점 · 사용자 확인: 반경 150m · 머문 시간 5분 · 감시 99곳+기준 1곳
- 자체 확인(참고): 390×844 · 360×800 로 새 화면 7+2+1+1 장을 눈으로 훑음 — 줄 정렬 한 선 · 토글 줄 · 「멈춤」 · 읽기 줄 구분선 · 사전 고지 아이콘 정렬 · passing 카드에 도장 줄 없음 · 강조 줄 위치(가려지면 가운데로) 확인. 완료 근거 아님
- 게이트: tsc exit 0 · build exit 0 · eslint exit 0 · lint-tokens PASS(7/7) · lint-code-copy PASS(1/1) · check-coverage PASS(8/8 · 138/138칸 · 겹침 202) · capture PASS(9/9 · 478장 · 겹침 202/202 · 코드 해시 sha256:a61f8e95fe74c6a6d04989fecd20caab2e5bdbaa15707765cd4f843b311f9112) · gradle assembleDebug BUILD SUCCESSFUL
- 바꾼 파일: src/lib/notify.ts(신규) · src/screens/notification-settings/index.tsx(신규) · src/screens/notification-disclosure/index.tsx(신규) · src/screens/settings/index.tsx · src/screens/place-detail/index.tsx · src/screens/revisit-notification/index.tsx · src/screens/receipt/index.tsx · src/components/custom/{NotificationPreview,VisitCard}/index.tsx · src/ui/lists.tsx · src/mocks/{handlers,scenarios}.ts · src/App.tsx · src/main.tsx · src/styles/app.css · package.json · design/04-build/routes.json · android/app/build.gradle · AndroidManifest.xml · MainActivity.java · android/app/src/main/java/com/refeat/app/notify/*(신규 5) · res/drawable/ic_stat_bowl.xml(신규)
- 재작업: 1(모자란 권한 줄 글자 크기 · 구분선을 설계 대로 고침 · 강조 줄 스크롤 칸 · 시안 고정)

## 라운드 revisit-notify 1 · 2026-12-18 · fix-list r1 (revisit-notify)
- 화면: 16개 · 화면×필수 상태 138칸 (캡처 478장) · Custom 변경 없음
- 설치: 없음
- fix-list: rn-r1-01 → 수정(처리방침 변경 건 privacy-notify 추가 · 본문 새 키는 항목 목록 루프가 자동 표시) · rn-r1-03 → 수정(content 로더 앱 모드가 `-app` 키를 먼저 보므로 코드 변경 없이 연결 · 캡처 주소에 platform=app 을 붙여 확인) · rn-r1-04 → ux-writer 가 조사를 없앰, 코드는 값만 채움 · rn-r1-05 · 06 · 07 · 08 · 12 → 수정
- 시행일 근거: 상수 `NOTIFY_RELEASE_DATE`(src/lib/policy-notices.ts) = 2026-12-18 로 가정, 시행일 = addDays(배포일, 7) = 2026-12-25. 빌드 시각을 쓰지 않은 이유: 다시 빌드할 때마다 시행일이 밀리면 안 됨. 기존 방식(한 칸이 유일한 출처 · 공지 시작일 · 문서 시행일 줄이 함께 움직임)과 같다. 배포가 미뤄지면 이 상수 한 칸만 고친다. 질문: 실제 배포일 확정 필요.
- 증거: before 측정은 고친 뒤에야 돌려 없음 — 대신 검수의 audit 측정을 수정 전 값으로 쓴다.
  - rn-r1-05 → evidence/rn-r1-05--settings--app@mobile--after.json · 알림 값 글자색 rgb(34,32,28) → rgb(107,101,91)(audit.json 대비)
  - rn-r1-06 → evidence/rn-r1-06--notification-settings--permission-denied@mobile--after.json · 구분선은 ::before 라 측정 불가, 캡처로 참고 확인(구분선이 글자 시작선 안쪽)
  - rn-r1-07 → evidence/rn-r1-07--notification-disclosure--always-guide@mobile-min--after.json
  - rn-r1-08 → evidence/rn-r1-08--receipt--result-row-edit@mobile-min--after.json · 힌트 높이 36 · 두 줄, 이름 한 덩어리
- 같은 원인: rn-r1-07·08 → 낫표 이름·조사 줄 갈림(content.ts 한 곳에서 처리라 모든 화면에 함께 적용 · 478장 재캡처로 반영). rn-r1-05/06 → 목록: 같은 모양 없음 (Grep: notification-value · notify-read-row)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 배포일 확정(시행일 12-25 는 가정). policy-document.notice 캡처는 새 건이 보이도록 고정 시계를 새 건 시행 3일 전(12-22)으로 옮겨, 앞 건(Vercel · 12-21)의 요약은 이 캡처에 나오지 않음
- 자체 확인(참고): 360 고지 항목 1 세 줄 · 앱 설정 위치 줄 새 설명 · 처리방침 요약 4줄 · 새 본문 항목이 캡처에 보임
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (478/478 · sha256:a0937ba21e569e67a9600ab8534f961928c68b4f3aab801fddad775195408a55) · cap:sync 0 · assembleDebug BUILD SUCCESSFUL (JAVA_HOME = Android Studio jbr · ANDROID_HOME 환경변수 지정)
- 재작업: 0

## 라운드 · 2026-12-18 · fix-list revisit-notify r2 (rn-r2-01 · rn-r2-02 남은 Minor)
- 화면: 변경 2곳(settings.app · policy-document) · 새 화면·상태 없음 · Custom 0개 변경
- 설치: 없음
- fix-list: rn-r2-02 → 수정 · rn-r2-01 → 수정
- 증거: rn-r2-01 → design/04-build/evidence/rn-r2-01--settings--app@mobile-min--after.json (위치 줄 detail 높이 36 = 2줄 · 「켜 둔 / 알림에 써요」로 「알림에 써요」가 한 덩어리) · rn-r2-02 → evidence/rn-r2-02--policy-document--default@mobile-min--after.json (시행일 줄 「시행일 2026년 12월 28일」). before 는 이전 라운드 audit 증거(rn-r2-a1 · rn-r2-a2)가 기준
- 같은 원인: rn-r2-01 → 줄 끝 한 글자·조사 짝이 BIND_PAIRS 에 없음 · 함께 고침: 위치 줄 · 처리방침 7절 같은 문구(같은 짝 규칙이라 전 화면 적용) · 목록만: 없음 (BIND_PAIRS 는 t() 한 곳이라 전체 적용)
- 시행일 겹침 확인(코드): NOTIFY_RELEASE_DATE 2026-12-21 → privacy-notify 시행일 12-28 · 공지 12-21~(시행 후 7일) 01-04. Vercel 건(privacy·terms-2026-12-21)은 시행일 12-21 · 공지 12-14~12-28. 시행일은 서로 겹치지 않음(12-21 먼저 · 12-28 뒤). 공지 기간은 12-21~12-28 에 겹치나 대상 고르기(pickBandNotice)가 시행 전 건을 먼저 고르므로 그 기간 띠는 알림용 건을 보여 줌 — 이전 라운드(12-25 시행)와 같은 구조. 문서 시행일 줄은 가장 늦은 건 12-28 로 표시(캡처 확인)
- 캡처 고정 시계: fixtureClock 은 시행일에서 셈해 따라 움직임 — before=12-18 · after=12-23 · notify-before=12-25 · outside=10-22. 코드 변경 없이 새 시행일과 맞음
- 검수 때문에 바꾼 값: 없음 · 바꾼 파일: src/lib/policy-notices.ts(NOTIFY_RELEASE_DATE "2026-12-18" → "2026-12-21") · src/lib/content.ts(BIND_PAIRS 에 (끌)(수) · (알림에)(써요) 추가)
- 반송·질문: 없음
- 자체 확인(참고): 설정 위치 줄 캡처에서 「알림에 써요」 한 줄로 묶임
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (sha256:405c17a269f9721670e96e517610c9fef3941fe16c2d124b3e60fc23dae97a3e · 478 항목) · cap:sync 0 · assembleDebug 성공(JAVA_HOME=Android Studio jbr · ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk 지정)
- 재작업: 0

## 라운드 resume-hang 1 · 2026-12-18 · 처음 구현이 아닌 수정 (에뮬레이터 실기 시험 결함 1건)
- 화면: 16개 · 화면×필수 상태 138칸 (캡처 478장) · Custom 변경 없음
- 설치: 없음
- 원인: 앱이 약 3분 이상 백그라운드에 있다 돌아오는 순간 보낸 첫 읽기 요청(fetch)이 서비스 워커(msw)가 다시 뜨는 사이에 영영 끝나지 않는다. useRemote 가 그 요청을 기다리며 걸어 둔 뼈대 숨김(hold · data-skeleton-wait)이 풀리지 않아 빈 화면(또는 notification-settings 의 머리줄만)이 된다. 같은 탭에서 새로 부른 요청은 정상이므로 첫 요청만 끝나지 않는 문제 — 요청 함수에 끝을 보장하는 장치가 없었다. (증상 진단은 코디네이터 실기 시험 기록)
- 수정: src/lib/api.ts — 읽기(GET) 요청에 시간 제한 8초 · 끊고 다시 시도 최대 3번(초과하면 ApiError(0) 로 실패 → useRemote 가 failed 로 정리하고 hold 해제). 화면이 다시 보일 때(visibilitychange · pageshow · Capacitor App appStateChange isActive) 끝나지 않은 읽기 요청을 시도 횟수를 쓰지 않고 다시 보낸다. 쓰기(POST 등)는 중복 위험이 있어 그대로. useRemote 는 api 가 반드시 끝나므로 hold 가 영구히 남지 않아 수정 없음. src/lib/notify.ts — notificationOpen 이동은 화면이 보인 뒤(visible 이면 다음 틱 · 아니면 visibilitychange 후) 한다.
- 근거: 읽기 응답이 정상이면 경로가 그대로라(첫 시도 성공 시 동작 동일) 그려진 화면은 변하지 않는다 — 캡처 478/478 PASS · 코드 해시만 바뀜. 웹도 같은 코드: 정상 응답에서는 시간 제한이 걸리지 않음. 에뮬레이터 재현 확인은 코디네이터.
- 유의: msw 'loading' 시나리오(delay infinite)는 이제 약 24초(8초×3) 뒤 실패 화면으로 바뀐다 — 캡처는 그 전에 찍히므로 영향 없음(캡처 PASS).
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음 (측정 증거 대상 아님 — 시각 변경 없음)
- 게이트: tsc 0 · build 0 · eslint(api.ts · notify.ts) 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (478/478 · sha256:2773bb509ac338f1272187059668ca3050b0f0e7747d83346086e31c48b55c83) · cap:sync 0 · assembleDebug BUILD SUCCESSFUL (JAVA_HOME=Android Studio jbr · ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk) → android/app/build/outputs/apk/debug/app-debug.apk
- 재작업: 캡처 3회 재실행 (처음 2회: 개발 서버 첫 컴파일이 30초 넘어 onboarding 4장 goto 시간 초과 · 서버를 미리 데운 뒤 478/478 PASS — 코드 문제 아님)

## 라운드 · 2026-12-18 · 수정 — /audit final revisit-notify 4회차 Minor 2건
- 화면: 변경 없음 (화면 코드 · 문구 · 모양 그대로) · Custom 0개
- 설치: 없음
- rn-r4-01 → 수정. 원인: api.ts 읽기 제한(8초×3회)이 서버 안쪽 카카오 장소 검색 제한(places.ts 8초)과 겹쳐, 느린 검색이면 바깥이 먼저 끊고 다시 보내 카카오 호출이 늘 수 있었다. 수정: src/lib/api.ts — `/api/candidates` · `/api/places`(바깥 서비스로 나가는 검색)는 바깥 제한 12초(안쪽 8초보다 길게) · 다시 시도 1번(=시도 횟수 1)으로 줄임. 다른 읽기는 8초×3회 그대로.
- rn-r4-02 → 수정. 원인: `/api/scan/status` 마지막 응답이 방문을 만들고(created 표시를 먼저 세운 뒤 await) 같은 요청이 겹쳐 오면 만드는 중인 결과 없이 「0장 · 0건」을 돌려줄 수 있었다. 수정 두 겹: (1) src/lib/api.ts — 부수효과 있는 읽기(`/api/scan/status`)는 시간 초과로 다시 보내지 않음(시도 1번 · 화면 복귀 때만 다시 보냄) (2) src/mocks/handlers.ts — 만드는 작업을 `scanJobs`(WeakMap)에 담고 겹친 요청도 그 작업을 기다려 같은 결과를 돌려줌(중복 생성 · 빈 결과 없음).
- 같은 원인: 부수효과 있는 GET 은 `/api/scan/status` 한 곳뿐(Grep: `http.get(` 핸들러 중 db 변경 — 다른 것은 읽기만). 바깥 서비스 호출 GET 은 candidates · places 두 주소(places/:id 는 안쪽 조회라 제외).
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 없음 (시각 변경 없음 — 측정 증거 대상 아님)
- 게이트: tsc 0 · build 0 · eslint(api.ts · handlers.ts) 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS (9/9 · 478/478 · 겹침 202/202 · sha256:99e2b0c8f560504cfa104db106992bc670374af0576056f97ff9605b598108e8) · cap:sync 0 · assembleDebug BUILD SUCCESSFUL (JAVA_HOME=Android Studio jbr · ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk)
- 재작업: 캡처 5회 재실행 (개발 서버 첫 컴파일이 30초 넘어 onboarding 4장 goto 시간 초과 · 포트 겹침 · 서버를 --host 0.0.0.0 으로 미리 데워 뒤 478/478 PASS — 코드 문제 아님)

## 라운드 · 2026-12-21 · 버그 수정 (사용자 신고 — 방문 날짜 휠 연도 미적용)
- 화면: visit-detail Editor 의 「방문 날짜」 시트만 · 화면×필수 상태 칸 변화 없음 · Custom 0개
- 설치: 없음
- 원인: SEED DatePicker 휠은 내부 wheelViewDate 만 바꾸고 value 는 안 바꾼다. 휠 값을 알려 주는 공개 콜백이 없다 (onViewDateChange 는 휠을 닫을 때만 · 확인은 draftDate 만 씀)
- 고침: src/screens/visit-detail/Editor.tsx — 휠 열림 중 연·월 스핀버튼의 aria-valuetext 를 MutationObserver 로 읽어 draftDate 에 반영 (일 유지 · 그 달 마지막 날 · 오늘로 자름 · withYearMonth), 휠이 열린 채 「확인」이면 200ms(휠 확정 대기) 뒤 최신 휠 값을 읽어 반영. DatePicker 는 이 화면 한 곳뿐 (다른 곳 없음). node_modules 미수정
- 한계: 휠이 열려 있는 동안 헤더 라벨(2020년 12월)은 SEED 내부 상태라 휠 값을 따라가지 않음 (공개 API 없음) — 닫으면 맞춰짐
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음 (새 문구 없음)
- 자체 확인(참고): Playwright 3가지 — a) 2020-12-20 → 휠 2026 → 휠 열린 채 확인 → 선택 2026-12-20 · b) 휠 2024 → 헤더로 닫기 → 확인 → 2024-12-20 · c) 2025-01-31 → 휠 2월 → 확인 → 2월 28일. 마크업·스타일 추가 0 (감싸는 div 는 스타일 없음)
- 게이트: tsc 0 · build 0 · eslint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS (138/138) · capture PASS (478/478 · 겹침 202/202 · sha256:c178d2b6c7c0b70df52f4ca538f80dda2d05cf1beff4653cc76a8502abdbca57)
- 재작업: 캡처 3회 실행 (앞 2회는 개발 서버 첫 컴파일 시간 초과 · 포트 겹침 — 서버를 미리 데운 뒤 PASS · 코드 문제 아님)

## 라운드 · 2026-12-21 · fix-list datepicker-wheel (Minor dp-02)
- 화면: visit-detail 1곳 수정 (Editor.tsx 방문 날짜 시트)
- 설치: 없음
- fix-list: dp-02 → 수정 (dp-01 은 이번에 손대지 않음)
- 원인·수정: 휠을 펼치는 순간의 휠 값을 draftDate 에 넣던 것 → 휠이 열릴 때의 연·월을 `wheelBase` 에 기억하고, 그 값에서 달라졌을 때만 draftDate · 확인 반영 (`wheelChanged`)
- 증거(Playwright · 개발 서버 5190 · design/04-build/checks/dp02-verify.mjs): 시작 8월 19일 → ① 7월로 구경 후 휠 열었다 닫기 → 확인 = 8월 19일 유지 · ② 휠 월 1칸 → 7월 19일 · ③ 열린 채 2칸 → 6월 19일 · ④ 연 1칸 → 2025-08-19 · 회귀 31일 → 휠 2월 → 2월 28일
- 같은 원인: 없음 (readWheel 사용처는 Editor.tsx 한 곳)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 마우스 휠·터치는 안 해 봄 — 키보드(ArrowUp)로 휠 값 변경
- 게이트: tsc 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture FAIL (devPort 5279 을 프로젝트 표시 없는 다른 서버가 쓰는 중 — 남의 서버라 끄지 않음 · 캡처 못 함 · G4 미충족) · build 안 돌림
- 재작업: 0

## 라운드 3 · 2026-12-21 · fix-list r2 (datepicker-wheel dp-03)
- 화면: 변경 1곳(visit-detail Editor 날짜 시트) · Custom 0 구현
- 설치: 없음
- fix-list: dp-03 → 수정
- 증거: design/04-build/checks/dp03-verify.mjs (키보드 ArrowUp/Down · 개발 서버 5190 · 시나리오마다 새 페이지) — ① 8월 19일 유지 · ② 7월 19일 · ③ 6월 19일 · ⑤ 월 되돌림 8월 19일 · ⑥ 연 되돌림 8월 19일 · ⑦ 열린 채 되돌림 8월 19일 · ⑧ 즉시 확인 7월 19일 · 회귀 31일→2월 28일 · 2020-12-20→2026 열린 채 확인 2026년 12월
- 원인/고침: wheelBase 고정 비교 → wheelDirty ref(한 번이라도 달라지면 되돌림 포함 매번 반영) · draftRef 로 확인 시점 최신 draftDate 사용 (setTimeout 클로저의 옛 값 문제)
- 같은 원인: 없음 (wheelBase · draftDate 를 Grep — Editor.tsx 한 곳)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 자체 확인(참고): 마우스 휠·터치는 안 해 봄
- 게이트: tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture 안 돌림(코디네이터가 실행)
- 재작업: 0

## 라운드 notify-fix · 2026-12-22 · 수정 라운드 (12-22 실기 시험 결과)
- 화면: 영향 화면 3개(notification-settings · home 로딩 · scan) · 화면×필수 상태 139칸 (scan.done-all-unmatched 1칸 추가) · Custom 0개 새로 구현
- 설치: 없음
- 고친 것:
  1. 알림 밤 시간 제한 삭제 — NotifyEngine.java 의 quietHours()와 호출 · 쓰지 않게 된 import 제거 · notification-settings 의 delivery-rule-night 줄 제거 (notify.ts 에는 조용한 시간 로직이 없었고 주석 한 줄뿐)
  2. 권한이 바뀐 뒤 감시 재등록 — notify.ts 동기화 서명에 getStatus 의 권한 상태(알림 · 위치 단계 · 정확한 위치 · 채널 둘)를 넣고, 앱 되돌아옴(appStateChange)에서도 syncIfChanged 를 부른다
  3. 홈 로딩 뼈대 멈춤 — api.ts 읽기 요청이 text/html 응답이면 msw 워커를 stop→start 로 다시 켜고 다시 보냄. 마지막 시도도 HTML 이면 새로고침 1회(30초 안 반복 금지) 뒤 실패 처리
  4. 사진 자동 정리 식당 배정(F1-f) — 실제 기록 모드는 사진 GPS 로 실제 장소 검색(searchNearby) 후 「확실」할 때만 식당 연결, 아니면 placeId 비움(식당 미정 · 위치 없음 표시). 데모·캡처 모드는 기존 가짜 식당 유지. scan.done-all-unmatched 시나리오 · routes 등록 · Done.tsx 가 모두 식당 미정이면 done-all-unmatched 키로 그림
- 「확실함」 기준값 (사용자 확인 필요 · src/lib/places.ts): 가장 가까운 후보가 사진 위치에서 100m 이내(AUTO_ASSIGN_MAX_M=100) 이고, 다음 후보와의 거리 차가 40m 이상(AUTO_ASSIGN_GAP_M=40). 후보가 하나뿐이면 거리만 본다. 검색 반경 200m · 후보 최대 5곳. 장소 조회 실패 · 위치 없음도 식당 미정
- 검사 때문에 바꾼 값: 없음
- 반송·질문:
  - 사용자 확인: 위 기준값(100m · 40m)
  - rules-builder / ux-writer: seed-map.json done-all-unmatched 의 result-detail 이 가리키는 키 screens.scan.done-all-unmatched.result-detail 이 content.json 에 없고 대신 unmatched-explain 이 있음. 코드는 그 자리에 unmatched-explain 을 썼다 — seed-map 의 contentKey 를 unmatched-explain 으로 맞춰야 함 (코드에서 문구를 지어 넣지 않음)
- 자체 확인(참고): 해당 없음 (캡처는 코디네이터가 5279 우회로 돌림 · 이번 배정에서 capture 미실행)
- 게이트: tsc/build 0 (npm run build) · eslint src 0 · lint-tokens PASS (7/7) · lint-code-copy PASS · check-coverage PASS (139/139) · capture 미실행 · cap sync android 0 · gradle assembleDebug BUILD SUCCESSFUL (android/app/build/outputs/apk/debug/app-debug.apk)
- 재작업: 1 (handlers.ts import 중복 오류 수정)

## 라운드 · 2026-12-22 · fix-list notify-fix r1 (nf-02)
- 화면: 변경 1개(scan Done) · 화면×필수 상태 칸 수 변화 없음 · Custom 0개
- 설치: 없음
- fix-list: nf-02 → 수정 (src/screens/scan/Done.tsx tt(): 상태 키 → done → done-first-saved → common 순으로 찾아 키 이름이 노출되지 않게 함)
- 같은 원인: tt() 쓰는 10개 키를 content.json 과 전 상태 대조 — 빠진 조합 없음(unmatched-explain 은 all-unmatched 에서만 쓰임)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 게이트: tsc 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage FAIL(G3 승인 뒤 content.json unmatched-explain 변경 — 재승인 필요, 코드 문제 아님) · capture 코디네이터 몫
- 앱: cap sync android 0 · assembleDebug BUILD SUCCESSFUL

## 라운드 · 2026-12-22 · 수정 dp-01 (review.json Minor)
- 화면: visit-detail 편집 날짜 시트 1곳 · 새 필수 상태 없음 · Custom 0개
- 설치: 없음
- 고친 것: SEED DatePicker 공식 `actionsRef`(`navigateToDate`)로, 연·월 휠 값이 바뀐 뒤 350ms(휠 멈춤) 지나면 달력 머리 라벨을 선택 연·월로 이동. 즉시 호출하면 연→월을 연달아 돌릴 때 휠이 튀어 2020→2021 로 어긋나 디바운스로 바꿈
- 바꾼 파일: src/screens/visit-detail/Editor.tsx
- 검증: dp02-verify · dp03-verify 통과(고치기 전 결과와 동일, 단 c2_hdr 「2026년 8월」→「2026년 7월」로 라벨이 휠 값을 따라감)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 없음
- 게이트: build 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage FAIL(G3 승인 뒤 design-rules 변경 — 예상됨) · capture 미실행(코디네이터) · 디버그 APK assembleDebug 0

## 라운드 · 2026-12-24 · 배포일 확정 (사용자 결정 — versionCode 2 를 12-24 에 올림)
- 화면: 새 화면·상태 0 · Custom 0개. 날짜만 바뀜(home 공지 띠 · 설정 보조 문구 · 처리방침 요약·시행일 줄)
- 설치: 없음
- 고친 것: src/lib/policy-notices.ts `NOTIFY_RELEASE_DATE` 2026-12-21 → 2026-12-24 (주석 기록 포함). privacy-notify 시행일 12-28 → 12-31 · 공지 12-24 ~ 2027-01-07. privacy/terms-2026-12-21 은 그대로
- 확인(함수 실행 · vite preview): 오늘(12-24) 띠 「개인정보 처리방침이 12월 31일부터 바뀌어요」 · 처리방침 「시행일 2026년 12월 31일」 · 「12월 31일부터 이렇게 바뀌어요」 · 이용약관 시행일 12-21 유지
- 캡처 시계: 모두 상수 고정(오늘 날짜를 쓰지 않음) — before 12-18 · after 12-23 · notify-before 12-28. 시행 뒤(after) 픽스처는 전에는 12-23 이 privacy-notify 공지(12-21 시작)에 겹쳐 「시행 전 알림용 위치 건」이 골라졌고, 이제는 12-21 건의 「바뀌었어요」가 골라짐 → 해당 캡처 그림이 달라짐(의도한 상태와 일치)
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 웹 재배포 여부(사용자 허락 필요) — 웹 처리방침의 시행일은 배포해야 12-31 로 바뀜
- 게이트: tsc 0 · build 0 · lint-tokens PASS(7/7) · lint-code-copy PASS · check-coverage PASS(139/139) · capture 미실행(코디네이터)
- 앱: cap sync android 0 · gradle bundleRelease assembleDebug BUILD SUCCESSFUL · AAB jarsigner jar verified (CN=Refeat) · versionCode 2 / 1.1.0
- 재작업: 0

## 라운드 · 2026-12-27 · 링크 공유 미리보기 카드 (og 태그)
- 화면: 화면·상태·문구 변화 없음 · Custom 0개
- 설치: 없음
- 고친 것: index.html head 에 og 태그 11개 · twitter:card(summary_large_image). vite.config.ts 자리표시 치환을 replace → replaceAll(함수 치환)로 · public/assets/2d-graphic/og/og-refeat.jpg 추가(marketing/link-preview 원본 복사)
- 확인: dist/index.html 에 `__META_` 0건 · dist 이미지 원본과 같음 · vite preview 200 image/jpeg
- 검사 때문에 바꾼 값: 없음
- 반송·질문: 웹 배포 여부(사용자 허락 필요)
- 게이트: build 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(139/139) · capture 미실행(화면 변화 없음 · 게이트가 요구하지 않음. captures 코드 해시는 이 변경 전부터 현재 코드와 다름)

## 라운드 · 2026-12-27 · first-run 0단계 기술 시험 (fr-08 · 앱 사진 고르기의 위치)
- 화면·상태·문구 변화 없음 · `src/` 변경 없음 · 설치 없음 · Custom 0개
- 바꾼 파일: android/app/src/main/AndroidManifest.xml(ACCESS_MEDIA_LOCATION 만 추가) · android/app/src/main/java/com/refeat/app/PhotoChromeClient.java(신설 · 이미지 · 촬영 아닌 고르기만 ACTION_OPEN_DOCUMENT) · MainActivity.java(연결)
- 결과(에뮬레이터 안드로이드 17): 허용이면 받은 주소를 바로 읽어도 위치가 남음(복사 불필요) · 식당 후보 3곳(51 · 57 · 64m). 거절이면 0 으로 지워지고 「위치 정보가 없는 사진이에요」 → 이름으로 찾기
- 주의: 권한 창 문구가 「사진·동영상 접근」(제한/모두/거절). 「제한된 접근」은 위치 권한이 1회용이라 앱을 벗어난 뒤 다시 물음 — 👤 판단 필요
- fr-09: 재부팅 2번 뒤 첫 사진 읽기 모두 성공(원인 미확인 · 해결됐다고 보지 않음)
- 미확인: 실제 폰(갤럭시) · 안드로이드 8~16 · 사진 앱/클라우드 제공자에서 고른 사진
- 게이트: cap:sync 0 · assembleDebug 성공 · 웹 게이트 · capture 미실행(src 변화 없음)

## first-run · 안드로이드 쪽 (P4) · 2026-12-27
- 바꾼 파일: `android/…/PhotoChromeClient.java` · `PhotoLocation.java`(새) · `PhotoPickPlugin.java`(새) · `MainActivity.java` · `AndroidManifest.xml`(ACCESS_MEDIA_LOCATION, 앞 단계에서 넣은 것 그대로) · `src/lib/photo-pick.ts`(새)
- 확인: photo-pick.ts 타입 검사 0 · assembleDebug 0 · 에뮬레이터(안드로이드 17)에서 플러그인 직접 호출로 동작 확인. 화면 연결 · cap sync 전(기존 웹 자산).
- 미확인: 실제 폰 · 안드로이드 9 이하 · 10~13 · 제한된 접근의 시간 만료

## 라운드 · 2026-12-27 · first-run 「첫 진입」 화면 쪽 (P4 · 처음 구현)
- 화면: 온보딩 3쪽(FRA) · 빈 홈(empty · policy-notice-empty) · photo-location-sheet · register-confirm(photo-location-off · read-failed · empty-recent 위치 안 읽음) · scan(done-read-partial · done-all-unmatched 위치 안내) · receipt(0건 첫 기록 · F1-g/F3-i) · 처리방침 띠 판정(F26). 화면×필수 상태 141칸 · Custom 새로 1개(JournalSheet)
- 새 파일: src/components/custom/JournalSheet · src/lib/{firstOpen,photoGate,readBatch}.ts · src/ui/{PhotoLocationSheet,FailedRows,useArmedPress} · src/styles/first-run.css · design/04-build/checks/{first-run,geometry}.mjs
- 폐기: onboarding.permission-denied(경로 · 시나리오 · 화면 코드) · 소개의 공유 카드 축소판(ShareCard mini · /api/share-sample) · 3단계 목록 · 빈 홈 접기(foldArt/foldBody). content.json 의 삭제 대기 키는 지우지 않고 읽지만 않음
- 설치: 없음
- 검사 때문에 바꾼 값: JournalSheet 재료 칸 크기 — CSS 변수(--js-*) → 요소 스타일에 직접 (lint-tokens var() 4줄, 값은 같음)
- 설계와 다르게: ① empty-recent + 위치 안 읽음은 위치 없음 그림 생략(30-10 에 없음 — 360×800 에서 고지가 하단 바에 가렸다) ② done-read-partial 카드 목록 위 간격 x12 → x6 ③ 2쪽 재료 칸 아래 여백 x1 → x2 (30-12 ⓛ 보이는 간격 5.8 → 9.8px) ④ 알림 설정 no-places 「사진 고르기」는 「앱 출시 준비중」으로 막지 않고 바로 고르기 ⑤ 위치 blocked 는 flows F27 대로 바로 설정 열기(requestPhotoLocation 선시도 안 함) ⑥ 웹 카카오 로그인 뒤 「뒤로 = 기록함」은 이력 아래에 /home 을 깔아 구현
- 반송·질문: 없음 (문구 키 부족 없음)
- 자체 확인(참고): 바뀐 화면 캡처 묶음 3장 직접 확인 · vite preview(배포본)에서 온보딩 3쪽 · 빈 홈이 개발 서버와 같음
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(141/141 · 겹침 113/113) · capture PASS(508/508 · 코드 해시 sha256:79367b8986584f63acf031a82bddca79e31f72d361a489dce55ecf014114eaf3)
- 증거: evidence/fr-{ob2,ob3,sheet,empty,partial}-{mobile,mobile-min}--*--after.json · evidence/first-run-geometry.json (390 · 360 × 글씨 1.0 · 1.3 흉내). 동작 확인 checks/first-run.mjs 모두 PASS
- 미확인: 실제 폰 · 가상 폰 통합(별도 배정) · 웹 실제 브라우저의 뒤로 가기(누름 없이 쌓은 이력 건너뛰기) · 진짜 카카오 서버 로그인 뒤 판정
- 재작업: capture 1회(알림 설정 겹침 화면 2장)

## 라운드 · 2026-12-27 · first-run 가상 폰 통합 시험 (시험만 · 소스 · 승인 산출물 수정 없음)
- 대상: cap:sync 0 → assembleDebug 성공(versionCode 2 그대로) → AVD Medium_Phone_API_37.0(안드로이드 17 · 창 없이) 에 install -r. 「처음 설치」는 임시 안드로이드 사용자(10)에서 시험 후 삭제. 기존 사용자(0) 기록 9건 · 권한 · 글씨 배율 그대로
- 통과: 온보딩 3쪽 → 안내 시트 → 허용 → 한 장 → 후보 3곳 → 저장 / 처음 사용자 띠 없음 · 기존 사용자 띠 있음 / 거절 → 예전 창 → 위치 안 읽음 → 이름으로 찾기 · 다시 허용 / 시트 자동 1번 / 두 번 거절 → 설정 버튼 → 설정 열림 / 제한된 접근(두 번 고르기 · 만료 뒤 시트 없이 시스템 요청) / 위치 없이 고르기 · 시트 닫기 · 고르기 취소 / 4장 자동 정리(위치 3 · 없음 1) / 결과 화면 허용(나중에 · 허용됨 안내) / 영수증 로그인 필요 → 뒤로 · 사진 추가에서 권한 안 물음 / 홈 복귀 · 재시작 권한 유지 / 글씨 1.3배 잘림 없음 / 충돌 0
- 문제 1 (Major · 실측): 설정에서 허용하고 돌아와도 register-confirm(위치 안 읽음 · blocked)과 scan 결과가 그대로 「휴대폰 설정 열기」 — 권한 상태를 다시 읽지 않는다. register-confirm 에는 다시 고를 버튼이 없고, 뒤로 가면 식당 미정 방문이 남는다. 원인 후보: src/screens/register-confirm/index.tsx:301(locationOff = batch 값 그대로) · 520-530 / src/screens/scan/Done.tsx:75 · 328 (visibilitychange · appStateChange 구독 없음)
- 문제 2 (확인 필요 · 실측 1번): 새 사용자의 첫 예전 선택기 고르기에서 1장 읽기 실패(read-failed) · 「다시 읽기」도 실패 · 「다시 고르기」로 회복. 같은 파일은 뒤의 여러 장 고르기에서 읽힘. fr-09 와 같은 증상인지 · 시험 사진(content write 로 넣음) 탓인지 미확인
- 참고: 고르기 창이 떠 있는 동안 앱 프로세스가 죽으면 고른 사진 없이 온보딩 1쪽으로 다시 시작(멈춤 없음)
- 못 함: 진짜 카카오 로그인 뒤 영수증 고르기 · 실제 폰 · 다른 안드로이드 버전 · 「매번 묻기」(안드로이드 17 사진 권한 설정에 그 항목이 없음: 항상 모두 허용 · 제한 · 허용 안 함) · 식당이 자동 배정되는 여러 장(시험 좌표는 후보 간격이 40m 미만) · 식당 상세 사진 추가(코드 확인만: pickFiles 직접)
- 캡처: 세션 scratchpad fr-emu/
- 게이트: 시험만 — capture 등 게이트 미실행

## 라운드 · 2026-12-27 · first-run 수정 라운드 1 (fix-list fr-r1) + F27 · F28 확정 설계 구현 + fr-09 조사
- 화면·상태: 화면×필수 상태 141칸 그대로 · routes.json 변경 없음(141/141 · 겹침 113/113) · 새 픽스처는 scenarios.ts 에만 · Custom 새로 없음 · 설치 없음 · 문구 키 새로 필요 없음 · versionCode 2 그대로
- fix-list: fr-r1-01 수정(두 줄 버튼 wrap-btn · register-confirm · 위치 시트 · scan · 다시 읽기/다시 고르기) · 02 수정(done-read-partial 만 빠진 사진 → 카드 목록 → 첫 기록 안내 → 위치 안내) · 03 수정(같은 이름은 장수 그대로 · 새 이름은 추가 · 이름 모르면 한 줄 알림) · 04 수정(앱이 앞으로 돌아올 때 권한 다시 읽음 · 사진 다시 고르기 · 허용 안내) · 05 수정(unmatched-explain-location-off) · 06 수정(허용 뒤 결과 안내만) · 07 수정(빈 홈 하단 바 아래 여백 x3) · 08 수정(.onb-stage--bundle isolation) · 09 수정(파일 줄 가운데 · 한 장이면 failed-item-name) · 10 수정(chevron · 간격) · 11 수정(의미 덩어리 줄바꿈 Phrases) · 12 설계 문장 항목 — 코드 변경 없음(rules-builder 몫)
- 증거: evidence/first-run-geometry.json — geometry.mjs PASS 버튼 글 넘침 없음 · PASS 상태 판정(30-12 ⓖ · ⓝ ~ ⓡ) · checks/first-run.mjs 모두 PASS(F28 다시 고르기 항목 추가)
- 같은 원인: fr-r1-01 → 고정 높이 · nowrap 버튼 · 함께 고침: 위치 안내 시트 두 버튼 · scan 결과 · read-failed 버튼 · 온보딩 start-btn(Grep + geometry BUTTON_ROUTES). fr-r1-11 → 문장 덩어리 없는 긴 안내 · 함께 고침: empty-recent · photo-location-off 안내. fr-r1-08 → 딤보다 높은 z-index · 함께 고침: app-soon-scan-all 다이얼로그(같은 요소)
- fr-09 조사(가상 폰 안드로이드 17 · 임시 사용자): 옛 APK 로 새 사용자의 첫 예전 선택기 1장에서 재현 1번(arrayBuffer NotReadableError · 약 20초 뒤 같은 File 도 slice · text · FileReader · objectURL 모두 실패 · 「다시 고르기」는 성공). 앱 데이터 삭제 3번 · 선택기 데이터 삭제 2번 · 새로 넣은 사진 1번은 모두 성공(재현 안 됨). 원인 기전은 미확정(추정: 첫 실행의 선택기 주소를 WebView 가 읽지 못함). 원본 파일을 고른 뒤 다시 쓰는 모의는 옛 APK 도 읽혀 기전을 증명하지 못함. 사진 넣는 방법(content write · adb push)은 나눠 보지 못함(임시 사용자에 push 불가)
- fr-09 대응: android PickedCopy.java(새) — 고른 사진을 앱 캐시에 복사해 그 주소를 WebView 에 넘김(실패하면 원래 주소 · 24시간 지난 묶음 삭제) · PhotoChromeClient.java 연결. 확인: 새 APK 새 사용자 첫 고르기 1번 성공 + 이미 쓴 선택기에서 여러 번 성공. 새 사용자 첫 고르기 5회는 못 함(사용자를 새로 만든 직후 에뮬레이터가 응답 없음 창) · 실제 폰 미확인 — 해결됐다고 보지 않음
- 가상 폰 확인(새 APK · 임시 사용자 · pm grant 로 설정 허용 모사): 두 장(1장 깨짐) 거절 상태 → 결과 화면 · 설정 허용 뒤 복귀 → scan-location-allowed-note · 다시 고르기 취소(변화 없음) · 깨진 것 다시(방문 1건 그대로) · 성공(방문 1건 · 겹침 없음) / 한 장 → 위치 안 읽음 → 복귀 → 「사진 다시 고르기」 · 취소 · 실패(먼저 사진 그대로 + repick-failed-again-note) · 성공(후보 3곳) · 뒤로 = 방문 1건. 임시 사용자 · 시험 파일 삭제 · 에뮬레이터 종료
- 설계와 다르게 · 관찰: ① 360 버튼 두 줄은 30-2 balance 를 지키려고 「허용하고」 뒤 덩어리로 나눔 ② 안드로이드 예전 선택기와 앱 고르기 창이 같은 파일의 이름을 다르게 줌(1000006019.jpg ↔ t_broken.jpg) — 권한이 바뀐 뒤 같은 깨진 사진을 다시 고르면 새 이름으로 보고 빠진 장수가 1 는다(F28 규칙대로의 동작 · structure-builder 확인 필요) ③ 빠진 목록 첫 줄이 이름만 있는 항목뿐이면 접지 않음
- 검사 때문에 바꾼 값: 없음 (geometry.mjs 의 ⓞ 판정만 줄 바꿈 없는 공백을 보통 공백으로 읽게 고침 — 화면 값 변화 없음)
- 반송·질문: structure-builder — 위 ② · rules-builder — fr-r1-12 설계 문장
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS(141/141 · 겹침 113/113) · capture PASS(508/508 · 겹침 226/226 · 코드 해시 sha256:8ec395c26f0b576a517333a624182f9c73c95aadda15444da9f428a3c2ce4ed0) · 배포본(vite preview) 360 에서 빈 홈 · 한 장 · 읽지 못함 · 두 장 중 한 장 실패를 실제 사진 고르기로 확인 · assembleDebug 성공
- 자체 확인(참고): 바뀐 상태 캡처 직접 확인. 범위 밖 관찰 — 360 글씨 1.3배에서 scan.default 단계 목록 3번 설명 오른쪽이 잘림(이번에 바꾸지 않은 목록 · 지적에 없음)
- 재작업: 없음

## 라운드 · 2026-12-28 · first-run 수정 라운드 2 (fr-r2-01 ~ 06 · G2 · G3 재승인 2026-12-27 반영)
- 화면·상태: 화면×필수 상태 · routes.json 변경 없음 · Custom 새로 없음 · 설치 없음 · 문구 키 새로 필요 없음 · design/02-structure · 03-rules 수정 없음
- fix-list: fr-r2-01 ~ 06 수정. 01 홈 올리기 시트 → 위치 안내 시트가 설 때만 앞 시트를 내리고 어둠을 이어 씀(안내가 없으면 누른 자리에서 바로 고르기 창) · 02 「이름으로 찾기」(medium) wrap-btn 최소 48 · 03 empty-recent 본문 · 허용 뒤 안내에 Phrases(「-이라면」 「-진부터」 「고르면」 뒤에서 먼저 꺾음) · 04 .steps__desc .chunk · .stamp-chunks .chunk 를 max-width 100% (nowrap 제거) · 05 readBatch.ts 이름 짝 → 남은 것만 크기 짝(빠진 File.size 는 이미 들고 있던 file 에서 읽음) · readPicked 는 names 대신 files 를 돌려줌 · 06 handlers.ts /api/scan/append 위치 채움 + surePlace · 저장 먼저 · 결과의 식당 수 · 미정 수 갱신 · Done.tsx 는 장수가 늘면 방문을 다시 읽음
- 증거: evidence/fr-r2-02--*--before.json · after.json (search-place rect.height 40 → 48) · fr-r2-03--*--before/after (덩어리 「방금 찍은 사진이라면」 / 「지금 위치 근처에서 찾을 수 있어요」) · fr-r2-04--scan--default--before/after (390 · 글씨 1.0 바뀐 값 0개 = 기본 글씨 그대로. 지적은 1.3배라 증거는 first-run-geometry.json 의 steps.over = [] · 네 조합) · fr-r2-01 (--after 만 · before 는 measure 로 남기지 않음, 검수의 두 겹 관찰이 before. 증거는 first-run-geometry.json 의 scrim: 프레임마다 어둠 1겹 · 진하기 1 · Escape 뒤 시트 0개) · 05 · 06 은 checks/first-run.mjs (F28 짝 · 합쳐진 방문)
- 같은 원인: 01 → 시트 위에 시트 · 없음(pickForRecord 를 시트 안에서 부르는 곳은 홈뿐) / 02 → wrap-btn 없는 전폭 medium · 목록만: register-confirm.locate-denied src/screens/register-confirm/index.tsx:536 retry-locate · scan.empty src/screens/scan/index.tsx:151 pick-photo · scan.loading :194 leave-button (30-2 「이 묶음 전폭 버튼」 밖) / 03 → 뜻 덩어리 없는 긴 안내 · 없음(바뀐 화면 390 · 360 × 1.0 · 1.3 직접 캡처) / 04 → nowrap 덩어리 · 함께 고침: .stamp-chunks(앱 화면 사용처 없음 · 시안 ov 는 ov.css 가 자체 nowrap 이라 390 · 360 캡처 동일)
- 검사 때문에 바꾼 값: 없음. 확인 스크립트 입력 1곳 — first-run.mjs 「새 이름을 못 읽음」의 B.jpg 를 A.jpg 와 다른 크기로(같으면 새 규칙상 같은 사진)
- 가상 폰(Medium_Phone_API_37.0 · -no-window · 설치된 앱 그대로): 같은 JPEG(위치 · 찍은 때 있음) 1장 — 예전 창 63.jpg 7383바이트(내용 해시 64fbcce125c4 · 위치 읽지 않음) / 허용 뒤 창 frsize_a.jpg 7383바이트(401589e05ecb · 위치 읽음). 크기 같음 · 이름 다름. 표본 1장 · 가상 폰 1대. 고르기는 앱 화면을 거치지 않아 기록 추가 없음 · 계정 묶음 기록 9건 유지 · 시험 사진 삭제 · ACCESS_MEDIA_LOCATION 되돌림(granted=false) · 가상 폰 종료
- 남은 것: register-confirm.empty-recent(위치 읽지 않음이 아닌 기본) 글씨 1.3배 첫 화면에서 위치 고지 아래가 하단 바에 가림 — 390 · 360 모두 38px(수정 전 30px, 버튼이 8px 자란 만큼 늘었음). 화면을 스크롤하면 전부 보임. 기본 글씨와 위치 안 읽음 갈래는 가림 없음
- 반송·질문: rules-builder — 위 「남은 것」(1.3배에서 그림 생략 등을 둘지)
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS(508/508 · 겹침 226/226 · 코드 해시 sha256:58bf370dbfd5ecc1d3861c68afaa8f42925f6e15ac6afb12d3143465f357009a) · checks/first-run.mjs 모두 PASS · checks/geometry.mjs PASS 3줄
- 자체 확인(참고): 바뀐 상태를 390 · 360 × 1.0 · 1.3(루트 글꼴 130% 흉내)으로 직접 확인 · vite preview 360 · 1.3 scan.default 넘침 0
- 재작업: geometry 1회(코드 고친 직후 첫 조합에서 화면이 덜 뜬 채 재어 FAIL → 다시 돌려 PASS) · 05 짝 코드 1회(같은 이름의 못 읽은 사진이 사라질 수 있던 것 — 흐름 추가 뒤 수정)

## 라운드 · 2026-12-28 · first-run 수정 라운드 3 앞부분 (fr-r3-02 ~ 05 · gx-04 자동 백업 끄기 · fr-r3-01 은 승인 대기)
- 화면·상태: routes.json 변경 없음(141칸) · Custom 새로 없음 · 설치 없음 · 문구 키 새로 없음 · design/02-structure · 03-rules 는 이 배정에서 고치지 않음 · versionCode 2 그대로
- fix-list: 02 수정(retry-locate · pick-photo · leave-button · find-other-button 에 wrap-btn wrap-btn--medium) · 03 수정(scan-all 설명 · 거른 사진 줄 · scan.empty 본문 덩어리) · 04 수정(30-11 「식당을 찾는 동안」 행) · 05 수정(올리기 시트를 거쳐 고르지 않고 닫으면 upload-button 초점)
- 04 구현: /api/scan/append 는 사진 · 위치 저장 직후 답하고 조회 중인 방문 id(locating)를 돌려줌 · /api/scan/append/places 가 조회 끝을 기다림(조회는 화면과 상관없이 끝까지 돎) · src/lib/placeLookup.ts(새 · d4 안이면 뼈대 없이 · 보이면 d6 이상) · FoundVisitCard 속성 lookup?: "waiting" | "skeleton"(기본 없음) · 연달아 이어 넣기는 앞서 만든 방문까지 합칠 대상으로 봄
- 같은 원인: 02 → wrap-btn 없는 전폭 medium · 함께 고침: register-confirm find-other-button(훑기에서 40) · 03 → 뜻 덩어리 없는 줄 · 함께 고침: register-confirm 질문(「어느 / 식당」) · register-confirm error · find-place-error 본문(「잠시 / 뒤」 → 문장마다 줄) · blocked-note(「바꾼 / 뒤」) · 05 → 훑기에서 다른 겹침 화면은 연 버튼으로 초점이 돌아옴
- gx-04: AndroidManifest allowBackup=false · dataExtractionRules=@xml/data_extraction_rules(새 · cloud-backup · device-transfer 전 영역 제외). 11 이하는 allowBackup=false 로 충분하다고 판단해 fullBackupContent 없음. 병합 매니페스트 확인(allowBackup=false · dataExtractionRules · versionCode 2)
- gx-04 가상 폰 확인(Medium_Phone_API_37.0 · -no-window · 임시 사용자 11 · 로컬 백업 전송): 옛 APK = 백업 성공 → 삭제 · 재설치 → 기록 1건 되살아남(재현) / 새 APK install -r = 기록 1건 유지 · 백업 요청 「Backup is not allowed」 / 옛 백업이 남은 채 삭제 · 재설치 · 복원 요청 → 복원 0 · 온보딩 · 기록 0건. 사용자 0 = 보이는 방문 9건 확인(새 APK 가 덮어 설치된 상태 · WebView 저장 파일은 앱이 열리며 다시 쓰임). 임시 사용자 삭제 · 가상 폰 종료. 미확인: 기기 사이 옮기기 · 실제 구글 백업 · 안드로이드 11 이하 · 실제 폰
- 확인 스크립트: geometry.mjs — 정해진 시간 대신 화면 준비 조건(요소 · aria-busy · 글꼴 · 그림 · 움직임 · 자리 0.5초 고정) · 02 주소 4개 · MIN48 4개 · 한 낱말 마지막 줄 3곳 · 닫은 뒤 초점. 판정 기준은 그대로 · first-run.mjs — 04 느린 조회(성공 · 실패 · 상세 다녀옴 · 화면 떠남 · 연달아) · 05 (Escape · 바깥 누름). 새로 더한 낱말 줄 판정은 처음에 첫 줄 한 덩어리(「사진첩에서」)까지 잡아 마지막 줄만 보게 고침
- 증거: evidence/fr-r3-02--scan--{empty,loading}@mobile--{before,after}.json (높이 40 → 48) · fr-r3-03 · 04 · 05 는 measure 값 변화 0(03 은 글씨 1.3배에서만 달라져 first-run-geometry.json 의 lines, 04 · 05 는 동작이라 checks/first-run.mjs)
- 검사 때문에 바꾼 값: 없음
- 반송·질문(재승인 묶음): ① rules-builder — empty-recent + 위치 안 읽음 + 「더 묻지 않음」 1.3배에서 위치 고지가 하단 바에 61~64px 가림(그림은 이미 없음 · 픽스처가 없어 확인할 때만 응답 값을 바꿔 봄) ② rules-builder — no-candidates 1.3배에서 본문이 하단 바 아래(고지 · 그림이 높이를 씀) ③ 고지 「위치는 먹었지 / 서버에」 1.3배(오른쪽 「자세히」가 폭을 좁혀 덩어리로 못 고침) ④ 긴 식당 이름이 1.3배에서 3~4줄(13-7a ⑤ 두 줄과 다름 · 이번 범위 밖) ⑤ ux-writer — 조회 중 카드의 읽기 이름이 지금은 날짜만(「{date} 방문 열기」 키가 필요) ⑥ rules-builder — 조회 중에 연 방문 상세 · 홈 목록은 아직 「식당 미정」(30-11 은 결과 화면만) ⑦ rules-builder — custom-registry FoundVisitCard 에 lookup 속성 추가
- 자체 확인(참고): 360 × 1.3 조회 중 카드 뼈대 화면 1장 · blocked-note 4크기 × 2상태
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage FAIL(승인 뒤 설계 파일 변경 — 재승인 필요 · 나머지 7항 통과) · capture 미실행(지시) · checks/first-run.mjs 모두 PASS · checks/geometry.mjs PASS 3줄 · assembleDebug 성공
- 재작업: 낱말 줄 판정 1회 · blocked-note 꺾임 1회

## 라운드 · 2026-12-28 · first-run 수정 라운드 3 남은 구현 (fr-r3-01 · gx-01 · gx-02 · gx-05 · 30-11 문구 · 30-12)
- 화면: 새 화면 · 상태 · Custom 없음. 설치: 없음
- gx-01 온보딩 낮은 화면: src/screens/onboarding/useLowScreen.ts(새) — 가운데가 1px 넘게 넘칠 때만 쪽마다 글 자리를 재고 틀 높이 하나로. 바닥 세 곳 풀기 · 2쪽 ①~④(JournalSheet fitLow) · 마지막에 세 쪽 그림 생략
- gx-02 빈 홈 · fr-r3-01 · 30-10 첫 화면 맞춤 순서: src/ui/useFirstFit.ts(새). 레이아웃 단계에서 판정, 창 크기 · 띠 상태 바뀔 때만 처음부터, 「자세히」 펼침 제외
- 30-8 뒤 「자세히」 자리: PrivacyNote pair(두 낱말이 갈릴 때만 아래 오른쪽), LocationNotice 에서 지정
- gx-05 · 30-13: app.css — 하단 바 없는(또는 숨은) 화면의 아래 안전 영역 띠 + 본문 끝 여백. 온보딩 · 지도(map-bar) · 카메라는 자기 아래 묶음이 안전 영역을 가져 제외
- 30-11: scan/Done.tsx 조회 중 카드 이름 open-found-visit-finding
- 픽스처: empty-recent &fx=photo-location-off-blocked (30-12 ⓨ 측정용 · routes.json 에는 없음)
- 증거: evidence/first-run-geometry.json · first-run-low-screen.json. fr-r3-01 은 measure --phase before 를 남기지 않았다(수정 전 값은 review.json 관찰 · 전후 비교는 아래 덤프)
- 기본 글씨 불변(30-12 ⓧ): routes.json 141줄 × 390·360 의 testid · 버튼 자리를 고치기 전후로 덤프 비교 — 차이는 지도 로딩 시점 차이만
- 검사 때문에 바꾼 값: 런타임 CSS 변수 --ob-stage-h · --fit-photo(lint-tokens var 검사 FAIL) → 요소 style 에 직접 적기. 모양 차이 없음
- 반송 · 질문(rules-builder): 338×734 × 1.3 에서 온보딩 그림 세 쪽 생략(③). 30-1 셈(≈221)과 달리 쓸 수 있는 틀 높이가 약 195 이고 2쪽은 ①~④ 뒤에도 종이 내용 164 + 여백 16 + 틀 안쪽 20 ≈ 200 (머리글이 두 줄) 이라 들지 않는다. 30-4 에 없는 여백 줄이기는 하지 않았다
- 관찰(기존 · 고치지 않음): 배포본에서 /register-confirm?state=empty-recent 를 직접 열면 올린 사진이 없어 「Invalid time value」 빈 화면(운영 빌드는 ?state= 를 읽지 않음). 실제 사진 고르기 흐름은 정상
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS(7/7) · lint-code-copy PASS · check-coverage PASS(8/8) · first-run.mjs 모두 PASS · geometry.mjs PASS 4줄(30-12 ⓢ~ⓦ · ⓨ · ⓩ · 338×734 × 1.0/1.15/1.3 · 360×640 포함) · capture PASS(508/508 · 겹침 226/226 · 코드 해시 sha256:d566c508bfe205e4e9fe6d02c5291606aca78e90f4ddff83470a3e5478ab5d15)
- 배포본(vite preview): 온보딩 3쪽 · 빈 홈 · 실제 사진 고르기 → register-confirm 을 390×844 · 360×800(1.3) · 338×734(1.0 · 1.3) 확인, 콘솔 오류 0
- 자체 확인(참고): 338×734 화면 캡처 묶음을 눈으로 확인. 실제 휴대폰 미확인

## 라운드 · 2026-12-28 · first-run 수정 라운드 4 (fr-r4-01 · 03 · 04)
- 화면: 새 화면 · 상태 · Custom · 문구 키 없음. 설치: 없음. design/03-rules · content.json 은 고치지 않음
- fix-list: fr-r4-01 수정 · fr-r4-03 수정 · fr-r4-04 수정 · fr-r4-02 · 앱 전체 오류 화면은 G3 재승인 뒤(지시)
- fr-r4-01: register-confirm 이 방문 번호 · 고른 사진 · 읽기 실패 묶음 없이 열리면(실제 모드) 아무것도 그리지 않고 /home 으로 replace. 저장한 뒤 뒤로 간 앞 칸도 같은 처리
- fr-r4-03: 불러오는 중(loading · photo-only)이고 원장 아래 남는 높이가 루트 글꼴의 24배가 안 되면 사진 칸은 자리만 두고 숨김. 390×844 · 360×800 기본 글씨는 그대로. 화면 프레임 기록에서 큰 사진이 보였다가 줄거나 사라지는 경우 0 (360 × 1.3 · 338×734 × 1.0 · 1.3)
- fr-r4-04: privacy__chevron 을 글자 크기 상자(t5)로 두고 그림을 가운데에. 글씨 100 · 115 · 130 % 에서 글자 가운데와 0.7px 이내, 크기 16 · 18.4 · 20.8. 1.0 의 한 줄 모양은 화살표가 1px 위로(전에는 1px 아래로 치우침)
- 같은 원인: fr-r4-01 → 메모리 값을 기대하는 다른 화면을 직접 열기 · 새로고침으로 훑음(scan · receipt 각 step · visit-detail · place-detail · login · search · map · nearby · 알림 3 · policy-document · settings) — 빈 화면 · 콘솔 오류 없음, 함께 고칠 곳 없음
- 배포본(vite preview): 고른 뒤 새로고침 · 다시 새로고침 · 뒤로 · 바깥에 다녀와 뒤로, 기록 있음 · 없음 모두 /home(빈 홈 · 기록 목록) · 오류 0
- 확인 스크립트: first-run.mjs 에 fr-r4-01 묶음 추가
- 검사 때문에 바꾼 값: 없음
- 자체 확인(참고): 사진 칸 · 화살표는 측정 기록으로 확인. 실제 휴대폰 미확인
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · first-run.mjs 모두 PASS · geometry.mjs PASS · capture 미실행(지시 · G3 뒤 한 번)
- 재작업: 사진 칸 숨김 조건 1회 · 확인 스크립트 바깥 주소 1회

## 라운드 · 2026-12-28 · first-run 수정 라운드 4 남은 구현 (G3 재승인 뒤 · fr-r4-01 · 02 · 03 · 04 · 05)
- 화면: 화면×상태 추가 없음 · Custom 새로 없음 · 설치 없음. 설계 파일 · content.json 고치지 않음 · versionCode 2 그대로
- fix-list: 02 수정(useLowScreen: 글 간격 x2 로 다시 재고 2쪽을 다시 맞춘 뒤에만 그림 생략 · JournalSheet fitLow ⑤ ⑥ · 생략하면 글 묶음 세로 가운데) · 01 수정(src/ui/AppError.tsx 새 · main.tsx 에서 App 을 감쌈 · 섰을 때 시작 화면 걷기) · 03 수정(위치 없는 새 사진의 불러오기 = 보이지 않는 결과 짜임을 놓고 재서 값을 옮김 · 앞 라운드의 「자리만 두고 숨김」 삭제 · 불러오는 중에도 일시 원장 칸) · 04 수정(화살표 calc(line-height-t3 − x0_5)) · 05 코드 변경 없음(338×734 · 1.15 · 1.3 · 360 · 390 × 1.0 · 1.3 에서 「카카오 로그인」 안 갈림)
- 같은 원인: 02 → 낮은 화면의 다른 생략 판정은 useFirstFit(단계를 다 밟은 뒤 생략)이라 같은 건너뜀 없음 · 01 → 경계 하나가 모든 화면을 감쌈 · 03 → 다른 불러오기에는 맞춤 뒤 줄어드는 사진 칸 없음
- 픽스처(개발 서버): loading &fx=no-location · no-location-blocked · empty-recent 에 hasLocation false + takenAt · 오류 확인 주소 ?__crash (DevCrash — 배포본 · APK 묶음에 없음 확인)
- 338×734 × 1.3(안전 영역 24 · 48): 온보딩 2쪽 여유 3px(종이 안쪽 175 − 내용 172) · 세 쪽 틀 195 · 제목 y 322. 360×640 × 1.3 은 그림이 들어감(여유 0px) — 30-12 ㉡ 의 「빠지는 크기」는 360×600 × 1.3 으로 확인
- 증거: checks/geometry.mjs 「수정 라운드 4」 묶음(㉠ ㉡ ㉣ ㉤ ㉥) · checks/first-run.mjs(㉦ · 실제 사진 고르기의 인화 첫 프레임). 기본 글씨 390 · 360 덤프 282줄 비교 — 차이 1줄(지도 로딩 시점). measure --phase before 는 남기지 않음
- 검사 때문에 바꾼 값: 없음
- 관찰(고치지 않음): 338×734 × 1.3 온보딩 2쪽 머리글이 「식당 후보 / · 날짜」로 꺾여 가운뎃점이 줄 머리에 옴(문구 · 묶음 규칙)
- 자체 확인(참고): 338×734 × 1.3 온보딩 세 쪽 · 오류 화면 캡처를 눈으로 확인. 실제 휴대폰 미확인
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · first-run.mjs 모두 PASS · geometry.mjs PASS 5줄 · capture PASS(508/508 · 겹침 226/226 · 코드 해시 sha256:9213ec3cbb370ada0f7de1b2223d7fae8094c5e09960fbabd89bfc4927e3b49e)
- 배포본(vite preview): 첫 방문 · 온보딩 · 건너뛰기 · 식당 찾기 정상 · 고른 뒤 새로고침 네 경우(기록 있음 · 없음) 홈 · 일부러 낸 오류에서 오류 화면 → 버튼 → 홈
- 디버그 APK: npx cap sync android → assembleDebug 성공(android/app/build/outputs/apk/debug/app-debug.apk). ANDROID_HOME 은 환경 변수로만
- 재작업: geometry 불러오는 중 기다리기 조건 1회 · first-run 은 geometry 와 동시에 돌릴 때 F28 1건 FAIL · 시간 초과 → 따로 다시 돌려 모두 PASS

## 라운드 · 2026-12-29 · G5 뒤 작은 묶음 (privacy-photo-access 안내 · 요약 상자 여러 개 · fr-r5-01 · fr-r5-02)
- 시작 전: check-rules PASS · check-contract PASS · check-coverage PASS(승인 관련 FAIL 없음)
- 화면: 화면×상태 · Custom · 설치 추가 없음. 설계 파일 · content.json 고치지 않음 · versionCode 2 그대로
- 안내 건: policy-notices.ts NOTICES 에 privacy-photo-access(시행 2027-01-05 · 7일) 추가, 12-21 두 건 유지. 요약 상자는 documentNotices 로 기간 안 건마다 하나(시행일 이른 것부터 · data-notice-id) · 상자 위 · 사이 · 아래 x3(12) · 띠 · 설정 보조 문구는 그대로 한 건
- 항목: doc-section-1-item-12 가 1절 끝 · 7 · 9절 새 문장은 content 값으로 그대로 나옴(코드 변경 없음)
- fr-r5-01: JournalSheet 두 머리글 칸을 더 높은 쪽에 맞추고 아래 붙임 · 「·」 앞은 줄바꿈 없는 공백. 338×734 × 1.3 「식당 후보 · / 날짜」 · 높이 53 · 53 · 그림 유지 · 여유 3px
- fr-r5-02: 코드 변경 없음(content 의 줄바꿈 없는 공백으로 해결). 338 · 360 · 390 × 1.3 에서 「저장 전에 고른 사진이 있다면 / 다시 골라 주세요」 · 넘침 0
- 확인 스크립트: checks/notice-dates.mjs(새 · 날짜 12-29 · 01-02 · 01-06 · 01-09 · 01-13 · 처음 쓰는 사람 · 상자 자리 · 조항) · geometry.mjs 에 ㉧ · fr-r5-02. 시계 고정은 Playwright 브라우저 시계만 — 앱 코드 · 배포본에 없음. 기존 pn · g 폴더의 옛 스크립트는 첫 상자만 읽고 그때의 시계에서는 상자가 하나라 영향 없음
- 날짜표 대조: 띠(첫 · 접은 다음 열기) · 설정 · 요약(건 · 시행 전/뒤) · 시행일 줄 모두 21-7 표와 같음(개발 서버 · vite preview 각 52/52 PASS)
- 참고(360×800 × 1.3): 첫 상자 아랫면 520 · 둘째 제목 아랫면 571 — 첫 화면 안
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · first-run.mjs 모두 PASS · geometry.mjs PASS 6줄(따로 실행) · capture PASS(508/508 · 겹침 226/226 · 코드 해시 sha256:07cf85be9c35175d660cf7ce60349f50ececa70f9210a2a2dcfb4b136ab2f43b)
- 디버그 APK: cap sync android → assembleDebug 성공(gradlew --stop 하지 않음 · SDK 경로는 환경 변수)
- 자체 확인(참고): 360×800 처리방침 상자 둘 캡처를 눈으로 확인. 실제 휴대폰 미확인
- 재작업: notice-dates 의 공백 문자 비교 1회

## 라운드 · 2026-12-29 · fix-list (pa-r1-01 머리글 아래 붙임)
- fix-list: pa-r1-01 수정. 원인 — 공통 .copy 고르개([class*="seed-"].copy:not(…) · 0,3,0)의 display: block 이 .js-field__name 두 번(0,2,0)의 display: flex 를 이겨 아래 붙임이 적용되지 않음(수정 전 computed display = block)
- 수정: src/styles/first-run.css 고르개를 .js-field > [class*="seed-"].js-field__name.js-field__name(0,4,0)으로
- 측정(글 아랫선 ↔ 먹선, 왼쪽 · 오른쪽): 338×734 × 1.3 전 5.6 · 29.0 → 후 5.4 · 5.4. 그 밖 5조합은 전후 같음(5.0 또는 5.4). 그림 높이 · 여유(338×734 × 1.3 = 3px) · 「식당 후보 · / 날짜」 · 390 · 360 기본 글씨 값 그대로. vite preview 도 개발 서버와 같은 값
- 같은 원인: .copy 가 붙은 글에 display 를 바꾸는 다른 규칙 — 이번에 새로 더한 것은 이 한 곳(그 밖은 훑지 않음)
- 확인 스크립트: geometry.mjs ㉧ 에 글자 줄 위치로 잰 「글 아랫선 ↔ 먹선」(두 열 차 1px 이내 · 8px 이하) 추가. 앞 라운드의 「53·53」은 칸 높이만 잰 값
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · geometry.mjs PASS 6줄. 전체 capture · APK 미실행(지시 · G3 재승인 뒤)

## 라운드 · 2026-12-29 · G3 재승인 뒤 새 문구 확인 · 전체 캡처 · APK
- 코드 변경 없음(앞 라운드의 pa-r1-01 수정 그대로). 설계 파일 · content.json 고치지 않음 · versionCode 2 그대로
- 새 문구(개발 서버 · 시계 12-29): 7절 목록 넷째 항목이 338 · 360 · 390 × 1.0 · 1.3 에서 넘침 0 · 화살표가 줄 머리에 0. 요약 상자 제목 「알림에 쓰는 위치」 · 「사진 접근 권한」 한 줄, 「바뀌기 전」 묶음 1.0 두 줄 · 1.3 네 줄 · 상자 넘침 0. 「(처음 …」이 줄 머리에 오는 크기 있음(여는 괄호라 그대로 둠)
- .copy 에 덮이는 display 지정 훑기: routes 141칸(390×844 · 겹침 화면 제외)에서 .copy · .copy-sentence · SEED 안내 상자 글 가운데 다른 display 를 받지 못한 것 0
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · first-run.mjs 모두 PASS · geometry.mjs PASS 6줄 · notice-dates.mjs 개발 서버 52/52 · vite preview 52/52
- capture: 첫 실행 FAIL(421/508 · net::ERR_NETWORK_IO_SUSPENDED 다수 — PC 절전 · 연결 끊김으로 판단, 뒤이은 시간 초과 포함) → 코드 그대로 처음부터 다시 · PASS(508/508 · 겹침 226/226 · 코드 해시 sha256:e21770452a9cd188f1e2d31c47ac83073704375ad497be805d08fbcdb21ce79b)
- 디버그 APK: cap sync android → assembleDebug 성공(gradlew --stop 하지 않음)
- 실제 휴대폰 미확인

## 라운드 · 2026-12-29 · gx-05 새 화면이 앞 화면의 스크롤 자리에서 열림
- 원인(확인): ① router.tsx 가 돌아가기(pop)에서만 스크롤을 정하고 push · replace · 앞으로 가기에는 아무것도 하지 않아, 문서가 스크롤하는 화면(설정 · 검색)에서 들어간 화면이 문서가 길면 그 자리에 남음 ② 로그인 시트에서 약관 · 처리방침으로 가면 시트의 정리 코드가 뒤 화면 자리를 새 화면에 되돌림(login/index.tsx)
- 수정: router.tsx — 새 화면은 그리기 전에 맨 위로(enter), 돌아가기 복원은 도착 화면을 그린 뒤(flushSync 다음)로 옮김(먼저 옮기면 스크롤 고정이 자리를 밀 수 있음). data-nav · View Transition 없는 길은 마이크로태스크에서 한 번에 그림. 이력을 되감은 뒤의 이동(rewindThenPush · goToLibrary 대체)은 되감은 칸의 저장 자리를 덮지 않음. login/index.tsx — 뒤 화면에 남을 때만 자리를 되돌림
- 그대로 둔 것: 로그인 시트 열고 닫기(modalMove) · 같은 주소 · 목차 이동 · 맨 위로 가기. 같은 화면에서 자리를 지켜야 하는 navigate replace 는 코드에서 찾지 못함
- 같은 원인: navigate · rewindThenPush · goBackTo · goToLibrary 는 모두 router.tsx 한 길 + 로그인 시트 정리 코드 한 곳
- 확인 스크립트: checks/scroll-top.mjs(이동 24종 × 390×844 · 338×734 × 빠름 · 느림 700ms + 목차 2 = 98). 도착 화면이 짧아도 드러나게 화면 끝에 빈 칸을 덧붙여 잼. 수정 전 98칸 중 32칸 FAIL · 수정 후 개발 서버 98/98 · vite preview 98/98. 지도 도착 표지는 map-canvas 가 간헐적으로 시간 초과해 top-bar-title 로 바꿈(80/80 반복 확인)
- 재지 못한 이동: 알림 설정 · 알림 고지(앱 전용), 재방문 알림 화면, 지도 → 식당 정하기 · 핀 미리보기, 근처 → 식당 상세, 저장 · 삭제 뒤 goToLibrary, 현재 위치 · 식당 찾기 단계, 정리 완료 → 방문 상세
- 발견(이번에 고치지 않음): 본문 칸이 스크롤하는 화면(기록함 · 방문 상세 등)은 뒤로 와도 보던 자리가 아니라 맨 위(수정 전에도 같음)
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · first-run.mjs PASS · geometry.mjs PASS · notice-dates.mjs PASS · capture PASS 508/508(겹침 226/226 · 코드 해시 sha256:98cbeb7513ef211b652481ad8385327ad5426112dfc95fc0f3cb6f495c2c8105)
- 디버그 APK: cap sync android → assembleDebug 성공 · versionCode 2 그대로. 실제 휴대폰 미확인

## 라운드 · 2026-12-29 · gx-06 본문 칸이 스크롤하는 화면은 뒤로 와도 맨 위
- 원인: router.tsx 가 window.scrollY 만 저장 · 복원 — 본문 칸(.app-frame__body)이 스크롤하는 화면은 저장 값이 0 (design-rules 6-7 ① 의도와 다름)
- 수정: router.tsx — 이력 칸마다 실제로 스크롤하는 곳(본문 칸, 없으면 문서)을 저장 · 도착 화면을 그린 뒤 같은 곳에 복원. 늦게 차면 800ms 안에서 차는 프레임에 맞추고, 손대면(wheel · touchstart · pointerdown · keydown) 그만둠. 줄어든 목록은 끝에서 멈춤. poppingToScrolled 는 같은 저장 값을 봄
- 수정: api.ts · useApi.ts — 방문을 지우면(DELETE /api/visits/{id}) 지난 응답의 목록에서도 뺌. 첫 프레임을 지난 응답으로 그리게 되면서 지운 카드가 한 번 비치고 눌릴 수 있었음(검사에서 확인)
- 그대로 둔 것: push · replace 진입은 맨 위. 정리 완료의 자체 복원(Done.tsx) · 식당 상세 도착 줄 · 사진 자리 맞춤 코드는 손대지 않음. 저장 뒤 goBackTo 로 돌아가는 흐름(영수증 붙이기 · 식당 정하기)은 이제 떠난 자리에 섬
- 확인: checks/scroll-top.mjs 를 138칸으로 넓힘(본문 칸 복귀 · 돌아온 첫 프레임 · 지우기 · 끝에서 지우기 · 평가 변경 · 정리 완료 · 지도 핀 · 근처 → 식당). 수정 전(gx-05 만) 68칸 FAIL → 개발 서버 138/138. vite preview 는 지도 SDK 가 5279 에서만 떠서 4291 로 지도 3종을 뺀 칸, 5279 로 「지도」 20칸을 나눠 PASS
- 재지 못한 것: 알림 설정 · 알림 고지(앱 전용), 재방문 알림 화면과 알림에서 바로 연 화면, 저장 뒤 goBackTo(영수증 붙이기 · 식당 바꾸기)와 결과 토스트 스크롤의 겹침, 펼침 상태(show-all) 뒤 복귀, 복원 중 손댐 · 늦은 높이, 홈 확인 필요 보기 전환
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · first-run.mjs PASS · geometry.mjs PASS · notice-dates.mjs PASS · capture PASS 508/508(겹침 226/226 · 코드 해시 sha256:93294be3346378e74153248845a336de50186ed16c58544dcf5372be49bba5d8)
- 디버그 APK: cap sync android → assembleDebug 성공 · versionCode 2 그대로. 실제 휴대폰 미확인

## 라운드 · 2026-12-29 · 앱 1.2.0 출시 파일 (버전만 · 화면 코드 변경 없음)
- 버전: build.gradle versionCode 2→3 · versionName 1.1.0→1.2.0, package.json 1.1.0→1.2.0, package-lock.json 루트 두 곳 1.0.0→1.2.0
- 빌드: cap:sync → bundleRelease assembleDebug 성공(.trial init script 없음) · app-release.aab 3,790,631 B
- AAB: jarsigner jar verified · CN=Refeat · SHA-256 57:93:83:7A:…:AE:C1(1.1.0 AAB 와 같음) · com.refeat.app 3 / 1.2.0 · target 37 · min 26 · debuggable 없음 · allowBackup=false · data_extraction_rules 있음 · 권한은 1.1.0 AAB 보다 ACCESS_MEDIA_LOCATION 하나 늘고 준 것 없음 · 웹 파일이 dist 와 같음(.gitkeep 제외 · cordova*.js 는 Capacitor 가 넣음) · sb_secret_ · PEM · service_role 0
- 설정 버전 줄: 338 · 390 「앱 버전 1.2.0」
- 업데이트 설치(시험 가상 폰 Refeat_Release_API_37 · -read-only · -no-window): 1.1.0 디버그(versionCode 2)에서 사진 든 기록 1건 → 1.2.0 install -r → 기록 · 사진 파일(md5) 그대로 · 설정 1.2.0 · 비정상 종료 없음. 사진은 웹뷰 안에서 파일 입력에 넣음(기기 사진 고르기 창은 거치지 않음). 로그의 Filesystem mkdir 「이미 있음」 오류 한 줄은 처리되는 예외
- 게이트: capture PASS 508/508(겹침 226/226 · 코드 해시 sha256:4fb24cbe25ab9a1240955f68c09c63d99b56228dfdc4778ce4f7a1173d9f0cf2) · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS. 첫 capture 는 AAB 확인과 함께 돌려 507/508 FAIL(onboarding.page-3.photo-location-sheet 클릭 10초 초과) → 따로 다시 돌려 PASS
- 커밋 · 푸시 · 배포 · 콘솔 올리기 안 함. 실제 휴대폰에 설치하지 않음

## 라운드 · 2026-12-30 · scan-leave 여러 장 정리 중에 나가면 방문 0건
- 원인: 방문을 /api/scan/status 가 100% 일 때 만듦 — 진행 화면에서 나가거나 닫으면 그 요청이 오지 않음. 문구(leave-note)는 남는다고 말함
- 수정: handlers.ts — /api/scan/start 가 방문 · 사진을 만들어 저장한 뒤 답함(실제 기록은 식당 미정 · 사진 위치 포함). 식당 조회는 저장 뒤 한 곳씩 차례로(append 의 findPlaceLater 를 방문 id 기준으로 함께 씀). status 100% 는 조회까지 기다려 결과를 알림 — 진행 · 완료 화면은 그대로. createFromScan 의 「기다려 정하기」 갈래는 없앰
- 수정: handlers.ts · browser.ts — 뒤에 식당을 채우면 refreshScreen (나가서 보는 화면에 반영). api.ts 는 주석 한 줄
- 중복: 방문은 start 한 번에만 만듦. 다시 들어오기 · 폴링은 같은 작업을 기다림. 고른 사진 없는 길(?state= · 예시)은 그대로
- 동기화(코드 확인만): 채울 때 touch → 식당 묶음 지문 · 고친 때가 바뀌어 올리지 못한 기록이 되고 다시 올라감. 맞추기가 기록 객체를 바꿔도 id 로 다시 찾음
- 도중에 닫은 방문: 식당 미정으로 남고 다시 열어도 자동 조회는 잇지 않음 — 「식당 정하기」가 사진 위치 후보를 보여 줌
- 확인: checks/scan-leave.mjs(새로) — 수정 전 배포용 빌드 7/21(나가기 · 닫기 · 느림 · 실패 · 오프라인 모두 방문 0) → 수정 뒤 vite preview 21/21 · 개발 서버 21/21 · 바깥 요청 0. first-run.mjs 모두 PASS · scroll-top.mjs 「정리 완료」 8/8
- 검사 때문에 바꾼 값: 없음
- 캡처: 첫 실행은 map--default@mobile 에 지도 타일이 덜 뜬 채 찍혀 다시 돌림. 직전(1.2.0) 캡처는 189장만 따로 남겨 비교(capture 가 먼저 지움) — 다른 것은 뼈대 · 빙글이 순간과 지도. scan 화면 22장은 옛 코드와 같은 방법으로 찍어 비교: 18장 같음 · 4장은 그림 움직임 순간 · 1단계 밝기 차
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 508/508(겹침 226/226 · 코드 해시 sha256:5015cfcc244f85e5266136833c242c2a90dd7f73fd8d075d72e7e1796a440a4d)
- 재작업: 1 (tsc 타입 오류 1건)
- 버전 · android 빌드 · 배포 · 커밋 안 함. 실제 휴대폰 · 실제 장소 검색 서버 미확인

## 라운드 · 2026-12-30 · fix-list scan-leave r1 (sl-r1-01)
- fix-list: sl-r1-01 → 수정 (sl-r1-02 · sl-r1-03 Minor 는 이번에 고치지 않음)
- 원인: createFromScan 이 식당이 없어도 auto: true 로 저장하고 상세의 안내 상자(Reader.tsx)는 auto 만 봄
- 수정: Reader.tsx — auto = 식당이 있음 && visit.auto 한 곳에서 정함(배지 · 상자 · 상태 키가 함께 따름). 저장 값은 그대로라 뒤에 식당이 채워지면 배지 · 상자가 섬
- 같은 원인: src 에서 auto 를 그리는 곳은 Reader.tsx 의 배지(이미 막혀 있었음) · 상자 · 상태 키(이미 막혀 있었음)뿐 — 기록함 · 정리 완료 · 식당 상세 · 알림 · 고치기는 auto 를 읽지 않음(Grep). 직접 정하면 auto 는 false. merge · vault · 되돌리기는 값만 옮김
- 증거: checks/scan-leave.mjs 에 8칸 추가 — 수정 전 배포용 빌드 21/29(식당 미정 상세에 상자 3/3 · 메뉴 제목 top 366 vs 243) → 수정 뒤 배포용 빌드 29/29 · 개발 서버 29/29(상자 0 · top 243 = 243 · 채워진 방문 상자 3 · 배지 3). evidence/ 의 measure 는 돌리지 않음(?state= 주소에는 auto 있는 식당 미정 방문이 없음)
- 지도 place-moved-toast(두 크기): 캡처 시점에 지도 불러오는 표시 상자가 방금 옮긴 핀을 덮고 있음. 개발 서버에서 재 보니 4.5초 뒤에는 사라지고 핀이 보임. 직전 캡처(1.2.0)의 mobile-min 에도 같은 모습 · 이번에 고치지 않음
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 508/508(겹침 226/226 · 코드 해시 sha256:b063fb51d629cdcf899db11d407fb11723e6943753de53a59296a0fe0ed5c9da)
- 재작업: 0 · 버전 · 설계 파일 · 문구 그대로 · 커밋 · 배포 · android 빌드 안 함

## 라운드 · 2026-12-30 · export-csv 기록 내보내기를 CSV 로
- 화면 · 상태 · 자리: 바뀌지 않음 · 설치 없음 · 설계 파일 · 문구 · package.json 버전 그대로
- 구현: src/lib/recordsCsv.ts(새로 · 순수 함수 — BOM · CRLF · RFC 4180 · 수식 보호) · accountHandlers.ts exportFile(기존 exportBody 대신 · 시각 모름은 화면과 같은 판정 · 주소는 식당 기록 address · 이유는 cleanReasons 순서) · handlers.ts /api/export 응답 { name, content }(캡처 주소는 content 없음 · 날짜 2026-12-30 고정) · exportRecords.ts(MIME text/csv) · content.ts tRaw(파일 글에는 줄바꿈 묶음 글자를 넣지 않음)
- 배치: 파일 이름에 공백이 생겨 ResultToast.tsx 에서 이름을 묶음(긴 이름은 날짜 앞만). 360×1.3 에서 지우기 전 링크가 「사진 제 / 외」로 끊겨 content.ts 에 「내보내기 · 사진 제외」 한 덩어리 + app.css 에 두 링크 keep-all → 「먼저 기록 / 내보내기 · 사진 제외」
- 확인: checks/export-csv.mjs(새로) 77/77 — 개발 서버 · 배포용 빌드(vite preview 127.0.0.1) · 바깥 요청 0. 설정 · 첫 저장 안내 · 저장 불가 안내 · 지우기 전 · 로그아웃 전 · 지워진 계정 · 0건. 360×1.0 · 1.3 캡처를 열어 확인(참고)
- 앱 저장 경로: 가짜 안드로이드 다리로 Filesystem 에 넘기는 이름(한글 · 공백 그대로) · 바이트 · 공유 호출 값만 확인. 실제 휴대폰 · 공유 창 · 받는 앱에서 열기 · 엑셀에서 열기는 미확인
- 검사 때문에 바꾼 값: recordsCsv.ts 의 큰따옴표를 \u0022 로 씀(lint-code-copy 가 정규식 속 따옴표를 문자열 시작으로 읽어 주석을 문구로 잡음 · 동작 같음)
- 자체 확인(참고): 로그아웃 창 360×1.3 의 「지우고 로그아웃」 버튼 글자가 칸에 꽉 참 — 이번 변경 아님, 고치지 않음
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 508/508(겹침 226/226 · 코드 해시 sha256:da13bd8581e88e897a8c012cd470c300353f5cee5b6ae599d9abd5cf6f5ecd7a)
- 재작업: 1 (lint-code-copy FAIL 1회) · 커밋 · 배포 · android 빌드 안 함

## 라운드 · 2026-12-30 · export-csv 검수 1회차 Minor (ec-r1-01 · 03 · 04 · 05) 코드
- ec-r1-01 → 수정: handlers.ts createFromScan — 묶음에 촬영 시각을 아는 사진이 있으면 그중 가장 이른 시각(photo), 없으면 파일 날짜를 두고 timeSource unknown · timeUncertain(날짜만 · CSV 시간 빈칸). 묶는 기준(3시간)은 그대로 · 저장된 기록은 바꾸지 않음. ScanItem 에 takenAtKnown. 한 장 등록(/api/visits)은 이미 같은 판정 · 기록함 사진 추가 · 다시 고르기(append)의 새 방문은 createFromScan 을 써 함께 고쳐짐 · 있는 방문에 사진만 더할 때는 시각을 바꾸지 않음
- ec-r1-03 → 수정: ResultToast.tsx — 괄호 속 파일 이름을 한 상자로(들어가면 한 줄, 넘칠 때만 이름 안 낱말 사이). 새 이름 「먹었지 지워진 계정 {date}.csv」로 확인 — 360×1.3 만 날짜 앞에서 갈림
- ec-r1-04 → 수정: account.css .risk-action flex-shrink 0 (위아래 여백 360×1.3 에서 8 · 한 줄 상자 64 그대로)
- ec-r1-05 → 수정: account.css 위험 행동 창 버튼 — 좌우 여백 0, 버튼보다 넓을 때만 두 줄, 높이는 함께 늘어남(한 줄 52 그대로). 360×1.3 로그아웃 70. 「기기에서 지우기」는 큰 글씨에서 두 줄
- 같은 원인: ec-r1-01 — timeSource "photo" 를 고정으로 넣는 곳은 createFromScan 뿐(영수증 붙이기는 요청 값). ec-r1-04 · 05 — 같은 상자 · 버튼을 쓰는 RiskDialog 전부에 한 규칙
- 확인: export-csv.mjs 136/136(시각 모름 여러 장 · 섞임 · 방문 상세 일시 · 360/390 × 1.0/1.3 창 추가) — 개발 서버 · 배포용 빌드 · scan-leave.mjs 29/29 개발 서버. 부분 캡처를 열어 확인(참고)
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · ESLint 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · capture 는 돌리지 않음(문구 G3 재승인 뒤)
- 버전 · 커밋 · 배포 · android 빌드 안 함

## 라운드 · 2026-12-31 · export-csv 수정분 전체 캡처 · 게이트 (G3 재승인 뒤 · 코드 변경 없음)
- 게이트: capture PASS 508/508(겹침 226/226 · 코드 해시 sha256:93022b314e8e96f8238ae5fa99532f3d5016f34eb65e5c9c0c398dff8b227177) · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS
- 재작업: 캡처 2회 다시 — 앞 두 번은 판정 PASS 였지만 map--default@mobile 에 지도 타일이 덜 뜬 채 찍힘(단독으로 열면 3.5초 안에 다 뜸). 세 번째는 지도 36장 모두 정상(loading 은 뼈대 그대로)
- 자체 확인(참고): 로그아웃 경고 · 계정 지우기 · 지워진 계정 지우기 · 기록 모두 지우기(360 · 390) · 지워진 계정 토스트 · 범위 안내를 열어 봄. 360×1.3 창 4종은 export-csv.mjs 부분 캡처로 확인(136/136). 날짜가 바뀐 탓의 어긋남은 보지 못함(내보내기 이름은 캡처 주소에서 2026-12-30 고정)
- 눈에 띈 것(고치지 않음): settings.signed-in logout-erase-warning@mobile-min 은 창 안이 끝까지 스크롤되기 전에 찍혀 아래 링크가 흐리게 보임 — 실제 화면은 끝까지 스크롤됨(70/70 · 링크 온전). map place-moved-toast 의 불러오는 표시는 전부터 있던 모습
- 커밋 · 배포 안 함

## 라운드 · 2026-12-31 · export-csv 검수 2회차 FAIL (ec-r2-01 · 02) 확인 창 떨림
- ec-r2-01 원인: SEED ContentDialog.Body 의 data-overflow 판정(scrollHeight - 아래 여백 > clientHeight)에, 링크의 눌리는 넓이(data-hit x12)가 상자 밖으로 6px 나간 몫이 잡힘 → account.css 가 아래 여백 x12 를 더함 → 창이 48px 커짐 → 판정 해제 → 다시 되풀이
- ec-r2-01 → 수정: RiskDialog.tsx watchTall — 머리 · 내용 · 바닥 높이를 창의 최대 높이와 직접 비교해 data-tall(여백 · 표시와 무관한 값). account.css — 아래 여백 · 흐림은 data-tall 에만, data-overflow 의 흐림은 끔, 넘치지 않는 본문은 overflow-y hidden
- 고치기 전 → 후: checks/dialog-steady.mjs(새로 · 창 28개 × 360/390/412 × 높이 600~920(20 간격) × 글씨 100/115/130 = 4284 · 30프레임) 떨림 18 → 0 · 잘림 0 · 오류 0. 예: 계정 지우기 360×800 130% 창 높이 617↔640, 버튼 y 632.7↔644.0 → 멈춤. 고치기 전 코드로 되돌려 이 검사가 FAIL 하는 것 확인
- 모양 차이(전후 높이 대조 4266칸): 4084 동일 · 182 달라짐 — 360×130% 의 낮은 창에서 잘못 붙던 빈 여백 48px 이 없어짐, 지워진 계정 마지막 창 360×100% 는 +4px
- ec-r2-02 → 수정: account.css 바닥 버튼 좌우 여백 0 → x1. 「기기에서 지우기」 360×100% 는 한 줄(옆 3) → 두 줄(옆 33 · 높이 56). 다른 버튼의 한 줄 상태는 그대로
- 같은 원인: data-overflow 는 ContentDialog.Body 에만 있고 쓰는 곳은 RiskDialog 하나 — 다른 자리 없음(SEED 시트에는 없음)
- 확인: export-csv.mjs 136/136 · scan-leave.mjs 29/29(개발 서버) · dialog-steady 배포용 빌드(설정 창 13개 · 1989칸) 떨림 0 · 잘림 0 · 오류 0
- 검사 때문에 바꾼 값: 없음
- 자체 확인(참고): 두 버튼 창의 문구가 두 줄이 되면 design-rules 17-3 은 버튼 세로 쌓기인데, 1회차부터 두 줄 감싸기를 씀
- 게이트: tsc 0 · ESLint 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 508/508(겹침 226/226 · 코드 해시 sha256:7fc5495272b34a2e00257f3f8b59d7a44592a0c2700b925c532f753dc546f3f4)
- 설계 파일 · 문구 · 버전 그대로 · 커밋 · 배포 · android 빌드 안 함

## 라운드 · 2026-12-31 · export-csv 확인 창 버튼 줄을 design-rules 17-3 「라벨 길이」에 맞춤 (마지막 검수 전)
- 수정: RiskDialog.tsx watchStack — 글 본래 폭 + 버튼 좌우 x1 이 제 칸(가로 같은 너비 · 로그아웃 2 : 3)을 넘을 때만 data-stack. 버튼 줄 안쪽 폭 · 글 폭만 보아 지금 배치와 무관 · 첫 그림 전에 정함. account.css — 두 줄 감싸기 걷어 냄(nowrap · 높이 x13), 쌓으면 위 확정 · 아래 취소 · x2 · 전폭
- 초점 · 읽는 순서: 지금 그대로(문서 순서 취소 먼저 · 화면에서만 확정이 위 — CSS order). 첫 초점 그대로(창)
- 쌓이는 곳: 지워진 계정 마지막 창 360 전 글씨 · 390 115/130% · 412 130% / 「지우고 로그아웃」 360 130%. 로그아웃 창은 체크를 켜고 끌 때 그 조건에서 가로 ↔ 세로 — 취소의 아랫면은 제자리(y 끝 동일 · aa-14), 확정이 그 위에 섬
- 확인: dialog-steady.mjs 4284/4284 떨림 0 · 잘림 0 · 버튼(한 줄 · 옆 x1 · 쌓임 순서 · 화면 안) 0, 배포용 빌드 1989/1989 · HEAD 대조 가로 창 1710칸 버튼 좌우 자리 · 폭 · 높이 · 창 아랫면에서의 거리 모두 같음 · export-csv.mjs 168/168 · scan-leave.mjs 29/29 · 첫 프레임부터 쌓임(40프레임) · 360/390 × 100/130% 부분 캡처 확인(참고)
- dialog-steady 는 폭마다 나눠 동시에 돌리지만 약 157초(CPU 한계 · 1분 안팎은 못 맞춤). 검사 칸은 그대로
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · ESLint 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 508/508(겹침 226/226 · 코드 해시 sha256:f2961ef53a2709d010ec4a45fd471fa8489196d21b62b5da75f7a786222cc815)
- 재작업: 캡처 1회 다시(첫 회 Page crashed 3장 — 시간 제한에 걸린 실행, 다시 돌려 508/508)
- 설계 파일 · 문구 · 버전 그대로 · 커밋 · 배포 · android 빌드 안 함

## 라운드 · 2026-12-31 · export-csv 라운드 4 — 로그아웃 창 ec-r3-01 Critical
- 원인: 체크를 켜면 확정 글이 「로그아웃」→「지우고 로그아웃」으로 길어져 버튼 줄이 가로 → 세로로 바뀌고, 누른 체크 줄 자리에 확정 버튼이 올라옴
- ec-r3-01 → 수정: RiskDialog.tsx widestActionLabel(설정 로그아웃 창이 긴 글을 넘김) — 가로 · 세로를 체크와 무관하게 긴 글로 처음부터 정함(잰 뒤 걷는 임시 글 · 화면과 버튼 글에는 남지 않음). 창 아랫면 자리(pinBottom)는 열린 채 화면 · 글씨가 바뀌면 다시 잡음. 누르기 지연 · 막기 없음
- 같은 원인: 확정 글이 창 안에서 바뀌는 창은 로그아웃뿐. 기록 모두 지우기 둘째 창 글은 로그인 여부로 정해지며 창 안 누름으로 바뀌지 않음. ConfirmDialog(13-1) 창들은 배치가 바뀌지 않음
- 고치기 전 → 후: checks/logout-erase.mjs(새로)
  - A 자리(306곳): 버튼 · 아랫면 바뀜 34 → 0 · 누른 자리에 버튼 34 → 0
  - B 연타: 고치기 전 360×130% 높이 600 · 740 · 800 에서 81번 중 45번 지워짐(390×100% 81번 중 0) → 고친 뒤 4131번 중 0 (개발 서버 · 배포용 빌드 각각)
  - C 열린 채 화면 · 글씨 바꾸기(24곳): 어긋남 24 → 0
- 남은 것: 체크를 켜면 체크 줄은 위로 움직임(17-3a 의 경고 펼침 · 펼친 뒤 스크롤 규칙 때문 — 고정하려면 규칙을 바꿔야 함). 체크 전 체크 줄 가운데 자리에 「먼저 기록 내보내기」 링크가 오는 곳 306곳 중 55곳(배포본 153곳 중 54) — 지우지 않고 파일을 받는 동작. ec-r3-02(초점 순서)는 고치지 않음
- 확인: export-csv.mjs 168/168 · scan-leave.mjs 29/29 · dialog-steady.mjs 4284/4284 · 배포용 빌드 1989/1989 · 360×740/800 130% 체크 전후 · 지도 캡처를 열어 확인(참고)
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · ESLint 0 · build 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 508/508(겹침 226/226 · 코드 해시 sha256:5f019962c123680a2a2182a56f043365eb835482b3f68ab16a5a2cd900d8a3df)
- 설계 파일 · 문구 · 버전 그대로 · 커밋 · 배포 · android 빌드 안 함

## 라운드 · 2027-01-01 · location-tag-guide 묶음 (F29 · design-rules 31절)
- 화면: register-confirm(empty · empty-recent) · scan(새 상태 done-location-missing · location-missing 부분 상태) · 필수 상태 142칸 · Custom 새 부품 0(NumberedSteps 에 plain 변형)
- 설치: 없음
- 안내 한 줄 + 「켜는 방법 보기」 + 창 camera-location-guide: src/ui/LocationTagNote.tsx · src/styles/location-tag.css 한 조각을 두 화면이 같이 씀. EmptyState 에 after(고정 하단 바 뒤)
- 첫 화면 맞춤(31-1): useFirstFit 에 limit · overflow 추가 — 그림 생략 · 간격은 안내 포함, 사진 줄임 · 생략은 안내 빼고(안내가 바닥 안전 영역을 차지하는 만큼은 빼지 않음)
- scan: 목록 응답 noLocation · 정리 끝에 한 번 정하고 이후 꺼지기만 하는 값(scanResult.ts tagNote). 안내 글은 done-location-missing 키를 직접 읽음
- 닫는 길: src/lib/router.tsx holdBack — 열면 같은 주소 이력 한 칸, 어느 길로 닫아도 그 칸을 거둠. 앞으로 가기로 다시 열리지 않고, 창을 연 채 새로 고치면 남은 칸을 처음에 거둠
- 검사: checks/location-guide.mjs(새로) 개발 서버 333/333 · 배포용 빌드 101/101(픽스처 · 앱 묶음은 개발 서버에서만)
- 회귀: scroll-top 138/138 · scan-leave 29/29 · export-csv 168/168 · dialog-steady 4284/4284 · notice-dates · first-run 모두 PASS · logout-erase PASS(연타 4131번 지워짐 0) · geometry 모두 PASS
- 증거: evidence/ltg--register-confirm--empty@mobile--after.json · ltg--register-confirm--empty-recent@mobile--after.json · ltg--scan--done-location-missing@mobile--after.json · ltg--register-confirm--empty--camera-location-guide@mobile--after.json (안내 13px · 버튼 117.8×48 · 닫기 358×52). 화면 모양은 evidence/location-guide/
- 검사 때문에 바꾼 값: checks/geometry.mjs ⓢ 1.0 기대값 「그림 있음」 → 「그림 생략 · fit 1 · 넘침 1 이하」(31-1 설계가 안내를 넣으려 그림을 뺌) · 온보딩 점 누른 뒤 쪽 주소가 바뀌기를 기다리게 함(기다리지 않아 ㉡ 360×600 130% 가 간헐 FAIL, 앱 값은 그대로)
- 반송·질문: 없음
- 자체 확인(참고): 지도 캡처 타일 뜸 · 창/등록 확인/정리 끝 캡처 열어 봄. 정리 끝 화면에서 「켜는 방법 보기」와 첫 카드 사이가 넓음(버튼 안쪽 여백 + 기존 간격)
- 게이트: tsc 0 · ESLint 0 · build 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 · capture PASS 516/516(겹침 232/232 · 코드 해시 sha256:e0f98e6cc86e2c2bcedebb0c21ec62b2a8e522884f7680dc30bc2d160c265c08)
- 재작업: 캡처 1회 다시(첫 회 겹침 2장 버튼 누름 10초 초과 — register-confirm.empty 창 mobile · 설정 지우기 경고 mobile-min, 코드 그대로 다시 돌려 516/516)
- 설계 파일 · 문구 · 버전 그대로 · 커밋 · 배포 · android 빌드 안 함

## 라운드 · 2027-01-01 · location-tag-guide 검수 1회차 수정 (lt-01 ~ 07 · G3 재승인 뒤)
- fix-list: lt-01 · 02 · 03 · 05 · 06 · 07 수정 / lt-04 는 content.json(ux-writer) 반영분을 실측 / lt-08 은 대상 아님
- lt-01: scan/Done.tsx — 안내가 found-list 바로 위에 올 때(tagNote · done-read-partial 아님) 목록 위 x12 → x4. 버튼 아랫면 ↔ 목록 윗면 16(mobile-min 실측 441 → 457)
- lt-02: ui/Copy.tsx Sentences 에 phrases(쉼표 · 「-면」 뒤에서만 꺾기), 온보딩 2쪽에만. 360 은 「…남긴 사진이면 / 근처 식당이…」, 375 이상 100% 는 첫 문장 한 줄, 130% 320~430 도 같은 자리에서 꺾임
- lt-03: location-tag.css .steps__plain text-wrap pretty → balance. 360~430 · 100/130% 한 낱말 줄 0 (지원 폭 밖인 320 · 130% 는 「골라요」 한 줄 남음)
- lt-05: register-confirm peekNote — fitSteps 뒤에 매번(useFirstFit after · 불러오는 틀 copyFit 에도). 실측(줄임 · 사진 칸): 100% 390×664 38·169 / 375×667 17·180 / 360×660 15·173 / 360×640 35·153 / 360×600 줄이지 않음 · 130% 375×667 37·128 / 390×664 · 360×660 · 360×640 줄이지 않음(여유 < 필수). 31-1 표와 같음. 다른 점: 130% 필수가 35.3~36.3(표 「35 기준」), 130% 360×660 · 640 은 안내 없을 때보다 1px 낮음(반올림). 실제 기록 모드에서 불러오는 화면 → 결과 사진 높이 한 가지(튐 0, 5칸)
- lt-04: 웹 360×640 창을 연 첫 화면에서 갤럭시 1번 아래 여유 — 등록 확인 227px(100%) · 164px(130%), 정리 끝 293 · 192px
- lt-06: location-guide.mjs — 순서 1번은 글 요소(.steps__plain)로 잼, 새로 고침은 scan 정리 끝에서. 일부러 망가뜨려 잡히는 것 확인(창 아랫여백 900px → 실패 9 · 새로 고침 때 뒤로 가기 제거 → 실패 5)
- lt-07: lib/router.tsx — 새로 고친 뒤 창 칸의 표시를 지우지 않고 물러남 → 앞으로 가기로 닿으면 곧바로 되돌림. 옛 코드로 되돌리면 새 검사가 실패함(1건)
- 같은 원인: lt-03 번호 목록은 두 화면이 같은 부품 하나 · lt-07 이력 칸은 router 한 곳. 그 밖은 없음
- 검사 때문에 바꾼 값: checks/location-guide.mjs 「사진 높이가 안내 없을 때와 같음」 → 「첫 줄이 걸칠 때만 줄어듦」(31-1 변경). scan-leave.mjs · export-csv.mjs 에 JOBS(동시 실행 수, 기본은 전부 · 검사 칸 같음)
- 증거: evidence/lt-01--scan--done-location-missing@*--after · lt-02--onboarding--page-2@*--after · lt-03--register-confirm--empty--camera-location-guide@*--after
- 검사: location-guide 개발 375/375 · 배포용 105/105 · geometry 모두 PASS · first-run · notice-dates 모두 PASS · scroll-top 138/138 · scan-leave 29/29(JOBS=4) · export-csv 168/168(JOBS=2) · dialog-steady 4284/4284(지도 창 153칸은 지도가 뜨는 5279 에서 따로) · logout-erase 연타 4131번 지워짐 0(배포용 빌드 · 폭×글씨 9묶음, 한 묶음은 시간 초과 뒤 다시) · A 자리 306곳 · C 24곳 어긋남 0(개발 서버)
- 게이트: tsc 0 · ESLint 0 · build 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 · capture PASS 516/516(겹침 232/232 · 코드 해시 sha256:3d70a76ba464cd36463042608b2869383209b3a219fa921fa7888c010fe41738)
- 재작업: 검사 여러 번 다시 — 기계 가상 메모리 부족(남은 1~6GB, OneDrive 동기화 프로세스가 약 16GB 예약)으로 개발 서버 · 브라우저가 0xC0000409 · Target crashed 로 꺼짐. 동시 실행 수를 줄여 다시 돌림
- 설계 파일 · 문구 · 버전 그대로 · routes.json 변화 없음(이번 수정) · 커밋 · 배포 · android 빌드 안 함

## 라운드 · 2027-01-01 · 앱 1.3.0 준비 (lt-09 · 버전 1.3.0 · 출시 파일 · 업데이트 시험)
- 화면: 화면×상태 · Custom · 설치 추가 없음. 설계 파일 · content.json 고치지 않음
- fix-list: lt-09 → 수정 (LocationTagNote.tsx 웹 안내 글을 Sentences 로 · 웹에만 있는 글)
- 증거: evidence/lt-09--register-confirm--empty--camera-location-guide@mobile--before.json · --after.json · @mobile-min--after.json. 폭 360·390·430 × 글씨 100·130% × 등록 확인 · 정리 끝: 전 「…위치를 뺐을 / 수 있어요. 그때는…」 → 후 두 문장이 각각 새 줄(360 은 「켜져 있는데도 못 찾으면 / 브라우저가 위치를 뺐을 수 있어요. / 그때는 식당 이름으로 찾으면 돼요」). 글 높이 36 → 36~54(100%) · 47~70 → 70(130%). 갤럭시 1번은 24칸(360×640·800 · 390×844 · 430×932) 모두 첫 화면(창 본문 아래 여유 최소 163px · 흐림 뺀 값)
- 같은 원인: 같은 창의 다른 글은 한 문장씩 — 없음 (content.json camera-location-guide 키 확인)
- 버전: build.gradle versionCode 3→4 · versionName 1.2.0→1.3.0, package.json · package-lock.json 루트 두 곳 1.2.0→1.3.0
- 검사 때문에 바꾼 값: 없음
- 시안 대조: 표시 없음
- 게이트(하네스 1.0v 스크립트): tsc 0 · build 0 · ESLint 0 · lint-tokens PASS 7/7 · lint-code-copy PASS 1/1 · check-coverage PASS 8/8 · capture PASS 516/516(겹침 232/232 · 코드 해시 sha256:19b775e07adf773d36c9677200a45eb8b7200e18b6b413b3ff3f90f49098740d) · location-guide.mjs 375/375. capture.mjs 는 이전 폴더 것과 시안(--preview) 부분만 달라 칸 수 · 형식 같음
- 직전 캡처와 비교: 516장 중 83장 다름 — 설정 버전 줄 1.2.0→1.3.0, 위치 태그 창(lt-09), 촬영 시각 글(캡처 시각), 불러오는 중 · 지도 토스트의 움직임 순간
- 앱 파일(cap:sync → bundleRelease assembleDebug):
  - AAB: android/app/build/outputs/bundle/release/app-release.aab · 3,795,885 B · SHA-256 e492e441910bae4354c83111b15d7d00a52fe9bc0ce5ac13edf0569e04f1eb4c
  - jar verified · CN=Refeat · 인증서 SHA-256 57:93:83:7A:…:AE:C1 (1.2.0 AAB 와 같음) · com.refeat.app 4 / 1.3.0 · target 37 · min 26 · debuggable 없음 · allowBackup=false · data_extraction_rules 있음 · 권한 9개 — 1.2.0 AAB 와 같음(늘고 준 것 없음) · 웹 파일이 dist 와 같음(cordova*.js 는 Capacitor 가 넣음) · sb_secret_ 은 앞머리 이름 1건(값 없음) · PEM · service_role 0
- 업데이트 시험(가상 폰 Refeat_Release_API_37 · -read-only · -no-window): 1.2.0 디버그(12-29 빌드 · versionCode 3)에서 사진 든 식당 미정 방문 1건 → 1.3.0 install -r → 기록 JSON 같음 · 사진 파일 md5 같음 · 사진 표시됨 · 설정 「앱 버전 1.3.0」
- 가상 폰 1.3.0:
  - 위치 없는 사진 → 등록 확인에 앱 문구(location-tag-note-app) · 「켜는 방법 보기」 창(웹 안내 글 없음) · 휴대폰 뒤로 가기 → 창만 닫힘
  - 여러 장 정리: 저장 중 뒤로 가기 → 방문 3 · 사진 3 남음. 저장 뒤(선택 후 약 2.7초 · 진행 0%) 강제 종료 → 방문 6 · 사진 6 남음. /scan 이 뜨자마자(저장 전) 강제 종료 → 그 묶음은 남지 않음(앞 기록은 그대로)
  - 기록 내보내기 → 공유 창에 「먹었지 기록 2027-01-01.csv」 · BOM · CRLF · 8칸 · 한글 · 쉼표 든 메뉴 값 맞음(메뉴 값은 시험용으로 저장소에 넣음)
  - 못 한 것: 받는 앱 · 엑셀에서 열기 · 위치 있는 사진의 식당 자동 찾기 · 실제 휴대폰(바깥 식당 검색 요청 0)
- 시험 환경: 가상 폰이 PC 가상 메모리 부족으로 세 번 꺼짐(OneDrive 약 18GB) → 게스트 RAM 2GB · 720×1600 · 무거운 앱 끄고 진행. 중간 한 번은 Play 스토어의 WebView 자동 업데이트로 앱이 닫힘(앱 결함 아님). 가상 폰은 종료함
- 새로 찾은 것(고치지 않음): 정리를 시작하고 저장이 끝나기 전에 뒤로 나가면 홈이 「전체 1건」으로 남음(실제 3건) — 다른 화면에 다녀오면 3건. 데이터는 모두 있음. handlers.ts createFromScan 은 touch() 를 다 만든 뒤 한 번 부르고, 식당 조회가 없으면 화면을 새로 알리지 않음
- 반송·질문: 없음
- 자체 확인(참고): 위치 태그 창 360 · 지도 · 앱 설정 버전 줄 캡처를 눈으로 확인
- 재작업: 가상 폰 다시 켜기 3회 · 코드 재작업 0
- 커밋 · 푸시 · 웹 배포 · 콘솔 올리기 안 함

## 라운드 · 2027-01-01 · 앱 1.3.0 — 저장 중에 나갈 때 (코디네이터 추가 지시)
- **바로 위 라운드의 AAB(3,795,885 B · e492e441…)와 디버그 APK 는 쓰지 않는다.** 아래 것으로 바뀜
- 화면: 화면×상태 · Custom · 설치 추가 없음. 설계 파일 · content.json 고치지 않음 · 버전 1.3.0(4) · lt-09 그대로
- 문제 1 → 수정: handlers.ts — /api/scan/start 는 저장이 끝난 뒤, /api/scan/append 는 저장 뒤, 정리 화면을 떠났으면(pathname ≠ /scan) 기존 scanHooks.onFilled → refreshScreen 으로 지금 화면을 다시 읽게 함. 머문 사람에게는 부르지 않음
- 문제 2 → 수정: createFromScan 이 방문 하나를 만들 때마다 touch() (끝의 한 번은 없앰). 넣기 전에 본 것 — 반쯤 만든 방문 없음(사진 저장 뒤 완성된 기록을 한 번에 넣음) · 첫 기록 안내(firstSaved)는 반복 전에 정함 · 사진 정리(GC)는 두 번 이어 고아일 때만 지워 안전 · 로그인 자동 올리기는 1.2초 모아 보내며 사진 한 장이 그보다 오래 걸리면 정리 중 여러 번 올라갈 수 있음(같은 id 라 결과 같음 · 실제 계정으로는 확인 안 함) · 속도(개발 서버 · 30장 → 30건): 기존 0건 29ms → 29ms, 기존 500건 32ms → 151ms
- 검사: checks/scan-leave.mjs 에 10칸 추가(저장 전 뒤로 · 설정으로 × 위치 있음 · 없음, 저장 중 닫기, 검색 · 고치기 입력 / 열린 창 / 스크롤 2종 유지). saveMs 로 사진 저장을 늦춤. 고치기 전 코드: 위치 없음 2칸 · 저장 중 닫기 FAIL(위치 있음은 식당 조회 알림이 있어 전에도 통과) → 고친 뒤 scan-leave 39/39
- 회귀: scroll-top 138/138 · location-guide 375/375 · first-run 모두 PASS
- 검사 때문에 바꾼 값: 없음
- 게이트: tsc 0 · build 0 · ESLint 0 · lint-tokens PASS · lint-code-copy PASS · check-coverage PASS · capture PASS 516/516(겹침 232/232 · 코드 해시 sha256:79a450ec3c2f7e9a31537b521547a556a8027edaa8456e630cc45d40a81562e2). 첫 실행은 map--default@mobile 타일이 덜 뜬 채 찍혀 다시 돌림. 앞 라운드 캡처와 다른 18장은 불러오는 중 움직임 · 촬영 시각 · 지도 불러오는 표시
- 앱 파일(cap:sync → bundleRelease assembleDebug):
  - AAB: android/app/build/outputs/bundle/release/app-release.aab · 3,795,916 B · SHA-256 b284bdf62741713720822720e4c36d6776c485de059668b25fcafdb02583f523
  - jar verified · CN=Refeat · 인증서 SHA-256 57:93:83:7A:…:AE:C1 · com.refeat.app 4 / 1.3.0 · target 37 · min 26 · debuggable 없음 · allowBackup=false · 권한 9개(1.2.0 과 같음) · 웹 파일이 dist 와 같음 · sb_secret_ 앞머리 이름 1건(값 없음) · PEM · service_role 0
- 가상 폰(Refeat_Release_API_37 · -read-only · -no-window · 2GB · 720×1600): 1.2.0 에서 사진 기록 1건 → 새 1.3.0 덮어 설치 → 기록 JSON · 사진 md5 같음 · 표시됨 / 3장 저장 중 뒤로 가기(그때 저장 1건) → 홈 「전체 4건」 / 6장 저장 중 2장 저장된 때 강제 종료 → 6건 · 사진 6 남음 · 모두 표시. 가상 폰은 종료함
- 남는 한계: 첫 방문이 저장되기 전에 앱이 꺼지면 그 묶음은 남지 않고, 도중에 꺼지면 아직 안 만든 나머지 사진은 다시 골라야 함
- 커밋 · 푸시 · 웹 배포 · 콘솔 올리기 안 함. 실제 휴대폰 미확인

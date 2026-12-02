# quality-r1 최종 검수 3라운드 — 묶음 C (search · place-detail · settings · policy-document)
- 검수일 2026-11-08 · 회차 3/3 · 캡처 해시 = 현재 해시 `sha256:7cc6517fe5806376dea2c68424f78ce5af89b63fcaae92d22dec5cc1ab8377d6` (code-hash 다시 계산해도 같음)
- 확인한 캡처: 34장 (화면×상태 17칸 · 390 @mobile · 360 @mobile-min) — 한 장씩 직접 열어 봄. 더 연 것: login--default--app-soon-login@mobile-min (로그인 창 제목 확인) · 스크롤 상태 직접 찍은 것 6장 · 2라운드 비교 1장
- 스크롤 상태는 개발 서버(5279)에서 직접 확인: `evidence/C-scroll.json` · `C-scroll-search.json` + `C-scroll--*.png` (검색은 내용이 짧아 390×520 · 360×480 으로 따로 확인)
- 측정(measure, --phase audit): `evidence/V3C-rvq15--settings--*` (확인 창 간격) · `evidence/V3C-topbar--search--default@*` (뒤로 버튼 · 칩)
- 기계용 판: `C.json`. 범위 밖: Polish(rv-q50 · q51 · q52) · 인터랙션 · 모션 · 처리방침 자리 표시(rv-q32) · 소셜 로고 파일

## 1. 앞 라운드 지적 판정
| id | 판정 | 근거 |
|---|---|---|
| rv-q01 확인 창 버튼 (회귀 확인) | **fixed** | 390 버튼 폭 151.5 · 151.5 같은 y 485.5 · 360 폭 138 · 138 같은 y (측정) |
| rv-q04 알림 준비중 창 설명 | **fixed** | 360 「알림이 없어도 방문 기록은 / 그대로 쓸 수 있어요」 — 마지막 줄에 한 낱말만 남지 않고 구 가운데서 꺾이지 않음 (설명 높이 57, 측정) |
| rv-q12 줄바꿈 (이 묶음 자리) | **fixed** | 설정 저장 안내 · 공유 대체 안내가 문장마다 한 줄 · 내보내기 토스트의 파일 이름이 한 덩어리 |
| rv-q14 로딩 뼈대 (search.loading 자리) | **not-fixed** | 뼈대에 날짜 열 · 월 머리 · 필터 자리가 아직 없음 — 3라운드 R4 는 기록함 · 방문 상세만 고침 |
| rv-q15 창 설명↔버튼 | **fixed** | 알림 준비중 창: 제목↔설명 8 · 설명↔닫기 16 (390 · 360). 모두 지우기 두 창: 제목↔설명 8 · 설명↔상자 12 · 상자↔버튼 16 (측정 V3C-rvq15) |
| rv-q65 두 문장 안내 줄바꿈 | **fixed** | 확인 창 「…기록이 / 이 브라우저에서 지워져요. / 지운 기록은…」(구 경계에서만 꺾임) · 공유 대체 안내 · 설정 안내 상자 모두 문장마다 한 줄 |
| rv-q72 공유 카드 로고 배지 | **fixed** | 글자 뒤 빈 곳이 왼쪽 여백과 비슷해짐 (두 크기, 눈대중) |
| rv-q73 최근 검색어 칩 | **partial** | 높이 48 → 36 은 고쳐짐. 보이는 알약이 × 눌림 칸 48 까지 감싸 글자와 × 사이가 크게 비고, 360 에서 셋째 칩이 둘째 줄(y 224)로 넘어감 (측정) |
| 설정 계정 줄 · 로그인 창 제목 (알려진 다음 묶음) | **fixed** | 계정 줄 「로그인·회원가입」 + 「준비중」 배지 → /login. 로그인 창 제목 「로그인 준비중이에요」, 알림 창은 공용 「앱 출시 준비중이에요」로 구분됨 |
| rv-q32 문서 자리 표시 | not-fixed (알려진 다음 묶음) | 출시 체크리스트 — 지적 아님 |
| rv-q50 · q51 · q52 | 범위 밖 (Polish) | 판정 안 함 |

집계: fixed 8 (rv-q01 · q04 · q12 자리 · q15 · q65 · q72 · 로그인 문구) · partial 1 (rv-q73) · not-fixed 1 (rv-q14 search 자리) · regressed 0 · 범위 밖 4 (rv-q32 · q50 · q51 · q52)

## 2. 새 이슈 (Critical 0 · Major 0 · Minor 6, 회귀 1)
| id | 대상 · 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 · 설계 변경 |
|---|---|---|---|---|---|---|
| V3C-001 (회귀) | 뒤로 버튼이 있는 모든 상단 영역 · 두 크기 | Minor | ui-detail:C · usability:일반화 가능성 | 뒤로 아이콘 왼쪽이 x 33으로, 본문 왼쪽 선(17)보다 16 안쪽에 있다 (버튼 폭 56 · 음수 여백이 적용되지 않음, 측정). 2라운드(약 21)보다 더 벌어졌다. 설정에서는 바로 아래 큰 제목 「설정」과 어긋나 눈에 띈다. 사진 상세의 원은 x 21이고 사진을 지난 뒤 아이콘은 x 29라서, 화면마다 뒤로 버튼 자리가 다르다 | `.top-btn` 선택자 우선순위를 올려 버튼 폭 48 · 왼쪽 여백 −12가 실제로 적용되게 한다. 공통 부품 | prototype-builder · 없음 |
| V3C-002 | policy-document.default · terms (both) | Minor | usability:일반화 가능성 · llm-inferred | 바 제목 「개인정보 처리방침」 바로 아래에 같은 글자의 문서 제목이 다시 선다. 같은 상황인 설정은 큰 제목이 지나간 뒤에 바 제목을 보여 준다. 규칙(13-14 ③ 그 밖 화면)대로 만든 결과다 | 문서 화면을 「큰 제목이 본문에 있는 화면」 줄로 옮긴다 | rules-builder · 있음 |
| V3C-003 | place-detail.default (360) | Minor | llm-inferred | 사진을 지나면 바에 「을지면옥」이 나오는데, 최대 스크롤이 그 지점이라 바 제목과 본문 이름이 위아래로 붙은 채 멈춘다. 13-14 ④가 미리 적어 둔 경우다 | 제목이 나오는 시점을 본문 이름 줄 아랫면 기준으로 옮긴다(④의 대안) | rules-builder · 있음 |
| V3C-004 | settings.default (both) | Minor | llm-inferred | 스크롤 약 20~59 구간에서 큰 제목은 가려졌는데 바 제목은 아직 없어, 화면 어디에도 「설정」이 보이지 않는다 (감시하는 요소가 글자를 감싼 div임) | 감시 기준을 글자 요소로 바꾼다 | prototype-builder · 없음 |
| V3C-005 | login.default 계열의 뒤 화면(설정) | Minor | usability:예측가능성 · llm-inferred | 시트 뒤 설정 화면에는 상단 바 대신 높이 56으로 고정된 빈 자리가 있어 뒤로 버튼이 없다. 360에서는 실제 높이(48)보다 8 커서 제목이 아래로 밀린다. 13-14 ⑤ⓕ를 확인할 수 없다 | behindSheet에서도 ScreenTopBar를 그린다 | prototype-builder · 없음 (A 묶음 화면) |
| V3C-006 | policy-document.default (390) | Minor | ui-detail:G | 「(카카오 / ·Apple·Google)」 — 둘째 줄이 가운뎃점으로 시작한다 | 세 이름을 nowrap으로 묶는다 | prototype-builder · 없음 |

## 3. 상단 고정(13-14) 확인 — 개발 서버에서 직접
- search: 상단 + 검색 칸이 한 묶음으로 고정된다 (390 높이 116 · 360 높이 108). 스크롤한 뒤에도 윗면 y = 0이고, 맨 위에서는 경계가 투명하며 스크롤 중에는 1px 선 rgb(216,208,195)가 보인다. 필터 탭은 본문과 함께 올라간다 (규칙대로)
- place-detail: 사진이 맨 위에서 시작하고, 종이 원(40 · 불투명 · 그림자 s1)이 있다. 360은 사진을 지나면 종이 바탕 + 선 + 제목 한 줄(높이 22)로 바뀐다. 390은 최대 스크롤(212)이 기준(236.5)보다 작아 끝까지 사진 위 원 모양으로 남는다 (규칙상 맞음)
- settings: 맨 위에서는 뒤로 버튼만 있다. 스크롤 30에서 선이 생기고, 스크롤 60부터 바에 「설정」이 나온다 (사이 구간은 V3C-004)
- policy-document · share-fallback: 뒤로 + 제목이 늘 보이고, 스크롤하면 선이 생긴다

## 4. 화면별 점수 (두 크기 중 나쁜 쪽 · 위계/가독성/밀도/일관성/사용성/라이팅)
| 화면.상태 | 점수 | 메모 |
|---|---|---|
| search.default | 5/5/4/4/5/5 | rv-q73 partial · V3C-001 |
| search.results | 5/5/5/4/5/5 | V3C-001 · rv-q50(Polish) |
| search.loading | 4/5/5/4/5/5 | rv-q14 not-fixed · V3C-001 |
| search.empty | 5/5/5/4/5/5 | V3C-001 |
| place-detail.default | 5/5/4/4/5/5 | V3C-001 · V3C-003 · rv-q51(Polish) |
| place-detail.default.share-card | 5/5/5/5/5/5 | rv-q72 fixed |
| place-detail.loading | 5/5/5/5/5/5 | |
| place-detail.empty | 5/5/5/4/5/5 | V3C-001 |
| place-detail.share-fallback | 5/5/5/4/5/5 | V3C-001 |
| settings.default | 5/5/5/4/5/5 | V3C-001 · V3C-004 |
| settings.default.export-toast | 5/5/5/4/5/5 | 뒤 화면 V3C-001 |
| settings.default.delete-all-confirm | 5/5/5/5/5/5 | |
| settings.default.delete-all-final | 5/5/5/5/5/5 | |
| settings.default.app-soon-notification | 5/5/5/5/5/5 | |
| settings.default.delete-all-done-toast | 5/5/5/5/5/5 | |
| policy-document.default | 4/5/5/4/4/4 | V3C-002 · V3C-006 · rv-q32(체크리스트) · rv-q52(Polish) |
| policy-document.terms | 4/5/5/4/4/4 | V3C-002 · rv-q32 · rv-q52 |

모든 칸이 4점 이상이다. 이 묶음에 남은 Critical · Major는 0이다.

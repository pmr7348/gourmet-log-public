# quality-r1 최종 검수 3라운드 · 묶음 A 검증 (onboarding · login · scan · home)

- 검증일 2026-11-08 · 캡처 design/04-build/captures/ 의 이 묶음 44장(390=@mobile · 360=@mobile-min, 겹침 화면 4종 포함)을 한 장씩 모두 열어 봄. 여기에 스크롤 · 링크 동작 증거 4장(verify-r3/evidence/V3A-*.png)을 더 봄
- 코드 해시: 캡처 sha256:7cc6517f… = 현재 sha256:7cc6517f… (code-hash 로 확인)
- 수치는 measure 측정값(design/04-build/evidence/V3A-*--audit.json)과 Playwright 스크롤 확인(verify-r3/A-scroll.mjs · A-export2.mjs)으로 적음. 못 잰 것은 「눈대중」이라고 적음
- 범위 밖: Polish · 인터랙션/모션 · 처리방침 자리 표시 · 소셜 로고 파일(없으면 글자만 나오는 것이 규칙 13-3)
- 기계용 판정: verify-r3/A.json

## 1. 앞 라운드 지적 확인 (16건 — 이 묶음 open 10 + resolved 유지 확인 6)
집계: **fixed 14 · partial 0 · not-fixed 1 (Polish, 범위 밖) · regressed 1**

| id | 판정 | 근거 | 메모 |
|---|---|---|---|
| rv-q03 | fixed | scan--done@… · scan--done-first-saved@… | 11건 = 4칸 + 「+7」 · 3건 = 3칸 |
| rv-q04 | fixed | scan--default--app-soon-scan-all@… | 이 묶음 자리: 마침표 · 문장마다 줄 · 「쓸 / 수」 꺾임 없음 (settings 자리는 다른 묶음) |
| rv-q12 | fixed | V3A-rvq12--scan--default@… · V3A-rvq12--onboarding--page-3@…audit.json | scan 단계 2 「같은 식당, 같은 시간대의 / 사진은 한 방문으로 묶어요」 · onboarding.page-3 360 두 문장 각 한 줄(19 · 19). 공통 처리가 새로 만든 꺾임은 V3A-002 |
| rv-q13 | **regressed** | V3A-001--scan--done-first-saved@… · V3A-rvq13--home--error@…audit.json | home.error 는 고쳐짐(링크 x 61 = 글 x 61 · 도움 줄 아래 8). scan.done-first-saved 저장 안내 상자가 68 → 89 로 다시 부풂(빈 둘째 줄 · 글 ↔ 링크 23) → V3A-001 |
| rv-q14 | fixed | login--loading@… · home--loading@… | home.loading 월 머리 · 타임라인 선 · 점 · 같은 열 행. 근처 줄 자리 없음은 V3A-006 |
| rv-q15 | fixed | V3A-rvq15--*…audit.json (창 셋 × 두 크기) | 설명 아래 끝 ↔ 첫 버튼 윗면 모두 16 (2라운드 32) |
| rv-q46 | fixed | onboarding--page-3@… | 접시 · 그릇이 카드 안에 온전히 들어감 |
| rv-q47 | not-fixed | home--empty@… | Polish — 범위 밖, 지적 아님 |
| rv-q63 | fixed | V3A-rvq63--login--default@…audit.json | 약관 안내 2줄(높이 36), 「봅니다」 홀로 줄 없음 |
| rv-q78 | fixed | login--migrate@… · home--default@… | 「방문 13건」 = 기록함 「전체 13건」 |
| rv-q06 · q41 · q42 · q43 · q44 · q45 | fixed (유지) | 해당 캡처 · 코드 | 회귀 없음 |

설계 묶음 확인(이 묶음 자리):
- **상단 고정 13-14** (home 6상태): 390 높이 56 · 360 48. 스크롤 400 · 끝까지 내려도 상단 윗면 y 0, 맨 위 경계 투명 → 스크롤 중 1px rgb(216,208,195) → 맨 위로 돌아오면 다시 투명. 예시 띠 아래 붙음(띠 y 0 · 상단 y 48) 유지. 시트 · 창의 딤이 상단까지 덮음. 지도 · 온보딩 · 스캔 · 로그인은 규칙대로 제외. 남은 것: V3A-003 · V3A-005
- **줄바꿈 13-7/13-7a**: 이 묶음 자리 모두 문장마다 줄 · 한 낱말 줄 없음. 새 꺾임 1건(V3A-002), 안내 상자 빈 줄 1건(V3A-001)
- **저장 불가 13-5** (home.error): 네 줄 구성 · 같은 시작선 · 경고색은 제목 + 아이콘만 · 링크는 그 자리에서 내보내고 토스트(설정으로 가지 않음). 토스트 문구 어긋남은 V3A-004
- **로그인 문구**: login-note · 안내 창 제목 「로그인 준비중이에요」 — 「앱 출시」 표현 없음, content 그대로

## 2. 새 이슈 · 회귀 (6건 — Critical 0 · Major 0 · Minor 6)
| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| V3A-001 | scan.done-first-saved | 390 · 360 | density | Minor | ui-detail:B · law:근접의 법칙 | 한 문장 저장 안내 상자의 글 칸이 높이 38(문장 19)이라 빈 둘째 줄이 생기고 글 ↔ 링크가 23(규칙 x1), 상자 89(2라운드 68). 측정: design/04-build/evidence/V3A-001--scan--done-first-saved@mobile(-min)--audit.json — rv-q13 이 자리 회귀. 같은 부품의 visit-detail 첫 기록 상자들도 확인 필요 | Callout 설명이 Sentences 로 끝날 때 빈 줄이 없게, 글 ↔ 링크 x1 을 measure 로 확인 | prototype-builder | 아니오 |
| V3A-002 | login.migrate | 360 | readability | Minor | ui-detail:G · usability:이해가능성 | 「옮기지 않아도 이 / 브라우저 기록은 그대로예요」 — 관형사 「이」가 줄 끝에 홀로(문장 높이 44 — V3A-002--login--migrate@mobile-min--audit.json). 13-7a 끝말 묶음 + balance 가 만든 꺾임. 약한 같은 예: 360 확인 필요 상자 「식당을 아직 / 정하지 못한 방문이에요」 | 한 글자 관형사 · 지시어는 뒤 낱말과 묶기(Sentences 한 줄) | prototype-builder | 선택 (13-7a 보강하면 rules-builder) |
| V3A-003 | home.demo-edited | 390 · 360 | density | Minor | ui-detail:M · llm-inferred | 예시 띠 48 + 상단 + 하단 바 84 = 22.3%(390) · 22.5%(360) — 13-14 ⑤ⓖ 17% 초과. 하단 바 84 ≠ 13-14 ① 계산식 80. 측정: V3A-003--home--demo-edited@…audit.json · V3A-gnb--home--default@…audit.json. ?demo=1 에서만 보이는 상태라 영향 작음 | 예시 띠 상태를 예외로 적거나 띠를 스크롤과 함께 올리거나 줄인다 · 하단 바 계산식 맞춤 | rules-builder | 예 |
| V3A-004 | home.error | 390 · 360 | writing | Minor | writing:원칙8 · usability:일반화 가능성 | 「지금 내보내기」 뒤 토스트가 「기록을 내보냈어요」 — content.json common 에 평평한 키 "toast.exported"(옛 값)와 중첩 toast.exported(「내려받기 폴더에 저장했어요 ({file})」, Q-078)가 함께 있어 옛 값이 잡힘. 저장 위치를 말하지 않고 설정의 내보내기 토스트와 갈림(증거: verify-r3/evidence/V3A-export-toast--home-error@mobile.png) | 중복 키 정리 후 토스트 다시 확인 (save-blocked 도) | ux-writer → prototype-builder | 예 (content.json) |
| V3A-005 | home.needs-check · home.empty | 390 · 360 | consistency | Minor | usability:일반화 가능성 · llm-inferred | 13-14 ③ · seed-map 은 home 전 상태 「로고 + 지도 · 검색 · 설정」인데 needs-check 는 왼쪽이 뒤로(back-to-all, 계약에 없음), empty 는 설정 하나뿐. 화면 자체는 말이 되나 계약과 코드가 갈라짐 | 한쪽으로 맞춤 — 유지하면 규칙 · seed-map 에 예외와 testid 등록 | rules-builder (→ structure-builder) | 예 |
| V3A-006 | home.loading | 390 · 360 | usability | Minor | usability:반응성 · llm-inferred | 뼈대에 「근처에서 가본 곳」 줄 자리가 없어 불러온 뒤 목록이 그만큼 밀림(눈대중) | 근처 줄 자리를 뼈대에 둔다 | prototype-builder | 아니오 |

## 3. 점수 (1~5, 두 크기 중 나쁜 쪽)
| 대상 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 |
|---|---|---|---|---|---|---|
| onboarding.default | 4 | 5 | 4 | 5 | 5 | 5 |
| onboarding.page-2 | 4 | 5 | 4 | 5 | 5 | 5 |
| onboarding.page-3 | 5 | 5 | 4 | 5 | 5 | 5 |
| onboarding.permission-denied | 4 | 5 | 4 | 5 | 5 | 5 |
| login.default | 4 | 5 | 4 | 5 | 4 | 5 |
| login.default.app-soon-login | 4 | 5 | 4 | 5 | 5 | 5 |
| login.migrate | 5 | 4 | 4 | 5 | 5 | 5 |
| login.loading | 4 | 5 | 4 | 5 | 4 | 5 |
| scan.default | 5 | 5 | 4 | 5 | 5 | 5 |
| scan.default.app-soon-scan-all | 4 | 5 | 4 | 5 | 5 | 5 |
| scan.loading | 4 | 5 | 4 | 5 | 5 | 5 |
| scan.done | 4 | 5 | 4 | 5 | 5 | 5 |
| scan.done-first-saved | 4 | 5 | 4 | 4 | 5 | 5 |
| scan.empty | 4 | 5 | 4 | 5 | 5 | 5 |
| home.default | 4 | 5 | 4 | 5 | 5 | 5 |
| home.default.upload-sheet | 4 | 5 | 4 | 5 | 5 | 5 |
| home.needs-check | 4 | 5 | 4 | 4 | 5 | 5 |
| home.demo-edited | 4 | 5 | 4 | 5 | 5 | 5 |
| home.demo-edited.demo-exit-confirm | 4 | 5 | 4 | 5 | 5 | 5 |
| home.loading | 4 | 5 | 4 | 5 | 4 | 5 |
| home.empty | 5 | 5 | 4 | 4 | 5 | 5 |
| home.error | 4 | 5 | 4 | 4 | 5 | 4 |

가장 낮은 값: 모든 차원 4 (3점 이하 없음). 앞 라운드보다 오른 자리: onboarding.page-3 · permission-denied 가독성, login 계열 가독성 · 라이팅, scan.done 사용성, demo-exit-confirm 일관성.

## 4. 임시 파일
verify-r3/A-scroll.mjs · A-export.mjs · A-export2.mjs · A-dom.mjs · A-build.cjs (검증용, 앱 코드 아님)

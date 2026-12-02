# quality-r2 최종 검수 1라운드 — 묶음 A (onboarding · login · scan · home)

- 검수일 2026-11-09 · 캡처 design/04-build/captures/index.json · 코드 해시 캡처 sha256:7e68b055… = 현재 sha256:7e68b055… (code-hash 로 확인)
- 연 이미지: 공식 캡처 48장(24칸 × 390 · 360, 겹침 화면 포함). 서버 직접 캡처 추가: login 4종 × 2크기, 모션 프레임(CDP 스크린캐스트). 근거 파일은 `evidence-A/` 폴더와 `design/04-build/evidence/V5A-*--audit.json`
- 상세 판정: `A.json` (reviewed 24 · verify 13 · issues 9)

## 1. 뿌리 이슈 판정 (A 범위)
| 뿌리 | 판정 | 요지 |
|---|---|---|
| Q2-003 로그인 시트 | **partial** | 시트 열림 · 닫힘 모션, 뒤 상단 바, Esc 닫힘은 고쳐짐. 다만 뒤 설정이 열 때 66~156ms, 닫은 뒤 약 520~555ms 에 뼈대로 번쩍임 → V5A-001 |
| Q2-016 상단 바 구성 | fixed | scan 은 ScreenTopBar(아이콘 x17 · 제목 x57 · y17/13 측정). needs-check 상단은 로고 + 지도 · 검색 · 설정, 제목 줄에 「전체 보기」 |
| Q2-017 내보내기 | fixed | 첫 기록 안내 · home.error 둘 다 바로 내려받기 + 같은 토스트(파일 이름 포함). 평평한 키는 지움 |
| Q2-027 빈 기록함 동사 | fixed | 「사진을 고르면」 = 「사진 고르기」 |
| Q2-015 줄바꿈 | **not-fixed** | login.migrate 360 「…이 / 브라우저…」 그대로(문장 높이 44) |
| Q2-010 온보딩 미리 받기 | fixed (A 범위) | 반쪽 그림 없음 · mo-page-in 250ms. 빈 쪽 한 프레임이 남음 → V5A-005 |
| Q2-009 scan 진행 → 완료 | fixed (A 범위) | 91 → 97 → 100% 에서 약 325ms 머문 뒤 완료 화면이 페이드로 나타남 |
| Q2-001 로딩 | **partial** | 종이 바탕 · 실물 머리는 고쳐짐. home.loading 뼈대에 「근처에서 가본 곳」 줄 자리가 없음(R2C-023) |
| Q2-007 기록함 스크롤 | fixed | 구분선 100ms easing |
| Q2-008 올리기 눌림 | fixed | 누르면 면이 #962D00 으로 바뀌고 손 뗀 뒤 약 90ms 에 시트 시작 |
| Q2-006 움직임 줄이기 | **partial** | 뼈대 빛 띠 정지 · 시트 100ms 페이드는 고쳐짐. 어둠 300ms · scan 완료 150ms 가 남음 → V5A-008 |
| Q2-002 화면 전환 방향 | **partial** | vt-push 로 방향이 생김. 상단 · 하단 바도 함께 움직임(build-log 에서 인정) |
| Q2-023 예시 띠 딤 | fixed | home.demo-edited 확인 창에서 예시 띠도 어둠 아래 |

집계: fixed 8 · partial 4 · not-fixed 1 · regressed 0

## 2. 브랜드 색 전환 회귀 점검
- 채운 버튼 = #B93901 brandSolid. 흰 글자 대비 5.76:1, 종이 위 5.66:1 (home.default · home.error · scan.default 측정). 눌림 #962D00
- 글자 · 아이콘은 먹색 rgb(34,32,28) 그대로이고, 진행 막대 · 토스트 · 타임라인 점도 먹색
- 위험 색: home.error 제목 #BE123C(5.57:1)는 장미색이라 주황 갈색 버튼과 헷갈리지 않음
- 도장 · 그림 포인트는 모두 #B93901/#F6DACD. scan 읽는 중 · 온보딩 3쪽 스캔선이 먹색인 것은 14절 1 · 3행 규정대로
- 결과: 화면 회귀 없음. 설계 문서에 옛 문장이 남아 있음 → V5A-009

## 3. 새 이슈
| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|
| V5A-001 | login 열기 · 닫기 | both | motion | **Major** | prd · usability:예측가능성 · ref:seukku | 뒤 설정이 다시 그려지며 뼈대 15개가 약 90ms(열 때) · 약 35ms(닫은 뒤) 번쩍임. 「뒤 화면 유지」 결정과 6-6 「200ms 안이면 뼈대 금지」에 어긋남 | prototype-builder | 아니오 |
| V5A-002 | login 공식 캡처 8장 | both | capture | **Major** | usability:정확성 · prd | 캡처가 390×1203 · 360×1195 전체 페이지로 찍혀 시트가 늘어나고 버튼이 빠짐. 서버에서 직접 연 화면은 정상. G5 증거로 쓸 수 없음 | prototype-builder | 아니오 |
| V5A-003 | home.needs-check | both | visual | Minor | ui-detail:H · usability:일관성 | 「2건」과 「전체 보기」가 같은 14px 굵은 먹 글자. 이중선이 y106 → y124 로 18 내려감 | prototype-builder | 아니오 |
| V5A-004 | 내보내기 토스트 | both | writing | Minor | ui-detail:G · writing:원칙1 | 「내려받기 폴더에 / 저장했어요 (파일)」로 꺾여 첫 줄이 반만 참(높이 58) | prototype-builder | 아니오 |
| V5A-005 | 온보딩 다음 | 390 | motion | Polish | llm-inferred | 이전 쪽이 한 프레임에 사라져 빈 쪽이 보임 | prototype-builder | 아니오 |
| V5A-006 | 기록함 도착 | 390 | motion | Minor | usability:반응성 · law:프래그난츠 법칙 | 썸네일 칸이 자리 바탕 없이 비었다가 한 장씩 나타남 | prototype-builder | 아니오 |
| V5A-007 | needs-check → 전체 보기 | both | ux | Polish | llm-inferred | 확인 필요 2건 → 기록함 1건. 시나리오 데이터가 상태마다 다름 | prototype-builder | 아니오 |
| V5A-008 | reduced 교체 · 어둠 | 390 | motion | Polish | llm-inferred | scan 완료 150ms · 시트 어둠 300ms (6-14 의 d2 와 다름) | prototype-builder · rules-builder | 예외로 둘 때만 |
| V5A-009 | design-rules 318 · seed-map note 3곳 | - | docs | Polish | usability:일반화 가능성 | 「올리기(먹색 전폭)」 · 「먹 면 brandSolid」 옛 문장 | rules-builder | 예 |

Critical 0 · Major 2 · Minor 3 · Polish 4

## 4. 점수 (두 크기 중 나쁜 쪽 · 위계/가독성/밀도/일관성/사용성/라이팅)
| 화면.상태 | 점수 | 비고 |
|---|---|---|
| onboarding.default · page-2 · page-3 · permission-denied | 5/5/4/5/5/5 | 아래쪽 빈 면 |
| login.default | 4/5/5/4/**3**/5 | V5A-001 (판정은 서버 캡처로) |
| login.default.app-soon-login | 5/5/5/5/4/5 | |
| login.migrate | 5/4/5/4/**3**/4 | 360 「이」 · V5A-001 |
| login.loading | 5/5/5/5/**3**/5 | V5A-001 |
| scan.default · loading · done · done-first-saved · empty | 5/5/4/5/5/5 | |
| scan.default.app-soon-scan-all | 5/5/5/5/5/5 | |
| scan.done-first-saved.export-note-toast | 5/4/5/5/5/4 | V5A-004 |
| home.default | 5/5/5/5/4/5 | V5A-006 |
| home.default.upload-sheet · demo-edited · demo-exit-confirm | 5/5/5/5/5/5 | |
| home.needs-check | 4/5/5/4/4/5 | V5A-003 · 007 |
| home.loading | 5/5/5/4/4/5 | R2C-023 |
| home.empty · home.error | 5/5/4/5/5/5 | |
| home.error.export-now-toast | 5/4/5/5/5/4 | V5A-004 |

4점 미만 칸: login.default · login.migrate · login.loading 의 사용성(3) — V5A-001

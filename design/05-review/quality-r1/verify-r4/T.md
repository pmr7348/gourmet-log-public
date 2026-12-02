# quality-r1 최종 검수 4라운드 — 검증 1 · 묶음 T (상단 바 ScreenTopBar 를 쓰는 화면 전체)
- 검수일 2026-11-08 · 회차 4 (사용자 승인 추가 라운드) · 캡처 해시 = 현재 해시 `sha256:d0f4cb81cacaf90b320eb40219e3f6bf1fc8c24983431479124fc93709c76ea2` (code-hash 다시 계산해 같음)
- 확인한 캡처: 94장 — home · visit-detail · place-detail · search · nearby · settings · policy-document · receipt · register-confirm 전 상태 47칸 × 390(@mobile) · 360(@mobile-min), 한 장씩 직접 열어 봄. 더 연 것: 스크롤 화면 4장
- 측정(measure, --phase audit, tag V4T-rvq80): 14칸 × 2크기 28개 — `design/04-build/evidence/V4T-rvq80--{screen}--{state}@{mobile|mobile-min}--audit.json`
- 스크롤 상태는 개발 서버(5279)에서 직접 확인: `evidence/V4T-scroll.json` + `evidence/V4T-scroll--*.png` (16화면 × 2크기 · 맨 위 / 400 / 끝)
- 기계용 판: `T.json`. prototype-builder 증거(rv-q80--*--after.json)는 참고만 함

## 1. rv-q80 판정 — **fixed**
| 자리 | 3라운드 | 4라운드 (측정) | 규칙 13-14 ③ · ④ |
|---|---|---|---|
| 뒤로 버튼 | x17 · 폭 56 | x5 · 폭 48 · 높이 48 (390 · 360) | 눌림 x12 · 첫 버튼 −x3 |
| 뒤로 아이콘 왼쪽 끝 | x33 | **x17** | 본문 왼쪽 선 17 |
| 바 제목 시작 | x77 | **x57** (= 5 + 48 + 4) | 뒤로 버튼 오른쪽 x1 |
| 사진 위 원(뒤로) | x21 | **x17~57** | 원 바깥 끝 = 본문 선 |
| 사진 위 원(더 보기, visit-detail) | - | 390 x333~373 · 360 x303~343 | 원 바깥 끝 = 오른쪽 선 |
| 바 높이 | 56 / 48 | 56 / 48 | 390 x14 · 360 x12 |

- 잰 칸: nearby.default · register-confirm.default · receipt.result · search.results · place-detail.empty · share-fallback · settings.default · policy-document.terms · visit-detail.editing-invalid · visit-detail.empty · home.needs-check(back-to-all) · place-detail.default · visit-detail.default · home.default(오른쪽 버튼) — 두 크기 모두 같은 값
- 31칸 캡처 전부에서 화살표 · 제목이 본문 왼쪽 선과 맞음을 눈으로도 확인. settings 는 화살표와 큰 제목 「설정」이 같은 선(3라운드에 가장 눈에 띄던 자리)
- 남는 것: 사진을 지난 뒤(④ ③) 아이콘 x25 · 제목 x65 — 규칙 「아이콘 자리 그대로」의 결과라 위반 아님 → V4T-001 (Minor)

## 2. 회귀 확인 — CSS 변경으로 깨진 것 없음
- 바 높이 · 위치: 스크롤 400 · 끝에서도 y0 고정. 예시 띠 화면(home.demo-edited)은 띠 y0 h48 + 상단 y48 한 묶음 그대로
- 구분선: 맨 위 없음 · 스크롤 뒤 1px 생김 (home · settings · policy · editing · register-confirm 360 에서 확인)
- 검색 칸 고정 묶음(search 4 · find-place 2): 칸 x17~373 · y56/48 · 묶음 높이 116/108 그대로, 지우기(×) 아이콘 오른쪽 365
- 오른쪽 버튼: home 지도 · 검색 · 설정 자리 3라운드와 같음 · 더 보기 원이 오른쪽 선에 맞음
- 제목 말줄임: 잰 바 제목 전부 한 줄(높이 22) · 넘침 없음. 가장 긴 「개인정보 처리방침」 폭 133.6
- 사진 상세: 맨 위 원 종이색 불투명 · 사진 지난 뒤 투명 + 종이 바탕 + 구분선 + 제목 한 줄
- 페이지 오류 0 (32회 열기)
- 이 묶음 밖 캡처에서 보인 기존 지적(rv-q12 · q73 · q77 · q82 · q85 · q87 · q91 · q92 · q95)은 그대로 — 새로 생긴 것 아님

## 3. 새 이슈 (Critical 0 · Major 0 · Minor 1, 회귀 0)
| id | 대상 · 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 · 설계 변경 |
|---|---|---|---|---|---|---|
| V4T-001 | visit-detail 읽기 · place-detail.default 의 사진 지난 뒤 (both) | Minor | ui-detail:D · usability:일반화 가능성 | 사진을 지나 종이 바탕이 된 뒤에도 버튼이 원 자리 그대로라 뒤로 아이콘 x25 · 바 제목 x65 · 더 보기 아이콘 오른쪽 365(390). 본문 선 17 · 다른 화면(아이콘 17 · 제목 57)과 8 갈린다. 13-14 ④ 대로 만든 결과(3라운드 x29 보다 줄어듦). 측정 evidence/V4T-scroll.json · 화면 V4T-scroll--visit-detail-default--end@mobile-min.png | ③ 에서 버튼 여백을 그 밖 화면 값으로 바꿔 17 · 57 에 맞출지, 버튼이 움직이지 않는 지금 규칙을 둘지 13-14 ④ 에서 정한다 | rules-builder · 있음 |

- 지적 안 함: place-detail.default 390 은 최대 스크롤 212 < 사진 기준점 236.5 라 바 제목이 나타나지 않음 (내용 길이 탓 · 규칙대로)

## 4. 다시 매긴 점수 (두 크기 중 나쁜 쪽 · 위계 / 가독성 / 밀도 / 일관성 / 사용성 / 라이팅)
| 칸 | 점수 | 바뀐 것 |
|---|---|---|
| register-confirm.default | 5 5 5 5 4 5 | 일관성 3→5 |
| register-confirm.loading · empty · no-candidates | 5 5 5 5 5 5 | 일관성 3→5 |
| register-confirm.find-place · find-place-empty | 5 4 5 5 5 5 | 일관성 3→5 (가독성 4 = rv-q95) |
| receipt.default · loading · error | 5 5 5 5 5 5 | 일관성 3→5 |
| receipt.result · result-for-visit · result-row-edit | 5 5 4 5 5 5 | 일관성 3→5 (밀도 4 = rv-q82) |
| nearby.default · ask-location · no-location · no-places | 5 5 5 5 5 5 | 일관성 3→5 |
| nearby.loading | 5 5 5 4 5 5 | 일관성 3→4 (rv-q92 남음) |
| nearby.empty | 5 5 5 5 5 5 | 일관성 3→5 · 사용성 3→5 (캡처 1.1km — rv-q81 판정은 해당 묶음 몫) |
| search.default | 5 5 4 5 5 5 | 일관성 3→5 (밀도 4 = rv-q73) |
| search.results · empty | 5 5 5 5 5 5 | 일관성 3→5 |
| search.loading | 4 5 5 4 5 5 | 일관성 3→4 (rv-q14 search 자리) |
| place-detail.empty · share-fallback | 5 5 5 5 5 5 | 일관성 3→5 |
| settings.default | 5 5 5 5 5 5 | 일관성 3→5 |
| policy-document.default · terms | 4 5 5 4 4 4 | 일관성 3→4 (rv-q87 남음) |
| visit-detail.editing · editing-no-menu · editing-invalid · empty | 5 5 5 5 5 5 | 일관성 3→5 |
| visit-detail.save-blocked | 5 5 5 4 5 5 | 일관성 5→4 (V4T-001) |
| visit-detail.default | 5 5 5 4 5 5 | 그대로 (V4T-001) |
| place-detail.default | 5 5 4 4 5 5 | 그대로 (V4T-001) |

**4점 미만 칸: 없음.**

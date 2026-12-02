# quality-r2 최종 검수 1라운드 — 종합 판정 (ux-auditor)

- 검수일 2026-11-09 · 라운드 1/3 · 판정 **FAIL** (미해결 Critical 1 · Major 8 · 차원 최저 2)
- 캡처: design/04-build/captures/index.json — 258장 = 129칸(화면×상태 77 · 겹침 52) × 390 @mobile · 360 @mobile-min
- 코드 해시: 캡처 `sha256:7e68b055a3d2…` = 현재 `sha256:7e68b055a3d2…` (code-hash.mjs 다시 계산)
- 입력: 검증 7묶음 design/05-review/quality-r2/verify/{A,B,R,C,D,F,M}.json · .md — A~D · R 화면 점수, F 흐름 62시나리오, M 모션 81인터랙션
- 판정 파일: design/05-review/review.json (rv-r2-01~43) · design/05-review/fix-list.md · 앞 판정 → design/05-review/history/review-quality-r1-4.json
- 범위 밖(지적하지 않음): 처리방침 자리 표시([시행일] 등) · 소셜 로고 · 문의 이메일

## 0. ux-auditor 직접 확인 (Critical · Major 심각도 확정)

| 지적 | 직접 본 것 | 결과 |
|---|---|---|
| rv-r2-01 (V5B-001) | design/04-build/captures/visit-detail--editing-no-menu--date-sheet@mobile.png | 시트 제목 · 확인 라벨이 키 문자열, 일 · 토 열 · 다음 달 잘림 → **Critical 확정** |
| rv-r2-02 (V5M-001 · V5C-001) | verify/evidence/V5C-probe3--_visit-detail_v1-end@mobile.png · src/components/custom/ScreenTopBar/index.tsx 128~130 · 164행 | 바에 제목만, 아이콘은 .top-circle 자식이라 opacity 0 에 같이 사라짐 → **Major 확정** |
| rv-r2-03 (V5M-002 · V5A-001 · V5C-004 · V5D-002) | verify/evidence-A/V5A-001--login-open-72ms.png · verify/motion-strips/V5M-002/frames-strip--marked.png | 시트 열 때 설정 본문이 뼈대 15개 · 근처 첫 열림 뼈대 3칸(약 50ms) → **Major 확정** (V5D-002 Minor 는 같은 뿌리라 함께 올림) |
| rv-r2-04 (V5R-002 · V5B-004) | design/04-build/evidence/V5R-toast--receipt--result-for-visit--receipt-attached-toast@mobile--audit.json | 되돌리기 color rgb(185,57,1) · 바탕 rgb(34,32,28) → **Major 확정** |
| rv-r2-05 (V5R-001 · V5F-002) | design/04-build/captures/receipt--result--thumb-zoom@mobile.png | 창이 썸네일 안, 「영수 / 증 / 사진」, 「사진 닫기」가 물냉면 줄 위 → **Major 확정** |
| rv-r2-06 (V5R-003 · V5F-001) | design/04-build/captures/receipt--error@mobile.png | 「다시 찍기」 · 「영수증 없이 기록함으로」 둘뿐, 본문은 「사진에서 골라 주세요」 → **Major 확정** |
| rv-r2-07 · 08 (V5B-002 · 003) | src/screens/visit-detail/Editor.tsx validate · 87행 | 시각 검사 없음 · `new Date().toISOString().slice(0,10)` UTC 날짜 비교 → **둘 다 Major 확정** |
| rv-r2-09 (V5D-001) | src/screens/map/index.tsx 234행 | `closeOnInteractOutside={false}` → **Major 확정** |
| rv-r2-10 (V5A-002) | design/04-build/captures/login--default@mobile.png | 390×1203 전체 페이지로 시트가 늘어남 — 확인. 서버 직접 화면은 정상이라 사용자 영향 없음 → **Minor 로 조정**(다음 캡처 전 필수) |
| rv-r2-18 (V5A-004) | visit-detail--first-saved--export-note-toast@mobile.png · settings--default--export-toast@mobile-min.png | 같은 꺾임 — content 키 하나(`exported`)라 7자리 모두로 넓힘 |

## 1. 뿌리 34건 판정

합치는 법: 한 묶음이라도 regressed → **regressed**. 모두 not-fixed → **not-fixed**. fixed 와 다른 판정이 섞이면 **partial**. 예외 2건은 표 아래.
칸: F = fixed · P = partial · N = not-fixed · R = regressed · — = 그 묶음 범위 아님.

| 뿌리 | 원래 심각도 | A | B | R | C | D | F | M | **최종** | 남은 것 (review.json) | 요지 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| F-REC | Major | — | — | P | — | — | P | — | **partial** | rv-r2-06 | 찍기 길 · 카메라 불가 4종 · 이력 계약대로. error 보조 「사진에서 고르기」 없음 |
| Q2-001 | Major | P | P | — | P | P | — | P | **partial** | rv-r2-03 · 16 · 20 · 21 · 23 | 평가 · 알림 제자리 갱신 · 종이 바탕 고쳐짐. 첫 불러오기 뼈대 번쩍임 · 뼈대 모양 · 빈 대기 · 낙관적 갱신 남음 |
| Q2-002 | Major | P | — | — | F | — | — | F | **partial** | rv-r2-29 · 22 | 들어가기 250 · 돌아가기 · 바꿔치기 방향 생김. 바가 함께 움직임 · 시작 지연 |
| Q2-003 | Major | P | — | — | P | — | P | P | **partial** | rv-r2-03 | 시트 모션 · 상단 바 · Esc · 이력 고쳐짐. 열 때 · 닫은 뒤 설정 재마운트 |
| Q2-004 | Major | — | P | N | — | — | P | F | **partial** | rv-r2-28 · 13 | 토스트 순서 · 되돌리기 먼저 내림 고쳐짐. 붙인 줄 덮음 · 식당 없이 두기 토스트 자리(회귀) |
| Q2-005 | Major | — | P | — | — | — | F | P | **partial** | rv-r2-14 | 지우기 고쳐짐. 더하기 새 칸이 바에 12 가림 |
| Q2-006 | Major | P | — | — | — | — | — | P | **partial** | rv-r2-24 | 반복 정지 · 100ms 페이드 고쳐짐. reduced 어둠 300/200 · scan 완료 150 |
| Q2-007 | Minor | F | P | — | R | — | — | R | **regressed** | rv-r2-02 · 11 · 12 | 본문 비침 · 설정 빈 구간 고쳐짐. 바뀐 바에서 아이콘 사라짐(회귀) · 제목 x65 · 390 반쯤 |
| Q2-008 | Minor | F | — | — | — | — | — | P | **partial** | rv-r2-30 | 올리기 · 행 눌림 고쳐짐. SEED 큰 버튼 · 칩 150ms |
| Q2-009 | Minor | F | — | R | — | — | — | P | **regressed** | rv-r2-05 · 31 | 썸네일로 날아감 · 100% 머묾 고쳐짐. 크게 보기 창 깨짐(회귀) · 0→90% 건너뜀 |
| Q2-010 | Minor | F | — | — | N | N | — | P | **partial** | rv-r2-19 · 26 | 온보딩 반쪽 그림 고쳐짐. 검색 썸네일 · 알림 아이콘 · 도장 늦음 · 빈 프레임 |
| Q2-011 | Minor | — | — | — | — | F | — | P | **fixed** ※ | — (스캔선은 rv-r2-25) | 6절 표 = 선언값 · 동심원 1회 |
| Q2-012 | Minor | — | P | — | — | — | — | F | **fixed** ※ | — | 시트 내려간 뒤 창 · 어둠 한 겹(프레임) |
| Q2-013 | Minor | — | — | — | — | F | — | F | **fixed** | — (바깥 누름은 rv-r2-09) | 핀 시트 어둠 없음 · 핀 1.25배 |
| Q2-014 | Minor | — | — | F | — | — | — | F | **fixed** | — | 스캔선 종이 테두리 · reduced 정지 |
| Q2-015 | Minor | N | N | N | P | — | — | — | **partial** | rv-r2-27 | settings · share-fallback 고쳐짐. 6자리 꺾임 남음 |
| Q2-016 | Minor | F | — | — | F | F | F | — | **fixed** | — | ScreenTopBar 통일 · needs-check 상단 |
| Q2-017 | Minor | F | F | — | F | — | F | — | **fixed** | — (토스트 꺾임은 rv-r2-18) | 모든 링크 그 자리 내려받기 + 같은 토스트 |
| Q2-018 | Minor | — | — | F | — | — | — | — | **fixed** | — (고지 바 25.5% 는 rv-r2-36) | result 22.9% · 23.1% |
| Q2-019 | Minor | — | — | F | — | — | F | — | **fixed** | — | 지금 식당 줄 따로 · 후보에서 빠짐 |
| Q2-020 | Minor | — | — | P | — | — | P | — | **partial** | rv-r2-33 | 규칙은 들어감. 앱 안 흐름에서 시나리오 풀림 |
| Q2-021 | Minor | — | — | — | — | F | F | — | **fixed** | — | 거부 창 본문 ↔ 버튼 |
| Q2-022 | Minor | — | — | — | — | F | F | — | **fixed** | — | 위치 결과 세 상태 |
| Q2-023 | Minor | F | — | — | — | — | F | — | **fixed** | — | 예시 띠도 어둠 아래 |
| Q2-024 | Minor | — | — | — | F | — | — | — | **fixed** | — | 알약 36 · 360 한 줄 |
| Q2-025 | Polish | — | — | N | — | N | — | — | **not-fixed** | rv-r2-39 | 상태 그림 그대로(그래픽 몫) |
| Q2-026 | Polish | — | P | — | — | — | — | — | **partial** | rv-r2-40 | place-changed 사진 · 메뉴 그대로 |
| Q2-027 | Polish | F | — | — | — | — | — | — | **fixed** | — | 동사 통일 |
| Q2-028 | Polish | — | — | — | N | — | — | — | **not-fixed** | rv-r2-41 | 식당 행 구분선 화면 끝까지 |
| Q2-029 | Polish | — | — | — | F | — | — | — | **fixed** | — | 지도에서 보기 아래 간격 |
| Q2-030 | Polish | — | — | — | F | — | — | — | **fixed** | — (목차 모양은 rv-r2-37) | 목차 · 맨 위로 |
| Q2-031 | Polish | — | — | — | — | F | F | — | **fixed** | — (머리 정렬은 rv-r2-38) | 가장 가까운 행이 주 행동 |
| Q2-032 | Polish | — | F | — | — | — | F | — | **fixed** | — | 채우면 바로 오류 사라짐 |
| Q2-033 | Polish | — | — | F | — | — | P | — | **partial** | rv-r2-32 | 기록함 길에서 없는 버튼 이름을 부름(회귀) |

※ 예외 2건
- **Q2-011**: M 의 partial 은 첫 기록 도장이 캡처 창(2000ms) 밖이라 **판정 못 한 것**뿐이고 결함은 찾지 못했다 → fixed. 첫 기록 도장은 다음 라운드에 창 3000ms 이상으로 다시 찍어 본다.
- **Q2-012**: B 는 meta 선언(SEED ContentDialog 자체 Backdrop 선언)만 보고 partial, M 은 프레임에서 「시트가 내려간 뒤 창 · 어둠 한 겹」을 확인했다. 화면에 두 겹이 보이지 않으므로 보이는 것 기준 fixed.

### 1-1. 집계

| 원래 심각도 | 건수 | fixed | partial | not-fixed | regressed |
|---|---|---|---|---|---|
| Major | 7 | 0 | 7 | 0 | 0 |
| Minor | 18 | 12 | 4 | 0 | 2 |
| Polish | 9 | 5 | 2 | 2 | 0 |
| **합계** | **34** | **17** | **13** | **2** | **2** |

- Major 뿌리 7건은 모두 핵심은 고쳐졌으나 남은 몫이 있다(partial). 회귀 2건(Q2-007 · Q2-009)은 이번 수정이 새 결함을 만들었다(rv-r2-02 · rv-r2-05 — 둘 다 Major).

## 2. 새 지적 묶음 — 검증자 50건 → rv-r2 43건

| rv-r2 | 심각도 | 묶은 출처 | 뿌리 | 고칠 곳 |
|---|---|---|---|---|
| 01 | Critical (회귀) | V5B-001 | 13-8 새 결정 | 코드 |
| 02 | Major (회귀) | V5M-001 · V5C-001 | Q2-007 | 코드 |
| 03 | Major | V5M-002 · V5A-001 · V5C-004 · V5D-002 | Q2-001 · Q2-003 | 코드 |
| 04 | Major (회귀) | V5R-002 · V5B-004 | 브랜드 색 재배선 | 코드 |
| 05 | Major (회귀) | V5R-001 · V5F-002 | Q2-009 | 코드 |
| 06 | Major | V5R-003 · V5F-001 | F-REC | 코드 |
| 07 | Major | V5B-002 | 13-8 새 결정 | **설계 + 코드** |
| 08 | Major | V5B-003 | 13-8 새 결정 | 코드 |
| 09 | Major | V5D-001 | 6-5 (Q2-013 나머지) | 코드 |
| 10 | Minor (Major 에서 조정) | V5A-002 | 캡처 | 코드(캡처) |
| 11 | Minor | V5B-005 · V5C-003 | Q2-007 | 코드 |
| 12 | Minor | V5C-002 | Q2-007 | 코드 |
| 13 | Minor (회귀) | V5B-006 | Q2-004 | 코드 |
| 14 | Minor | V5B-007 · M2-010 | Q2-005 | 코드 |
| 15 | Minor | V5B-008 | 13-6 | 코드 |
| 16 | Minor | V5B-009 · V5D-003 | Q2-001 | 코드 (실패 토스트 키 없으면 문구) |
| 17 | Minor | V5A-003 | Q2-016 | 코드 |
| 18 | Minor | V5A-004 | Q2-017 | 코드 |
| 19 | Minor | V5A-006 · V5C-005(썸네일) · Q2-010 남은 몫 | Q2-010 | 코드 |
| 20 | Minor | V5C-005(뼈대) · V5C-008 · R2C-023 · D Q2-001① | Q2-001 | 코드 |
| 21 | Minor | V5C-005(대기) · M1-002 · M1-003 | Q2-001 | 코드 |
| 22 | Minor | V5M-003 | Q2-002 | 코드 |
| 23 | Minor | V5M-004 | Q2-001 | 코드 |
| 24 | Minor | V5M-005 · V5A-008 | Q2-006 | 코드 (예외면 규칙) |
| 25 | Minor | V5M-006 | 6-12 | 코드 (또는 규칙 — 사용자 선택) |
| 26 | Minor | V5M-007 · V5A-005 | Q2-010 · Q2-009 | 코드 |
| 27 | Minor | Q2-015 남은 몫 (A · B · R) · V5R-004 · V5C-006 | Q2-015 | 코드 |
| 28 | Minor | R · F 의 Q2-004 남은 몫 | Q2-004 | 코드 |
| 29 | Minor | A 의 Q2-002 남은 몫 | Q2-002 | 코드 |
| 30 | Minor | M2-004 | Q2-008 | 코드 |
| 31 | Minor | M2-007 · M2-009 | Q2-009 | 코드 |
| 32 | Minor (회귀) | V5F-003 | Q2-033 | **설계(문구)** |
| 33 | Minor | V5R-007 · V5F-004 | Q2-020 | 코드 |
| 34 | Minor | V5F-005 | pc-54 | **계약 결정** |
| 35 | Minor | V5R-005 | — | 코드 (숨김) |
| 36 | Minor | V5R-006 | Q2-018 | 코드 (또는 규칙) |
| 37 | Minor | V5C-007 | Q2-030 | 코드 |
| 38 | Minor | V5D-004 | Q2-031 | 코드 |
| 39 | Polish | Q2-025 (R · D) | Q2-025 | 코드(그림) |
| 40 | Polish | Q2-026 · V5A-007 | Q2-026 | 코드(목 데이터) |
| 41 | Polish | Q2-028 | Q2-028 | 코드 |
| 42 | Polish | V5A-009 | 브랜드 색 | **설계(규칙 · seed-map 문장)** |
| 43 | Polish | V5F-006 | 흐름 시나리오 | 코드(도구) |

남은 지적: **Critical 1 · Major 8 · Minor 29 · Polish 5 = 43건** (회귀 6: rv-r2-01 · 02 · 04 · 05 · 13 · 32).
심각도 조정 4건: V5A-002 Major → Minor(rv-r2-10, 사용자 영향 없음) · V5D-002 Minor → Major(rv-r2-03 에 묶음) · V5A-008 · V5A-005 Polish → Minor(같은 뿌리의 높은 쪽).

## 3. 모션 체계(design-rules 6절) 구현 일치

M 묶음 81인터랙션: 문제 없음 45 · 지적 32 · 일부 맞음 2 · 판정 못 함 2(art-first-save-stamp 창 밖 · load-scan-result 캡처 실패).

| 규칙 | 일치 | 맞는 것 | 다른 것 → 지적 |
|---|---|---|---|
| 6-1 시간 단계 | **맞음** | 선언값이 d1~d6 토큰과 같음(M1-012 · D 시간표 확인). 닫힘이 열림보다 빠름 | — |
| 6-2 이징 | **맞음** | motion.css 이징이 모두 토큰(키워드 · 직접 곡선 없음) | — |
| 6-3 용도별 배정 | **맞음** | 시트 300/200 · 확인 창 200/100 · 토스트 150/100 | — |
| 6-4 화면 전환 | **일부** | 들어가기 250 enter(오른쪽에서 · 앞 화면 1/4 · 어두워짐) · 돌아가기 약 184ms(프레임 ±17ms 안) · 바꿔치기 150 크로스페이드 | 상단 · 하단 바가 함께 움직임 → rv-r2-29 · 누른 뒤 165~264ms 뒤 시작 → rv-r2-22 · 뒤로 가기에 기록함 다시 불러옴 → rv-r2-21 |
| 6-5 겹침 화면 | **일부** | 시트 · 확인 창 · 토스트 SEED 값 · 핀 시트 어둠 없음 · 시트 → 확인 창 어둠 한 겹 · 확인 창 위 토스트 층 | 로그인 모달 뒤 설정 재마운트 → rv-r2-03 · 핀 시트 바깥 누름 안 닫힘 → rv-r2-09 |
| 6-6 로딩 표시 | **다름** | 첫 화면 종이 바탕(흰 번쩍임 없음) | 첫 열림 뼈대 40~116ms 번쩍임 → rv-r2-03 · 뼈대 모양 ≠ 실제 → rv-r2-20 · 검색 빈 대기 264~396ms → rv-r2-21 · 사진 자리 먼저 깔지 않음 → rv-r2-19 |
| 6-7 제자리 갱신 | **일부** | ① 평가 칩 · 식당 없이 두기 · 알림 평가 뼈대 없음 ④ 되돌리기 때 토스트 먼저 내림 ⑤ reduced 에서도 깜빡임 없음 | ① 뒤로 가기 다시 불러옴 → rv-r2-21 · ② 낙관적 갱신 아님 · 실패 처리 없음 → rv-r2-16 · ③ 한 프레임 교체 · 바 높이 즉시 → rv-r2-23 |
| 6-8 목록 항목 | **일부** | 지우기: 투명도 → 접힘 · 접히는 동안 누름 막기 · 다음 줄 초점 · 되돌리기 같은 자리 | 더하기 새 줄이 바 + x3 위에서 멈추지 않음(12 가림) → rv-r2-14 |
| 6-9 상단 바 전환 | **다름** | 구분선 100ms · 설정 · 문서 바 제목 이어받기(빈 구간 없음) · 사진 상세 본문 비침 0프레임 | 바뀐 바에서 뒤로 · 더 보기 아이콘 사라짐 → rv-r2-02 · 제목 x65 → rv-r2-11 · 390 끝에서 반쯤 멈춤 → rv-r2-12 |
| 6-10 눌림 | **일부** | 앱 클래스 · 기록함 「올리기」 눌림(#962D00, 뗀 뒤 약 90ms 시트) | SEED 큰 버튼 · 칩 켜짐 150ms · 칩 눌림 바탕 약함 → rv-r2-30 · 누른 결과 다음 프레임 아님(전환) → rv-r2-22 |
| 6-11 순서 | **일부** | ① 전환 → 내용 → 토스트 ② 바 배치 → 토스트(자리 잡은 뒤 안 움직임) ③ 토스트 내림 → 상태 ④ 겹침 교체 ⑤ 100% 머묾 ⑧ 셔터 → 번쩍임 → 확인 | ⑦ 토스트가 붙인 줄을 덮음 → rv-r2-28 · 식당 없이 두기 토스트 자리 → rv-r2-13 · ⑥ 도장 → 토스트 판정 못 함 |
| 6-12 그림 · 쪽 넘김 · 로딩 → 결과 · 진행 | **일부** | 동심원 1회 퍼지고 정지 · 100% 약 300ms 머묾 · 90→100% 직선 · 스캔선 사진 위 또렷 | 영수증 스캔선 편도 1.2s(왕복 2.4s) → rv-r2-25 · 쪽 넘김 · 결과 교체 빈 프레임 → rv-r2-26 · 알림 아이콘 미리 받기 안 함 → rv-r2-19 · 로딩 → 결과 공유 요소 뒤 크게 보기 창 깨짐 → rv-r2-05 · 0→90% 건너뜀 · 90% 정체 → rv-r2-31 |
| 6-13 촬영 화면 | **맞음** | 셔터 → 번쩍임(d1 + d3) → 끝난 뒤 들어가기 · 영상 페이드 · 안내는 d2 뒤 | — |
| 6-14 움직임 줄이기 | **일부** | 이동 · 크기 꺼짐 · 시트 · 토스트 · 전환 100ms 페이드 · Skeleton 빛 띠 · 스캔선 반복 정지 | 시트 어둠 300/200 · scan 완료 150 → rv-r2-24 · 진행 원 reduced 캡처 없음(CSS 로만 확인) |

집계: 14항목 중 **맞음 4 · 일부 8 · 다름 2**. 틀(시간 · 이징 · 배정 · 촬영)은 체계대로이고, 어긋남은 「불러오기 · 다시 그리기」(6-6 · 6-7)와 「사진 상세 상단 바」(6-9)에 몰려 있다.

## 4. 점수 (129칸 · 두 크기 중 나쁜 쪽 · 묶은 뒤 조정)

| 차원 | 최저 | 평균 | 4점 미만 칸 | 최저 칸 (지적) |
|---|---|---|---|---|
| 위계 | 3 | 4.85 | 7 | thumb-zoom 3칸 (rv-r2-05) · 날짜 · 시각 시트 4칸 (rv-r2-01) |
| 가독성 | 2 | 4.59 | 15 | 2점: editing-no-menu/invalid 시트 4칸 (rv-r2-01) · 3점: 되돌리기 토스트 8칸 (rv-r2-04) · thumb-zoom 3칸 (rv-r2-05) |
| 밀도 | 3 | 4.73 | 7 | thumb-zoom 3칸 · 시트 4칸 |
| 일관성 | 2 | 4.60 | 7 | 시트 4칸 (rv-r2-01) · thumb-zoom 3 |
| 사용성 | 2 | 4.41 | 23 | 2점: editing-no-menu/invalid 시트 4칸 (rv-r2-01) · 3점: 사진 상세 2칸 (rv-r2-02) · 설정 · 로그인 3칸 · home/nearby/map .loading (rv-r2-03) · 고치기 3상태 · editing 날짜/시각 시트 (rv-r2-07 · 08) · thumb-zoom 3칸 (rv-r2-05) · receipt.error (rv-r2-06) · 핀 시트 (rv-r2-09) |
| 라이팅 | 2 | 4.88 | 4 | 시트 4칸 (키 문자열) |

- 전체 평균 4.68 · 최저 2(가독성 · 일관성 · 사용성 · 라이팅).
- 조정 26건(review.json `summary.scoreOverrides`): 묶은 Major 를 같은 기준으로 넓힘(visit-detail.default 사용성 3 · home/nearby/map .loading 사용성 3 · 내보내기 토스트 7자리 가독성 4 등), place-detail.default 일관성 3 → 4(Major 는 사용성으로 셈), 내보내기 토스트 라이팅 4 → 5(줄바꿈은 가독성).
- 통과 기준(모든 차원 4점 이상 + 미해결 Critical · Major 0) 미달 → **FAIL**.

## 5. 다음 라운드에서 함께 볼 것
- 첫 기록 도장(art-first-save-stamp)을 캡처 창 3000ms 이상으로 다시 찍어 6-11 ⑥ 판정
- load-scan-result 캡처 실패 재시도 · 진행 원 reduced 캡처 추가
- nav-home-to-map 프레임 띠 생성(D 판정 못 함) · nav-home-to-map meta 의 `seed-snackbar-region` bottom 200ms 선언이 남았는지(D 참고)
- 흐름 시나리오 F5 5-b(날짜 · 시각 시트) 추가 뒤 rv-r2-01 · 07 · 08 을 흐름으로도 확인

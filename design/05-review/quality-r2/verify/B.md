# quality-r2 최종 검수 1라운드 — 묶음 B · visit-detail

- 대상: visit-detail 전 상태 + 겹침 화면(날짜 · 시각 SEED 피커 시트 · 메뉴 줄 지우기/더하기 · 사진 상세 상단 · 내보내기 · 색) · 검수일 2026-11-09 · 회차 1
- 캡처: design/04-build/captures/visit-detail--*.png 76장 (390×844 · 360×800) — 한 장씩 모두 열어 봄
- 코드 해시: 캡처 sha256:7e68b055a3d2… = 현재 sha256:7e68b055a3d2… (code-hash.mjs)
- 서버 확인: http://localhost:5279 에서 Playwright 로 직접 열어 고르고 · 스크롤하고 · 저장함 (스크립트는 scratchpad, 결과는 verify/evidence/V5B-*), 수치는 measure(design/04-build/evidence/V5B-*--audit.json)와 실측 json 만 씀
- 상세 기록: verify/B.json

## 1. 뿌리 이슈 판정 (이 묶음 대상)

| id | 판정 | 근거 요약 |
|---|---|---|
| Q2-001 (평가 칩 · 식당 없이 두기 · loading) | partial | 뼈대 나타남 0회(MutationObserver) — 깜빡임 없어짐. 칩은 서버 응답 뒤에 채워짐(낙관적 갱신 없음) → V5B-009 |
| Q2-004 (식당 없이 두기 토스트 · 되돌리기) | partial | bottom 전환 없음 · 되돌리기는 토스트 먼저 내림. 식당 없이 두기 토스트는 줄기 전 바 높이로 자리 잡음(390 59→12 이동, 360 68 위에 뜬 채) → V5B-006 |
| Q2-005 (줄 지우기 · 더하기) | partial | 지우기 fixed: 120ms 간격 두 번 눌러도 1줄만 · 초점 다음 줄 · 되돌리기로 같은 자리 복원. 더하기: 새 칸이 하단 바 아래 12 가림 → V5B-007 |
| Q2-007 (사진 상세 상단 — visit-detail) | partial | ③ 뒤 아이콘 x17 · 더 보기 오른쪽 373/343 · 바 뒤로 글자 비침 0프레임 · 제목은 이름 줄이 지난 뒤 등장. 바 제목 x65 (다른 화면 x57) → V5B-005 |
| Q2-012 (시트 → 지우기 창) | partial | motion-r2b meta 에 어둠 두 겹 그대로(build-log 와 같음) |
| Q2-015 (unmatched · auto-decided 360 꺾임) | not-fixed | 「올린 / 시각」 · 「가장 / 가까운」 · 버튼 라벨 꽉 참 그대로 |
| Q2-017 (내보내기 링크) | fixed | 첫 기록 · 저장 불가 링크 모두 그 자리에서 내보내기 + 같은 토스트, 실패 토스트 따로 |
| Q2-026 (예시 데이터) | partial | unmatched-kept 사진 교체 ✓ · place-changed 는 국수집으로 바뀌었으나 사진 · 메뉴 평양냉면 그대로 |
| Q2-032 (오류 바로 사라짐) | fixed | 빈 이름 채우면 저장 없이 오류 · 요약 사라짐 |
| 13-8 날짜 · 시각 피커 | partial | editing 은 규칙대로(아래 2절). no-menu · invalid 시트 깨짐(V5B-001) · 미래 일시(V5B-002) · UTC 검증(V5B-003) · 닫기 28(V5B-008) |
| 브랜드 · 위험 · 도장 색 | partial | 주 버튼 #B93901(5.66:1) · 위험 #BE123C(6.18:1) 구분 ✓ · 도장 브랜드 계열(눈으로) · 되돌리기 글자 브랜드 색 2.8:1 → V5B-004 |

집계: fixed 2 · partial 8 · not-fixed 1 · regressed 0 (새 이슈 중 회귀 3건: V5B-001 · 004 · 006)

## 2. 날짜 · 시각 피커 실측 (editing, 390 · 360 같은 결과)
- 칸: SEED FieldButton(seed-input-button) 날짜 232/202×52 · 시각 112×52, 글자 왼쪽 · 아이콘 오른쪽
- date-sheet: 화면 폭 안(390/360), 제목 「방문 날짜」, 2026년 8월 한 달, 일~토 한국어, 다음 달로 넘겨 11월: 9일 data-today, 10~30일 aria-disabled · 눌러도 선택 안 됨, 선택일 먹 면(16:1)
- 10일 고른 뒤 닫기 · Esc · 밖 누름 → 칸 「8월 19일 수요일」 유지 / 확인 → 「8월 10일 월요일」
- time-sheet: 휠 3열(오전·오후 / 시 / 분), 분 ArrowDown → 21, 닫기 → 12:20 유지, 확인만 반영
- 확인 버튼 brandSolid rgb(185,57,1) · 360 에서 두 시트 모두 화면 안
- 미래 일시: UTC 브라우저에서 오늘 + 지금+3시간(19:20) 저장 성공 → V5B-002. 한국 시간 01:27 에는 오늘 + 00:20(과거)도 「오늘보다 늦은 날짜」로 막힘 → V5B-003

## 3. 새 이슈

| id | 화면.상태 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 |
|---|---|---|---|---|---|---|
| V5B-001 | editing-no-menu · editing-invalid .date-sheet · .time-sheet | Critical | pyramid-2 · usability:이해가능성 · ui-detail:G · usability:일반화 가능성 | 시트 제목 · 확인 · 닫기 라벨이 문구 키 그대로(「screens.visit-detail.editing-no-menu.date-sheet-title」), 키 글자 때문에 시트 폭 480 · x −45/−60 으로 넘쳐 닫기 x391/376 화면 밖 · 다음 달 · 일/토 열 잘림. Editor.tsx:159 tk 가 상태별 키를 찾는데 키는 editing 에만 있음. 메뉴 없는 방문 · 오류 뒤 고치기에서 실제로 나옴. 회귀 | 시트 · 피커 문구를 editing 키로 읽기, 다시 캡처 | prototype-builder |
| V5B-002 | editing(.time-sheet) · editing-no-menu · editing-invalid | Major | prd · usability:사전방지성 · usability:정확성 | 시각 제약 · 시각 검증 없음 — 오늘 + 지금 이후 시각이 저장됨(실측 UTC 16:27 에 19:20 저장 성공) | 오늘이면 지금 이후 시각 막기 또는 확인 · 저장 때 시각 칸 오류. 키 제안 `screens.visit-detail.editing-invalid.error-time` 「지금보다 늦은 시각은 넣을 수 없어요」 · (선택) `screens.visit-detail.editing.time-sheet-future-note` 「오늘은 지금 시각까지만 고를 수 있어요」. 13-8 에 한 줄 | prototype-builder · ux-writer · rules-builder |
| V5B-003 | editing · date-sheet · editing-no-menu · editing-invalid | Major | usability:정확성 · usability:오류감지성 · prd | 검증이 UTC 날짜(toISOString) 기준 — 한국 0~9시엔 피커가 허락한 오늘이 「오늘보다 늦은 날짜」로 막힘(01:27 에 00:20 저장 실패) | 현지 날짜 · 현지 지금 시각으로 비교 | prototype-builder |
| V5B-004 | 되돌리기 있는 토스트 5종(공통) | Major | usability:이해가능성 · usability:일반화 가능성 | 「되돌리기」 글자 rgb(185,57,1) on rgb(34,32,28) ≈ 2.8:1 (측정 V5B-toast-undo), 13-4 · seed-map 은 fg-neutral-inverted. fg-brand 재배선 영향. 회귀 | undo 글자 색을 fg-neutral-inverted 로 고정 | prototype-builder |
| V5B-005 | 사진 상세 읽기 상태 7개 | Minor | ui-detail:D · usability:일반화 가능성 | ④ 바 제목 x65 — nearby · 고치기 x57 과 8 갈림(버튼 상자 그대로, svg 만 이동) | 제목 칸도 같은 진행값으로 x57 에 | prototype-builder |
| V5B-006 | unmatched.keep-without-place-toast | Minor | usability:예측가능성 · ui-detail:C | 토스트가 줄기 전 바 높이로 섬 — 390 59→12 로 내려앉음 · 360 바 위 68 에 떠 있음(다른 토스트 12). 회귀 | 바 교체가 그려진 뒤 높이를 재서 세우기 | prototype-builder |
| V5B-007 | editing · editing-no-menu | Minor | law:피츠의 법칙 · usability:변화제시성 | 메뉴 더하기 뒤 새 이름 칸 아랫면이 바 윗면보다 12 아래(775 vs 763 · 731 vs 719), 수량 · 단가 가림 | 펼침 끝난 높이로 스크롤 목표 재계산 | prototype-builder |
| V5B-008 | editing.date-sheet · time-sheet | Minor | law:피츠의 법칙 · usability:일반화 가능성 | 시트 닫기 28×28 (13-6 최소 44) | 투명 패딩으로 x12 | prototype-builder |
| V5B-009 | default | Minor | usability:반응성 · llm-inferred | 평가 칩이 응답 뒤에 채워짐(낙관적 갱신 없음, 목업 78ms) | 즉시 채움 · 실패면 되돌림 + 토스트 | prototype-builder |

새 이슈: Critical 1 · Major 3 · Minor 5

## 4. 점수 (화면×상태 · 겹침, 1~5 · 두 크기 중 나쁜 쪽)

| 칸 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 |
|---|---|---|---|---|---|---|
| default | 5 | 5 | 5 | 4 | 5 | 5 |
| default.more-sheet · delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 |
| default.delete-done-toast · place-changed-toast | 5 | 3 | 5 | 4 | 5 | 5 |
| auto-decided · unmatched · unmatched-first-saved | 5 | 4 | 5 | 4 | 5 | 5 |
| unmatched.more-sheet · delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 |
| unmatched.keep-without-place-toast | 5 | 3 | 5 | 4 | 5 | 5 |
| unmatched-first-saved.more-sheet · delete-confirm · export-note-toast | 5 | 5 | 5 | 5 | 5 | 5 |
| unmatched-kept · save-blocked · save-blocked-export-failed | 5 | 5 | 5 | 4 | 5 | 5 |
| unmatched-kept.more-sheet · delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 |
| save-blocked.export-now-toast · export-failed.export-failed-toast | 5 | 5 | 5 | 5 | 5 | 5 |
| first-saved · first-saved.export-note-toast · loading · empty | 5 | 5 | 5 | 5 | 5 | 5 |
| editing · editing-no-menu · editing-invalid | 5 | 5 | 5 | 5 | 3 | 5 |
| editing.leave-confirm · editing-no-menu.total-mismatch-confirm | 5 | 5 | 5 | 5 | 5 | 5 |
| editing.edit-saved-toast · edit-line-removed-toast | 5 | 3 | 5 | 4 | 5 | 5 |
| editing.date-sheet · time-sheet | 5 | 5 | 5 | 4 | 3 | 5 |
| editing-no-menu / editing-invalid .date-sheet · .time-sheet | 3 | 2 | 3 | 2 | 2 | 2 |

4점 미만 칸: 되돌리기 토스트 5칸(가독성 3) · editing 3상태(사용성 3) · editing.date-sheet · time-sheet(사용성 3) · no-menu/invalid 시트 4칸(2~3)

## 5. 참고 (결함 아님)
- keep-without-place-toast · edit-saved-toast 캡처의 진한 「기록함으로」(rgb(150,45,0))는 캡처 때 마우스가 그 자리에 남은 hover 상태 — 마우스를 치우면 rgb(185,57,1) (V5B-interactions-2.json). 터치에서는 생기지 않음
- 첫 기록 · 저장 불가 내보내기에서 실제 파일 내려받기 이벤트가 없는 것은 목업 fixture 모드가 파일을 돌려주지 않기 때문(handlers.ts) — 토스트 · 주소 유지는 확인
- 「버리고 나가기」 brandSolid 는 13-1(실제 기록 삭제만 critical) 그대로

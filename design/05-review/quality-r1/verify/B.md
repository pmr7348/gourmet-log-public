# quality-r1 수정 검증 — 묶음 B: visit-detail

- 검수일 2026-11-08 · 코드 해시 sha256:2d3239d269922f8c1852a94937e19be653227a21c1b4c021b9b228a1c07cf02d (캡처 index.json 과 같음)
- 확인한 캡처 50장 (화면×상태·겹침 25칸 × 390/360) — 한 장씩 열어 봄
- 측정 증거: `design/05-review/quality-r1/verify/evidence/` (VB-014 는 수정 확인용 측정 태그 — 이슈 아님)
- 기계용 원본: `design/05-review/quality-r1/verify/B.json`

## 1. 수정 확인 (이 묶음 대상 24건)

| 집계 | fixed 20 · partial 3 · not-fixed 0 · regressed 1 |
|---|---|

| root | 상태 | 근거 · 메모 |
|---|---|---|
| Q-004 | fixed | 더 보기 시트에 「식당 바꾸기」 · 바꾼 뒤 「식당을 바꿨어요 · 되돌리기」 |
| Q-005 | fixed | unmatched 더 보기(고치기·지우기) · 「식당 없이 두기」 · 새 상태 unmatched-kept. 토스트 겹침은 VB-002 |
| Q-006 | fixed | save-blocked: 아이콘 + 원인 제목 + 할 일 + 「기록 내보내기」, 자리 맞춤 (home.error 는 A 묶음) |
| Q-007 | fixed | 두 확인 창 모두 위 = 취소/계속 · 아래 = 묻는 행동, 버튼 틈 · 취소 외곽선 보임 (settings·demo 는 다른 묶음) |
| Q-008 | fixed | 오류·위험 글자와 휴지통 아이콘 rgb(202, 29, 19) 5.59:1 (VB-014 측정) |
| Q-009 | fixed | 줄 지우기 · 메뉴 더하기 · editing-no-menu. 지우기 자리는 VB-015 |
| Q-010 | fixed | 금액 쉼표·「원」, 합계 줄 합으로 잠금 + 「메뉴 합으로 자동 계산돼요」(첫 화면 아래, 측정·코드로 확인) |
| Q-026 | fixed | visit-detail.empty 새 그림(사진 떼어진 빈 쪽 + 테이프) — 뜻·크기·자리·품질 맞음 |
| Q-028 | partial | loading 뼈대에 평가 줄·메뉴 머리·하단 바 자리가 없어 다 불러오면 밀림 |
| Q-029 | regressed | first-saved 안내가 이제 390 에서도 꺾임 (VB-004) |
| Q-030 | fixed | 「이름」 표 머리 · 자동 안내/버튼 문구 · unmatched 곁글 |
| Q-031 | fixed | 「이 방문을 찾을 수 없어요」 · 「기록함으로」 · 「사진을 불러올 수 없어요」(content) |
| Q-034 | fixed | 「을지면옥 방문을 지울까요?」 + 본문 · 「고친 내용을 버리고 나갈까요?」 + 본문 |
| Q-036 | fixed | 날짜·시각 칸 아이콘 |
| Q-037 | partial | 그라데이션 · 360 사진 비율 · 「저장」 단일 바는 됨. 확인 창 뒤 잘린 줄이 390 에서 보임 (VB-010) |
| Q-043 | partial | 도장 그림은 들어감(품질 양호). 제목 「첫 방문을 남겼어요」가 화면에 없음 (VB-007) |
| Q-044 | fixed | first-saved 배지 「첫 방문」 |
| Q-060 | fixed | 「3번째 방문」 |
| Q-061 | fixed | 이름 굵게 · 값 보통 (눈 확인) |
| Q-062 | fixed | 두 버튼이 상자 안 같은 모양·같은 폭 |
| Q-063 | fixed | 이유 + 「고치기」 링크 (360 모양은 VB-005) |
| Q-064 | fixed | 「식당을 정하면 영수증을 더할 수 있어요」 |
| Q-065 | fixed | 상자 하나만 남음 |
| Q-066 | fixed | 요약 「고칠 곳이 2군데 있어요」 · 오류 둘 다 첫 화면 안 · 수량 오류 문구에 칸 이름 |

이 묶음 화면이 아니어서 넘긴 것: Q-015 · Q-019(흐름 묶음) · Q-033 · Q-056 · Q-069 — 비교 예시로만 visit-detail 이 언급됨.

## 2. 새 이슈 (15건 — Major 1 · Minor 9 · Polish 5)

| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|
| VB-002 | unmatched.keep-without-place-toast | both | ux | **Major** | law:피츠의 법칙 · ui-detail:F · pyramid-3 | 토스트가 주 행동 「식당 정하기」 위 24px 를 덮음 (390 토스트 676~744 · 버튼 720~772, 360 도 24px) | prototype-builder | 아니오 |
| VB-001 | 더 보기 시트 넷 | both | visual | Minor | ui-detail:B · ui-detail:A · law:근접의 법칙 | 시트 제목 「이 방문」이 시트 윗변(y 638)에 여백 0 으로 붙어 손잡이와 같은 줄 | prototype-builder | 아니오 |
| VB-003 | auto-decided | 360 | responsive | Minor | ui-detail:G · llm-inferred | 「다른 식당으로 바꾸기」가 폭 145 버튼에 꽉 참 · 안내 끝 낱말만 다음 줄 | prototype-builder | 아니오 |
| VB-004 | first-saved · unmatched-first-saved | both | responsive | Minor | ui-detail:G · law:근접의 법칙 | 안내 글이 상자 356 중 149.8 만 쓰고 꺾임, 두 줄 사이가 벌어짐 (B-030 회귀) | prototype-builder | 아니오 |
| VB-005 | unmatched · unmatched-first-saved | 360 | responsive | Minor | ui-detail:G · law:근접의 법칙 | 시각 안내가 구 가운데서 꺾이고 줄 사이가 크게 벌어짐 (눈대중) | prototype-builder | 아니오 |
| VB-006 | unmatched.keep-without-place-toast | both | flow | Minor | usability:변화제시성 · llm-inferred | 토스트는 「확인 필요에서 뺐어요」인데 화면은 그대로 확인 필요 | prototype-builder | 아니오 |
| VB-007 | first-saved | both | writing | Minor | prd · pyramid-5 | content 의 제목 「첫 방문을 남겼어요」가 화면에 없음 | prototype-builder | 아니오 |
| VB-008 | save-blocked | both | visual | Minor | ui-detail:D · law:근접의 법칙 | 「기록 내보내기」 링크가 글 시작선보다 12px 왼쪽(x 49 vs 61), 글자 12px | prototype-builder | 아니오 |
| VB-013 | editing 계열 | 360 | responsive | Minor | ui-detail:G · usability:이해가능성 | 날짜 값 「8월 19일 수요?」 아이콘에 잘림 (값 폭 124) | prototype-builder | 아니오 |
| VB-015 | editing · editing-invalid | both | visual | Minor | ui-detail:H · ui-detail:D · law:근접의 법칙 | 줄 지우기가 라벨 바로 옆(x 101.6)에 붙어 라벨 일부처럼 읽히고 가장 진함 | prototype-builder | 아니오 |
| VB-009 | 지우기 확인 넷 · 나가기 확인 | both | visual | Polish | ui-detail:B · llm-inferred | 본문↔버튼 간격이 제목↔본문보다 훨씬 큼 (눈대중) | prototype-builder | 아니오 |
| VB-010 | default · unmatched-first-saved 지우기 확인 | 390 | visual | Polish | ui-detail:C · llm-inferred | 바가 숨은 자리 위 본문이 잘린 채 남음 (B-023 이 390 으로 옮겨옴) | prototype-builder | 아니오 |
| VB-011 | default.place-changed-toast | both | ux | Polish | usability:정확성 · llm-inferred | 바꾼 식당이 카페인데 냉면 사진·메뉴 그대로 (예시 데이터) | prototype-builder | 아니오 |
| VB-012 | unmatched-kept | both | ux | Polish | llm-inferred | unmatched 와 같은 수제비 사진 (예시 데이터) | prototype-builder | 아니오 |
| VB-017 | editing.leave-confirm | both | visual | Polish | usability:일반화 가능성 · llm-inferred | 나가기 확인 뒤엔 하단 바 보이고 지우기 확인 뒤엔 숨음 | prototype-builder | 아니오 |

## 3. 최종 점수 (두 크기 중 더 나쁜 쪽)

| 화면.상태 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 |
|---|---|---|---|---|---|---|
| default | 4 | 5 | 4 | 5 | 5 | 5 |
| default.more-sheet | 4 | 4 | 4 | 4 | 5 | 5 |
| default.delete-confirm | 5 | 5 | 4 | 5 | 5 | 5 |
| default.delete-done-toast | 5 | 5 | 4 | 5 | 5 | 5 |
| default.place-changed-toast | 5 | 5 | 4 | 5 | 5 | 5 |
| auto-decided | 5 | 4 | 4 | 5 | 5 | 5 |
| unmatched | 5 | 4 | 4 | 4 | 5 | 5 |
| unmatched.more-sheet | 4 | 4 | 4 | 4 | 5 | 5 |
| unmatched.delete-confirm | 5 | 5 | 4 | 5 | 5 | 5 |
| unmatched.keep-without-place-toast | **3** | 4 | 4 | 4 | **3** | 4 |
| unmatched-first-saved | 5 | 4 | 4 | 4 | 5 | 5 |
| unmatched-first-saved.more-sheet | 4 | 4 | 4 | 4 | 5 | 5 |
| unmatched-first-saved.delete-confirm | 5 | 5 | 4 | 5 | 5 | 5 |
| unmatched-kept (새) | 5 | 5 | 4 | 5 | 5 | 5 |
| unmatched-kept.more-sheet (새) | 4 | 4 | 4 | 4 | 5 | 5 |
| unmatched-kept.delete-confirm (새) | 5 | 5 | 4 | 5 | 5 | 5 |
| save-blocked | 5 | 4 | 4 | 4 | 5 | 5 |
| first-saved | 4 | 4 | 4 | 4 | 5 | 4 |
| loading | 5 | 5 | 4 | 4 | 5 | 5 |
| empty | 5 | 5 | 5 | 5 | 5 | 5 |
| editing | 4 | 4 | 4 | 4 | 5 | 5 |
| editing.leave-confirm | 5 | 5 | 4 | 4 | 5 | 5 |
| editing.edit-saved-toast | 5 | 5 | 4 | 5 | 5 | 5 |
| editing-no-menu (새) | 5 | 4 | 4 | 5 | 5 | 5 |
| editing-invalid | 4 | 4 | 4 | 4 | 5 | 5 |

4점 미만은 unmatched.keep-without-place-toast 의 위계·사용성(VB-002) 뿐이다.

## 4. 새 그림 확인 (graphic)

- `illustrations/visit-detail-empty-blank-page.svg` (empty): 사진이 떼어져 테이프 두 조각만 남은 기록장 빈 쪽 — '찾을 수 없음/지워짐' 뜻이 맞다. 먹선 + 옅은 면, 그림자 타원 안에 들어가고 젓가락 삐져나옴이 없다. 제목 위 가운데, 두 크기 모두 크기·자리가 알맞다. 문제 없음.
- `icons/visit-detail-first-saved-first-record-stamp.svg` (first-saved · unmatched-first-saved): 인주색 원형 도장 「1」, 48px, 움직임 줄이기 설정 대응. 품질·크기는 맞다. 다만 옆에 제목 「첫 방문을 남겼어요」가 없어 저장 위치 안내 옆의 「1」로만 읽힌다(VB-007). 안내 글 폭이 줄어 꺾이는 원인이기도 하다(VB-004).

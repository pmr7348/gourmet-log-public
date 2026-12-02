# quality-r1 수정 라운드 2 검수 · 묶음 B — visit-detail

- 검수일 2026-11-08 · 캡처 해시 = 현재 해시 `sha256:de388d80…59a3` (code-hash 로 확인)
- 직접 연 이미지: 캡처 52장(26칸 × 390 · 360, 새 겹침 total-mismatch-confirm 포함) + 흐름 띠 5장(F5/07 · F5-f/02 · 05 · 06 · F5-g/02)
- 측정 증거: `design/05-review/quality-r1/verify-r2/evidence/V2B-*` 6건
- 기계용 판: `B.json`

## 1. 앞 라운드 지적 확인

| id | 판정 | 근거 · 메모 |
|---|---|---|
| rv-q01 | fixed | 방문 상세 확인 창 넷 모두 가로 두 칸. 360 에서 잼: 취소 x38 · 지우기 x184, 둘 다 y414.5 · 폭 138 (V2B-rvq01) |
| rv-q02 | fixed | 토스트 y627~695 · 하단 바 윗면 y707 · 틈 12 · 겹침 0 (V2B-rvq02) |
| rv-q08 | fixed | 저장한 직후 더 보기를 열면 토스트 없이 시트만 보임 (F5/07) |
| rv-q13 | partial | 링크 높이 19 로 줄이 부풀지 않음. 다만 첫 저장 상자 본문이 268 폭 중 149.8 만 써서 꺾임이 그대로이고, save-blocked 링크는 x49, 글은 x61 로 여전히 어긋남 (V2B-rvq13 · rvq13b) |
| rv-q16 | fixed | first-saved 도장 옆에 「첫 방문을 남겼어요」가 보임 |
| rv-q17 | fixed | 네 시트 모두 제목이 손잡이 아래로 내려옴 |
| rv-q18 | fixed | 지우기 · 나가기 확인 창 모두 하단 바가 딤 아래 제자리에 있음 |
| rv-q19 | partial | 코드는 reload 다음에 토스트를 띄우도록 순서를 바꿈. 그러나 캡처와 F5-g 에서 토스트 뒤 화면이 여전히 「확인 필요」 · 「장소를 못 찾음」이다. `?state=unmatched` 시나리오가 늘 미정 방문을 돌려주기 때문이다 (scenarios.ts:62). 캡처 시나리오를 고치거나 unmatched-kept 위에서 캡처해야 확인할 수 있다 |
| rv-q20 | fixed | 360 날짜 칸 「8월 19일 수요일」이 끝까지 보임 |
| rv-q21 | partial | 굵기는 400 으로 고쳐짐. 자리는 그대로 라벨 바로 옆이다 (x101.6 · 카드 오른쪽 끝 373). Field.Header 안의 HStack 이 전폭으로 늘어나지 않는다 (V2B-rvq21) |
| rv-q24 | fixed | 식당 빈 세 상태 모두 「영수증 추가」가 보임 (방문 상세 쪽). 자리 문제는 V2B-001 |
| rv-q39 | fixed | time-note 가 네 상태 모두 같은 말 (content.json) |
| rv-q40 | fixed | 원래 합계 보조 줄과 세 선택지 창이 있음. 저장 토스트까지 흐름이 이어짐 (F5-f) |
| rv-q12 (visit-detail 부분) | not-fixed | auto-decided 360 에서 「정했어요」 홀로 줄바꿈 · 버튼 라벨 여백이 거의 없음 (V2B-rvq12). unmatched 360 「올린 / 시각」 |
| rv-q14 (visit-detail 부분) | not-fixed | loading 뼈대에 평가 줄 · 메뉴 머리 · 하단 바 자리가 없음 |
| rv-q48 · q49 · q56 | not-fixed (Polish · 범위 밖) | 사용자 방침상 이번 범위가 아님. 집계에서 따로 셈 |

집계: fixed 10 · partial 3 · not-fixed 2 · regressed 0 (+ Polish 범위 밖 3)

## 2. 새 이슈

| id | 대상 | 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|
| V2B-001 | unmatched-kept | both | Minor | usability:일반화 가능성 · ui-detail:A · ui-detail:D | 「영수증 추가」가 이 상태에서만 「식당 정하기」 아래 전폭 회색 면 버튼이다. 다른 상태에서는 메뉴 머리 오른쪽 작은 버튼이다. 면 버튼이 윤곽 「식당 정하기」보다 무거워 보인다 | 메뉴 머리 오른쪽으로 옮긴다 | prototype-builder | 없음 |
| V2B-002 | editing-no-menu | 360 | Minor | ui-detail:G · usability:이해가능성 | 안내가 「메뉴가 없어요. 메뉴를 / 더하거나 …」처럼 둘째 문장 가운데서 꺾인다 | 문장마다 한 줄로 둔다 | prototype-builder | 없음 |
| V2B-003 | unmatched-first-saved | both | Minor | prd · usability:일반화 가능성 · law:피크엔드 법칙 | first-saved 에는 첫 기록 제목이 있는데 식당 없는 첫 기록에는 제목이 없다. content 키가 없기 때문이다 | `unmatched-first-saved.first-save-title` 키를 추가한다 | ux-writer | content.json |
| V2B-004 | editing-no-menu.total-mismatch-confirm | both | Minor | usability:이해가능성 · usability:사전방지성 · pyramid-2 | 빈 줄을 더하고 저장하면 「메뉴 합은 0원」 비교 창이 이름 검증보다 먼저 뜬다. 고르고 나면 다시 이름 오류를 만난다 | 빈 줄 · 단가 없는 줄은 검증을 먼저 하고, 캡처 시나리오는 값을 채운 줄로 바꾼다 | structure-builder · prototype-builder | screens.json · flows.md |

새 이슈: Critical 0 · Major 0 · Minor 4 · Polish 0

알려진 다음 묶음 (새 지적 아님): save-blocked 저장 불가 안내 문구 · 「지금 내보내기」 동작 (decisions.md)

## 3. 점수 (두 크기 중 나쁜 쪽 · 위계/가독성/밀도/일관성/사용성/라이팅)

| 대상 | 위 | 가 | 밀 | 일 | 사 | 라 | 메모 |
|---|---|---|---|---|---|---|---|
| default | 5 | 5 | 5 | 5 | 5 | 5 | |
| default.more-sheet | 5 | 5 | 5 | 5 | 5 | 5 | rv-q17 |
| default.delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 | rv-q01 · q18 |
| default.delete-done-toast | 5 | 5 | 5 | 5 | 5 | 5 | |
| default.place-changed-toast | 5 | 5 | 5 | 5 | 5 | 5 | q48 Polish 제외 |
| auto-decided | 5 | 4 | 4 | 5 | 5 | 5 | rv-q12 (360) |
| unmatched | 5 | 4 | 5 | 5 | 5 | 5 | rv-q12 (360) |
| unmatched.more-sheet | 5 | 5 | 5 | 5 | 5 | 5 | |
| unmatched.delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 | |
| unmatched.keep-without-place-toast | 5 | 4 | 5 | 5 | 4 | 5 | rv-q19 partial |
| unmatched-first-saved | 5 | 4 | 4 | 5 | 5 | 4 | rv-q13 · V2B-003 |
| unmatched-first-saved.more-sheet | 5 | 5 | 5 | 5 | 5 | 5 | |
| unmatched-first-saved.delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 | |
| unmatched-kept | 4 | 5 | 5 | 4 | 5 | 5 | V2B-001 |
| unmatched-kept.more-sheet | 5 | 5 | 5 | 5 | 5 | 5 | |
| unmatched-kept.delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 | |
| save-blocked | 5 | 5 | 5 | 4 | 5 | 4 | rv-q13 링크 시작선 · 문구는 다음 묶음 |
| first-saved | 5 | 5 | 4 | 5 | 5 | 5 | rv-q13 |
| loading | 5 | 5 | 5 | 4 | 4 | 5 | rv-q14 |
| empty | 5 | 5 | 5 | 5 | 5 | 5 | |
| editing | 4 | 5 | 5 | 5 | 5 | 5 | rv-q21 |
| editing.leave-confirm | 5 | 5 | 5 | 5 | 5 | 5 | |
| editing.edit-saved-toast | 5 | 5 | 5 | 5 | 5 | 5 | |
| editing-no-menu | 5 | 4 | 5 | 5 | 5 | 5 | V2B-002 |
| editing-no-menu.total-mismatch-confirm | 5 | 5 | 5 | 5 | 4 | 5 | V2B-004 · 새 겹침 (13-1 세 선택지 순서와 일치) |
| editing-invalid | 4 | 5 | 5 | 5 | 5 | 5 | rv-q21 |

3점 이하 0칸. 이 묶음에서 남은 Critical · Major 는 없다.

# quality-r1 최종 검수 3라운드 검증 · 묶음 B — visit-detail

- 검수일 2026-11-08 · 캡처 해시 = 현재 해시 `sha256:7cc6517f…77d6` (code-hash 로 확인)
- 직접 연 이미지: 캡처 52장(26칸 × 390 · 360) + 스크롤 지점 캡처 8장 + 내보내기 캡처 2장 + 흐름 띠 3장(F2/04 · F2-c/03 · F8-blocked/02)
- 스크롤 · 내보내기 확인: Playwright 로 개발 서버(5279)를 열어 사진 상세 5상태 × 2크기 × 6지점을 찍음 → `evidence/V3B-scroll.json` · `evidence/V3B-scroll--*.png` · `evidence/V3B-export--*.png`
- 측정 증거(measure, audit): `design/04-build/evidence/V3B-*--audit.json` 10건
- 기계용 판: `B.json`

## 1. 앞 라운드 지적 · 3라운드 설계 묶음 확인

| id | 판정 | 근거 · 메모 |
|---|---|---|
| rv-q12 (visit-detail 부분) | partial | auto-decided 360 「정했어요」 홀로 줄은 고쳐짐. 남은 것: unmatched 계열 360 「…없어 올린 / 시각으로 적었어요 고치기」 — 「올린 시각」 구 가운데서 꺾임(글 칸 326 · 높이 36). auto-decided 360 「다른 식당으로 바꾸기」 라벨이 폭 145 버튼을 거의 꽉 채움 |
| rv-q13 | partial | 글 칸 전폭(268) · 링크 x = 글 x(91 · 61), 시각 안내 줄 간격 정상. 설명 ↔ 링크 틈이 23(규칙 12-4 의 x1 = 4) — V3B-001 |
| rv-q14 | fixed | loading 뼈대에 평가 줄 · 칩 · 메뉴 머리 · 행 · 하단 바 자리가 생김 |
| rv-q19 | fixed | 토스트 뒤 화면이 「식당 미정」 · 배지 없음 · 윤곽 「식당 정하기」 |
| rv-q21 | fixed | 지우기 오른쪽 끝 358 ↔ 입력 오른쪽 끝 360, 보통 굵기 |
| rv-q64 | fixed | 360 에서도 문장마다 한 줄 |
| rv-q66 | fixed | 「영수증 추가」가 메뉴 머리 오른쪽 |
| rv-q67 | fixed | 식당 없는 첫 기록에도 「첫 방문을 남겼어요」 |
| rv-q68 | fixed | 값을 채운 줄로 창이 열리고 「메뉴 합은 10,000원」 |
| rv-q79 (visit-detail 부분) | fixed | F2 「삼청동 카페 온 · 첫 방문」 · F2-c 「삼청수제비 · 첫 방문」 |
| rv-q15 (방문 상세 창) | fixed | 설명 아래 ↔ 첫 버튼 16 (지우기 확인 360 측정) |
| 13-14 상단 고정 | partial | 높이 56 / 48. 사진을 지나는 순간(390 scrollTop 235 · 360 176) 바탕 · 원형 · 제목이 한꺼번에 바뀜. 끝까지 내려도 바 윗면 0. 아이콘 · 제목 시작선이 규칙과 다름 — V3B-002 |
| 13-5 저장 불가 · 지금 내보내기 | fixed | 네 줄이 모두 x61 에서 시작하고 경고색은 제목 · 아이콘에만 씀. 누르면 화면을 떠나지 않고 「기록을 내보냈어요」 토스트가 뜸. 캡처 모드에서는 서버가 파일을 돌려주지 않아 실제 내려받기는 일어나지 않음. 실제 모드 경로는 코드로만 확인 |

집계: fixed 10 · partial 3 · not-fixed 0 · regressed 0 (Polish rv-q48 · q49 · q56 은 범위 밖이라 판정하지 않음)

## 2. 새 이슈

| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| V3B-001 | auto-decided · first-saved · unmatched-first-saved | both | 안내 상자 설명 아래 | Minor (회귀) | ui-detail:B · law:근접의 법칙 | Callout 설명 안에 문장 줄(Sentences)을 넣은 상자마다 설명 아래 빈 줄(19)이 생김. auto-decided 390 은 한 문장(19)인데 설명 칸 38, 그래서 버튼까지 31(의도 12). 첫 기록 상자는 본문 ↔ 링크 23(규칙 4). Text 를 쓰는 저장 불가 상자는 정상(8) | 설명 요소를 block 으로 두거나 Sentences 를 설명 밖 블록으로 감싼다. 12 · 4 를 measure 로 확인하고, 같은 Callout 을 쓰는 다른 화면도 함께 확인 | prototype-builder | 없음 |
| V3B-002 | 사진 상세(사진 지난 뒤) · editing 계열 | both | 상단 뒤로 아이콘 · 제목 시작선 | Minor | ui-detail:D · usability:일관성 | 규칙상 아이콘(사진 상세는 원) 왼쪽 끝이 본문 선 17 에 맞아야 하는데, 편집 화면 아이콘은 x33, 사진 상세 원은 x21 · 아이콘 x29. 제목도 73 / 77 로 달라 상세에서 고치기로 넘어가면 4 씩 움직임 | 첫 · 끝 버튼 음수 여백이 실제로 걸리게 하고, 두 변형의 아이콘 x · 제목 x 를 measure 로 맞춤(ScreenTopBar 공통) | prototype-builder | 없음 |
| V3B-003 | unmatched · unmatched-first-saved | both | 상단 + 두 줄 하단 바 | Minor | ui-detail:M · llm-inferred | 고정 영역 합이 22.9%(390) · 23.1%(360)로 13-14 ⑤ⓖ 의 17% 를 넘음. 하지만 화면이 스크롤하지 않고 상단은 사진 위 투명 바라서 **실제로 답답하지 않다고 판정**. 남는 것은 규칙 검사와 화면이 어긋난 것 하나 | 코드는 그대로 둔다. 13-14 ⑤ⓖ 에 「두 줄 하단 바 화면은 25% 까지 — 본문이 스크롤 없이 들어갈 때만」 같은 예외를 더함 | rules-builder | design-rules.md |

새 이슈: Critical 0 · Major 0 · Minor 3 (그중 회귀 1)

### 판정 메모
- **제목과 본문 이름이 같이 보이는 구간**: 거슬리지 않음, 지적 없음. 두 이름이 같이 보이는 스크롤 구간은 75(unmatched-kept 는 47)다. 바 제목은 16px, 본문 이름은 20px 이라 크기와 자리가 다르고, 한 번 밀면 본문 이름이 바 뒤로 들어간다(`evidence/V3B-scroll--default--03-just-past@*.png` · `04-name-under-bar@mobile-min.png`). 이 항목은 사용자 확인 대기(visual-spec pending)라 최종 결정은 사용자에게 남긴다.
- **끝 낱말 보존 제목**: visit-detail 에서는 확인할 수 없음. 긴 이름이 있는 first-saved 는 스크롤 끝(155 · 132)이 사진을 지나는 지점(235 · 176)보다 짧아 바 제목이 나타나지 않는다. 결함은 아니고, 묶음 C(place-detail)에서 확인한다.
- **다른 묶음 몫**: delete-done-toast 뒤 기록함 360 확인 필요 상자 「식당을 아직 / 정하지 못한 방문이에요」(묶음 A).

## 3. 점수 (두 크기 중 나쁜 쪽 · 위계/가독성/밀도/일관성/사용성/라이팅)

| 대상 | 위 | 가 | 밀 | 일 | 사 | 라 | 메모 |
|---|---|---|---|---|---|---|---|
| default | 5 | 5 | 5 | 4 | 5 | 5 | V3B-002 (사진 지난 뒤 제목 x73 ↔ 편집 x77) |
| default.more-sheet | 5 | 5 | 5 | 5 | 5 | 5 | |
| default.delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 | 틈 16 |
| default.delete-done-toast | 5 | 5 | 5 | 5 | 5 | 5 | |
| default.place-changed-toast | 5 | 5 | 5 | 5 | 5 | 5 | q48 Polish 범위 밖 |
| auto-decided | 5 | 4 | 4 | 5 | 5 | 5 | rv-q12 버튼 라벨(360) · V3B-001 |
| unmatched | 5 | 4 | 5 | 5 | 5 | 5 | rv-q12 (360) · V3B-003 판정 |
| unmatched.more-sheet | 5 | 5 | 5 | 5 | 5 | 5 | |
| unmatched.delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 | |
| unmatched.keep-without-place-toast | 5 | 4 | 5 | 5 | 5 | 5 | rv-q19 fixed · rv-q12 (360) |
| unmatched-first-saved | 5 | 4 | 4 | 5 | 5 | 5 | rv-q12 (360) · V3B-001 · rv-q67 fixed |
| unmatched-first-saved.more-sheet | 5 | 5 | 5 | 5 | 5 | 5 | |
| unmatched-first-saved.delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 | |
| unmatched-kept | 5 | 5 | 5 | 5 | 5 | 5 | rv-q66 fixed |
| unmatched-kept.more-sheet | 5 | 5 | 5 | 5 | 5 | 5 | |
| unmatched-kept.delete-confirm | 5 | 5 | 5 | 5 | 5 | 5 | |
| save-blocked | 5 | 5 | 5 | 5 | 5 | 5 | 네 줄 · 즉시 내보내기 |
| first-saved | 5 | 5 | 4 | 5 | 5 | 5 | V3B-001 |
| loading | 5 | 5 | 5 | 5 | 5 | 5 | rv-q14 fixed |
| empty | 5 | 5 | 5 | 5 | 5 | 5 | |
| editing | 5 | 5 | 5 | 4 | 5 | 5 | V3B-002 · rv-q21 fixed |
| editing.leave-confirm | 5 | 5 | 5 | 5 | 5 | 5 | |
| editing.edit-saved-toast | 5 | 5 | 5 | 5 | 5 | 5 | |
| editing-no-menu | 5 | 5 | 5 | 4 | 5 | 5 | V3B-002 · rv-q64 fixed |
| editing-no-menu.total-mismatch-confirm | 5 | 5 | 5 | 5 | 5 | 5 | rv-q68 fixed |
| editing-invalid | 5 | 5 | 5 | 4 | 5 | 5 | V3B-002 (q56 Polish 범위 밖) |

4점 미만 0칸. 이 묶음에서 남은 Critical · Major 는 없다.

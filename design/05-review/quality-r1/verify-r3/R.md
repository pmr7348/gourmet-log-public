# quality-r1 최종 검수 3라운드 · 묶음 R (register-confirm · receipt)

- 검수일 2026-11-08 · 캡처 해시와 현재 해시가 같다: `sha256:7cc6517f…` (code-hash 로 확인)
- 직접 연 이미지는 50장이다.
  - 묶음 R 캡처 42장 전부 (390 @mobile · 360 @mobile-min)
  - 흐름 연속 캡처 5장 (flow-strips-r2 3라운드 재실행본: F5-e2/03 ×2 · F5-e2/04 · F5-auto/02). rv-q77 바꾸기 길을 보려고 열었다.
  - 서버에서 직접 찍은 스크롤 화면 3장 (`evidence/R-sticky--*` · `R-scroll--register-confirm--default@mobile-min.png`)
- 범위 밖이라 판정하지 않은 것: Polish(rv-q57 · q58 · q59 · q60), 인터랙션 · 모션, 처리방침 자리 표시, 소셜 로고 파일
- 기계용 판: `R.json`. 서버 확인 자료: `evidence/R-scroll-probe.json` · `R-sticky-probe.json` · 스크린샷. measure 결과는 `design/04-build/evidence/V3R-*--audit.json` · `rv-q62--*--audit.json` 에 있다.
- 알림: rv-q62 측정이 같은 이름의 2라운드 audit 파일을 덮어썼다. 전 라운드 값(neutralWeak · 1.11:1)은 review.json 의 rv-q62 observation 에 남아 있다.

## 1. 지난 지적 판정

| id | 판정 | 근거 | 메모 |
|---|---|---|---|
| rv-q62 (Major) | fixed | measure `rv-q62--register-confirm--find-place-empty@mobile(-min)--audit.json` · 캡처 2장 | 「검색어 지우기」가 neutralSolid 다. 하단 바 자리에 있고 크기는 390 356×52 · 360 326×52, 면↔바탕 대비는 16:1 이다(전에는 1.11:1). 화면에서 가장 강한 조작 요소다 |
| rv-q26 | fixed | find-place · find-place-empty 4장 · index.tsx 265~272 · content.json | 안내가 두 상태 모두 검색 칸 바로 아래에 있다(y 116/108). 문구는 「정하지 않고 **등록을 나가면** …」으로 바뀌어 ‹(한 단계 뒤로)와 맞는다. 방문 id 로 들어오면 숨긴다. 줄이 꺾이는 자리는 새 이슈 V3R-002 로 올렸다 |
| rv-q28 | fixed | thumb-zoom 6장 · loading 2장 · measure V3R-zoom · 서버 확인(loading 에 누를 곳 0개) | 결과 3상태에 겹침 화면이 등록되고 캡처됐다. 썸네일 오른쪽 아래 안쪽 4 자리에 확대 원(24)이 있고, 누를 수 있는 영역은 96×72 다. 창 제목은 「영수증 사진」이다. 제목↔사진 12, 사진↔닫기 16 이다. 읽는 중 화면에서는 누를 수 없다 |
| rv-q69 | fixed | receipt 결과 · 읽는 중 · 크게 보기 캡처 | 영수증 그림(을지면옥 · 물냉면 13,000 · 편육 24,000 · 만두 9,000 · 합계 46,000)이 결과 표와 같다 |
| rv-q70 | fixed | screens.json receipt.loading | reason 이 「주 행동 없음 — 보조 그만두기만」이다 |
| rv-q71 | fixed | flows.md F3 · screens.json purpose | 계약 문장을 content 키 이름으로 적었다 |
| rv-q77 | **partial** | F5-e2/03 · 04 · F5-auto/02 · index.tsx | 고쳐진 것: 머리 「식당 바꾸기」, 질문 「어느 식당으로 바꿀까요」, 지금 식당 읽기 줄(배지 · › 없음). 같은 식당을 고르면 아무것도 바꾸지 않고 토스트 없이 돌아간다. flows F5-e 에도 반영됐다. 남은 것: 바로 아래 후보 목록 맨 위에 같은 식당이 「가장 가까워요」 · › 를 단 고르기 줄로 다시 나온다 → V3R-004 |
| rv-q15 (이 묶음 창만) | fixed | measure V3R-replace · V3R-zoom | replace-confirm 은 설명↔첫 버튼 16, thumb-zoom 은 사진↔닫기 16 이다 (390 · 360) |

집계: fixed 7 · partial 1 · not-fixed 0 · regressed 0

## 2. 새 이슈

| id | 대상 | 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 변경 |
|---|---|---|---|---|---|---|---|---|
| V3R-001 | register-confirm · receipt 의 고정 상단이 있는 모든 상태 (12개) | both | **Major** | ui-detail:D · usability:일반화 가능성 · law:유사의 법칙 | design-rules 13-14 는 뒤로 아이콘 왼쪽 끝을 본문 왼쪽 선(17)에, 제목을 뒤로 버튼 오른쪽 +4 에 두라고 정했다. 측정하면 뒤로 버튼은 폭 56 · x 17, 아이콘은 x 33, 제목은 x 77 이다. 아이콘이 16, 제목이 20 안쪽으로 밀려 상단 줄과 본문의 시작선이 갈린다. `.top-btn` · `.top-btn--first`(클래스 하나짜리 선택자)가 SEED ActionButton 기본 규칙에 지는 것으로 보인다. 측정: `design/04-build/evidence/V3R-001--register-confirm--default@mobile(-min)--audit.json` · `V3R-001--receipt--result@mobile(-min)--audit.json` | 클래스 둘 이상인 선택자로 padding 0 · 폭 48 · margin −x3 를 건다. 그다음 아이콘 x = 17, 제목 x = 57 을 measure 로 확인한다. 공통 부품이므로 다른 화면 · 오른쪽 버튼도 함께 본다 | prototype-builder | 아니요 |
| V3R-002 | register-confirm.find-place · find-place-empty | both | Minor | ui-detail:G · usability:이해가능성 | 나가기 안내가 「…나가면 식당을 / 정하지 못한 방문으로 남아요」로 꺾인다. 명사구 「식당을 정하지 못한 방문」이 갈리고, 두 줄 모두 칸 폭의 약 6할만 쓴다. 측정: rv-q62 audit 파일의 find-place-leave-note (높이 36 · 폭 356/326) | 조건절 끝에서 꺾이도록 묶는다. 또는 한 줄에 들어가게 줄인다 | prototype-builder · ux-writer | 아니요 |
| V3R-003 | receipt.result · result-for-visit 의 replace-confirm | 360 | Minor | ui-detail:G · usability:이해가능성 | 360 에서 설명이 「을지면옥 · 8월 19일 / 방문에 이미 메뉴가 있어요」로 나뉜다. 대상 이름 「8월 19일 방문」이 둘로 갈린다. 측정: `V3R-replace--receipt--result--replace-confirm@mobile-min--audit.json` (높이 38) | 대상 덩어리를 nowrap 으로 묶는다 | prototype-builder | 아니요 |
| V3R-004 | register-confirm.default (식당 바꾸기 길) | both | Minor | usability:예측가능성 · ui-detail:H · law:유사의 법칙 | 지금 식당 줄 바로 아래 후보 목록 맨 위에 같은 식당이 「가장 가까워요」 · › 를 단 고르기 줄로 또 나온다. 그 줄은 눌러도 아무 일이 없다. 바꾸기 길의 안내는 「한 곳을 누르면 바로 정해져요」 그대로다 | 바꾸기 길에서는 목록에서 지금 식당을 빼거나 지금 식당 줄과 합친다. 13-15 · F5-e 에 한 줄 더하고, 안내 문구는 ux-writer 가 고친다 | rules-builder · prototype-builder · ux-writer | 예 |
| V3R-005 | receipt.result · result-for-visit · result-row-edit | both | Minor | ui-detail:M · law:피츠의 법칙 | 상단과 두 줄 하단 바를 합하면 390 은 193/844(22.9%), 360 은 185/800(23.1%)다. 13-14 ⑤ⓖ 의 상한 17% 를 넘는다. 지금 데이터는 스크롤 없이 다 보이지만, 높이 560 창에서는 두 바 사이 본문이 375 만 남는다. build-log 에서 규칙 쪽 판단을 요청해 둔 항목이다 | 두 줄 하단 바 화면의 예외 상한을 규칙에 적는다. 또는 보조 버튼을 본문으로 옮긴다 | rules-builder | 예 |

집계: Critical 0 · Major 1 · Minor 4

새로 생긴 문제 확인 (이슈 아님):
- 상단 고정: 검색 칸까지 고정되는 find-place 계열을 확인했다. 기본 데이터로는 390×844 · 360×800 에서 스크롤이 생기지 않는다. 그래서 360×560 · 390×600 창으로 확인했다. 뒤로 줄 + 검색 칸 묶음은 윗면 y 0, 높이 108/116 을 그대로 지키고, 묶음 맨 아래에 1px 선(rgb 216,208,195)이 생긴다. 나가기 안내는 본문과 함께 올라간다. register-confirm.default 360 · receipt.result 도 스크롤하면 선이 생기고 바는 y 0 에 머문다. 시트 · 확인 창 · 크게 보기 창을 열면 딤이 상단까지 덮는다.
- find-place-empty 는 상단 묶음 + 하단 바가 23.3%/23.6% 로, 검색 계열 상한 25% 안이다.
- 줄바꿈: V3R-002 · V3R-003 말고 이 묶음의 두 줄 문장은 문제가 없다. 토스트 「식당을 정하지 못한 / 방문으로 남겼어요」, 고지 상자, 오류 본문, 결과 안내 「흐린 줄은 눌러서 / 고치거나 지울 수 있어요」 모두 구 경계에서 나뉜다.
- 캡처 조작 흔적 (판정 안 함): 390 visit-picker 뒤로 자리의 옅은 원, 390 receipt-attached-toast 「보통」 칩의 옅은 면.

## 3. 점수 (1~5 · 두 크기 중 나쁜 쪽)

| 화면.상태 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 | 메모 |
|---|---|---|---|---|---|---|---|
| register-confirm.default | 5 | 5 | 5 | **3** | 4 | 5 | V3R-001 · V3R-004 |
| register-confirm.default.place-set-toast | 5 | 5 | 5 | 5 | 5 | 5 | |
| register-confirm.default.left-unmatched-toast | 5 | 5 | 5 | 5 | 5 | 5 | |
| register-confirm.loading | 5 | 5 | 5 | **3** | 5 | 5 | V3R-001 |
| register-confirm.empty | 5 | 5 | 5 | **3** | 5 | 5 | V3R-001 |
| register-confirm.no-candidates | 5 | 5 | 5 | **3** | 5 | 5 | V3R-001 |
| register-confirm.find-place | 5 | 4 | 5 | **3** | 5 | 5 | V3R-001 · V3R-002 |
| register-confirm.find-place-empty | 5 | 4 | 5 | **3** | 5 | 5 | rv-q62 fixed · V3R-001 · V3R-002 |
| receipt.default | 5 | 5 | 5 | **3** | 5 | 5 | V3R-001 |
| receipt.loading | 5 | 5 | 5 | **3** | 5 | 5 | V3R-001 |
| receipt.result | 5 | 5 | 4 | **3** | 5 | 5 | V3R-001 · V3R-005 |
| receipt.result.visit-picker | 5 | 5 | 5 | 5 | 5 | 5 | |
| receipt.result.replace-confirm | 5 | 4 | 5 | 5 | 5 | 5 | V3R-003 |
| receipt.result.thumb-zoom | 5 | 5 | 5 | 5 | 5 | 5 | |
| receipt.result-for-visit | 5 | 5 | 4 | **3** | 5 | 5 | V3R-001 · V3R-005 |
| receipt.result-for-visit.replace-confirm | 5 | 4 | 5 | 5 | 5 | 5 | V3R-003 |
| receipt.result-for-visit.receipt-attached-toast | 5 | 5 | 5 | 5 | 5 | 5 | rv-q57 Polish 범위 밖 |
| receipt.result-for-visit.thumb-zoom | 5 | 5 | 5 | 5 | 5 | 5 | |
| receipt.result-row-edit | 5 | 5 | 4 | **3** | 5 | 5 | V3R-001 · V3R-005 |
| receipt.result-row-edit.thumb-zoom | 5 | 5 | 5 | 5 | 5 | 5 | |
| receipt.error | 5 | 5 | 5 | **3** | 5 | 5 | V3R-001 |

겹침 화면 칸은 겹침 화면 자체로 판정했다. 뒤 화면의 상단 어긋남(V3R-001)은 그 상태 칸에서 센다.

4점 미만 칸: 일관성 3 이 12칸이다(전부 V3R-001 한 원인). register-confirm.default · loading · empty · no-candidates · find-place · find-place-empty, receipt.default · loading · result · result-for-visit · result-row-edit · error.

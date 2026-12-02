# quality-r2 최종 검수 1라운드 · 묶음 R (register-confirm · receipt — 영수증 찍기 신규 상태 전부)

- 검수일 2026-11-09. 캡처 해시와 현재 해시가 같다: `sha256:7e68b055…` (code-hash 로 확인)
- 직접 연 이미지는 65장이다.
  - 묶음 R 캡처 58장 전부 (390 @mobile · 360 @mobile-min, 겹침 포함)
  - 흐름 연속 캡처 4장 (flow-strips-r3: F3-zoom/02 · F5-e/03 · F2-a2/02 · F3-a/02)
  - 서버에서 직접 찍은 화면 3장 (`verify/evidence/R-thumb-zoom--receipt--result@mobile.png` · `R-find-place-direct--empty@mobile.png` · `R-find-place-direct--no-candidates@mobile-min.png`)
- 서버 확인: `verify/evidence/R-probe.json` (Playwright · 가짜 카메라 장치 · 영수증 찍기 이력 전부, 카메라 불가 4종, 방문 상세 진입, 식당 바꾸기 · 찾기 목록, 크게 보기 창의 조상 요소)
- measure 결과: `design/04-build/evidence/V5R-*--audit.json`
- 범위 밖이라 판정하지 않은 것: 모션(시간 · 이징 · 전환 방향 · 움직임 줄이기 모습 — 모션 묶음), 캡처의 포커스 고리(주소로 바로 열 때 생기는 프로그램 포커스), 390 토스트 화면의 「보통」 칩 옅은 면(캡처 흔적)
- 기계용 판: `R.json`

## 1. 영수증 찍기 갈래별 결과

| 갈래 | 결과 | 근거 |
|---|---|---|
| default 두 버튼 | 맞음 | 같은 폭 174×52(390) · 159×52(360). 왼쪽 테두리 「사진에서 고르기」, 오른쪽 brandSolid 「영수증 찍기」(흰 글자 5.76:1). 위에 고지 |
| camera | 맞음 | 먹 바탕, 브래킷 4개, 안내 「영수증을 틀 안에 맞춰 주세요」, 셔터 64, 「사진에서 고르기」. 닫기 버튼 48 · 아이콘 x 17(본문 왼쪽 선). 열리면 초점이 닫기에 간다 |
| camera-starting | 맞음 | 셔터가 흐린 색이고 「카메라를 확인하고 있어요」 |
| camera-review | 맞음 | 먹 면 사진 칸, 「다시 찍기」 / 「이 사진 쓰기」 같은 폭, 고지가 있다. 초점은 use-photo. 상단 뒤로 = camera |
| camera-dismissed | 맞음 | 「다시 시도」를 누르면 `?step=camera` 로 가고 셔터가 나온다. 안내는 문장 경계에서 꺾인다 |
| camera-unavailable (막아 둠) | 맞음, 줄바꿈 하나 | 설정 안내가 있고 「휴대폰으로 찍기」를 둔다. 다시 묻는 단추는 없다. 안내가 구 가운데서 꺾인다 → V5R-004 |
| no-device | 맞음, 줄바꿈 하나 | 「사진에서 고르기」 하나(brandSolid 356×52). 장치 없는 브라우저에서 실제로 찍기를 누르면 이 상태로 가고, 뒤로 가면 default 다. V5R-004 |
| unsupported | 맞음 | 두 버튼이고 안내가 버튼 이름과 같은 말이다 |
| error 「다시 찍기」 | 이동은 맞음, 보조 버튼 없음 | 누르면 `?step=camera` 로 가고 셔터가 나온다. 그러나 계약 · 13-16 ① · seed-map 이 정한 보조 「사진에서 고르기」가 없다. 본문은 「…사진에서 골라 주세요」라고 말한다 → **V5R-003 (Major)** |
| 방문 상세 「영수증 추가」 | 맞음 | `/receipt/v1` 이 같은 두 버튼 · 고지다. 찍기 → 이 사진 쓰기 → 결과(붙일 방문 「을지면옥 · 8월 19일」). 뒤로 가면 `/receipt/v1`, 한 번 더 뒤로 가면 방문 상세다 |
| 이력(뒤로 가기) | 막다른 길 없음 | default → camera → review. 뒤로 = camera → default. 닫기 = default. 이 사진 쓰기는 default 까지 되감고 `?step=read` 한 칸을 쌓는다(기록 길이 4 유지). 결과에서 뒤로 = default → 홈. 읽는 중 그만두기 = default. `?step=read` 한 칸 방식은 계약의 loading 칸 쌓기와 다르지만 뒤로 결과는 같다 |

## 2. register-confirm 확인

| 항목 | 결과 |
|---|---|
| 식당 바꾸기에서 지금 식당 빠짐 | 맞음. `/register-confirm/v1` 에서 지금 식당 줄 「을지면옥 · 지금 식당」 아래 후보는 하동관 269m(가장 가까워요) · 664m · 675m 이고 을지면옥이 없다. 「다른 식당 찾기」 목록에서도 빠진다 |
| change-no-others | 모양은 맞음. 지금 식당 줄 + 「근처에 다른 식당이 없어요. 이름으로 찾아보세요」 + 하단 「다른 식당 찾기」(356×52)다. 다만 누를 줄이 없는데 「한 곳을 누르면 바로 정해져요」가 남아 있다 → V5R-005 |
| 위치 없는 목록(거리 없음) | 코드는 맞음. 시나리오를 주소에 남기면(`?state=empty&mode=find-place`) 거리 없이 「자주 간 곳」 순이다. 앱 안에서 누르면 시나리오가 풀려 거리 · 「가장 가까워요」가 다시 붙는다 → V5R-007 |
| 위치 있음 + 후보 0곳 | 코드는 맞음. 거리는 남고 「가장 가까워요」만 빠진다. 앱 안에서 누를 때는 위와 같다(V5R-007) |

## 3. 지난 지적 판정 (issues.json 중 이 묶음 대상)

| id | 판정 | 근거 | 메모 |
|---|---|---|---|
| F-REC (Major) | **partial** | receipt 캡처 40장 · R-probe.json · V5R-FREC 측정 | 위 1절 갈래가 거의 다 계약대로다. error 의 보조 「사진에서 고르기」만 빠졌다(V5R-003) |
| Q2-018 | fixed | V5R-Q2-018 측정 · 13-14 ⑥ | result 는 22.9%(390) · 23.1%(360)로 25% 예외 안이다. 고지 바 상태들은 조금 넘는다(V5R-006) |
| Q2-019 | fixed | F5-e/03 · R-probe changePath | 바꾸기 후보와 찾기 목록 모두 지금 식당이 없다 |
| Q2-020 | **partial** | R-probe findPlace · R-find-place-direct 4장 · F2-a2/02 | 규칙은 코드에 들어갔다. 그러나 앱 안 흐름에서는 시나리오가 풀려 증상이 그대로 보이고, 계약의 「캡처 데이터」 몫이 남았다(V5R-007) |
| Q2-033 | fixed | row-edit 캡처 · content.json | 안내 「다 고쳤으면 ‘이 방문에 붙이기’를 눌러 주세요」로 끝내는 법을 알린다. 줄이 꺾이는 자리는 V5R-004 |
| Q2-015 (이 묶음 자리) | not-fixed | find-place · replace-confirm 360 | build-log 대로 손대지 않았다 |
| Q2-025 (이 묶음 자리) | not-fixed | empty · no-candidates · find-place-empty · error | 같은 수첩 + 돋보기 그림이 그대로다. 오류 그림도 그대로(그래픽 몫) |
| Q2-004 (이 묶음 자리: 붙인 표 덮음) | not-fixed | receipt-attached-toast 2장 | 토스트가 방금 붙인 편육 · 만두 줄을 덮는다. 순서 · 움직임은 모션 묶음이 본다 |
| Q2-009 (이 묶음에서 본 부작용) | **regressed** | R-probe thumbZoom · V5R-001 측정 | `thumb-fly` 의 transform 이 남아 크게 보기 창이 썸네일 안에 갇힌다(V5R-001). 로딩 → 결과 움직임 자체는 모션 묶음이 판정한다 |
| Q2-014 (정지 캡처 몫) | fixed | loading 2장 | 사진 위 스캔선이 종이색 테두리로 또렷하다. 움직임 줄이기 모습은 모션 묶음이 본다 |

집계: fixed 4 · partial 2 · not-fixed 3 · regressed 1

## 4. 새 이슈

| id | 대상 | 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 변경 |
|---|---|---|---|---|---|---|---|---|
| V5R-001 | receipt.result · result-for-visit · result-row-edit 의 thumb-zoom (6장) | both | **Major · 회귀** | ui-detail:A · usability:행동유도성 · law:피츠의 법칙 | 크게 보기 창이 썸네일 칸 안에 86×72 로 갇힌다(x 21.8 · y 68/60). 제목이 「영수 / 증 / 사진」으로 꺾여 넘치고, 사진은 손톱만 하다. 「사진 닫기」(46×52)는 표 「물냉면」 위에 겹친다. 딤도 썸네일만 덮는다. 1.5초 뒤에도 같다. 원인은 창이 `.thumb-fly`(mo-fly 끝난 뒤 transform matrix 유지) 안에 그려져 fixed 기준이 썸네일이 된 것이다. r1 rv-q28 의 회귀다. 측정: `V5R-001--receipt--result--thumb-zoom@mobile(-min)--audit.json` | 창을 `.thumb-fly` 밖(포털)에 두거나 애니메이션이 끝나면 transform 을 none 으로 되돌린다. 표 들어옴이 창 위로 쌓이지 않는지도 함께 본다 | prototype-builder | 아니요 |
| V5R-002 | 결과 토스트 전부 (이 묶음: place-set · left-unmatched · receipt-attached) | both | **Major · 회귀** | ui-detail:F · usability:행동유도성 | 「되돌리기」 글자가 #B93901 이고, 먹 면 위 대비가 **2.83:1** 이다. 13-4 는 fg-neutral-inverted(종이)로 정했다. 브랜드 색 재배선 때 SEED SnackbarActionButton 이 따라 바뀐 것으로 보인다. 측정: `V5R-toast--receipt--result-for-visit--receipt-attached-toast@mobile(-min)--audit.json` | result-toast-undo 를 13-4 색으로 덮어쓴다. 다른 묶음 토스트도 함께 확인한다 | prototype-builder | 아니요 |
| V5R-003 | receipt.error | both | **Major** | prd · usability:대체성 · usability:오류회복성 · writing:원칙9 | 계약 · 13-16 ① · seed-map 의 보조 「사진에서 고르기」가 없다. 화면에는 「다시 찍기」 + ghost 「영수증 없이 기록함으로」만 있다. 본문은 「…다시 찍거나 사진에서 골라 주세요」라고 말한다. 사진을 고르려면 촬영 화면을 거쳐야 하고, 카메라를 못 쓰는 기기에서는 카메라 불가 화면을 한 번 더 거친다. 코드는 `index.tsx` 341~362 | 다시 찍기 아래에 pick-receipt(neutralOutline medium · 이미지 아이콘)를 넣는다. skip 의 자리는 규칙에 한 줄 적는다 | prototype-builder · rules-builder | 아니요 |
| V5R-004 | camera-unavailable · no-device · result-row-edit | both | Minor | ui-detail:G · usability:이해가능성 | 문장 경계가 아니라 구 가운데서 꺾인다: 「…브라우저 설정에서 / 허용으로 바꾸면…」 · 「…휴대폰으로 / 열면 바로…」 · 「‘이 방문에 / 붙이기’를…」(따옴표 안 버튼 이름이 갈림). 높이 38 / 36. Q2-015 와 같은 뿌리다 | 문장 단위 · 버튼 이름 단위로 nowrap 을 건다 | prototype-builder | 아니요 |
| V5R-005 | register-confirm.change-no-others | both | Minor | writing:원칙9 · usability:예측가능성 | 누를 줄이 없는데 「한 곳을 누르면 바로 정해져요」가 남아 아래 안내와 어긋난다 | 이 상태에서는 그 안내를 숨기거나 이 상태용 문구로 바꾼다 | ux-writer · prototype-builder | 아니요 |
| V5R-006 | receipt.default · camera-review · camera-unavailable · dismissed · no-device · unsupported | both | Minor | ui-detail:M · law:피츠의 법칙 | 고지 + 버튼 바가 159 다. 상단과 합하면 25.5%(390) · 25.9%(360)로 13-14 ⑥ 의 25% 를 조금 넘는다 | 바 여백을 줄여 155 / 152 이하로 맞추거나 규칙에 상한을 따로 적는다 | prototype-builder · rules-builder | 아니요 |
| V5R-007 | register-confirm.empty · no-candidates → 식당 찾기 (F2-a2) | both | Minor | usability:예측가능성 · prd | 앱 안에서 「식당 찾기」를 누르면 `?mode=find-place` 로 바뀌며 시나리오가 풀린다. 후보 3곳 · 위치 있음이 다시 와서 48m · 「가장 가까워요」가 붙는다(흐름 띠도 같다). no-candidates 뒤 첫 줄이 48m 라 예시 데이터도 어긋난다 | 등록 길 안에서 시나리오를 유지하고, no-candidates 의 장소 거리를 반경보다 멀게 둔다 | prototype-builder | 아니요 |

집계: Critical 0 · Major 3 · Minor 4 (회귀 2: V5R-001 · V5R-002)

## 5. 점수 (1~5 · 두 크기 중 나쁜 쪽)

| 화면.상태 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 | 메모 |
|---|---|---|---|---|---|---|---|
| register-confirm.default | 5 | 5 | 5 | 5 | 5 | 5 | 바꾸기 길 확인(Q2-019) |
| register-confirm.default.place-set-toast | 5 | **3** | 5 | 5 | 5 | 5 | V5R-002 |
| register-confirm.default.left-unmatched-toast | 5 | **3** | 5 | 5 | 5 | 5 | V5R-002 |
| register-confirm.loading | 5 | 5 | 5 | 5 | 5 | 5 | |
| register-confirm.empty | 5 | 5 | 5 | 4 | 4 | 5 | Q2-025 · V5R-007 |
| register-confirm.no-candidates | 5 | 5 | 5 | 4 | 4 | 5 | Q2-025 · V5R-007 |
| register-confirm.change-no-others | 5 | 5 | 5 | 5 | 4 | 4 | V5R-005 |
| register-confirm.find-place | 5 | 4 | 5 | 5 | 5 | 5 | Q2-015 |
| register-confirm.find-place-empty | 5 | 4 | 5 | 5 | 5 | 5 | Q2-015 |
| receipt.default | 5 | 5 | 4 | 5 | 5 | 5 | V5R-006 |
| receipt.camera | 5 | 5 | 5 | 5 | 5 | 5 | |
| receipt.camera-starting | 5 | 5 | 5 | 5 | 5 | 5 | |
| receipt.camera-review | 5 | 5 | 4 | 5 | 5 | 5 | V5R-006 |
| receipt.camera-unavailable | 5 | 4 | 4 | 5 | 5 | 5 | V5R-004 · 006 |
| receipt.camera-dismissed | 5 | 5 | 4 | 5 | 5 | 5 | V5R-006 |
| receipt.camera-unavailable-no-device | 5 | 4 | 4 | 5 | 5 | 5 | V5R-004 · 006 |
| receipt.camera-unavailable-unsupported | 5 | 5 | 4 | 5 | 5 | 5 | V5R-006 |
| receipt.loading | 5 | 5 | 5 | 5 | 5 | 5 | |
| receipt.result | 5 | 5 | 5 | 5 | 5 | 5 | Q2-018 fixed |
| receipt.result.visit-picker | 5 | 5 | 5 | 5 | 5 | 5 | |
| receipt.result.replace-confirm | 5 | 4 | 5 | 5 | 5 | 5 | Q2-015 |
| receipt.result.thumb-zoom | **3** | **3** | **3** | **3** | **3** | 5 | V5R-001 |
| receipt.result-for-visit | 5 | 5 | 5 | 5 | 5 | 5 | |
| receipt.result-for-visit.replace-confirm | 5 | 4 | 5 | 5 | 5 | 5 | Q2-015 |
| receipt.result-for-visit.receipt-attached-toast | 5 | **3** | 5 | 5 | 4 | 5 | V5R-002 · Q2-004 |
| receipt.result-for-visit.thumb-zoom | **3** | **3** | **3** | **3** | **3** | 5 | V5R-001 |
| receipt.result-row-edit | 5 | 4 | 5 | 5 | 5 | 5 | V5R-004 |
| receipt.result-row-edit.thumb-zoom | **3** | **3** | **3** | **3** | **3** | 5 | V5R-001 |
| receipt.error | 5 | 5 | 5 | 4 | **3** | 4 | V5R-003 · Q2-025 |

4점 미만 칸: register-confirm.default.place-set-toast · left-unmatched-toast · receipt.result.thumb-zoom · result-for-visit.receipt-attached-toast · result-for-visit.thumb-zoom · result-row-edit.thumb-zoom · receipt.error (7칸)

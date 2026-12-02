# quality-r1 최종 검수 2라운드 · 묶음 R (register-confirm · receipt)

- 검수일 2026-11-08 · 캡처 해시 = 현재 해시 `sha256:de388d80…` (code-hash 로 확인)
- 직접 연 이미지: 39장. 묶음 R 캡처 36장(390 @mobile · 360 @mobile-min)과 흐름 연속 캡처 3장(F5-e/01 · F5-e/03 · F5-c/02)이다. 흐름 캡처는 rv-q09 · rv-q38 처럼 기본 캡처로는 볼 수 없는 경로를 확인하려고 열었다.
- 범위 밖이라 판정하지 않은 것: Polish(rv-q57 · q58 · q59 · q60)와 인터랙션 · 모션. 알려진 다음 묶음(로그인 「앱 출시」 문구 · 저장 불가 안내와 「지금 내보내기」)은 이 묶음 화면에 나오지 않는다.
- 기계용 판: `R.json`

## 1. 지난 지적 판정

| id | 판정 | 근거 | 메모 |
|---|---|---|---|
| rv-q05 | fixed | receipt--result(-for-visit)--replace-confirm @390 · @360 | 제목이 두 선택지를 함께 묻는다. 본문에 대상 방문이 있고, 버튼은 「메뉴에 더하기」(채움) · 「메뉴 바꾸기」(윤곽) · 「취소」다. 계약 문장과 문구가 다른 점은 V2R-005 로 따로 올렸다 |
| rv-q09 | fixed | flow-strips-r2/F5-e/03 · handlers.ts candidatesBody | 을지면옥 방문에서 열면 위치가 「서울 중구 을지로 근처」이고, 1순위 후보가 을지면옥 43m 다 |
| rv-q22 | fixed | receipt--result | 하단 바가 2단이 됐다. 보조 버튼은 윤곽 + 사진 아이콘이다 |
| rv-q23 | fixed | receipt--result · receipt--result-for-visit · flows.md F3 | 기록함에서 열면 위 방문 줄이 없고 주 버튼이 「붙일 방문 고르기」다. 방문에서 열면 「붙일 방문」 라벨과 읽기 줄이 있다 |
| rv-q24 | fixed | visit-picker · left-unmatched-toast | 시트에 식당 빈 방문이 그대로 있다. 방문 상세 unmatched 에도 「영수증 추가」가 있다 |
| rv-q25 | fixed | visit-picker @390 · @360 | 줄 끝 ›, 머리 닫기 ×, 「새 방문 만들기」 줄 모양이 들어갔다 |
| rv-q26 | **partial** | find-place · find-place-empty · register-confirm/index.tsx | 고쳐진 것: 방문 id 로 진입하면 안내가 숨겨진다. 목록에도 안내가 생겼고, 360 에서 한 줄에 든다. 남은 것: 안내 자리가 목록은 맨 위, 빈 목록은 맨 아래로 다르다. 문구도 이 화면의 뒤로 가기 동작과 맞지 않는다(V2R-002) |
| rv-q27 | fixed | receipt--error · receipt/index.tsx | 「영수증 없이 기록함으로」 · 「영수증 없이 방문 보기」가 도착지를 말하고, 실제 이동도 그곳으로 간다 |
| rv-q28 | **partial** | receipt--loading · receipt--result · ThumbZoom.tsx · scenarios.ts | 「그만두기」와 고른 사진은 보인다. 크게 보기 창은 계약에 없어 캡처 · 검수되지 않았다(V2R-003). 시나리오 사진이 영수증이 아니라 음식 사진이다(V2R-001) |
| rv-q38 | fixed | flow-strips-r2/F5-c/02 | 「자주 간 곳」 목록이 방문 수 많은 순으로 정렬된다 |

집계: fixed 8 · partial 2 · not-fixed 0 · regressed 0

## 2. 새 이슈

| id | 대상 | 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 변경 |
|---|---|---|---|---|---|---|---|---|
| V2R-001 | receipt.loading · result · result-for-visit · result-row-edit | both | Minor | usability:정확성 · prd | 캡처 시나리오가 영수증 자리에 수제비 음식 사진(UPLOAD.photo)을 넣는다. 그래서 「영수증을 읽고 있어요」가 음식 사진 위에 뜨고, 결과 썸네일(수제비)과 표(물냉면 · 편육 · 만두)가 어긋난다 | 표와 같은 내용의 목업 영수증 사진으로 바꾼다 | prototype-builder | 아니요 |
| V2R-002 | register-confirm.find-place · find-place-empty | both | Minor | writing:원칙8 · usability:예측가능성 · usability:정확성 | 「나가면 식당을 정하지 못한 방문으로 남아요」라고 안내하지만, 이 화면의 ‹(뒤로)는 후보 목록으로 한 단계 돌아갈 뿐 방문을 만들지 않는다(pc-43 · goBack). 안내 자리도 목록과 빈 목록에서 서로 다르다 | 안내가 「등록 확인 전체를 벗어날 때」라는 뜻이 되게 문구를 바꾸거나, 안내를 앞 상태로 옮긴다. 두 상태의 자리를 하나로 맞춘다 | ux-writer · prototype-builder | 예 (content.json leave-note 2곳) |
| V2R-003 | receipt.loading · result · result-for-visit · result-row-edit | both | Minor | usability:일반화 가능성 · usability:행동유도성 · llm-inferred | 영수증 사진 크게 보기 창(ThumbZoom)이 screens.json overlays 에 없다. 계약에 없는 화면 요소라 캡처 · 검수 범위 밖이다. 창 제목이 동작 이름이고, 썸네일에 누를 수 있다는 표시가 없다. 읽는 중에 열면 결과로 바뀔 때 창이 사라진다 | 계약에 overlay 를 등록하고 seed-map 에 적는다. 제목은 대상 이름으로 바꾸고 확대 아이콘을 단다 | structure-builder · rules-builder · ux-writer · prototype-builder | 예 (screens.json · seed-map.json · content.json) |
| V2R-004 | receipt.loading | both | Minor | usability:사용자 주도권 · prd | 화면에는 「그만두기」가 생겼는데, 계약 primaryAction 의 reason 은 「누를 행동이 없음」 그대로다 | scan.loading 처럼 「보조로 그만두기」를 계약에 적는다 | structure-builder | 예 (screens.json) |
| V2R-005 | receipt.result.visit-picker · replace-confirm ×2 | both | Minor | writing:원칙6 · usability:일반화 가능성 | screens.json purpose · flows.md F3 에는 「새 방문으로 남기기」 · 「영수증 내용으로 바꾸기」 · 「기존 메뉴에 더하기」로 적혀 있다. 화면 · content.json 은 「새 방문 만들기」 · 「메뉴 바꾸기」 · 「메뉴에 더하기」다 | 계약 문장을 content 키 이름이나 현재 문구에 맞춘다 | structure-builder | 예 (screens.json · flows.md) |

집계: Critical 0 · Major 0 · Minor 5 · Polish 0

참고(이슈 아님): 360 receipt.result.replace-confirm 캡처에서 「취소」에 옅은 회색 면이 보인다. 여는 조작 뒤 마우스가 그 자리에 남아 생긴 hover 면이다(배경 rgba(0,0,0,0.027). 측정: `design/05-review/quality-r1/verify-r2/evidence/R-V2R-cancel--receipt--result--replace-confirm@mobile-min--audit.json`). 같은 창의 result-for-visit 360 캡처에는 이 면이 없다. left-unmatched-toast 의 뒤로 단추 회색 면도 같은 캡처 조작 흔적이다.

## 3. 점수 (1~5 · 두 크기 중 나쁜 쪽)

| 화면.상태 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 | 관련 |
|---|---|---|---|---|---|---|---|
| receipt.default | 5 | 5 | 5 | 5 | 5 | 5 | |
| receipt.loading | 5 | 5 | 5 | 4 | 4 | 5 | V2R-001 · 003 · 004 |
| receipt.result | 5 | 5 | 5 | 4 | 4 | 5 | V2R-001 · 003 |
| receipt.result.visit-picker | 5 | 5 | 5 | 4 | 5 | 5 | V2R-005 |
| receipt.result.replace-confirm | 5 | 5 | 5 | 4 | 5 | 5 | V2R-005 |
| receipt.result-for-visit | 5 | 5 | 5 | 5 | 4 | 5 | V2R-001 |
| receipt.result-for-visit.replace-confirm | 5 | 5 | 5 | 4 | 5 | 5 | V2R-005 |
| receipt.result-for-visit.receipt-attached-toast | 5 | 5 | 5 | 5 | 5 | 5 | rv-q57 은 Polish · 범위 밖 |
| receipt.result-row-edit | 5 | 5 | 5 | 5 | 4 | 5 | V2R-001 |
| receipt.error | 5 | 5 | 5 | 5 | 5 | 5 | |
| register-confirm.default | 5 | 5 | 5 | 5 | 5 | 5 | |
| register-confirm.default.place-set-toast | 5 | 5 | 5 | 5 | 5 | 5 | |
| register-confirm.default.left-unmatched-toast | 5 | 5 | 5 | 5 | 5 | 5 | |
| register-confirm.loading | 5 | 5 | 5 | 5 | 5 | 5 | |
| register-confirm.empty | 5 | 5 | 5 | 5 | 5 | 5 | rv-q59 은 Polish · 범위 밖 |
| register-confirm.no-candidates | 5 | 5 | 5 | 5 | 5 | 5 | |
| register-confirm.find-place | 5 | 5 | 5 | 4 | 4 | 4 | V2R-002 |
| register-confirm.find-place-empty | 5 | 5 | 5 | 4 | 4 | 4 | V2R-002 |

모든 칸이 4점 이상이다. 이 묶음에 남은 Critical · Major 는 없다.

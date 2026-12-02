# 레퍼런스 — 기능별 정리

`raw/` 는 하네스 게이트(check-research)가 읽는 원본이라 평평하게 둔다. 이 폴더는 같은 이미지를 **기능별로 복사해 둔 열람용**이다.
직접 캡처는 `inbox/{기능 폴더}/` 에 넣는다 — 폴더명이 그대로 기능 분류가 된다.

| 폴더 | 기능 | 화면 | 기능 ID | 찾아볼 레퍼런스 예 |
|---|---|---|---|---|
| `01-onboarding-scan` | 온보딩 · 사진첩 스캔 | SCR-01 · SCR-02 | F3 | 서비스 소개 · 권한 선안내 · 사진 고르기 · 진행률/결과 요약 |
| `02-record-list-search` | 기록함 · 검색 | SCR-03 · SCR-07 | F4 | 시간순 카드 피드 · 확인 필요 묶음 · 검색 결과 · 빈 상태 |
| `03-photo-register` | 사진으로 방문 등록 | SCR-04 | F1 | 장소 후보 고르기 · 위치 기반 매칭 · 직접 찾기 |
| `04-visit-detail-edit` | 방문 상세 · 고치기·지우기 · 한 줄 평가 | SCR-05 | F1 · F4 · F6① | 상세 레이아웃 · 편집 모드 · 삭제 확인 · 3단계 평가 칩 |
| `05-receipt-ocr` | 영수증 촬영 · 메뉴 추출 | SCR-06 | F2 | 영수증 스캔 · 인식 결과 표 · 신뢰도 낮은 줄 표시 |
| `06-place-detail-share` | 식당 상세 · 보여주기 | SCR-08 | F10 | 장소별 이력 · 공유 카드 이미지 · 공유 시트 |
| `07-settings-account` | 설정 · 로그인·회원가입 | SCR-09 · SCR-13 | F11 | 데이터 내보내기·전체 삭제 · 소셜 로그인 · 기록 옮기기 |
| `08-map` | 미식 지도 | SCR-10 | F7 | 방문 핀 지도 · 핀 크기 차등 · 핀 탭 미리보기 |
| `09-revisit-notification` | 재방문 알림 | SCR-11 | F5 · F6② | 잠금화면 푸시 · 알림 액션 버튼 |
| `10-nearby` | 근처에서 가본 곳 | SCR-12 | F9 | 거리순 목록 · 위치 권한 대체 상태 |

## 정리 기록

`01-onboarding-scan` 7장 · `02-record-list-search` 6장 · `03-photo-register` 3장 · `04-visit-detail-edit` 4장 · `05-receipt-ocr` 6장 · `06-place-detail-share` 5장 · `07-settings-account` 3장 · `08-map` 4장 · `09-revisit-notification` 3장 · `10-nearby` 3장

| 기능 폴더 | 파일 (raw/ 와 같은 이름) | 앱 | 화면 |
|---|---|---|---|
| `01-onboarding-scan` | 005-compose-location-permission.png | compose | location-permission |
| `01-onboarding-scan` | 008-daldabang-permission.png | daldabang | permission |
| `01-onboarding-scan` | 009-thebenti-permission.png | thebenti | permission |
| `01-onboarding-scan` | 010-passorder-onboarding.png | passorder | onboarding |
| `01-onboarding-scan` | 018-momo-receipt-scan.png | momo | receipt-scan |
| `01-onboarding-scan` | 024-momo-photo-picker.png | momo | photo-picker |
| `01-onboarding-scan` | 025-momo-scan-processing.png | momo | scan-processing |
| `02-record-list-search` | 004-catchtable-search-list.jpg | catchtable | search-list |
| `02-record-list-search` | 012-passorder-empty.png | passorder | empty |
| `02-record-list-search` | 013-repov-timeline.png | repov | timeline |
| `02-record-list-search` | 020-walkon-timeline.png | walkon | timeline |
| `02-record-list-search` | 022-passorder-order-history.png | passorder | order-history |
| `02-record-list-search` | 037-laited-record-search.png | laited | record-search |
| `03-photo-register` | 029-kakaogolf-origin-search.png | kakaogolf | origin-search |
| `03-photo-register` | 030-drdiary-nearby-list.png | drdiary | nearby-list |
| `03-photo-register` | 031-baemin-address-search.png | baemin | address-search |
| `04-visit-detail-edit` | 011-passorder-review-sheet.png | passorder | review-sheet |
| `04-visit-detail-edit` | 019-bottlenote-review.png | bottlenote | review |
| `04-visit-detail-edit` | 023-passorder-review-chips.png | passorder | review-chips |
| `04-visit-detail-edit` | 028-mouimi-delete-confirm.png | mouimi | delete-confirm |
| `05-receipt-ocr` | 007-payhere-capture-guide.png | payhere | capture-guide |
| `05-receipt-ocr` | 014-sato-receipt-capture.png | sato | receipt-capture |
| `05-receipt-ocr` | 018-momo-receipt-scan.png | momo | receipt-scan |
| `05-receipt-ocr` | 025-momo-scan-processing.png | momo | scan-processing |
| `05-receipt-ocr` | 026-momo-scan-result.png | momo | scan-result |
| `05-receipt-ocr` | 038-payhere-ocr-table.png | payhere | ocr-table |
| `06-place-detail-share` | 001-naver-place-detail.png | naver | place-detail |
| `06-place-detail-share` | 002-kakaomap-place-detail.png | kakaomap | place-detail |
| `06-place-detail-share` | 003-catchtable-restaurant-detail.png | catchtable | restaurant-detail |
| `06-place-detail-share` | 004-catchtable-search-list.jpg | catchtable | search-list |
| `06-place-detail-share` | 027-repov-share-card.png | repov | share-card |
| `07-settings-account` | 015-seukku-login-sheet.png | seukku | login-sheet |
| `07-settings-account` | 016-clody-login.png | clody | login |
| `07-settings-account` | 017-atflee-export.png | atflee | export |
| `08-map` | 001-naver-place-detail.png | naver | place-detail |
| `08-map` | 032-oilnow-map-pins.png | oilnow | map-pins |
| `08-map` | 033-thebenti-store-map.png | thebenti | store-map |
| `08-map` | 034-walkon-map-card.png | walkon | map-card |
| `09-revisit-notification` | 011-passorder-review-sheet.png | passorder | review-sheet |
| `09-revisit-notification` | 035-shucle-arrival-push.png | shucle | arrival-push |
| `09-revisit-notification` | 036-ssukssuk-live-permission.png | ssukssuk | live-permission |
| `10-nearby` | 005-compose-location-permission.png | compose | location-permission |
| `10-nearby` | 006-compose-store-list.png | compose | store-list |
| `10-nearby` | 021-megacoffee-recent-order.png | megacoffee | recent-order |

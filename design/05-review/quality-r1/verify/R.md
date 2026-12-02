# quality-r1 수정 검증 — 묶음 R (register-confirm · receipt)

- 검수일 2026-11-08 · 캡처 해시 sha256:2d3239d2…cf02d (design/04-build/captures/index.json)
- 확인한 캡처: 36장 (화면×상태×겹침 18칸 × 390 · 360). 한 장씩 직접 열어 봄
- 측정 증거: design/05-review/quality-r1/verify/evidence/ (vr-receipt-total · vr-unmatched-toast)
- 기계용 같은 내용: R.json

## 1. 수정 확인 (뿌리 23건)

| 판정 | 건수 | 뿌리 |
|---|---|---|
| fixed | 14 | Q-002 · Q-017 · Q-018 · Q-025 · Q-026 · Q-027 · Q-030 · Q-032 · Q-033 · Q-036 · Q-038 · Q-039 · Q-067 · Q-068 |
| partial | 5 | Q-001 · Q-011 · Q-028 · Q-035 · Q-069 |
| not-fixed | 1 | Q-029 (영수증 고지 「보내요」 고아 줄) |
| regressed | 0 | — |
| later (확인만 · 그대로 남음) | 3 | Q-103 · Q-104 (390 에서도 두 줄로 늘어남) · Q-105 |
| 다른 묶음 판정 | 3 | Q-004 · Q-040 · Q-093 |

partial 내용
- **Q-001** 방문 id 로 열면 그 방문의 사진·일시는 나오지만, 위치와 후보는 여전히 고정 예시(삼청동 · 3곳)다 (mocks/handlers.ts candidatesBody)
- **Q-011** 코드상 고른 사진을 썸네일·읽는 중에 쓰지만, 캡처는 사진 없이 열려 그림으로만 찍혔다. 크게 보기 · 「그만두기」 없음
- **Q-028** 후보 행 뼈대는 맞췄으나, 로딩 중 사진 자리가 그릇 아이콘이고 원장 칸·질문 제목이 없다
- **Q-035** 「영수증 없이 계속하기」 — 어디로 가는지는 아직 말하지 않는다
- **Q-069** 「다른 사진 고르기」가 생겼지만 소제목처럼 보인다 (VR-003)

## 2. 새 이슈 (11건 — Major 2 · Minor 5 · Polish 4)

| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| VR-001 | register-confirm.default.left-unmatched-toast | both | ux | Major | pyramid-3 · law:피츠의 법칙 · usability:행동유도성 | 결과 토스트가 unmatched 방문 상세의 주 행동 「식당 정하기」 위쪽 24 를 덮어 글자가 잘린다 (390 토스트 y676~744 · 버튼 y720~772 / 360 y632~700 · y676~728) — 측정: verify/evidence/vr-unmatched-toast--…@mobile--audit.json · @mobile-min | 토스트 아래 끝을 실제 하단 바 윗변 위로 (2단 바 포함). VB-002 와 같은 원인일 수 있음 | prototype-builder | 아니오 |
| VR-002 | receipt.result.replace-confirm · result-for-visit.replace-confirm | both | writing | Major | writing:원칙8 · usability:예측가능성 · usability:사전방지성 | 제목은 「…바꿀까요?」인데 주 버튼(먹색)이 「더하기」 — 큰 버튼을 누르면 물은 것과 반대가 일어나 메뉴가 중복된다. 버튼 이름이 한 낱말이고 어느 방문인지 창에 없다 | 제목을 「을지면옥 8월 19일에 이미 메뉴가 있어요」로, 버튼은 「기존 메뉴에 더하기」 · 「영수증 내용으로 바꾸기」 · 「취소」 | ux-writer | 예 (content.json) |
| VR-003 | receipt.result · result-for-visit · result-row-edit | both | ux | Minor | usability:행동유도성 · ui-detail:H · law:유사의 법칙 | 「다른 사진 고르기」가 배경 투명(대비 1:1) · 여백 0 ghost 라 소제목처럼 보인다 — 측정: vr-receipt-total@mobile | 하단 바 2단 보조 버튼으로, 또는 외곽선 · 아이콘 | prototype-builder | 아니오 |
| VR-004 | receipt.result | both | writing | Minor | writing:원칙8 · usability:예측가능성 | 「이 방문에 붙이기」를 누르면 「어느 방문에 붙일까요」 시트가 뜬다. 위 「을지면옥 · 8월 19일 ›」 줄에 붙일 곳이라는 라벨 없음 | 홈 진입은 「붙일 방문 고르기」, 위 줄에 라벨 「붙일 방문」 | ux-writer · prototype-builder | 예 |
| VR-005 | receipt.result.visit-picker | both | flow | Minor | usability:일반화 가능성 · writing:원칙8 | 시트가 「장소를 못 찾음」 방문 · 새 식당 빈 방문에 영수증을 붙이게 하는데, 방문 상세 unmatched 는 「식당을 정하면 영수증을 더할 수 있어요」라며 막는다 | 규칙 하나로 맞춘다 | structure-builder · ux-writer | 예 |
| VR-006 | receipt.result.visit-picker | both | ux | Minor | usability:행동유도성 · usability:일반화 가능성 | 방문 줄에 › 없음(등록 확인 행은 Q-036 으로 생김) · 닫기 없음 · 「+ 새 방문 만들기」 여백 0 (눈대중) | › · 닫기(×) · 같은 줄 모양 | prototype-builder | 아니오 |
| VR-007 | register-confirm.find-place-empty | both | writing | Minor | writing:원칙8 · usability:정확성 · ui-detail:G | 「고르지 않고 나가면 식당을 정하지 못한 방문으로 남아요」가 방문 id 진입(나가도 아무것도 안 생김)에도 나오고, 결과 있는 find-place 에는 없다. 360 에서 「식당을 / 정하지 못한」 꺾임 | 새 사진 진입에서만 · 짧게 | prototype-builder · ux-writer | 예 |
| VR-008 | receipt.result-for-visit.receipt-attached-toast | both | ux | Polish | usability:변화제시성 | 토스트가 방금 바뀐 메뉴 표를 덮는다 (360 첫 줄부터) | 표가 보이게 스크롤 · 토스트 높이 축소 | prototype-builder | 아니오 |
| VR-009 | receipt.result-row-edit | both | writing | Polish | writing:원칙6 · llm-inferred | 안내가 결과 화면과 한 단어만 다르고 고치기를 끝내는 단추가 없다 | 끝내는 법 안내 또는 「완료」 | ux-writer · prototype-builder | 예 |
| VR-010 | register-confirm.empty · no-candidates · find-place-empty | both | graphic | Polish | usability:이해가능성 · llm-inferred | 새 수첩+돋보기 그림이 위치 없음 · 후보 0곳 · 결과 없음에 똑같이 쓰인다 | 위치 없음에는 위치 핀 그림 | graphic · prototype-builder | 아니오 |
| VR-011 | receipt.error · receipt.loading | both | graphic | Polish | ui-detail:M · llm-inferred | 오류 그림에 인주 빨강 강조 없음 · 읽는 중 그림 바닥선이 그림자보다 넓음 (눈대중) | 빨강 한 점 · 바닥선 정리 | graphic | 아니오 |

## 3. 최종 점수 (두 크기 중 더 나쁜 쪽)

| 화면.상태 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 |
|---|---|---|---|---|---|---|
| register-confirm.default | 4 | 4 | 4 | 4 | 5 | 5 |
| register-confirm.default.place-set-toast | 5 | 5 | 4 | 5 | 5 | 5 |
| register-confirm.default.left-unmatched-toast | 3 | 4 | 4 | 4 | 3 | 5 |
| register-confirm.loading | 4 | 5 | 4 | 4 | 4 | 5 |
| register-confirm.empty | 5 | 5 | 5 | 4 | 5 | 5 |
| register-confirm.no-candidates | 5 | 5 | 5 | 4 | 5 | 5 |
| register-confirm.find-place | 5 | 4 | 4 | 4 | 5 | 5 |
| register-confirm.find-place-empty | 4 | 4 | 4 | 5 | 4 | 4 |
| receipt.default | 4 | 4 | 4 | 5 | 5 | 5 |
| receipt.loading | 4 | 5 | 4 | 4 | 4 | 5 |
| receipt.result | 4 | 5 | 4 | 4 | 4 | 4 |
| receipt.result.visit-picker | 4 | 5 | 5 | 4 | 4 | 4 |
| receipt.result.replace-confirm | 4 | 4 | 5 | 4 | 3 | 3 |
| receipt.result-for-visit | 4 | 5 | 4 | 4 | 4 | 4 |
| receipt.result-for-visit.replace-confirm | 4 | 4 | 5 | 4 | 3 | 3 |
| receipt.result-for-visit.receipt-attached-toast | 5 | 5 | 4 | 5 | 4 | 5 |
| receipt.result-row-edit | 4 | 5 | 4 | 4 | 4 | 4 |
| receipt.error | 5 | 5 | 4 | 5 | 5 | 4 |

4점 미만: left-unmatched-toast (위계 · 사용성 3 — VR-001), replace-confirm 두 칸 (사용성 · 라이팅 3 — VR-002).

## 4. 새 그림 확인 (public/assets/2d-graphic/illustrations/)

- search-empty-magnifier-blank-note.svg — 식당 찾기 결과 없음: 뜻 · 크기 · 자리 · 선 스타일 맞음. 위치 없음 · 후보 0곳에도 같이 쓰여 상태 구분이 약함 (VR-010)
- receipt-loading-scan-line.svg — 읽는 중: 뜻 맞음, default 와 구분됨. 바닥선이 그림자보다 넓음 (VR-011)
- receipt-error-crumpled-receipt.svg — 오류: 뜻 맞음, 정상 화면과 구분됨. 인주 빨강 강조 없음 (VR-011)
- receipt-a.svg — default · 결과 썸네일 대체: 그대로 사용, 품질 문제 없음

## 참고 (지적 아님)
- 캡처의 회색 눌림 면(left-unmatched-toast 뒤로 가기 단추 · result.replace-confirm 「취소」 · visit-picker 「새 방문 만들기」)은 캡처 직전 누른 자리의 마우스 올림 상태로 보여 지적하지 않았다.
- 토스트와 하단 바 사이로 비치는 「2026년 5월」 · 도장은 방문 상세 아래 내용이 스크롤 흐림으로 보이는 것이다.

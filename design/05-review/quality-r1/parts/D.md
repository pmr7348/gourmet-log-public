# 품질 보강 검수 quality-r1 — 묶음 D (map · revisit-notification · nearby)

- 검수일 2026-11-07 · 기준 캡처 `design/04-build/captures/index.json` (코드 해시 sha256:7c899581ecab…)
- 지원 폭: 모바일 360~390 · 점수 없음 (출시 수준 디테일 찾기)
- 수치 지적의 증거: `design/05-review/quality-r1/evidence/` (measure 결과 복사본). 측정하지 않은 수치는 쓰지 않거나 「눈대중」으로 표시
- 이전 검수(history r1~r5 · web-r1) 대조: 이 묶음의 지난 지적 rv-11 · rv-20 · rv-22 · rv-25 · rv-10(map.error 줄바꿈)은 모두 고쳐진 채 유지됨 — 재발 0

## 요약
- 지적 46건 — Critical 0 · Major 4 · Minor 26 · Polish 16
- area 별 — ux 13 · writing 9 · visual 12 · graphic 10 · responsive 2

## 확인 목록 (화면×상태×크기)

| 화면.상태(.겹침) | 크기 | 결과 | 지적 id |
|---|---|---|---|
| map.default | mobile (390×844) | 이슈 있음 | D-001, D-002, D-003, D-004, D-005, D-006 |
| map.default | mobile-min (360×800) | 이슈 있음 | D-001, D-002, D-003, D-004, D-005, D-006 |
| map.default.pin-sheet | mobile (390×844) | 이슈 있음 | D-007, D-008, D-009 |
| map.default.pin-sheet | mobile-min (360×800) | 이슈 있음 | D-007, D-008, D-009 |
| map.loading | mobile (390×844) | 이슈 있음 | D-010 |
| map.loading | mobile-min (360×800) | 이슈 있음 | D-010 |
| map.empty | mobile (390×844) | 이슈 있음 | D-011, D-012, D-013 |
| map.empty | mobile-min (360×800) | 이슈 있음 | D-011, D-012, D-013 |
| map.error | mobile (390×844) | 이슈 있음 | D-014, D-015, D-016, D-017, D-018 |
| map.error | mobile-min (360×800) | 이슈 있음 | D-014, D-015, D-016, D-017, D-018 |
| revisit-notification.default | mobile (390×844) | 이슈 있음 | D-019, D-020, D-021 |
| revisit-notification.default | mobile-min (360×800) | 이슈 있음 | D-019, D-020, D-021 |
| revisit-notification.default.notification-actions | mobile (390×844) | 이슈 있음 | D-022, D-023, D-024 |
| revisit-notification.default.notification-actions | mobile-min (360×800) | 이슈 있음 | D-022, D-023, D-024 |
| revisit-notification.rated | mobile (390×844) | 이슈 있음 | D-025, D-026 |
| revisit-notification.rated | mobile-min (360×800) | 이슈 있음 | D-025, D-026 |
| nearby.default | mobile (390×844) | 이슈 있음 | D-027, D-028, D-029, D-030, D-031, D-032, D-033 |
| nearby.default | mobile-min (360×800) | 이슈 있음 | D-027, D-028, D-029, D-030, D-031, D-032, D-033 |
| nearby.ask-location | mobile (390×844) | 이슈 있음 | D-034, D-035, D-036 |
| nearby.ask-location | mobile-min (360×800) | 이슈 있음 | D-034, D-035, D-036 |
| nearby.loading | mobile (390×844) | 이슈 있음 | D-037 |
| nearby.loading | mobile-min (360×800) | 이슈 있음 | D-037 |
| nearby.empty | mobile (390×844) | 이슈 있음 | D-038, D-039, D-040, D-041 |
| nearby.empty | mobile-min (360×800) | 이슈 있음 | D-038, D-039, D-040, D-041 |
| nearby.no-location | mobile (390×844) | 이슈 있음 | D-042, D-044 |
| nearby.no-location | mobile-min (360×800) | 이슈 있음 | D-042, D-043, D-044 |
| nearby.no-places | mobile (390×844) | 이슈 있음 | D-045, D-046 |
| nearby.no-places | mobile-min (360×800) | 이슈 있음 | D-045, D-046 |

## 지적 전체

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-001 | map.default | both | ux | Major | usability:반응성 · usability:행동유도성 · pyramid-1 | 오른쪽 아래 현재 위치 버튼(48×48 — 측정: design/05-review/quality-r1/evidence/qd-pins--map--default@mobile-min--audit.json)이 눌리는 버튼 모양인데 누를 때 하는 일이 없다 (src/screens/map/index.tsx 의 current-location-button 에 onClick 없음). 지도 위에 내 위치 점도 없어서 버튼을 눌러도 아무 변화가 없다 | 누르면 지도를 내 위치로 옮기고 내 위치 점(먹 점 + 옅은 원)을 보이게 한다. 위치 권한이 없으면 nearby 와 같은 권한 안내로 보낸다. 당장 못 하면 버튼을 빼서 죽은 버튼을 남기지 않는다 | prototype-builder | - |
| D-002 | map.default | both | ux | Minor | usability:이해가능성 · law:작업 기억 · llm-inferred | 핀 7개에 방문 수 숫자만 있고 식당 이름이 없다. 어느 핀이 어느 식당인지 알려면 하나씩 눌러 시트를 열어 봐야 한다 | 방문이 많은 핀(2회 이상)이나 고른 핀 위에 상호 말풍선(t3Bold · 종이 면 · 최대 6자 말줄임)을 붙이거나, 지도를 확대하면 이름이 나오게 한다 | rules-builder | visual-spec.json |
| D-003 | map.default | both | visual | Minor | law:유사의 법칙 · prd | 「2」 핀과 「3」 핀의 지름이 똑같다 (PinMarker 가 2~3회를 같은 x8 로 묶음). 프로젝트 원칙 SCR-10 「핀 크기 = 방문 수 — 크기 차이 하나로만 구별」(design/rules/ux-principles.project.md)과 달리 크기로는 2회와 3회를 가를 수 없다 | 크기 단계를 1 · 2 · 3 · 4회 이상 네 단계로 나누거나, 단계를 묶는다면 핀 안 숫자를 크기와 함께 보는 것으로 원칙을 고친다 | rules-builder | visual-spec.json |
| D-004 | map.default | both | visual | Polish | usability:일관성 · law:유사의 법칙 | 뒤로 버튼 · 현재 위치 버튼의 면이 지도 바탕과 거의 같은 종이색이다 (면↔바탕 대비 1.09:1 · 1.06:1 — 측정: design/05-review/quality-r1/evidence/qd-pins--map--default@mobile-min--audit.json). 그림자로만 떠 보이고, 바로 옆 제목 알약(흰 면)과 면 색이 다르다 | 지도 위 떠 있는 조작(뒤로 · 제목 · 현재 위치)을 모두 같은 bg.layerFloating 흰 면 + s2 그림자로 맞춘다 | prototype-builder | visual-spec.json |
| D-005 | map.default | both | graphic | Major | prd · usability:이해가능성 · pyramid-2 | 지도가 길 이름 · 동네 이름 · 역 같은 기준점이 하나도 없는 일러스트 타일(map-tile-a.svg, design-rules 10-1 「목업」)이다. 핀이 실제로 어느 동네에 있는지 알 수 없고 확대 · 이동도 안 된다. PRD SCR-10 의 「미식 지도」로 출시하기엔 지도 구실을 못 한다 | 출시 판에서는 실제 지도 SDK(카카오맵 · 네이버 지도) 타일 위에 같은 PinMarker 를 얹는다. 웹 단계에서 SDK 를 못 쓰면 최소한 동네 이름 · 큰길 이름이 적힌 정적 타일로 바꾸고 design-rules 10-1 의 「목업」 표시를 출시 기준으로 고친다 | rules-builder | design-rules.md |
| D-006 | map.default | both | graphic | Polish | law:공통 영역의 법칙 · llm-inferred | 「3」 핀 둘레의 연분홍 사각 구역이 무엇인지 설명이 없다. 고른 구역이나 인기 구역처럼 보인다 | 뜻이 없으면 지도 타일에서 지우고, 뜻이 있으면(공원 등) 지도 기호답게 다른 색 · 이름을 단다 | graphic | - |
| D-007 | map.default.pin-sheet | both | writing | Minor | writing:원칙8 · usability:이해가능성 | 시트 방문 행 날짜가 「19 / 수」뿐이다. 기록함과 달리 시트에는 달 머리가 없어서 몇 월 · 몇 년의 방문인지 알 수 없다 | 시트에서는 「11월 19일 수」처럼 달까지 쓰거나 행 위에 「마지막 방문 · 2026년 11월」 한 줄을 둔다 | prototype-builder | content.json |
| D-008 | map.default.pin-sheet | both | visual | Minor | law:오컴의 면도날 · prd | 시트 머리 「3번 방문」과 방문 행의 인주 도장 「3번째」가 같은 숫자 3을 두 번 강조한다. design-rules 155 「같은 정보를 도장과 글자로 두 번 강조하지 않는다」에 어긋난다 | 시트 머리는 「3번 방문」 글자만 두고 행의 도장은 빼거나, 행에는 도장만 두고 머리 줄을 「마지막 방문」 같은 다른 정보로 바꾼다 | prototype-builder | - |
| D-009 | map.default.pin-sheet | both | ux | Polish | usability:행동유도성 · usability:예측가능성 | 시트 안에서 방문 행(→ 방문 상세)과 「식당 상세 보기」 버튼(→ 식당 상세)이 서로 다른 곳으로 가는데, 방문 행에는 눌린다는 표시(›)가 없다 | 방문 행 오른쪽 끝에 › 를 달거나, 행 탭을 막고 버튼 하나로 모은다 | prototype-builder | - |
| D-010 | map.loading | both | visual | Polish | usability:반응성 · llm-inferred | 빈 종이 면 한가운데 회전 원과 「지도를 그리고 있어요」만 있다. 다 그린 뒤 지도로 바뀌는 순간 화면 전체가 갑자기 달라진다 | 지도 타일을 흐리게(투명도) 먼저 깔고 그 위에 회전 원을 둬서, 그리는 중인 지도가 보이게 한다 | prototype-builder | - |
| D-011 | map.empty | both | ux | Minor | usability:일관성 · usability:예측가능성 | default · loading 에는 「미식 지도」 제목이 떠 있는데 empty 는 위에 뒤로 화살표만 있다. 어느 화면에 들어왔는지 제목이 없다 | empty · error 의 위쪽 줄에도 「미식 지도」 제목을 둔다 (TopBar title) | prototype-builder | content.json |
| D-012 | map.empty | both | writing | Minor | writing:원칙3 · writing:원칙1 | 본문 「식당을 정한 방문이 생기면 핀으로 보여요」의 「식당을 정한 방문」은 앱 안에서만 쓰는 말이다. 버튼 「기록함으로 가기」도 기록함에서 무엇을 하면 되는지 말하지 않는다 | 본문을 「방문 기록에 식당을 정하면 지도에 핀이 꽂혀요」처럼 사용자의 일로 쓴다. 정할 방문이 있으면 버튼을 「식당 정하러 가기」로 하고, 없으면 「첫 기록 올리기」로 한다 | ux-writer | content.json |
| D-013 | map.empty | both | graphic | Minor | usability:이해가능성 · law:유사의 법칙 | 빈 지도에 위치 없음 그림(no-location-a.svg — 지도 + 핀 + 회색 ✕)을 쓴다. 같은 그림이 map.error · nearby.ask-location · nearby.empty 에도 나와 뜻이 네 가지다. ✕ 때문에 「위치를 못 찾음」처럼 읽힌다 | graphic-add: 빈 지도 전용 2D 선 일러스트 — 펼친 지도 위에 점선 핀 자리 하나가 비어 있고 작은 그릇 핀이 꽂히려는 모습(먹선 + 인주 포인트 한 곳, A 체계). ✕ 는 쓰지 않는다 | graphic | visual-spec.json |
| D-014 | map.error | both | ux | Minor | usability:일관성 · usability:예측가능성 | error 도 위쪽 줄에 뒤로 화살표만 있고 「미식 지도」 제목이 없다 (D-011 과 같은 문제) | TopBar 에 「미식 지도」 제목을 둔다 | prototype-builder | content.json |
| D-015 | map.error | both | graphic | Minor | usability:이해가능성 · law:유사의 법칙 | 오류에도 빈 화면 · 위치 요청과 같은 그림(no-location-a.svg)을 쓴다. 「불러오지 못함」인지 「식당 없음」인지 그림으로 구분되지 않는다 | graphic-add: 오류 전용 2D 선 일러스트 — 반쯤 접힌 지도 끝이 찢겨 있거나 지도 위에 끊긴 점선 신호 표시(먹선, 인주는 쓰지 않음 — 독촉 색 금지). 다른 화면 오류 그림과 한 벌로 만든다 | graphic | visual-spec.json |
| D-016 | map.error | both | visual | Minor | ui-detail:D · ui-detail:M · usability:일관성 | 그림은 가운데 정렬인데 오류 문구는 왼쪽 정렬 전폭 회색 상자다. 내용이 화면 위쪽에 몰리고 그 아래는 화면 절반 넘게 비어 있다. 같은 화면 empty(가운데 세로 정렬, 하단 줄 위 구분선 없음)와 짜임새가 다르고 하단 버튼 위에만 구분선이 있다 | empty 와 같은 EmptyState 짜임새(가운데 세로 정렬 · 제목 「지도를 불러오지 못했어요」 + 본문 한 줄)로 맞추고 하단 구분선 유무를 통일한다 | prototype-builder | - |
| D-017 | map.error | both | writing | Minor | writing:원칙8 · usability:오류회복성 | 「지도를 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요」는 원인을 짐작할 단서(인터넷 연결 등)도, 다시 해도 안 될 때 갈 길(기록함에서 보기)도 주지 않는다. 버튼 「다시 시도」와 본문이 같은 말을 되풀이한다 | 제목 「지도를 불러오지 못했어요」 + 본문 「인터넷 연결을 확인하고 다시 해 주세요. 기록은 기록함에서 그대로 볼 수 있어요」. 버튼은 「다시 불러오기」 | ux-writer | content.json |
| D-018 | map.error | both | responsive | Polish | ui-detail:G | 390 에서는 둘째 줄에 「주세요」 한 낱말만 남고, 360 에서는 「다시 / 시도해 주세요」로 구가 갈린다. 상자 오른쪽 안쪽 여백이 왼쪽보다 넓어 보인다 (눈대중) | D-017 처럼 문장을 둘로 나눠 줄마다 한 문장이 되게 하거나 가운데 정렬로 바꾼다 | ux-writer | content.json |
| D-019 | revisit-notification.default | both | ux | Minor | usability:행동유도성 · prd · law:선택적 주의 | PRD SCR-11 의 핵심인 평가 3종이 접힌 상태에서는 보이지 않는다. 오른쪽 위 작은 ⌄ 를 눌러야 나온다는 단서가 없다. 「목업 예시예요」 안내도 펼친 뒤에만 나와서, 접힌 화면만 보면 실제 알림인지 예시인지 알 수 없다 | 카드 아래에 「길게 누르거나 ⌄ 를 눌러 바로 평가해요」 같은 곁글을 두고, 목업 안내(mock-note)를 접힌 상태에도 같은 자리에 보인다 | ux-writer | content.json · design-rules.md |
| D-020 | revisit-notification.default | both | visual | Polish | ui-detail:A · llm-inferred | 큰 「3 번째」가 김 가루 · 깨가 많은 밝고 어지러운 부분 위에 얹혀 있다. 아래쪽 스크림이 이 높이까지 짙게 닿지 않아 숫자 둘레가 지저분해 보인다 (눈대중 — 사진 위 글자 대비는 measure 로 잴 수 없음) | 스크림을 「n번째」 줄 위까지 올리거나 그라데이션 시작점을 높인다 (10-4 와 같은 기준) | prototype-builder | - |
| D-021 | revisit-notification.default | both | ux | Polish | law:제이콥의 법칙 | 알림 머리 줄에 앱 이름 「먹었지」만 있고 실제 잠금화면 알림이 늘 보이는 받은 시각(「지금」 · 「5분 전」)이 없다 | 머리 줄 오른쪽 ⌄ 앞에 「지금」(t3Regular · 보조 먹색)을 넣는다 | ux-writer | content.json |
| D-022 | revisit-notification.default.notification-actions | both | visual | Minor | law:프래그난츠 법칙 · usability:일관성 | 펼친 뒤 접기 버튼(⌃)에 눌림 면이 그대로 남는다 (면 rgba(0,0,0,0.027) · 48×48 — 측정: design/05-review/quality-r1/evidence/qd-noti--revisit-notification--default--notification-actions@mobile--audit.json). 그래서 카드의 둥근 오른쪽 위 모서리에 각진 회색 네모가 붙어 보인다 | 누른 뒤 눌림 · 포커스 면이 남지 않게 하고(포인터 포커스는 :focus-visible 에서만), 버튼을 카드 모서리에서 안쪽 여백만큼 띄운다 | prototype-builder | - |
| D-023 | revisit-notification.default.notification-actions | both | visual | Polish | usability:일관성 · llm-inferred | 펼치면 사진 칸이 세로로 길어지면서 사진을 다시 잘라, 반찬 그릇 · 면 그릇 위치가 접힌 상태와 달라진다. 같은 사진이 튀어 보인다 | 사진 칸 비율을 고정하고 펼침은 카드 아래쪽(버튼 자리)만 늘린다 | prototype-builder | - |
| D-024 | revisit-notification.default.notification-actions | both | graphic | Polish | law:힉스의 법칙 · llm-inferred | 평가 버튼 「좋음 · 보통 · 별로」가 글자만 있는 같은 모양 버튼이다. 잠금화면에서 한눈에 고르기엔 구분 단서가 글자뿐이다 | 버튼마다 작은 선 아이콘(좋음 = 웃는 그릇 · 보통 = 그릇 · 별로 = 엎은 그릇 같은 A 체계 2D 아이콘)을 글자 앞에 붙인다. 색으로 좋고 나쁨을 가르지는 않는다 | graphic | visual-spec.json |
| D-025 | revisit-notification.rated | both | ux | Major | usability:변화제시성 · usability:오류회복성 · pyramid-4 · prd | 평가 뒤에 「평가를 남겼어요」 한 줄만 보이고 무엇을 골랐는지(좋음 · 보통 · 별로)가 없다. design-rules 154 「가능하면 고른 평가를 함께 보인다」 — 코드에는 제목 자리가 있으나 rated 목업 데이터에 rating 이 비어 있어 안 나온다. 잘못 누른 평가를 고치거나 방문 기록으로 갈 길도 없다 (목표 4단계 화면) | 「좋음으로 남겼어요」처럼 고른 값을 먼저 보이고, 곁에 조용한 링크 「바꾸기」 또는 「기록 보기」(→ visit-detail)를 둔다. msw rated 시나리오에 rating 값을 넣는다 | prototype-builder | content.json |
| D-026 | revisit-notification.rated | both | graphic | Polish | law:피크엔드 법칙 · llm-inferred | 완료 확인이 입력칸처럼 보이는 평평한 종이색 상자다. 평가를 끝낸 순간인데 끝났다는 표시(체크 · 도장)가 없다 | graphic-add: 상자 왼쪽에 작은 인주 도장형 체크(「평가 완료」 2D, SealStamp 축소판 — 화면 도장 수 2 이하 유지)를 둔다 | graphic | visual-spec.json |
| D-027 | nearby.default | both | ux | Minor | usability:일관성 · law:작업 기억 | 거리순 목록 행에는 방문 수가 없는데, 위치 없는 상태(no-location) 행에는 「n번 방문」이 있다. 같은 화면 같은 행인데 상태마다 정보가 다르다 (content.json 에 default.place-visits 키는 있지만 쓰지 않음) | default 행에도 「n번 방문 · 좋음」을 no-location 과 같은 줄 형식으로 넣는다 | prototype-builder | - |
| D-028 | nearby.default | both | visual | Minor | ui-detail:H · ui-detail:A | 평가 「좋음 · 보통」이 13px 굵은 먹색 맨 글자다 (측정: design/05-review/quality-r1/evidence/qd-row--nearby--default@mobile--audit.json). 지난 메뉴 줄 아래 본문 한 줄처럼 보여 평가라는 표시가 약하다. 평가 없는 행은 그 줄이 통째로 없어 행 높이가 들쭉날쭉하다 | 평가를 작은 Badge(neutral weak)나 「n번 방문 · 좋음」 한 줄로 묶어 정보 태그로 보이게 하고, 평가 없는 행은 「평가 없음」(보조 먹색)으로 줄 높이를 맞춘다 | rules-builder | visual-spec.json · design-rules.md |
| D-029 | nearby.default | both | visual | Minor | usability:일관성 · ui-detail:A | 「가까운 순이에요」 아래 구분선만 진한 먹색 선이다 (코드: border fg-neutral). 아래 행 사이 선과 no-location 상단 선은 옅은 선(stroke-neutral-muted)이고, 기록함의 이중 먹선 제목 줄과도 모양이 다르다 | 다른 상태와 같은 옅은 선으로 맞추거나, 먹선 제목 줄로 쓰려면 기록함과 같은 이중 먹선 규칙을 따른다 | prototype-builder | - |
| D-030 | nearby.default | both | graphic | Minor | usability:이해가능성 · prd | 사진 없는 식당(삼청수제비 · 하동관) 썸네일이 점선 테두리 + 그릇 아이콘이라 「사진을 올리는 빈 자리」나 임시 자산처럼 보인다. no-location 행도 같다. design-rules 10-3 「사진 없는 방문이 빈 칸으로 보이지 않게」의 뜻과 어긋난다 | 점선을 빼고 종이 면(bg.layerFloating) + 그릇 2D 일러스트(조금 크게, 먹선)로 바꾼다. 음식 분류별(면 · 국 · 고기) 그릇 일러스트 몇 벌을 두면 더 좋다 (graphic-add 아님 — 기존 자산 다듬기) | graphic | visual-spec.json |
| D-031 | nearby.default | both | ux | Minor | usability:변화제시성 · pyramid-2 | 「가까운 순이에요」만 있고 어디를 기준으로 잰 거리인지(지금 동네 · 잰 시각)가 없다. 거리가 맞는지 믿을 단서가 없다 | 「삼청동 근처 · 가까운 순」처럼 기준 위치를 보이고, 오래된 위치면 「방금 위치로 다시 찾기」를 곁에 둔다 | ux-writer | content.json |
| D-032 | nearby.default | both | ux | Polish | usability:행동유도성 | 행 전체가 식당 상세로 가는 버튼인데 눌린다는 표시(›)가 없다. 오른쪽 끝은 거리 숫자만 있다 | 거리 오른쪽에 작은 › 를 붙이거나 눌림 면 반응을 분명히 한다 | prototype-builder | - |
| D-033 | nearby.default | both | ux | Polish | ui-detail:M · usability:연결성 | 목록 6행 아래 화면의 약 4분의 1이 빈 채 끝난다 (눈대중). 더 멀리 있는 곳을 볼 길(지도)이 없다 | 목록 끝에 「더 먼 곳은 미식 지도에서 보기」 줄 링크를 둔다 | ux-writer | content.json · screens.json |
| D-034 | nearby.ask-location | both | writing | Minor | writing:원칙3 · pyramid-2 · usability:이해가능성 | 제목 없이 「지금 있는 곳 가까이의 가본 식당을 찾을게요」 한 줄뿐이다. 「가까이의」가 어색하고, 위치를 어디에 쓰는지 · 저장하는지 말하지 않아 권한을 허락할 근거가 약하다. 다른 빈 화면(제목 + 본문)과 짜임새도 다르다 | 제목 「근처에서 가본 식당을 찾아 드릴게요」 + 본문 「지금 위치는 거리 계산에만 쓰고 저장하지 않아요」 | ux-writer | content.json |
| D-035 | nearby.ask-location | both | graphic | Minor | usability:이해가능성 · law:유사의 법칙 | 위치 허용을 권하는 화면인데 그림에 회색 ✕ 가 있어 「위치 실패」처럼 읽힌다. 같은 그림이 지도 빈 화면 · 오류에도 쓰인다 (D-013) | graphic-add: 위치 요청 전용 2D 선 일러스트 — 내 위치 점 둘레로 퍼지는 동심원 안에 작은 그릇 핀 2~3개(먹선 + 인주 포인트 한 곳). ✕ 없음 | graphic | visual-spec.json |
| D-036 | nearby.ask-location | both | writing | Polish | writing:원칙8 · usability:예측가능성 | 「다음에」를 누르면 위치 없이 자주 간 곳 순 목록으로 가는데, 버튼 글자로는 화면이 닫히는지 · 무엇이 보이는지 알 수 없다 | 「위치 없이 자주 간 곳 보기」 | ux-writer | content.json |
| D-037 | nearby.loading | both | visual | Minor | ui-detail:E · prd | Skeleton 줄이 실제 행과 다르다 — 행 사이 구분선 · 오른쪽 거리 열이 없고 줄 높이도 실제 행보다 낮다. design-rules 147 「loading(Skeleton, 줄 구조 그대로)」과 어긋나, 다 불러오면 행이 아래로 밀린다 | PlaceRow 와 같은 높이 · 구분선 · 오른쪽 거리 자리 Skeleton 으로 맞춘다 | prototype-builder | - |
| D-038 | nearby.empty | both | writing | Minor | writing:원칙3 · ui-detail:I | 가장 가까운 식당 거리가 「2,400m」로 나온다. 1km 를 넘는 거리는 km 로 읽는 것이 보통이다 (content 키가 「{distance}m」로 고정) | 1,000m 이상은 「2.4km」로 쓴다. content 키를 「{distance}」로 바꾸고 단위는 포맷 함수가 붙이게 한다 | ux-writer | content.json |
| D-039 | nearby.empty | both | visual | Minor | ui-detail:A · ui-detail:D | 가운데 정렬 안내 「가까운 곳에는 가본 식당이 없어요」(t5Bold)보다 바로 아래 왼쪽 정렬 소제목 「가장 가까운 가본 식당」(t6Bold)이 더 크다. 정렬과 위계가 함께 뒤집혀 있고, 그림도 다른 빈 화면보다 작다 | 안내를 제목 크기(t6Bold)로, 소제목을 목록 머리 크기(t4Bold · 보조 먹색)로 내린다. 그림 크기는 EmptyState 와 맞춘다 | prototype-builder | - |
| D-040 | nearby.empty | both | writing | Minor | writing:원칙8 | 「가까운 곳」이 어디까지인지(반경) 말하지 않는다. 2.4km 식당이 「가깝지 않다」로 나뉜 기준을 알 수 없다 | 「1km 안에는 가본 식당이 없어요」처럼 기준을 숫자로 쓴다 | ux-writer | content.json |
| D-041 | nearby.empty | both | graphic | Minor | usability:이해가능성 · law:유사의 법칙 | 「근처엔 없음」 화면에 위치 없음 그림(✕ 있는 지도)을 쓴다. 위치는 잡혔는데 그림은 위치 실패를 말한다 | graphic-add: 근처 없음 전용 2D 선 일러스트 — 내 위치 점과 점선 반경 원은 비어 있고, 원 밖 멀리 그릇 핀 하나가 있는 모습(먹선 + 인주 핀 한 곳). 아래 「가장 가까운 가본 식당」 행과 이어지는 그림 | graphic | visual-spec.json |
| D-042 | nearby.no-location | both | ux | Major | law:피츠의 법칙 · usability:행동유도성 · usability:오류회복성 | 안내 상자 안 「위치 허용하기」 밑줄 링크가 높이 19 · 폭 89 (측정: design/05-review/quality-r1/evidence/qd-link--nearby--no-location@mobile-min--audit.json)로 손가락 터치 영역에 한참 못 미친다. 이 상태에서 위치를 다시 켜는 유일한 길이다 | 링크의 누르는 영역을 높이 x12(48) 이상으로 넓히거나, 상자 아래 전폭 neutralWeak 버튼 「위치 허용하기」로 바꾼다 | prototype-builder | - |
| D-043 | nearby.no-location | 360 | responsive | Polish | ui-detail:G | 360 에서 안내가 「…자주 간 / 곳부터 보여 드려요」로 「자주 간 곳」 구 한가운데서 줄이 바뀐다. 오른쪽 링크가 글 폭을 좁혀서다 (390 에서는 「곳부터 / 보여 드려요」) | 링크를 상자 아래 줄로 내려(D-042 와 함께) 안내 글이 상자 폭을 다 쓰게 한다 | prototype-builder | - |
| D-044 | nearby.no-location | both | writing | Polish | writing:원칙6 | 같은 행동을 ask-location 에서는 「위치 사용 허용」, no-location 에서는 「위치 허용하기」로 다르게 부른다 | 둘 다 「위치 허용하기」(또는 한쪽)로 맞춘다 | ux-writer | content.json |
| D-045 | nearby.no-places | both | writing | Minor | writing:원칙3 · writing:원칙5 · writing:원칙6 | 제목 「가본 식당이 아직 없어요」 뒤에 본문이 「식당을 정한 방문이 아직 없어요」로 같은 말을 되풀이한다. 「식당을 정한 방문」 · 「확인 필요 2건」은 앱 안에서만 쓰는 말이라, 버튼을 누르면 무엇을 하게 되는지 알기 어렵다 | 본문 「식당을 정하지 않은 방문이 2건 있어요. 식당을 정하면 여기에 보여요」 + 버튼 「식당 정하기」(1건일 때와 같은 말) | ux-writer | content.json |
| D-046 | nearby.no-places | both | graphic | Polish | usability:이해가능성 · llm-inferred | 그림(펼친 메뉴책 + 젓가락)이 「근처」 · 「위치」와 상관없는 기록함 빈 화면 그림이다. 젓가락이 책 테두리 밖으로 나와 바닥 그림자와 겹친다 | 기록함 빈 그림을 그대로 쓰려면 젓가락이 그림자와 겹치지 않게 다듬고, 이 화면용이면 D-041 근처 그림 한 벌에서 「핀 없음」 변형을 쓴다 | graphic | visual-spec.json |

## graphic-add 제안

- **D-013** map.empty — graphic-add: 빈 지도 전용 2D 선 일러스트 — 펼친 지도 위에 점선 핀 자리 하나가 비어 있고 작은 그릇 핀이 꽂히려는 모습(먹선 + 인주 포인트 한 곳, A 체계). ✕ 는 쓰지 않는다
- **D-015** map.error — graphic-add: 오류 전용 2D 선 일러스트 — 반쯤 접힌 지도 끝이 찢겨 있거나 지도 위에 끊긴 점선 신호 표시(먹선, 인주는 쓰지 않음 — 독촉 색 금지). 다른 화면 오류 그림과 한 벌로 만든다
- **D-026** revisit-notification.rated — graphic-add: 상자 왼쪽에 작은 인주 도장형 체크(「평가 완료」 2D, SealStamp 축소판 — 화면 도장 수 2 이하 유지)를 둔다
- **D-035** nearby.ask-location — graphic-add: 위치 요청 전용 2D 선 일러스트 — 내 위치 점 둘레로 퍼지는 동심원 안에 작은 그릇 핀 2~3개(먹선 + 인주 포인트 한 곳). ✕ 없음
- **D-041** nearby.empty — graphic-add: 근처 없음 전용 2D 선 일러스트 — 내 위치 점과 점선 반경 원은 비어 있고, 원 밖 멀리 그릇 핀 하나가 있는 모습(먹선 + 인주 핀 한 곳). 아래 「가장 가까운 가본 식당」 행과 이어지는 그림

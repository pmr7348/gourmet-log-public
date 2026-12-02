# map.error — 묶음 D 지적 (quality-r1)

- 캡처: `map--error@mobile.png` (390×844) · `map--error@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-014 | map.error | both | ux | Minor | usability:일관성 · usability:예측가능성 | error 도 위쪽 줄에 뒤로 화살표만 있고 「미식 지도」 제목이 없다 (D-011 과 같은 문제) | TopBar 에 「미식 지도」 제목을 둔다 | prototype-builder | content.json |
| D-015 | map.error | both | graphic | Minor | usability:이해가능성 · law:유사의 법칙 | 오류에도 빈 화면 · 위치 요청과 같은 그림(no-location-a.svg)을 쓴다. 「불러오지 못함」인지 「식당 없음」인지 그림으로 구분되지 않는다 | graphic-add: 오류 전용 2D 선 일러스트 — 반쯤 접힌 지도 끝이 찢겨 있거나 지도 위에 끊긴 점선 신호 표시(먹선, 인주는 쓰지 않음 — 독촉 색 금지). 다른 화면 오류 그림과 한 벌로 만든다 | graphic | visual-spec.json |
| D-016 | map.error | both | visual | Minor | ui-detail:D · ui-detail:M · usability:일관성 | 그림은 가운데 정렬인데 오류 문구는 왼쪽 정렬 전폭 회색 상자다. 내용이 화면 위쪽에 몰리고 그 아래는 화면 절반 넘게 비어 있다. 같은 화면 empty(가운데 세로 정렬, 하단 줄 위 구분선 없음)와 짜임새가 다르고 하단 버튼 위에만 구분선이 있다 | empty 와 같은 EmptyState 짜임새(가운데 세로 정렬 · 제목 「지도를 불러오지 못했어요」 + 본문 한 줄)로 맞추고 하단 구분선 유무를 통일한다 | prototype-builder | - |
| D-017 | map.error | both | writing | Minor | writing:원칙8 · usability:오류회복성 | 「지도를 불러오지 못했어요. 잠시 뒤 다시 시도해 주세요」는 원인을 짐작할 단서(인터넷 연결 등)도, 다시 해도 안 될 때 갈 길(기록함에서 보기)도 주지 않는다. 버튼 「다시 시도」와 본문이 같은 말을 되풀이한다 | 제목 「지도를 불러오지 못했어요」 + 본문 「인터넷 연결을 확인하고 다시 해 주세요. 기록은 기록함에서 그대로 볼 수 있어요」. 버튼은 「다시 불러오기」 | ux-writer | content.json |
| D-018 | map.error | both | responsive | Polish | ui-detail:G | 390 에서는 둘째 줄에 「주세요」 한 낱말만 남고, 360 에서는 「다시 / 시도해 주세요」로 구가 갈린다. 상자 오른쪽 안쪽 여백이 왼쪽보다 넓어 보인다 (눈대중) | D-017 처럼 문장을 둘로 나눠 줄마다 한 문장이 되게 하거나 가운데 정렬로 바꾼다 | ux-writer | content.json |

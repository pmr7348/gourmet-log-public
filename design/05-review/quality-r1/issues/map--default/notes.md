# map.default — 묶음 D 지적 (quality-r1)

- 캡처: `map--default@mobile.png` (390×844) · `map--default@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-001 | map.default | both | ux | Major | usability:반응성 · usability:행동유도성 · pyramid-1 | 오른쪽 아래 현재 위치 버튼(48×48 — 측정: design/05-review/quality-r1/evidence/qd-pins--map--default@mobile-min--audit.json)이 눌리는 버튼 모양인데 누를 때 하는 일이 없다 (src/screens/map/index.tsx 의 current-location-button 에 onClick 없음). 지도 위에 내 위치 점도 없어서 버튼을 눌러도 아무 변화가 없다 | 누르면 지도를 내 위치로 옮기고 내 위치 점(먹 점 + 옅은 원)을 보이게 한다. 위치 권한이 없으면 nearby 와 같은 권한 안내로 보낸다. 당장 못 하면 버튼을 빼서 죽은 버튼을 남기지 않는다 | prototype-builder | - |
| D-002 | map.default | both | ux | Minor | usability:이해가능성 · law:작업 기억 · llm-inferred | 핀 7개에 방문 수 숫자만 있고 식당 이름이 없다. 어느 핀이 어느 식당인지 알려면 하나씩 눌러 시트를 열어 봐야 한다 | 방문이 많은 핀(2회 이상)이나 고른 핀 위에 상호 말풍선(t3Bold · 종이 면 · 최대 6자 말줄임)을 붙이거나, 지도를 확대하면 이름이 나오게 한다 | rules-builder | visual-spec.json |
| D-003 | map.default | both | visual | Minor | law:유사의 법칙 · prd | 「2」 핀과 「3」 핀의 지름이 똑같다 (PinMarker 가 2~3회를 같은 x8 로 묶음). 프로젝트 원칙 SCR-10 「핀 크기 = 방문 수 — 크기 차이 하나로만 구별」(design/rules/ux-principles.project.md)과 달리 크기로는 2회와 3회를 가를 수 없다 | 크기 단계를 1 · 2 · 3 · 4회 이상 네 단계로 나누거나, 단계를 묶는다면 핀 안 숫자를 크기와 함께 보는 것으로 원칙을 고친다 | rules-builder | visual-spec.json |
| D-004 | map.default | both | visual | Polish | usability:일관성 · law:유사의 법칙 | 뒤로 버튼 · 현재 위치 버튼의 면이 지도 바탕과 거의 같은 종이색이다 (면↔바탕 대비 1.09:1 · 1.06:1 — 측정: design/05-review/quality-r1/evidence/qd-pins--map--default@mobile-min--audit.json). 그림자로만 떠 보이고, 바로 옆 제목 알약(흰 면)과 면 색이 다르다 | 지도 위 떠 있는 조작(뒤로 · 제목 · 현재 위치)을 모두 같은 bg.layerFloating 흰 면 + s2 그림자로 맞춘다 | prototype-builder | visual-spec.json |
| D-005 | map.default | both | graphic | Major | prd · usability:이해가능성 · pyramid-2 | 지도가 길 이름 · 동네 이름 · 역 같은 기준점이 하나도 없는 일러스트 타일(map-tile-a.svg, design-rules 10-1 「목업」)이다. 핀이 실제로 어느 동네에 있는지 알 수 없고 확대 · 이동도 안 된다. PRD SCR-10 의 「미식 지도」로 출시하기엔 지도 구실을 못 한다 | 출시 판에서는 실제 지도 SDK(카카오맵 · 네이버 지도) 타일 위에 같은 PinMarker 를 얹는다. 웹 단계에서 SDK 를 못 쓰면 최소한 동네 이름 · 큰길 이름이 적힌 정적 타일로 바꾸고 design-rules 10-1 의 「목업」 표시를 출시 기준으로 고친다 | rules-builder | design-rules.md |
| D-006 | map.default | both | graphic | Polish | law:공통 영역의 법칙 · llm-inferred | 「3」 핀 둘레의 연분홍 사각 구역이 무엇인지 설명이 없다. 고른 구역이나 인기 구역처럼 보인다 | 뜻이 없으면 지도 타일에서 지우고, 뜻이 있으면(공원 등) 지도 기호답게 다른 색 · 이름을 단다 | graphic | - |

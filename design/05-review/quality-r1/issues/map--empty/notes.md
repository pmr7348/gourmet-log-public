# map.empty — 묶음 D 지적 (quality-r1)

- 캡처: `map--empty@mobile.png` (390×844) · `map--empty@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-011 | map.empty | both | ux | Minor | usability:일관성 · usability:예측가능성 | default · loading 에는 「미식 지도」 제목이 떠 있는데 empty 는 위에 뒤로 화살표만 있다. 어느 화면에 들어왔는지 제목이 없다 | empty · error 의 위쪽 줄에도 「미식 지도」 제목을 둔다 (TopBar title) | prototype-builder | content.json |
| D-012 | map.empty | both | writing | Minor | writing:원칙3 · writing:원칙1 | 본문 「식당을 정한 방문이 생기면 핀으로 보여요」의 「식당을 정한 방문」은 앱 안에서만 쓰는 말이다. 버튼 「기록함으로 가기」도 기록함에서 무엇을 하면 되는지 말하지 않는다 | 본문을 「방문 기록에 식당을 정하면 지도에 핀이 꽂혀요」처럼 사용자의 일로 쓴다. 정할 방문이 있으면 버튼을 「식당 정하러 가기」로 하고, 없으면 「첫 기록 올리기」로 한다 | ux-writer | content.json |
| D-013 | map.empty | both | graphic | Minor | usability:이해가능성 · law:유사의 법칙 | 빈 지도에 위치 없음 그림(no-location-a.svg — 지도 + 핀 + 회색 ✕)을 쓴다. 같은 그림이 map.error · nearby.ask-location · nearby.empty 에도 나와 뜻이 네 가지다. ✕ 때문에 「위치를 못 찾음」처럼 읽힌다 | graphic-add: 빈 지도 전용 2D 선 일러스트 — 펼친 지도 위에 점선 핀 자리 하나가 비어 있고 작은 그릇 핀이 꽂히려는 모습(먹선 + 인주 포인트 한 곳, A 체계). ✕ 는 쓰지 않는다 | graphic | visual-spec.json |

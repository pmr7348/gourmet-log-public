# nearby.empty — 묶음 D 지적 (quality-r1)

- 캡처: `nearby--empty@mobile.png` (390×844) · `nearby--empty@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-038 | nearby.empty | both | writing | Minor | writing:원칙3 · ui-detail:I | 가장 가까운 식당 거리가 「2,400m」로 나온다. 1km 를 넘는 거리는 km 로 읽는 것이 보통이다 (content 키가 「{distance}m」로 고정) | 1,000m 이상은 「2.4km」로 쓴다. content 키를 「{distance}」로 바꾸고 단위는 포맷 함수가 붙이게 한다 | ux-writer | content.json |
| D-039 | nearby.empty | both | visual | Minor | ui-detail:A · ui-detail:D | 가운데 정렬 안내 「가까운 곳에는 가본 식당이 없어요」(t5Bold)보다 바로 아래 왼쪽 정렬 소제목 「가장 가까운 가본 식당」(t6Bold)이 더 크다. 정렬과 위계가 함께 뒤집혀 있고, 그림도 다른 빈 화면보다 작다 | 안내를 제목 크기(t6Bold)로, 소제목을 목록 머리 크기(t4Bold · 보조 먹색)로 내린다. 그림 크기는 EmptyState 와 맞춘다 | prototype-builder | - |
| D-040 | nearby.empty | both | writing | Minor | writing:원칙8 | 「가까운 곳」이 어디까지인지(반경) 말하지 않는다. 2.4km 식당이 「가깝지 않다」로 나뉜 기준을 알 수 없다 | 「1km 안에는 가본 식당이 없어요」처럼 기준을 숫자로 쓴다 | ux-writer | content.json |
| D-041 | nearby.empty | both | graphic | Minor | usability:이해가능성 · law:유사의 법칙 | 「근처엔 없음」 화면에 위치 없음 그림(✕ 있는 지도)을 쓴다. 위치는 잡혔는데 그림은 위치 실패를 말한다 | graphic-add: 근처 없음 전용 2D 선 일러스트 — 내 위치 점과 점선 반경 원은 비어 있고, 원 밖 멀리 그릇 핀 하나가 있는 모습(먹선 + 인주 핀 한 곳). 아래 「가장 가까운 가본 식당」 행과 이어지는 그림 | graphic | visual-spec.json |

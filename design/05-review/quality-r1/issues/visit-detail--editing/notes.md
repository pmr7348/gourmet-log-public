# visit-detail--editing — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--editing@mobile.png · visit-detail--editing@mobile-min.png
- 표시본: visit-detail--editing@mobile--marked.png · visit-detail--editing@mobile-min--marked.png
- 이 화면에 표시한 이슈 4개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-037 | visit-detail.editing | both | ux | Major | usability:오류회복성 · prd · pyramid-2 | 고치기 화면의 메뉴 카드에 줄 지우기 단추가 없고, 코드상 「메뉴 추가」도 없다. 메뉴가 0줄인 방문은 메뉴 섹션 자체가 나오지 않는다(rows.length 조건). 영수증을 잘못 읽어 생긴 줄을 지우거나 빠진 메뉴를 손으로 더할 수 없다. | 카드마다 오른쪽 위 「지우기」(아이콘 + 라벨) · 목록 아래 「메뉴 더하기」를 둔다. 메뉴 0줄이어도 섹션과 「메뉴 더하기」를 보인다. | prototype-builder · ux-writer | content.json · screens.json |
| B-038 | visit-detail.editing | both | ux | Minor | law:포스텔의 법칙 · usability:사전방지성 · writing:원칙6 | 금액 칸이 「54000」·「15000」처럼 쉼표도 「원」도 없이 보여 읽기 화면의 「54,000원」과 꼴이 다르다. 합계 칸은 메뉴 줄과 따로 움직여 메뉴 합과 달라도 알려 주지 않는다. | 금액 칸에 천 단위 쉼표 표시 + 칸 끝 「원」 붙임. 합계 칸 아래에 「메뉴 합 54,000원」 보조 줄을 두고 다르면 알린다(또는 비워 두면 메뉴 합으로 채움). | prototype-builder · ux-writer | content.json |
| B-039 | visit-detail.editing | 360 | responsive | Minor | law:피츠의 법칙 · law:인지 부하 | 360에서 하단 바가 129px(화면 800의 16%) — 「저장」 52px + 「취소」 40px 두 버튼이 쌓여 입력 영역이 좁고 둘째 메뉴 카드의 수량·단가 칸이 바에 가린다. 「취소」는 상단 뒤로 가기와 같은 일을 하고 면 대비가 1.11:1 이라 흐리다 — 측정: design/05-review/quality-r1/evidence/B-039--visit-detail--editing@mobile-min--audit.json | 하단에는 「저장」 하나만 두고 취소는 상단 뒤로 가기(또는 앱바 왼쪽 「취소」 글자)로 맡긴다. | prototype-builder | screens.json |
| B-040 | visit-detail.editing | both | visual | Polish | usability:행동유도성 · llm-inferred | 날짜·시각 칸이 일반 글 입력칸과 같은 모양이라 누르면 달력·시계가 열린다는 신호(아이콘·꺾쇠)가 없다. | 칸 오른쪽에 달력·시계 아이콘(또는 아래 꺾쇠)을 둔다. | prototype-builder | 없음 |

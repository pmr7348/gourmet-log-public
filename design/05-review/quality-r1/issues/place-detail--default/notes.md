# place-detail.default — 묶음 C 이슈 (quality-r1)

캡처: place-detail--default@mobile--marked.png · place-detail--default@mobile-min--marked.png · place-detail--default@mobile-min.png · place-detail--default@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-027 | place-detail.default | both | writing | Minor | writing:원칙6 · writing:원칙3 | 공유 흐름의 버튼 이름이 셋이다 — 화면 주 행동 「보여주기」, 시트 「보내기」, 대체 화면 「이미지로 저장」. 「보여주기」는 무엇을 어디에 보여 주는지 알 수 없다 | 주 행동을 「한 장으로 공유하기」(공유 아이콘 유지)로, 시트 버튼을 「공유하기」로 맞춘다 | ux-writer | content.json |
| C-028 | place-detail.default | both | ux | Minor | usability:일반화 가능성 · llm-inferred | 식당 상세인데 식당 정보가 이름과 방문 수뿐이다. 검색 결과에서 보이던 「한식 · 냉면」 분류가 여기엔 없고, 위치(지도에서 보기) 연결도 없다 | 이름 아래 메타 줄에 분류를 더하고(「한식 · 냉면 · 3번 방문 · 마지막 방문 8월 19일」), 위치가 있으면 「지도에서 보기」 보조 링크를 둔다 | prototype-builder | screens.json · content.json |
| C-029 | place-detail.default | both | visual | Polish | ui-detail:H | 「평양냉면 3번 · 편육 1번」 메뉴 칩이 채운 둥근 칩 모양이라 누를 수 있어 보이지만 눌리지 않는다(cursor default) | 정보 표시라면 Badge/태그 모양(작고 모서리 작은 면)으로 바꾸고, 칩을 유지할 거면 눌러서 그 메뉴를 먹은 방문만 걸러 보이게 한다 | rules-builder | visual-spec.json |

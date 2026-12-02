# search.default — 묶음 C 이슈 (quality-r1)

캡처: search--default@mobile--marked.png · search--default@mobile-min--marked.png · search--default@mobile-min.png · search--default@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-014 | search.default | both | visual | Polish | ui-detail:D | 뒤로 가기 버튼 가운데 y 44, 검색 입력 가운데 y 40 — 4 어긋나 머리 줄이 살짝 기울어 보인다. 뒤로 가기와 입력 칸 사이도 넓게 비어 있다 — 측정: design/05-review/quality-r1/evidence/qc-search-empty--search--empty@mobile--audit.json | 머리 줄 HStack 의 위 여백을 뒤로 가기 쪽과 같게 맞춰 두 요소 가운데를 맞추고, 뒤로 가기 오른쪽 여백을 줄여 입력 칸을 넓힌다 | prototype-builder | - |
| C-015 | search.default | both | ux | Minor | usability:사용자 주도권 · law:제이콥의 법칙 | 최근 검색어 칩을 하나씩 지우거나 전체를 지우는 방법이 없다. 검색어는 사적인 기록인데 남기만 한다 | 칩마다 × 를 붙이고 「최근 검색어」 머리 오른쪽에 「모두 지우기」(ghost small)를 둔다. 용어는 「지우기」로 통일 | prototype-builder | content.json · screens.json |
| C-016 | search.default | both | ux | Minor | usability:이해가능성 · law:청킹 | 최근 검색어 아래 방문 목록에 구역 머리가 없다. 「2026년 8월」 월 머리만 있어서 이 목록이 최근 기록인지 검색 결과인지 알 수 없다 | 「최근 검색어」와 같은 모양의 머리 「최근 기록」을 둔다 (rv-19 에서 「최근 방문」은 검색어 머리로 쓰지 않기로 했으니 그것과 겹치지 않는 이름으로) | ux-writer | content.json |
| C-017 | search.default | both | writing | Minor | writing:원칙6 · usability:일반화 가능성 | 방문 행의 둘째 줄이 행마다 다른 종류다 — 을지면옥은 메뉴(평양냉면 · 편육), 부촌육회는 금액(18,000원), 셋째 행은 「메뉴 기록 없음」. 같은 자리의 정보 종류가 바뀌어 훑어보기 어렵다 | 둘째 줄은 메뉴로 고정하고, 메뉴가 없을 때만 「메뉴 기록 없음」(또는 금액을 「· 18,000원」으로 덧붙임)으로 규칙을 정한다 | prototype-builder | design-rules.md |
| C-018 | search.default | both | visual | Polish | usability:이해가능성 · llm-inferred | 검색 칸 안내 글자 「상호명이나 메뉴로 찾기」가 매우 연해 종이 바탕에서 잘 안 읽힌다(눈대중 — 안내 글자 색은 measure 로 잴 수 없음) | 안내 글자 색을 fg.placeholder 기준 대비 4.5:1 근처로 올린다 | rules-builder | design-rules.md |

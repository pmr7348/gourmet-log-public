# search.empty — 묶음 C 이슈 (quality-r1)

캡처: search--empty@mobile--marked.png · search--empty@mobile-min--marked.png · search--empty@mobile-min.png · search--empty@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-019 | search.results · search.loading · search.empty | both | ux | Minor | usability:단축성 · law:제이콥의 법칙 | 검색어가 들어간 상태에서 입력 칸에 지우기(×) 버튼이 없다. 다른 말로 찾으려면 글자를 하나씩 지워야 한다 (empty 에서만 큰 「검색어 지우기」 버튼이 있음) | TextField 에 글자가 있을 때 오른쪽 끝에 지우기 아이콘(SuffixIcon/ClearButton)을 둔다 | prototype-builder | - |
| C-025 | search.empty · place-detail.empty | both | visual | Minor | usability:일반화 가능성 · ui-detail:F | 빈 화면의 단독 주 행동(「검색어 지우기」 · 「기록함으로 가기」)이 y 736~788 로 화면 아래와 56 떨어져 있고 위 구분선이 없다. 같은 단독 주 행동인 영수증 「영수증 사진 고르기」는 하단 바 안 y 776~828 (아래 16)이다 — 화면마다 주 버튼 높이가 40 달라 엄지 위치가 바뀐다. (rv-24 에서 중간 배치는 고쳤으나 하단 바 모양과는 아직 다름) — 측정: design/05-review/quality-r1/evidence/qc-search-empty--search--empty@mobile--audit.json · design/05-review/quality-r1/evidence/qc-place-empty--place-detail--empty@mobile--audit.json · design/05-review/quality-r1/evidence/qc-receipt-pick--receipt--default@mobile--audit.json | EmptyState 의 action 을 Frame bottom 의 .bottom-bar 로 옮겨 모든 단독 주 행동이 같은 자리·같은 바 모양에 서게 한다 | prototype-builder | - |
| C-026 | search.empty | both | writing | Minor | writing:원칙1 · writing:원칙8 | 「찾는 기록이 없어요 / 다른 글자로 찾아보세요」 — 무엇으로 찾았는지 되짚지 않고, 「글자」가 어떤 말을 넣으라는 건지 모호하다 | 「'{검색어}'로 찾은 기록이 없어요 / 상호명이나 메뉴 이름으로 찾아보세요」 | ux-writer | content.json |

# search.results — 묶음 C 이슈 (quality-r1)

캡처: search--results@mobile--marked.png · search--results@mobile-min--marked.png · search--results@mobile-min.png · search--results@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-019 | search.results · search.loading · search.empty | both | ux | Minor | usability:단축성 · law:제이콥의 법칙 | 검색어가 들어간 상태에서 입력 칸에 지우기(×) 버튼이 없다. 다른 말로 찾으려면 글자를 하나씩 지워야 한다 (empty 에서만 큰 「검색어 지우기」 버튼이 있음) | TextField 에 글자가 있을 때 오른쪽 끝에 지우기 아이콘(SuffixIcon/ClearButton)을 둔다 | prototype-builder | - |
| C-020 | search.results | both | ux | Polish | usability:이해가능성 | 결과에서 검색어와 맞은 부분이 강조되지 않는다(「평양냉면」 안의 「냉면」). 식당 이름이 같은 행이 여러 개라 왜 걸렸는지 한눈에 안 보인다 | 맞은 글자를 굵게 또는 먹색으로 강조한다 | prototype-builder | - |
| C-021 | search.results | both | writing | Minor | writing:원칙8 · writing:원칙6 | 「4건」이 식당 1곳 + 방문 3번을 합친 수다. 화면에는 식당 줄 1개와 방문 행 3개가 보여 사용자가 무엇을 센 것인지 알기 어렵다 | 「식당 1 · 방문 3」처럼 나눠 보이거나, 탭(전체/식당/메뉴)에 따라 세는 대상을 이름으로 붙인다 | ux-writer | content.json |
| C-022 | search.results | both | ux | Minor | usability:행동유도성 · law:유사의 법칙 | 식당 결과 줄(을지면옥 · 한식 · 냉면 · 3번 방문)에 구역 머리·썸네일·화살표가 없어 방문 행과 모양이 전혀 다르고, 눌러서 식당 상세로 간다는 신호가 없다 | 식당 결과 위에 「식당」, 방문 목록 위에 「방문」 구역 머리를 둔다. 식당 줄 끝에 chevron 을 달거나 대표 사진 썸네일을 넣어 눌리는 줄임을 보인다 | rules-builder | visual-spec.json · content.json |
| C-023 | search.results | both | graphic | Polish | ui-detail:H · law:유사의 법칙 | 사진이 없는 방문 썸네일이 점선 테두리 + 그릇 아이콘이다. 점선은 앱 안에서 「여기에 올리기」 자리(영수증 default 점선 상자)와 같은 모양이라 빈 업로드 칸처럼 읽힌다 | 사진 없음 썸네일은 점선 없는 종이 톤 면 + 그릇 아이콘으로 바꾼다. graphic-add: 음식 종류별 작은 2D 아이콘(면 · 국 · 고기 등) 세트를 같은 선 스타일로 만들어 넣으면 목록이 덜 비어 보인다 | graphic | visual-spec.json |

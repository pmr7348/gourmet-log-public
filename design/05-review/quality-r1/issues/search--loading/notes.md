# search.loading — 묶음 C 이슈 (quality-r1)

캡처: search--loading@mobile--marked.png · search--loading@mobile-min--marked.png · search--loading@mobile-min.png · search--loading@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-019 | search.results · search.loading · search.empty | both | ux | Minor | usability:단축성 · law:제이콥의 법칙 | 검색어가 들어간 상태에서 입력 칸에 지우기(×) 버튼이 없다. 다른 말로 찾으려면 글자를 하나씩 지워야 한다 (empty 에서만 큰 「검색어 지우기」 버튼이 있음) | TextField 에 글자가 있을 때 오른쪽 끝에 지우기 아이콘(SuffixIcon/ClearButton)을 둔다 | prototype-builder | - |
| C-024 | search.loading | both | visual | Minor | ui-detail:E · law:멘탈 모델 | Skeleton 이 실제 결과 모양과 다르다 — 날짜 열·월 머리·필터 탭이 없고 썸네일이 왼쪽 여백에 바로 붙는다(실제 결과는 날짜 열 뒤). 결과가 뜰 때 모든 요소가 옆·아래로 튀어 보인다 (눈대중) | SkeletonRows 를 dateColumn 켠 모양으로 쓰고, 위에 필터 탭 자리 Skeleton 한 줄을 둔다 | prototype-builder | - |

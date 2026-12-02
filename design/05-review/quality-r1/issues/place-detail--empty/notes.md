# place-detail.empty — 묶음 C 이슈 (quality-r1)

캡처: place-detail--empty@mobile--marked.png · place-detail--empty@mobile-min--marked.png · place-detail--empty@mobile-min.png · place-detail--empty@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-025 | search.empty · place-detail.empty | both | visual | Minor | usability:일반화 가능성 · ui-detail:F | 빈 화면의 단독 주 행동(「검색어 지우기」 · 「기록함으로 가기」)이 y 736~788 로 화면 아래와 56 떨어져 있고 위 구분선이 없다. 같은 단독 주 행동인 영수증 「영수증 사진 고르기」는 하단 바 안 y 776~828 (아래 16)이다 — 화면마다 주 버튼 높이가 40 달라 엄지 위치가 바뀐다. (rv-24 에서 중간 배치는 고쳤으나 하단 바 모양과는 아직 다름) — 측정: design/05-review/quality-r1/evidence/qc-search-empty--search--empty@mobile--audit.json · design/05-review/quality-r1/evidence/qc-place-empty--place-detail--empty@mobile--audit.json · design/05-review/quality-r1/evidence/qc-receipt-pick--receipt--default@mobile--audit.json | EmptyState 의 action 을 Frame bottom 의 .bottom-bar 로 옮겨 모든 단독 주 행동이 같은 자리·같은 바 모양에 서게 한다 | prototype-builder | - |
| C-034 | place-detail.empty | both | writing | Minor | writing:원칙6 · writing:원칙8 | 식당 상세의 빈 상태인데 「이 기록을 찾을 수 없어요」라고 해 무엇(식당? 방문?)이 없는지 흐리고, 왜 없는지(지웠거나 옮겨짐)도 말하지 않는다 | 「이 식당 기록을 찾을 수 없어요 / 지운 기록일 수 있어요. 기록함에서 다시 골라 주세요」 | ux-writer | content.json |
| C-035 | place-detail.empty | both | graphic | Polish | usability:이해가능성 · ui-detail:M | 검색 결과 없음(search.empty)과 기록 없음(place-detail.empty)이 같은 일러스트(펼친 메뉴판 + 젓가락)를 쓴다. 뜻이 다른 두 상태가 그림으로 구분되지 않는다. [graphic-add] | graphic-add: search.empty 는 현재 그림 유지(또는 돋보기 추가), place-detail.empty 는 같은 2D 선 스타일로 「빈 접시 + 찢긴 영수증 조각」처럼 기록이 사라진 장면을 그린 전용 일러스트를 만든다 | graphic | visual-spec.json |

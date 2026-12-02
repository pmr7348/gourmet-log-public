# login.migrate — 품질 보강 검수 r1 · 묶음 A

- 원본: `login--migrate@mobile.png` (390×844) · `login--migrate@mobile-min.png` (360×800)
- 표시본: `login--migrate@mobile--marked.png` · `login--migrate@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-016 | login.migrate | both | writing | Minor | writing:원칙8 · usability:사전방지성 | '옮기지 않기'를 누르면 이 브라우저의 방문 11건이 어떻게 되는지(남는지·사라지는지) 알 수 없다. 390 에서는 설명이 '…옮길 / 수 있어요'로 꺾여 고아 줄이 생긴다. | 설명 끝에 '옮기지 않아도 이 브라우저 기록은 그대로예요'를 붙이거나 보조 버튼을 '이 브라우저에만 두기'로 바꾼다. | ux-writer | content.json |
| A-017 | login.migrate | both | graphic (graphic-add) | Polish | usability:이해가능성 · llm-inferred | default 시트는 앱 아이콘을 머리에 두는데 migrate 시트는 아이콘·그림 없이 글만 있어 같은 흐름의 두 시트 머리 모양이 다르다. '브라우저 → 계정' 이동을 글만으로 이해해야 한다. | graphic-add: 작은 2D 선 그림(브라우저 창의 기록 카드 → 화살표 → 계정 원형 얼굴) 또는 최소한 default 와 같은 앱 아이콘 머리. 기존 먹선 스타일, 2D. | graphic | 없음 |

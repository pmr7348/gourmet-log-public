# login.default.app-soon-login — 품질 보강 검수 r1 · 묶음 A

- 원본: `login--default--app-soon-login@mobile.png` (390×844) · `login--default--app-soon-login@mobile-min.png` (360×800)
- 표시본: `login--default--app-soon-login@mobile--marked.png` · `login--default--app-soon-login@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-014 | login.default.app-soon-login | 360 | responsive | Polish | writing:원칙10 · llm-inferred | 360 에서 안내 설명이 '…앱 출시 후에 쓸 수 / 있어요'로 꺾여 '있어요'만 남는다. 제목↔설명 간격은 붙어 있고 설명↔닫기 버튼 간격은 크게 벌어져 리듬이 어긋난다(눈대중). | 설명에 balance 를 주고, 제목↔설명 간격을 x1~x2 로 조금 띄우고 설명↔버튼 간격을 줄인다. | prototype-builder | 없음 |
| A-015 | login.default.app-soon-login | both | writing | Polish | writing:원칙1 · writing:원칙5 | 시트 머리에 이미 '앱 출시 후 로그인할 수 있어요'가 있는데, 버튼을 누르면 뜨는 창도 '로그인 기능은 앱 출시 후에 쓸 수 있어요'로 같은 말을 되풀이한다. 지금 할 수 있는 일은 알려 주지 않는다. | 창 설명에 지금 상태를 덧붙인다 — 예: '그때까지 기록은 이 브라우저에 그대로 남아요'. | ux-writer | content.json |

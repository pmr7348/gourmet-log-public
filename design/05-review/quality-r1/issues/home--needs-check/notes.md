# home.needs-check — 품질 보강 검수 r1 · 묶음 A

- 원본: `home--needs-check@mobile.png` (390×844) · `home--needs-check@mobile-min.png` (360×800)
- 표시본: `home--needs-check@mobile--marked.png` · `home--needs-check@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-032 | home.needs-check | both | visual | Minor | writing:원칙5 · usability:이해가능성 | 제목이 '확인 필요'인 보기에서 모든 행에 '확인 필요' 배지가 또 붙는다. 모든 행에 같은 값이 반복된다(ui-detail K). 지난 rv-27(머리 3중 반복, resolved)과 같은 계열이지만 자리가 달라 재발은 아니다. | 이 보기에서는 행 배지를 빼고 제목만 남긴다. | prototype-builder | 없음 |
| A-033 | home.needs-check | both | ux | Minor | usability:이해가능성 · law:작업 기억 | 두 행이 '장소를 못 찾음 / 메뉴 기록 없음'으로 똑같아 날짜 말고는 어느 방문인지 구별할 단서가 없다. | 요약 줄에 시각 · 사진 장수 · 찍힌 동네 같은 단서를 한 가지 더한다(예: '오후 7:12 · 사진 3장'). | prototype-builder · ux-writer | content.json |
| A-034 | home.needs-check | both | writing | Minor | writing:원칙3 | 안내 '식당을 아직 정하지 못한 방문 한 건을 열어 식당을 정해 주세요'에서 '한 건을 열어'가 '한 건만'으로 읽히고 무엇을 누르는지 모호하다. | '방문을 눌러 식당을 정해 주세요'처럼 행동 대상을 바로 말한다. | ux-writer | content.json |
| A-035 | home.needs-check | both | ux | Polish | law:선택적 주의 · llm-inferred | 하위 보기인데 머리에 지도·검색·설정이 그대로 있고, 화면에서 가장 강한 요소가 하단 '올리기'(먹 면)다. 이 보기의 과업(식당 정하기)보다 다른 길이 더 눈에 띈다. | 확인 필요 보기에서는 머리 아이콘을 줄이고 하단 바를 빼거나 약하게 한다(design-rules F 예외의 범위를 '전체 기록함'으로 좁힘). | rules-builder | design-rules.md |

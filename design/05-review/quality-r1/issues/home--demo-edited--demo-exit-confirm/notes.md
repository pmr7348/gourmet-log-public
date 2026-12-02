# home.demo-edited.demo-exit-confirm — 품질 보강 검수 r1 · 묶음 A

- 원본: `home--demo-edited--demo-exit-confirm@mobile.png` (390×844) · `home--demo-edited--demo-exit-confirm@mobile-min.png` (360×800)
- 표시본: `home--demo-edited--demo-exit-confirm@mobile--marked.png` · `home--demo-edited--demo-exit-confirm@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-036 | home.demo-edited.demo-exit-confirm | both | writing | Minor | writing:원칙3 · writing:원칙8 | '만든 예시가 지워져요' — 사용자는 예시를 만든 적이 없다. 지워지는 것은 예시에서 바꾼 내용이다. 끝낸 뒤 어디로 가는지(빈 기록함)도 없다. | '예시에서 바꾼 내용은 지워지고 빈 기록함에서 시작해요. 내 기록은 그대로예요'. | ux-writer | content.json |
| A-039 | home.demo-edited.demo-exit-confirm | 360 | responsive | Polish | usability:행동유도성 · llm-inferred | 360 에서 '계속 둘러보기' 버튼 폭 134 · 글자 18px (측정: design/05-review/quality-r1/evidence/A-039--home--demo-edited--demo-exit-confirm@mobile-min--audit.json)이라 글자가 버튼 양끝에 거의 닿는다(좌우 여백은 눈대중). 설명도 오른쪽에 빈자리를 남기고 일찍 꺾여 '그대로예요'만 다음 줄에 남는다(두 크기 공통). | 360 에서는 버튼 둘을 세로로 쌓거나 라벨을 '계속 보기'로 줄인다. 설명 폭 제한을 풀고 balance 를 준다. | prototype-builder · ux-writer | 없음 |

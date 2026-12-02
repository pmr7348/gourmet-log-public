# home.error — 품질 보강 검수 r1 · 묶음 A

- 원본: `home--error@mobile.png` (390×844) · `home--error@mobile-min.png` (360×800)
- 표시본: `home--error@mobile--marked.png` · `home--error@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-041 | home.error | both | ux | Major | pyramid-2 · usability:오류감지성 · writing:원칙9 | 저장이 막힌 상태인데 띠는 '바꾼 내용은 새로고침하면 사라져요' 한 줄뿐이다 — 왜 그런지(이 브라우저에 저장할 수 없음)와 무엇을 하면 되는지(기록 내보내기 등)가 없고, 평소 안내 상자와 같은 회색 면이라 경고로 보이지 않는다. 이 상태에서는 확인 필요 상자도 사라진다(코드 !init.blocked). 데이터 손실 위험인데 신호가 약하다. | 원인 한 줄 + 행동 링크('기록 내보내기')를 같은 띠에 둔다. 경고임이 보이게 작은 아이콘 하나를 허용하는 규칙을 둔다(인주색은 쓰지 않음). 확인 필요 상자는 띠 아래에 그대로 둔다. | ux-writer · prototype-builder · rules-builder | content.json · design-rules.md |

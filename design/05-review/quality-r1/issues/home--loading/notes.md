# home.loading — 품질 보강 검수 r1 · 묶음 A

- 원본: `home--loading@mobile.png` (390×844) · `home--loading@mobile-min.png` (360×800)
- 표시본: `home--loading@mobile--marked.png` · `home--loading@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-037 | home.loading | both | visual | Minor | usability:예측가능성 · prd | 스켈레톤에 월 머리 · 타임라인 선 · 점이 없고 날짜 자리가 채운 네모라, 실제 목록과 구조가 다르다. 머리 아이콘과 하단 '올리기' 바도 로딩 동안 빠져 있어 다 불러오면 화면이 크게 바뀐다. design-rules 7 'Skeleton, 줄 구조 그대로'와 다르다. | 월 머리 줄 · 타임라인 선 · 점을 스켈레톤에 넣고, 머리 아이콘과 하단 바는 로딩 중에도 자리를 지킨다. | prototype-builder | 없음 |

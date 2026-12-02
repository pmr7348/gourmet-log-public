# nearby.loading — 묶음 D 지적 (quality-r1)

- 캡처: `nearby--loading@mobile.png` (390×844) · `nearby--loading@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-037 | nearby.loading | both | visual | Minor | ui-detail:E · prd | Skeleton 줄이 실제 행과 다르다 — 행 사이 구분선 · 오른쪽 거리 열이 없고 줄 높이도 실제 행보다 낮다. design-rules 147 「loading(Skeleton, 줄 구조 그대로)」과 어긋나, 다 불러오면 행이 아래로 밀린다 | PlaceRow 와 같은 높이 · 구분선 · 오른쪽 거리 자리 Skeleton 으로 맞춘다 | prototype-builder | - |

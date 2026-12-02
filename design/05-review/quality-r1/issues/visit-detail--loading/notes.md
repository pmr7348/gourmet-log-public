# visit-detail--loading — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--loading@mobile.png · visit-detail--loading@mobile-min.png
- 표시본: visit-detail--loading@mobile--marked.png · visit-detail--loading@mobile-min--marked.png
- 이 화면에 표시한 이슈 1개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-034 | visit-detail.loading | both | ux | Minor | usability:반응성 · llm-inferred | 뼈대가 실제 화면과 다르다 — 사진 자리 뼈대는 코드상 x16×3 높이인데 실제 사진은 4:3 이라 더 높고, 실제 화면에 없는 「방문을 불러오고 있어요」 글 줄이 맨 위에 있으며, 배지·메뉴 표 뼈대·하단 바가 없다. 다 불러오면 모든 요소가 아래로 밀린다. | 사진 4:3 비율 뼈대 · 배지 · 제목 · 일시 · 메뉴 표 3줄 뼈대 순으로 실제 배치를 따르고, 안내 글은 화면 읽기용(aria)으로만 둔다. | prototype-builder | 없음 |

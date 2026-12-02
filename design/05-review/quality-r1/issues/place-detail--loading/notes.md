# place-detail.loading — 묶음 C 이슈 (quality-r1)

캡처: place-detail--loading@mobile--marked.png · place-detail--loading@mobile-min--marked.png · place-detail--loading@mobile-min.png · place-detail--loading@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-033 | place-detail.loading | both | visual | Minor | ui-detail:E · law:멘탈 모델 | Skeleton 이 실제 배치와 어긋난다. Skeleton 사진 높이 192 · 이름 막대 y 314 인데 실제 이름은 y 359 — 불러온 뒤 내용이 45 아래로 밀린다. 로딩 문장이 사진 위에 끼어 있는 것도 실제 화면에 없는 줄이다 — 측정: design/05-review/quality-r1/evidence/qc-place-shift--place-detail--loading@mobile--audit.json · design/05-review/quality-r1/evidence/qc-place-shift--place-detail--default@mobile--audit.json | 사진 Skeleton 을 실제와 같은 4:3 비율로 두고, 로딩 문장은 시각적으로 숨김(sr-only) 처리하거나 Skeleton 아래로 내린다. 메뉴 칩 · 방문 행 모양 Skeleton 도 맞춘다 | prototype-builder | - |

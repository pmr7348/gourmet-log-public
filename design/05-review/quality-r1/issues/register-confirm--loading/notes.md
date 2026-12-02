# register-confirm--loading — 품질 보강 검수 묶음 B (quality-r1)

- 원본: register-confirm--loading@mobile.png · register-confirm--loading@mobile-min.png
- 표시본: register-confirm--loading@mobile--marked.png · register-confirm--loading@mobile-min--marked.png
- 이 화면에 표시한 이슈 1개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-007 | register-confirm.loading | both | ux | Minor | usability:반응성 · law:도허티 임계 | 방금 고른 사진이 이미 있는데 로딩 중에는 인화 안이 회색 면 + 그릇 아이콘으로 바뀐다. 뼈대(skeleton)도 원장 칸·질문 제목·오른쪽 방문 열이 없어 다 불러온 뒤 화면 모양이 크게 바뀐다. | 로딩 중에도 올린 사진과 촬영 일시 원장 칸을 그대로 보이고, 후보 자리 뼈대만 실제 행 모양(거리 · 상호 2줄 · 오른쪽 열)으로 맞춘다. | prototype-builder | 없음 |

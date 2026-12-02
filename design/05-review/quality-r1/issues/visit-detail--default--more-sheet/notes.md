# visit-detail--default--more-sheet — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--default--more-sheet@mobile.png · visit-detail--default--more-sheet@mobile-min.png
- 표시본: visit-detail--default--more-sheet@mobile--marked.png · visit-detail--default--more-sheet@mobile-min--marked.png
- 이 화면에 표시한 이슈 2개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-012 | visit-detail.default | both | ux | Major | usability:오류회복성 · pyramid-2 · prd | 사용자가 고른(자동이 아닌) 방문은 식당을 바꿀 길이 없다. 더 보기 시트에는 「고치기」·「지우기」뿐이고, 고치기 화면에는 날짜·시각·합계·메뉴만 있고 식당 칸이 없다. 식당 바꾸기(「다른 곳인가요?」)는 auto-decided 에만 있다. 등록 확인이 '누르면 바로 정해짐'(탭 1회)이라 잘못 누른 경우 지우고 다시 올리는 수밖에 없다. | 더 보기 시트에 「식당 바꾸기」를 더하거나(→ register-confirm/{id}), 고치기 화면 맨 위에 식당 행(누르면 식당 찾기)을 둔다. | prototype-builder · ux-writer | screens.json · content.json |
| B-019 | visit-detail.default.more-sheet | both | visual | Minor | usability:일반화 가능성 · law:프래그난츠 법칙 | 「지우기」 글자는 빨강 rgb(250, 52, 44)인데 휴지통 아이콘은 먹색 rgb(34, 32, 28)이라 한 항목 안에서 색이 갈린다 — 측정: design/05-review/quality-r1/evidence/B-019--visit-detail--default--more-sheet@mobile--audit.json. 시트에 제목·닫기 단추가 없고 핸들만 있다. | 휴지통 아이콘도 같은 위험 색으로 칠한다. 시트 맨 아래 「닫기」 또는 제목(「이 방문」)을 두는 것은 SEED 시트 기본에 맞춰 판단한다. | prototype-builder | 없음 |

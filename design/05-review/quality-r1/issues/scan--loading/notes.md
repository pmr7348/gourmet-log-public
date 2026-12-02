# scan.loading — 품질 보강 검수 r1 · 묶음 A

- 원본: `scan--loading@mobile.png` (390×844) · `scan--loading@mobile-min.png` (360×800)
- 표시본: `scan--loading@mobile--marked.png` · `scan--loading@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-022 | scan.loading | both | graphic (graphic-add) | Minor | law:목표 구배 효과 · usability:반응성 | 진행 중 화면의 그림이 시작 화면과 같은 정지 그림이고, 그 아래부터 나가기 안내까지 화면 절반이 비어 있다(눈대중). 무엇이 처리되는지 보이지 않는다. | graphic-add: 사용자가 고른 사진 썸네일이 한 장씩 넘어가며 스캔선이 지나가는 2D 모션(규칙 6 모션 토큰, 움직임 줄이기 설정이면 정지). 또는 찾은 방문 썸네일이 아래에 하나씩 쌓이는 띠. | graphic · prototype-builder | visual-spec.json |
| A-024 | scan.loading | both | ux | Minor | usability:반응성 · law:목표 구배 효과 | 크게 보이는 '64%'가 무엇의 비율인지(몇 장 중 몇 장) 라벨이 없다. 왼쪽 '찾은 방문 7건'과 단위가 달라 둘의 관계가 안 읽힌다(ui-detail I). | '사진 27/42장' 같은 분수 라벨을 % 곁에 두거나 %를 장 수로 바꾼다. | ux-writer · prototype-builder | content.json |

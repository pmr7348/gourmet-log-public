# visit-detail--editing-invalid — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--editing-invalid@mobile.png · visit-detail--editing-invalid@mobile-min.png
- 표시본: visit-detail--editing-invalid@mobile--marked.png · visit-detail--editing-invalid@mobile-min--marked.png
- 이 화면에 표시한 이슈 2개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-042 | visit-detail.editing-invalid | both | ux | Minor | usability:오류감지성 · law:근접의 법칙 | 오류 세 곳 중 셋째(빈 메뉴 이름)는 390에서 첫 화면 끝, 360에서는 하단 바에 가려 빨간 테두리 윗부분만 보인다. 몇 곳이 틀렸는지 알리는 요약·첫 오류로 이동이 없다. 수량 오류 「1 이상의 숫자를 넣어 주세요」는 수량·단가 두 칸 아래에 함께 걸쳐 있어 어느 칸 오류인지 가깝게 붙어 있지 않다. | 저장을 누르면 첫 오류 칸으로 스크롤·포커스하고 위에 「고칠 곳이 3군데 있어요」를 보인다. 수량 오류 문구는 수량 칸 바로 아래 칸 폭에 맞춘다. | prototype-builder · ux-writer | content.json |
| B-043 | visit-detail.editing-invalid | both | visual | Major | usability:오류감지성 · usability:이해가능성 · usability:일반화 가능성 | 오류 문구 「숫자만 넣어 주세요」가 14px 보통 굵기 rgb(250, 52, 44)로 바탕 대비 3.69:1 — 본문 글자 기준 4.5:1 에 못 미친다 — 측정: design/05-review/quality-r1/evidence/B-043--visit-detail--editing-invalid@mobile--audit.json. 같은 빨강이 더 보기 시트 「지우기」(18px 굵게, 3.69:1)에도 쓰인다(B-019 증거). 반면 지우기 확인 버튼 면은 rgb(202, 29, 19)라 위험 빨강이 두 가지다(B-021 증거). | 오류·위험 글자 색을 대비 4.5:1 이상인 진한 빨강(지우기 버튼 면 rgb(202, 29, 19) 계열)으로 통일하고 design-rules 색 절에 '위험 글자 = 한 토큰'을 적는다. | rules-builder · prototype-builder | design-rules.md |

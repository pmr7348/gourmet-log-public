# settings.default.export-toast — 묶음 C 이슈 (quality-r1)

캡처: settings--default--export-toast@mobile--marked.png · settings--default--export-toast@mobile-min--marked.png · settings--default--export-toast@mobile-min.png · settings--default--export-toast@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-044 | settings.default.export-toast | both | visual | Minor | ui-detail:D · usability:반응성 | 알림 띠가 x 8~382(폭 374)로 화면 좌우 여백 17 보다 바깥으로 나와 다른 요소의 왼쪽 선과 맞지 않는다. 또 코드에 넣은 확인 아이콘(Snackbar.PrefixIcon check)이 캡처에 보이지 않는다 — 측정: design/05-review/quality-r1/evidence/qc-toast--settings--default--export-toast@mobile--audit.json | Snackbar.Region 좌우에 global-gutter 를 주어 띠 폭을 본문과 맞추고, 아이콘이 안 그려지는 원인(SEED Snackbar 아이콘 슬롯 구조)을 확인해 표시한다 | prototype-builder | - |
| C-045 | settings.default.export-toast | both | writing | Minor | writing:원칙8 · usability:변화제시성 | 「기록을 내보냈어요」만 나오고 파일 이름·저장 위치(다운로드 폴더)를 말하지 않아 파일을 어디서 찾는지 모른다 | 「다운로드 폴더에 저장했어요 (gourmet-log-2026-11-07.csv)」처럼 위치를 알린다 | ux-writer | content.json |

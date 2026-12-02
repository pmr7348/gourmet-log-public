# settings.default.delete-all-confirm — 묶음 C 이슈 (quality-r1)

캡처: settings--default--delete-all-confirm@mobile--marked.png · settings--default--delete-all-confirm@mobile-min--marked.png · settings--default--delete-all-confirm@mobile-min.png · settings--default--delete-all-confirm@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-042 | settings.default · settings.default.delete-all-confirm | both | writing | Minor | writing:원칙6 | 같은 행동을 「기록 전체 지우기」(설정 버튼)와 「기록을 모두 지울까요」·「모두 지우기」(확인 창)로 부른다 — 전체/모두가 섞인다 | 「기록 모두 지우기」로 맞추거나 확인 창을 「기록을 전체 지울까요」로 맞춰 한 낱말로 고정한다 | ux-writer | content.json |
| C-046 | settings.default.delete-all-confirm · settings.default.delete-all-final | both | visual | Minor | ui-detail:B · law:근접의 법칙 · usability:일반화 가능성 | 확인 창 두 버튼이 위아래로 붙어 있다 — 「취소」 y 437~489 · 「다음」 y 489~541, 사이 간격 0. 코드는 flex:1 로 나란히 두려 했고(demo-exit 확인 창 규칙은 나란히 x2 간격) 실제로는 세로로 쌓였다 — 측정: design/05-review/quality-r1/evidence/qc-dialog-btns--settings--default--delete-all-confirm@mobile--audit.json | ContentDialog.Footer 를 가로 배치(HStack gap x2)로 고정해 demo-exit 확인 창과 같은 모양으로 맞춘다. 세로 배치를 유지한다면 사이에 x2 간격을 둔다 | prototype-builder | - |
| C-047 | settings.default.delete-all-confirm | both | writing | Minor | writing:원칙3 · usability:예측가능성 | 1단계 확인 창의 먹색 버튼이 「다음」이다. 지우기 절차의 다음인지 무엇의 다음인지 알 수 없다 | 「계속 지우기」처럼 행동을 담은 이름으로 바꾼다 | ux-writer | content.json |

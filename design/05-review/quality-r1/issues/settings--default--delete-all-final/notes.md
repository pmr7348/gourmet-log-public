# settings.default.delete-all-final — 묶음 C 이슈 (quality-r1)

캡처: settings--default--delete-all-final@mobile--marked.png · settings--default--delete-all-final@mobile-min--marked.png · settings--default--delete-all-final@mobile-min.png · settings--default--delete-all-final@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-046 | settings.default.delete-all-confirm · settings.default.delete-all-final | both | visual | Minor | ui-detail:B · law:근접의 법칙 · usability:일반화 가능성 | 확인 창 두 버튼이 위아래로 붙어 있다 — 「취소」 y 437~489 · 「다음」 y 489~541, 사이 간격 0. 코드는 flex:1 로 나란히 두려 했고(demo-exit 확인 창 규칙은 나란히 x2 간격) 실제로는 세로로 쌓였다 — 측정: design/05-review/quality-r1/evidence/qc-dialog-btns--settings--default--delete-all-confirm@mobile--audit.json | ContentDialog.Footer 를 가로 배치(HStack gap x2)로 고정해 demo-exit 확인 창과 같은 모양으로 맞춘다. 세로 배치를 유지한다면 사이에 x2 간격을 둔다 | prototype-builder | - |
| C-048 | settings.default.delete-all-final | both | ux | Minor | usability:사전방지성 · pyramid-2 | 되돌릴 수 없는 전체 삭제 직전에 「먼저 기록 내보내기」를 권하지 않는다. 기록은 이 브라우저에만 있어 지우면 복구할 길이 전혀 없다 | 2단계 확인 창 설명 아래에 Callout.Link 「지우기 전에 기록 내보내기」를 둔다 (export-from-note 와 같은 모양) | prototype-builder | content.json · screens.json |
| C-049 | settings.default.delete-all-final | both | visual | Polish | ui-detail:G | 설명 「지우고 나면 기록함이 비고 되돌릴 수 / 없어요」 — 둘째 줄에 「없어요」만 남는다 (390 · 360 모두) | 설명에 text-wrap: pretty 를 걸거나 「지우면 기록함이 비고, 되돌릴 수 없어요」로 줄여 고르게 끊는다 | prototype-builder | - |

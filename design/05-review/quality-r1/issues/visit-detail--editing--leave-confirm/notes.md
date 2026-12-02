# visit-detail--editing--leave-confirm — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--editing--leave-confirm@mobile.png · visit-detail--editing--leave-confirm@mobile-min.png
- 표시본: visit-detail--editing--leave-confirm@mobile--marked.png · visit-detail--editing--leave-confirm@mobile-min--marked.png
- 이 화면에 표시한 이슈 2개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-020 | visit-detail.default.delete-confirm | both | ux | Major | usability:예측가능성 · usability:일반화 가능성 · pyramid-2 | 한 화면의 두 확인 창이 같은 자리에 반대 뜻을 둔다. 지우기 확인은 아래 칸(y 467)이 위험 행동 「지우기」(빨강 면), 위 칸(y 415)이 「취소」. 나가기 확인은 아래 칸(y 468)이 안전 행동 「계속 고치기」(먹색 면), 위 칸(y 416)이 위험 행동 「버리고 나가기」(옅은 면) — 측정: design/05-review/quality-r1/evidence/B-021--visit-detail--default--delete-confirm@mobile--audit.json · B-020--visit-detail--editing--leave-confirm@mobile--audit.json. 손에 익은 '아래 칸 = 진행'이 한 번은 지우기, 한 번은 남기기라 되돌릴 수 없는 실수를 부른다. | 앱 전체 확인 창 규칙을 하나로 정한다 — 예: 아래(주) 칸 = 그 창이 묻는 행동, 위험 행동이면 빨강. 나가기 확인은 「버리고 나가기」를 아래 빨강, 「계속 고치기」를 위 옅은 면으로 맞추거나, 반대로 둘 다 안전 행동을 아래에 둔다. design-rules 확인 창 절에 순서를 적는다. | rules-builder · prototype-builder | design-rules.md |
| B-041 | visit-detail.editing.leave-confirm | both | writing | Minor | writing:원칙7 · usability:일반화 가능성 | 제목에 두 문장 「고친 내용이 저장되지 않았어요. 버리고 나갈까요?」을 넣고 본문이 없어 제목이 두 줄로 크게 선다. 같은 화면 지우기 확인은 제목 + 본문 두 단이라 확인 창 꼴이 다르다. | 제목 「고친 내용을 버리고 나갈까요?」 + 본문 「저장하지 않은 내용은 사라져요」. (원본 EX-14 물음표 규칙은 유지) | ux-writer · prototype-builder | content.json |

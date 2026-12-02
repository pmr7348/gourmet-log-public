# visit-detail--save-blocked — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--save-blocked@mobile.png · visit-detail--save-blocked@mobile-min.png
- 표시본: visit-detail--save-blocked@mobile--marked.png · visit-detail--save-blocked@mobile-min--marked.png
- 이 화면에 표시한 이슈 2개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-014 | visit-detail.default | both | responsive | Minor | pyramid-3 · llm-inferred | 하단 고정 바가 첫 화면의 마지막 줄을 자른다. 360: 바 위끝 y 719 인데 「합계」 y 714.5~736.5 · 「54,000원」 y 712~739 라 글자 위 4~7px 만 보이고 나머지가 가려져 깨진 글자처럼 보인다. 390: 바 y 763, 「합계」 아래끝 759 로 4px 만 남아 붙어 보인다 — 측정: design/05-review/quality-r1/evidence/B-014--visit-detail--default@mobile-min--audit.json · B-014--visit-detail--default@mobile--audit.json. 같은 잘림이 auto-decided(물막국수 행) · first-saved(편육 행, 390) · save-blocked(편육 행, 360) · unmatched-first-saved(메뉴 기록 없음, 390)에도 보인다. | 바 위 경계에 바탕색 그라데이션(16~24px)을 깔아 잘린 글자가 자연스럽게 사라지게 하고, 360에서는 사진 비율을 낮춰(예: 16:10) 합계 줄이 첫 화면 안에 들게 한다. | prototype-builder · rules-builder | visual-spec.json |
| B-033 | visit-detail.save-blocked | both | ux | Major | pyramid-2 · writing:원칙8 · usability:오류회복성 · law:손실 회피 | 저장이 막혀 바꾼 내용을 잃을 수 있는 상황인데, 안내는 평범한 회색 상자 「바꾼 내용은 새로고침하면 사라져요」 한 줄이다. 왜 막혔는지(이 브라우저가 저장을 막음 등)와 무엇을 하면 되는지(기록 내보내기 등)가 없다. 다른 안내 상자는 일시 아래에 서는데 이 상자만 사진과 제목 사이에 서서 자리도 다르다. | 문구: 「이 브라우저가 저장을 막고 있어요. 바꾼 내용은 새로고침하면 사라지니 기록 내보내기로 남겨 두세요」 + 「기록 내보내기」 링크. 안내 상자 규칙(design-rules: 경고 면 금지)은 유지하더라도 자리는 다른 안내와 같게 맞춘다. | ux-writer · prototype-builder | content.json · design-rules.md |

# visit-detail--auto-decided — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--auto-decided@mobile.png · visit-detail--auto-decided@mobile-min.png
- 표시본: visit-detail--auto-decided@mobile--marked.png · visit-detail--auto-decided@mobile-min--marked.png
- 이 화면에 표시한 이슈 3개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-014 | visit-detail.default | both | responsive | Minor | pyramid-3 · llm-inferred | 하단 고정 바가 첫 화면의 마지막 줄을 자른다. 360: 바 위끝 y 719 인데 「합계」 y 714.5~736.5 · 「54,000원」 y 712~739 라 글자 위 4~7px 만 보이고 나머지가 가려져 깨진 글자처럼 보인다. 390: 바 y 763, 「합계」 아래끝 759 로 4px 만 남아 붙어 보인다 — 측정: design/05-review/quality-r1/evidence/B-014--visit-detail--default@mobile-min--audit.json · B-014--visit-detail--default@mobile--audit.json. 같은 잘림이 auto-decided(물막국수 행) · first-saved(편육 행, 390) · save-blocked(편육 행, 360) · unmatched-first-saved(메뉴 기록 없음, 390)에도 보인다. | 바 위 경계에 바탕색 그라데이션(16~24px)을 깔아 잘린 글자가 자연스럽게 사라지게 하고, 360에서는 사진 비율을 낮춰(예: 16:10) 합계 줄이 첫 화면 안에 들게 한다. | prototype-builder · rules-builder | visual-spec.json |
| B-024 | visit-detail.auto-decided | both | writing | Minor | writing:원칙3 · writing:원칙8 · writing:원칙5 | 배지 「자동으로 정함」과 안내 상자 「자동으로 정했어요. 다른 곳이면 바꿔 주세요」가 같은 말을 되풀이하고, 왜 이 식당인지(가장 가까운 곳 등)는 없다. 버튼 「다른 곳인가요?」는 물음 꼴이라 누르면 무엇을 하는지가 이름에 없다. | 안내: 「사진 찍은 곳에서 가장 가까운 식당으로 정했어요」. 버튼: 「맞아요」 / 「다른 식당으로 바꾸기」. | ux-writer | content.json |
| B-025 | visit-detail.auto-decided | both | visual | Minor | usability:행동유도성 · law:공통 영역의 법칙 | 「맞아요」는 70×48 옅은 면(바탕과 대비 1.11:1), 「다른 곳인가요?」는 면 없는 ghost 라 굵은 본문 글자처럼 보인다 — 측정: design/05-review/quality-r1/evidence/B-025--visit-detail--auto-decided@mobile--audit.json. 두 버튼이 안내 상자 바깥 아래 줄에 떨어져 있어 상자의 물음에 답하는 버튼으로 묶여 보이지 않는다. | 두 버튼을 안내 상자 안 아래쪽에 넣고 같은 크기·같은 모양(둘 다 neutralWeak 또는 outline)으로 나란히 둔다. | rules-builder · prototype-builder | design-rules.md · visual-spec.json |

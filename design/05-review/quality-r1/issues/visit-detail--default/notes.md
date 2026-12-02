# visit-detail--default — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--default@mobile.png · visit-detail--default@mobile-min.png
- 표시본: visit-detail--default@mobile--marked.png · visit-detail--default@mobile-min--marked.png
- 이 화면에 표시한 이슈 7개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-012 | visit-detail.default | both | ux | Major | usability:오류회복성 · pyramid-2 · prd | 사용자가 고른(자동이 아닌) 방문은 식당을 바꿀 길이 없다. 더 보기 시트에는 「고치기」·「지우기」뿐이고, 고치기 화면에는 날짜·시각·합계·메뉴만 있고 식당 칸이 없다. 식당 바꾸기(「다른 곳인가요?」)는 auto-decided 에만 있다. 등록 확인이 '누르면 바로 정해짐'(탭 1회)이라 잘못 누른 경우 지우고 다시 올리는 수밖에 없다. | 더 보기 시트에 「식당 바꾸기」를 더하거나(→ register-confirm/{id}), 고치기 화면 맨 위에 식당 행(누르면 식당 찾기)을 둔다. | prototype-builder · ux-writer | screens.json · content.json |
| B-014 | visit-detail.default | both | responsive | Minor | pyramid-3 · llm-inferred | 하단 고정 바가 첫 화면의 마지막 줄을 자른다. 360: 바 위끝 y 719 인데 「합계」 y 714.5~736.5 · 「54,000원」 y 712~739 라 글자 위 4~7px 만 보이고 나머지가 가려져 깨진 글자처럼 보인다. 390: 바 y 763, 「합계」 아래끝 759 로 4px 만 남아 붙어 보인다 — 측정: design/05-review/quality-r1/evidence/B-014--visit-detail--default@mobile-min--audit.json · B-014--visit-detail--default@mobile--audit.json. 같은 잘림이 auto-decided(물막국수 행) · first-saved(편육 행, 390) · save-blocked(편육 행, 360) · unmatched-first-saved(메뉴 기록 없음, 390)에도 보인다. | 바 위 경계에 바탕색 그라데이션(16~24px)을 깔아 잘린 글자가 자연스럽게 사라지게 하고, 360에서는 사진 비율을 낮춰(예: 16:10) 합계 줄이 첫 화면 안에 들게 한다. | prototype-builder · rules-builder | visual-spec.json |
| B-015 | visit-detail.default | both | writing | Minor | writing:원칙3 · writing:원칙8 | 상호 위 배지가 「3번째」 한 단어라 무엇의 3번째인지 바로 읽히지 않는다(이 식당 3번째 방문). 같은 화면 save-blocked · first-saved 도 같다. | 「3번째 방문」으로 쓴다. ux-writing.project.md §5 서수 사례(「3번째」)도 함께 고친다. | ux-writer | content.json |
| B-016 | visit-detail.default | both | writing | Polish | writing:원칙5 | 섹션 제목 「메뉴」 바로 아래 표 머리 첫 칸도 「메뉴」라 같은 낱말이 두 번 겹친다. | 표 머리 첫 칸을 「이름」으로 하거나 머리 줄을 빼고 수량·단가만 오른쪽에 둔다. | ux-writer · prototype-builder | content.json |
| B-017 | visit-detail.default | both | visual | Minor | law:폰 레스토르프 효과 · usability:이해가능성 | 메뉴 표에서 메뉴 이름 「평양냉면」은 14px 굵기 400, 단가 「15,000원」은 14px 굵기 700 — 행의 주인공인 이름보다 숫자가 더 진하다. 행 안 세로 위치는 맞다(이름 y 608.5 · 단가 y 609.5) — 측정: design/05-review/quality-r1/evidence/B-017--visit-detail--default@mobile--audit.json | 이름을 굵게(또는 t5) · 수량·단가를 보통 굵기로 바꿔 이름이 먼저 읽히게 한다. 합계 줄만 굵게 둔다. | rules-builder · prototype-builder | visual-spec.json |
| B-018 | visit-detail.default | both | visual | Polish | law:근접의 법칙 · llm-inferred | 일시 줄과 「메뉴」 섹션 사이가 크게 비어(코드: 섹션 위 여백 x12) 제목 묶음 안 간격(x2)과 리듬 차이가 크고, 첫 화면에서 합계가 밀려난다(B-014 원인 중 하나). | 섹션 위 여백을 x8 정도로 줄이거나 제목 묶음과 메뉴 사이에 얇은 구분선을 두고 간격을 줄인다. | rules-builder | visual-spec.json |
| B-044 | visit-detail.default | both | writing | Polish | writing:원칙6 | 사진을 못 불러올 때 문구가 「그림을 불러올 수 없어요」(content.json visit-detail.default.photo-unreadable)다. 앱 전체는 '사진'이라 부른다. 캡처에는 보이지 않는 상황이라 문구로만 확인. | 「사진을 불러올 수 없어요」로 바꾼다. | ux-writer | content.json |

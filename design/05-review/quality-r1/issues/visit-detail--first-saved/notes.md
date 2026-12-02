# visit-detail--first-saved — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--first-saved@mobile.png · visit-detail--first-saved@mobile-min.png
- 표시본: visit-detail--first-saved@mobile--marked.png · visit-detail--first-saved@mobile-min--marked.png
- 이 화면에 표시한 이슈 4개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-014 | visit-detail.default | both | responsive | Minor | pyramid-3 · llm-inferred | 하단 고정 바가 첫 화면의 마지막 줄을 자른다. 360: 바 위끝 y 719 인데 「합계」 y 714.5~736.5 · 「54,000원」 y 712~739 라 글자 위 4~7px 만 보이고 나머지가 가려져 깨진 글자처럼 보인다. 390: 바 y 763, 「합계」 아래끝 759 로 4px 만 남아 붙어 보인다 — 측정: design/05-review/quality-r1/evidence/B-014--visit-detail--default@mobile-min--audit.json · B-014--visit-detail--default@mobile--audit.json. 같은 잘림이 auto-decided(물막국수 행) · first-saved(편육 행, 390) · save-blocked(편육 행, 360) · unmatched-first-saved(메뉴 기록 없음, 390)에도 보인다. | 바 위 경계에 바탕색 그라데이션(16~24px)을 깔아 잘린 글자가 자연스럽게 사라지게 하고, 360에서는 사진 비율을 낮춰(예: 16:10) 합계 줄이 첫 화면 안에 들게 한다. | prototype-builder · rules-builder | visual-spec.json |
| B-030 | visit-detail.first-saved | 360 | responsive | Polish | llm-inferred | 360에서 첫 저장 안내가 「기록은 이 브라우저에만 / 저장돼요」로 꺾이고 오른쪽 「기록 내보내기」 링크가 한 줄로 남아 상자 안 좌우 균형이 깨진다(390은 한 줄). unmatched-first-saved 도 같다. | 360 폭에서는 링크를 문장 아래 줄로 내리거나, 문장을 「기록은 이 브라우저에만 남아요」처럼 줄인다. | prototype-builder · ux-writer | 없음 |
| B-031 | visit-detail.first-saved | both | graphic | Minor | law:피크엔드 법칙 · pyramid-5 | [graphic-add] 이 브라우저의 첫 기록을 남긴 순간인데 화면은 평소 상세와 같고 회색 안내 상자 하나만 더해진다. 첫 저장을 알리는 피드백·축하가 없다. | 안내 상자 왼쪽에 작은 2D 인주 도장 그림(「첫 기록」 — 기존 SealStamp 와 같은 인주 빨강·도장 질감, 48px 안팎)을 두고 제목 「첫 방문을 남겼어요」를 더한다. 큰 일러스트·움직임은 쓰지 않는다(조용한 친구 목소리). | graphic · ux-writer · rules-builder | content.json · design-rules.md |
| B-032 | visit-detail.first-saved | both | ux | Minor | usability:정확성 · pyramid-2 | 이 브라우저의 첫 기록인데 배지가 「3번째」다. 첫 기록이면 같은 식당 지난 방문이 있을 수 없어 숫자가 어긋난다(예시 데이터 문제로 보임 — 코드에는 nth 1이면 「처음」이 있다). | first-saved 시나리오 데이터를 nth 1(「처음」)로 맞춘다. | prototype-builder | 없음 |

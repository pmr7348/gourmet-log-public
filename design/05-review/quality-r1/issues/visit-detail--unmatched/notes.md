# visit-detail--unmatched — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--unmatched@mobile.png · visit-detail--unmatched@mobile-min.png
- 표시본: visit-detail--unmatched@mobile--marked.png · visit-detail--unmatched@mobile-min--marked.png
- 이 화면에 표시한 이슈 4개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-013 | visit-detail.unmatched | both | ux | Major | usability:오류회복성 · usability:사용자 주도권 · pyramid-2 | 식당을 아직 정하지 못한 방문(unmatched · unmatched-first-saved)에는 오른쪽 위 더 보기(…)가 없다. 잘못 올린 사진이나 필요 없는 방문을 지울 수 없고, 시각(「이 시각은 사진을 찍은 때가 아닐 수 있어요」)도 고칠 수 없다. 식당을 정하는 것 말고는 이 방문을 다룰 방법이 없다. | unmatched 에도 더 보기를 두고 「고치기」(날짜·시각)·「지우기」를 연다. screens.json 의 unmatched 상태에 more-sheet · delete-confirm 겹침 화면을 더한다. | prototype-builder | screens.json |
| B-026 | visit-detail.unmatched | both | writing | Minor | writing:원칙5 · writing:원칙6 | 같은 사실이 세 번 나온다 — 배지 「확인 필요」, 제목 「장소를 못 찾음」, 안내 상자 「식당을 아직 정하지 못했어요」. 제목은 '장소', 안내는 '식당'이라 한 화면 안에서 말이 갈린다(프로젝트 용어표가 「장소를 못 찾음」을 예외로 두긴 함). unmatched-first-saved 도 같다. | 안내 상자는 다음 행동 이유로 바꾼다 — 「식당을 정하면 이 식당의 지난 방문과 이어져요」. 제목 예외는 유지하더라도 상자에서 같은 말을 되풀이하지 않는다. | ux-writer | content.json |
| B-027 | visit-detail.unmatched | both | writing | Minor | writing:원칙8 · writing:원칙1 | 「이 시각은 사진을 찍은 때가 아닐 수 있어요」가 이유도, 고칠 방법도 말하지 않는다. 이 상태에는 고치기 메뉴도 없어(B-013) 안내를 읽어도 할 수 있는 일이 없다. | 「사진에 찍은 시각이 없어 올린 시각으로 적었어요」 + (B-013 반영 뒤) 「고치기」로 이어지는 링크. | ux-writer | content.json |
| B-028 | visit-detail.unmatched | both | ux | Minor | usability:학습성 · usability:이해가능성 | 메뉴 섹션이 「메뉴 기록 없음」만 보이고 「영수증 추가」가 없다(다른 상태에는 있음). 왜 더할 수 없는지 알려 주지 않아 막다른 칸처럼 보인다. | 「식당을 정하면 영수증을 더할 수 있어요」 한 줄로 바꾸거나, 식당과 상관없이 영수증 추가를 열어 둔다. | ux-writer · prototype-builder | content.json |

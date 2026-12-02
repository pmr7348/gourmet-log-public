# visit-detail--unmatched-first-saved — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--unmatched-first-saved@mobile.png · visit-detail--unmatched-first-saved@mobile-min.png
- 표시본: visit-detail--unmatched-first-saved@mobile--marked.png · visit-detail--unmatched-first-saved@mobile-min--marked.png
- 이 화면에 표시한 이슈 3개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-013 | visit-detail.unmatched | both | ux | Major | usability:오류회복성 · usability:사용자 주도권 · pyramid-2 | 식당을 아직 정하지 못한 방문(unmatched · unmatched-first-saved)에는 오른쪽 위 더 보기(…)가 없다. 잘못 올린 사진이나 필요 없는 방문을 지울 수 없고, 시각(「이 시각은 사진을 찍은 때가 아닐 수 있어요」)도 고칠 수 없다. 식당을 정하는 것 말고는 이 방문을 다룰 방법이 없다. | unmatched 에도 더 보기를 두고 「고치기」(날짜·시각)·「지우기」를 연다. screens.json 의 unmatched 상태에 more-sheet · delete-confirm 겹침 화면을 더한다. | prototype-builder | screens.json |
| B-029 | visit-detail.unmatched-first-saved | both | visual | Minor | law:유사의 법칙 · usability:이해가능성 | 모양이 똑같은 회색 안내 상자 두 개(「기록은 이 브라우저에만 저장돼요 · 기록 내보내기」 / 「식당을 아직 정하지 못했어요」)가 위아래로 붙어 있어 뜻·중요도가 다른데 같은 무게로 읽힌다. | 식당 미정 안내를 제목 묶음(배지·제목) 안으로 흡수하거나, 첫 저장 안내를 한 상자로 합쳐 상자를 하나만 둔다. | rules-builder · prototype-builder | design-rules.md |
| B-030 | visit-detail.first-saved | 360 | responsive | Polish | llm-inferred | 360에서 첫 저장 안내가 「기록은 이 브라우저에만 / 저장돼요」로 꺾이고 오른쪽 「기록 내보내기」 링크가 한 줄로 남아 상자 안 좌우 균형이 깨진다(390은 한 줄). unmatched-first-saved 도 같다. | 360 폭에서는 링크를 문장 아래 줄로 내리거나, 문장을 「기록은 이 브라우저에만 남아요」처럼 줄인다. | prototype-builder · ux-writer | 없음 |

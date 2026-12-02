<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-002 · Major · edit-line-delete (both)
- 근거 태그: usability:사전방지성 · usability:오류회복성 · usability:변화제시성
- 현상: 메뉴 줄 「지우기」를 누르면 66ms 한 프레임에 첫 줄 카드가 사라지고 아래 줄이 그 자리로 즉시 올라온다. 99ms 프레임에서 올라온 둘째 줄의 「지우기」 단추가 방금 누른 자리 그대로 포인터 아래에 와서 눌림 바탕이 켜져 있다 — 한 번 더 누르면(두 번 탭 · 손가락 떨림) 지우려 하지 않은 줄까지 지워진다. 줄 지우기에는 되돌리기도 없다(Editor.tsx rows.filter 즉시 반영). 무엇이 사라졌는지도 움직임 없이 바뀌어 알아채기 어렵다.
- 제안: (체계) 「목록 항목 나감」: 지운 카드가 투명해지며(100ms) 높이가 접힌다(200ms · --seed-timing-function-exit) — 아래 줄은 접힘을 따라 올라온다. 접히는 동안(약 250ms) 그 자리의 누름은 받지 않는다. 지운 뒤 초점은 다음 줄 이름 칸(없으면 「메뉴 더하기」)으로. 가능하면 「메뉴 1줄 지웠어요 · 되돌리기」 결과 토스트(기존 토스트 규칙). reduced: 접힘 없이 즉시 사라지되 250ms 누름 막기 · 초점 이동 · 되돌리기는 그대로.
- 담당: prototype-builder · rules-builder(체계) · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md (목록 항목 나감 규칙) / design/03-rules/content.json (되돌리기 토스트를 넣을 경우 — ux-writer)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-015 · Polish · art-first-save-stamp (390)
- 근거 태그: law:피크엔드 법칙 · pyramid-5
- 현상: 인벤토리는 첫 기록 도장을 「움직임 없음」으로 적었지만, 그림 파일 안에 움직임이 있다: visit-detail-first-saved-first-record-stamp.svg 가 위에서 8px · 1.25배로 떨어져 찍히는 250ms(enter, 1회) + reduced 정지. 캡처는 1000ms 창 안에 뼈대(990ms)까지만 찍혀 도장을 못 봤다. 같은 식으로 scan-done-book-stamped.svg(200ms 뒤 도장 250ms + 번짐) · nearby-ask-location-radar-bowl-pins.svg(1.2s 반복) · scan-loading-photo-scan.svg(1.2s · 3.6s 반복)가 앱 CSS 밖에서 움직인다. 성취 순간 보상은 규칙(14절 19행)대로 이미 있어 새 움직임은 필요 없다 — 체계와 인벤토리가 그림 안 움직임을 빠뜨린 것이 문제.
- 제안: (체계) 모션 체계 표에 「그림 파일 안 움직임」 칸을 두어 시간 · 이징 · reduced 를 앱 규칙과 같은 단계로 맞춘다(지금 값 250ms · enter 는 체계 안). 첫 기록 도장은 캡처 창을 늘려 다시 찍어 확인. 토스트와 동시에 시작하지 않는 규칙(design-rules 354행)도 이때 확인.
- 담당: rules-builder(체계) · graphic · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md §6 · 14절 (그림 안 움직임을 체계 표에 포함)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

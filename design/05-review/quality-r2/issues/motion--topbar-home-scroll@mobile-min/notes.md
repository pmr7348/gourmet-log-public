<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-006 · Polish · topbar-home-scroll (both)
- 근거 태그: llm-inferred
- 현상: 기록함 스크롤 시 99ms 한 프레임에 상단 바 아래 구분선이 생긴다(390 · 360 같음). 선 하나라 거슬림은 적지만 M2-005 와 다른 시간표다.
- 제안: (체계) M2-005 와 같은 「상단 바 바뀜」 규칙 안에서 구분선만 100ms(d2) 투명도로. reduced: 즉시.
- 담당: rules-builder(체계) · prototype-builder · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md (상단 바 절)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

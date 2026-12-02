<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-012 · Polish · search-clear (390)
- 근거 태그: law:선택적 주의 · llm-inferred
- 현상: 검색어 지우기 99ms 에 결과가 최근 검색어 · 최근 기록으로 즉시 바뀐다(바뀜 자체는 분명). 다만 최근 기록 썸네일이 99ms 엔 빈칸 → 132 · 165 · 198ms 에 한 장씩 툭툭 나타난다(자리 바탕 없음).
- 제안: (체계) 「그림 나타남」: 그림 칸에 자리 바탕(paper-weak)을 미리 깔고, 그림이 다 받아지면 150ms 투명도. reduced: 즉시.
- 담당: prototype-builder · rules-builder(체계) · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md (그림 나타남 규칙)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

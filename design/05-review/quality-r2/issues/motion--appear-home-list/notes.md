<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-014 · Polish · appear-home-list · appear-nearby · appear-search-results (390)
- 근거 태그: usability:반응성 · llm-inferred
- 현상: 처음 열 때 0~792ms 흰 화면 → 858ms 종이색 빈 화면 → (nearby 990ms) 뼈대 순으로 보인다. 흰색 → 종이색 바뀜은 index.html 바탕이 흰색이라 앱이 뜨기 전 한 번 번쩍인다. 캡처 창(1000ms)이 짧아 뼈대 → 실제 목록 전환은 세 화면 모두 찍히지 않았다 — 판정 보류. 코드상 loading → ready 는 즉시 교체이고, select-rating 의 66→99ms 프레임으로 보면 뼈대와 실제 화면의 자리 · 크기가 맞아 밀림은 없다.
- 제안: index.html(html · body) 바탕을 종이색 토큰 값으로 두어 첫 화면 흰 번쩍임을 없앤다. 뼈대 → 목록은 즉시 교체 유지(체계: 「데이터 도착은 즉시, 그림만 M2-012 규칙」). 캡처 창을 2000ms 로 늘려 다시 찍는다.
- 담당: prototype-builder · 체계로 묶임: 아니오
- 설계 파일 변경: 없음 (코드만)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

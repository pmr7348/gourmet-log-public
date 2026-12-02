<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-005 · Minor · topbar-photo-scroll (both)
- 근거 태그: law:선택적 주의 · usability:변화제시성 · llm-inferred
- 현상: 사진 상세에서 스크롤하면 99ms 프레임에 상단 바가 아직 투명 + 원형 바탕 단추인 채로 본문 글(「평가 남기지 않아도 돼요」 줄 · 칩)이 뒤로 비쳐 뒤로 단추와 겹치고, 132ms 에 종이 바탕 + 제목으로 한 번에 바뀐다(360 은 99ms 한 프레임). 화면 맨 위 넓은 면이 순간적으로 통째로 바뀌어 눈이 끌리고, 감시 요소(IntersectionObserver) 판정이 한 프레임 늦어 겹침이 보인다. 손으로 천천히 끌 때는 바뀌는 경계에서 매번 툭 바뀐다.
- 제안: (체계) 「상단 바 바뀜」: 사진 아래 끝 56px 구간을 지나는 동안 스크롤 위치에 맞춰 종이 바탕 투명도 0→1 · 원형 바탕 1→0 · 제목은 투명도 + 4px 위로(스크롤 연동). 스크롤 연동이 어려우면 150ms(d3) easing 교차 전환. 바뀌는 시점은 사진이 바 아래로 들어가기 전으로 당겨 글이 투명 바 뒤로 비치지 않게. reduced: 지금처럼 즉시.
- 담당: rules-builder(체계) · prototype-builder · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md (상단 바 절 「전환은 즉시」 문장 교체)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

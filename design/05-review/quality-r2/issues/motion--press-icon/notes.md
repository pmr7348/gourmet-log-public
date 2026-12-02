<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-004 · Minor · press-chip · press-button · press-icon · press-row (390)
- 근거 태그: usability:반응성 · usability:일반화 가능성 · usability:행동유도성
- 현상: 눌림 피드백이 부품마다 세기 · 속도가 다르다. press-row(앱 .press 행): 66ms 에 행 전체 바탕이 즉시 바뀐다(4805px) — 가장 분명하다. press-button(SEED 큰 버튼): 99~231ms 에 걸쳐 2px 줄어들 뿐 색 차이는 거의 안 보인다. press-icon(지도 아이콘): 33ms 부터 옅은 바탕이 비치고 198ms 에야 판별 기준을 넘는다. press-chip(평가 칩): 분석상 「없음」이지만 132ms · 231ms 프레임에 아주 옅은 회색 바탕이 보인다 — outlineStrong 칩은 눌림 바탕이 bg-transparent-pressed 라 종이 바탕 위 차이가 픽셀 판별 기준(12/255) 아래이고, 마우스는 hover 바탕이 눌림과 같아 누르기 전부터 켜져 있다. 크기 줄임은 SEED 동적 크기(2px)라 칩에서는 거의 안 보인다. 33ms 판정: 화면 복사 프레임 자체가 1~2칸 늦어 33ms 안 여부는 잴 수 없다 — 같은 조건에서 행은 66ms · 버튼 99ms · 아이콘 198ms 순으로 보였다.
- 제안: (체계) 「눌림」 한 규칙: 누르는 순간 즉시(0~50ms, d1) 눌림 바탕 · 손 뗄 때 150ms(d3) easing 으로 돌아감. 종이 바탕 위 투명 부품(칩 outline · 아이콘 · 텍스트 버튼)은 눌림 바탕을 한 단계 진한 토큰(bg-neutral-weak-pressed 급)으로. 크기 줄임은 SEED 버튼 · 칩에만(지금 값 유지), 행 · 카드는 바탕만. 앱 .press · .row-press · .social-login · .notif-toggle 도 같은 시간표로 맞춘다. reduced: 바탕 색만, 즉시.
- 담당: rules-builder(체계) · prototype-builder · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md (눌림 규칙 · 눌림 바탕 토큰)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

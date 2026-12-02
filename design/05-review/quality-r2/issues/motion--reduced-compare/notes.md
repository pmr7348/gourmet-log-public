<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-003 · Major · reduced-motion 전역 규칙 (app.css:217) — Skeleton · ProgressCircle 반복 움직임 (both)
- 근거 태그: pyramid-2 · usability:개인화
- 현상: 캡처 없음 — 코드 판정. 움직임 줄이기 전역 규칙이 animation-duration · transition-duration 만 0.01ms 로 바꾸고 animation-iteration-count 는 그대로다. 그래서 반복(infinite) 움직임 — SEED Skeleton 빛 띠(slide-x 1500ms 반복) · ProgressCircle 회전(1200ms 반복, CandidateRow · settings · Spinner) — 은 꺼지지 않고 0.01ms 주기로 계속 돈다. 프레임마다 위치가 제멋대로 정해져 빛 띠 · 원호가 떨리거나 깜빡여 보일 수 있다(움직임을 줄여 달라는 사용자에게 오히려 깜빡임). 스캔선만 따로 animation:none 이라 멈춘다(art-scanline@reduced 확인). reduced 캡처는 스캔선 · 올리기 시트 · 토스트 셋뿐이라 뼈대 · 진행 원은 확인되지 않았다 — 확신이 중간이라 Critical 후보에서 Major 로 둔다.
- 제안: (체계) reduced 규칙에 animation-iteration-count: 1 !important 를 더하고, 반복 움직임은 부품마다 정지 모습을 정한다: Skeleton → 빛 띠 없는 고정 바탕 · ProgressCircle → 고정 원호 + 투명도 맥박(1.2s, 위치 이동 없음) 또는 「불러오는 중」 글자. 이후 reduced 캡처에 home.loading · nearby.loading · settings(진행 원) 를 더해 확인한다.
- 담당: rules-builder(체계) · prototype-builder · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md §6 모션 (움직임 줄이기 = 반복 움직임 정지 모습)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

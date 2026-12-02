<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-011 · Minor · art-onboarding-next (390)
- 근거 태그: usability:변화제시성 · law:제이콥의 법칙 · llm-inferred
- 현상: 「다음」을 누르면 33 · 66ms 프레임에서 사진 자리가 비어(도장만 떠 있음) 글은 이미 2쪽인데 그림이 없고, 99ms 에 사진 위쪽 절반만 그려졌다가 132ms 에 다 찬다 — 다음 쪽 그림을 미리 불러오지 않아 생기는 빈칸 · 반쪽 그리기. 쪽이 넘어가는 방향 표시는 쪽 점 폭(200ms)뿐이고 글 · 그림은 그 자리에서 바뀐다.
- 제안: 다음 쪽 그림을 미리 불러온다(이미지 미리 받기). (체계) 「쪽 넘김」: 새 쪽이 오른쪽에서 24px 들어오며 투명도 250ms(d5 · enter), 이전 쪽은 150ms 투명도로 나감 — 방향을 알리는 최소 움직임. reduced: 이동 없이 150ms 투명도 교차 또는 즉시.
- 담당: prototype-builder · rules-builder(체계) · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md (쪽 넘김 규칙)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

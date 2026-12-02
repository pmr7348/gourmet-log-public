<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-013 · Polish · art-notification-expand (390)
- 근거 태그: llm-inferred
- 현상: 알림 카드 펼침은 33~231ms 에 걸쳐 aspect-ratio 200ms(enter)로 매끄럽게 커진다. 다만 평가 단추가 33 · 66ms 엔 글자만, 99ms 에 아이콘이 뒤늦게 붙어 단추 모양이 두 번 바뀐다(아이콘 그림을 펼칠 때 처음 받음).
- 제안: 아이콘을 접힌 상태에서 미리 불러오거나 단추를 투명도 150ms 로 함께 나타나게(M2-012 「그림 나타남」과 같은 규칙). 펼침 시간 · 이징은 지금 값 유지.
- 담당: prototype-builder · 체계로 묶임: 예
- 설계 파일 변경: 없음 (코드만)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

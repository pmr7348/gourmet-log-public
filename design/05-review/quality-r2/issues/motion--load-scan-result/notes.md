<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-009 · Minor · load-scan-result (scan.loading → done) (both)
- 근거 태그: law:도허티 임계 · law:목표 구배 효과 · usability:반응성
- 현상: 캡처 없음 (msw 시나리오 한계) — 코드 판정. 진행 상태를 700ms 마다 다시 받고(scan/index.tsx setTimeout 700) 진행 막대는 폭 200ms(d4 · enter)로만 움직여, 막대가 0.2초 움직이고 0.5초 멈추는 걸음을 되풀이한다. 퍼센트 숫자도 700ms 마다 건너뛴다. 완료 응답이 오면 막대가 100% 에 닿는 모습 없이 즉시 완료 화면으로 바뀐다. 완료 그림(scan-done-book-stamped.svg)은 200ms 뒤 도장이 찍히는 250ms 움직임이 파일 안에 있어 끝 장면 보상은 있다.
- 제안: (체계) 「진행 표시」: 막대 폭 전환을 다시 받는 간격과 같게(700ms linear) 해 끊김 없이 차오르게. 완료 시 막대를 100% 로 채우고 약 300ms 머문 뒤 완료 화면으로(교체는 150ms 투명도). reduced: 막대 폭 즉시 · 완료 교체 즉시.
- 담당: rules-builder(체계) · prototype-builder · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md §6 (진행 바 채움 「d4 + enter」 문장 교체)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

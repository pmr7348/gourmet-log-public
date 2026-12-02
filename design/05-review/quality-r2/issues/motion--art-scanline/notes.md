<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-008 · Minor · art-scanline (+ load-receipt-result 사진 위 스캔선) (390)
- 근거 태그: usability:반응성 · law:도허티 임계
- 현상: (1) 사용자가 고른 실제 사진 위에서는 스캔선(fg-neutral 먹색 4px)이 어두운 사진 결과 섞여 -66~0ms 프레임에서 거의 보이지 않는다 — 사진 아래쪽 탁자 그림자와 구분이 안 된다. 읽는 중 유일한 움직임이라 「멈췄나」로 보일 수 있다. (2) reduced 에서는 선이 사진 가운데에 멈춰(전 프레임 동일) 영수증을 가로지르는 취소선처럼 보이고, 진행 중이라는 표시가 글 한 줄뿐이다. 그림 영수증(art-scanline 기본)에서는 6%→92% 왕복 1.2s ease-in-out 이 잘 보인다.
- 제안: 선에 종이색 2px 테두리(또는 선 위쪽으로 옅은 띠 — receipt-loading-scan-line.svg 의 반투명 띠와 같은 문법)를 더해 어떤 사진 위에서도 보이게. 시간 · 이징은 지금 값 유지. reduced: 선을 숨기고 사진 위 옅은 띠의 투명도만 1.2s 로 오르내리기(위치 이동 없음) 또는 글 옆 점 셋 투명도.
- 담당: prototype-builder · graphic · 체계로 묶임: 아니오
- 설계 파일 변경: design/03-rules/design-rules.md 14절 15a (스캔선 모양 · reduced 정지 모습)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

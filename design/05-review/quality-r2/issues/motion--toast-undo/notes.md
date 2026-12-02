# motion--toast-undo

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/toast-undo/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-009 · Minor · 개별
- 대상: toast-undo · 크기 390
- 근거: usability:오류회복성 · usability:변화제시성
- 현상: 되돌리기를 누르면 66ms 한 칸에 화면이 원래 상태(식당 못 찾음 · 식당 정하기 버튼)로 바뀌는데, 사라지는 중인 토스트가 새로 생긴 「식당 정하기」 버튼 위에 겹쳐 보인다(66ms). 13-4 규칙대로 「되돌렸어요」 토스트는 띄우지 않는데(되돌린 결과가 화면에 보이면 생략), 결과가 바뀌는 순간에 아무 움직임이 없어 무엇이 되돌아갔는지 짚기 어렵다.
- 제안: 토스트를 먼저 내리고(100ms) 그 뒤 화면 상태를 바꾼다. 되돌아온 덩어리(상태 글 · 하단 바)는 M1-008 과 같은 150ms 크로스페이드. 강조 장식은 넣지 않는다. reduced: 순서만 유지, 즉시 교체.
- 담당: prototype-builder · 설계 파일: 변경 없음

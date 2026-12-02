# motion--toast-show

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/toast-show/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-006 · Major · 체계
- 대상: toast-show, toast-show@mobile-min, nav-receipt-to-visit · 크기 both
- 근거: usability:일반화 가능성 · law:선택적 주의
- 현상: 토스트가 자리를 잡은 뒤 다시 움직인다. toast-show(390)는 132ms 에 흐릿하게 나타난 뒤 198~264ms 동안 아래로 내려앉는다 — 하단 바가 두 줄(식당 정하기 + 링크 둘)에서 한 버튼으로 줄어들며 스낵바 영역 bottom 이 200ms 따라 움직이기 때문이다. 360 도 198~330ms 같은 현상. nav-receipt-to-visit 은 반대로 66ms 에 뼈대 위 낮은 자리에 나타났다가 198~330ms 하단 바가 생기며 위로 밀려 올라간다. design-rules.md 13-4 는 「아래에서 x2 올라오며 나타남 d4(200ms) + enter」인데 실제 나타남은 SEED seed-enter 150ms 이고 방향도 상황마다 위 · 아래로 다르다.
- 제안: 토스트는 하단 바 배치가 끝난 뒤(바 높이가 정해진 다음 프레임)에 띄우고, 나타나는 중에는 영역 bottom 전환을 걸지 않는다(바 높이 변화는 토스트가 없을 때만 따라간다). 나타남은 항상 아래에서 조금 올라오며 페이드. [체계] 토스트 시간을 SEED 150ms 로 둘지 13-4 의 d4 200ms 로 둘지 하나로 정해 13-4 를 고친다. reduced: 이동 없이 즉시(지금 동작 유지).
- 담당: rules-builder · 설계 파일: design-rules.md 13-4 (토스트 모션 시간 · 바 높이 변화 중 순서)

## M1-008 · Minor · 체계
- 대상: toast-show, toast-show@reduced · 크기 390
- 근거: usability:변화제시성 · law:선택적 주의
- 현상: 「식당 없이 두기」를 누르면 같은 화면에서 상태만 바뀌는데(식당 못 찾음 → 식당 미정, 하단 바 두 줄 → 한 버튼) 기본 캡처는 132ms 한 칸에 위쪽 글 · 버튼 · 하단 바가 동시에 바뀌고, reduced 캡처는 66ms 에 화면 전체가 뼈대로 바뀌었다가 132ms 에 다시 그려진다(같은 동작에서 다시 불러오기 깜빡임). 무엇이 바뀌었는지 짚어 주는 움직임이 없어 토스트 문장에만 기대게 된다.
- 제안: 같은 화면 안 상태 변경은 다시 불러오지 않고(뼈대 금지) 바뀐 덩어리만 120~150ms 크로스페이드, 하단 바 높이 변화는 200ms exit 이징으로 접는다. reduced: 즉시 교체하되 뼈대 깜빡임 없음.
- 담당: prototype-builder · 설계 파일: 변경 없음

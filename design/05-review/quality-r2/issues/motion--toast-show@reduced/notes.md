# motion--toast-show@reduced

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/toast-show@reduced/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-008 · Minor · 체계
- 대상: toast-show, toast-show@reduced · 크기 390
- 근거: usability:변화제시성 · law:선택적 주의
- 현상: 「식당 없이 두기」를 누르면 같은 화면에서 상태만 바뀌는데(식당 못 찾음 → 식당 미정, 하단 바 두 줄 → 한 버튼) 기본 캡처는 132ms 한 칸에 위쪽 글 · 버튼 · 하단 바가 동시에 바뀌고, reduced 캡처는 66ms 에 화면 전체가 뼈대로 바뀌었다가 132ms 에 다시 그려진다(같은 동작에서 다시 불러오기 깜빡임). 무엇이 바뀌었는지 짚어 주는 움직임이 없어 토스트 문장에만 기대게 된다.
- 제안: 같은 화면 안 상태 변경은 다시 불러오지 않고(뼈대 금지) 바뀐 덩어리만 120~150ms 크로스페이드, 하단 바 높이 변화는 200ms exit 이징으로 접는다. reduced: 즉시 교체하되 뼈대 깜빡임 없음.
- 담당: prototype-builder · 설계 파일: 변경 없음

## M1-013 · Polish · 체계
- 대상: sheet-upload-open@reduced, toast-show@reduced, reduced-compare · 크기 390
- 근거: usability:개인화 · llm-inferred
- 현상: reduced-motion 은 실제로 걸린다 — 올리기 시트는 165ms 한 칸에 완성(0.01ms), 토스트도 0.01ms, 스캔선 정지(reduced-compare 3장 확인). 다만 전역 규칙이 페이드까지 모두 0 으로 만들어 시트 · 어둠 · 토스트가 한 프레임에 툭 나타난다. 움직임 줄이기는 이동 · 확대를 줄이는 설정이라 짧은 페이드는 남겨도 된다. 또 reduced 에서도 뼈대 깜빡임(M1-008)은 그대로다.
- 제안: [체계] reduced 에서 이동 · 크기 변화는 끄고, 투명도 변화는 100~150ms 로 남긴다(시트 · 어둠 · 토스트 · 화면 전환 대체). 반복 움직임(뼈대 빛 띠 · 스캔선)은 지금처럼 정지.
- 담당: rules-builder · 설계 파일: design-rules.md (reduced 대체 규칙)

# motion--sheet-pin-open

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/sheet-pin-open/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-011 · Minor · 개별
- 대상: sheet-pin-open · 크기 390
- 근거: ref:naver · ref:walkon · usability:변화제시성
- 현상: 지도 핀을 누르면 99~363ms 동안 지도 전체가 어두워지고 핀 시트가 올라온다. 고른 핀의 선택 표시(그림자 150ms)도 어둠 아래에 깔려 어느 핀을 골랐는지 흐려진다. 레퍼런스는 지도를 그대로 둔다(analysis cmp-01: naver · walkon 「지도 그대로」).
- 제안: 핀 미리보기 시트는 어둠 없이(비모달) 올리고, 고른 핀이 커지는 변화(150ms enter)가 보이게 둔다. 시트 시간은 SEED 300/200 그대로. reduced: 즉시.
- 담당: rules-builder · 설계 파일: design-rules.md (지도 핀 시트 어둠 여부)

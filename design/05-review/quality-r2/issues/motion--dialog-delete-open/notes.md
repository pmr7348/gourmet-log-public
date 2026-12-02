# motion--dialog-delete-open

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/dialog-delete-open/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-010 · Minor · 체계
- 대상: dialog-delete-open · 크기 390
- 근거: law:선택적 주의
- 현상: 더 보기 시트에서 지우기를 누르면 시트가 내려가는 동안(99~264ms) 지우기 확인 창이 99ms 에 이미 거의 다 보인다. 내려가는 시트 · 나타나는 창 · 어둠 두 겹(시트 어둠 fade-out 200ms + 창 어둠 100ms)이 한꺼번에 움직여 위아래가 동시에 바뀐다.
- 제안: [체계] 겹침 화면을 바꿔 띄울 때는 앞 것이 반쯤 내려간 뒤(약 100ms) 다음 것을 띄우고, 어둠은 한 겹으로 이어 쓴다(어둠을 껐다 켜지 않음). reduced: 즉시 교체.
- 담당: rules-builder · 설계 파일: design-rules.md (겹침 화면 교체 순서)

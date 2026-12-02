# motion--nav-home-to-search

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/nav-home-to-search/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-003 · Minor · 개별
- 대상: nav-home-to-search · 크기 390
- 근거: usability:반응성 · usability:일반화 가능성 · law:도허티 임계
- 현상: 66~330ms 동안 검색 바만 있고 아래가 비어 있다(뼈대도 없음). 396ms 한 칸에서 최근 검색 칩 · 최근 기록 목록이 한꺼번에 나타난다. 다른 화면은 뼈대를 쓰는데 검색만 빈 화면이라 일관되지 않고, 마지막에 덩어리가 튀어나온다.
- 제안: M1-002 로딩 규칙을 그대로 따른다(빈 화면 대신 앞 화면 유지 또는 같은 뼈대). 내용이 들어올 때 120~150ms 페이드. 검색 입력 칸은 전환 직후 바로 보이게 둔다(지금처럼).
- 담당: prototype-builder · 설계 파일: 변경 없음

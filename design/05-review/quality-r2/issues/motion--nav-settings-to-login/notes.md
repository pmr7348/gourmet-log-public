# motion--nav-settings-to-login

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/nav-settings-to-login/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-004 · Major · 개별
- 대상: nav-settings-to-login · 크기 390
- 근거: law:선택적 주의 · ref:seukku · usability:예측가능성
- 현상: 설정의 계정 줄을 누르면 66~132ms 화면 전체가 흰 빈 화면 → 198~264ms 설정 뼈대 위로 로그인 시트가 올라오기 시작 → 330ms 에 뒤 화면이 진짜 설정으로 다시 그려진다. 시트가 올라오는 동안 뒤 화면이 세 번 바뀐다. 레퍼런스(ref:seukku, analysis ux-13)는 가치 화면을 뒤에 둔 채 시트만 올라오는데, 여기서는 뒤 화면이 사라졌다 다시 나타나 페이지를 떠난 것처럼 보인다.
- 제안: 로그인은 주소가 바뀌어도 뒤 화면(설정)을 그대로 두고 시트만 올린다(배경 화면 유지 라우팅 — 모달 라우트). 시트는 SEED 기본 300ms 그대로. 뒤 화면은 다시 불러오지 않는다. reduced: 시트 즉시 표시.
- 담당: prototype-builder · 설계 파일: 변경 없음

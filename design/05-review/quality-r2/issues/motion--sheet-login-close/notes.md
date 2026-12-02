# motion--sheet-login-close

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/sheet-login-close/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-005 · Major · 개별
- 대상: sheet-login-close · 크기 390
- 근거: usability:일반화 가능성 · law:선택적 주의
- 현상: Esc 로 로그인 시트를 닫으면 내려가는 움직임 없이 66ms 한 칸에 시트와 어둠이 사라지고 설정 뼈대가 보인 뒤 99ms 에 설정이 다시 그려진다. declaredAnimations 에 시트 닫힘(drawer-slide-to-bottom · fade-out)이 없다. 다른 시트 닫힘(sheet-more-close · sheet-picker-close · sheet-upload-close)은 모두 200ms 동안 내려가는데 로그인만 다르다 — design-rules.md 「SEED 컴포넌트 기본 모션을 그대로 쓴다」와도 어긋난다.
- 제안: M1-004 와 같은 원인(로그인이 화면 교체). 닫기를 「시트 닫힘 200ms 가 끝난 뒤 주소 되돌리기」로 바꾸고 뒤 화면을 다시 불러오지 않는다. reduced: 즉시 닫힘.
- 담당: prototype-builder · 설계 파일: 변경 없음

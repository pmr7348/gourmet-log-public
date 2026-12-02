# motion--nav-home-to-visit

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/nav-home-to-visit/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-001 · Major · 체계
- 대상: nav-home-to-visit, nav-visit-back, nav-home-to-map, nav-home-to-search, nav-home-to-settings, nav-receipt-to-visit, nav-register-to-visit · 크기 both
- 근거: law:제이콥의 법칙 · law:멘탈 모델 · usability:예측가능성 · usability:변화제시성
- 현상: 화면 전환 8종 모두 한 칸(33ms) 안에 화면 전체가 통째로 바뀐다. nav-home-to-visit 은 0ms 기록함 → 66ms 뼈대 화면으로 바로 갈아 그려지고, nav-visit-back 은 0ms 방문 상세 → 66ms 빈 화면 → 198ms 기록함이다. 앞으로 가기와 뒤로 가기가 띠에서 구별되지 않는다 — 방향이 없어서 깊이 들어갔는지 돌아왔는지를 움직임으로 알 수 없다. declaredAnimations 에 화면 전환 애니메이션이 없다(스낵바 영역 bottom · 뼈대 빛 띠뿐).
- 제안: [체계] 화면 위계에 따른 전환 2종을 정한다. ① 들어가기(목록 → 상세 → 고치기, 기록함 → 지도/검색/설정): 새 화면이 오른쪽에서 밀려 들어오고 앞 화면은 왼쪽으로 조금(약 1/4) 밀리며 살짝 어두워짐, 약 250ms(d5) · enter 이징. ② 돌아가기(< · 뒤로): 정확히 반대 방향, 약 200ms(d4) · exit 이징 — 닫힘이 열림보다 빠르게. 같은 위계 옆 이동이 생기면 짧은 페이드(150ms)로 구분. 구현은 View Transition API(라우터 key 교체 시 방향 데이터 속성) 권장. reduced: 이동 없이 100ms 페이드 또는 즉시.
- 담당: rules-builder · 설계 파일: design-rules.md (모션 절 신설 — 화면 전환 종류 · 시간 · 이징 · 방향), visual-spec.json (전환 토큰)

## M1-002 · Major · 체계
- 대상: nav-home-to-visit, nav-home-to-settings, nav-visit-back, nav-receipt-to-visit, nav-register-to-visit · 크기 390
- 근거: law:도허티 임계 · law:선택적 주의 · usability:반응성
- 현상: 화면에 들어갈 때마다 뼈대(skeleton)가 아주 짧게 번쩍인다. nav-home-to-visit 은 66ms 한 칸만 뼈대 → 132ms 완성, nav-home-to-settings 66ms 한 칸, nav-visit-back 은 66ms 빈 화면 + 132ms 뼈대 → 198ms 목록, nav-receipt-to-visit 은 66~132ms 뼈대 → 198ms 사진 없는 본문 → 264ms 사진이 한 번에 뜬다(세 번 갈아 그림), nav-register-to-visit 은 132~264ms 뼈대 → 330ms 완성. 0.4초 안에 끝나는 응답인데 뼈대 → 본문 → 사진으로 2~3번 바뀌어 깜빡임으로 읽힌다.
- 제안: [체계] 로딩 표시 규칙: 응답이 약 150~200ms 안이면 뼈대를 보이지 않는다(앞 화면 유지 또는 종이 바탕). 뼈대를 한 번 보이면 최소 약 300ms 보이고 본문은 120~150ms 페이드로 바꾼다. 사진은 자리(회색 칸)를 먼저 두고 불러지면 150ms 페이드. 화면 전환(M1-001)과 함께 걸어 전환 중에 데이터가 도착하게 한다. reduced: 페이드 대신 즉시 교체(깜빡임 방지 지연 규칙은 그대로).
- 담당: rules-builder · 설계 파일: design-rules.md (로딩 표시 지연 · 최소 표시 시간)

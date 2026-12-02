# motion--nav-register-to-visit

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/nav-register-to-visit/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-002 · Major · 체계
- 대상: nav-home-to-visit, nav-home-to-settings, nav-visit-back, nav-receipt-to-visit, nav-register-to-visit · 크기 390
- 근거: law:도허티 임계 · law:선택적 주의 · usability:반응성
- 현상: 화면에 들어갈 때마다 뼈대(skeleton)가 아주 짧게 번쩍인다. nav-home-to-visit 은 66ms 한 칸만 뼈대 → 132ms 완성, nav-home-to-settings 66ms 한 칸, nav-visit-back 은 66ms 빈 화면 + 132ms 뼈대 → 198ms 목록, nav-receipt-to-visit 은 66~132ms 뼈대 → 198ms 사진 없는 본문 → 264ms 사진이 한 번에 뜬다(세 번 갈아 그림), nav-register-to-visit 은 132~264ms 뼈대 → 330ms 완성. 0.4초 안에 끝나는 응답인데 뼈대 → 본문 → 사진으로 2~3번 바뀌어 깜빡임으로 읽힌다.
- 제안: [체계] 로딩 표시 규칙: 응답이 약 150~200ms 안이면 뼈대를 보이지 않는다(앞 화면 유지 또는 종이 바탕). 뼈대를 한 번 보이면 최소 약 300ms 보이고 본문은 120~150ms 페이드로 바꾼다. 사진은 자리(회색 칸)를 먼저 두고 불러지면 150ms 페이드. 화면 전환(M1-001)과 함께 걸어 전환 중에 데이터가 도착하게 한다. reduced: 페이드 대신 즉시 교체(깜빡임 방지 지연 규칙은 그대로).
- 담당: rules-builder · 설계 파일: design-rules.md (로딩 표시 지연 · 최소 표시 시간)

## M1-007 · Minor · 체계
- 대상: nav-receipt-to-visit, nav-register-to-visit · 크기 390
- 근거: usability:변화제시성 · law:선택적 주의
- 현상: 결과 토스트가 도착 화면보다 먼저 뜬다. nav-receipt-to-visit 은 66~132ms 뼈대 위에, nav-register-to-visit 은 132~264ms 뼈대 위에 토스트가 이미 보인다. 무엇이 바뀌었는지 보이기 전에 「바뀌었다」고 먼저 말하고, 그 뒤 화면이 갈아 그려져 시선이 두 곳으로 갈린다.
- 제안: 화면을 옮긴 뒤 띄우는 결과 토스트는 도착 화면 본문이 그려진 다음(전환 끝 + 약 100ms)에 나타나게 한다. [체계] 「전환 → 내용 → 결과 알림」 순서를 모션 규칙에 적는다. reduced: 같은 순서, 움직임만 없음.
- 담당: prototype-builder · 설계 파일: design-rules.md (전환과 토스트 순서 한 줄)

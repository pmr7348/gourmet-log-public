# map--default--location-unsupported-toast — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (map--default--location-unsupported-toast)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `map--default--location-unsupported-toast@mobile.png` · `map--default--location-unsupported-toast@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `map--default--location-unsupported-toast@mobile--marked.png` · `map--default--location-unsupported-toast@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-031 | rv-q94 | map.default.location-unsupported-toast | both | ux | Minor | ui-detail:E · llm-inferred | 여는 방법이 거부 창과 같은 「현재 위치 누르기」이고 어느 것이 뜰지는 같은 창 안 누른 횟수(localStorage)가 정한다 — measure 4회(두 토스트 × 두 크기) 모두 「겹침 화면을 열지 못함」 FAIL. 캡처는 순서에 기대어 찍혀 재현 · 수치 증거가 되지 않는다(location-out-of-range-toast 도 같음) | 겹침마다 따로 열리게(주소 조각 등) 여는 방법을 바꾸고 routes.json · screens.json 을 맞춘다 | prototype-builder · structure-builder | design/02-structure/screens.json | 보임 — routes.json 의 location-unsupported-toast · location-out-of-range-toast 여는 방법이 여전히 「current-location-button 누르기」 하나 — 거부 창과 같은 조작이라 따로 열 수 없음 그대로. 박스: 토스트 · 현재 위치 버튼 |
<!-- carry:end -->

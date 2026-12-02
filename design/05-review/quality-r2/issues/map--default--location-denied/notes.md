# map--default--location-denied — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (map--default--location-denied)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `map--default--location-denied@mobile.png` · `map--default--location-denied@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `map--default--location-denied@mobile--marked.png` · `map--default--location-denied@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-030 | rv-q93 | map.default.location-denied | both | writing | Minor | writing:원칙8 · usability:정확성 · ui-detail:G | 다시 물을 수 있을 때만 뜨는 두 버튼 창인데 본문은 「브라우저 설정에서 … 허용으로 바꾸면」 — 버튼 「위치 허용하기」(이 자리에서 다시 물음)와 어긋난다. 같은 본문이 두 크기 모두 「…허용으로 / 바꾸면…」 구 가운데서 꺾인다(높이 38, 측정 design/05-review/quality-r1/verify-r3/evidence/V3D-* location-denied) | 「위치를 허용하면 지도에서 내 자리를 볼 수 있어요」처럼 고치고(ux-writer, content.json screens.map.default.location-denied-body), 뜻 단위 꺾임을 다시 확인(prototype-builder) | ux-writer → prototype-builder | design/03-rules/content.json | 보임 — 본문 「브라우저 설정에서 위치를 허용으로 / 바꾸면…」(두 크기 꺾임) ↔ 버튼 「위치 허용하기」 그대로. content.json 687줄 문구 그대로 |
<!-- carry:end -->

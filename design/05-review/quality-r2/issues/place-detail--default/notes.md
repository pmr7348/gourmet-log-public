# place-detail--default — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (place-detail--default)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `place-detail--default@mobile.png` · `place-detail--default@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `place-detail--default@mobile--marked.png` · `place-detail--default@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 스크롤 끝 화면: `place-detail--default@mobile-min--scroll-end.png` · `place-detail--default@mobile-min--scroll-end--marked.png` (출처 design/05-review/quality-r1/verify-r4/evidence/V4T-scroll--place-detail-default--end@mobile-min.png — 같은 코드 해시)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-007 | rv-q51 | place-detail.default | both | visual | Minor (Polish) | law:근접의 법칙 · llm-inferred | 「지도에서 보기」 눌림 상자 패딩 + 구역 간격이 더해져 다음 구역까지 다른 구역 사이보다 넓게 빈다(측정 design/05-review/quality-r1/verify/evidence/VC-pd--place-detail--default@mobile--audit.json) | 아래 구역 간격을 패딩만큼 줄인다 | prototype-builder | 없음 | 보임 — 「지도에서 보기」 아래 ~ 「이 식당에서 먹은 메뉴」 사이가 다른 구역 사이보다 넓게 비어 보임 그대로 (눈대중 · 수치는 r1 측정 VC-pd 그대로 — 이번에 다시 재지 않음) |
| R2C-025 | rv-q88 | place-detail.default | 360 | visual | Minor | llm-inferred | 360 에서 사진을 지나면 바에 「을지면옥」이 나오는데 최대 스크롤이 그 지점이라 바 제목과 본문 이름이 위아래로 붙은 채 멈춘다. 13-14 ④ 가 미리 적어 둔 경우(B 는 visit-detail 에서 같은 구간을 거슬리지 않는다고 판정 — visual-spec pending, 사용자 결정 몫) | 제목이 나오는 시점을 본문 이름 줄 아랫면 기준으로 옮긴다(④ 의 대안) — 사용자 확인 뒤 | rules-builder | design/03-rules/design-rules.md | 보임 — 상태 캡처(맨 위)로는 안 보임 — 같은 해시의 스크롤 끝 화면(verify-r4 V4T-scroll--place-detail-default--end@mobile-min, scrollTop 189 = 최대)에서 바 제목 「을지면옥」(x65 y13, 측정 V4T-scroll.json) 바로 아래 본문 이름이 붙은 채 멈춤 그대로 |
<!-- carry:end -->

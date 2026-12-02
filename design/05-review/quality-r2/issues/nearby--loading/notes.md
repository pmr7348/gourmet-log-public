# nearby--loading — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (nearby--loading)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `nearby--loading@mobile.png` · `nearby--loading@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `nearby--loading@mobile--marked.png` · `nearby--loading@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-029 | rv-q92 | nearby.loading | both | ux | Minor | ui-detail:E · usability:일관성 | 뼈대 썸네일 48(실제 56) · 행 간격 64(실제 97~119) · 거리 칸 · 정렬 줄 없음 · 첫 행 y 64(실제 109) — 13-7 Skeleton 일치 위반(R4 뿌리, rv-q14 수정이 근처에는 닿지 않음). 측정: design/05-review/quality-r1/verify-r3/evidence/V3D-nearby-loading · V3D-nearby-row | PlaceRow 구조대로 뼈대 + 정렬 줄 실물 | prototype-builder | 없음 | 보임 — 뼈대 5행이 썸네일 작고 행 간격 좁음 · 거리 칸 · 정렬 줄 없음 그대로 (nearby.default 행 구조와 대조) |
<!-- carry:end -->

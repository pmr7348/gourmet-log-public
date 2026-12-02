# home--loading — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (home--loading)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `home--loading@mobile.png` · `home--loading@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `home--loading@mobile--marked.png` · `home--loading@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-023 | rv-q86 | home.loading | both | ux | Minor | usability:반응성 · llm-inferred | 뼈대에 「근처에서 가본 곳」 줄 자리가 없어 불러온 뒤 목록이 그만큼 아래로 밀린다(R4 뿌리, 수치는 재지 않음) | 근처 줄 자리를 뼈대에 둔다(13-7 Skeleton 일치) | prototype-builder | 없음 | 보임 — 뼈대가 제목 바로 아래 월 머리부터 시작 — home.default 에 있는 「근처에서 가본 곳」 줄 자리 없음 그대로 (흐름 F8-blocked #3 의 기록함과 대조) |
<!-- carry:end -->

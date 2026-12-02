# search--loading — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (search--loading)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `search--loading@mobile.png` · `search--loading@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `search--loading@mobile--marked.png` · `search--loading@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-002 | rv-q14 | search.loading | both | ux | Minor | usability:반응성 · pyramid-2 | 로딩 뼈대가 실제 화면 구조와 아직 달라 다 불러오면 화면이 튄다: login.loading 시트가 기본보다 크게 낮고 제목·안내가 없어 무엇을 기다리는지 안 보이며 핸들이 뼈대에 겹침 · home.loading 월 머리·타임라인 선 없음, 360 1·4·7행 시작선 어긋남 · visit-detail.loading 한 줄 평가 · 메뉴 머리 · 하단 바 자리 없음 · register-confirm.loading 사진·일시 원장 칸 · 질문 제목 없음 · search.loading 날짜 열 · 월 머리 · 필터 뼈대 없음 · map.loading 회색 원뿐 안내 없음 · nearby.loading 2줄 · 거리 열 없음 ‖ r1 마지막 판정(partial): A·B fixed (home.loading · login.loading · visit-detail.loading 뼈대 일치). C not-fixed: search.loading 뼈대에 날짜 열 · 월 머리 · 필터 자리가 아직 없음 — R4 수정이 기록함 · 방문 상세에만 닿음 | 뼈대를 실제 행·구역과 같은 열 폭 · 높이로 그리고, 화면 머리 · 하단 바 · 고정 글은 그대로 둔다. login 은 버튼 자리만 뼈대로 | prototype-builder | 없음 | 보임 — search.loading 뼈대가 사진 + 두 줄 5행뿐 — 필터 탭 · 월 머리 · 날짜 열 자리 없음 그대로 (두 크기) |
<!-- carry:end -->

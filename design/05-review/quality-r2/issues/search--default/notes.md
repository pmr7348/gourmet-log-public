# search--default — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (search--default)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `search--default@mobile.png` · `search--default@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `search--default@mobile--marked.png` · `search--default@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-017 | rv-q73 | search.default | both | visual | Minor | ui-detail:C · llm-inferred | 칩 글자 칸 높이 48 + × 칸 48×48 이라 칩이 크고, 360 에서 칩 셋이 두 줄로 넘어가 「최근 기록」을 밀어낸다. 측정: design/05-review/quality-r1/verify-r2/evidence/V2C-rvq29--search--default@mobile--audit.json · @mobile-min ‖ r1 마지막 판정(partial): C partial — 높이 48 → 36 고쳐짐. 보이는 알약이 × 눌림 칸 48 까지 감싸 글자 ↔ × 사이가 크게 비고, 360 에서 셋째 칩이 둘째 줄(y 224)로 넘어감 (측정 V3C-topbar--search--default@mobile-min--audit.json) | 보이는 칩은 SEED Chip medium 높이, 눌림 영역만 48 | prototype-builder | 없음 | 보임 — 최근 검색어 칩 글자 ↔ × 사이 빈 곳 그대로, 360 에서 셋째 칩 「수제비」가 둘째 줄로 넘어감 그대로 (박스: V3C-topbar 측정 칩 자리 y180 · 224) |
<!-- carry:end -->

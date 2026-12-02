# visit-detail--default — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (visit-detail--default)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `visit-detail--default@mobile.png` · `visit-detail--default@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `visit-detail--default@mobile--marked.png` · `visit-detail--default@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 스크롤 끝 화면: `visit-detail--default@mobile--scroll-end.png` · `visit-detail--default@mobile--scroll-end--marked.png` (출처 design/05-review/quality-r1/verify-r4/evidence/V4T-scroll--visit-detail-default--end@mobile.png — 같은 코드 해시)
- 스크롤 끝 화면: `visit-detail--default@mobile-min--scroll-end.png` · `visit-detail--default@mobile-min--scroll-end--marked.png` (출처 design/05-review/quality-r1/verify-r4/evidence/V4T-scroll--visit-detail-default--end@mobile-min.png — 같은 코드 해시)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-037 | rv-q100 | visit-detail.default | both | visual | Minor | ui-detail:D · usability:일반화 가능성 | 사진을 지나 종이 바탕이 된 뒤에도 버튼이 원 자리 그대로라 뒤로 아이콘 x25 · 바 제목 x65 · 더 보기 아이콘 오른쪽 끝 365(390) 다. 바로 아래 본문 왼쪽 선(x17)보다 바 제목이 8 안쪽이고, 같은 종이 바탕의 다른 화면(nearby · settings 등 아이콘 x17 · 제목 x57)과도 8 갈린다. 13-14 ④ 「③ 에서 아이콘 크기 · 자리는 그대로」 대로 만든 결과라 코드 위반은 아니다(3라운드 x29 보다 줄어듦, 회귀 아님). 측정: design/05-review/quality-r1/verify-r4/evidence/V4T-scroll.json (visit-detail-default · save-blocked · place-detail-default@mobile-min 의 end) · 화면: design/05-review/quality-r1/verify-r4/evidence/V4T-scroll--visit-detail-default--end@mobile-min.png | ③ 에서 원이 사라질 때 버튼 여백도 그 밖 화면 값(−x3)으로 바꿔 아이콘 x17 · 제목 x57 에 맞출지, 버튼이 움직이지 않는 지금 규칙을 둘지 13-14 ④ 에서 정한다(바꾸면 전환 순간 아이콘이 8 옮겨 간다) | rules-builder | design/03-rules/design-rules.md | 보임 — 상태 캡처(맨 위, 사진 위 원 버튼)로는 안 보임 — 같은 해시의 스크롤 끝 화면에서 뒤로 아이콘 x25 · 바 제목 x65 그대로 (박스: V4T-scroll.json end 측정 자리) |
<!-- carry:end -->

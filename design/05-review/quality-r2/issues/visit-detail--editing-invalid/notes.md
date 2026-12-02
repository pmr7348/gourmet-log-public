# visit-detail--editing-invalid — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (visit-detail--editing-invalid)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `visit-detail--editing-invalid@mobile.png` · `visit-detail--editing-invalid@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `visit-detail--editing-invalid@mobile--marked.png` · `visit-detail--editing-invalid@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-012 | rv-q56 | visit-detail.editing-invalid | both | ux | Minor (Polish) | usability:오류감지성 · llm-inferred | 빈 메뉴 이름을 고친 뒤에도 빨간 테두리 · 오류 문구가 저장을 누를 때까지 남는다 | 칸 값이 규칙을 채우면 그 칸 오류를 바로 지운다 | prototype-builder | 없음 | 보임 — 정지 캡처로는 고친 뒤 모습이 안 보인다 — 코드로 확인: src/screens/visit-detail/Editor.tsx 의 행 onChange 는 setRows 만 하고 오류(errs)는 저장 때만 다시 계산 → 고쳐도 빨간 테두리 · 문구가 남는 동작 그대로. 박스는 오류가 걸린 메뉴 이름 칸 |
<!-- carry:end -->

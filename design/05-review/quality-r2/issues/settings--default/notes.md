# settings--default — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (settings--default)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `settings--default@mobile.png` · `settings--default@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `settings--default@mobile--marked.png` · `settings--default@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-026 | rv-q89 | settings.default | both | ux | Minor | usability:예측가능성 · llm-inferred | 스크롤 약 20~59 구간에서 큰 제목은 가려졌는데 바 제목은 아직 없어 화면 어디에도 「설정」이 보이지 않는다(감시 요소가 글자를 감싼 div). 증거: design/05-review/quality-r1/verify-r3/evidence/C-scroll.json | 감시 기준을 큰 제목 글자 요소 아랫면으로 바꾼다(13-14 ③ 문장 그대로) | prototype-builder | 없음 | 보임 — 정지 캡처로는 스크롤 20~59 구간이 안 보임 — 코드로 확인: src/screens/settings/index.tsx:108 감시 대상(titleEl)이 여전히 큰 제목을 감싼 div → 동작 그대로. 박스는 큰 제목 자리 |
<!-- carry:end -->

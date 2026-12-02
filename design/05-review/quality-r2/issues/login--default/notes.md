# login--default — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (login--default)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `login--default@mobile.png` · `login--default@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `login--default@mobile--marked.png` · `login--default@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-027 | rv-q90 | login.default | both | visual | Minor | usability:예측가능성 · llm-inferred | 시트 뒤 설정 화면에 상단 바 대신 높이 56 으로 고정된 빈 자리가 있어 뒤로 버튼이 없고, 360 에서는 실제 높이(48)보다 8 커서 제목이 아래로 밀린다 — 13-14 ⑤ⓕ(시트를 연 상태에서 상단이 딤에 덮임)를 확인할 수 없다 | behindSheet 에서도 ScreenTopBar 를 그린다 | prototype-builder | 없음 | 보임 — 시트 뒤 설정 화면 상단이 뒤로 없는 빈 자리 그대로 (코드 src/screens/settings/index.tsx:106 behindSheet → 높이 x14 빈 div) |
<!-- carry:end -->

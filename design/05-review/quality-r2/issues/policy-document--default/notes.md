# policy-document--default — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (policy-document--default)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `policy-document--default@mobile.png` · `policy-document--default@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `policy-document--default@mobile--marked.png` · `policy-document--default@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-008 | rv-q52 | policy-document.default | both | ux | Minor (Polish) | law:점진적 공개 · usability:단축성 · llm-inferred | 조항 12개를 한 줄로 이어 스크롤해야 하고 목차 · 맨 위로 가기가 없다 | 조항 목차(앵커)나 조항 번호 | rules-builder · prototype-builder | design/03-rules/design-rules.md (문서 화면 목차 규칙 — 넣을 경우) | 보임 — 조항 12개가 이어진 한 문서 · 문서 머리에 목차 · 조항 번호 · 맨 위로 가기 없음 그대로 |
| R2C-024 | rv-q87 | policy-document.default | both | visual | Minor | usability:일반화 가능성 · llm-inferred | 바 제목 「개인정보 처리방침」 바로 아래에 같은 글자의 문서 제목이 다시 선다(terms 도 같음). 같은 상황인 설정은 큰 제목이 지나간 뒤에야 바 제목을 보여 준다. 13-14 ③ 「그 밖 화면」 대로 만든 결과 | 문서 화면을 13-14 ③ 「큰 제목이 본문에 있는 화면」 줄로 옮긴다 | rules-builder | design/03-rules/design-rules.md | 보임 — 바 제목 「개인정보 처리방침」 바로 아래 같은 글자의 문서 제목 그대로 (두 크기) |
| R2C-028 | rv-q91 | policy-document.default | 390 | responsive | Minor | ui-detail:G | 390 에서 「(카카오 / ·Apple·Google)」 — 둘째 줄이 가운뎃점으로 시작한다 | 세 이름을 nowrap 으로 묶는다 | prototype-builder | 없음 | 보임 — 390 「(카카오 / ·Apple·Google)」 둘째 줄 가운뎃점 시작 그대로. 360 은 「(카카오·Apple·Google)」 한 줄 |
<!-- carry:end -->

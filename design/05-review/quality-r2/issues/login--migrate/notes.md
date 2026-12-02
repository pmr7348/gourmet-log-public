# login--migrate — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (login--migrate)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `login--migrate@mobile.png` · `login--migrate@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `login--migrate@mobile--marked.png` · `login--migrate@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-021 | rv-q84 | login.migrate | 360 | responsive | Minor | ui-detail:G · usability:이해가능성 | 360 에서 「옮기지 않아도 이 / 브라우저 기록은 그대로예요」 — 관형사 「이」가 줄 끝에 홀로 남는다(문장 높이 44, 측정 design/04-build/evidence/V3A-002--login--migrate@mobile-min--audit.json). 13-7a 끝말 묶음 + balance 가 만든 꺾임. 비슷한 예: 360 기록함 확인 필요 상자 「식당을 아직 / 정하지 못한 방문이에요」 | 한 글자 관형사 · 지시어(이 · 그 · 저 · 한)는 뒤 낱말과 묶는다(Sentences 처리). 13-7a 를 보강하면 rules-builder | prototype-builder | 없음 | 보임 — 360 「옮기지 않아도 이 / 브라우저 기록은 그대로예요」 관형사 홀로 줄 끝 그대로 (박스: V3A-002 측정 자리). 390 은 한 줄 |
<!-- carry:end -->

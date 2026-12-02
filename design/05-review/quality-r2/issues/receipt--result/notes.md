# receipt--result — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (receipt--result)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `receipt--result@mobile.png` · `receipt--result@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `receipt--result@mobile--marked.png` · `receipt--result@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-019 | rv-q82 | receipt.result | both | visual | Minor | ui-detail:M · law:피츠의 법칙 | 고정 영역 합이 design-rules 13-14 ⑤ⓖ 상한 17% 를 넘는다: receipt.result · result-for-visit · result-row-edit 193/844(22.9%) · 185/800(23.1%), visit-detail.unmatched · unmatched-first-saved 22.9% · 23.1%, home.demo-edited(예시 띠 48 포함) 22.3% · 22.5% 이고 그 하단 바는 84 로 ① 계산식 80 과 다르다. 지금 데이터는 모두 스크롤 없이 들어가고(B: 상단이 사진 위 투명 바라 실제로 답답하지 않음), 줄어든 본문은 560 높이 같은 작은 창에서만 드러난다(R: 두 바 사이 375). 규칙 문장과 화면이 어긋난 것이 핵심이라 Minor. 측정: design/04-build/evidence/V3B-003--visit-detail--unmatched@mobile(-min)--audit.json · design/04-build/evidence/V3A-003--home--demo-edited@mobile(-min)--audit.json · R 묶음 receipt 측정(verify-r3/R.md V3R-005) | 코드는 그대로 두고 13-14 ⑤ⓖ 에 예외를 적는다 — 「두 줄 하단 바 화면 · 예시 띠 화면은 25% 까지(본문이 기준 화면에서 스크롤 없이 들어갈 때)」. 예시 띠 화면 하단 바 84 ↔ 계산식 80 도 한쪽으로 맞춘다 | rules-builder | design/03-rules/design-rules.md | 보임 — 상단 바 + 두 줄 하단 바(불일 방문 고르기 · 다른 사진 고르기) 고정 구성 그대로 — 규칙 문장(13-14 ⑤ⓖ 17%)은 바뀌지 않음. 박스 높이는 눈대중이고 비율 수치는 r1 측정값을 옮김 |
<!-- carry:end -->

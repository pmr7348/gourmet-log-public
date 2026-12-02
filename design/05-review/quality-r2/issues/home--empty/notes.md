# home--empty — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (home--empty)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `home--empty@mobile.png` · `home--empty@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `home--empty@mobile--marked.png` · `home--empty@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-003 | rv-q47 | home.empty | both | writing | Minor (Polish) | writing:원칙6 | 본문 「사진을 올리면…」 · 주 행동 「사진 고르기」로 같은 행동을 두 동사로 부른다 | 본문을 「사진을 고르면…」으로 | ux-writer | design/03-rules/content.json | 보임 — 본문 「사진을 올리면…」 ↔ 주 행동 「사진 고르기」 그대로 (두 크기) |
| R2C-022 | rv-q85 | home.needs-check (본 행: home--needs-check — 이 화면도 같은 이슈) | both | visual | Minor | usability:일반화 가능성 · llm-inferred | 13-14 ③ · seed-map 은 기록함 전 상태가 「로고 + 미식 지도 · 검색 · 설정」 인데 needs-check 는 왼쪽이 뒤로(back-to-all, 계약에 없음), empty 는 설정 하나뿐. 화면 자체는 말이 되나 계약과 코드가 갈라졌다 | 한쪽으로 맞춘다 — 지금 모양을 유지하면 13-14 ③ · seed-map 에 예외와 testid 를 등록 | rules-builder (→ structure-builder) | design/03-rules/design-rules.md, design/03-rules/seed-map.json | 보임 — needs-check 왼쪽이 로고 대신 뒤로 · empty 는 로고 + 설정 하나뿐 그대로 (계약은 로고 + 미식 지도 · 검색 · 설정) |
<!-- carry:end -->

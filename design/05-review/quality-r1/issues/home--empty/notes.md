# home.empty — 품질 보강 검수 r1 · 묶음 A

- 원본: `home--empty@mobile.png` (390×844) · `home--empty@mobile-min.png` (360×800)
- 표시본: `home--empty@mobile--marked.png` · `home--empty@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-038 | home.empty | both | graphic (graphic-add) | Minor | usability:학습성 · prd | 웹 공개본에서 모든 새 사용자가 처음 보는 화면인데 그림이 스캔 완료와 같은 '펼친 책 + 젓가락'이다. 기록이 어떤 모습이 되는지(사진 → 방문 카드 → 도장) 보여 주지 않는다. | graphic-add: 첫 화면 전용 2D 그림 — 음식 사진 한 장이 기록장 카드로 들어가 '3번째' 인주 도장이 찍히는 장면(앱의 약속을 한 장면으로). 같은 먹선 스타일, 2D. | graphic | 없음 |
| A-040 | home.empty | both | writing | Polish | writing:원칙5 · writing:원칙10 | '전체 0건'이 빈 상태 문구와 같은 사실을 되풀이한다. 본문은 두 크기 모두 '…알아서 / 정리해 둬요'로 끝 낱말만 넘어간다. | 빈 상태에서는 합계를 숨기고, 본문은 balance 로 줄을 고르게 한다. | prototype-builder | 없음 |
| A-042 | home.empty | 360 | responsive | Minor | prd · writing:원칙7 | 사진 고르기 안내 한 줄(pick-hint)이 360 에서 두 줄로 꺾인다 — 높이 36(360) vs 18(390) (측정: design/05-review/quality-r1/evidence/A-042--home--empty@mobile-min--audit.json · A-042--home--empty@mobile--audit.json). design-rules 12-7 은 '한 줄'이다. | 문구를 줄인다(예: '한 장은 바로, 여러 장은 한꺼번에 정리해요') 또는 규칙을 '최대 두 줄'로 고친다. | ux-writer | content.json |

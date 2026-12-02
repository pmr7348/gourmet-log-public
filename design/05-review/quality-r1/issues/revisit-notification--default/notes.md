# revisit-notification.default — 묶음 D 지적 (quality-r1)

- 캡처: `revisit-notification--default@mobile.png` (390×844) · `revisit-notification--default@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-019 | revisit-notification.default | both | ux | Minor | usability:행동유도성 · prd · law:선택적 주의 | PRD SCR-11 의 핵심인 평가 3종이 접힌 상태에서는 보이지 않는다. 오른쪽 위 작은 ⌄ 를 눌러야 나온다는 단서가 없다. 「목업 예시예요」 안내도 펼친 뒤에만 나와서, 접힌 화면만 보면 실제 알림인지 예시인지 알 수 없다 | 카드 아래에 「길게 누르거나 ⌄ 를 눌러 바로 평가해요」 같은 곁글을 두고, 목업 안내(mock-note)를 접힌 상태에도 같은 자리에 보인다 | ux-writer | content.json · design-rules.md |
| D-020 | revisit-notification.default | both | visual | Polish | ui-detail:A · llm-inferred | 큰 「3 번째」가 김 가루 · 깨가 많은 밝고 어지러운 부분 위에 얹혀 있다. 아래쪽 스크림이 이 높이까지 짙게 닿지 않아 숫자 둘레가 지저분해 보인다 (눈대중 — 사진 위 글자 대비는 measure 로 잴 수 없음) | 스크림을 「n번째」 줄 위까지 올리거나 그라데이션 시작점을 높인다 (10-4 와 같은 기준) | prototype-builder | - |
| D-021 | revisit-notification.default | both | ux | Polish | law:제이콥의 법칙 | 알림 머리 줄에 앱 이름 「먹었지」만 있고 실제 잠금화면 알림이 늘 보이는 받은 시각(「지금」 · 「5분 전」)이 없다 | 머리 줄 오른쪽 ⌄ 앞에 「지금」(t3Regular · 보조 먹색)을 넣는다 | ux-writer | content.json |

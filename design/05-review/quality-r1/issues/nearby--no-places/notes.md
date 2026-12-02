# nearby.no-places — 묶음 D 지적 (quality-r1)

- 캡처: `nearby--no-places@mobile.png` (390×844) · `nearby--no-places@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-045 | nearby.no-places | both | writing | Minor | writing:원칙3 · writing:원칙5 · writing:원칙6 | 제목 「가본 식당이 아직 없어요」 뒤에 본문이 「식당을 정한 방문이 아직 없어요」로 같은 말을 되풀이한다. 「식당을 정한 방문」 · 「확인 필요 2건」은 앱 안에서만 쓰는 말이라, 버튼을 누르면 무엇을 하게 되는지 알기 어렵다 | 본문 「식당을 정하지 않은 방문이 2건 있어요. 식당을 정하면 여기에 보여요」 + 버튼 「식당 정하기」(1건일 때와 같은 말) | ux-writer | content.json |
| D-046 | nearby.no-places | both | graphic | Polish | usability:이해가능성 · llm-inferred | 그림(펼친 메뉴책 + 젓가락)이 「근처」 · 「위치」와 상관없는 기록함 빈 화면 그림이다. 젓가락이 책 테두리 밖으로 나와 바닥 그림자와 겹친다 | 기록함 빈 그림을 그대로 쓰려면 젓가락이 그림자와 겹치지 않게 다듬고, 이 화면용이면 D-041 근처 그림 한 벌에서 「핀 없음」 변형을 쓴다 | graphic | visual-spec.json |

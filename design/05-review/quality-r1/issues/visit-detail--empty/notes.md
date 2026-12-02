# visit-detail--empty — 품질 보강 검수 묶음 B (quality-r1)

- 원본: visit-detail--empty@mobile.png · visit-detail--empty@mobile-min.png
- 표시본: visit-detail--empty@mobile--marked.png · visit-detail--empty@mobile-min--marked.png
- 이 화면에 표시한 이슈 2개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-035 | visit-detail.empty | both | writing | Minor | writing:원칙6 | 이 화면은 「이 기록을 찾을 수 없어요」라 하지만 같은 화면의 다른 상태는 「방문을 불러오고 있어요」·「이 방문을 지울까요」로 '방문'을 쓴다(용어표: 한 번의 식사 = 방문). 버튼도 「기록함으로 가기」라 다른 상태 하단 버튼 「기록함으로」와 이름이 다르다. | 「이 방문을 찾을 수 없어요」 · 버튼 「기록함으로」로 맞춘다. | ux-writer | content.json |
| B-036 | visit-detail.empty | both | graphic | Polish | llm-inferred | 펼친 책 + 그릇 + 엇갈린 젓가락 + 점선 원 그림이 '찾을 수 없음'을 바로 전하지 못한다(점선 원이 무엇인지 모호). 젓가락이 책 오른쪽 아래 모서리를 넘어 그림자 타원 밖으로 삐져나온다. | 오른쪽 쪽을 빈 쪽(점선 테두리)으로 바꿔 '비어 있음'을 보이고, 젓가락은 책 안쪽에 둔다. 스타일은 기존 빈 화면 그림과 같게. | graphic | 없음 |

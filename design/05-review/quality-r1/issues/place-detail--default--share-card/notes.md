# place-detail.default.share-card — 묶음 C 이슈 (quality-r1)

캡처: place-detail--default--share-card@mobile--marked.png · place-detail--default--share-card@mobile-min--marked.png · place-detail--default--share-card@mobile-min.png · place-detail--default--share-card@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-030 | place-detail.default.share-card | both | ux | Minor | usability:대체성 · usability:사용자 주도권 | 공유 시트에 「보내기」 하나뿐이다. 기기 공유 창이 되는 브라우저에서는 이미지로 저장하는 길이 없고(share-fallback 화면은 공유가 안 될 때만 나옴), 닫기 버튼 없이 손잡이만 있다 | 「보내기」 아래 보조 버튼 「이미지로 저장」(neutralWeak)을 둔다. 닫기는 시트 머리 오른쪽 CloseButton 을 더하거나 손잡이 유지 시 바깥 누르기로 닫힘을 확인한다 | prototype-builder | content.json |
| C-031 | place-detail.default.share-card · place-detail.share-fallback | both | writing | Minor | writing:원칙8 · writing:원칙3 | 공유 카드 마지막 줄 「마지막 방문 8월 19일 · 좋음」의 「좋음」이 무엇에 대한 말인지 카드를 받는 사람은 알 수 없다(앱 안 평가 칩 이름) | 「평가 좋음」처럼 라벨을 붙이거나, 평가를 작은 아이콘(엄지 등)과 함께 별도 줄로 둔다 | ux-writer | content.json |
| C-032 | place-detail.default.share-card | both | visual | Polish | ui-detail:B · llm-inferred | 카드 왼쪽 위 「먹었지」 로고 알약의 오른쪽 안쪽 여백이 왼쪽보다 눈에 띄게 넓다(눈대중 — 글자 끝 뒤로 빈 면이 남음) | 알약 폭을 내용 폭에 맞추고 좌우 안쪽 여백을 같게 한다 | prototype-builder | - |

# place-detail.share-fallback — 묶음 C 이슈 (quality-r1)

캡처: place-detail--share-fallback@mobile--marked.png · place-detail--share-fallback@mobile-min--marked.png · place-detail--share-fallback@mobile-min.png · place-detail--share-fallback@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-031 | place-detail.default.share-card · place-detail.share-fallback | both | writing | Minor | writing:원칙8 · writing:원칙3 | 공유 카드 마지막 줄 「마지막 방문 8월 19일 · 좋음」의 「좋음」이 무엇에 대한 말인지 카드를 받는 사람은 알 수 없다(앱 안 평가 칩 이름) | 「평가 좋음」처럼 라벨을 붙이거나, 평가를 작은 아이콘(엄지 등)과 함께 별도 줄로 둔다 | ux-writer | content.json |
| C-036 | place-detail.share-fallback | both | writing | Minor | writing:원칙8 · usability:이해가능성 | 「이미지로 저장해서 보내 주세요」만 있고 왜 바로 보낼 수 없는지 말하지 않는다. 화면 제목도 없어 갑자기 다른 화면으로 넘어온 느낌이다 | 「이 브라우저에서는 바로 보낼 수 없어요. 이미지로 저장한 뒤 보내 주세요」. 머리에 「이미지로 저장」 같은 화면 제목을 둔다 | ux-writer | content.json |
| C-037 | place-detail.share-fallback | both | ux | Polish | usability:일반화 가능성 | 공유 시트에는 있던 「금액은 넣지 않았어요」 안내가 대체 화면에는 없다. 같은 카드인데 안내가 달라진다 | 카드 아래 같은 곁글을 둔다 | prototype-builder | - |

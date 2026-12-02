# receipt.error — 묶음 C 이슈 (quality-r1)

캡처: receipt--error@mobile--marked.png · receipt--error@mobile-min--marked.png · receipt--error@mobile-min.png · receipt--error@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-011 | receipt.error | both | graphic | Minor | usability:오류감지성 · ui-detail:M | default · loading · error 세 상태가 모두 같은 일러스트(receipt-a.svg — 영수증 + 돋보기)를 쓴다. 오류 화면이 그림만 보면 정상 화면과 구분되지 않는다. [graphic-add] | graphic-add: 오류용 2D 일러스트 — 같은 선 굵기·먹색 선 + 인주색 포인트 스타일로, 글자 줄이 번지고 구겨진 영수증 옆에 작은 물음표(또는 흐린 돋보기). loading 은 같은 영수증 위로 인주색 스캔 줄이 위아래로 지나가는 2D 모션(Lottie/CSS)으로 바꾸면 세 상태가 구분된다 | graphic | visual-spec.json |
| C-012 | receipt.error | both | writing | Minor | ui-detail:A · writing:원칙9 | 오류 내용이 제목 없이 회색 안내 상자 한 개로만 나온다. default 는 굵은 제목 + 보조 문장인데 오류는 위계가 한 단계 낮아, 무엇이 실패했는지가 가장 약하게 보인다 | default 와 같은 구성으로 제목(t5Bold) 「영수증을 읽지 못했어요」 + 보조 문장 「조금 더 밝은 곳에서 평평하게 놓고 찍은 사진으로 골라 주세요」로 나눈다 | ux-writer | content.json |
| C-013 | receipt.error | both | writing | Minor | writing:원칙8 · usability:예측가능성 | 보조 버튼 「건너뛰기」가 무엇을 건너뛰고 어디로 가는지 알 수 없다 (코드상 영수증 없이 방문 상세 또는 기록함으로 이동) | 「영수증 없이 저장하기」처럼 결과를 말하는 이름으로 바꾼다 | ux-writer | content.json |

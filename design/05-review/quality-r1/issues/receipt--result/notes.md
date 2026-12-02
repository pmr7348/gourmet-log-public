# receipt.result — 묶음 C 이슈 (quality-r1)

캡처: receipt--result@mobile--marked.png · receipt--result@mobile-min--marked.png · receipt--result@mobile-min.png · receipt--result@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-006 | receipt.result | both | ux | Major | usability:정확성 · usability:오류감지성 · pyramid-2 | 결과 표 위 썸네일이 사용자가 고른 영수증 사진이 아니라 고정 일러스트(receipt-a.svg)다(코드: PhotoSlot src={art}). 「읽은 값이 흐릿해요」라고 알리면서도 원본과 비교할 방법이 없어 24,000원이 맞는지 판단할 수 없다 | 고른 사진을 썸네일로 보여 주고, 누르면 크게 볼 수 있게 한다. 흐릿한 줄을 누르면 원본의 해당 부분을 확대해 보여 주면 더 좋다 | prototype-builder | - |
| C-007 | receipt.result | both | ux | Minor | usability:오류회복성 · usability:사용자 주도권 | 흐릿하게 읽힌 줄(편육)은 ×로 지우는 것만 가능하다. 메뉴명은 맞고 값만 틀렸을 수 있는데 고칠 길이 없고, 안내도 「흐린 줄은 지울 수 있어요」뿐이다 | 흐릿한 줄을 누르면 수량·단가를 고치는 입력으로 바뀌게 한다(ReceiptTable edit 모드 재사용). 안내 문구도 「흐린 줄은 고치거나 지울 수 있어요」로 | prototype-builder | content.json · screens.json |
| C-008 | receipt.result | both | visual | Minor | ui-detail:D · ui-detail:K | 합계 금액이 단가 열과 오른쪽 끝이 맞지 않는다. 단가 열 오른쪽 끝 325.1 · 합계 오른쪽 끝 373 — 48 차이(× 자리 폭만큼 밀림). 표를 위에서 아래로 훑을 때 합계가 열 밖으로 튀어나와 보인다 — 측정: design/05-review/quality-r1/evidence/qc-receipt-total--receipt--result@mobile--audit.json | 합계 줄에도 × 자리 폭만큼 오른쪽을 비워 단가 열과 오른쪽 끝을 맞추거나, 합계를 표 밖의 별도 요약 줄로 분리한다 | prototype-builder | - |
| C-009 | receipt.result | both | writing | Polish | writing:원칙5 · writing:원칙8 | 상단 안내 제목 「읽은 값이 흐릿해요」와 줄 배지 「읽은 값이 흐릿해요」가 같은 문장이다. 상단은 몇 줄이 문제인지 말하지 않는다 | 상단은 「1줄이 흐릿하게 읽혔어요」처럼 개수를 알리고, 배지는 「흐릿함」 정도로 줄인다 | ux-writer | content.json |
| C-010 | receipt.result | both | ux | Minor | usability:오류회복성 · usability:대체성 | 결과가 통째로 틀렸을 때(다른 영수증을 골랐을 때) 다시 고르는 길이 화면에 없다. 하단에는 「이 방문에 붙이기」 하나뿐이고 뒤로 가기만 남는다 | 하단 바 주 행동 아래에 보조 버튼 「다른 사진 고르기」(ghost medium)를 둔다 (visit-detail unmatched 바와 같은 2단 구성) | prototype-builder | content.json |

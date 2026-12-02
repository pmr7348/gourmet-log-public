# receipt.default — 묶음 C 이슈 (quality-r1)

캡처: receipt--default@mobile--marked.png · receipt--default@mobile-min--marked.png · receipt--default@mobile-min.png · receipt--default@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-001 | receipt.default | both | writing | Minor | writing:원칙6 · usability:예측가능성 | 안내 제목은 「영수증이 한 장 가득 보이게 찍어 주세요」, 주 행동은 「영수증 사진 고르기」, 오류 화면 주 행동은 「다시 찍기」. 웹에서는 카메라가 아니라 파일·사진을 고르는 동작인데 「찍기」와 「고르기」가 한 흐름 안에서 섞여 있다 | 동작 이름을 「고르기」로 맞춘다. 제목은 「영수증이 한 장 가득 나온 사진을 골라 주세요」로, 오류 주 행동은 「다른 사진 고르기」로 바꾼다. 「찍기」는 촬영 요령(밝은 곳·평평하게)에만 쓴다 | ux-writer | content.json |
| C-002 | receipt.default | both | ux | Minor | usability:행동유도성 · ui-detail:H | 위쪽 큰 점선 상자(pick-area)는 점선 테두리 때문에 「눌러서 올리는 자리」처럼 보이는데, 코드상 누를 수 없는 그림 상자다(onClick 없음). 사용자가 상자를 눌러도 아무 일이 일어나지 않는다 | 상자 전체를 pick-receipt 와 같은 동작으로 눌리게 만든다(눌림 피드백 포함). 그림 자리로만 둘 거라면 점선을 없애고 일반 면으로 바꾼다 | prototype-builder | - |
| C-003 | receipt.default | both | visual | Polish | ui-detail:G | 외부 전송 고지 상자가 「…외부 서비스로 / 보내요」로 끊겨 둘째 줄에 「보내요」 한 낱말만 남는다 (390 · 360 모두) | 고지 문장에 text-wrap: pretty(또는 balance)를 걸어 두 줄 길이를 고르게 하거나, 문구를 한 줄에 들게 줄인다(예: 「영수증 사진은 글자를 읽으려고 외부로 보내요」) | prototype-builder | - |
| C-004 | receipt.default | both | visual | Polish | ui-detail:M · llm-inferred | 안내 두 줄 아래부터 하단 고지 상자까지 큰 빈 면이 남는다(눈대중 약 250px). 위쪽 일러스트 상자와 아래 버튼 묶음이 따로 떠 있는 느낌 | 빈 자리에 촬영 요령 2~3개(밝은 곳 · 평평하게 · 영수증 전체가 보이게)를 작은 아이콘 목록으로 두거나, 일러스트 상자를 키워 화면 무게 중심을 내린다 | rules-builder | visual-spec.json |

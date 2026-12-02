# register-confirm--default — 품질 보강 검수 묶음 B (quality-r1)

- 원본: register-confirm--default@mobile.png · register-confirm--default@mobile-min.png
- 표시본: register-confirm--default@mobile--marked.png · register-confirm--default@mobile-min--marked.png
- 이 화면에 표시한 이슈 4개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-003 | register-confirm.default | both | writing | Minor | writing:원칙5 · law:인지 부하 | 같은 물음이 두 번 나온다 — 앱바 「어느 식당인가요」와 본문 제목 「이 사진은 어느 식당에서 먹었나요」. 날짜도 두 번 나온다 — 인화 아래 캡션 「8월 20일」과 원장 칸 「8월 20일 목요일 12:40 촬영」. | 앱바 제목을 「등록 확인」 같은 자리 이름으로 바꾸거나 비워 두고, 인화 캡션 날짜를 빼서(또는 원장 칸을 시각만으로) 한 번만 보이게 한다. | ux-writer · rules-builder | content.json · visual-spec.json |
| B-004 | register-confirm.default | both | ux | Minor | usability:행동유도성 · usability:반응성 · llm-inferred | 후보 행 세 줄에 누를 수 있다는 신호(화살표·선택 원·눌림 면)가 없고 「한 곳을 누르면 바로 정해져요」 안내 한 줄에만 기댄다. 코드상 누르면 곧바로 저장 요청을 보내고 그동안 눌림·진행 표시나 두 번 누름 막기가 없다(pick 함수). | 행 끝에 chevron 또는 선택 원을 두고, 누른 행에 눌림 면 + 짧은 진행 표시를 보인 뒤 이동한다. 요청 중에는 다른 행 누름을 막는다. | prototype-builder · rules-builder | design-rules.md |
| B-005 | register-confirm.default | both | visual | Polish | usability:일반화 가능성 · llm-inferred | 오른쪽 열이 「2번 방문」·「1번 방문」은 굵은 진한 글씨, 「지난 방문 없음」은 보통 굵기 흐린 글씨라 같은 열에 두 모양이 섞인다. 「지난 방문 없음」이 더 길어 열 왼쪽 끝도 들쭉날쭉하다. register-confirm.find-place 도 같다. | 방문 없음은 비워 두거나 같은 굵기·크기의 흐린 색으로 맞춰 열 모양을 하나로 한다. | rules-builder | visual-spec.json |
| B-006 | register-confirm.default | 360 | responsive | Polish | llm-inferred | 360에서 셋째 후보 「북촌손만두 삼청동 본점 별관」이 두 줄로 꺾여 그 행만 높아진다 (390은 한 줄). find-place 의 「삼청동 들기름막국수 전문점 본점 별관」도 360에서 두 줄. | 상호는 최대 2줄 허용을 유지하되 오른쪽 방문 열 폭을 줄이거나(예: 「1번」 아래 「방문」) 행 높이를 최소값으로 고정해 리듬을 맞춘다. 깨짐은 아니므로 다듬기. | prototype-builder | 없음 |

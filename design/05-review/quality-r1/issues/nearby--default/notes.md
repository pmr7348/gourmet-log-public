# nearby.default — 묶음 D 지적 (quality-r1)

- 캡처: `nearby--default@mobile.png` (390×844) · `nearby--default@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-027 | nearby.default | both | ux | Minor | usability:일관성 · law:작업 기억 | 거리순 목록 행에는 방문 수가 없는데, 위치 없는 상태(no-location) 행에는 「n번 방문」이 있다. 같은 화면 같은 행인데 상태마다 정보가 다르다 (content.json 에 default.place-visits 키는 있지만 쓰지 않음) | default 행에도 「n번 방문 · 좋음」을 no-location 과 같은 줄 형식으로 넣는다 | prototype-builder | - |
| D-028 | nearby.default | both | visual | Minor | ui-detail:H · ui-detail:A | 평가 「좋음 · 보통」이 13px 굵은 먹색 맨 글자다 (측정: design/05-review/quality-r1/evidence/qd-row--nearby--default@mobile--audit.json). 지난 메뉴 줄 아래 본문 한 줄처럼 보여 평가라는 표시가 약하다. 평가 없는 행은 그 줄이 통째로 없어 행 높이가 들쭉날쭉하다 | 평가를 작은 Badge(neutral weak)나 「n번 방문 · 좋음」 한 줄로 묶어 정보 태그로 보이게 하고, 평가 없는 행은 「평가 없음」(보조 먹색)으로 줄 높이를 맞춘다 | rules-builder | visual-spec.json · design-rules.md |
| D-029 | nearby.default | both | visual | Minor | usability:일관성 · ui-detail:A | 「가까운 순이에요」 아래 구분선만 진한 먹색 선이다 (코드: border fg-neutral). 아래 행 사이 선과 no-location 상단 선은 옅은 선(stroke-neutral-muted)이고, 기록함의 이중 먹선 제목 줄과도 모양이 다르다 | 다른 상태와 같은 옅은 선으로 맞추거나, 먹선 제목 줄로 쓰려면 기록함과 같은 이중 먹선 규칙을 따른다 | prototype-builder | - |
| D-030 | nearby.default | both | graphic | Minor | usability:이해가능성 · prd | 사진 없는 식당(삼청수제비 · 하동관) 썸네일이 점선 테두리 + 그릇 아이콘이라 「사진을 올리는 빈 자리」나 임시 자산처럼 보인다. no-location 행도 같다. design-rules 10-3 「사진 없는 방문이 빈 칸으로 보이지 않게」의 뜻과 어긋난다 | 점선을 빼고 종이 면(bg.layerFloating) + 그릇 2D 일러스트(조금 크게, 먹선)로 바꾼다. 음식 분류별(면 · 국 · 고기) 그릇 일러스트 몇 벌을 두면 더 좋다 (graphic-add 아님 — 기존 자산 다듬기) | graphic | visual-spec.json |
| D-031 | nearby.default | both | ux | Minor | usability:변화제시성 · pyramid-2 | 「가까운 순이에요」만 있고 어디를 기준으로 잰 거리인지(지금 동네 · 잰 시각)가 없다. 거리가 맞는지 믿을 단서가 없다 | 「삼청동 근처 · 가까운 순」처럼 기준 위치를 보이고, 오래된 위치면 「방금 위치로 다시 찾기」를 곁에 둔다 | ux-writer | content.json |
| D-032 | nearby.default | both | ux | Polish | usability:행동유도성 | 행 전체가 식당 상세로 가는 버튼인데 눌린다는 표시(›)가 없다. 오른쪽 끝은 거리 숫자만 있다 | 거리 오른쪽에 작은 › 를 붙이거나 눌림 면 반응을 분명히 한다 | prototype-builder | - |
| D-033 | nearby.default | both | ux | Polish | ui-detail:M · usability:연결성 | 목록 6행 아래 화면의 약 4분의 1이 빈 채 끝난다 (눈대중). 더 멀리 있는 곳을 볼 길(지도)이 없다 | 목록 끝에 「더 먼 곳은 미식 지도에서 보기」 줄 링크를 둔다 | ux-writer | content.json · screens.json |

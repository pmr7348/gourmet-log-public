# nearby.no-location — 묶음 D 지적 (quality-r1)

- 캡처: `nearby--no-location@mobile.png` (390×844) · `nearby--no-location@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-042 | nearby.no-location | both | ux | Major | law:피츠의 법칙 · usability:행동유도성 · usability:오류회복성 | 안내 상자 안 「위치 허용하기」 밑줄 링크가 높이 19 · 폭 89 (측정: design/05-review/quality-r1/evidence/qd-link--nearby--no-location@mobile-min--audit.json)로 손가락 터치 영역에 한참 못 미친다. 이 상태에서 위치를 다시 켜는 유일한 길이다 | 링크의 누르는 영역을 높이 x12(48) 이상으로 넓히거나, 상자 아래 전폭 neutralWeak 버튼 「위치 허용하기」로 바꾼다 | prototype-builder | - |
| D-043 | nearby.no-location | 360 | responsive | Polish | ui-detail:G | 360 에서 안내가 「…자주 간 / 곳부터 보여 드려요」로 「자주 간 곳」 구 한가운데서 줄이 바뀐다. 오른쪽 링크가 글 폭을 좁혀서다 (390 에서는 「곳부터 / 보여 드려요」) | 링크를 상자 아래 줄로 내려(D-042 와 함께) 안내 글이 상자 폭을 다 쓰게 한다 | prototype-builder | - |
| D-044 | nearby.no-location | both | writing | Polish | writing:원칙6 | 같은 행동을 ask-location 에서는 「위치 사용 허용」, no-location 에서는 「위치 허용하기」로 다르게 부른다 | 둘 다 「위치 허용하기」(또는 한쪽)로 맞춘다 | ux-writer | content.json |

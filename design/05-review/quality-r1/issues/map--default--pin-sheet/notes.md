# map.default.pin-sheet — 묶음 D 지적 (quality-r1)

- 캡처: `map--default--pin-sheet@mobile.png` (390×844) · `map--default--pin-sheet@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-007 | map.default.pin-sheet | both | writing | Minor | writing:원칙8 · usability:이해가능성 | 시트 방문 행 날짜가 「19 / 수」뿐이다. 기록함과 달리 시트에는 달 머리가 없어서 몇 월 · 몇 년의 방문인지 알 수 없다 | 시트에서는 「11월 19일 수」처럼 달까지 쓰거나 행 위에 「마지막 방문 · 2026년 11월」 한 줄을 둔다 | prototype-builder | content.json |
| D-008 | map.default.pin-sheet | both | visual | Minor | law:오컴의 면도날 · prd | 시트 머리 「3번 방문」과 방문 행의 인주 도장 「3번째」가 같은 숫자 3을 두 번 강조한다. design-rules 155 「같은 정보를 도장과 글자로 두 번 강조하지 않는다」에 어긋난다 | 시트 머리는 「3번 방문」 글자만 두고 행의 도장은 빼거나, 행에는 도장만 두고 머리 줄을 「마지막 방문」 같은 다른 정보로 바꾼다 | prototype-builder | - |
| D-009 | map.default.pin-sheet | both | ux | Polish | usability:행동유도성 · usability:예측가능성 | 시트 안에서 방문 행(→ 방문 상세)과 「식당 상세 보기」 버튼(→ 식당 상세)이 서로 다른 곳으로 가는데, 방문 행에는 눌린다는 표시(›)가 없다 | 방문 행 오른쪽 끝에 › 를 달거나, 행 탭을 막고 버튼 하나로 모은다 | prototype-builder | - |

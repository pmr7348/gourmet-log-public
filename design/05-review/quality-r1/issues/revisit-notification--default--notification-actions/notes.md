# revisit-notification.default.notification-actions — 묶음 D 지적 (quality-r1)

- 캡처: `revisit-notification--default--notification-actions@mobile.png` (390×844) · `revisit-notification--default--notification-actions@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-022 | revisit-notification.default.notification-actions | both | visual | Minor | law:프래그난츠 법칙 · usability:일관성 | 펼친 뒤 접기 버튼(⌃)에 눌림 면이 그대로 남는다 (면 rgba(0,0,0,0.027) · 48×48 — 측정: design/05-review/quality-r1/evidence/qd-noti--revisit-notification--default--notification-actions@mobile--audit.json). 그래서 카드의 둥근 오른쪽 위 모서리에 각진 회색 네모가 붙어 보인다 | 누른 뒤 눌림 · 포커스 면이 남지 않게 하고(포인터 포커스는 :focus-visible 에서만), 버튼을 카드 모서리에서 안쪽 여백만큼 띄운다 | prototype-builder | - |
| D-023 | revisit-notification.default.notification-actions | both | visual | Polish | usability:일관성 · llm-inferred | 펼치면 사진 칸이 세로로 길어지면서 사진을 다시 잘라, 반찬 그릇 · 면 그릇 위치가 접힌 상태와 달라진다. 같은 사진이 튀어 보인다 | 사진 칸 비율을 고정하고 펼침은 카드 아래쪽(버튼 자리)만 늘린다 | prototype-builder | - |
| D-024 | revisit-notification.default.notification-actions | both | graphic | Polish | law:힉스의 법칙 · llm-inferred | 평가 버튼 「좋음 · 보통 · 별로」가 글자만 있는 같은 모양 버튼이다. 잠금화면에서 한눈에 고르기엔 구분 단서가 글자뿐이다 | 버튼마다 작은 선 아이콘(좋음 = 웃는 그릇 · 보통 = 그릇 · 별로 = 엎은 그릇 같은 A 체계 2D 아이콘)을 글자 앞에 붙인다. 색으로 좋고 나쁨을 가르지는 않는다 | graphic | visual-spec.json |

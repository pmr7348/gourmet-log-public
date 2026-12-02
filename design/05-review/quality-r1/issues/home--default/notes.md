# home.default — 품질 보강 검수 r1 · 묶음 A

- 원본: `home--default@mobile.png` (390×844) · `home--default@mobile-min.png` (360×800)
- 표시본: `home--default@mobile--marked.png` · `home--default@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-006 | home.default | both | writing | Polish | writing:원칙10 · usability:이해가능성 | 확인 필요 상자에서 굵은 머리 '확인 필요 1건'과 설명 '식당을 아직 정하지 못한 방문이에요'가 구분 없이 한 줄로 이어 붙어 있고, 360 에서는 '아직 / 정하지'로 문장 가운데가 꺾인다. 상자 폭 326 · 높이 68 (측정: design/05-review/quality-r1/evidence/A-006--home--default@mobile-min--audit.json). | 머리와 설명을 두 줄로 쌓고(제목 줄 / 설명 줄), '식당 정하기'는 오른쪽 가운데에 둔다. | prototype-builder | 없음 |
| A-029 | home.default | both | visual | Polish | usability:이해가능성 · llm-inferred | 타임라인에서 맨 위 방문의 점만 검게 채워지고 나머지는 빈 원이다. 무엇을 뜻하는지(최근? 재방문?) 화면에서 알 수 없다. | 뜻이 없으면 모두 같은 점으로, 뜻이 있으면 design-rules 에 적고 같은 의미의 다른 표시(도장 등)와 겹치지 않게 한다. | rules-builder | design-rules.md |
| A-030 | home.default | both | graphic | Minor | usability:행동유도성 · llm-inferred | 사진 없는 방문(하동관) 칸이 점선 테두리 + 작은 그릇 아이콘이다. 점선이 '여기에 올리세요' 업로드 칸처럼 보이고 임시 자산 느낌이 난다(ui-detail H). | 점선을 없애고 종이 톤 면 + 브랜드 선 스타일의 그릇 그림을 꽉 차게 둔 '사진 없음' 타일을 만든다(2D). | graphic | 없음 |
| A-031 | home.default | both | visual | Polish | usability:이해가능성 · llm-inferred | 재방문 도장 '3 / 번째'에서 '번째'가 원 아래 테두리에 걸치고 오른쪽으로 치우친다(A-002 와 같은 부품, 눈대중). | SealStamp 라벨 위치를 원 중심 아래 가운데로 맞춘다(A-002 와 함께 고침). | prototype-builder | 없음 |
| A-044 | home.default | both | visual | Polish | llm-inferred | 모든 화면 좌우 끝에 1px 회색 세로선이 보인다(app.css .app-frame border-inline). 넓은 화면에서 가운데 정렬용 테두리인데 모바일 폭에서도 남아 화면 가장자리가 액자처럼 보인다. | 화면 폭이 앱 최대 폭보다 좁을 때는 border-inline 을 없앤다(미디어 쿼리). | prototype-builder | 없음 |

# scan.default.app-soon-scan-all — 품질 보강 검수 r1 · 묶음 A

- 원본: `scan--default--app-soon-scan-all@mobile.png` (390×844) · `scan--default--app-soon-scan-all@mobile-min.png` (360×800)
- 표시본: `scan--default--app-soon-scan-all@mobile--marked.png` · `scan--default--app-soon-scan-all@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-023 | scan.default.app-soon-scan-all | both | writing | Minor | writing:원칙10 · writing:원칙7 | 설명 두 문장('…앱 출시 후에 쓸 수 있어요' / '지금은 사진 고르기로 기록할 수 있어요')이 마침표 없이 줄바꿈으로만 이어진다 — 프로젝트 규칙 '문장이 둘: 사이엔 마침표, 끝엔 없음'과 다르다. 360 에서는 둘째 문장이 '기록할 수 / 있어요'로 꺾인다. | 첫 문장 끝에 마침표를 넣어 한 문단으로 잇고, balance 로 고아 줄을 없앤다. | ux-writer · prototype-builder | content.json |
| A-043 | scan.default.app-soon-scan-all | both | visual | Minor | usability:일반화 가능성 | 채운 버튼 모서리가 두 가지다 — 화면 하단 주 행동(사진 고르기 · 다음 · 기록함으로 가기)은 각진 r1, 창·시트 안 버튼(닫기 · 끝내기 · 계정으로 옮기기 · 로그인 버튼)은 둥근 모서리(눈대중, measure 는 모서리를 재지 않음). 이 캡처에서 둘이 한 화면에 함께 보인다. design-rules 5 는 버튼 모서리를 정하지 않았다. | 버튼 모서리를 한 값으로 정해 design-rules 5 에 적는다(창 안 버튼도 r1, 또는 전부 r3). | rules-builder | design-rules.md |

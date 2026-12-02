# onboarding.permission-denied — 품질 보강 검수 r1 · 묶음 A

- 원본: `onboarding--permission-denied@mobile.png` (390×844) · `onboarding--permission-denied@mobile-min.png` (360×800)
- 표시본: `onboarding--permission-denied@mobile--marked.png` · `onboarding--permission-denied@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-007 | onboarding.permission-denied | both | graphic (graphic-add) | Minor | usability:이해가능성 · llm-inferred | 권한 거부 화면이 '사진을 읽는 중'을 뜻하는 스캔 그림(겹친 사진 카드 + 빨간 스캔선 + 반짝이)을 그대로 쓴다. 접근이 막힌 상황과 그림의 뜻이 반대다. | graphic-add: 이 상태 전용 2D 선 그림 — 손이 사진 한 장을 기록장에 직접 끼워 넣는 장면(또는 작은 자물쇠 + 위로 올리기 화살표). 기존 일러스트와 같은 먹선·인주 포인트 스타일, 2D. | graphic | 없음 |
| A-008 | onboarding.permission-denied | 360 | responsive | Minor | writing:원칙10 · usability:이해가능성 | 360 에서 제목이 '사진을 직접 올려도 기록할 / 수 있어요'로 꺾여 '기록할 수'가 갈린다(ui-detail G). 390 은 한 줄. | 제목에 balance 를 주거나 '사진을 직접 올려도 / 기록할 수 있어요'처럼 의미 단위로 끊는다. | prototype-builder | 없음 |
| A-009 | onboarding.permission-denied | both | ux | Minor | usability:오류회복성 · usability:서비스 주도권 | 버튼이 '기록함으로 가기' 하나뿐이다. 거절을 되돌리고 싶은 사람(실수로 거절)이 권한을 다시 켤 길이 이 화면에 없다 (앱 기준 상태). | 보조 글자 버튼 '설정에서 사진 접근 허용하기'를 주 행동 아래에 둔다(앱 출시 때). 웹에서는 닿지 않는 상태라 앱 계약에만 추가. | prototype-builder · ux-writer | screens.json · content.json |

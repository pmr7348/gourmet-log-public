# revisit-notification.rated — 묶음 D 지적 (quality-r1)

- 캡처: `revisit-notification--rated@mobile.png` (390×844) · `revisit-notification--rated@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-025 | revisit-notification.rated | both | ux | Major | usability:변화제시성 · usability:오류회복성 · pyramid-4 · prd | 평가 뒤에 「평가를 남겼어요」 한 줄만 보이고 무엇을 골랐는지(좋음 · 보통 · 별로)가 없다. design-rules 154 「가능하면 고른 평가를 함께 보인다」 — 코드에는 제목 자리가 있으나 rated 목업 데이터에 rating 이 비어 있어 안 나온다. 잘못 누른 평가를 고치거나 방문 기록으로 갈 길도 없다 (목표 4단계 화면) | 「좋음으로 남겼어요」처럼 고른 값을 먼저 보이고, 곁에 조용한 링크 「바꾸기」 또는 「기록 보기」(→ visit-detail)를 둔다. msw rated 시나리오에 rating 값을 넣는다 | prototype-builder | content.json |
| D-026 | revisit-notification.rated | both | graphic | Polish | law:피크엔드 법칙 · llm-inferred | 완료 확인이 입력칸처럼 보이는 평평한 종이색 상자다. 평가를 끝낸 순간인데 끝났다는 표시(체크 · 도장)가 없다 | graphic-add: 상자 왼쪽에 작은 인주 도장형 체크(「평가 완료」 2D, SealStamp 축소판 — 화면 도장 수 2 이하 유지)를 둔다 | graphic | visual-spec.json |

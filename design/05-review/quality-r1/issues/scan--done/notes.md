# scan.done — 품질 보강 검수 r1 · 묶음 A

- 원본: `scan--done@mobile.png` (390×844) · `scan--done@mobile-min.png` (360×800)
- 표시본: `scan--done@mobile--marked.png` · `scan--done@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-025 | scan.done | both | ux | Minor | law:피크엔드 법칙 · usability:변화제시성 · prd | 결과 화면이 제목 한 줄 + '식당 7곳' 회색 캡션뿐이다. 찾은 방문이 어떤 것인지 미리 보이지 않고, 식당을 못 정한 방문(확인 필요)이 몇 건인지도 말하지 않는다. 프로젝트 규칙상 '끝'(등록 직후)은 공을 들일 순간이다. | 찾은 방문 썸네일 3~4장 띠와 '확인 필요 n건은 기록함에서 정할 수 있어요' 한 줄을 더한다(독촉 없이 사실만). | prototype-builder · ux-writer | content.json · screens.json |
| A-028 | scan.done | both | graphic (graphic-add) | Minor | law:피크엔드 법칙 · usability:이해가능성 | 완료(성공) 그림이 home.empty(기록 없음)와 같은 '펼친 책 + 젓가락' 그림이다. 성공과 빈 상태가 같은 그림이라 결과의 기쁨이 전해지지 않고, 젓가락이 책과 그림자 밖으로 삐져나와 구도가 어색하다. | graphic-add: 완료 전용 2D 그림 — 펼친 기록장에 인주 도장(방문 수)이 찍히는 장면. 브랜드 인주색 1곳만, 같은 먹선 스타일, 2D. | graphic | 없음 |

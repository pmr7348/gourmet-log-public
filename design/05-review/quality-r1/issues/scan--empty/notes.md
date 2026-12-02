# scan.empty — 품질 보강 검수 r1 · 묶음 A

- 원본: `scan--empty@mobile.png` (390×844) · `scan--empty@mobile-min.png` (360×800)
- 표시본: `scan--empty@mobile--marked.png` · `scan--empty@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-021 | scan.empty | both | graphic (graphic-add) | Minor | usability:이해가능성 · llm-inferred | '고른 사진이 없어요' 빈 상태가 스캔 중을 뜻하는 그림(사진 카드 + 빨간 스캔선 + 반짝이)을 그대로 쓴다. 같은 그림이 소개 3장 · 권한 거부 · 스캔 시작 · 스캔 중 · 빈 결과 5곳에 쓰여 상태 구분이 안 된다. | graphic-add: 빈 결과 전용 2D 그림 — 비어 있는 사진 액자(점선 테두리) 옆에 빈 그릇, 반짝이 없이 차분하게. 같은 먹선 스타일, 2D. | graphic | 없음 |
| A-027 | scan.empty | both | visual | Polish | usability:일반화 가능성 · llm-inferred | 같은 스캔 화면의 default · done 은 제목·본문이 왼쪽 정렬인데 empty 만 가운데 정렬이다. 본문은 두 크기 모두 '…음식 / 사진이 없다면'으로 '음식 사진'이 갈린다. | 스캔 화면 안 정렬을 하나로 맞추고(또는 빈 상태 공통 가운데 정렬을 규칙으로 명시), 본문은 문장 단위로 끊는다. | prototype-builder | 없음 |

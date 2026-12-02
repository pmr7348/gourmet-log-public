# scan.default — 품질 보강 검수 r1 · 묶음 A

- 원본: `scan--default@mobile.png` (390×844) · `scan--default@mobile-min.png` (360×800)
- 표시본: `scan--default@mobile--marked.png` · `scan--default@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-019 | scan.default | both | visual | Minor | writing:원칙10 · usability:이해가능성 | 단계 2 '같은 식당, 같은 시간대의 사진은 한 / 방문으로 묶어요'가 '한 방문'을 갈라 꺾인다. 줄 폭은 356(측정: design/05-review/quality-r1/evidence/A-019--scan--default@mobile--audit.json)인데 글은 오른쪽에 큰 빈자리를 남기고 일찍 꺾인다(빈 자리 크기는 눈대중). 360 도 같다. | 단계 글의 최대 폭 제한을 풀어 줄 폭을 다 쓰게 하고, keep-all + balance 로 '한 방문'이 붙어 있게 한다. | prototype-builder | 없음 |
| A-020 | scan.default | both | writing | Minor | writing:원칙6 · writing:원칙8 · prd | 모든 스캔 상태(default · loading · done · done-first-saved · empty)의 머리 제목이 '사진첩 정리'다. 웹에서는 고른 사진만 읽고(소개 3장 '사진첩 전체를 보지는 않아요'), '사진첩 전체 자동 정리'는 준비중 기능이다 — 머리 제목이 안 되는 기능 이름과 겹쳐 보인다. | 머리 제목을 '고른 사진 정리' 또는 '사진으로 기록'처럼 지금 하는 일로 바꾼다. | ux-writer | content.json |

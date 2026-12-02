# onboarding.page-3 — 품질 보강 검수 r1 · 묶음 A

- 원본: `onboarding--page-3@mobile.png` (390×844) · `onboarding--page-3@mobile-min.png` (360×800)
- 표시본: `onboarding--page-3@mobile--marked.png` · `onboarding--page-3@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-001 | onboarding.page-3 | both | graphic | Minor | usability:일반화 가능성 · law:유사의 법칙 | 소개 1·2장은 둥근 사진 액자(실사 음식 사진 + 도장)인데 3장만 작은 2D 선 그림(겹친 사진 카드 + 빨간 스캔선)이고 액자가 없다. 그림 크기·위치가 바뀌어 제목 높이도 장마다 뛴다(1·2장 제목은 사진 아래, 3장은 화면 위쪽). 1·2장은 본문 아래부터 페이지 점까지 빈 자리가 크다(눈대중). | 세 장의 그래픽 언어를 하나로 맞춘다 — 3장도 같은 크기 액자 안에 '고른 사진 몇 장 + 스캔선' 장면을 넣거나(실사 합성), 세 장 모두 같은 2D 선 그림 체계로 그린다. 그림 자리 높이를 고정해 제목이 같은 줄에 서게 한다. | graphic · prototype-builder | visual-spec.json |
| A-004 | onboarding.page-3 | both | ux | Minor | writing:원칙10 · usability:이해가능성 | 제목 바로 아래에 회색 안내 상자('고른 사진만 읽어요…')가 먼저 오고, 무엇을 하는지 설명('찍은 때와 장소로 어느 식당에서 먹었는지 찾아요')은 상자 아래 흐린 글자로 밀려 있다 — '왜 안심해도 되는지'를 '무엇을 하는지'보다 먼저 읽게 된다. 360 에서는 상자 안 글이 '보지는 / 않아요'로 꺾여 마지막 낱말만 남는다. | 제목 → 설명(무엇을 하나) → 안심 상자 순으로 바꾸고, 상자 글은 360 에서 한 줄 끝이 고아가 되지 않게 balance 처리한다. | prototype-builder | visual-spec.json |
| A-005 | onboarding.page-3 | both | ux | Polish | usability:예측가능성 · llm-inferred | 마지막 장에도 '건너뛰기'가 남아 있다. 넘길 장이 더 없는데 무엇을 건너뛰는지 모호하다. | 마지막 장은 '나중에 할게요'처럼 결과가 드러나는 말로 바꾸거나 주 행동 아래 보조 글자 버튼으로 옮긴다. | ux-writer | content.json |

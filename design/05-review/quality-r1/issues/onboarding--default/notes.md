# onboarding.default — 품질 보강 검수 r1 · 묶음 A

- 원본: `onboarding--default@mobile.png` (390×844) · `onboarding--default@mobile-min.png` (360×800)
- 표시본: `onboarding--default@mobile--marked.png` · `onboarding--default@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-003 | onboarding.default | 390 | writing | Polish | writing:원칙10 | 390 에서 본문이 '…바로 떠올릴 / 수 있어요'로 꺾여 둘째 줄에 '수 있어요'만 남는다. 2장 본문도 '…방문 수를 한 / 장으로'로 '한 장'이 갈린다. 360 에서는 둘 다 자연스럽다. | 본문에 text-wrap: balance(또는 pretty)를 주거나 문장을 다듬어 고아 줄을 없앤다. | prototype-builder · ux-writer | 없음 |

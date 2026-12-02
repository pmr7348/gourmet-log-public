# scan.done-first-saved — 품질 보강 검수 r1 · 묶음 A

- 원본: `scan--done-first-saved@mobile.png` (390×844) · `scan--done-first-saved@mobile-min.png` (360×800)
- 표시본: `scan--done-first-saved@mobile--marked.png` · `scan--done-first-saved@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-026 | scan.done-first-saved | both | ux | Minor | usability:일반화 가능성 · writing:원칙8 | 첫 저장 안내 '기록은 이 브라우저에만 저장돼요'에 '기록 내보내기' 링크가 없다. 같은 안내가 visit-detail.first-saved 에서는 상자 안 링크(export-from-note)와 함께 선다 — 같은 안내가 화면마다 다르게 동작한다. | design-rules 12-4 대로 같은 상자 안 Callout.Link '기록 내보내기'를 scan 에도 둔다(content.json 에 scan.done-first-saved.export-from-note 키 추가). | prototype-builder · ux-writer | content.json |

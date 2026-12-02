# login.loading — 품질 보강 검수 r1 · 묶음 A

- 원본: `login--loading@mobile.png` (390×844) · `login--loading@mobile-min.png` (360×800)
- 표시본: `login--loading@mobile--marked.png` · `login--loading@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-018 | login.loading | both | visual | Polish | usability:반응성 · llm-inferred | 로딩 시트가 default 시트의 절반 높이로 줄어 버튼을 누른 순간 시트가 크게 출렁인다(눈대중). 문구도 어느 계정으로 확인하는지 없다. | 로딩 때 시트 높이를 직전 높이로 유지하고 그 안에서 스피너를 보인다. 문구에 제공자 이름을 넣는다(예: '카카오 계정을 확인하고 있어요'). | prototype-builder · ux-writer | content.json |

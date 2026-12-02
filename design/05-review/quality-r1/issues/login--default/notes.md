# login.default — 품질 보강 검수 r1 · 묶음 A

- 원본: `login--default@mobile.png` (390×844) · `login--default@mobile-min.png` (360×800)
- 표시본: `login--default@mobile--marked.png` · `login--default@mobile-min--marked.png` (빨간 박스 = 이슈 위치)
- 검수일 2026-11-08 · 코드 해시 sha256:7c899581ecab…

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-010 | login.default | both | ux | Major | prd · law:능동적 사용자의 역설 · usability:이해가능성 | 로그인 시트에 가입하면 무엇이 좋은지가 없다. content.json 에 'screens.login.default.sheet-body' = '기기를 바꿔도 기록이 남아요'가 있지만 src/screens/login/index.tsx 가 그리지 않아, 화면에는 제목과 '앱 출시 후 로그인할 수 있어요'만 보인다. 프로젝트 규칙(ux-principles.project SCR-13 '가입 전에 가치를 먼저 보인다')과 어긋난다. | 제목 아래 가치 한 줄(sheet-body)을 먼저 두고, 준비중 안내(login-note)는 그 아래 보조 줄로 둔다. 자리·간격은 design-rules 12-2 에 한 줄 추가. | prototype-builder · rules-builder | design-rules.md |
| A-011 | login.default | both | graphic | Minor | usability:친숙성 · law:제이콥의 법칙 · ref:seukku | 카카오 버튼에는 말풍선 아이콘이 있는데 Apple · Google 버튼은 글자만 있다. 레퍼런스(015 seukku 로그인 시트)와 각 사 가이드는 로고를 함께 둔다 — 지금은 비공식 버튼처럼 보인다. | Apple 로고(검정 단색) · Google G 로고(공식 4색)를 카카오 아이콘과 같은 크기·같은 왼쪽 자리에 넣는다. 공식 에셋을 받아 public/assets 에 둔다. | graphic · prototype-builder | design-rules.md |
| A-012 | login.default | both | ux | Minor | writing:원칙8 · ref:seukku | '계속하면 이용약관과 개인정보 처리방침에 동의한 것으로 봅니다'에서 두 문서 이름이 링크가 아니다. 동의하는 내용을 읽을 길이 없다(레퍼런스 seukku 는 밑줄 링크). | '이용약관' · '개인정보 처리방침'을 밑줄 링크로 하고 문서 화면(또는 외부 페이지)을 연결한다. | prototype-builder | screens.json · content.json |
| A-013 | login.default | both | visual | Polish | usability:행동유도성 · llm-inferred | 시트 마지막 글(약관 안내)이 화면 아래 끝에서 16 떨어져 끝난다 — 약관 안내 y 784 · 높이 44 → 아래 828, 화면 높이 844 (측정: design/05-review/quality-r1/evidence/A-013--login--default@mobile--audit.json). 올리기 시트도 마지막 줄 아래가 828 (측정: design/05-review/quality-r1/evidence/A-013--home--default--upload-sheet@mobile--audit.json). 코드에 safe-area 아래 여백이 없어 홈 인디케이터가 있는 기기에서 더 붙을 수 있다. | 시트 본문 아래 여백을 screen-bottom + safe-area-bottom 으로 맞춘다(nearby 화면과 같은 방식). | prototype-builder | 없음 |

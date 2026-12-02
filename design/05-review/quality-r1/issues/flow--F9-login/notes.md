# flow--F9-login · 묶음 F (UX 흐름)

- 캡처: design/04-build/flow-strips/F9-login/ (390 기준) · 복사한 단계: #2, #3
- 표시본: strip--marked.png

| id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| F-014 | F9-login#2→#3 | both | flow | Major | prd · usability:일반화 가능성 · usability:예측가능성 | 「준비중」 처리 방식이 흐름마다 다르다. 설정의 알림 · 사진첩 전체 자동 정리는 어두운 글자 + 「준비중」 배지인데, 로그인 시트의 「카카오로 계속하기」는 노란 채움 버튼으로 시트에서 가장 강하다. flows.md 「비활성 요소의 상태」는 소셜 버튼을 어두운 보조 색으로, login.default 주 행동을 none 으로 정했다. 시트 머리에 「앱 출시 후 로그인할 수 있어요」를 읽은 뒤 가장 강한 버튼을 누르면 같은 말을 팝업으로 한 번 더 듣는다 (설정 → 시트 → 팝업 3겹) | 계약대로 소셜 버튼 셋을 어두운 보조 색으로 낮춘다(카카오 브랜드 색은 앱 출시 후 single 로 되돌릴 때). 시트 자체를 열지 않고 계정 줄에서 바로 app-soon-dialog 를 띄우는 안도 structure-builder 가 검토 | prototype-builder | - |

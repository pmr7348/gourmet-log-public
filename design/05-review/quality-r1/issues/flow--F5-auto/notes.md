# flow--F5-auto · 묶음 F (UX 흐름)

- 캡처: design/04-build/flow-strips/F5-auto/ (390 기준) · 복사한 단계: #1, #2, #3
- 표시본: strip--marked.png

| id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| F-001 | F5-auto#1→#2 · F5-c#1→#2 · F5-d#1→#2 | both | flow | Critical | pyramid-2 · usability:정확성 · law:작업 기억 · prd | 이미 있는 방문의 식당을 정하거나 바꾸려고 등록 확인(/register-confirm/{id})을 열면, 그 방문의 사진·일시·위치가 아니라 다른 사진이 보인다. F5-auto 는 7월 21일 13:00 물막국수 사진을 바꾸러 갔는데 8월 20일 12:40 수제비 사진과 「서울 종로구 삼청동 근처」가 뜬다. F5-c · F5-d 는 「장소를 못 찾음」(8월 8일 20:40, 위치 없음) 방문인데 8월 20일 12:40 과 삼청동 위치, 거리순 후보 3개가 뜬다. 코드: register-confirm 이 id 를 받아도 /api/candidates(방금 고른 사진, 없으면 고정 예시 UPLOAD)만 읽는다. 사용자는 틀린 일시·위치를 근거로 식당을 고르게 된다 | id 가 있으면 그 방문의 사진·일시·위치로 등록 확인을 채운다(/api/visits/{id} 또는 /api/candidates?visit={id}). 위치가 없는 방문이면 거리 후보를 보이지 않고 find-place 로 연다 (F-005 와 함께) | prototype-builder | - |
| F-010 | F2#3→#4 · F2-a#2→#3 · F5-c#3→#4 · F5-auto#2→#3 | both | flow | Major | usability:변화제시성 · usability:반응성 · law:피크엔드 법칙 · pyramid-3 | 새 방문을 저장하거나 식당을 정한·바꾼 직후 방문 상세가 아무 알림 없이 열린다. 화면은 예전 방문을 열었을 때와 똑같아 저장됐는지, 무엇이 바뀌었는지 알 수 없다 (F5-auto 는 고성막국수 → 삼청수제비로 바뀌었는데 표시가 없다). 앱 전체에서 토스트는 설정의 내보내기 하나뿐이다 | 저장·변경 직후 방문 상세 하단에 토스트(「삼청수제비 방문으로 남겼어요」 · 「식당을 바꿨어요」 + 되돌리기)를 띄운다. screens.json 에 해당 overlay(toast)를 더한다 | structure-builder | screens.json, content.json |
| F-015 | F5-c#2→#4 · F5-auto#2→#3 | both | flow | Minor | usability:예측가능성 · llm-inferred | 방문 상세 → 식당 정하기/바꾸기(push) → 후보 선택(replace) 순서라, 이력에 같은 방문 상세가 두 칸 남는다. 식당을 정한 뒤 뒤로 가기를 누르면 같은 방문 상세가 한 번 더 나와 두 번 눌러야 앞 화면에 닿는다 | id 가 있는 선택은 history.back() 으로 원래 방문 상세에 돌아가 다시 불러오거나, 등록 확인을 열 때 replace 로 연다 | prototype-builder | - |

# flow--F5-d · 묶음 F (UX 흐름)

- 캡처: design/04-build/flow-strips/F5-d/ (390 기준) · 복사한 단계: #1, #2, #3, #4
- 표시본: strip--marked.png

| id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| F-001 | F5-auto#1→#2 · F5-c#1→#2 · F5-d#1→#2 | both | flow | Critical | pyramid-2 · usability:정확성 · law:작업 기억 · prd | 이미 있는 방문의 식당을 정하거나 바꾸려고 등록 확인(/register-confirm/{id})을 열면, 그 방문의 사진·일시·위치가 아니라 다른 사진이 보인다. F5-auto 는 7월 21일 13:00 물막국수 사진을 바꾸러 갔는데 8월 20일 12:40 수제비 사진과 「서울 종로구 삼청동 근처」가 뜬다. F5-c · F5-d 는 「장소를 못 찾음」(8월 8일 20:40, 위치 없음) 방문인데 8월 20일 12:40 과 삼청동 위치, 거리순 후보 3개가 뜬다. 코드: register-confirm 이 id 를 받아도 /api/candidates(방금 고른 사진, 없으면 고정 예시 UPLOAD)만 읽는다. 사용자는 틀린 일시·위치를 근거로 식당을 고르게 된다 | id 가 있으면 그 방문의 사진·일시·위치로 등록 확인을 채운다(/api/visits/{id} 또는 /api/candidates?visit={id}). 위치가 없는 방문이면 거리 후보를 보이지 않고 find-place 로 연다 (F-005 와 함께) | prototype-builder | - |
| F-005 | F5-c#2→#3 · F5-d#2→#3 · F6-b(1건 갈래) | both | flow | Major | prd · usability:단축성 · usability:정확성 | 계약 불일치이면서 UX 문제다. flows.md F5-c 단계 2→3, F5-d(1건) 단계 1→2, F6-b 단계 3→4-a 는 「식당 정하기」를 누르면 바로 find-place(상호명 찾기)로 간다고 적었다. 실제로는 거리순 후보 목록(default)이 먼저 열리고 「다른 식당 찾기」를 한 번 더 눌러야 한다. 위치를 몰라 「장소를 못 찾음」이 된 방문에 거리(42m · 88m · 880m)와 「가장 가까워요」를 붙인 후보를 보이므로 단계가 하나 늘 뿐 아니라 근거 없는 후보를 권한다. F6-b 1건 갈래 처리는 코드에 있다(nearby goNeeds: needsCheck 1건이면 /register-confirm/{id}) — 다만 같은 이유로 후보 목록으로 간다 | id 가 있고 위치가 없는 방문(unmatched)은 register-confirm 을 find-place 로 바로 연다(주소에 mode 를 싣거나 init.mode). 위치가 있는 auto-decided 의 「다른 곳인가요?」(F5)는 지금처럼 후보 목록이 맞다 | prototype-builder | - |
| F-006 | F2-a#1→#2 · F2-b#1 · F5-d#3 | both | flow | Major | pyramid-2 · usability:정확성 · usability:일반화 가능성 | 앞 화면이 「이 사진은 위치를 알 수 없어요」라고 말한 직후의 식당 찾기 목록이 첫 줄에 「가장 가까워요」 태그를 달고, 맨 위에 「사진 찍은 곳 근처 식당 보기」 줄을 보인다. 위치를 모른다고 해 놓고 가깝다고 권하는 모순이다. 코드: FindPlace 가 query 가 비면 첫 줄을 nearest 로 표시하고, 사진 위치 유무를 보지 않는다(photoData 를 받고도 쓰지 않음) | 사진 위치가 없으면 「가장 가까워요」 태그와 「사진 찍은 곳 근처 식당 보기」 줄을 빼고, 목록 머리를 「자주 간 곳」 등 실제 정렬 기준으로 바꾼다 | prototype-builder | - |

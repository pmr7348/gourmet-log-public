# flow--F6-b · 묶음 F (UX 흐름)

- 캡처: design/04-build/flow-strips/F6-b/ (390 기준) · 복사한 단계: #1, #2
- 표시본: strip--marked.png

| id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| F-005 | F5-c#2→#3 · F5-d#2→#3 · F6-b(1건 갈래) | both | flow | Major | prd · usability:단축성 · usability:정확성 | 계약 불일치이면서 UX 문제다. flows.md F5-c 단계 2→3, F5-d(1건) 단계 1→2, F6-b 단계 3→4-a 는 「식당 정하기」를 누르면 바로 find-place(상호명 찾기)로 간다고 적었다. 실제로는 거리순 후보 목록(default)이 먼저 열리고 「다른 식당 찾기」를 한 번 더 눌러야 한다. 위치를 몰라 「장소를 못 찾음」이 된 방문에 거리(42m · 88m · 880m)와 「가장 가까워요」를 붙인 후보를 보이므로 단계가 하나 늘 뿐 아니라 근거 없는 후보를 권한다. F6-b 1건 갈래 처리는 코드에 있다(nearby goNeeds: needsCheck 1건이면 /register-confirm/{id}) — 다만 같은 이유로 후보 목록으로 간다 | id 가 있고 위치가 없는 방문(unmatched)은 register-confirm 을 find-place 로 바로 연다(주소에 mode 를 싣거나 init.mode). 위치가 있는 auto-decided 의 「다른 곳인가요?」(F5)는 지금처럼 후보 목록이 맞다 | prototype-builder | - |
| F-026 | F6-b#1→#2 | both | flow | Minor | prd · usability:예측가능성 | 계약 안에서 F6 단계 1(식당이 정해진 방문이 1건 이상일 때만 「근처에서 가본 곳」 진입을 낸다 — 코드도 hasPlaces 로 숨김)과 F6-b 단계 2(기록은 있으나 모두 식당 빈 방문이면 근처를 연다)가 부딪친다. 그래서 nearby.no-places 와 open-needs-check(1건 · 2건 갈래)는 실제 사용에서 닿지 않고 ?state= 로만 열린다 | 진입을 「기록 1건 이상」으로 넓혀 no-places 를 살리거나, F6-b 를 앱 기준·주소 전용 상태로 표시한다 | structure-builder | flows.md |

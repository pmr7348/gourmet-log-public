# flow--F5 · 묶음 F (UX 흐름)

- 캡처: design/04-build/flow-strips/F5/ (390 기준) · 복사한 단계: #4, #5, #6, #8, #9
- 표시본: strip--marked.png

| id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| F-011 | F5#5→#6 · F5-b#4→#5 · F8-c#2→#3 | both | flow | Major | pyramid-2 · usability:정확성 · law:포스텔의 법칙 | 고치기에서 합계만 바꾸면 메뉴 줄과 맞지 않는 값이 그대로 저장된다. 메뉴 평양냉면 2×15,000 + 편육 24,000(=54,000원)인데 저장 뒤 합계가 15,000원 · 12,000원 · 13,000원으로 보인다. 저장 전 경고도, editing-invalid 갈래도 없다 | 메뉴 줄이 있으면 합계를 줄 합으로 자동 계산하고 직접 입력은 잠그거나, 다를 때 「메뉴 합과 달라요」 안내와 함께 어느 값을 쓸지 고르게 한다. 규칙을 screens.json editing-invalid 조건에 적는다 | structure-builder | screens.json, content.json |
| F-012 | F5#4→#5 (editing) | both | flow | Major | usability:오류회복성 · law:손실 회피 · prd | 고치기 화면은 같은 주소 안의 화면 상태라 브라우저 뒤로 가기·밀어서 뒤로 가기를 하면 미저장 이탈 확인(leave-confirm) 없이 방문 상세 앞 화면으로 빠져나가고 고친 값이 사라진다. 확인 창은 화면 위 < · 취소 버튼에만 걸려 있다. flows.md F13 표는 「저장 않고 나가는 길은 뒤로 가기(미저장 이탈 확인)가 맡는다」고 적었다 | 고치기에 들어갈 때 이력 한 칸을 쌓고(pushState), popstate 에서 dirty 면 leave-confirm 을 띄운다. 새로고침·탭 닫기는 beforeunload 로 막는다 | prototype-builder | - |
| F-020 | F5#8→#9 · F9#5→#6 · F5#5→#6 | both | flow | Minor | usability:반응성 · usability:변화제시성 | 방문 지우기 뒤 기록함, 기록 전체 지우기 뒤 빈 기록함, 고치기 저장 뒤 방문 상세가 결과 알림 없이 열린다. 지운 방문이 정말 사라졌는지 목록을 훑어야 알 수 있다 (전체 11 → 10건만 바뀜) | 「방문을 지웠어요」 · 「기록을 모두 지웠어요」 · 「고친 내용을 저장했어요」 토스트를 도착 화면 하단에 띄운다 | prototype-builder | screens.json, content.json |
| F-025 | F5#8 · F9#4→#5 · demo#2 | both | flow | Minor | usability:일반화 가능성 · law:제이콥의 법칙 | 확인 창 버튼 배치가 흐름마다 다르다. 방문 지우기 · 기록 전체 지우기는 「취소」 위 · 실행 아래로 세로로 쌓고, 예시 끝내기는 「계속 둘러보기」 왼쪽 · 「끝내기」 오른쪽 가로 배치다. 손이 익힌 자리에 다른 버튼이 온다 | 두 선택지 확인 창의 배치를 design-rules 에 하나로 정한다(가로 · 오른쪽이 실행 등) | rules-builder | design-rules.md |

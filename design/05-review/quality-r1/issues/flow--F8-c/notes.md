# flow--F8-c · 묶음 F (UX 흐름)

- 캡처: design/04-build/flow-strips/F8-c/ (390 기준) · 복사한 단계: #2, #3
- 표시본: strip--marked.png

| id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| F-011 | F5#5→#6 · F5-b#4→#5 · F8-c#2→#3 | both | flow | Major | pyramid-2 · usability:정확성 · law:포스텔의 법칙 | 고치기에서 합계만 바꾸면 메뉴 줄과 맞지 않는 값이 그대로 저장된다. 메뉴 평양냉면 2×15,000 + 편육 24,000(=54,000원)인데 저장 뒤 합계가 15,000원 · 12,000원 · 13,000원으로 보인다. 저장 전 경고도, editing-invalid 갈래도 없다 | 메뉴 줄이 있으면 합계를 줄 합으로 자동 계산하고 직접 입력은 잠그거나, 다를 때 「메뉴 합과 달라요」 안내와 함께 어느 값을 쓸지 고르게 한다. 규칙을 screens.json editing-invalid 조건에 적는다 | structure-builder | screens.json, content.json |

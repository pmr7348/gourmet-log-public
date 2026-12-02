# register-confirm--find-place-empty — 품질 보강 검수 묶음 B (quality-r1)

- 원본: register-confirm--find-place-empty@mobile.png · register-confirm--find-place-empty@mobile-min.png
- 표시본: register-confirm--find-place-empty@mobile--marked.png · register-confirm--find-place-empty@mobile-min--marked.png
- 이 화면에 표시한 이슈 3개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-009 | register-confirm.find-place-empty | both | ux | Minor | law:제이콥의 법칙 · usability:단축성 | 검색칸 안에 지우기(×) 단추가 없고, 화면 맨 아래 가장 큰 먹색 버튼이 「검색어 지우기」다. 지운 뒤 다시 입력하려면 위 검색칸까지 손을 옮겨야 한다. | 검색칸 오른쪽에 지우기(×) 단추를 둔다. 아래 「검색어 지우기」를 유지한다면 누른 뒤 검색칸에 커서를 둬 바로 다시 입력할 수 있게 한다. | prototype-builder | 없음 |
| B-010 | register-confirm.find-place-empty | both | graphic | Minor | usability:이해가능성 · llm-inferred | [graphic-add] 검색 결과 없음에 위치 없음(register-confirm.empty)과 같은 「지도 + × 표시」 그림을 다시 쓴다. 이 화면의 뜻은 '위치를 모름'이 아니라 '이 글자로 찾은 식당이 없음'이라 그림이 뜻을 거꾸로 전한다. | 검색 결과 없음 전용 2D 그림을 만든다 — 기존 빈 화면 그림과 같은 선 스타일(먹색 2px 윤곽 + 인주 빨강 한 점 강조 + 바닥 그림자 타원): 돋보기가 빈 메뉴판/수첩 위에 놓인 그림. 크기는 기존 빈 화면 그림과 같게. | graphic | visual-spec.json |
| B-011 | register-confirm.find-place-empty | both | writing | Polish | writing:원칙8 | 「찾는 식당이 없어요. 다른 글자로 찾아보세요」 — 제목 없이 본문 한 줄이고, '다른 글자'가 무엇인지 단서가 없다. (이 문구는 ux-writing.project.md 실제 사례에 올라 있다) | 제목 「‘{검색어}’로 찾은 식당이 없어요」 + 본문 「상호 일부만 넣어 보세요 (예: 손만두)」. 바꾸면 프로젝트 규칙 사례 줄도 함께 고친다. | ux-writer | content.json |

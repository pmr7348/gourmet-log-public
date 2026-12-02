# settings.default — 묶음 C 이슈 (quality-r1)

캡처: settings--default@mobile--marked.png · settings--default@mobile-min--marked.png · settings--default@mobile-min.png · settings--default@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-038 | settings.default | both | ux | Minor | usability:행동유도성 · law:제이콥의 법칙 | 「서비스 소개 다시 보기」 줄은 눌리는 줄인데 오른쪽 끝이 비어 있다. 준비중 줄은 배지가 그 자리를 차지해 신호가 있지만 동작하는 줄에는 아무 표시가 없어 오히려 덜 눌려 보인다 | 동작하는 이동 줄 끝에 chevron(›)을 단다. 12-2 의 「준비중 줄은 화살표 없음」 규칙은 그대로 두고, 12-6 replay 줄에 화살표를 추가한다 | rules-builder | design-rules.md · visual-spec.json |
| C-039 | settings.default | both | visual | Minor | ui-detail:C | 구역 머리와 첫 줄 사이 간격이 구역마다 다르다 — 「권한」 머리 끝 473 → 위치 줄 481 (8), 「서비스」 머리 끝 619 → 소개 줄 631 (12). visual-spec headerToContent 는 x3(12) — 측정: design/05-review/quality-r1/evidence/qc-settings-rhythm--settings--default@mobile--audit.json | 권한 · 계정 구역 VStack gap 을 x3 으로 맞춘다 | prototype-builder | - |
| C-040 | settings.default | both | ux | Major | pyramid-2 · usability:이해가능성 · llm-inferred | 출시 설정 화면에 기본 항목이 없다 — 개인정보 처리방침 · 이용약관 · 문의하기 · 버전 정보. 영수증 사진을 외부 글자 읽기 서비스로 보내고 위치를 쓰는 서비스라 처리방침 링크가 없으면 신뢰(피라미드 2단계)가 흔들린다 | 맨 아래 「정보」 구역을 더해 개인정보 처리방침 · 이용약관 · 문의하기 줄(외부 링크 표시)과 앱 버전 한 줄을 둔다 | rules-builder | screens.json · content.json · design-rules.md |
| C-041 | settings.default | both | visual | Minor | ui-detail:F · usability:일반화 가능성 | design-rules 「단독 주 행동 버튼은 화면 맨 아래 하단 자리」 규칙과 달리, settings 의 단독 주 행동 「기록 내보내기」는 내용 중간(y 250)에 있다 — 측정: design/05-review/quality-r1/evidence/qc-toast--settings--default--export-toast@mobile--audit.json. 화면 판단으로는 지금 자리가 맞지만 규칙 문서에 예외가 적혀 있지 않다 | 설정은 목록형 화면이라 내보내기를 「내 데이터」 구역 안에 두는 예외를 design-rules 에 명시한다 (화면은 그대로) | rules-builder | design-rules.md |
| C-042 | settings.default · settings.default.delete-all-confirm | both | writing | Minor | writing:원칙6 | 같은 행동을 「기록 전체 지우기」(설정 버튼)와 「기록을 모두 지울까요」·「모두 지우기」(확인 창)로 부른다 — 전체/모두가 섞인다 | 「기록 모두 지우기」로 맞추거나 확인 창을 「기록을 전체 지울까요」로 맞춰 한 낱말로 고정한다 | ux-writer | content.json |
| C-043 | settings.default | both | writing | Polish | writing:원칙8 | 「방문과 메뉴를 파일로 받아요」 — 어떤 파일(형식)인지, 사진도 들어가는지 알 수 없다 | 「방문 · 메뉴 · 금액을 CSV 파일로 받아요 (사진은 빠져요)」처럼 형식과 범위를 적는다 | ux-writer | content.json |

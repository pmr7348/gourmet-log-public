# 품질 보강 검수 quality-r1 — 묶음 C (receipt · search · place-detail · settings)

- 확인한 캡처: 36장 (화면×상태×크기, 겹침 화면 포함)
- 기준: 출시 수준 디테일 · 지원 폭 모바일 360~390 · 점수 없음
- 이슈: Critical 0 · Major 2 · Minor 34 · Polish 15 (합계 51)
- 영역: ux 17 · writing 15 · visual 15 · graphic 3 · responsive 1
- 측정 증거: design/05-review/quality-r1/evidence/qc-*.json (measure.mjs --phase audit 결과 사본)
- 재발: 없음 (history rv-07 · rv-15 · rv-16 · rv-18 · rv-19 · rv-24 · rv-26 · rv-34 확인 — 같은 결함 재현 없음. C-025 는 rv-24 를 고친 뒤 남은 다른 모양 차이)

## 확인 목록

| 화면.상태(.겹침) | 크기 | 결과 | 이슈 |
|---|---|---|---|
| receipt.default | 390 | 이슈 있음 | C-001, C-002, C-003, C-004 |
| receipt.default | 360 | 이슈 있음 | C-001, C-002, C-003, C-004 |
| receipt.loading | 390 | 이슈 있음 | C-005 |
| receipt.loading | 360 | 이슈 있음 | C-005 |
| receipt.result | 390 | 이슈 있음 | C-006, C-007, C-008, C-009, C-010 |
| receipt.result | 360 | 이슈 있음 | C-006, C-007, C-008, C-009, C-010 |
| receipt.error | 390 | 이슈 있음 | C-011, C-012, C-013 |
| receipt.error | 360 | 이슈 있음 | C-011, C-012, C-013 |
| search.default | 390 | 이슈 있음 | C-014, C-015, C-016, C-017, C-018 |
| search.default | 360 | 이슈 있음 | C-014, C-015, C-016, C-017, C-018 |
| search.results | 390 | 이슈 있음 | C-019, C-020, C-021, C-022, C-023 |
| search.results | 360 | 이슈 있음 | C-019, C-020, C-021, C-022, C-023 |
| search.loading | 390 | 이슈 있음 | C-019, C-024 |
| search.loading | 360 | 이슈 있음 | C-019, C-024 |
| search.empty | 390 | 이슈 있음 | C-019, C-025, C-026 |
| search.empty | 360 | 이슈 있음 | C-019, C-025, C-026 |
| place-detail.default | 390 | 이슈 있음 | C-027, C-028, C-029 |
| place-detail.default.share-card | 390 | 이슈 있음 | C-030, C-031, C-032 |
| place-detail.default | 360 | 이슈 있음 | C-027, C-028, C-029 |
| place-detail.default.share-card | 360 | 이슈 있음 | C-030, C-031, C-032 |
| place-detail.loading | 390 | 이슈 있음 | C-033 |
| place-detail.loading | 360 | 이슈 있음 | C-033 |
| place-detail.empty | 390 | 이슈 있음 | C-025, C-034, C-035 |
| place-detail.empty | 360 | 이슈 있음 | C-025, C-034, C-035 |
| place-detail.share-fallback | 390 | 이슈 있음 | C-031, C-036, C-037 |
| place-detail.share-fallback | 360 | 이슈 있음 | C-031, C-036, C-037 |
| settings.default | 390 | 이슈 있음 | C-038, C-039, C-040, C-041, C-042, C-043 |
| settings.default.export-toast | 390 | 이슈 있음 | C-044, C-045 |
| settings.default.delete-all-confirm | 390 | 이슈 있음 | C-042, C-046, C-047 |
| settings.default.delete-all-final | 390 | 이슈 있음 | C-046, C-048, C-049 |
| settings.default.app-soon-notification | 390 | 이슈 있음 | C-051 |
| settings.default | 360 | 이슈 있음 | C-038, C-039, C-040, C-041, C-042, C-043 |
| settings.default.export-toast | 360 | 이슈 있음 | C-044, C-045 |
| settings.default.delete-all-confirm | 360 | 이슈 있음 | C-042, C-046, C-047 |
| settings.default.delete-all-final | 360 | 이슈 있음 | C-046, C-048, C-049 |
| settings.default.app-soon-notification | 360 | 이슈 있음 | C-050, C-051 |

## 이슈 전체

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-001 | receipt.default | both | writing | Minor | writing:원칙6 · usability:예측가능성 | 안내 제목은 「영수증이 한 장 가득 보이게 찍어 주세요」, 주 행동은 「영수증 사진 고르기」, 오류 화면 주 행동은 「다시 찍기」. 웹에서는 카메라가 아니라 파일·사진을 고르는 동작인데 「찍기」와 「고르기」가 한 흐름 안에서 섞여 있다 | 동작 이름을 「고르기」로 맞춘다. 제목은 「영수증이 한 장 가득 나온 사진을 골라 주세요」로, 오류 주 행동은 「다른 사진 고르기」로 바꾼다. 「찍기」는 촬영 요령(밝은 곳·평평하게)에만 쓴다 | ux-writer | content.json |
| C-002 | receipt.default | both | ux | Minor | usability:행동유도성 · ui-detail:H | 위쪽 큰 점선 상자(pick-area)는 점선 테두리 때문에 「눌러서 올리는 자리」처럼 보이는데, 코드상 누를 수 없는 그림 상자다(onClick 없음). 사용자가 상자를 눌러도 아무 일이 일어나지 않는다 | 상자 전체를 pick-receipt 와 같은 동작으로 눌리게 만든다(눌림 피드백 포함). 그림 자리로만 둘 거라면 점선을 없애고 일반 면으로 바꾼다 | prototype-builder | - |
| C-003 | receipt.default | both | visual | Polish | ui-detail:G | 외부 전송 고지 상자가 「…외부 서비스로 / 보내요」로 끊겨 둘째 줄에 「보내요」 한 낱말만 남는다 (390 · 360 모두) | 고지 문장에 text-wrap: pretty(또는 balance)를 걸어 두 줄 길이를 고르게 하거나, 문구를 한 줄에 들게 줄인다(예: 「영수증 사진은 글자를 읽으려고 외부로 보내요」) | prototype-builder | - |
| C-004 | receipt.default | both | visual | Polish | ui-detail:M · llm-inferred | 안내 두 줄 아래부터 하단 고지 상자까지 큰 빈 면이 남는다(눈대중 약 250px). 위쪽 일러스트 상자와 아래 버튼 묶음이 따로 떠 있는 느낌 | 빈 자리에 촬영 요령 2~3개(밝은 곳 · 평평하게 · 영수증 전체가 보이게)를 작은 아이콘 목록으로 두거나, 일러스트 상자를 키워 화면 무게 중심을 내린다 | rules-builder | visual-spec.json |
| C-005 | receipt.loading | both | ux | Minor | usability:반응성 · usability:사용자 주도권 | 읽는 동안 고른 영수증 사진이 보이지 않고 default 와 같은 일러스트만 나온다. 어떤 사진을 읽는 중인지 확인할 수 없고, 잘못 골랐을 때 「그만두기」 같은 길이 뒤로 가기밖에 없다 | 고른 영수증 사진을 작게 보여 주고 그 위에 읽는 중 표시(스캔 줄 · 스피너)를 얹는다. 아래에 보조 버튼 「그만두기」(ghost)를 둔다 | prototype-builder | content.json |
| C-006 | receipt.result | both | ux | Major | usability:정확성 · usability:오류감지성 · pyramid-2 | 결과 표 위 썸네일이 사용자가 고른 영수증 사진이 아니라 고정 일러스트(receipt-a.svg)다(코드: PhotoSlot src={art}). 「읽은 값이 흐릿해요」라고 알리면서도 원본과 비교할 방법이 없어 24,000원이 맞는지 판단할 수 없다 | 고른 사진을 썸네일로 보여 주고, 누르면 크게 볼 수 있게 한다. 흐릿한 줄을 누르면 원본의 해당 부분을 확대해 보여 주면 더 좋다 | prototype-builder | - |
| C-007 | receipt.result | both | ux | Minor | usability:오류회복성 · usability:사용자 주도권 | 흐릿하게 읽힌 줄(편육)은 ×로 지우는 것만 가능하다. 메뉴명은 맞고 값만 틀렸을 수 있는데 고칠 길이 없고, 안내도 「흐린 줄은 지울 수 있어요」뿐이다 | 흐릿한 줄을 누르면 수량·단가를 고치는 입력으로 바뀌게 한다(ReceiptTable edit 모드 재사용). 안내 문구도 「흐린 줄은 고치거나 지울 수 있어요」로 | prototype-builder | content.json · screens.json |
| C-008 | receipt.result | both | visual | Minor | ui-detail:D · ui-detail:K | 합계 금액이 단가 열과 오른쪽 끝이 맞지 않는다. 단가 열 오른쪽 끝 325.1 · 합계 오른쪽 끝 373 — 48 차이(× 자리 폭만큼 밀림). 표를 위에서 아래로 훑을 때 합계가 열 밖으로 튀어나와 보인다 — 측정: design/05-review/quality-r1/evidence/qc-receipt-total--receipt--result@mobile--audit.json | 합계 줄에도 × 자리 폭만큼 오른쪽을 비워 단가 열과 오른쪽 끝을 맞추거나, 합계를 표 밖의 별도 요약 줄로 분리한다 | prototype-builder | - |
| C-009 | receipt.result | both | writing | Polish | writing:원칙5 · writing:원칙8 | 상단 안내 제목 「읽은 값이 흐릿해요」와 줄 배지 「읽은 값이 흐릿해요」가 같은 문장이다. 상단은 몇 줄이 문제인지 말하지 않는다 | 상단은 「1줄이 흐릿하게 읽혔어요」처럼 개수를 알리고, 배지는 「흐릿함」 정도로 줄인다 | ux-writer | content.json |
| C-010 | receipt.result | both | ux | Minor | usability:오류회복성 · usability:대체성 | 결과가 통째로 틀렸을 때(다른 영수증을 골랐을 때) 다시 고르는 길이 화면에 없다. 하단에는 「이 방문에 붙이기」 하나뿐이고 뒤로 가기만 남는다 | 하단 바 주 행동 아래에 보조 버튼 「다른 사진 고르기」(ghost medium)를 둔다 (visit-detail unmatched 바와 같은 2단 구성) | prototype-builder | content.json |
| C-011 | receipt.error | both | graphic | Minor | usability:오류감지성 · ui-detail:M | default · loading · error 세 상태가 모두 같은 일러스트(receipt-a.svg — 영수증 + 돋보기)를 쓴다. 오류 화면이 그림만 보면 정상 화면과 구분되지 않는다. [graphic-add] | graphic-add: 오류용 2D 일러스트 — 같은 선 굵기·먹색 선 + 인주색 포인트 스타일로, 글자 줄이 번지고 구겨진 영수증 옆에 작은 물음표(또는 흐린 돋보기). loading 은 같은 영수증 위로 인주색 스캔 줄이 위아래로 지나가는 2D 모션(Lottie/CSS)으로 바꾸면 세 상태가 구분된다 | graphic | visual-spec.json |
| C-012 | receipt.error | both | writing | Minor | ui-detail:A · writing:원칙9 | 오류 내용이 제목 없이 회색 안내 상자 한 개로만 나온다. default 는 굵은 제목 + 보조 문장인데 오류는 위계가 한 단계 낮아, 무엇이 실패했는지가 가장 약하게 보인다 | default 와 같은 구성으로 제목(t5Bold) 「영수증을 읽지 못했어요」 + 보조 문장 「조금 더 밝은 곳에서 평평하게 놓고 찍은 사진으로 골라 주세요」로 나눈다 | ux-writer | content.json |
| C-013 | receipt.error | both | writing | Minor | writing:원칙8 · usability:예측가능성 | 보조 버튼 「건너뛰기」가 무엇을 건너뛰고 어디로 가는지 알 수 없다 (코드상 영수증 없이 방문 상세 또는 기록함으로 이동) | 「영수증 없이 저장하기」처럼 결과를 말하는 이름으로 바꾼다 | ux-writer | content.json |
| C-014 | search.default | both | visual | Polish | ui-detail:D | 뒤로 가기 버튼 가운데 y 44, 검색 입력 가운데 y 40 — 4 어긋나 머리 줄이 살짝 기울어 보인다. 뒤로 가기와 입력 칸 사이도 넓게 비어 있다 — 측정: design/05-review/quality-r1/evidence/qc-search-empty--search--empty@mobile--audit.json | 머리 줄 HStack 의 위 여백을 뒤로 가기 쪽과 같게 맞춰 두 요소 가운데를 맞추고, 뒤로 가기 오른쪽 여백을 줄여 입력 칸을 넓힌다 | prototype-builder | - |
| C-015 | search.default | both | ux | Minor | usability:사용자 주도권 · law:제이콥의 법칙 | 최근 검색어 칩을 하나씩 지우거나 전체를 지우는 방법이 없다. 검색어는 사적인 기록인데 남기만 한다 | 칩마다 × 를 붙이고 「최근 검색어」 머리 오른쪽에 「모두 지우기」(ghost small)를 둔다. 용어는 「지우기」로 통일 | prototype-builder | content.json · screens.json |
| C-016 | search.default | both | ux | Minor | usability:이해가능성 · law:청킹 | 최근 검색어 아래 방문 목록에 구역 머리가 없다. 「2026년 8월」 월 머리만 있어서 이 목록이 최근 기록인지 검색 결과인지 알 수 없다 | 「최근 검색어」와 같은 모양의 머리 「최근 기록」을 둔다 (rv-19 에서 「최근 방문」은 검색어 머리로 쓰지 않기로 했으니 그것과 겹치지 않는 이름으로) | ux-writer | content.json |
| C-017 | search.default | both | writing | Minor | writing:원칙6 · usability:일반화 가능성 | 방문 행의 둘째 줄이 행마다 다른 종류다 — 을지면옥은 메뉴(평양냉면 · 편육), 부촌육회는 금액(18,000원), 셋째 행은 「메뉴 기록 없음」. 같은 자리의 정보 종류가 바뀌어 훑어보기 어렵다 | 둘째 줄은 메뉴로 고정하고, 메뉴가 없을 때만 「메뉴 기록 없음」(또는 금액을 「· 18,000원」으로 덧붙임)으로 규칙을 정한다 | prototype-builder | design-rules.md |
| C-018 | search.default | both | visual | Polish | usability:이해가능성 · llm-inferred | 검색 칸 안내 글자 「상호명이나 메뉴로 찾기」가 매우 연해 종이 바탕에서 잘 안 읽힌다(눈대중 — 안내 글자 색은 measure 로 잴 수 없음) | 안내 글자 색을 fg.placeholder 기준 대비 4.5:1 근처로 올린다 | rules-builder | design-rules.md |
| C-019 | search.results · search.loading · search.empty | both | ux | Minor | usability:단축성 · law:제이콥의 법칙 | 검색어가 들어간 상태에서 입력 칸에 지우기(×) 버튼이 없다. 다른 말로 찾으려면 글자를 하나씩 지워야 한다 (empty 에서만 큰 「검색어 지우기」 버튼이 있음) | TextField 에 글자가 있을 때 오른쪽 끝에 지우기 아이콘(SuffixIcon/ClearButton)을 둔다 | prototype-builder | - |
| C-020 | search.results | both | ux | Polish | usability:이해가능성 | 결과에서 검색어와 맞은 부분이 강조되지 않는다(「평양냉면」 안의 「냉면」). 식당 이름이 같은 행이 여러 개라 왜 걸렸는지 한눈에 안 보인다 | 맞은 글자를 굵게 또는 먹색으로 강조한다 | prototype-builder | - |
| C-021 | search.results | both | writing | Minor | writing:원칙8 · writing:원칙6 | 「4건」이 식당 1곳 + 방문 3번을 합친 수다. 화면에는 식당 줄 1개와 방문 행 3개가 보여 사용자가 무엇을 센 것인지 알기 어렵다 | 「식당 1 · 방문 3」처럼 나눠 보이거나, 탭(전체/식당/메뉴)에 따라 세는 대상을 이름으로 붙인다 | ux-writer | content.json |
| C-022 | search.results | both | ux | Minor | usability:행동유도성 · law:유사의 법칙 | 식당 결과 줄(을지면옥 · 한식 · 냉면 · 3번 방문)에 구역 머리·썸네일·화살표가 없어 방문 행과 모양이 전혀 다르고, 눌러서 식당 상세로 간다는 신호가 없다 | 식당 결과 위에 「식당」, 방문 목록 위에 「방문」 구역 머리를 둔다. 식당 줄 끝에 chevron 을 달거나 대표 사진 썸네일을 넣어 눌리는 줄임을 보인다 | rules-builder | visual-spec.json · content.json |
| C-023 | search.results | both | graphic | Polish | ui-detail:H · law:유사의 법칙 | 사진이 없는 방문 썸네일이 점선 테두리 + 그릇 아이콘이다. 점선은 앱 안에서 「여기에 올리기」 자리(영수증 default 점선 상자)와 같은 모양이라 빈 업로드 칸처럼 읽힌다 | 사진 없음 썸네일은 점선 없는 종이 톤 면 + 그릇 아이콘으로 바꾼다. graphic-add: 음식 종류별 작은 2D 아이콘(면 · 국 · 고기 등) 세트를 같은 선 스타일로 만들어 넣으면 목록이 덜 비어 보인다 | graphic | visual-spec.json |
| C-024 | search.loading | both | visual | Minor | ui-detail:E · law:멘탈 모델 | Skeleton 이 실제 결과 모양과 다르다 — 날짜 열·월 머리·필터 탭이 없고 썸네일이 왼쪽 여백에 바로 붙는다(실제 결과는 날짜 열 뒤). 결과가 뜰 때 모든 요소가 옆·아래로 튀어 보인다 (눈대중) | SkeletonRows 를 dateColumn 켠 모양으로 쓰고, 위에 필터 탭 자리 Skeleton 한 줄을 둔다 | prototype-builder | - |
| C-025 | search.empty · place-detail.empty | both | visual | Minor | usability:일반화 가능성 · ui-detail:F | 빈 화면의 단독 주 행동(「검색어 지우기」 · 「기록함으로 가기」)이 y 736~788 로 화면 아래와 56 떨어져 있고 위 구분선이 없다. 같은 단독 주 행동인 영수증 「영수증 사진 고르기」는 하단 바 안 y 776~828 (아래 16)이다 — 화면마다 주 버튼 높이가 40 달라 엄지 위치가 바뀐다. (rv-24 에서 중간 배치는 고쳤으나 하단 바 모양과는 아직 다름) — 측정: design/05-review/quality-r1/evidence/qc-search-empty--search--empty@mobile--audit.json · design/05-review/quality-r1/evidence/qc-place-empty--place-detail--empty@mobile--audit.json · design/05-review/quality-r1/evidence/qc-receipt-pick--receipt--default@mobile--audit.json | EmptyState 의 action 을 Frame bottom 의 .bottom-bar 로 옮겨 모든 단독 주 행동이 같은 자리·같은 바 모양에 서게 한다 | prototype-builder | - |
| C-026 | search.empty | both | writing | Minor | writing:원칙1 · writing:원칙8 | 「찾는 기록이 없어요 / 다른 글자로 찾아보세요」 — 무엇으로 찾았는지 되짚지 않고, 「글자」가 어떤 말을 넣으라는 건지 모호하다 | 「'{검색어}'로 찾은 기록이 없어요 / 상호명이나 메뉴 이름으로 찾아보세요」 | ux-writer | content.json |
| C-027 | place-detail.default | both | writing | Minor | writing:원칙6 · writing:원칙3 | 공유 흐름의 버튼 이름이 셋이다 — 화면 주 행동 「보여주기」, 시트 「보내기」, 대체 화면 「이미지로 저장」. 「보여주기」는 무엇을 어디에 보여 주는지 알 수 없다 | 주 행동을 「한 장으로 공유하기」(공유 아이콘 유지)로, 시트 버튼을 「공유하기」로 맞춘다 | ux-writer | content.json |
| C-028 | place-detail.default | both | ux | Minor | usability:일반화 가능성 · llm-inferred | 식당 상세인데 식당 정보가 이름과 방문 수뿐이다. 검색 결과에서 보이던 「한식 · 냉면」 분류가 여기엔 없고, 위치(지도에서 보기) 연결도 없다 | 이름 아래 메타 줄에 분류를 더하고(「한식 · 냉면 · 3번 방문 · 마지막 방문 8월 19일」), 위치가 있으면 「지도에서 보기」 보조 링크를 둔다 | prototype-builder | screens.json · content.json |
| C-029 | place-detail.default | both | visual | Polish | ui-detail:H | 「평양냉면 3번 · 편육 1번」 메뉴 칩이 채운 둥근 칩 모양이라 누를 수 있어 보이지만 눌리지 않는다(cursor default) | 정보 표시라면 Badge/태그 모양(작고 모서리 작은 면)으로 바꾸고, 칩을 유지할 거면 눌러서 그 메뉴를 먹은 방문만 걸러 보이게 한다 | rules-builder | visual-spec.json |
| C-030 | place-detail.default.share-card | both | ux | Minor | usability:대체성 · usability:사용자 주도권 | 공유 시트에 「보내기」 하나뿐이다. 기기 공유 창이 되는 브라우저에서는 이미지로 저장하는 길이 없고(share-fallback 화면은 공유가 안 될 때만 나옴), 닫기 버튼 없이 손잡이만 있다 | 「보내기」 아래 보조 버튼 「이미지로 저장」(neutralWeak)을 둔다. 닫기는 시트 머리 오른쪽 CloseButton 을 더하거나 손잡이 유지 시 바깥 누르기로 닫힘을 확인한다 | prototype-builder | content.json |
| C-031 | place-detail.default.share-card · place-detail.share-fallback | both | writing | Minor | writing:원칙8 · writing:원칙3 | 공유 카드 마지막 줄 「마지막 방문 8월 19일 · 좋음」의 「좋음」이 무엇에 대한 말인지 카드를 받는 사람은 알 수 없다(앱 안 평가 칩 이름) | 「평가 좋음」처럼 라벨을 붙이거나, 평가를 작은 아이콘(엄지 등)과 함께 별도 줄로 둔다 | ux-writer | content.json |
| C-032 | place-detail.default.share-card | both | visual | Polish | ui-detail:B · llm-inferred | 카드 왼쪽 위 「먹었지」 로고 알약의 오른쪽 안쪽 여백이 왼쪽보다 눈에 띄게 넓다(눈대중 — 글자 끝 뒤로 빈 면이 남음) | 알약 폭을 내용 폭에 맞추고 좌우 안쪽 여백을 같게 한다 | prototype-builder | - |
| C-033 | place-detail.loading | both | visual | Minor | ui-detail:E · law:멘탈 모델 | Skeleton 이 실제 배치와 어긋난다. Skeleton 사진 높이 192 · 이름 막대 y 314 인데 실제 이름은 y 359 — 불러온 뒤 내용이 45 아래로 밀린다. 로딩 문장이 사진 위에 끼어 있는 것도 실제 화면에 없는 줄이다 — 측정: design/05-review/quality-r1/evidence/qc-place-shift--place-detail--loading@mobile--audit.json · design/05-review/quality-r1/evidence/qc-place-shift--place-detail--default@mobile--audit.json | 사진 Skeleton 을 실제와 같은 4:3 비율로 두고, 로딩 문장은 시각적으로 숨김(sr-only) 처리하거나 Skeleton 아래로 내린다. 메뉴 칩 · 방문 행 모양 Skeleton 도 맞춘다 | prototype-builder | - |
| C-034 | place-detail.empty | both | writing | Minor | writing:원칙6 · writing:원칙8 | 식당 상세의 빈 상태인데 「이 기록을 찾을 수 없어요」라고 해 무엇(식당? 방문?)이 없는지 흐리고, 왜 없는지(지웠거나 옮겨짐)도 말하지 않는다 | 「이 식당 기록을 찾을 수 없어요 / 지운 기록일 수 있어요. 기록함에서 다시 골라 주세요」 | ux-writer | content.json |
| C-035 | place-detail.empty | both | graphic | Polish | usability:이해가능성 · ui-detail:M | 검색 결과 없음(search.empty)과 기록 없음(place-detail.empty)이 같은 일러스트(펼친 메뉴판 + 젓가락)를 쓴다. 뜻이 다른 두 상태가 그림으로 구분되지 않는다. [graphic-add] | graphic-add: search.empty 는 현재 그림 유지(또는 돋보기 추가), place-detail.empty 는 같은 2D 선 스타일로 「빈 접시 + 찢긴 영수증 조각」처럼 기록이 사라진 장면을 그린 전용 일러스트를 만든다 | graphic | visual-spec.json |
| C-036 | place-detail.share-fallback | both | writing | Minor | writing:원칙8 · usability:이해가능성 | 「이미지로 저장해서 보내 주세요」만 있고 왜 바로 보낼 수 없는지 말하지 않는다. 화면 제목도 없어 갑자기 다른 화면으로 넘어온 느낌이다 | 「이 브라우저에서는 바로 보낼 수 없어요. 이미지로 저장한 뒤 보내 주세요」. 머리에 「이미지로 저장」 같은 화면 제목을 둔다 | ux-writer | content.json |
| C-037 | place-detail.share-fallback | both | ux | Polish | usability:일반화 가능성 | 공유 시트에는 있던 「금액은 넣지 않았어요」 안내가 대체 화면에는 없다. 같은 카드인데 안내가 달라진다 | 카드 아래 같은 곁글을 둔다 | prototype-builder | - |
| C-038 | settings.default | both | ux | Minor | usability:행동유도성 · law:제이콥의 법칙 | 「서비스 소개 다시 보기」 줄은 눌리는 줄인데 오른쪽 끝이 비어 있다. 준비중 줄은 배지가 그 자리를 차지해 신호가 있지만 동작하는 줄에는 아무 표시가 없어 오히려 덜 눌려 보인다 | 동작하는 이동 줄 끝에 chevron(›)을 단다. 12-2 의 「준비중 줄은 화살표 없음」 규칙은 그대로 두고, 12-6 replay 줄에 화살표를 추가한다 | rules-builder | design-rules.md · visual-spec.json |
| C-039 | settings.default | both | visual | Minor | ui-detail:C | 구역 머리와 첫 줄 사이 간격이 구역마다 다르다 — 「권한」 머리 끝 473 → 위치 줄 481 (8), 「서비스」 머리 끝 619 → 소개 줄 631 (12). visual-spec headerToContent 는 x3(12) — 측정: design/05-review/quality-r1/evidence/qc-settings-rhythm--settings--default@mobile--audit.json | 권한 · 계정 구역 VStack gap 을 x3 으로 맞춘다 | prototype-builder | - |
| C-040 | settings.default | both | ux | Major | pyramid-2 · usability:이해가능성 · llm-inferred | 출시 설정 화면에 기본 항목이 없다 — 개인정보 처리방침 · 이용약관 · 문의하기 · 버전 정보. 영수증 사진을 외부 글자 읽기 서비스로 보내고 위치를 쓰는 서비스라 처리방침 링크가 없으면 신뢰(피라미드 2단계)가 흔들린다 | 맨 아래 「정보」 구역을 더해 개인정보 처리방침 · 이용약관 · 문의하기 줄(외부 링크 표시)과 앱 버전 한 줄을 둔다 | rules-builder | screens.json · content.json · design-rules.md |
| C-041 | settings.default | both | visual | Minor | ui-detail:F · usability:일반화 가능성 | design-rules 「단독 주 행동 버튼은 화면 맨 아래 하단 자리」 규칙과 달리, settings 의 단독 주 행동 「기록 내보내기」는 내용 중간(y 250)에 있다 — 측정: design/05-review/quality-r1/evidence/qc-toast--settings--default--export-toast@mobile--audit.json. 화면 판단으로는 지금 자리가 맞지만 규칙 문서에 예외가 적혀 있지 않다 | 설정은 목록형 화면이라 내보내기를 「내 데이터」 구역 안에 두는 예외를 design-rules 에 명시한다 (화면은 그대로) | rules-builder | design-rules.md |
| C-042 | settings.default · settings.default.delete-all-confirm | both | writing | Minor | writing:원칙6 | 같은 행동을 「기록 전체 지우기」(설정 버튼)와 「기록을 모두 지울까요」·「모두 지우기」(확인 창)로 부른다 — 전체/모두가 섞인다 | 「기록 모두 지우기」로 맞추거나 확인 창을 「기록을 전체 지울까요」로 맞춰 한 낱말로 고정한다 | ux-writer | content.json |
| C-043 | settings.default | both | writing | Polish | writing:원칙8 | 「방문과 메뉴를 파일로 받아요」 — 어떤 파일(형식)인지, 사진도 들어가는지 알 수 없다 | 「방문 · 메뉴 · 금액을 CSV 파일로 받아요 (사진은 빠져요)」처럼 형식과 범위를 적는다 | ux-writer | content.json |
| C-044 | settings.default.export-toast | both | visual | Minor | ui-detail:D · usability:반응성 | 알림 띠가 x 8~382(폭 374)로 화면 좌우 여백 17 보다 바깥으로 나와 다른 요소의 왼쪽 선과 맞지 않는다. 또 코드에 넣은 확인 아이콘(Snackbar.PrefixIcon check)이 캡처에 보이지 않는다 — 측정: design/05-review/quality-r1/evidence/qc-toast--settings--default--export-toast@mobile--audit.json | Snackbar.Region 좌우에 global-gutter 를 주어 띠 폭을 본문과 맞추고, 아이콘이 안 그려지는 원인(SEED Snackbar 아이콘 슬롯 구조)을 확인해 표시한다 | prototype-builder | - |
| C-045 | settings.default.export-toast | both | writing | Minor | writing:원칙8 · usability:변화제시성 | 「기록을 내보냈어요」만 나오고 파일 이름·저장 위치(다운로드 폴더)를 말하지 않아 파일을 어디서 찾는지 모른다 | 「다운로드 폴더에 저장했어요 (gourmet-log-2026-11-07.csv)」처럼 위치를 알린다 | ux-writer | content.json |
| C-046 | settings.default.delete-all-confirm · settings.default.delete-all-final | both | visual | Minor | ui-detail:B · law:근접의 법칙 · usability:일반화 가능성 | 확인 창 두 버튼이 위아래로 붙어 있다 — 「취소」 y 437~489 · 「다음」 y 489~541, 사이 간격 0. 코드는 flex:1 로 나란히 두려 했고(demo-exit 확인 창 규칙은 나란히 x2 간격) 실제로는 세로로 쌓였다 — 측정: design/05-review/quality-r1/evidence/qc-dialog-btns--settings--default--delete-all-confirm@mobile--audit.json | ContentDialog.Footer 를 가로 배치(HStack gap x2)로 고정해 demo-exit 확인 창과 같은 모양으로 맞춘다. 세로 배치를 유지한다면 사이에 x2 간격을 둔다 | prototype-builder | - |
| C-047 | settings.default.delete-all-confirm | both | writing | Minor | writing:원칙3 · usability:예측가능성 | 1단계 확인 창의 먹색 버튼이 「다음」이다. 지우기 절차의 다음인지 무엇의 다음인지 알 수 없다 | 「계속 지우기」처럼 행동을 담은 이름으로 바꾼다 | ux-writer | content.json |
| C-048 | settings.default.delete-all-final | both | ux | Minor | usability:사전방지성 · pyramid-2 | 되돌릴 수 없는 전체 삭제 직전에 「먼저 기록 내보내기」를 권하지 않는다. 기록은 이 브라우저에만 있어 지우면 복구할 길이 전혀 없다 | 2단계 확인 창 설명 아래에 Callout.Link 「지우기 전에 기록 내보내기」를 둔다 (export-from-note 와 같은 모양) | prototype-builder | content.json · screens.json |
| C-049 | settings.default.delete-all-final | both | visual | Polish | ui-detail:G | 설명 「지우고 나면 기록함이 비고 되돌릴 수 / 없어요」 — 둘째 줄에 「없어요」만 남는다 (390 · 360 모두) | 설명에 text-wrap: pretty 를 걸거나 「지우면 기록함이 비고, 되돌릴 수 없어요」로 줄여 고르게 끊는다 | prototype-builder | - |
| C-050 | settings.default.app-soon-notification | 360 | responsive | Polish | ui-detail:G | 360 에서만 설명이 「알림 기능은 앱 출시 후에 쓸 수 / 있어요」로 끊겨 「있어요」만 둘째 줄에 남는다 (390 은 한 줄) | text-wrap: pretty 적용 또는 「알림은 앱이 나오면 쓸 수 있어요」로 줄인다 | prototype-builder | - |
| C-051 | settings.default.app-soon-notification | both | ux | Polish | usability:서비스 주도권 · llm-inferred | 「앱 출시 준비중이에요」 안내에서 할 수 있는 것이 「닫기」뿐이다. 앱 출시를 기다리는 사람을 붙잡을 다음 행동이 없다 | 앱 출시 소식 받기(이메일·카카오 채널 등) 보조 링크를 둘지 결정한다. 12-1 「버튼 하나」 규칙과 부딪치므로 규칙을 바꿀 때만 | rules-builder | design-rules.md · content.json |

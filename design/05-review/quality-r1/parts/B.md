# 품질 보강 검수 (quality-r1) — 묶음 B: register-confirm · visit-detail

- 검수일 2026-11-07 · 캡처 index.json 코드 해시 sha256:7c899581ecab1509cbce83d51ece13a39ec36547226aa27b80a2ceae2259b321
- 대상: 캡처 36장 (화면×상태×겹침 18칸 × 390·360)
- 기준: 출시 수준 디테일 (통과 판정 아님 · 점수 없음). 근거 태그는 플러그인 guides 항목명, 수치는 measure 측정값만 (증거: design/05-review/quality-r1/evidence/B-*)
- 첫 화면 밖(한 줄 평가 칩 · 같은 식당 이력)은 캡처에 없어 판정하지 않음
- 재발: 없음 (history r1~r5 · web-r1 의 rv-04 · 05 · 06 · 10 · 14 · 17 · 21 모두 해결 상태 그대로)

## 요약
- severity: Critical 0 · Major 7 · Minor 27 · Polish 10 (총 44)
- area: ux 15 · writing 12 · visual 9 · responsive 5 · graphic 3
- graphic-add: B-010 register-confirm.find-place-empty · B-031 visit-detail.first-saved

## 확인 목록 (화면×상태×크기)
| 화면.상태(.겹침) | 크기 | 결과 | 이슈 |
|---|---|---|---|
| register-confirm.default | 390 | 이슈 있음 | B-003 · B-004 · B-005 |
| register-confirm.default | 360 | 이슈 있음 | B-003 · B-004 · B-005 · B-006 |
| register-confirm.loading | 390 | 이슈 있음 | B-007 |
| register-confirm.loading | 360 | 이슈 있음 | B-007 |
| register-confirm.empty | 390 | 이슈 있음 | B-001 · B-002 |
| register-confirm.empty | 360 | 이슈 있음 | B-001 · B-002 |
| register-confirm.find-place | 390 | 이슈 있음 | B-008 |
| register-confirm.find-place | 360 | 이슈 있음 | B-008 |
| register-confirm.find-place-empty | 390 | 이슈 있음 | B-009 · B-010 · B-011 |
| register-confirm.find-place-empty | 360 | 이슈 있음 | B-009 · B-010 · B-011 |
| visit-detail.default | 390 | 이슈 있음 | B-012 · B-014 · B-015 · B-016 · B-017 · B-018 · B-044 |
| visit-detail.default.more-sheet | 390 | 이슈 있음 | B-012 · B-019 |
| visit-detail.default.delete-confirm | 390 | 이슈 있음 | B-020 · B-021 · B-022 |
| visit-detail.default | 360 | 이슈 있음 | B-012 · B-014 · B-015 · B-016 · B-017 · B-018 · B-044 |
| visit-detail.default.more-sheet | 360 | 이슈 있음 | B-012 · B-019 |
| visit-detail.default.delete-confirm | 360 | 이슈 있음 | B-020 · B-021 · B-022 · B-023 |
| visit-detail.auto-decided | 390 | 이슈 있음 | B-014 · B-024 · B-025 |
| visit-detail.auto-decided | 360 | 이슈 있음 | B-014 · B-024 · B-025 |
| visit-detail.unmatched | 390 | 이슈 있음 | B-013 · B-026 · B-027 · B-028 |
| visit-detail.unmatched | 360 | 이슈 있음 | B-013 · B-026 · B-027 · B-028 |
| visit-detail.unmatched-first-saved | 390 | 이슈 있음 | B-013 · B-029 |
| visit-detail.unmatched-first-saved | 360 | 이슈 있음 | B-013 · B-029 · B-030 |
| visit-detail.save-blocked | 390 | 이슈 있음 | B-014 · B-033 |
| visit-detail.save-blocked | 360 | 이슈 있음 | B-014 · B-033 |
| visit-detail.first-saved | 390 | 이슈 있음 | B-014 · B-031 · B-032 |
| visit-detail.first-saved | 360 | 이슈 있음 | B-014 · B-030 · B-031 · B-032 |
| visit-detail.loading | 390 | 이슈 있음 | B-034 |
| visit-detail.loading | 360 | 이슈 있음 | B-034 |
| visit-detail.empty | 390 | 이슈 있음 | B-035 · B-036 |
| visit-detail.empty | 360 | 이슈 있음 | B-035 · B-036 |
| visit-detail.editing | 390 | 이슈 있음 | B-037 · B-038 · B-040 |
| visit-detail.editing.leave-confirm | 390 | 이슈 있음 | B-020 · B-041 |
| visit-detail.editing | 360 | 이슈 있음 | B-037 · B-038 · B-039 · B-040 |
| visit-detail.editing.leave-confirm | 360 | 이슈 있음 | B-020 · B-041 |
| visit-detail.editing-invalid | 390 | 이슈 있음 | B-042 · B-043 |
| visit-detail.editing-invalid | 360 | 이슈 있음 | B-042 · B-043 |

## 이슈 전체
| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-001 | register-confirm.empty | both | ux | Major | pyramid-2 · usability:정확성 · writing:원칙8 | 빈 화면 문구가 「이 사진은 위치를 알 수 없어요. 식당을 골라 주세요」 하나뿐이다. 코드(register-confirm/index.tsx 48줄)는 위치가 없을 때와 위치는 있는데 후보가 0곳일 때(장소 조회 실패 EX-02 포함)를 같은 empty 로 보낸다. 후자에서는 위 원장 칸에 「서울 종로구 삼청동 근처」가 보이는데 아래 문구는 위치를 모른다고 말해 서로 어긋난다. 캡처는 위치 없음 경우만 찍혀 있다(코드로 확인). | 경우를 나눠 문구를 둔다 — 위치 없음: 「이 사진에는 위치 정보가 없어요」 / 후보 0곳: 「사진 찍은 곳 근처에서 식당을 찾지 못했어요」. 둘 다 「식당 직접 찾기」로 이어 간다. 후보 0곳 경우를 캡처 상태에 더한다. | ux-writer · prototype-builder | content.json · screens.json |
| B-002 | register-confirm.empty | both | writing | Minor | writing:원칙7 · usability:일반화 가능성 | 안내가 제목 없이 회색 본문 한 덩어리이고, 390·360 모두 「…없어요. 식당을 / 골라 주세요」로 둘째 문장 가운데서 줄이 꺾인다. 같은 앱의 visit-detail.empty 는 굵은 제목 + 본문 두 단 구조라 빈 화면 꼴이 서로 다르다. | 제목 「위치 정보가 없는 사진이에요」 + 본문 「식당을 직접 찾아 주세요」 두 단으로 나눠 문장마다 한 줄씩 둔다 (EmptyState title 사용). | ux-writer · prototype-builder | content.json |
| B-003 | register-confirm.default | both | writing | Minor | writing:원칙5 · law:인지 부하 | 같은 물음이 두 번 나온다 — 앱바 「어느 식당인가요」와 본문 제목 「이 사진은 어느 식당에서 먹었나요」. 날짜도 두 번 나온다 — 인화 아래 캡션 「8월 20일」과 원장 칸 「8월 20일 목요일 12:40 촬영」. | 앱바 제목을 「등록 확인」 같은 자리 이름으로 바꾸거나 비워 두고, 인화 캡션 날짜를 빼서(또는 원장 칸을 시각만으로) 한 번만 보이게 한다. | ux-writer · rules-builder | content.json · visual-spec.json |
| B-004 | register-confirm.default | both | ux | Minor | usability:행동유도성 · usability:반응성 · llm-inferred | 후보 행 세 줄에 누를 수 있다는 신호(화살표·선택 원·눌림 면)가 없고 「한 곳을 누르면 바로 정해져요」 안내 한 줄에만 기댄다. 코드상 누르면 곧바로 저장 요청을 보내고 그동안 눌림·진행 표시나 두 번 누름 막기가 없다(pick 함수). | 행 끝에 chevron 또는 선택 원을 두고, 누른 행에 눌림 면 + 짧은 진행 표시를 보인 뒤 이동한다. 요청 중에는 다른 행 누름을 막는다. | prototype-builder · rules-builder | design-rules.md |
| B-005 | register-confirm.default | both | visual | Polish | usability:일반화 가능성 · llm-inferred | 오른쪽 열이 「2번 방문」·「1번 방문」은 굵은 진한 글씨, 「지난 방문 없음」은 보통 굵기 흐린 글씨라 같은 열에 두 모양이 섞인다. 「지난 방문 없음」이 더 길어 열 왼쪽 끝도 들쭉날쭉하다. register-confirm.find-place 도 같다. | 방문 없음은 비워 두거나 같은 굵기·크기의 흐린 색으로 맞춰 열 모양을 하나로 한다. | rules-builder | visual-spec.json |
| B-006 | register-confirm.default | 360 | responsive | Polish | llm-inferred | 360에서 셋째 후보 「북촌손만두 삼청동 본점 별관」이 두 줄로 꺾여 그 행만 높아진다 (390은 한 줄). find-place 의 「삼청동 들기름막국수 전문점 본점 별관」도 360에서 두 줄. | 상호는 최대 2줄 허용을 유지하되 오른쪽 방문 열 폭을 줄이거나(예: 「1번」 아래 「방문」) 행 높이를 최소값으로 고정해 리듬을 맞춘다. 깨짐은 아니므로 다듬기. | prototype-builder | 없음 |
| B-007 | register-confirm.loading | both | ux | Minor | usability:반응성 · law:도허티 임계 | 방금 고른 사진이 이미 있는데 로딩 중에는 인화 안이 회색 면 + 그릇 아이콘으로 바뀐다. 뼈대(skeleton)도 원장 칸·질문 제목·오른쪽 방문 열이 없어 다 불러온 뒤 화면 모양이 크게 바뀐다. | 로딩 중에도 올린 사진과 촬영 일시 원장 칸을 그대로 보이고, 후보 자리 뼈대만 실제 행 모양(거리 · 상호 2줄 · 오른쪽 열)으로 맞춘다. | prototype-builder | 없음 |
| B-008 | register-confirm.find-place | both | ux | Minor | usability:행동유도성 · usability:일반화 가능성 | 「사진 찍은 곳 근처 식당 보기」가 굵은 글자 + 작은 아이콘이라 소제목처럼 보이고, 검색어가 비어 있을 때 누르면 아무 변화가 없다(코드: 검색어를 비우기만 함). 첫 행에 「가장 가까워요」 배지가 붙지만 이 목록에는 거리 숫자가 없어(등록 확인 기본 목록에는 있음) 무엇이 가깝다는지 확인할 수 없다. | 검색어가 있을 때만 이 행을 보이거나 「검색어 지우고 근처 식당 보기」로 바꾼다. 근처 목록에서는 거리 열을 기본 목록과 같게 보이거나 배지를 뺀다. | prototype-builder · ux-writer | content.json |
| B-009 | register-confirm.find-place-empty | both | ux | Minor | law:제이콥의 법칙 · usability:단축성 | 검색칸 안에 지우기(×) 단추가 없고, 화면 맨 아래 가장 큰 먹색 버튼이 「검색어 지우기」다. 지운 뒤 다시 입력하려면 위 검색칸까지 손을 옮겨야 한다. | 검색칸 오른쪽에 지우기(×) 단추를 둔다. 아래 「검색어 지우기」를 유지한다면 누른 뒤 검색칸에 커서를 둬 바로 다시 입력할 수 있게 한다. | prototype-builder | 없음 |
| B-010 | register-confirm.find-place-empty | both | graphic | Minor | usability:이해가능성 · llm-inferred | [graphic-add] 검색 결과 없음에 위치 없음(register-confirm.empty)과 같은 「지도 + × 표시」 그림을 다시 쓴다. 이 화면의 뜻은 '위치를 모름'이 아니라 '이 글자로 찾은 식당이 없음'이라 그림이 뜻을 거꾸로 전한다. | 검색 결과 없음 전용 2D 그림을 만든다 — 기존 빈 화면 그림과 같은 선 스타일(먹색 2px 윤곽 + 인주 빨강 한 점 강조 + 바닥 그림자 타원): 돋보기가 빈 메뉴판/수첩 위에 놓인 그림. 크기는 기존 빈 화면 그림과 같게. | graphic | visual-spec.json |
| B-011 | register-confirm.find-place-empty | both | writing | Polish | writing:원칙8 | 「찾는 식당이 없어요. 다른 글자로 찾아보세요」 — 제목 없이 본문 한 줄이고, '다른 글자'가 무엇인지 단서가 없다. (이 문구는 ux-writing.project.md 실제 사례에 올라 있다) | 제목 「‘{검색어}’로 찾은 식당이 없어요」 + 본문 「상호 일부만 넣어 보세요 (예: 손만두)」. 바꾸면 프로젝트 규칙 사례 줄도 함께 고친다. | ux-writer | content.json |
| B-012 | visit-detail.default | both | ux | Major | usability:오류회복성 · pyramid-2 · prd | 사용자가 고른(자동이 아닌) 방문은 식당을 바꿀 길이 없다. 더 보기 시트에는 「고치기」·「지우기」뿐이고, 고치기 화면에는 날짜·시각·합계·메뉴만 있고 식당 칸이 없다. 식당 바꾸기(「다른 곳인가요?」)는 auto-decided 에만 있다. 등록 확인이 '누르면 바로 정해짐'(탭 1회)이라 잘못 누른 경우 지우고 다시 올리는 수밖에 없다. | 더 보기 시트에 「식당 바꾸기」를 더하거나(→ register-confirm/{id}), 고치기 화면 맨 위에 식당 행(누르면 식당 찾기)을 둔다. | prototype-builder · ux-writer | screens.json · content.json |
| B-013 | visit-detail.unmatched | both | ux | Major | usability:오류회복성 · usability:사용자 주도권 · pyramid-2 | 식당을 아직 정하지 못한 방문(unmatched · unmatched-first-saved)에는 오른쪽 위 더 보기(…)가 없다. 잘못 올린 사진이나 필요 없는 방문을 지울 수 없고, 시각(「이 시각은 사진을 찍은 때가 아닐 수 있어요」)도 고칠 수 없다. 식당을 정하는 것 말고는 이 방문을 다룰 방법이 없다. | unmatched 에도 더 보기를 두고 「고치기」(날짜·시각)·「지우기」를 연다. screens.json 의 unmatched 상태에 more-sheet · delete-confirm 겹침 화면을 더한다. | prototype-builder | screens.json |
| B-014 | visit-detail.default | both | responsive | Minor | pyramid-3 · llm-inferred | 하단 고정 바가 첫 화면의 마지막 줄을 자른다. 360: 바 위끝 y 719 인데 「합계」 y 714.5~736.5 · 「54,000원」 y 712~739 라 글자 위 4~7px 만 보이고 나머지가 가려져 깨진 글자처럼 보인다. 390: 바 y 763, 「합계」 아래끝 759 로 4px 만 남아 붙어 보인다 — 측정: design/05-review/quality-r1/evidence/B-014--visit-detail--default@mobile-min--audit.json · B-014--visit-detail--default@mobile--audit.json. 같은 잘림이 auto-decided(물막국수 행) · first-saved(편육 행, 390) · save-blocked(편육 행, 360) · unmatched-first-saved(메뉴 기록 없음, 390)에도 보인다. | 바 위 경계에 바탕색 그라데이션(16~24px)을 깔아 잘린 글자가 자연스럽게 사라지게 하고, 360에서는 사진 비율을 낮춰(예: 16:10) 합계 줄이 첫 화면 안에 들게 한다. | prototype-builder · rules-builder | visual-spec.json |
| B-015 | visit-detail.default | both | writing | Minor | writing:원칙3 · writing:원칙8 | 상호 위 배지가 「3번째」 한 단어라 무엇의 3번째인지 바로 읽히지 않는다(이 식당 3번째 방문). 같은 화면 save-blocked · first-saved 도 같다. | 「3번째 방문」으로 쓴다. ux-writing.project.md §5 서수 사례(「3번째」)도 함께 고친다. | ux-writer | content.json |
| B-016 | visit-detail.default | both | writing | Polish | writing:원칙5 | 섹션 제목 「메뉴」 바로 아래 표 머리 첫 칸도 「메뉴」라 같은 낱말이 두 번 겹친다. | 표 머리 첫 칸을 「이름」으로 하거나 머리 줄을 빼고 수량·단가만 오른쪽에 둔다. | ux-writer · prototype-builder | content.json |
| B-017 | visit-detail.default | both | visual | Minor | law:폰 레스토르프 효과 · usability:이해가능성 | 메뉴 표에서 메뉴 이름 「평양냉면」은 14px 굵기 400, 단가 「15,000원」은 14px 굵기 700 — 행의 주인공인 이름보다 숫자가 더 진하다. 행 안 세로 위치는 맞다(이름 y 608.5 · 단가 y 609.5) — 측정: design/05-review/quality-r1/evidence/B-017--visit-detail--default@mobile--audit.json | 이름을 굵게(또는 t5) · 수량·단가를 보통 굵기로 바꿔 이름이 먼저 읽히게 한다. 합계 줄만 굵게 둔다. | rules-builder · prototype-builder | visual-spec.json |
| B-018 | visit-detail.default | both | visual | Polish | law:근접의 법칙 · llm-inferred | 일시 줄과 「메뉴」 섹션 사이가 크게 비어(코드: 섹션 위 여백 x12) 제목 묶음 안 간격(x2)과 리듬 차이가 크고, 첫 화면에서 합계가 밀려난다(B-014 원인 중 하나). | 섹션 위 여백을 x8 정도로 줄이거나 제목 묶음과 메뉴 사이에 얇은 구분선을 두고 간격을 줄인다. | rules-builder | visual-spec.json |
| B-019 | visit-detail.default.more-sheet | both | visual | Minor | usability:일반화 가능성 · law:프래그난츠 법칙 | 「지우기」 글자는 빨강 rgb(250, 52, 44)인데 휴지통 아이콘은 먹색 rgb(34, 32, 28)이라 한 항목 안에서 색이 갈린다 — 측정: design/05-review/quality-r1/evidence/B-019--visit-detail--default--more-sheet@mobile--audit.json. 시트에 제목·닫기 단추가 없고 핸들만 있다. | 휴지통 아이콘도 같은 위험 색으로 칠한다. 시트 맨 아래 「닫기」 또는 제목(「이 방문」)을 두는 것은 SEED 시트 기본에 맞춰 판단한다. | prototype-builder | 없음 |
| B-020 | visit-detail.default.delete-confirm | both | ux | Major | usability:예측가능성 · usability:일반화 가능성 · pyramid-2 | 한 화면의 두 확인 창이 같은 자리에 반대 뜻을 둔다. 지우기 확인은 아래 칸(y 467)이 위험 행동 「지우기」(빨강 면), 위 칸(y 415)이 「취소」. 나가기 확인은 아래 칸(y 468)이 안전 행동 「계속 고치기」(먹색 면), 위 칸(y 416)이 위험 행동 「버리고 나가기」(옅은 면) — 측정: design/05-review/quality-r1/evidence/B-021--visit-detail--default--delete-confirm@mobile--audit.json · B-020--visit-detail--editing--leave-confirm@mobile--audit.json. 손에 익은 '아래 칸 = 진행'이 한 번은 지우기, 한 번은 남기기라 되돌릴 수 없는 실수를 부른다. | 앱 전체 확인 창 규칙을 하나로 정한다 — 예: 아래(주) 칸 = 그 창이 묻는 행동, 위험 행동이면 빨강. 나가기 확인은 「버리고 나가기」를 아래 빨강, 「계속 고치기」를 위 옅은 면으로 맞추거나, 반대로 둘 다 안전 행동을 아래에 둔다. design-rules 확인 창 절에 순서를 적는다. | rules-builder · prototype-builder | design-rules.md |
| B-021 | visit-detail.default.delete-confirm | both | visual | Minor | law:피츠의 법칙 · law:근접의 법칙 | 두 버튼 사이 틈이 0px — 「취소」 y 415 · 높이 52 → 아래끝 467, 「지우기」 y 467. 「취소」 면 rgb(244, 241, 234)와 창 바탕 rgb(255, 253, 248)의 대비가 1.11:1 이라 취소 버튼 윤곽이 거의 안 보여 빨간 「지우기」에 붙은 한 덩어리처럼 보인다 — 측정: design/05-review/quality-r1/evidence/B-021--visit-detail--default--delete-confirm@mobile--audit.json. 나가기 확인도 같다(B-020 증거). | 버튼 사이에 x2(8px) 틈을 둔다. 옅은 버튼은 테두리(stroke-neutral-muted)를 더하거나 면 색을 한 단계 진하게 해 창 바탕과 구분한다. | prototype-builder · rules-builder | design-rules.md |
| B-022 | visit-detail.default.delete-confirm | both | writing | Minor | writing:원칙6 · writing:원칙8 · law:손실 회피 | 제목 「이 방문을 지울까요」가 어떤 방문인지(을지면옥 · 8월 19일) 말하지 않고, 무엇이 함께 사라지는지(사진·메뉴·평가)도 없다. 같은 화면 나가기 확인은 물음표가 있고(…나갈까요?) 이 창은 없다 — 프로젝트 규칙 §4는 확인 창 질문에 물음표를 유지한다. | 제목 「을지면옥 방문을 지울까요?」 · 본문 「사진과 메뉴, 평가가 함께 지워지고 되돌릴 수 없어요」. | ux-writer | content.json |
| B-023 | visit-detail.default.delete-confirm | 360 | responsive | Polish | llm-inferred | 360에서 확인 창이 뜨면 하단 바가 숨겨지는데, 그 자리 위에 잘린 「합계 · 54,000원」 글자 윗부분 조각이 남고 아래는 빈 회색 면이다(본문 스크롤 영역이 바 높이만큼 잘려 있음). | 바를 숨길 때 본문 영역 아래 잘림을 함께 풀거나, B-014 의 그라데이션 처리로 잘린 조각이 보이지 않게 한다. | prototype-builder | 없음 |
| B-024 | visit-detail.auto-decided | both | writing | Minor | writing:원칙3 · writing:원칙8 · writing:원칙5 | 배지 「자동으로 정함」과 안내 상자 「자동으로 정했어요. 다른 곳이면 바꿔 주세요」가 같은 말을 되풀이하고, 왜 이 식당인지(가장 가까운 곳 등)는 없다. 버튼 「다른 곳인가요?」는 물음 꼴이라 누르면 무엇을 하는지가 이름에 없다. | 안내: 「사진 찍은 곳에서 가장 가까운 식당으로 정했어요」. 버튼: 「맞아요」 / 「다른 식당으로 바꾸기」. | ux-writer | content.json |
| B-025 | visit-detail.auto-decided | both | visual | Minor | usability:행동유도성 · law:공통 영역의 법칙 | 「맞아요」는 70×48 옅은 면(바탕과 대비 1.11:1), 「다른 곳인가요?」는 면 없는 ghost 라 굵은 본문 글자처럼 보인다 — 측정: design/05-review/quality-r1/evidence/B-025--visit-detail--auto-decided@mobile--audit.json. 두 버튼이 안내 상자 바깥 아래 줄에 떨어져 있어 상자의 물음에 답하는 버튼으로 묶여 보이지 않는다. | 두 버튼을 안내 상자 안 아래쪽에 넣고 같은 크기·같은 모양(둘 다 neutralWeak 또는 outline)으로 나란히 둔다. | rules-builder · prototype-builder | design-rules.md · visual-spec.json |
| B-026 | visit-detail.unmatched | both | writing | Minor | writing:원칙5 · writing:원칙6 | 같은 사실이 세 번 나온다 — 배지 「확인 필요」, 제목 「장소를 못 찾음」, 안내 상자 「식당을 아직 정하지 못했어요」. 제목은 '장소', 안내는 '식당'이라 한 화면 안에서 말이 갈린다(프로젝트 용어표가 「장소를 못 찾음」을 예외로 두긴 함). unmatched-first-saved 도 같다. | 안내 상자는 다음 행동 이유로 바꾼다 — 「식당을 정하면 이 식당의 지난 방문과 이어져요」. 제목 예외는 유지하더라도 상자에서 같은 말을 되풀이하지 않는다. | ux-writer | content.json |
| B-027 | visit-detail.unmatched | both | writing | Minor | writing:원칙8 · writing:원칙1 | 「이 시각은 사진을 찍은 때가 아닐 수 있어요」가 이유도, 고칠 방법도 말하지 않는다. 이 상태에는 고치기 메뉴도 없어(B-013) 안내를 읽어도 할 수 있는 일이 없다. | 「사진에 찍은 시각이 없어 올린 시각으로 적었어요」 + (B-013 반영 뒤) 「고치기」로 이어지는 링크. | ux-writer | content.json |
| B-028 | visit-detail.unmatched | both | ux | Minor | usability:학습성 · usability:이해가능성 | 메뉴 섹션이 「메뉴 기록 없음」만 보이고 「영수증 추가」가 없다(다른 상태에는 있음). 왜 더할 수 없는지 알려 주지 않아 막다른 칸처럼 보인다. | 「식당을 정하면 영수증을 더할 수 있어요」 한 줄로 바꾸거나, 식당과 상관없이 영수증 추가를 열어 둔다. | ux-writer · prototype-builder | content.json |
| B-029 | visit-detail.unmatched-first-saved | both | visual | Minor | law:유사의 법칙 · usability:이해가능성 | 모양이 똑같은 회색 안내 상자 두 개(「기록은 이 브라우저에만 저장돼요 · 기록 내보내기」 / 「식당을 아직 정하지 못했어요」)가 위아래로 붙어 있어 뜻·중요도가 다른데 같은 무게로 읽힌다. | 식당 미정 안내를 제목 묶음(배지·제목) 안으로 흡수하거나, 첫 저장 안내를 한 상자로 합쳐 상자를 하나만 둔다. | rules-builder · prototype-builder | design-rules.md |
| B-030 | visit-detail.first-saved | 360 | responsive | Polish | llm-inferred | 360에서 첫 저장 안내가 「기록은 이 브라우저에만 / 저장돼요」로 꺾이고 오른쪽 「기록 내보내기」 링크가 한 줄로 남아 상자 안 좌우 균형이 깨진다(390은 한 줄). unmatched-first-saved 도 같다. | 360 폭에서는 링크를 문장 아래 줄로 내리거나, 문장을 「기록은 이 브라우저에만 남아요」처럼 줄인다. | prototype-builder · ux-writer | 없음 |
| B-031 | visit-detail.first-saved | both | graphic | Minor | law:피크엔드 법칙 · pyramid-5 | [graphic-add] 이 브라우저의 첫 기록을 남긴 순간인데 화면은 평소 상세와 같고 회색 안내 상자 하나만 더해진다. 첫 저장을 알리는 피드백·축하가 없다. | 안내 상자 왼쪽에 작은 2D 인주 도장 그림(「첫 기록」 — 기존 SealStamp 와 같은 인주 빨강·도장 질감, 48px 안팎)을 두고 제목 「첫 방문을 남겼어요」를 더한다. 큰 일러스트·움직임은 쓰지 않는다(조용한 친구 목소리). | graphic · ux-writer · rules-builder | content.json · design-rules.md |
| B-032 | visit-detail.first-saved | both | ux | Minor | usability:정확성 · pyramid-2 | 이 브라우저의 첫 기록인데 배지가 「3번째」다. 첫 기록이면 같은 식당 지난 방문이 있을 수 없어 숫자가 어긋난다(예시 데이터 문제로 보임 — 코드에는 nth 1이면 「처음」이 있다). | first-saved 시나리오 데이터를 nth 1(「처음」)로 맞춘다. | prototype-builder | 없음 |
| B-033 | visit-detail.save-blocked | both | ux | Major | pyramid-2 · writing:원칙8 · usability:오류회복성 · law:손실 회피 | 저장이 막혀 바꾼 내용을 잃을 수 있는 상황인데, 안내는 평범한 회색 상자 「바꾼 내용은 새로고침하면 사라져요」 한 줄이다. 왜 막혔는지(이 브라우저가 저장을 막음 등)와 무엇을 하면 되는지(기록 내보내기 등)가 없다. 다른 안내 상자는 일시 아래에 서는데 이 상자만 사진과 제목 사이에 서서 자리도 다르다. | 문구: 「이 브라우저가 저장을 막고 있어요. 바꾼 내용은 새로고침하면 사라지니 기록 내보내기로 남겨 두세요」 + 「기록 내보내기」 링크. 안내 상자 규칙(design-rules: 경고 면 금지)은 유지하더라도 자리는 다른 안내와 같게 맞춘다. | ux-writer · prototype-builder | content.json · design-rules.md |
| B-034 | visit-detail.loading | both | ux | Minor | usability:반응성 · llm-inferred | 뼈대가 실제 화면과 다르다 — 사진 자리 뼈대는 코드상 x16×3 높이인데 실제 사진은 4:3 이라 더 높고, 실제 화면에 없는 「방문을 불러오고 있어요」 글 줄이 맨 위에 있으며, 배지·메뉴 표 뼈대·하단 바가 없다. 다 불러오면 모든 요소가 아래로 밀린다. | 사진 4:3 비율 뼈대 · 배지 · 제목 · 일시 · 메뉴 표 3줄 뼈대 순으로 실제 배치를 따르고, 안내 글은 화면 읽기용(aria)으로만 둔다. | prototype-builder | 없음 |
| B-035 | visit-detail.empty | both | writing | Minor | writing:원칙6 | 이 화면은 「이 기록을 찾을 수 없어요」라 하지만 같은 화면의 다른 상태는 「방문을 불러오고 있어요」·「이 방문을 지울까요」로 '방문'을 쓴다(용어표: 한 번의 식사 = 방문). 버튼도 「기록함으로 가기」라 다른 상태 하단 버튼 「기록함으로」와 이름이 다르다. | 「이 방문을 찾을 수 없어요」 · 버튼 「기록함으로」로 맞춘다. | ux-writer | content.json |
| B-036 | visit-detail.empty | both | graphic | Polish | llm-inferred | 펼친 책 + 그릇 + 엇갈린 젓가락 + 점선 원 그림이 '찾을 수 없음'을 바로 전하지 못한다(점선 원이 무엇인지 모호). 젓가락이 책 오른쪽 아래 모서리를 넘어 그림자 타원 밖으로 삐져나온다. | 오른쪽 쪽을 빈 쪽(점선 테두리)으로 바꿔 '비어 있음'을 보이고, 젓가락은 책 안쪽에 둔다. 스타일은 기존 빈 화면 그림과 같게. | graphic | 없음 |
| B-037 | visit-detail.editing | both | ux | Major | usability:오류회복성 · prd · pyramid-2 | 고치기 화면의 메뉴 카드에 줄 지우기 단추가 없고, 코드상 「메뉴 추가」도 없다. 메뉴가 0줄인 방문은 메뉴 섹션 자체가 나오지 않는다(rows.length 조건). 영수증을 잘못 읽어 생긴 줄을 지우거나 빠진 메뉴를 손으로 더할 수 없다. | 카드마다 오른쪽 위 「지우기」(아이콘 + 라벨) · 목록 아래 「메뉴 더하기」를 둔다. 메뉴 0줄이어도 섹션과 「메뉴 더하기」를 보인다. | prototype-builder · ux-writer | content.json · screens.json |
| B-038 | visit-detail.editing | both | ux | Minor | law:포스텔의 법칙 · usability:사전방지성 · writing:원칙6 | 금액 칸이 「54000」·「15000」처럼 쉼표도 「원」도 없이 보여 읽기 화면의 「54,000원」과 꼴이 다르다. 합계 칸은 메뉴 줄과 따로 움직여 메뉴 합과 달라도 알려 주지 않는다. | 금액 칸에 천 단위 쉼표 표시 + 칸 끝 「원」 붙임. 합계 칸 아래에 「메뉴 합 54,000원」 보조 줄을 두고 다르면 알린다(또는 비워 두면 메뉴 합으로 채움). | prototype-builder · ux-writer | content.json |
| B-039 | visit-detail.editing | 360 | responsive | Minor | law:피츠의 법칙 · law:인지 부하 | 360에서 하단 바가 129px(화면 800의 16%) — 「저장」 52px + 「취소」 40px 두 버튼이 쌓여 입력 영역이 좁고 둘째 메뉴 카드의 수량·단가 칸이 바에 가린다. 「취소」는 상단 뒤로 가기와 같은 일을 하고 면 대비가 1.11:1 이라 흐리다 — 측정: design/05-review/quality-r1/evidence/B-039--visit-detail--editing@mobile-min--audit.json | 하단에는 「저장」 하나만 두고 취소는 상단 뒤로 가기(또는 앱바 왼쪽 「취소」 글자)로 맡긴다. | prototype-builder | screens.json |
| B-040 | visit-detail.editing | both | visual | Polish | usability:행동유도성 · llm-inferred | 날짜·시각 칸이 일반 글 입력칸과 같은 모양이라 누르면 달력·시계가 열린다는 신호(아이콘·꺾쇠)가 없다. | 칸 오른쪽에 달력·시계 아이콘(또는 아래 꺾쇠)을 둔다. | prototype-builder | 없음 |
| B-041 | visit-detail.editing.leave-confirm | both | writing | Minor | writing:원칙7 · usability:일반화 가능성 | 제목에 두 문장 「고친 내용이 저장되지 않았어요. 버리고 나갈까요?」을 넣고 본문이 없어 제목이 두 줄로 크게 선다. 같은 화면 지우기 확인은 제목 + 본문 두 단이라 확인 창 꼴이 다르다. | 제목 「고친 내용을 버리고 나갈까요?」 + 본문 「저장하지 않은 내용은 사라져요」. (원본 EX-14 물음표 규칙은 유지) | ux-writer · prototype-builder | content.json |
| B-042 | visit-detail.editing-invalid | both | ux | Minor | usability:오류감지성 · law:근접의 법칙 | 오류 세 곳 중 셋째(빈 메뉴 이름)는 390에서 첫 화면 끝, 360에서는 하단 바에 가려 빨간 테두리 윗부분만 보인다. 몇 곳이 틀렸는지 알리는 요약·첫 오류로 이동이 없다. 수량 오류 「1 이상의 숫자를 넣어 주세요」는 수량·단가 두 칸 아래에 함께 걸쳐 있어 어느 칸 오류인지 가깝게 붙어 있지 않다. | 저장을 누르면 첫 오류 칸으로 스크롤·포커스하고 위에 「고칠 곳이 3군데 있어요」를 보인다. 수량 오류 문구는 수량 칸 바로 아래 칸 폭에 맞춘다. | prototype-builder · ux-writer | content.json |
| B-043 | visit-detail.editing-invalid | both | visual | Major | usability:오류감지성 · usability:이해가능성 · usability:일반화 가능성 | 오류 문구 「숫자만 넣어 주세요」가 14px 보통 굵기 rgb(250, 52, 44)로 바탕 대비 3.69:1 — 본문 글자 기준 4.5:1 에 못 미친다 — 측정: design/05-review/quality-r1/evidence/B-043--visit-detail--editing-invalid@mobile--audit.json. 같은 빨강이 더 보기 시트 「지우기」(18px 굵게, 3.69:1)에도 쓰인다(B-019 증거). 반면 지우기 확인 버튼 면은 rgb(202, 29, 19)라 위험 빨강이 두 가지다(B-021 증거). | 오류·위험 글자 색을 대비 4.5:1 이상인 진한 빨강(지우기 버튼 면 rgb(202, 29, 19) 계열)으로 통일하고 design-rules 색 절에 '위험 글자 = 한 토큰'을 적는다. | rules-builder · prototype-builder | design-rules.md |
| B-044 | visit-detail.default | both | writing | Polish | writing:원칙6 | 사진을 못 불러올 때 문구가 「그림을 불러올 수 없어요」(content.json visit-detail.default.photo-unreadable)다. 앱 전체는 '사진'이라 부른다. 캡처에는 보이지 않는 상황이라 문구로만 확인. | 「사진을 불러올 수 없어요」로 바꾼다. | ux-writer | content.json |

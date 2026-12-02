# 품질 보강 검수 r1 — 묶음 A (onboarding · login · scan · home)

- 검수일 2026-11-08 · 캡처 index.json 코드 해시 `sha256:7c899581ecab1509cbce83d51ece13a39ec36547226aa27b80a2ceae2259b321`
- 확인한 캡처 44장 (22 화면×상태(겹침 포함) × 390·360) · 모두 Read 로 직접 열어 봄
- 이슈 45건 — Critical 0 · Major 2 · Minor 26 · Polish 17
- 영역별 — ux 12 · writing 9 · visual 11 · graphic 9 · responsive 4
- graphic-add 제안 6건
- 재발: 없음 (history 의 rv-23 · rv-27 · rv-31 · rv-33 등 이 화면들의 지난 지적은 고쳐진 상태 그대로. A-032 는 rv-27 과 같은 계열이지만 자리가 달라 새 지적)
- 측정 증거: `design/05-review/quality-r1/evidence/A-*` (measure 원본은 design/04-build/evidence/ 에 같은 이름으로 남음). 모서리·간격 리듬처럼 measure 가 재지 않는 값은 '눈대중'으로 적고 Minor 이하로 둠
- 360 가로 넘침은 overflow-360.json 대로 0 — 줄바꿈·끼임만 따로 봄

## 확인 목록

| 화면.상태(.겹침) | 크기 | 결과 | 이슈 |
|---|---|---|---|
| onboarding.default | 390 | 이슈 있음 | A-003 |
| onboarding.default | 360 | 이슈 없음 | - |
| onboarding.page-2 | 390 | 이슈 있음 | A-002 |
| onboarding.page-2 | 360 | 이슈 있음 | A-002 |
| onboarding.page-3 | 390 | 이슈 있음 | A-001, A-004, A-005 |
| onboarding.page-3 | 360 | 이슈 있음 | A-001, A-004, A-005 |
| onboarding.permission-denied | 390 | 이슈 있음 | A-007, A-009 |
| onboarding.permission-denied | 360 | 이슈 있음 | A-007, A-008, A-009 |
| scan.default | 390 | 이슈 있음 | A-019, A-020 |
| scan.default.app-soon-scan-all | 390 | 이슈 있음 | A-023, A-043 |
| scan.default | 360 | 이슈 있음 | A-019, A-020 |
| scan.default.app-soon-scan-all | 360 | 이슈 있음 | A-023, A-043 |
| scan.loading | 390 | 이슈 있음 | A-022, A-024 |
| scan.loading | 360 | 이슈 있음 | A-022, A-024 |
| scan.done | 390 | 이슈 있음 | A-025, A-028 |
| scan.done | 360 | 이슈 있음 | A-025, A-028 |
| scan.done-first-saved | 390 | 이슈 있음 | A-026 |
| scan.done-first-saved | 360 | 이슈 있음 | A-026 |
| scan.empty | 390 | 이슈 있음 | A-021, A-027 |
| scan.empty | 360 | 이슈 있음 | A-021, A-027 |
| home.default | 390 | 이슈 있음 | A-006, A-029, A-030, A-031, A-044 |
| home.default.upload-sheet | 390 | 이슈 있음 | A-045 |
| home.default | 360 | 이슈 있음 | A-006, A-029, A-030, A-031, A-044 |
| home.default.upload-sheet | 360 | 이슈 있음 | A-045 |
| home.needs-check | 390 | 이슈 있음 | A-032, A-033, A-034, A-035 |
| home.needs-check | 360 | 이슈 있음 | A-032, A-033, A-034, A-035 |
| home.demo-edited | 390 | 이슈 없음 | - |
| home.demo-edited.demo-exit-confirm | 390 | 이슈 있음 | A-036 |
| home.demo-edited | 360 | 이슈 없음 | - |
| home.demo-edited.demo-exit-confirm | 360 | 이슈 있음 | A-036, A-039 |
| home.loading | 390 | 이슈 있음 | A-037 |
| home.loading | 360 | 이슈 있음 | A-037 |
| home.empty | 390 | 이슈 있음 | A-038, A-040 |
| home.empty | 360 | 이슈 있음 | A-038, A-040, A-042 |
| home.error | 390 | 이슈 있음 | A-041 |
| home.error | 360 | 이슈 있음 | A-041 |
| login.default | 390 | 이슈 있음 | A-010, A-011, A-012, A-013 |
| login.default.app-soon-login | 390 | 이슈 있음 | A-015 |
| login.default | 360 | 이슈 있음 | A-010, A-011, A-012, A-013 |
| login.default.app-soon-login | 360 | 이슈 있음 | A-014, A-015 |
| login.migrate | 390 | 이슈 있음 | A-016, A-017 |
| login.migrate | 360 | 이슈 있음 | A-016, A-017 |
| login.loading | 390 | 이슈 있음 | A-018 |
| login.loading | 360 | 이슈 있음 | A-018 |

## 이슈 전체

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| A-001 | onboarding.page-3 | both | graphic | Minor | usability:일반화 가능성 · law:유사의 법칙 | 소개 1·2장은 둥근 사진 액자(실사 음식 사진 + 도장)인데 3장만 작은 2D 선 그림(겹친 사진 카드 + 빨간 스캔선)이고 액자가 없다. 그림 크기·위치가 바뀌어 제목 높이도 장마다 뛴다(1·2장 제목은 사진 아래, 3장은 화면 위쪽). 1·2장은 본문 아래부터 페이지 점까지 빈 자리가 크다(눈대중). | 세 장의 그래픽 언어를 하나로 맞춘다 — 3장도 같은 크기 액자 안에 '고른 사진 몇 장 + 스캔선' 장면을 넣거나(실사 합성), 세 장 모두 같은 2D 선 그림 체계로 그린다. 그림 자리 높이를 고정해 제목이 같은 줄에 서게 한다. | graphic · prototype-builder | visual-spec.json |
| A-002 | onboarding.page-2 | both | visual | Polish | usability:이해가능성 · llm-inferred | 사진 위 도장 카드에서 숫자 '3'은 원 안, '번 방문'은 원 아래 테두리에 걸쳐 오른쪽으로 치우쳐 있어 '3 / 번 방문'이 두 덩어리로 읽힌다. 1장의 '번째'도 같은 겹침(눈대중). | 라벨을 원 중심 아래 가운데로 맞추고 원 테두리와 겹치지 않게 간격을 두거나, 원 안에 '3번 방문'을 한 덩어리로 넣는다. | prototype-builder | 없음 |
| A-003 | onboarding.default | 390 | writing | Polish | writing:원칙10 | 390 에서 본문이 '…바로 떠올릴 / 수 있어요'로 꺾여 둘째 줄에 '수 있어요'만 남는다. 2장 본문도 '…방문 수를 한 / 장으로'로 '한 장'이 갈린다. 360 에서는 둘 다 자연스럽다. | 본문에 text-wrap: balance(또는 pretty)를 주거나 문장을 다듬어 고아 줄을 없앤다. | prototype-builder · ux-writer | 없음 |
| A-004 | onboarding.page-3 | both | ux | Minor | writing:원칙10 · usability:이해가능성 | 제목 바로 아래에 회색 안내 상자('고른 사진만 읽어요…')가 먼저 오고, 무엇을 하는지 설명('찍은 때와 장소로 어느 식당에서 먹었는지 찾아요')은 상자 아래 흐린 글자로 밀려 있다 — '왜 안심해도 되는지'를 '무엇을 하는지'보다 먼저 읽게 된다. 360 에서는 상자 안 글이 '보지는 / 않아요'로 꺾여 마지막 낱말만 남는다. | 제목 → 설명(무엇을 하나) → 안심 상자 순으로 바꾸고, 상자 글은 360 에서 한 줄 끝이 고아가 되지 않게 balance 처리한다. | prototype-builder | visual-spec.json |
| A-005 | onboarding.page-3 | both | ux | Polish | usability:예측가능성 · llm-inferred | 마지막 장에도 '건너뛰기'가 남아 있다. 넘길 장이 더 없는데 무엇을 건너뛰는지 모호하다. | 마지막 장은 '나중에 할게요'처럼 결과가 드러나는 말로 바꾸거나 주 행동 아래 보조 글자 버튼으로 옮긴다. | ux-writer | content.json |
| A-006 | home.default | both | writing | Polish | writing:원칙10 · usability:이해가능성 | 확인 필요 상자에서 굵은 머리 '확인 필요 1건'과 설명 '식당을 아직 정하지 못한 방문이에요'가 구분 없이 한 줄로 이어 붙어 있고, 360 에서는 '아직 / 정하지'로 문장 가운데가 꺾인다. 상자 폭 326 · 높이 68 (측정: design/05-review/quality-r1/evidence/A-006--home--default@mobile-min--audit.json). | 머리와 설명을 두 줄로 쌓고(제목 줄 / 설명 줄), '식당 정하기'는 오른쪽 가운데에 둔다. | prototype-builder | 없음 |
| A-007 | onboarding.permission-denied | both | graphic (graphic-add) | Minor | usability:이해가능성 · llm-inferred | 권한 거부 화면이 '사진을 읽는 중'을 뜻하는 스캔 그림(겹친 사진 카드 + 빨간 스캔선 + 반짝이)을 그대로 쓴다. 접근이 막힌 상황과 그림의 뜻이 반대다. | graphic-add: 이 상태 전용 2D 선 그림 — 손이 사진 한 장을 기록장에 직접 끼워 넣는 장면(또는 작은 자물쇠 + 위로 올리기 화살표). 기존 일러스트와 같은 먹선·인주 포인트 스타일, 2D. | graphic | 없음 |
| A-008 | onboarding.permission-denied | 360 | responsive | Minor | writing:원칙10 · usability:이해가능성 | 360 에서 제목이 '사진을 직접 올려도 기록할 / 수 있어요'로 꺾여 '기록할 수'가 갈린다(ui-detail G). 390 은 한 줄. | 제목에 balance 를 주거나 '사진을 직접 올려도 / 기록할 수 있어요'처럼 의미 단위로 끊는다. | prototype-builder | 없음 |
| A-009 | onboarding.permission-denied | both | ux | Minor | usability:오류회복성 · usability:서비스 주도권 | 버튼이 '기록함으로 가기' 하나뿐이다. 거절을 되돌리고 싶은 사람(실수로 거절)이 권한을 다시 켤 길이 이 화면에 없다 (앱 기준 상태). | 보조 글자 버튼 '설정에서 사진 접근 허용하기'를 주 행동 아래에 둔다(앱 출시 때). 웹에서는 닿지 않는 상태라 앱 계약에만 추가. | prototype-builder · ux-writer | screens.json · content.json |
| A-010 | login.default | both | ux | Major | prd · law:능동적 사용자의 역설 · usability:이해가능성 | 로그인 시트에 가입하면 무엇이 좋은지가 없다. content.json 에 'screens.login.default.sheet-body' = '기기를 바꿔도 기록이 남아요'가 있지만 src/screens/login/index.tsx 가 그리지 않아, 화면에는 제목과 '앱 출시 후 로그인할 수 있어요'만 보인다. 프로젝트 규칙(ux-principles.project SCR-13 '가입 전에 가치를 먼저 보인다')과 어긋난다. | 제목 아래 가치 한 줄(sheet-body)을 먼저 두고, 준비중 안내(login-note)는 그 아래 보조 줄로 둔다. 자리·간격은 design-rules 12-2 에 한 줄 추가. | prototype-builder · rules-builder | design-rules.md |
| A-011 | login.default | both | graphic | Minor | usability:친숙성 · law:제이콥의 법칙 · ref:seukku | 카카오 버튼에는 말풍선 아이콘이 있는데 Apple · Google 버튼은 글자만 있다. 레퍼런스(015 seukku 로그인 시트)와 각 사 가이드는 로고를 함께 둔다 — 지금은 비공식 버튼처럼 보인다. | Apple 로고(검정 단색) · Google G 로고(공식 4색)를 카카오 아이콘과 같은 크기·같은 왼쪽 자리에 넣는다. 공식 에셋을 받아 public/assets 에 둔다. | graphic · prototype-builder | design-rules.md |
| A-012 | login.default | both | ux | Minor | writing:원칙8 · ref:seukku | '계속하면 이용약관과 개인정보 처리방침에 동의한 것으로 봅니다'에서 두 문서 이름이 링크가 아니다. 동의하는 내용을 읽을 길이 없다(레퍼런스 seukku 는 밑줄 링크). | '이용약관' · '개인정보 처리방침'을 밑줄 링크로 하고 문서 화면(또는 외부 페이지)을 연결한다. | prototype-builder | screens.json · content.json |
| A-013 | login.default | both | visual | Polish | usability:행동유도성 · llm-inferred | 시트 마지막 글(약관 안내)이 화면 아래 끝에서 16 떨어져 끝난다 — 약관 안내 y 784 · 높이 44 → 아래 828, 화면 높이 844 (측정: design/05-review/quality-r1/evidence/A-013--login--default@mobile--audit.json). 올리기 시트도 마지막 줄 아래가 828 (측정: design/05-review/quality-r1/evidence/A-013--home--default--upload-sheet@mobile--audit.json). 코드에 safe-area 아래 여백이 없어 홈 인디케이터가 있는 기기에서 더 붙을 수 있다. | 시트 본문 아래 여백을 screen-bottom + safe-area-bottom 으로 맞춘다(nearby 화면과 같은 방식). | prototype-builder | 없음 |
| A-014 | login.default.app-soon-login | 360 | responsive | Polish | writing:원칙10 · llm-inferred | 360 에서 안내 설명이 '…앱 출시 후에 쓸 수 / 있어요'로 꺾여 '있어요'만 남는다. 제목↔설명 간격은 붙어 있고 설명↔닫기 버튼 간격은 크게 벌어져 리듬이 어긋난다(눈대중). | 설명에 balance 를 주고, 제목↔설명 간격을 x1~x2 로 조금 띄우고 설명↔버튼 간격을 줄인다. | prototype-builder | 없음 |
| A-015 | login.default.app-soon-login | both | writing | Polish | writing:원칙1 · writing:원칙5 | 시트 머리에 이미 '앱 출시 후 로그인할 수 있어요'가 있는데, 버튼을 누르면 뜨는 창도 '로그인 기능은 앱 출시 후에 쓸 수 있어요'로 같은 말을 되풀이한다. 지금 할 수 있는 일은 알려 주지 않는다. | 창 설명에 지금 상태를 덧붙인다 — 예: '그때까지 기록은 이 브라우저에 그대로 남아요'. | ux-writer | content.json |
| A-016 | login.migrate | both | writing | Minor | writing:원칙8 · usability:사전방지성 | '옮기지 않기'를 누르면 이 브라우저의 방문 11건이 어떻게 되는지(남는지·사라지는지) 알 수 없다. 390 에서는 설명이 '…옮길 / 수 있어요'로 꺾여 고아 줄이 생긴다. | 설명 끝에 '옮기지 않아도 이 브라우저 기록은 그대로예요'를 붙이거나 보조 버튼을 '이 브라우저에만 두기'로 바꾼다. | ux-writer | content.json |
| A-017 | login.migrate | both | graphic (graphic-add) | Polish | usability:이해가능성 · llm-inferred | default 시트는 앱 아이콘을 머리에 두는데 migrate 시트는 아이콘·그림 없이 글만 있어 같은 흐름의 두 시트 머리 모양이 다르다. '브라우저 → 계정' 이동을 글만으로 이해해야 한다. | graphic-add: 작은 2D 선 그림(브라우저 창의 기록 카드 → 화살표 → 계정 원형 얼굴) 또는 최소한 default 와 같은 앱 아이콘 머리. 기존 먹선 스타일, 2D. | graphic | 없음 |
| A-018 | login.loading | both | visual | Polish | usability:반응성 · llm-inferred | 로딩 시트가 default 시트의 절반 높이로 줄어 버튼을 누른 순간 시트가 크게 출렁인다(눈대중). 문구도 어느 계정으로 확인하는지 없다. | 로딩 때 시트 높이를 직전 높이로 유지하고 그 안에서 스피너를 보인다. 문구에 제공자 이름을 넣는다(예: '카카오 계정을 확인하고 있어요'). | prototype-builder · ux-writer | content.json |
| A-019 | scan.default | both | visual | Minor | writing:원칙10 · usability:이해가능성 | 단계 2 '같은 식당, 같은 시간대의 사진은 한 / 방문으로 묶어요'가 '한 방문'을 갈라 꺾인다. 줄 폭은 356(측정: design/05-review/quality-r1/evidence/A-019--scan--default@mobile--audit.json)인데 글은 오른쪽에 큰 빈자리를 남기고 일찍 꺾인다(빈 자리 크기는 눈대중). 360 도 같다. | 단계 글의 최대 폭 제한을 풀어 줄 폭을 다 쓰게 하고, keep-all + balance 로 '한 방문'이 붙어 있게 한다. | prototype-builder | 없음 |
| A-020 | scan.default | both | writing | Minor | writing:원칙6 · writing:원칙8 · prd | 모든 스캔 상태(default · loading · done · done-first-saved · empty)의 머리 제목이 '사진첩 정리'다. 웹에서는 고른 사진만 읽고(소개 3장 '사진첩 전체를 보지는 않아요'), '사진첩 전체 자동 정리'는 준비중 기능이다 — 머리 제목이 안 되는 기능 이름과 겹쳐 보인다. | 머리 제목을 '고른 사진 정리' 또는 '사진으로 기록'처럼 지금 하는 일로 바꾼다. | ux-writer | content.json |
| A-021 | scan.empty | both | graphic (graphic-add) | Minor | usability:이해가능성 · llm-inferred | '고른 사진이 없어요' 빈 상태가 스캔 중을 뜻하는 그림(사진 카드 + 빨간 스캔선 + 반짝이)을 그대로 쓴다. 같은 그림이 소개 3장 · 권한 거부 · 스캔 시작 · 스캔 중 · 빈 결과 5곳에 쓰여 상태 구분이 안 된다. | graphic-add: 빈 결과 전용 2D 그림 — 비어 있는 사진 액자(점선 테두리) 옆에 빈 그릇, 반짝이 없이 차분하게. 같은 먹선 스타일, 2D. | graphic | 없음 |
| A-022 | scan.loading | both | graphic (graphic-add) | Minor | law:목표 구배 효과 · usability:반응성 | 진행 중 화면의 그림이 시작 화면과 같은 정지 그림이고, 그 아래부터 나가기 안내까지 화면 절반이 비어 있다(눈대중). 무엇이 처리되는지 보이지 않는다. | graphic-add: 사용자가 고른 사진 썸네일이 한 장씩 넘어가며 스캔선이 지나가는 2D 모션(규칙 6 모션 토큰, 움직임 줄이기 설정이면 정지). 또는 찾은 방문 썸네일이 아래에 하나씩 쌓이는 띠. | graphic · prototype-builder | visual-spec.json |
| A-023 | scan.default.app-soon-scan-all | both | writing | Minor | writing:원칙10 · writing:원칙7 | 설명 두 문장('…앱 출시 후에 쓸 수 있어요' / '지금은 사진 고르기로 기록할 수 있어요')이 마침표 없이 줄바꿈으로만 이어진다 — 프로젝트 규칙 '문장이 둘: 사이엔 마침표, 끝엔 없음'과 다르다. 360 에서는 둘째 문장이 '기록할 수 / 있어요'로 꺾인다. | 첫 문장 끝에 마침표를 넣어 한 문단으로 잇고, balance 로 고아 줄을 없앤다. | ux-writer · prototype-builder | content.json |
| A-024 | scan.loading | both | ux | Minor | usability:반응성 · law:목표 구배 효과 | 크게 보이는 '64%'가 무엇의 비율인지(몇 장 중 몇 장) 라벨이 없다. 왼쪽 '찾은 방문 7건'과 단위가 달라 둘의 관계가 안 읽힌다(ui-detail I). | '사진 27/42장' 같은 분수 라벨을 % 곁에 두거나 %를 장 수로 바꾼다. | ux-writer · prototype-builder | content.json |
| A-025 | scan.done | both | ux | Minor | law:피크엔드 법칙 · usability:변화제시성 · prd | 결과 화면이 제목 한 줄 + '식당 7곳' 회색 캡션뿐이다. 찾은 방문이 어떤 것인지 미리 보이지 않고, 식당을 못 정한 방문(확인 필요)이 몇 건인지도 말하지 않는다. 프로젝트 규칙상 '끝'(등록 직후)은 공을 들일 순간이다. | 찾은 방문 썸네일 3~4장 띠와 '확인 필요 n건은 기록함에서 정할 수 있어요' 한 줄을 더한다(독촉 없이 사실만). | prototype-builder · ux-writer | content.json · screens.json |
| A-026 | scan.done-first-saved | both | ux | Minor | usability:일반화 가능성 · writing:원칙8 | 첫 저장 안내 '기록은 이 브라우저에만 저장돼요'에 '기록 내보내기' 링크가 없다. 같은 안내가 visit-detail.first-saved 에서는 상자 안 링크(export-from-note)와 함께 선다 — 같은 안내가 화면마다 다르게 동작한다. | design-rules 12-4 대로 같은 상자 안 Callout.Link '기록 내보내기'를 scan 에도 둔다(content.json 에 scan.done-first-saved.export-from-note 키 추가). | prototype-builder · ux-writer | content.json |
| A-027 | scan.empty | both | visual | Polish | usability:일반화 가능성 · llm-inferred | 같은 스캔 화면의 default · done 은 제목·본문이 왼쪽 정렬인데 empty 만 가운데 정렬이다. 본문은 두 크기 모두 '…음식 / 사진이 없다면'으로 '음식 사진'이 갈린다. | 스캔 화면 안 정렬을 하나로 맞추고(또는 빈 상태 공통 가운데 정렬을 규칙으로 명시), 본문은 문장 단위로 끊는다. | prototype-builder | 없음 |
| A-028 | scan.done | both | graphic (graphic-add) | Minor | law:피크엔드 법칙 · usability:이해가능성 | 완료(성공) 그림이 home.empty(기록 없음)와 같은 '펼친 책 + 젓가락' 그림이다. 성공과 빈 상태가 같은 그림이라 결과의 기쁨이 전해지지 않고, 젓가락이 책과 그림자 밖으로 삐져나와 구도가 어색하다. | graphic-add: 완료 전용 2D 그림 — 펼친 기록장에 인주 도장(방문 수)이 찍히는 장면. 브랜드 인주색 1곳만, 같은 먹선 스타일, 2D. | graphic | 없음 |
| A-029 | home.default | both | visual | Polish | usability:이해가능성 · llm-inferred | 타임라인에서 맨 위 방문의 점만 검게 채워지고 나머지는 빈 원이다. 무엇을 뜻하는지(최근? 재방문?) 화면에서 알 수 없다. | 뜻이 없으면 모두 같은 점으로, 뜻이 있으면 design-rules 에 적고 같은 의미의 다른 표시(도장 등)와 겹치지 않게 한다. | rules-builder | design-rules.md |
| A-030 | home.default | both | graphic | Minor | usability:행동유도성 · llm-inferred | 사진 없는 방문(하동관) 칸이 점선 테두리 + 작은 그릇 아이콘이다. 점선이 '여기에 올리세요' 업로드 칸처럼 보이고 임시 자산 느낌이 난다(ui-detail H). | 점선을 없애고 종이 톤 면 + 브랜드 선 스타일의 그릇 그림을 꽉 차게 둔 '사진 없음' 타일을 만든다(2D). | graphic | 없음 |
| A-031 | home.default | both | visual | Polish | usability:이해가능성 · llm-inferred | 재방문 도장 '3 / 번째'에서 '번째'가 원 아래 테두리에 걸치고 오른쪽으로 치우친다(A-002 와 같은 부품, 눈대중). | SealStamp 라벨 위치를 원 중심 아래 가운데로 맞춘다(A-002 와 함께 고침). | prototype-builder | 없음 |
| A-032 | home.needs-check | both | visual | Minor | writing:원칙5 · usability:이해가능성 | 제목이 '확인 필요'인 보기에서 모든 행에 '확인 필요' 배지가 또 붙는다. 모든 행에 같은 값이 반복된다(ui-detail K). 지난 rv-27(머리 3중 반복, resolved)과 같은 계열이지만 자리가 달라 재발은 아니다. | 이 보기에서는 행 배지를 빼고 제목만 남긴다. | prototype-builder | 없음 |
| A-033 | home.needs-check | both | ux | Minor | usability:이해가능성 · law:작업 기억 | 두 행이 '장소를 못 찾음 / 메뉴 기록 없음'으로 똑같아 날짜 말고는 어느 방문인지 구별할 단서가 없다. | 요약 줄에 시각 · 사진 장수 · 찍힌 동네 같은 단서를 한 가지 더한다(예: '오후 7:12 · 사진 3장'). | prototype-builder · ux-writer | content.json |
| A-034 | home.needs-check | both | writing | Minor | writing:원칙3 | 안내 '식당을 아직 정하지 못한 방문 한 건을 열어 식당을 정해 주세요'에서 '한 건을 열어'가 '한 건만'으로 읽히고 무엇을 누르는지 모호하다. | '방문을 눌러 식당을 정해 주세요'처럼 행동 대상을 바로 말한다. | ux-writer | content.json |
| A-035 | home.needs-check | both | ux | Polish | law:선택적 주의 · llm-inferred | 하위 보기인데 머리에 지도·검색·설정이 그대로 있고, 화면에서 가장 강한 요소가 하단 '올리기'(먹 면)다. 이 보기의 과업(식당 정하기)보다 다른 길이 더 눈에 띈다. | 확인 필요 보기에서는 머리 아이콘을 줄이고 하단 바를 빼거나 약하게 한다(design-rules F 예외의 범위를 '전체 기록함'으로 좁힘). | rules-builder | design-rules.md |
| A-036 | home.demo-edited.demo-exit-confirm | both | writing | Minor | writing:원칙3 · writing:원칙8 | '만든 예시가 지워져요' — 사용자는 예시를 만든 적이 없다. 지워지는 것은 예시에서 바꾼 내용이다. 끝낸 뒤 어디로 가는지(빈 기록함)도 없다. | '예시에서 바꾼 내용은 지워지고 빈 기록함에서 시작해요. 내 기록은 그대로예요'. | ux-writer | content.json |
| A-037 | home.loading | both | visual | Minor | usability:예측가능성 · prd | 스켈레톤에 월 머리 · 타임라인 선 · 점이 없고 날짜 자리가 채운 네모라, 실제 목록과 구조가 다르다. 머리 아이콘과 하단 '올리기' 바도 로딩 동안 빠져 있어 다 불러오면 화면이 크게 바뀐다. design-rules 7 'Skeleton, 줄 구조 그대로'와 다르다. | 월 머리 줄 · 타임라인 선 · 점을 스켈레톤에 넣고, 머리 아이콘과 하단 바는 로딩 중에도 자리를 지킨다. | prototype-builder | 없음 |
| A-038 | home.empty | both | graphic (graphic-add) | Minor | usability:학습성 · prd | 웹 공개본에서 모든 새 사용자가 처음 보는 화면인데 그림이 스캔 완료와 같은 '펼친 책 + 젓가락'이다. 기록이 어떤 모습이 되는지(사진 → 방문 카드 → 도장) 보여 주지 않는다. | graphic-add: 첫 화면 전용 2D 그림 — 음식 사진 한 장이 기록장 카드로 들어가 '3번째' 인주 도장이 찍히는 장면(앱의 약속을 한 장면으로). 같은 먹선 스타일, 2D. | graphic | 없음 |
| A-039 | home.demo-edited.demo-exit-confirm | 360 | responsive | Polish | usability:행동유도성 · llm-inferred | 360 에서 '계속 둘러보기' 버튼 폭 134 · 글자 18px (측정: design/05-review/quality-r1/evidence/A-039--home--demo-edited--demo-exit-confirm@mobile-min--audit.json)이라 글자가 버튼 양끝에 거의 닿는다(좌우 여백은 눈대중). 설명도 오른쪽에 빈자리를 남기고 일찍 꺾여 '그대로예요'만 다음 줄에 남는다(두 크기 공통). | 360 에서는 버튼 둘을 세로로 쌓거나 라벨을 '계속 보기'로 줄인다. 설명 폭 제한을 풀고 balance 를 준다. | prototype-builder · ux-writer | 없음 |
| A-040 | home.empty | both | writing | Polish | writing:원칙5 · writing:원칙10 | '전체 0건'이 빈 상태 문구와 같은 사실을 되풀이한다. 본문은 두 크기 모두 '…알아서 / 정리해 둬요'로 끝 낱말만 넘어간다. | 빈 상태에서는 합계를 숨기고, 본문은 balance 로 줄을 고르게 한다. | prototype-builder | 없음 |
| A-041 | home.error | both | ux | Major | pyramid-2 · usability:오류감지성 · writing:원칙9 | 저장이 막힌 상태인데 띠는 '바꾼 내용은 새로고침하면 사라져요' 한 줄뿐이다 — 왜 그런지(이 브라우저에 저장할 수 없음)와 무엇을 하면 되는지(기록 내보내기 등)가 없고, 평소 안내 상자와 같은 회색 면이라 경고로 보이지 않는다. 이 상태에서는 확인 필요 상자도 사라진다(코드 !init.blocked). 데이터 손실 위험인데 신호가 약하다. | 원인 한 줄 + 행동 링크('기록 내보내기')를 같은 띠에 둔다. 경고임이 보이게 작은 아이콘 하나를 허용하는 규칙을 둔다(인주색은 쓰지 않음). 확인 필요 상자는 띠 아래에 그대로 둔다. | ux-writer · prototype-builder · rules-builder | content.json · design-rules.md |
| A-042 | home.empty | 360 | responsive | Minor | prd · writing:원칙7 | 사진 고르기 안내 한 줄(pick-hint)이 360 에서 두 줄로 꺾인다 — 높이 36(360) vs 18(390) (측정: design/05-review/quality-r1/evidence/A-042--home--empty@mobile-min--audit.json · A-042--home--empty@mobile--audit.json). design-rules 12-7 은 '한 줄'이다. | 문구를 줄인다(예: '한 장은 바로, 여러 장은 한꺼번에 정리해요') 또는 규칙을 '최대 두 줄'로 고친다. | ux-writer | content.json |
| A-043 | scan.default.app-soon-scan-all | both | visual | Minor | usability:일반화 가능성 | 채운 버튼 모서리가 두 가지다 — 화면 하단 주 행동(사진 고르기 · 다음 · 기록함으로 가기)은 각진 r1, 창·시트 안 버튼(닫기 · 끝내기 · 계정으로 옮기기 · 로그인 버튼)은 둥근 모서리(눈대중, measure 는 모서리를 재지 않음). 이 캡처에서 둘이 한 화면에 함께 보인다. design-rules 5 는 버튼 모서리를 정하지 않았다. | 버튼 모서리를 한 값으로 정해 design-rules 5 에 적는다(창 안 버튼도 r1, 또는 전부 r3). | rules-builder | design-rules.md |
| A-044 | home.default | both | visual | Polish | llm-inferred | 모든 화면 좌우 끝에 1px 회색 세로선이 보인다(app.css .app-frame border-inline). 넓은 화면에서 가운데 정렬용 테두리인데 모바일 폭에서도 남아 화면 가장자리가 액자처럼 보인다. | 화면 폭이 앱 최대 폭보다 좁을 때는 border-inline 을 없앤다(미디어 쿼리). | prototype-builder | 없음 |
| A-045 | home.default.upload-sheet | both | ux | Polish | usability:예측가능성 · llm-inferred | 올리기 시트(그리고 로그인 시트)에 닫기 버튼이 없고 핸들 · 바깥 누르기만 있다. 웹 브라우저에서는 끌어내리기가 익숙하지 않은 사람이 있다. | 시트 머리 오른쪽에 닫기(X) 아이콘 버튼을 두는 규칙을 시트 공통으로 정한다. | rules-builder | design-rules.md |

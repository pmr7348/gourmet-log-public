# quality-r1 수정 검증 — 묶음 A (onboarding · login · scan · home)

- 검수일 2026-11-08 · 코드 해시 sha256:2d3239d269922f8c1852a94937e19be653227a21c1b4c021b9b228a1c07cf02d · 캡처 44장 (390 = @mobile · 360 = @mobile-min) 모두 열어 봄
- 인터랙션 · 모션은 다음 라운드 범위라 지적하지 않음

## 요약
- 수정 확인(fix 26건): fixed 19 · partial 4 · not-fixed 1 · regressed 2 (later 9건은 확인만)
- 새 이슈 20건: Critical 0 · Major 4 · Minor 11 · Polish 5

## 수정 확인
| 이슈 | 판정 | 근거 | 메모 |
|---|---|---|---|
| Q-006 | fixed | home--error@mobile.png 경고 아이콘 + '이 브라우저가 저장을 막고 있어요' + '바꾼 내용은 새로고침하면 사라지니 기록 내보내기로 남겨 두세요' + 링크 '기록 내보내기', 아래 확인 필요 상자 유지 | visit-detail.save-blocked 는 다른 묶음. 링크 정렬은 VA-018 |
| Q-007 | regressed | home--demo-edited--demo-exit-confirm@mobile.png · @mobile-min.png 버튼 둘이 세로로 쌓이고 위 '계속 보기'(윤곽) · 아래 '끝내기'(채움), 모서리 둥긂 | design-rules 13-1 '가로 두 칸 · 왼쪽 안전 · 오른쪽 실행 · 세로로 쌓지 않는다'와 반대. 고치기 전에는 가로였음. src/ui/ConfirmDialog.tsx · app.css .confirm-dialog__footer 는 가로를 의도하지만 화면에 반영되지 않음 — 다른 확인 창(delete-confirm 등)도 같을 가능성. → VA-015 |
| Q-012 | fixed | login--default@mobile.png 약관 문장 안 '이용약관' · '개인정보 처리방침' 밑줄 링크 · src/screens/login/index.tsx:33-37 policy-document 로 이동 | settings 쪽 항목 추가는 다른 묶음. 링크 자리 간격 문제는 VA-005 |
| Q-023 | fixed | login--default@mobile.png 세 버튼 같은 윤곽 · 흐린 라벨 · '준비중' 배지, 카카오 노란 채움 없음 · login--default--app-soon-login@mobile.png 설명 '지금은 계정 없이 쓰는 중이에요. 기록은 이 브라우저에 그대로 남아요' | scan-all 줄은 scan.default.app-soon-scan-all 항목 참고 |
| Q-024 | fixed | login--default@mobile.png 제목 아래 '기기를 바꿔도 기록이 남아요'(먹색) → '앱 출시 후 로그인할 수 있어요'(흐린 글) 순서 |  |
| Q-026 | fixed | onboarding--permission-denied@mobile.png(기록장에 끼워지는 사진) · scan--loading@mobile.png(사진 + 쌓이는 썸네일) · scan--empty@mobile.png(빈 액자 + 빈 그릇, 실선 · 반짝이 없음) · scan--done@mobile.png(펼친 기록장 + 인주 도장) · home--empty@mobile.png(사진 → 카드 + 3 도장) | 묶음 A 다섯 자리 모두 전용 그림. 같은 그림 돌려쓰기 없음. scan.loading 모션은 다음 라운드 범위라 정지 그림만 봄 |
| Q-027 | fixed | home--default@mobile.png 하동관 칸 점선 없음 · 종이 면 + 그릇 아이콘 | 계획의 '그릇 그림을 꽉 차게'보다는 아이콘이 작음(눈대중, 지적 안 함) |
| Q-028 | partial | home--loading@mobile.png 머리 아이콘 · 하단 바 유지, 뼈대에 월 머리 · 타임라인 선 · 점 없음 · login--loading@mobile.png 시트 높이 여전히 낮고 보이는 글 없음 | home 은 일부 고침, login 은 회귀에 가까움(VA-006). 다른 화면은 다른 묶음 |
| Q-029 | partial | 고쳐짐: onboarding--default@mobile.png · onboarding--permission-denied@mobile-min.png · login--default--app-soon-login@mobile-min.png(고아 줄) · home--empty@mobile-min.png(pick-hint 한 줄). 남음: scan--default@mobile.png · @mobile-min.png '한 / 방문' · scan--default--app-soon-scan-all@mobile.png 마침표 없음 + '앱 / 출시' | scan 두 자리 → VA-010 · VA-011. 안내 창 간격 → VA-007 |
| Q-030 | fixed | home--needs-check@mobile.png 행 배지 없음 · home--empty@mobile.png '전체 0건' 없음, 본문 '먹은 식당과 / 시간을 알아서 정리해 둬요' | 다른 화면은 다른 묶음 |
| Q-032 | fixed | scan--default@mobile.png · scan--loading · scan--done · scan--done-first-saved · scan--empty 머리 제목 모두 '고른 사진 정리' | receipt 쪽 '다시 찍기'는 다른 묶음 |
| Q-034 | fixed | home--demo-edited--demo-exit-confirm@mobile.png '예시에서 바꾼 내용은 지워지고 빈 기록함에서 시작해요. 내 기록은 그대로예요' | 문구만 판정. 버튼 배치는 Q-007 |
| Q-035 | fixed | onboarding--page-3@mobile.png · @mobile-min.png 오른쪽 위 '나중에 할게요' | 묶음 A 자리(onboarding.page-3)만 확인. receipt · settings · nearby 는 다른 묶음 |
| Q-042 | partial | scan--done@mobile.png 썸네일 띠 4칸 + '확인 필요 1건은 기록함에서 정할 수 있어요' · scan--done-first-saved@mobile.png '방문 3건'인데 썸네일 4칸 | 모양은 들어왔지만 src/screens/scan/index.tsx:30 · 154 가 /api/visits(기록함 전체)에서 앞 4건과 전체 확인 필요 수를 가져와, 이번 스캔에서 찾은 방문이 아님 → VA-013. 기록함 쪽 새 방문 표시는 home.default 캡처에서 확인 못 함(아래 home 항목) |
| Q-050 | fixed | onboarding--page-3@mobile.png 그림 액자가 1·2장(onboarding--default@mobile.png)과 같은 크기 · 같은 자리, 제목이 세 장 모두 같은 높이 | 계획 표 2 #1 의 '같은 크기 액자 + 2D 장면' 안. 1·2장 본문 아래 빈 자리는 여전히 큼(눈대중, 새 지적 아님) |
| Q-051 | partial | onboarding--page-3@mobile.png 제목 → 설명 → 안심 상자 순서로 바뀜 · onboarding--page-3@mobile-min.png 상자 글 '보지는 / 않아요' 고아 줄 남음 | 순서는 고쳐짐, 360 balance 처리 안 됨 → VA-002 |
| Q-052 | fixed | onboarding--permission-denied@mobile.png 주 행동 아래 보조 글자 버튼 '설정에서 사진 접근 허용하기' |  |
| Q-053 | regressed | login--default@mobile.png · @mobile-min.png 세 버튼 모두 로고 자리(왼쪽 들여쓰기)만 비고 로고가 없음 — 전에는 카카오 아이콘이 있었음. src/screens/login/index.tsx:85-87 이 부르는 logo/login-social-{kakao/apple/google}-mark.svg 가 public/assets/2d-graphic/logo/ 에 없음 | → VA-004 |
| Q-054 | fixed | login--migrate@mobile.png 설명 '…옮기지 않아도 이 브라우저 기록은 그대로예요' · 보조 버튼 '이 브라우저에만 두기' | 설명 줄바꿈은 VA-009 |
| Q-055 | fixed | scan--loading@mobile.png '사진 27/42장' 라벨 + 64% (27/42 = 64%, 막대와 일치) |  |
| Q-056 | fixed | scan--done-first-saved@mobile.png 안내 상자 안 밑줄 링크 '기록 내보내기' | 상자 부풂은 VA-012 |
| Q-057 | fixed | home--needs-check@mobile.png '20:40 · 사진 1장' / '21:10 · 사진 0장' | '사진 0장'은 VA-019 |
| Q-058 | fixed | home--needs-check@mobile.png '방문을 눌러 식당을 정해 주세요' |  |
| Q-059 | not-fixed | login--default--app-soon-login@mobile.png 창 안 '닫기' 버튼 모서리가 둥글다 (하단 주 행동 onboarding--default@mobile.png '다음'은 각진 모서리) — 눈대중, measure 는 모서리를 재지 않음. src/styles/app.css:297-301 .confirm-dialog__btn 에 r1 을 줬지만 화면에 반영되지 않음 | 규칙(design-rules 13-3)은 정해졌고 코드가 SEED 기본 모서리에 덮이는 것으로 보임. scan.default.app-soon-scan-all 에서도 같음 |
| Q-091 | fixed | onboarding--permission-denied@mobile.png 안내 '…기록함에서 사진을 골라 주세요' | 영수증 언급 빠짐 |
| Q-093 | fixed | src/screens/onboarding/index.tsx:43 items.length === 1 ? '/register-confirm' : '/scan' · flows.md 74행 장수 규칙 | 캡처로 볼 수 없는 이동이라 코드로 확인 |
| Q-094 | later | home--default@mobile.png 도장 아래 '번째'가 오른쪽으로 기울어 치우침 그대로 | 확인만 |
| Q-095 | later | home--default@mobile-min.png 확인 필요 상자 굵은 머리와 설명이 한 줄로 붙음 그대로 | 확인만 |
| Q-096 | later | login--default@mobile.png 약관 마지막 줄이 시트 아래 끝에 붙음 · home--default--upload-sheet@mobile.png 아래 여백 좁음 | 확인만 |
| Q-097 | later | login--migrate@mobile.png 머리 그림(login-migrate-browser-to-account.svg)이 이미 들어옴 | 미뤘지만 그림이 들어옴. 정렬 문제는 VA-008 |
| Q-098 | later | scan--empty@mobile.png 가운데 정렬 그대로 · '음식 사진' 갈림은 사라짐 | 확인만 |
| Q-099 | later | home--default@mobile.png 19일 · 14일 점만 검게 채움, 뜻 설명 없음 | 확인만 |
| Q-100 | later | home--needs-check@mobile.png 하단 '올리기'가 여전히 가장 강함 | 확인만 |
| Q-101 | later | 모든 캡처 좌우 끝 1px 세로선 그대로 | 확인만 |
| Q-102 | later | home--default--upload-sheet@mobile.png · login--default@mobile.png 닫기(X) 없음 그대로 | 확인만 |

## 새 이슈 · 회귀
| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| VA-001 | onboarding.permission-denied | 390 | responsive | Polish | ui-detail:G | 390 에서 안내 상자 둘째 문장이 '…괜찮아요. 기록함에서 / 사진을 골라 주세요'로 문장 가운데서 꺾인다. 360 은 문장 경계에서 꺾여 자연스럽다 | 상자 글에 text-wrap: balance 를 주거나 두 문장을 줄 경계로 나눈다 | prototype-builder | - |
| VA-002 | onboarding.page-3 | 360 | responsive | Minor | ui-detail:G · usability:가독성 | 안심 상자 글이 360 에서 '…사진첩 전체를 보지는 / 않아요'로 꺾여 마지막 낱말만 다음 줄에 남는다 (Q-051 제안의 balance 가 빠짐) | 상자 글에 text-wrap: balance 를 준다 | prototype-builder | - |
| VA-003 | onboarding.page-3 | both | graphic | Minor | llm-inferred | 새 그림의 스캔선이 먹색 가로선이라 '읽는 중' 표시로 안 읽히고 탁자 선처럼 보인다. 왼쪽 카드의 접시가 카드 테두리 밖으로 삐져나와 가운데 카드 뒤에서 끊긴다 | 스캔선을 가운데 카드 안쪽으로만 두고 끝을 흐리게(또는 옅은 강조색) 해 스캔으로 읽히게 한다. 접시를 카드 안쪽으로 줄인다 | prototype-builder | - |
| VA-004 | login.default | both | graphic | Major | ref:seukku · usability:일관성 · prd | 카카오 · Apple · Google 버튼 셋 모두 로고가 보이지 않고 라벨 앞에 로고 칸만큼 빈 들여쓰기가 남는다. 코드가 부르는 logo/login-social-kakao-mark.svg · login-social-apple-mark.svg · login-social-google-mark.svg 가 public/assets/2d-graphic/logo/ 에 없다(깨진 그림). 전에 있던 카카오 아이콘까지 사라져 Q-053 이 회귀했다 | 공식 로고 셋을 design-rules 14절 17행 파일 이름대로 public/assets/2d-graphic/logo/ 에 넣는다(카카오 먹색 단색 · Apple 검정 · Google 4색, 24×24) | prototype-builder | - |
| VA-005 | login.default | both | visual | Minor | ui-detail:G · writing:원칙2 · usability:가독성 | 약관 안내(13px)가 두 줄인데 높이 53 이고, 링크 단추 높이가 48 이라 줄 사이가 크게 벌어진다(측정: design/05-review/quality-r1/verify/evidence/VA-005--login--default@mobile--audit.json). 링크 좌우 안쪽 여백 때문에 화면에서 '이용약관 과' · '처리방침 에'처럼 조사가 떨어져 보인다. 마지막 줄은 시트 아래 끝에 붙는다 | 눌림 영역은 줄 높이를 늘리지 않는 방식(가상 요소 · 음수 여백)으로 확보하고 링크 좌우 여백을 없앤다. 가로 틈 x2 규칙은 '두 링크 사이'에만 적용되게 13-3 문장을 다듬는다 | prototype-builder · rules-builder | 필요 |
| VA-006 | login.loading | both | visual | Minor | usability:상태 가시성 · pyramid-2 | 로딩 시트가 기본 시트보다 크게 낮아(눈대중) 누르는 순간 시트가 출렁이는 문제가 남았다. 제목 · 안내 문구가 모두 사라져 무엇을 기다리는지 보이지 않고(aria-label 에만 있음), 핸들이 첫 뼈대 막대 위에 겹친다 | 제목 · 가치 한 줄 · 준비중 줄은 그대로 두고 버튼 자리만 뼈대로 바꾼다(높이 유지). '카카오 계정을 확인하고 있어요' 문구를 보이게 한다. 뼈대 위에 핸들 여백을 둔다 | prototype-builder | - |
| VA-007 | login.default.app-soon-login | both | visual | Minor | ui-detail:B · usability:일관성 | 안내 창 제목↔설명 6 · 설명↔닫기 버튼 48 이다(측정: design/05-review/quality-r1/verify/evidence/VA-007--login--default--app-soon-login@mobile--audit.json). design-rules 13-3 은 x2(8) · x4(16) 이다. 설명이 제목에 붙고 버튼과는 멀어 한 덩어리로 안 읽힌다. 같은 AppSoonDialog 를 쓰는 scan.default.app-soon-scan-all 도 같다 | SEED ContentDialog 의 Header gap · Footer 위 여백을 덮어써 x2 · x4 가 실제로 나오게 한다(app.css 의 margin 값이 SEED 기본 여백에 더해지고 있음) | prototype-builder | - |
| VA-008 | login.migrate | both | graphic | Minor | ui-detail:C | 새 그림(login-migrate-browser-to-account.svg)이 화면 왼쪽 끝 x=0 에 붙어 있다(측정: design/05-review/quality-r1/verify/evidence/VA-008--login--migrate@mobile-min--audit.json). 제목 · 설명 · 버튼은 왼쪽 16 에서 시작해 세로 기준선이 어긋난다 | 그림을 시트 본문 여백(16) 안으로 넣는다 | prototype-builder | - |
| VA-009 | login.migrate | both | responsive | Polish | ui-detail:G | 설명 세 줄이 balance 로 좁게 꺾이며 '옮기지 / 않아도'가 갈린다. 오른쪽에 빈자리가 크게 남는다(눈대중) | 두 문장을 줄 경계로 나누거나(첫 문장 / 둘째 문장) balance 대신 pretty 를 쓴다 | prototype-builder | - |
| VA-010 | scan.default | both | responsive | Minor | ui-detail:G · usability:가독성 | 단계 2 '같은 식당, 같은 시간대의 사진은 한 / 방문으로 묶어요'가 두 크기 모두 '한 방문'을 갈라 꺾인다. 행 폭은 356 인데 두 줄(높이 38)이다(측정: design/05-review/quality-r1/verify/evidence/VA-010--scan--default@mobile--audit.json). Q-029 의 이 자리가 고쳐지지 않았다 | 단계 글에 keep-all + balance 를 주거나 '한 방문'을 붙임표 없는 공백(nbsp)으로 묶는다 | prototype-builder | - |
| VA-011 | scan.default.app-soon-scan-all | both | writing | Major | writing:원칙7 · usability:일관성 | 안내 창 설명이 '사진첩 전체 자동 정리 기능은 앱 출시 후에 쓸 수 있어요 지금은 사진 고르기로 기록할 수 있어요'로 두 문장 사이 마침표 없이 한 문장처럼 이어진다. 프로젝트 라이팅 규칙(ux-writing.project 81행 '마침표로 잇고 끝엔 없음')과 다르다. src/ui/AppSoonDialog.tsx 가 body 와 hint 를 빈칸 하나로 붙인다. 390 · 360 모두 '앱 / 출시'가 갈린다 | body · hint 사이를 '. '로 잇거나 ux-writer 가 기능별 완성 문장 키(login 처럼 body-scan-all · body-notification)로 바꾼다 | prototype-builder · ux-writer | 필요 |
| VA-012 | scan.done-first-saved | both | visual | Minor | ui-detail:B · ui-detail:G | 저장 안내 상자 안 '기록 내보내기' 링크의 48 높이가 줄 높이를 늘려, 390 은 한 줄 글인데 상자가 위아래로 크게 부풀고 360 은 '…이 브라우저에만 / 저장돼요 기록 내보내기' 두 줄 사이가 크게 벌어진다(눈대중 — login.default VA-005 와 같은 .inline-link 원인) | VA-005 와 함께 inline-link 눌림 영역을 줄 높이에 영향 없게 바꾼다. 360 은 링크를 상자 안 둘째 줄로 분리하는 것도 검토 | prototype-builder | - |
| VA-013 | scan.done-first-saved | both | ux | Major | ui-detail:I · pyramid-2 · prd | 완료 화면 썸네일 띠와 확인 필요 줄이 이번 스캔 결과가 아니라 기록함 전체(/api/visits)의 앞 4건과 전체 확인 필요 수를 보여 준다(src/screens/scan/index.tsx:30 · 154 · 159). 그래서 first-saved 는 '방문 3건 · 식당 3곳'인데 썸네일 4칸 · 확인 필요 1건이 보여 숫자가 맞지 않는다(3건이 모두 식당을 정했다면 확인 필요는 0). scan.done 도 실제 흐름에서는 이번에 찾지 않은 옛 방문이 띠에 섞인다 | 스캔 상태 응답(/api/scan/status)에 이번에 만든 방문 id 목록 · 확인 필요 수를 담아 그것으로 띠와 줄을 그린다. 4건을 넘으면 마지막 칸을 '+n' 으로 | prototype-builder | - |
| VA-014 | scan.done | both | graphic | Polish | llm-inferred | 썸네일 띠 넷째 칸이 사진 없는 방문 그림(그릇+국자 아이콘)인데 띠가 왼쪽 4칸에서 끝나 오른쪽이 비고, 11건 중 4건만 보인다는 표시가 없어 넷째 칸이 '더 보기'처럼도 읽힌다 | 띠를 폭에 맞춰 늘리거나 마지막 칸을 '+7' 로 바꾼다 | prototype-builder | - |
| VA-015 | home.demo-edited.demo-exit-confirm | both | ux | Major | usability:일관성 · law:야콥의 법칙 | 예시 끝내기 확인 창 버튼이 세로로 쌓이고 위 '계속 보기' · 아래 '끝내기'다. design-rules 13-1(가로 두 칸 같은 너비 · 왼쪽 안전 · 오른쪽 실행 · 세로로 쌓지 않음)과 반대이고 고치기 전(가로)보다 나빠졌다. 버튼 모서리도 둥글어 r1 규칙(Q-059)과 다르다. ConfirmDialog.tsx · app.css(.confirm-dialog__footer row · .confirm-dialog__btn r1)는 맞게 썼지만 캡처에는 SEED 기본 모양(세로 · 둥근 모서리)이 나온다 — 같은 컴포넌트를 쓰는 다른 확인 창도 같을 것으로 보인다 | app.css 의 확인 창 규칙이 SEED 스타일에 지는 원인(선택자 우선순위 · 불러오는 순서 · SEED 의 variant 클래스)을 찾아 고치고, 모든 확인 창을 다시 캡처해 가로 배치 · r1 을 확인한다 | prototype-builder | - |
| VA-016 | home.demo-edited | both | visual | Minor | ui-detail:B | 예시 띠 오른쪽 '예시 끝내고 내 기록 시작' 윤곽 버튼이 띠 높이를 꽉 채워 위 · 아래 테두리가 띠 끝에 닿는다(눈대중 — measure 가 예시 띠를 열지 못함). 버튼이 띠 밖으로 잘린 듯 보인다 | 띠 안쪽 위아래 x2 여백을 지키고 버튼은 눌림 영역만 x12 로 두어 보이는 테두리는 띠 안에 들어오게 한다 | prototype-builder | - |
| VA-017 | home.loading | 360 | visual | Polish | ui-detail:C | 360 에서 1 · 4 · 7행 뼈대만 썸네일과 글 막대 시작이 다른 행보다 조금 왼쪽에 있어 세로 기준선이 들쭉날쭉하다(눈대중). 월 머리 · 타임라인 선 · 점은 여전히 없다(Q-028 partial) | 뼈대 행을 실제 행과 같은 열 폭(날짜 열 고정 폭)으로 그리고 월 머리 · 타임라인 선을 넣는다 | prototype-builder | - |
| VA-018 | home.error | both | visual | Minor | ui-detail:C | 저장 막힘 띠의 '기록 내보내기' 링크가 x=49 에서 시작하고 제목 · 설명 글은 x=61 에서 시작한다(측정: design/05-review/quality-r1/verify/evidence/VA-018--home--error@mobile--audit.json). 아이콘 시작선과도 달라 링크가 어디에도 맞춰지지 않고, 링크 높이 48 때문에 설명과 링크 사이가 크게 벌어진다 | 링크를 설명과 같은 VStack 안에 넣어 글 시작선(아이콘 오른쪽)에 맞추고 위 간격을 x1~x2 로 | prototype-builder | - |
| VA-019 | home.needs-check | both | writing | Minor | ui-detail:I · pyramid-2 | 둘째 행이 '21:10 · 사진 0장'이다. 사진으로 찾은 방문인데 사진이 0장이라 데이터가 틀린 것처럼 읽힌다. 썸네일도 사진 없음 칸이다 | 사진이 없는 방문이면 장수 대신 다른 단서(만든 방법 · 동네)를 보이고, 0장일 때는 장수를 숨긴다. 예시 데이터라면 1장 이상으로 고친다 | prototype-builder · ux-writer | - |
| VA-020 | home.empty | both | writing | Polish | writing:원칙6 | 빈 기록함 본문은 '사진을 올리면…'인데 바로 아래 주 행동은 '사진 고르기'다. 같은 행동을 두 동사로 부른다 | 본문을 '사진을 고르면 먹은 식당과 시간을 알아서 정리해 둬요'로 맞춘다 | ux-writer | 필요 |

## 점수 (두 크기 중 나쁜 쪽)
| 화면.상태 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 | 메모 |
|---|---|---|---|---|---|---|---|
| onboarding.default | 4 | 5 | 4 | 5 | 5 | 5 | 본문 고아 줄 해소(390 한 줄 · 360 두 줄 고르게). 본문 아래~페이지 점 사이 빈 자리는 그대로 큼(눈대중) |
| onboarding.page-2 | 4 | 5 | 4 | 5 | 5 | 5 | 본문이 '먹은 메뉴와 / 방문 수를 한 장으로'로 의미 단위로 꺾임. 빈 자리는 1장과 같음 |
| onboarding.page-3 | 5 | 4 | 4 | 4 | 5 | 5 | 그림 자리 1·2장과 같은 크기·높이, 제목 같은 줄. 360 안심 상자 '보지는 / 않아요' 고아 줄 남음(VA-002 · Q-051 partial) |
| onboarding.permission-denied | 4 | 4 | 4 | 5 | 5 | 5 | 전용 그림(사진이 기록장에 끼워짐) · 보조 버튼 '설정에서 사진 접근 허용하기' 추가. 그림 위 빈 자리가 커 내용이 아래로 처짐(눈대중) |
| login.default | 4 | 3 | 4 | 3 | 4 | 4 | 가치 한 줄(sheet-body) · 준비중 배지 · 약관 밑줄 링크 들어옴. 로고 셋 모두 안 보이고 빈 들여쓰기만 남음(VA-004). 약관 줄 사이가 크게 벌어지고 링크 앞뒤 틈 때문에 '이용약관 과'로 조사가 떨어져 보임(VA-005) |
| login.default.app-soon-login | 4 | 5 | 4 | 3 | 5 | 5 | 설명이 '지금 되는 일'로 바뀌고 고아 줄 없음. 제목↔설명 6 · 설명↔버튼 48 로 규칙(x2 · x4)과 다름(VA-007). 닫기 버튼 모서리가 둥글어 r1 규칙과 다름(Q-059) |
| login.migrate | 4 | 4 | 4 | 4 | 5 | 4 | 옮기지 않을 때 결과 문장 · '이 브라우저에만 두기' 라벨로 바뀜. 그림이 왼쪽 끝 0 에 붙어 글 시작선(16)과 어긋남(VA-008). 설명 balance 가 '옮기지 / 않아도'를 갈라 꺾음(VA-009) |
| login.loading | 3 | 3 | 4 | 3 | 3 | 3 | 시트가 여전히 default 보다 크게 낮고(시트 윗면 390 기준 약 447→667, 눈대중), 보이는 글이 하나도 없음. 핸들이 첫 뼈대 위에 겹침(VA-006) |
| scan.default | 5 | 4 | 4 | 5 | 5 | 5 | 머리 제목 '고른 사진 정리'. 단계 2 '…사진은 한 / 방문으로 묶어요' 여전히 갈림(행 폭 356, 측정: design/05-review/quality-r1/verify/evidence/VA-010--scan--default@mobile--audit.json · 높이 38 = 두 줄) |
| scan.default.app-soon-scan-all | 4 | 4 | 4 | 3 | 5 | 3 | 두 문장 사이 마침표 없음('…쓸 수 있어요 지금은…', VA-011). 닫기 버튼 둥근 모서리 vs 뒤 '사진 고르기' 각진 모서리가 한 화면에 함께 보임(Q-059 not-fixed). 제목↔설명 · 설명↔버튼 간격 VA-007 과 같음 |
| scan.loading | 5 | 5 | 4 | 5 | 5 | 5 | '사진 27/42장' 라벨이 % 곁에 섬. 진행 그림 새로(사진 + 아래 쌓이는 썸네일). 그림 아래~나가기 안내 사이 빈 자리는 여전히 큼(눈대중) |
| scan.done | 4 | 5 | 4 | 4 | 4 | 5 | 완료 전용 그림 · 썸네일 띠 4칸 · '확인 필요 1건은 기록함에서 정할 수 있어요' 추가. 띠가 이번 스캔 결과가 아니라 기록함 전체 최근 4건을 보여 줌(VA-013, 코드 확인). 11건 중 4칸만 보이고 '더 있음' 표시 없음 |
| scan.done-first-saved | 4 | 3 | 3 | 4 | 3 | 4 | '방문 3건' · '식당 3곳'인데 썸네일 4칸 + '확인 필요 1건' — 숫자가 서로 맞지 않음(VA-013). 저장 안내 상자에 '기록 내보내기' 링크 들어옴. 링크 높이 때문에 상자가 위아래로 크게 부풀고 360 에서 두 줄 사이가 크게 벌어짐(VA-012) |
| scan.empty | 4 | 5 | 4 | 4 | 4 | 5 | 빈 결과 전용 그림(빈 액자 + 빈 그릇, 반짝이 없음 · 실선) — 뜻 · 크기 맞음. 가운데 정렬은 다른 scan 상태와 다름(Q-098 later) |
| home.default | 4 | 5 | 4 | 5 | 5 | 5 | 사진 없는 칸(하동관)이 점선 없는 종이 면 + 그릇 아이콘으로 바뀜. 아이콘이 칸에 비해 작음(눈대중) |
| home.default.upload-sheet | 4 | 5 | 4 | 5 | 5 | 5 | 변화 없음. 아래 끝 여백 · 닫기 없음은 later(Q-096 · Q-102) |
| home.needs-check | 4 | 5 | 4 | 5 | 5 | 4 | 행 배지 빠짐 · '20:40 · 사진 1장' 단서 · '방문을 눌러 식당을 정해 주세요'. 둘째 행 '사진 0장'(VA-019) |
| home.demo-edited | 4 | 5 | 4 | 4 | 5 | 5 | 예시 띠의 '예시 끝내고 내 기록 시작' 윤곽 버튼이 띠 위아래 끝에 닿음(VA-016) |
| home.demo-edited.demo-exit-confirm | 3 | 5 | 4 | 3 | 3 | 4 | 문구는 바뀐 내용 · 도착지 · 내 기록 안전을 말함. 버튼이 세로로 쌓이고 안전 행동이 위 · 실행이 아래, 모서리 둥긂 — 13-1 과 반대(VA-015) |
| home.loading | 4 | 5 | 4 | 4 | 5 | 5 | 머리 아이콘 · 하단 '올리기' 바가 로딩 중에도 남음. 뼈대에 월 머리 · 타임라인 선 · 점이 여전히 없고 날짜 자리가 채운 네모. 360 에서 1·4·7행만 썸네일 · 막대 시작이 어긋남(VA-017) |
| home.empty | 5 | 5 | 4 | 5 | 5 | 4 | 전용 그림(사진 → 기록 카드 + 3 도장) · 합계 숨김 · 본문 고르게 · 사진 고르기 안내 한 줄(360 포함). 본문 '사진을 올리면' ↔ 버튼 '사진 고르기'(VA-020) |
| home.error | 4 | 5 | 4 | 4 | 5 | 5 | 경고 아이콘 + 원인 제목 + 할 일 + '기록 내보내기' 링크, 확인 필요 상자 유지. 링크 시작선이 글과 어긋남(VA-018) |

## 새 그림 확인 (graphic)
- onboarding.page-3 `onboarding-page3-picked-photos-scanline.svg` — 액자 크기 · 자리가 1·2장과 같음. 스캔선이 먹색이라 스캔으로 덜 읽히고 접시가 카드 밖으로 나옴 (VA-003)
- onboarding.permission-denied `onboarding-denied-photo-into-book.svg` — 뜻 맞음 (직접 올리면 기록됨)
- scan.loading `scan-loading-photo-scan.svg` — 뜻 맞음, 정지 그림만 봄
- scan.empty `scan-empty-empty-frame-bowl.svg` — 뜻 맞음, 실선 · 반짝이 없음
- scan.done / done-first-saved `scan-done-book-stamped.svg` — 성공 그림, 인주 도장 한 곳
- home.empty `home-empty-photo-to-card-stamp.svg` — 앱의 약속(사진 → 카드 → 도장) 장면, 뜻 맞음
- login.migrate `login-migrate-browser-to-account.svg` (Q-097 later 였으나 들어옴) — 화면 왼쪽 끝 x=0 에 붙음 (VA-008)
- login.default 로고 셋 `logo/login-social-*-mark.svg` — 파일 없음, 화면에 안 보임 (VA-004)
- home.default 사진 없음 칸 — 점선 없음, 아이콘이 칸에 비해 작음(지적 안 함)

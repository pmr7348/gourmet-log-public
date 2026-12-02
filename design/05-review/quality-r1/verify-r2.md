# quality-r1 최종 검수 2라운드 — 1라운드 지적 판정 · 집계
- 검수일 2026-11-08 · 회차 2/3 · 캡처 해시 = 현재 해시 `sha256:de388d80ca473ed69b9236e56bb03355240ff94d052781cd4d251254ea8759a3`
- 근거: 검증자 6묶음 판정 design/05-review/quality-r1/verify-r2/{A,B,R,C,D,F}.json · .md 를 ux-auditor 가 모음. 판정 파일: design/05-review/review.json · fix-list.md
- 묶음 판정이 갈린 것: rv-q04 (A fixed · C partial → partial, 자리가 달라서) · rv-q12 · rv-q13 · rv-q14 (자리별로 묶음이 나눠 판정 → 남은 자리가 있으면 partial/not-fixed) · rv-q19 (B partial · F 코드 fixed → 화면 미확인이라 open) · rv-q03 (A · F partial)
- Major 2건은 ux-auditor 가 캡처를 직접 열어 확인: rv-q61 map--default@mobile · @mobile-min (「북촌」이 말풍선에 덮여 「촌」만 보임) · rv-q62 register-confirm--find-place-empty@mobile · @mobile-min (「검색어 지우기」 회색 면 — 코드 variant=neutralWeak · design-rules 7 위반 · 측정 design/04-build/evidence/rv-q62--register-confirm--find-place-empty@mobile--audit.json 대비 1.11:1)

## 1. 1라운드 지적 60건 — 2라운드 판정
집계: **fixed 32 · partial 12 · not-fixed 1 · not-fixed(알려진 다음 묶음) 1 · 범위 밖 Polish 14 · regressed 0**
- 1라운드 Major 11건: 고쳐짐 9 (rv-q01 · q02 · q05 · q06 · q07 · q08 · q09 · q10 · q11) · 일부 2 (rv-q03 · q04 — 핵심이 풀려 Minor 로 내림)
- 회귀로 판정한 1라운드 지적은 없다. 다만 rv-q34 수정이 새 Major rv-q61 을, rv-q09 수정이 rv-q77 을, rv-q24 수정이 rv-q66 을 만들었다 (새 지적으로 셈)

| id | 화면.상태 | 심각도 | 묶음 판정 | 2라운드 판정 | status | 뿌리 | 남은 것 · 메모 |
|---|---|---|---|---|---|---|---|
| rv-q01 | visit-detail.default.delete-confirm | Major | A·B·C·F fixed | **fixed** | resolved | - | 모든 확인 창 가로 두 칸 · 같은 y · 같은 폭 (측정 V2B-rvq01 · V2C-rvq01 · V2A-demo-exit) |
| rv-q02 | visit-detail.unmatched.keep-without-place-toast | Major | B·F fixed | **fixed** | resolved | - | 토스트 아래 끝과 하단 바 윗면 사이 틈 12 · 겹침 0 (측정 V2B-rvq02) |
| rv-q03 | scan.done-first-saved | Major → Minor | A partial · F partial | **partial** | open | - | scan.done 은 방문 11건에 썸네일 4칸만 보이고 나머지 수 「+7」이 없어 띠가 결과 전부처럼 읽힐 수 있다. 문구 키(screens.scan.done.thumb-more · done-first-saved.thumb-more)가 없어 코드가 반송 대기 (build-log) |
| rv-q04 | settings.default.app-soon-notification | Major → Minor | A fixed (scan 자리) · C partial (settings 자리) | **partial** | open | R1 | settings.default.app-soon-notification 360 에서 설명이 세 줄로 「…쓸 수 / 있어요」 — 셋째 줄에 한 낱말. 측정 design/05-review/quality-r1/verify-r2/evidence/V2C-rvq04--settings--default--app-soon-notification@mobile-min--audit.json (설명 높이 57) |
| rv-q05 | receipt.result-for-visit.replace-confirm | Major | R·F fixed | **fixed** | resolved | - | 계약 문장과 문구 차이는 rv-q71 |
| rv-q06 | login.default | Major | A fixed | **fixed** | resolved | - | 세 버튼 같은 모양 · 글자 가운데. 로고 파일은 알려진 다음 묶음(사용자가 넣은 뒤 다시 캡처) |
| rv-q07 | map.default | Major | D fixed | **fixed** | resolved | - | 지도 판 아래 끝 ≥ 칸 아래 끝 (측정 V2D-map) |
| rv-q08 | visit-detail.default.more-sheet | Major | B·F fixed | **fixed** | resolved | - | F5/07 시트가 열리면 토스트 사라짐 |
| rv-q09 | register-confirm.default | Major | R·F fixed | **fixed** | resolved | - | 부작용(바꾸기 목록 맨 위가 지금 식당)은 rv-q77 |
| rv-q10 | place-detail.default.share-card | Major | C fixed | **fixed** | resolved | - | 닫기 × · 사진 고르기 연결 |
| rv-q11 | map.default | Major | D fixed (코드) | **fixed** | resolved | - | 세 갈래 처리 있음. 화면 확인은 계약 등록 뒤(rv-q76) · 거부 창 고리는 rv-q75 |
| rv-q12 | scan.default | Minor | A · B · D not-fixed | **not-fixed** | open | R1 | scan.default 단계 2 「…한 / 방문으로 묶어요」(390·360, 측정 design/05-review/quality-r1/verify-r2/evidence/V2A-scan-steps--scan--default@mobile--audit.json) · onboarding.page-3 360 「보지는 / 않아요」 · visit-detail.auto-decided 360 「정했어요」 홀로… |
| rv-q13 | visit-detail.first-saved | Minor | A partial · B partial | **partial** | open | R3 | ① visit-detail.first-saved · unmatched-first-saved 본문이 제목 폭 268 중 149.8 만 써서 「…이 브라우저에만 / 저장돼요」 꺾임 (측정 design/05-review/quality-r1/verify-r2/evidence/V2B-rvq13--visit-detail--first-saved@mobile--audit.json) ② home.error … |
| rv-q14 | login.loading | Minor | A partial · B not-fixed | **partial** | open | R4 | login.loading 은 고쳐짐. home.loading 은 월 머리 · 타임라인 선 · 점 없음 · 360 행 시작선 어긋남(눈대중), visit-detail.loading 은 평가 줄 · 메뉴 머리 · 하단 바 자리가 없음 |
| rv-q15 | login.default.app-soon-login | Minor | A partial | **partial** | open | R2 | 제목↔설명 8(x2)은 고쳐짐. 설명↔버튼 48 → 32 로 줄었지만 13-1 · 13-3 의 x4(16)의 두 배 (측정 design/05-review/quality-r1/verify-r2/evidence/V2A-appsoon--login--default--app-soon-login@mobile--audit.json · @mobile-min). 예시 끝내기 창도 32 — Header 아래 … |
| rv-q16 | visit-detail.first-saved | Minor | B·F fixed | **fixed** | resolved | - | 식당 없는 첫 기록 제목은 rv-q67 |
| rv-q17 | visit-detail.default.more-sheet | Minor | B fixed | **fixed** | resolved | - |  |
| rv-q18 | visit-detail.default.delete-confirm | Minor | B·F fixed | **fixed** | resolved | - |  |
| rv-q19 | visit-detail.unmatched.keep-without-place-toast | Minor | B partial · F fixed(코드) | **partial** | open | R7 | 코드는 reload 뒤 토스트로 순서를 바꿨으나(Reader.tsx:70-81), ?state=unmatched 시나리오가 늘 미정 방문을 돌려줘(scenarios.ts:62) 캡처 · F5-g 모두 토스트 뒤에 「확인 필요」 · 「장소를 못 찾음」이 그대로다. 화면으로 고쳐졌다고 확인할 수 없다 — 캡처 시나리오 몫 |
| rv-q20 | visit-detail.editing | Minor | B fixed | **fixed** | resolved | - |  |
| rv-q21 | visit-detail.editing | Minor | B partial | **partial** | open | - | 굵기 400 은 고쳐짐. 자리는 그대로 라벨 「메뉴 이름」 바로 옆(x101.6, 카드 오른쪽 끝 373) — Field.Header 안 HStack 이 전폭으로 늘지 않음 (측정 design/05-review/quality-r1/verify-r2/evidence/V2B-rvq21--visit-detail--editing@mobile--audit.json) |
| rv-q22 | receipt.result | Minor | R·F fixed | **fixed** | resolved | - |  |
| rv-q23 | receipt.result | Minor | R·F fixed | **fixed** | resolved | - |  |
| rv-q24 | receipt.result.visit-picker | Minor | B·R·F fixed | **fixed** | resolved | - | unmatched-kept 자리 문제는 rv-q66 |
| rv-q25 | receipt.result.visit-picker | Minor | R·F fixed | **fixed** | resolved | - |  |
| rv-q26 | register-confirm.find-place-empty | Minor | R partial · F partial | **partial** | open | R8 | 진입 조건(방문 id 진입이면 숨김)은 고쳐짐. 남은 것: ① 안내 자리가 find-place 는 검색칸 바로 아래, find-place-empty 는 맨 아래 버튼 바로 위로 다르다 ② 문구 「나가면 식당을 정하지 못한 방문으로 남아요」가 이 화면의 ‹(goBack — 후보 목록으로 한 단계, 방문을 만들지 않음 · pc-43)과 맞지 않는다 (V2R-002 를 합침) |
| rv-q27 | receipt.error | Minor | R·F fixed | **fixed** | resolved | - |  |
| rv-q28 | receipt.loading | Minor | R partial | **partial** | open | R6 | 「그만두기」 · 고른 사진은 보임. 남은 것: 크게 보기 창(ThumbZoom · thumb-zoom-dialog)이 screens.json overlays 에 없어 캡처 · 검수 범위 밖이다. 코드상 창 제목이 동작 이름(「영수증 사진 크게 보기」), 썸네일에 누를 수 있다는 표시가 없고, 읽는 중에 열면 결과로 바뀔 때 창이 사라진다 (V2R-003 을 합침). 시나리오 사진 문제는 rv… |
| rv-q29 | search.default | Minor | C fixed | **fixed** | resolved | - | 칩 크기 문제는 rv-q73 |
| rv-q30 | settings.default.delete-all-confirm | Minor | C fixed | **fixed** | resolved | - |  |
| rv-q31 | settings.default | Minor | C fixed | **fixed** | resolved | - |  |
| rv-q32 | policy-document.default | Minor | C not-fixed | **not-fixed — 알려진 다음 묶음** | open | - | [회사명] · [시행일] 자리 표시 그대로 |
| rv-q33 | map.default.pin-sheet | Minor | D·F fixed | **fixed** | resolved | - |  |
| rv-q34 | map.default | Minor | D partial | **partial** | open | R5 | 라벨 halo · 삼청수제비 핀 이동은 고쳐짐. 남은 것: 「삼청동 들기름막국수」 핀이 종로 길 위에 있어 「삼청동」 라벨과 멂 · 「북촌」 라벨 위로 블록 윤곽선(map.loading, 눈대중) · 광화문·삼청동·명동이 흰 블록 안(눈대중). 핀 이동으로 생긴 말풍선 겹침은 rv-q61(Major) |
| rv-q35 | revisit-notification.rated | Minor | D fixed | **fixed** | resolved | - |  |
| rv-q36 | nearby.empty | Minor | D partial | **partial** | open | - | 위계 · 하단 버튼 자리는 고쳐짐(측정 V2D-nearby-empty). 안내는 가운데(x64.8, 390)인데 소제목은 왼쪽(x17) — 코드는 textAlign:center 지만 글자 상자가 내용 폭이라 왼쪽에 붙음 (측정 design/05-review/quality-r1/verify-r2/evidence/V2D-nearby-empty--nearby--empty@mobile--audit.… |
| rv-q37 | nearby.default | Minor | D fixed | **fixed** | resolved | - |  |
| rv-q38 | register-confirm.find-place | Minor | R·F fixed | **fixed** | resolved | - |  |
| rv-q39 | visit-detail.unmatched | Minor | B·F fixed | **fixed** | resolved | - |  |
| rv-q40 | visit-detail.editing-no-menu | Minor | B·F fixed | **fixed** | resolved | - | 새 확인 창 검증 순서는 rv-q68 |
| rv-q41 | home.demo-edited.demo-exit-confirm | Minor | A·F fixed | **fixed** | resolved | - |  |
| rv-q42 | onboarding.default | Minor | A·F fixed | **fixed** | resolved | - |  |
| rv-q43 | home.demo-edited | Minor | A fixed | **fixed** | resolved | - |  |
| rv-q44 | home.needs-check | Minor | A·F fixed | **fixed** | resolved | - |  |
| rv-q45 | login.migrate | Minor | A fixed | **fixed** | resolved | - |  |
| rv-q46 | onboarding.page-3 | Minor | A partial | **partial** | open | - | 스캔선은 고쳐짐. 왼쪽 접시 · 오른쪽 그릇이 가운데 카드 뒤에서 끊기는 것은 그대로(눈대중) |
| rv-q47 | home.empty | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q48 | visit-detail.default.place-changed-toast | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q49 | visit-detail.unmatched-kept | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q50 | search.results | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q51 | place-detail.default | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q52 | policy-document.default | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q53 | map.error | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q54 | map.empty | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q55 | nearby.empty | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q56 | visit-detail.editing-invalid | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q57 | receipt.result-for-visit.receipt-attached-toast | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q58 | receipt.result-row-edit | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q59 | register-confirm.empty | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |
| rv-q60 | receipt.error | Minor · Polish | 범위 밖(Polish) — 판정 안 함 | **범위 밖 (Polish)** | open | - |  |

## 2. 새 지적 19건 (Major 2 · Minor 17)
합친 것: V2R-002 → rv-q26 · V2R-003 → rv-q28 (앞 지적의 남은 부분과 같은 내용)

| id | 출처 | 화면.상태 | 심각도 | 뿌리 | 담당 | 설계 파일 | 지적 |
|---|---|---|---|---|---|---|---|
| rv-q61 | V2D-001 | map.default | Major (회귀) | R5 | prototype-builder | 아니오 | 「삼청동 들기…」 상호 말풍선이 동네 라벨 「북촌」을 덮어 「촌」 한 글자만 말풍선 오른쪽에 삐져나온다 — 「삼청동 들기… 촌」처럼 읽힌다. 같은 말풍선이 바로 위 2회 핀 원과도 겹친다. ux-auditor 가 map--default@mobile.png · @mobile-min.png… |
| rv-q62 | V2F-002 | register-confirm.find-place-empty | Major | R8 | prototype-builder | 아니오 | 단독 주 행동(screens.json primaryAction single · clear-query)이 회색 면 neutralWeak 버튼이라 종이 바탕과 거의 구분되지 않는다. 같은 일을 하는 search.empty 는 먹색 채운 버튼. design-rules 7 「단독 주 행동 버튼… |
| rv-q63 | V2A-001 | login.default | Minor | R1 | prototype-builder | 아니오 | 「…동의한 것으로 / 봅니다」 — 둘째 줄에 한 낱말만 남는다 (360 은 괜찮음). terms-note 가 inline span 이라 balance 가 먹지 않는 것으로 보임. 측정: design/05-review/quality-r1/verify-r2/evidence/V2A-login… |
| rv-q64 | V2B-002 | visit-detail.editing-no-menu | Minor | R1 | prototype-builder | 아니오 | 「메뉴가 없어요. 메뉴를 / 더하거나 합계만 적어도 돼요」 — 둘째 문장 가운데서 꺾인다 (390 은 한 줄) |
| rv-q65 | V2C-001 | settings.default.delete-all-confirm | Minor | R1 | prototype-builder | 아니오 | rv-q12 의 두 문장 처리가 준비중 창에만 걸리고 다른 두 문장 안내에는 안 걸린다: 「…이 브라우저에서 / 지워져요.」 · 「…없어요. 이미지로 / 저장한 뒤」 · 「브라우저 / 데이터를」 (캡처 직접 확인, 수치 없음) |
| rv-q66 | V2B-001 | visit-detail.unmatched-kept | Minor | - | prototype-builder | 아니오 | 이 상태에서만 「영수증 추가」가 메뉴 머리 오른쪽 작은 버튼이 아니라 전폭 회색 면 버튼이다. 면 버튼이 윤곽 「식당 정하기」보다 무거워 눈이 먼저 간다 (눈대중 — 미측정) |
| rv-q67 | V2B-003 | visit-detail.unmatched-first-saved | Minor | - | ux-writer | 예 | first-saved 에는 「첫 방문을 남겼어요」 제목이 있는데 식당 없는 첫 기록에는 제목이 없다 — content.json 에 visit-detail.unmatched-first-saved.first-save-title 키가 없다(코드는 키가 있으면 보여 줌) |
| rv-q68 | V2B-004 | visit-detail.editing-no-menu.total-mismatch-confirm | Minor | R6 | structure-builder · prototype-builder | 예 | 계약의 여는 조작(빈 줄을 더하고 저장)에서 「메뉴 합은 0원」 비교 창이 이름 검증보다 먼저 뜨고, 고른 뒤 다시 이름 오류를 만난다 |
| rv-q69 | V2R-001 | receipt.result | Minor | R7 | prototype-builder | 아니오 | 캡처 시나리오가 영수증 자리에 수제비 음식 사진(UPLOAD.photo, src/mocks/scenarios.ts 79~86줄)을 넣어 「영수증을 읽고 있어요」가 음식 사진 위에 뜨고, 결과 썸네일(수제비)과 표(물냉면 · 편육 · 만두)가 어긋난다 |
| rv-q70 | V2R-004 | receipt.loading | Minor | R6 | structure-builder | 예 | 화면에는 「그만두기」가 생겼는데 screens.json receipt.loading 의 primaryAction reason 은 「누를 행동이 없음」 그대로다 (scan.loading 은 보조 나가기를 적어 둠) |
| rv-q71 | V2R-005 | receipt.result.visit-picker | Minor | R6 | structure-builder | 예 | screens.json receipt purpose · flows.md F3 은 「새 방문으로 남기기」 · 「영수증 내용으로 바꾸기」 · 「기존 메뉴에 더하기」, 화면 · content.json 은 「새 방문 만들기」 · 「메뉴 바꾸기」 · 「메뉴에 더하기」. 사용자에게 보이는 결함은 … |
| rv-q72 | V2C-002 | place-detail.default.share-card | Minor | - | prototype-builder (로고 파일이면 그래픽) | 아니오 | 로고 배지 안에서 글자 뒤 오른쪽 빈 곳이 왼쪽 여백보다 넓다(눈대중). lockup SVG 를 img 로 넣어 글자가 대체 글꼴로 좁게 그려지는 것으로 보임. 측정: design/05-review/quality-r1/verify-r2/evidence/V2C-002--place-deta… |
| rv-q73 | V2C-003 | search.default | Minor | - | prototype-builder | 아니오 | 칩 글자 칸 높이 48 + × 칸 48×48 이라 칩이 크고, 360 에서 칩 셋이 두 줄로 넘어가 「최근 기록」을 밀어낸다. 측정: design/05-review/quality-r1/verify-r2/evidence/V2C-rvq29--search--default@mobile--aud… |
| rv-q74 | V2D-002 | nearby.default | Minor | R5 | prototype-builder | 아니오 | 근처 목록은 을지면옥 210m · 들기름막국수 720m 인데 지도에서는 을지면옥이 을지로, 들기름막국수가 삼청동 쪽이라 두 화면의 가까운 순서가 반대다 (거리 목업 고정 · 핀만 이동) |
| rv-q75 | V2D-003 | map.default | Minor | - | prototype-builder · ux-writer | 예 | 「위치 허용하기」가 locate() 를 다시 불러(src/screens/map/index.tsx 193~196줄) 브라우저에서 거부해 둔 상태면 같은 창이 다시 뜨는 고리가 된다 |
| rv-q76 | V2D-004 | map.default | Minor | R6 | structure-builder · prototype-builder | 예 | rv-q11 로 생긴 겹침 화면 셋이 screens.json · routes.json 의 map.default overlays 에 없어 캡처 · measure · 검수에서 빠졌다 |
| rv-q77 | V2F-001 | register-confirm.default | Minor | - | prototype-builder · structure-builder | 예 | rv-q09 수정 부작용 — 바꾸기 목록 맨 위 「가장 가까워요」가 지금 식당 자신인데 표시가 없고, 고르면 바뀐 것이 없는데 「식당을 바꿨어요」 + 되돌리기가 뜬다. 바꾸기 진입 머리도 「식당 정하기」 |
| rv-q78 | V2F-003 | login.migrate | Minor | R7 | prototype-builder | 아니오 | 시트는 「방문 11건」인데 옮긴 뒤 기록함은 「전체 13건」 — 숫자가 코드에 고정(src/screens/login/index.tsx 52줄 useState(11)). 웹에서는 로그인이 준비중이라 닿지 않는 화면 |
| rv-q79 | F 관찰 「첫 방문인데 3번째 방문」 | visit-detail.default | Minor | R7 | prototype-builder | 아니오 | 새 삼청수제비 방문에 「3번째 방문」 · 후보 「2번 방문」, 빈 기록함에서 출발했는데 후보 「2번 방문」 · 정리 뒤 「전체 14건」, 「2건」 → 다음 화면 1건. ?state= 고정 응답과 예시 데이터가 섞여 생기는 캡처 데이터 한계로 실제 사용자 버그는 아니지만, 흐름 캡처로 숫… |

## 3. 집계
- 미해결 (판정에 셈): Critical 0 · Major 2 · Minor 30
- 따로 셈: Polish 14 (polish: true) · 알려진 다음 묶음 1 (rv-q32)
- 점수 (97칸 중 가장 낮은 값 / 평균): hierarchy 3 / 4.69 · readability 3 / 4.75 · density 4 / 4.71 · consistency 3 / 4.75 · usability 4 / 4.78 · writing 4 / 4.87
- 최저 칸: 위계 · 일관성 3 = register-confirm.find-place-empty (rv-q62 확인으로 4 → 3) · 가독성 3 = map.default (rv-q61)
- 판정: **FAIL** — 미해결 Major 2 · 3점 차원 3개 (위계 · 가독성 · 일관성)

## 4. 뿌리 묶음
- R1 줄바꿈 — 360·390 에서 낱말·구 가운데 꺾임 · 한 낱말 줄: rv-q04 · rv-q12 · rv-q63 · rv-q64 · rv-q65
- R2 확인 창 · 안내 창 설명↔버튼 간격: rv-q15
- R3 안내 상자 안 링크 · 본문 정렬과 폭: rv-q13
- R4 불러오는 중 뼈대가 실제 화면 구조와 다름: rv-q14
- R5 정적 지도 핀 · 라벨 · 거리 목업이 서로 맞지 않음: rv-q34 · rv-q61 · rv-q74
- R6 계약(screens.json · flows.md)과 화면이 어긋남 — 계약 밖 겹침 화면 · 계약 문장: rv-q28 · rv-q68 · rv-q70 · rv-q71 · rv-q76
- R7 캡처 시나리오 · 목 데이터 한계로 화면 확인이 안 되거나 숫자가 앞뒤 안 맞음: rv-q19 · rv-q69 · rv-q78 · rv-q79
- R8 식당 찾기(find-place) 나가기 안내 · 주 행동: rv-q26 · rv-q62

## 5. 새 지적으로 올리지 않은 것 (알려진 다음 묶음 · decisions.md)
- 로그인 「앱 출시」 문구 정정 (login-note · 로그인 안내 창 · 설정 계정 줄)
- 저장 불가 문구와 「지금 내보내기」 동작 (home.error · visit-detail.save-blocked)
- 소셜 로고 파일 (사용자가 넣은 뒤 다시 캡처)
- 처리방침 · 약관 자리 표시 (rv-q32, 출시 체크리스트)

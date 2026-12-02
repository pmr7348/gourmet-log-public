# quality-r2 최종 검수 2라운드 — 검증 3 · 묶음 F: UX 흐름
- 검수일 2026-11-12 · 대상 design/04-build/flow-strips-r3/ (66 시나리오 × 390 · 360, blocked 0) · 기계용 판 `F.json`
- 연 화면: 390 은 264 단계 전부, 360 은 바뀐 흐름과 토스트 · 시트 · 확인 창 단계. 프로브(Playwright 실제 클릭, 개발 서버 5279): 평가 저장 실패 · 알림 평가 실패 · 지금 식당 찾기 · 메뉴 없는 방문 저장 · 읽기 실패에서 사진 고르기 · 로그인 열고 닫기 · 크게 보기 창 · 핀 시트 · 식당 상세 최대 스크롤
- 점수는 매기지 않는다. 수치(크기 · 색)는 적지 않았다

## 1. 지적 판정 (fixed 23 · partial 3 · not-fixed 1 · regressed 0)
| id | 판정 | 근거 |
|---|---|---|
| rv-r2-01 | **fixed** | F5-5b · F5-future 두 크기 시트 제목 · 확인 · 닫기 정상, 시트가 화면 안. captures editing-no-menu · editing-invalid 날짜 · 시각 시트 4장도 키 글자 없음 |
| rv-r2-05 | **fixed** | F3-zoom(reduced) 두 크기 창이 가운데 · 어둠 전체. 프로브(일반 · reduced × result · result-for-visit · result-row-edit × 두 크기): 창 가운데와 닫기 버튼 자리에서 창이 맨 위 |
| rv-r2-06 | **fixed** | receipt.error 에 [사진에서 고르기 ／ 다시 찍기] 한 줄 + 「영수증 없이 기록함으로」. 프로브: 「사진에서 고르기」 → 파일 창 → 읽는 중(?step=read) 두 크기 |
| rv-r2-07 | **fixed** | 오늘 + 지금 이후 시각 → 시트 안내 줄 · 확인 뒤 시각 칸 오류 · 저장 막힘(두 크기). 안내 문구가 동작과 어긋나는 점은 V6F-003 |
| rv-r2-08 | **fixed** | 시계 00:10 KST 에서 오늘(11월 9일)이 날짜 시트에서 골라지고 날짜 오류 없이 시각 검사만 걸림 |
| rv-r2-09 | **fixed** | 프로브(두 크기): 핀 1 → 핀 3 시트 교체, 지도 빈 곳 누르면 시트 닫힘 |
| rv-r2-10 | **fixed** | F9-login · F9-migrate 의 로그인 칸이 화면 크기(시트 아래 빈 면 없음) |
| rv-r2-13 | **fixed** | 식당 없이 두기 토스트가 두 크기 모두 바 바로 위 같은 자리 |
| rv-r2-14 | **fixed** | 메뉴 더하기 끝 위치가 하단 바 위(새 줄 카드 전체 보임). 움직임은 V6M-004 |
| rv-r2-16 | **fixed** | F5-rate-fail 끝 프레임은 원래 값과 같아 판별 불가 → 프로브: 「보통」 누름 60ms 에 보통 선택(낙관적) → PATCH 500 → 「좋음」으로 되돌아감 + 「저장하지 못했어요. 다시 시도해 주세요」, 새로고침 뒤에도 좋음(두 크기). 알림 평가: 누름 즉시 「좋음 평가를 남겼어요」 → 실패 → 평가 버튼 셋 + 토스트 |
| rv-r2-17 | **fixed** | 확인 필요 머리 「2건」 · 「전체 보기 ›」 구분, 이중선 높이 같음(흐름 F6-b 에서 봄) |
| rv-r2-18 | **fixed** | 내보내기 토스트가 첫 줄 문장 · 둘째 줄 파일 이름으로 고정(F12-a · F8-blocked · F9) |
| rv-r2-27 | **not-fixed** | (흐름 360 에서 본 것만) auto-decided 「사진 찍은 곳에서 가장 / 가까운 식당으로…」, unmatched 「올린 / 시각으로 적었어요」 그대로. build-log 남은 것 |
| rv-r2-28 | **partial** | F3 · F3-b · F3-attach-toast 는 붙인 줄 · 합계가 토스트 위(두 크기). F3-picker(새 방문으로 붙임 — 하단 바가 세 행동이라 높음)는 두 크기 모두 합계 줄이 토스트에 반쯤 가림. 일반 모션(motion-r2c nav-receipt-to-visit)은 토스트가 선 뒤 약 120ms 지나 스크롤하고 끝 프레임에서 합계 줄이 반쯤 가림 |
| rv-r2-32 | **fixed** | 기록함 길 row-edit 안내 「다 고쳤으면 아래 버튼을 눌러 주세요」 — 버튼 이름을 부르지 않음 |
| rv-r2-33 | **fixed** | F2-a 위치 없음 → 거리 없이 자주 간 곳 순, F2-a2 근처 0곳 → 1.7km~ 거리순 · 표시 없음 |
| rv-r2-34 | **fixed** | 자동 결정 · 더 보기 바꾸기 길 목록이 50m 밖 후보를 거리와 함께 보이고 「가장 가까워요」 없음 · 맨 아래 「이름으로 찾기」. 다만 이어서 연 찾기 목록에는 표시가 붙음(V6F-001) |
| rv-r2-35 | **fixed** | change-no-others 에 「한 곳을 누르면…」 없음(최종 캡처) |
| rv-r2-38 | **fixed** | nearby.empty 머리 「가장 가까운 가본 식당」 왼쪽 선 |
| rv-r2-41 | **fixed** | 검색 식당 결과 행 구분선이 본문 여백 안 |
| rv-r2-43 | **partial** | 날짜 · 시각 시트(F5-5b) · 미래 시각(F5-future) · 먼 후보(F5-far) · 저장 실패(F5-rate-fail)가 더해졌고 F8-b · F8-c 는 규칙을 봄. F5-e2 는 여전히 첫 후보(다른 식당)를 눌러 「같은 식당 = 바뀜 없음」을 못 보고, F5-f 끝 화면은 시나리오 GET 이 고정 예시라 저장한 줄을 못 보여 줌, F5-5b 는 값을 바꾸지 않음 |
| V5F-001 | **fixed** | = rv-r2-06 |
| V5F-002 | **fixed** | = rv-r2-05 (reduced 쌓임 순서 포함) |
| V5F-003 | **fixed** | = rv-r2-32 |
| V5F-004 | **fixed** | = rv-r2-33 |
| V5F-005 | **fixed** | = rv-r2-34 (화면을 계약에 맞춤 — 먼 후보 목록) |
| V5F-006 | **partial** | = rv-r2-43 |

## 2. 흐름 판정 (66 시나리오: pass 57 · issue 7 · gap 2)
| 시나리오 | 판정 | 메모 |
|---|---|---|
| F3-picker | issue | 새 방문으로 붙이면 토스트가 합계 줄을 덮음 — 두 크기 (rv-r2-28 partial) |
| F5 | issue | 고치기 저장 토스트가 메뉴 표 둘째 줄을 덮음(V6F-005). 나머지 순서 · 지우기 · 되돌리기 정상 |
| F5-b | issue | 이름 비우기 → 오류 → 고치자마자 사라짐 → 저장. 저장 토스트가 둘째 줄 덮음(V6F-005) |
| F5-e2 | gap | 시나리오가 첫 후보(하동관)를 눌러 실제로 식당이 바뀜 — 확인하려던 「지금 식당을 고르면 바뀜 없음」을 못 봄. 프로브: 찾기 목록에서 지금 식당이 검색으로도 빠져 이 길이 없음(V6F-002) |
| F5-edit-toast | issue | 저장 토스트 → 되돌리기 제자리. 토스트가 편육 줄을 덮음(V6F-005) |
| F5-f | gap | 합계 어긋남 창 → 원래 합계 유지 → 토스트. 끝 화면에 더한 「냉면」 줄이 없는데 시나리오 GET 이 고정 예시(v2)를 돌려주기 때문 — 프로브(시나리오 없이 v2)는 줄 · 합계 저장 정상 |
| F5-far | issue | 바꾸기 목록은 「가장 가까워요」 없음인데 이어서 연 찾기 목록에는 239m 삼청수제비에 「가장 가까워요」(V6F-001) |
| F5-future | issue | 시계 2026-11-09 00:10 KST: 오늘(11월 9일) 고르기 가능 · 시트 안내 · 12:20 확인 → 시각 칸 오류 · 저장 막힘(rv-r2-07 · 08). 안내 문구와 동작 어긋남(V6F-003), 오류 문구가 좁은 칸에서 세 줄(V6F-004) |
| F8-c | issue | 단가 13000 저장 → 반영 확인(앞 라운드 gap 해소). 저장 토스트가 둘째 줄 덮음(V6F-005) |
- 나머지는 pass. 막다른 길 없음 · 이력 규칙 위반 없음 · 되돌리기 도착 모두 맞음
- F5-rate-fail 은 시나리오가 이미 고른 「좋음」을 다시 눌러(해제 시도) 끝 프레임이 원래 값과 같다. 프로브로 「보통」을 눌러 즉시 바뀌었다가 실패 뒤 「좋음」으로 돌아오고 토스트가 서는 것을 두 크기에서 확인했다

## 3. 새 이슈 (Critical 0 · Major 0 · Minor 6, 회귀 0)
| id | 대상 · 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 · 설계 변경 |
|---|---|---|---|---|---|---|
| V6F-001 | register-confirm.find-place (바꾸기 길) · flow F5-far #4 · flow F5-e 바꾸기 → 이름으로 찾기 (both) | Minor | prd · usability:일반화 가능성 · usability:정확성 | 바꾸기 길 목록(F5-far #2 · F5-e #3)은 50m 안 후보가 없어 「가장 가까워요」를 붙이지 않는데, 맨 아래 「이름으로 찾기」로 연 찾기 목록은 같은 후보(239m 삼청수제비 · v1 에서는 269m 하동관) 맨 위에 「가장 가까워요」를 붙인다. 바로 앞 화면과 표시가 엇갈리고, 계약(rv-r2-34 · pc-62 「50m 안 후보가 없으면 붙이지 않는다」)과 다르다. 코드: register-confirm/index.tsx 찾기 목록의 nearest 조건에 거리 한도(NEAR_RADIUS)가 없음. 증거: design/04-build/flow-strips-r3/F5-far/04-register-confirm--find-place.png · @mobile-min · 프로브(v1 바꾸기 → 이름으로 찾기) 같은 결과 | 찾기 목록의 「가장 가까워요」도 바꾸기 목록과 같은 조건(50m 안 후보 중 가장 가까운 곳)으로 붙인다 | prototype-builder · 없음 |
| V6F-002 | register-confirm.find-place (바꾸기 길) · flow F5-e2 (both) | Minor | prd · usability:정확성 · usability:예측가능성 | 바꾸기 길의 찾기 목록에서 지금 식당을 검색어로 찾아도 나오지 않는다 — 을지면옥 방문에서 「을지」를 넣으면 「‘을지’로 찾은 식당이 없어요」라고 한다(있는 식당을 없다고 말함). 계약(screens.json register-confirm · flows F5-e 「다른 식당 찾기 결과에서 지금 식당을 고르면 바꾸지 않고 토스트도 없이 방문 상세로 돌아간다」)이 정한 길이 사라졌고, F5-e2 시나리오도 이 규칙을 확인할 수 없다. 증거: design/05-review/quality-r2/verify2/evidence/V6F-same-place--search@mobile.png · @mobile-min.png | 검색어가 있을 때는 지금 식당도 결과에 두고(지금 식당 표시 · 고르면 바뀜 없이 돌아감), 빈 검색어 목록에서만 뺀다. 계약을 바꾸려면 structure-builder 가 문장을 고치고 빈 결과 문구를 「지금 식당 말고 다른 식당」 취지로 맞춘다 | prototype-builder (계약을 바꾸면 structure-builder · ux-writer) · 없음 |
| V6F-003 | visit-detail.editing.time-sheet · flow F5-future #6 · #7 (both) | Minor | writing:원칙8 · usability:사전방지성 · usability:예측가능성 | 오늘을 고르고 시각 시트를 열면 「오늘은 지금 시각까지만 고를 수 있어요」라고 하지만, 휠은 지금 이후 시각도 그대로 고르게 두고 「확인」도 받는다. 시트가 닫힌 뒤에야 시각 칸에 「지금보다 늦은 시각은 넣을 수 없어요」가 뜬다 — 안내는 「못 고른다」인데 실제로는 「고르면 오류」다. 증거: design/04-build/flow-strips-r3/F5-future/06-visit-detail--time-sheet-future-note.png · 07-visit-detail--time-error.png (두 크기) | 휠에서 지금 이후 시각을 흐리게 막거나(사전 방지), 막지 않을 거면 문구를 동작에 맞춘다(예: 「오늘은 지금보다 늦은 시각을 넣을 수 없어요」). 문구를 바꾸면 ux-writer | prototype-builder · ux-writer · 있음 |
| V6F-004 | visit-detail.editing-invalid 시각 칸 오류 · flow F5-future #7 · #8 (both) | Minor | ui-detail:G · usability:이해가능성 | 시각 칸 오류 「지금보다 늦은 시각은 넣을 수 없어요」가 좁은 시각 칸 폭에 맞춰 「지금보다 늦은 / 시각은 넣을 수 / 없어요」 세 줄로 꺾이고 「넣을 수 / 없어요」 구가 갈라진다. 이 때문에 메뉴 구역이 오류 줄 수만큼 아래로 밀린다. 390 · 360 같음. 증거: design/04-build/flow-strips-r3/F5-future/07-visit-detail--time-error.png · @mobile-min.png | 날짜 · 시각 오류는 두 칸 아래 전폭 한 줄로 내리거나(날짜 오류와 같은 자리), 구 단위로 묶어 두 줄 안에 끝낸다 | prototype-builder · 없음 |
| V6F-005 | visit-detail.default 고친 내용 저장 토스트 · flow F5 #6 · F5-b #5 · F5-edit-toast #3 · F8-c #3 (both) | Minor | usability:변화제시성 · usability:일반화 가능성 | 고치기를 저장하고 방문 상세로 돌아오면 「고친 내용을 저장했어요」 토스트가 메뉴 표 둘째 줄(편육) 위에 선다. 둘째 줄을 고친 사람은 바뀐 값을 토스트가 내려갈 때까지 못 본다. 영수증 붙이기 토스트에는 붙인 줄이 보이게 스크롤하는 처리(rv-r2-28 keepVisible)가 들어갔지만 저장 토스트에는 없다(6-11 ⑦). 두 크기 같음. 증거: design/04-build/flow-strips-r3/F5-b/05-visit-detail--after-save-toast.png · F5-edit-toast/03-visit-detail--saved-toast.png · F8-c/03-visit-detail--after-save.png | 저장 토스트에도 같은 keepVisible(메뉴 표 아랫면을 토스트 위로)을 건다 | prototype-builder · 없음 |
| V6F-006 | run-flows.mjs F5-e2 · F5-f · F5-5b (both) | Minor | llm-inferred | 흐름 시나리오 셋이 확인하려던 규칙을 아직 못 본다. F5-e2 는 첫 후보(다른 식당)를 눌러 식당을 실제로 바꾼다. F5-f 는 ?state=editing-no-menu 의 GET 이 고정 예시(v2)를 돌려줘 저장한 「냉면」 줄이 끝 화면에 없다(시나리오 없이 v2 로 연 프로브는 줄 · 합계가 저장됨 — 앱 결함 아님). F5-5b 는 날짜 · 시각을 바꾸지 않고 확인만 누른다 | F5-e2 는 V6F-002 결정 뒤 찾기 검색으로 지금 식당을 고르게, F5-f 는 시나리오 없이 v2 로 열거나 저장 뒤 GET 을 db 로 돌리게, F5-5b 는 다른 날짜 · 시각을 골라 칸 반영을 찍게 고친다 | prototype-builder · 없음 |

## 4. 참고 (이슈 아님)
- F3 #4 · F3-b #3 읽는 중 단계에 앞 화면 하단 바가 흐리게 남아 보인다 — 프로브(같은 길 100 · 250 · 500ms)에서는 남지 않아 캡처 순간의 전환 잔상으로 본다
- F3-camera-pick #1 닫기 버튼의 파란 테두리는 주소로 바로 연 뒤 초점이 간 것(키보드 초점 표시)이다
- F9-login #5 · F10 · F11 설정은 fullPage 캡처라 어둠 · 바가 844(800) 기준으로 끊겨 보인다. 프로브로 로그인 열고(Esc · 뒤로) 닫은 뒤 설정 스크롤이 그대로이고 바 제목이 이어받는 것을 확인했다
- rv-r2-27(360 줄바꿈)은 흐름에서 본 두 곳만 적었다 — 나머지는 화면 묶음 몫

# quality-r2 최종 검수 2라운드 — 1라운드 지적 판정 (ux-auditor 통합)

- 검수일 2026-11-12 · 라운드 2/3 · 판정 **FAIL** (design/05-review/review.json)
- 캡처 design/04-build/captures/index.json — 코드 해시 sha256:f8305efdf4b2378c7c45407cd419d2b91fa8990d721284212273d0a8f012d062 = code-hash 재계산 값 · 258장 = 129칸 × 390 · 360
- 검증 묶음: S1(onboarding · login · scan · home · visit-detail · register-confirm · receipt — 91칸) · S2(search · place-detail · settings · policy-document · map · revisit-notification · nearby — 38칸) · F(흐름 66 시나리오) · M(모션 83 인터랙션) — design/05-review/quality-r2/verify2/
- 판정 기준: 검증자 판정이 갈리면 남은 몫을 직접 본 쪽(서버 · 프레임 근거가 있는 쪽)을 따름. regressed 는 고친 결과가 앞 라운드보다 나빠진 것

## 1. 집계

| 판정 | 건수 |
|---|---|
| fixed | 28 |
| partial | 8 |
| not-fixed | 6 |
| regressed | 1 |
| 합계 | 43 |

- 1라운드 Critical · Major 9건(rv-r2-01~09): fixed 8 · partial 1 (rv-r2-03 — 남은 몫 ②를 Minor 로 낮춤)
- 심각도 바꿈: rv-r2-03 Major → Minor (몸통 ① 고쳐짐, 남은 ②는 첫 열기 50~85ms 뼈대뿐) · rv-r2-23 Minor → **Major** (회귀 — V6M-001)
- 검증자 사이 판정이 갈린 것: rv-r2-03(S1 fixed · S2/M partial → partial — S1 은 ①만 봄) · rv-r2-21(S2 not-fixed · M partial → partial) · rv-r2-23(S1 partial · M regressed → regressed — M 프레임 띠 직접 확인) · rv-r2-28(S1 fixed · F/M partial → partial — F3-picker) · rv-r2-29(S1/M fixed · S2 partial → partial — 검색 도착 바) · rv-r2-43(S1 fixed · F partial → partial) · rv-r2-26(S1/M not-fixed, 영수증 결과 몫은 고쳐짐 → partial)

## 2. 1라운드 지적 43건 판정

| id | 화면.상태 | 1라운드 심각도 | 검증자 | 2라운드 판정 | status | 근거 · 남은 몫 |
|---|---|---|---|---|---|---|
| rv-r2-01 | visit-detail.editing-no-menu.date-sheet | Critical | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-02 | visit-detail.default | Major | S1 fixed · S2 fixed · M fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-03 | settings.default | Major → Minor | S1 fixed · S2 partial · M partial | partial | open | ① 로그인 시트 열기 · 닫기의 설정 재마운트 · 뼈대 · 스크롤 맨 위는 고쳐짐(S1 · S2 · M 모두 확인, 매 프레임 뼈대 0 · 스크롤 359 유지). ② 남음: 주소로 바로 열거나 앱을 처음 열 때 뼈대가 50~85ms 만 그려졌다 바뀜(기록함 약 67 · 근처 약 50 · 첫 기록 약 85ms, 식당 상세 · 지도 같음) — 6-6 「200ms 안이면 뼈대 없음 · 보이면 300ms」와 다름. 앱 안 이동에서는 한 프레임도 안 보임 |
| rv-r2-04 | receipt.result-for-visit.receipt-attached-toast | Major | S1 fixed · S2 fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-05 | receipt.result.thumb-zoom | Major | S1 fixed · F fixed · M fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-06 | receipt.error | Major | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-07 | visit-detail.editing | Major | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-08 | visit-detail.editing | Major | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-09 | map.default.pin-sheet | Major | S2 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-10 | login.default | Minor | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-11 | visit-detail.default | Minor | S1 fixed · S2 fixed · M fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-12 | place-detail.default | Minor | S2 fixed · M fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-13 | visit-detail.unmatched.keep-without-place-toast | Minor | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-14 | visit-detail.editing | Minor | S1 fixed · F fixed · M fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-15 | visit-detail.editing.date-sheet | Minor | S1 fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-16 | revisit-notification.default.notification-actions | Minor | S2 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-17 | home.needs-check | Minor | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-18 | home.error.export-now-toast | Minor | S1 fixed · S2 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-19 | home.default | Minor | S1 not-fixed · S2 not-fixed · M not-fixed | not-fixed | open | 그대로(S1 · S2 · M). 알림 펼침 아이콘만 고쳐짐. 첫 기록 도장(Q2-011)이 본문보다 약 83ms 늦게 그려져 찍힘 앞부분이 잘리는 것도 이 지적 몫 |
| rv-r2-20 | search.loading | Minor | S1 not-fixed · S2 not-fixed · M not-fixed | not-fixed | open | 그대로 — 세 화면 뼈대가 앞 라운드와 같은 모양(build-log 「남은 것」) |
| rv-r2-21 | search.default | Minor | S2 not-fixed · M partial | partial | open | 뒤로 가기 기록함 다시 불러오기는 고쳐짐(M). 검색 들어가기 뒤 약 120ms(231~364ms 프레임) 검색 칸 아래가 비었다 한 칸에 나타나는 것은 그대로(S2 · M) |
| rv-r2-22 | home.default | Minor | S1 not-fixed · S2 not-fixed · M not-fixed | not-fixed | open | 전환 시작 지연 약 120~155ms(앞 라운드 165~264ms에서 줄었으나 「다음 프레임」 아님) |
| rv-r2-23 | visit-detail.unmatched.keep-without-place-toast | Minor → Major | S1 partial · M regressed | **regressed** | open | 회귀 — V6M-001 로 Major 상향(아래 observation) |
| rv-r2-24 | home.default.upload-sheet | Minor | S1 fixed · M fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-25 | receipt.loading | Minor | S1 fixed · M fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-26 | onboarding.page-2 | Minor | S1 not-fixed · M not-fixed | partial | open | 영수증 결과 빈 프레임은 없어짐. 온보딩 다음 쪽 42ms · 스캔 완료 2175ms 빈 프레임 그대로(스캔 완료는 rv-r2-23 과 같은 fadeBody 뿌리) |
| rv-r2-27 | login.migrate | Minor | S1 not-fixed · S2 not-fixed · F not-fixed | not-fixed | open | 그대로 — login.migrate · auto-decided · unmatched 계열 · replace-confirm 360, find-place 안내(390 도), home 확인 필요 상자 360 3줄, 처리방침 390 「(카카오 / ·Apple·Google)」 줄머리 가운뎃점 |
| rv-r2-28 | receipt.result-for-visit.receipt-attached-toast | Minor | S1 fixed · F partial · M partial | partial | open | F3 · F3-b · F3-attach-toast 는 고쳐짐. F3-picker(새 방문으로 붙임)는 두 크기 모두 합계 줄이 토스트에 반쯤 가림, 일반 모션 nav-receipt-to-visit 끝 프레임도 같음(F · M). 저장 토스트 쪽은 rv-r2-56 |
| rv-r2-29 | search.default | Minor | S1 fixed · S2 partial · M fixed | partial | open | 설정 · 방문 상세 · 지도는 바 제자리(고쳐짐). 검색은 도착 바에 이름이 붙지 않아 검색 칸 바가 본문과 함께 밀려 들어옴(S2 프레임 164~231ms). 모양이 다른 바끼리 겹치는 새 문제는 rv-r2-46 |
| rv-r2-30 | visit-detail.default | Minor | S1 partial · M partial | partial | open | 칩 · 아이콘 · 행 눌림 d1 · 칩 눌림 바탕은 고쳐짐. SEED 큰 버튼 눌림 바탕이 약 150ms 에 걸쳐 진해짐(press-button 35~150ms) |
| rv-r2-31 | scan.loading | Minor | S1 partial · M partial | partial | open | 숫자 쪽만 고쳐져 막대와 숫자가 갈라짐(새 어긋남 — V6S-004 · V6M-002 를 이 지적에 합침) |
| rv-r2-32 | receipt.result-row-edit | Minor | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-33 | register-confirm.no-candidates | Minor | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-34 | visit-detail.auto-decided | Minor | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-35 | register-confirm.change-no-others | Minor | S1 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-36 | receipt.default | Minor | S1 fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-37 | policy-document.default | Minor | S2 fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-38 | nearby.empty | Minor | S2 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-39 | map.error | Minor (Polish) | S2 not-fixed | not-fixed | open | 그대로(그래픽 담당 몫) |
| rv-r2-40 | visit-detail.default.place-changed-toast | Minor (Polish) | S1 not-fixed | not-fixed | open | 그대로 — place-changed 사진 · 메뉴 평양냉면 그대로 |
| rv-r2-41 | search.results | Minor (Polish) | S2 fixed · F fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-42 | home.default | Minor (Polish) | S1 fixed | fixed | resolved | 검증자 확인대로 고쳐짐 |
| rv-r2-43 | visit-detail.editing.date-sheet | Minor (Polish) | S1 fixed · F partial | partial | open | F5-5b · F5-future · F5-far · F5-rate-fail 더해짐, F8-b · F8-c 규칙 확인. F5-e2 · F5-f · F5-5b 가 아직 확인하려던 규칙을 못 봄(V6F-006 을 이 지적에 합침) |

## 3. 새 지적 (2라운드 — 묶음 사이 중복 합침)

| id | 출처 | 화면.상태 | 심각도 | 담당 | 관찰 |
|---|---|---|---|---|---|
| rv-r2-44 | V6T-001 | login.default | Major | prototype-builder | 「이용약관」(첫 줄)을 누르면 개인정보 처리방침이 열린다. 두 링크가 위아래 줄로 붙어 있고 둘 다 누름 넓히기 ::after(app.css 487행 — 위아래 x3_5 · 좌우 x2 바깥)를 가져, DOM 에서 뒤에 오는 처리방침의 넓힌 영역이 위 … |
| rv-r2-45 | V6S-002 · V6F-004 | visit-detail.editing-invalid | Minor | prototype-builder | 오늘 + 지금 이후 시각을 고르면 오류 「지금보다 늦은 시각은 넣을 수 없어요」가 좁은 시각 칸 폭에 맞춰 「지금보다 늦은 / 시각은 넣을 수 / 없어요」 세 줄로 꺾이고 「넣을 수 / 없어요」 구가 갈린다. 그만큼 메뉴 구역이 밀린다. 시각 칸 테두… |
| rv-r2-46 | V6S-001 | visit-detail.default | Minor | prototype-builder | rv-r2-29 수정으로 바가 화면마다 하나면 늘 같은 전환 이름(vt-top-bar · vt-bottom-bar)을 받아, 모양이 다른 바끼리도 한 덩어리로 겹쳐 바뀐다. 기록함 → 방문 상세는 기록함 종이 바(로고 · 지도 · 검색 · 설정)가 들… |
| rv-r2-47 | V6S-003 | visit-detail.editing.date-sheet | Minor | prototype-builder | 「다음 달」이 오늘이 든 달을 지나서도 눌린다. 시계 11월 12일에 8월에서 네 번 누르면 12월로 넘어가고 그 달 날은 모두 비활성이다 — 고를 수 없는 달로 가는 길이 열려 있다(두 크기, verify2/evidence/s07-date-sheet… |
| rv-r2-48 | V6S-005 | visit-detail.editing-no-menu.total-mismatch-confirm | Minor | prototype-builder | 390 공식 캡처만 「메뉴 합은 0원」 · 바탕 합계 0원으로 찍혔다. 360 캡처와 서버 4회는 모두 「메뉴 합은 10,000원」. 사용자 화면 결함은 아니지만 G5 증거가 다른 상태를 보인다… |
| rv-r2-49 | V6S-006 | receipt.camera | Minor | prototype-builder | 「영수증 찍기」를 누르면 단계 주소가 100ms 안에 두 번 바뀌어 첫 View Transition 이 건너뛰어지고 「AbortError: Transition was skipped」가 처리되지 않은 페이지 오류로 남는다(서버 6회 중 5회). 전환 모… |
| rv-r2-50 | V6S-007 | register-confirm.no-candidates | Minor (Polish) | prototype-builder | 「서울 종로구 삼청동 근처」 사진에 삼청동 가게가 3.0~3.5km 로 보인다(같은 가게가 v5 바꾸기에서는 283m). 0곳 이유(반경 밖)는 맞지만 예시 거리 값이 사진 위치와 맞지 않는다(예시 데이터)… |
| rv-r2-51 | V6T-002 | settings.default | Minor | prototype-builder | 설정을 359 까지 내린 뒤 「개인정보 처리방침」(또는 로그인 시트 → 약관 링크)에 갔다 뒤로 오면 설정이 맨 위로 돌아온다. 돌아가기 첫 프레임은 359 였다가 약 145ms 에 0 으로 튄다(verify2/evidence/V6T-probe2.js… |
| rv-r2-52 | V6T-003 | policy-document.default | Minor | prototype-builder | 목차 머리를 손가락으로 누르는 동안 눌림 표시가 없다(터치 250ms 유지 중 배경 투명, V6T-probe5.json). 마우스 올림 면은 「목차」 글자보다 안쪽에서 시작해 글자 왼쪽 끝이 면 밖으로 나온다. 목차 줄(›)은 앱 공통 눌림이 있어 머… |
| rv-r2-53 | V6F-001 | register-confirm.find-place | Minor | prototype-builder | 바꾸기 목록(F5-far #2 · F5-e #3)은 50m 안 후보가 없어 「가장 가까워요」를 붙이지 않는데, 이어서 연 찾기 목록은 같은 후보(239m 삼청수제비 · v1 269m 하동관)에 「가장 가까워요」를 붙인다. 바로 앞 화면과 엇갈리고 계약… |
| rv-r2-54 | V6F-002 | register-confirm.find-place | Minor | prototype-builder | 바꾸기 길 찾기 목록에서 지금 식당을 검색어로 찾으면 나오지 않는다 — 을지면옥 방문에서 「을지」를 넣으면 「‘을지’로 찾은 식당이 없어요」(있는 식당을 없다고 말함). 계약(screens.json register-confirm · flows F5-e… |
| rv-r2-55 | V6F-003 | visit-detail.editing.time-sheet | Minor | ux-writer · rules-builder · prototype-builder | 오늘을 고르고 시각 시트를 열면 「오늘은 지금 시각까지만 고를 수 있어요」라고 하지만 휠은 지금 이후 시각도 고르게 두고 「확인」도 받는다. 시트가 닫힌 뒤에야 시각 칸 오류가 뜬다 — 안내는 「못 고른다」, 실제는 「고르면 오류」. 증거 flow-s… |
| rv-r2-56 | V6F-005 | visit-detail.default | Minor | prototype-builder | 고치기를 저장하고 돌아오면 「고친 내용을 저장했어요」 토스트가 메뉴 표 둘째 줄(편육) 위에 선다. 둘째 줄을 고친 사람은 토스트가 내려갈 때까지 바뀐 값을 못 본다. 영수증 붙이기 토스트의 keepVisible(rv-r2-28)이 저장 토스트에는 없… |
| rv-r2-57 | V6M-003 | home.loading | Minor | prototype-builder | 움직임 줄이기에서 뼈대 빛 띠 반복은 멈추지만 그라데이션이 멈춘 채 남아 뼈대마다 왼쪽은 옅은 회색 · 오른쪽은 거의 바탕색이다. 6-14 「빛 띠를 숨긴 고정 바탕(bg-neutral-weak 면)」과 다르다. 코드 motion.css 314~319… |
| rv-r2-58 | V6M-004 | visit-detail.editing | Minor | prototype-builder | 「메뉴 더하기」를 누르면 새 줄이 하단 바 뒤에서 펼쳐지고(118~301ms, 안 보임) 약 180ms 변화 없이 있다가 485ms 에 스크롤이 시작해 551~568ms 멈췄다 685ms 까지 다시 움직인다. 끝 위치는 맞지만(rv-r2-14) 6-8… |

- 합친 것: V6S-002 + V6F-004 → rv-r2-45 · V6S-004 + V6M-002 → rv-r2-31(원 지적에 합침, 회귀 표시) · V6M-001 → rv-r2-23(원 지적을 Major 로) · V6F-006 → rv-r2-43
- 새로 올린 지적 15건 + 원 지적에 합친 3건(V6M-001 · V6M-002/V6S-004 · V6F-006)

## 4. Major 직접 확인 (ux-auditor)

- rv-r2-44 (V6T-001) Major 확정 — 서버 5279 Playwright(설정 → 로그인·회원가입, 390 · 360): 이용약관 글자 왼쪽 · 가운데 · 오른쪽 elementFromPoint = privacy-link, 누르면 /policy-document. login--default@mobile.png 에서 두 링크가 위아래 줄로 붙은 것 확인 · app.css 487행 ::after 바깥 넓힘 확인 · measure V6T-001--login--default@mobile--audit.json rect
- rv-r2-23 (V6M-001) Major 확정 — verify2/motion-strips/V6M-001/toast-show--marked.png 107 · 124ms 칸에서 사진까지 본문 전체가 빈 종이 · Reader.tsx 90 · 98행 setTimeout(fadeBody, 60) · motion.css 71행 html[data-body-fade] .app-frame__body 자식 전체 재등장 · reduced 도 d2 로만 줄 뿐 같은 규칙
- rv-r2-03 ② Minor 로 확정 — V6T-cast--nearby-03-1790ms.jpg(뼈대 · 바 제목 없음) → 08-1874ms.jpg(본문), 앱 안 이동은 뼈대 0(S2 · M)
- code-hash 재계산 = index.json codeHash, index.json 258장 = 129칸 × 390 · 360 = reviewed

## 5. 남은 지적 · 점수

- 열린 지적 30건: Critical 0 · Major 2 · Minor 24 · Polish 4 (회귀 2)
- 차원 점수(열린 지적 기준 · 칸 최저와 낮은 쪽) / 칸 평균(129칸):

| 차원 | 점수 | 칸 평균 | 칸 최저 |
|---|---|---|---|
| 위계 | 4 | 4.977 | 4 |
| 가독성 | 4 | 4.907 | 4 |
| 밀도 | 4 | 4.946 | 4 |
| 일관성 | 4 | 4.946 | 4 |
| 사용성 | 2 | 4.767 | 3 |
| 라이팅 | 4 | 4.969 | 4 |

- 사용성 2점: 열린 Major 2건(rv-r2-44 · rv-r2-23)이 모두 사용성 차원 — 점수 기준 「Major 여럿 = 2」. 칸 점수는 두 칸(login.default · visit-detail.unmatched.keep-without-place-toast)을 ux-auditor 가 3 으로 조정
- 4점 미만 칸: 위 두 칸(사용성 3)뿐. S1 · S2 원래 점수에서는 129칸 모두 4 이상
- 범위 밖(지적 안 함): 처리방침 자리 표시 · 소셜 로고 · 문의 이메일

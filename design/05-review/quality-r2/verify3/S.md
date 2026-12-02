# quality-r2 최종 검수 3라운드 — 검증 S (화면 전체 · 경량)

- 검수일 2026-11-13 · 캡처 design/04-build/captures/index.json (258장) · 코드 해시 캡처 sha256:9307add3… = 현재 sha256:9307add3… (code-hash 로 확인)
- 범위: Major 2건 서버 확인 · 2라운드 미해결 Minor/Polish 중 화면에 걸린 것 · 이번 수정이 닿은 칸 다시 매김(22칸). 나머지 107칸은 2라운드 점수 유지(이유는 S.json carried)
- 연 이미지: 다시 매긴 칸 캡처를 한 장씩 Read 로 열어 봄. 속도 요청으로 칸마다 두 크기를 모두 연 것은 아니다 — 두 크기: login.default · login.migrate · home.loading · search.loading · nearby.loading · place-detail.loading · register-confirm.find-place / 360 만: home.default · home.needs-check · visit-detail.unmatched · auto-decided · editing-invalid · edit-saved-toast · no-candidates · replace-confirm · receipt-attached-toast · scan.loading · scan.done · onboarding.page-2 / 390 만: keep-without-place-toast · editing-invalid.time-sheet · total-mismatch-confirm · place-changed-toast · policy-document.default. 한 크기만 연 칸은 서버 확인(두 크기)으로 보충
- 수치는 measure 결과만: design/04-build/evidence/rv-r2-44--login--default@{mobile,mobile-min}--audit.json · rv-r2-23--visit-detail--unmatched@{mobile,mobile-min}--audit.json. 프레임 샘플 · 시계 고정 확인은 결과만 적음(서버 증거 이미지 verify3/evidence/V7S-*)
- 상세: S.json

## 1. Major 2건
| id | 판정 | 근거 |
|---|---|---|
| rv-r2-44 | **fixed** | 두 크기 × 두 링크 × 글자 왼쪽 · 가운데 · 오른쪽 실제 클릭 12/12 이 자기 문서를 엶. 링크 칸 52×18 · 108.6×18 (measure) |
| rv-r2-23 | **fixed** | 식당 없이 두기 · 되돌리기 직후 약 57프레임: 사진 · 이름 투명도 매 프레임 1 (390 · 360 · 움직임 줄이기), view-transition 0. 바뀐 덩어리만 0→1. 메뉴 표는 이 상태에 없음(「메뉴 기록 없음」 줄은 프레임 이미지에서 그대로) |

## 2. 2라운드 지적 판정 (S 범위)
| id | 판정 | 근거 요지 |
|---|---|---|
| rv-r2-44 | fixed | 서버에서 두 크기 × 두 링크 × 글자 왼쪽 10% · 가운데 · 오른쪽 90% 를 실제로 눌러 열린 주소 확인 — 이용약관 6/6 → /policy-document?doc=terms, 처리방침 6/6 → /policy-document. 링크 칸 이용약관 52×18 · 처리방침 108.6×18(measure). 누름 칸 크기는 V7S-001 |
| rv-r2-23 | fixed | 식당 없이 두기 · 되돌리기 각각 누른 뒤 약 900ms 매 프레임(약 57프레임) 조상까지 곱한 투명도: 사진 1 · 이름 1 (390 · 360 · 움직임 줄이기). view-transition 애니메이션 0. 바뀐 덩어리(안내 문장 · 식당 정하기 상자)만 0→1. 메뉴 표는 이 상태에 없음(「메뉴 기록 없음」 줄은 프레임 이미지에서 그대로 보임) |
| rv-r2-23 (하단 바 높이 d4) | not-fixed | build-log 「못 한 것」. 프레임 이미지에서 토스트가 바 높이 바뀜에 따라 자리를 옮김 |
| rv-r2-03 | fixed | 주소로 첫 열기(nearby · home · place-detail, 390): 뼈대 요소는 2~3프레임 DOM 에 있으나 보이는 프레임 0 |
| rv-r2-19 | fixed | 캡처: 사진 없는 썸네일 · 그림 자리 모두 종이색 바탕(home · search · nearby). 로딩 중 d3 나타남은 움직임 몫이라 프레임으로 보지 않음 |
| rv-r2-20 | partial | home · nearby · place-detail 뼈대는 실제와 같음. search 뼈대 식당 구역에 썸네일 네모가 있으나 실제 식당 줄은 썸네일 없음(States.tsx SkeletonSearchResults 가 SkeletonRows 사용) |
| rv-r2-21 | partial | 기록함 → 검색 처음: 주소 바뀐 뒤 약 216ms 뒤 최근 검색어 · 최근 기록이 함께 나타남(두 크기). 두 번째 들어가기: 최근 검색어 약 83ms · 최근 기록 약 160ms 뒤 — 첫 프레임은 아님 |
| rv-r2-22 | not-fixed | build-log 「못 한 것」 — 확인만 |
| rv-r2-27 | fixed | login.migrate · visit-detail.unmatched · auto-decided · find-place · receipt replace-confirm 두 크기 구 단위 꺾임. 새 꺾임 1곳은 V7S-003(home 확인 필요 상자 360) |
| rv-r2-28 | not-fixed | 「토스트 전에 스크롤 끝내기」 남은 몫 — build-log 「못 한 것」. 캡처 receipt-attached-toast 는 합계가 토스트 위로 보임 |
| rv-r2-31 | fixed | 프레임마다 막대 aria-valuenow = 숫자, 예시 27/42 = 64% · 7/11 일치. 시작 한 프레임 「-1%」 새 결함은 V7S-002 |
| rv-r2-39 | not-fixed | build-log 「못 한 것」 — no-candidates 수첩 + 돋보기 그대로 |
| rv-r2-40 | not-fixed | place-changed-toast: 들기름막국수인데 평양냉면 사진 · 메뉴. home 확인 필요 1건 vs needs-check 2건 |
| rv-r2-45 | fixed | 시계 2026-08-19 10:00 KST · 12:20 확인: 「지금보다 늦은 시각은 넣을 수 없어요」 두 칸 줄 아래 한 줄 · 시각 칸 붉은 테두리 · aria-invalid true(두 크기) |
| rv-r2-47 | fixed | 시계 11/12: 8월에서 「다음 달」 3번 → 11월에서 비활성(두 크기) |
| rv-r2-48 | fixed | 390 · 360 캡처 「메뉴 합은 10,000원」 · 바탕 10,000원 |
| rv-r2-50 | fixed | 0곳 사진 「서울 마포구 연남동 근처」 → 찾기 목록 1.7~3.5km 로 위치와 맞음 |
| rv-r2-51 | fixed | 설정 300 → 처리방침 → 뒤로: 돌아온 뒤 모든 프레임 300(두 크기) |
| rv-r2-53 | fixed | 찾기 목록 「가장 가까워요」는 48m 한 곳만(50m 안) |
| rv-r2-55 | fixed | 시계 오늘: 안내 「오늘은 지금 이후 시각을 고르면 저장할 수 없어요」 — 휠이 고르게 두고 저장에서 막는 동작과 맞음 |
| rv-r2-56 | fixed | edit-saved-toast 두 크기: 토스트가 합계 줄 아래, 메뉴 표 · 합계 모두 보임 |

집계: fixed 14 · partial 2 · not-fixed 5 · regressed 0
판정하지 않음(움직임 · 흐름 몫): rv-r2-26 · rv-r2-29 · rv-r2-30 · rv-r2-43 · rv-r2-46 · rv-r2-49 · rv-r2-52 · rv-r2-54 · rv-r2-57 · rv-r2-58

## 3. 새 이슈
| id | 칸 | 심각도 | 근거 태그 | 관찰 | 제안 | 담당 |
|---|---|---|---|---|---|---|
| V7S-001 | login.default (both) | Minor | law:피츠의 법칙 · usability:정확성 | 동의 문장의 두 링크가 이제 각자 문서를 열지만, 누름 칸이 글자 칸 높이 18 에 위아래 넓힘을 조금만 더한 크기다(이용약관 52×18 · 처리방침 108.6×18 — 측정: design/04-build/evidence/rv-r2-44--login--default@mobile--audit.json). 두 링크가 위아래 줄로 붙어 있어 손가락으로는 옆 줄 · 빈 곳을 누르기 쉽다 | 두 링크를 문장 아래 각각 누름 높이 x11 이상의 줄(또는 간격을 둔 두 텍스트 버튼)로 빼거나, 줄 높이를 키워 위아래 넓힘을 겹치지 않는 선에서 늘린다 | prototype-builder |
| V7S-002 | scan.loading (both) | Minor | usability:정확성 · ui-detail:I | 진행 시작 직후 한 프레임 숫자가 「-1%」로 그려진다(서버 4회 중 3회 · 390 · 360, 같은 프레임 막대 aria-valuenow 0). useTween 이 rAF 시각이 시작 시각보다 앞선 프레임에서 진행률을 음수로 계산(scan/index.tsx 39행 p 가 0 아래) | p 를 Math.max(0, …) 로 0~1 사이에 묶는다 | prototype-builder |
| V7S-003 | home.default (mobile-min) | Minor | ui-detail:G · writing:원칙1 | rv-r2-27 줄바꿈 묶기로 「아직」이 뒤 낱말에 붙으면서 360 확인 필요 상자가 「식당을 아직 정하지 / 못한 방문이에요」로 꺾여 「정하지 못한」이 갈린다(전에는 「아직 / 정하지 못한」). 같은 뜻의 find-place 안내는 「식당을 / 정하지 못한 방문으로」로 묶여 두 곳이 다르다 | 「정하지 못한」(본용언 + 부정 보조 용언)도 묶음 대상에 넣어 「식당을 / 아직 정하지 못한 방문이에요」로 꺾이게 | prototype-builder |

Critical 0 · Major 0 · Minor 3

## 4. 다시 매긴 칸
| 칸 | 위계 | 가독 | 밀도 | 일관 | 사용 | 라이팅 | 메모 |
|---|---|---|---|---|---|---|---|
| login.default | 5 | 5 | 5 | 5 | 4 | 5 | rv-r2-44 고쳐짐(12/12 누름이 자기 문서). 사용성 4: 두 링크 글자 칸 높이 18(measure) — 누름 칸이 작다(V7S-001) |
| login.migrate | 5 | 5 | 5 | 5 | 5 | 5 | 360 「옮기지 않아도 / 이 브라우저 기록은 그대로예요」 — 구 단위로 꺾임(rv-r2-27 fixed) |
| home.loading | 5 | 5 | 5 | 5 | 5 | 5 | 뼈대에 확인 필요 상자 · 근처 줄 · 월 머리 · 날짜 열 · 레일 — 실제와 같은 배치(rv-r2-20 home fixed) |
| home.default | 5 | 4 | 5 | 4 | 4 | 5 | 가독성 4: 360 확인 필요 상자 「식당을 아직 정하지 / 못한 방문이에요」 — 묶기가 「정하지 못한」을 가름(V7S-003). 일관성 4 · 사용성 4 는 2라운드 그대로(바 전환 · 전환 시작 rv-r2-22 — 움직임 몫, 이번에 프레임으로 다시 보지 않음) |
| search.loading | 4 | 5 | 5 | 4 | 4 | 5 | 필터 · 개수 · 방문 구역은 맞음. 식당 구역 뼈대에 썸네일 네모가 있으나 실제 식당 줄은 썸네일 없이 이름 · 「N번 방문 ›」(search.results 와 대조) — rv-r2-20 search partial |
| nearby.loading | 5 | 5 | 5 | 5 | 5 | 5 | 기준 줄 · 썸네일 · 거리 열 · › 가 실제 줄과 같음(nearby.default 대조). 첫 열기 뼈대 보이는 프레임 0(rv-r2-03) |
| place-detail.loading | 5 | 5 | 5 | 5 | 5 | 5 | 이름 · 메타 · 지도 링크 · 칩 줄 · 이력 · 하단 공유 바 자리 — 실제와 같음. 첫 열기 뼈대 보이는 프레임 0 |
| visit-detail.unmatched | 5 | 5 | 5 | 5 | 5 | 5 | 360 「사진에 찍은 시각이 없어 / 올린 시각으로 적었어요 고치기」 — 구 단위(rv-r2-27 fixed) |
| visit-detail.auto-decided | 5 | 5 | 5 | 5 | 5 | 5 | 360 「사진 찍은 곳에서 / 가장 가까운 식당으로 정했어요」 (rv-r2-27 fixed) |
| visit-detail.unmatched.keep-without-place-toast | 5 | 5 | 5 | 5 | 4 | 5 | rv-r2-23 Major 고쳐짐 — 사진 · 이름 투명도 매 프레임 1. 사용성 4: 하단 바 높이가 한 번에 바뀌어 토스트가 자리를 옮김(rv-r2-23 남은 몫, not-fixed) |
| visit-detail.editing-invalid | 5 | 5 | 5 | 5 | 5 | 5 | 캡처 두 크기 수량 · 이름 오류 정상. 시계 8/19 10:00 서버: 시각 오류 문장이 두 칸 줄 아래 한 줄 · 시각 칸 붉은 테두리(rv-r2-45 fixed) |
| visit-detail.editing-invalid.time-sheet | 5 | 5 | 5 | 5 | 5 | 5 | 시계 오늘일 때 안내 「오늘은 지금 이후 시각을 고르면 저장할 수 없어요」 — 휠 동작과 맞음(rv-r2-55 fixed) |
| visit-detail.editing.edit-saved-toast | 5 | 5 | 5 | 5 | 5 | 5 | 토스트가 합계 줄 아래 — 메뉴 표 두 줄 · 합계 모두 보임(rv-r2-56 fixed) |
| visit-detail.editing-no-menu.total-mismatch-confirm | 5 | 5 | 5 | 5 | 5 | 5 | 390 「원래 합계는 18,000원, 메뉴 합은 10,000원이에요」 · 바탕 10,000원(rv-r2-48 fixed) |
| visit-detail.default.place-changed-toast | 5 | 5 | 5 | 5 | 4 | 5 | 사용성 4: 식당은 들기름막국수인데 사진 · 메뉴가 평양냉면 그대로(rv-r2-40 not-fixed) |
| register-confirm.find-place | 5 | 5 | 5 | 5 | 5 | 5 | 안내 「…식당을 / 정하지 못한 방문으로 남아요」 두 크기 구 단위. 「가장 가까워요」는 48m 한 곳(rv-r2-53 fixed) |
| register-confirm.no-candidates | 5 | 5 | 5 | 5 | 5 | 5 | 사진 위치 「서울 마포구 연남동 근처」, 이어서 연 찾기 목록 1.7~3.5km(rv-r2-50 fixed) |
| receipt.result.replace-confirm | 5 | 5 | 5 | 5 | 5 | 5 | 360 「을지면옥 · 8월 19일 / 방문에 이미 메뉴가 있어요」 구 단위(rv-r2-27 fixed) |
| receipt.result-for-visit.receipt-attached-toast | 5 | 5 | 5 | 5 | 5 | 5 | 합계 줄이 토스트 위로 보임. F3-picker 의 「토스트 전 스크롤」은 흐름 몫 — 2라운드와 같음 |
| scan.loading | 5 | 5 | 5 | 5 | 4 | 5 | 27/42 · 64% · 찾은 7건 일치, 막대 = 숫자. 사용성 4: 진행 시작 한 프레임 숫자가 「-1%」(V7S-002, 4회 중 3회) |
| scan.done | 5 | 5 | 5 | 5 | 5 | 5 | 42장 · 11건 · 7곳 · +7 썸네일 · 확인 필요 1건 — 문장 꺾임 정상 |
| onboarding.page-2 | 5 | 5 | 4 | 5 | 4 | 5 | 정지 화면 2라운드와 같음(밀도 4 아래 빈 면). 사용성 4 는 쪽 넘김 빈 프레임(rv-r2-26) — 움직임 몫이라 프레임으로 다시 보지 않아 2라운드 값 유지 |

4점 미만 칸: 없음 (2라운드의 login.default · keep-without-place-toast 사용성 3 → 4)

## 5. 유지한 칸
107칸 — 2라운드 값 그대로. 수정 라운드 3 수정 파일 목록과 대조해 이 칸 전용 변경이 없거나 변경이 움직임 · 시점에만 닿음. 한계: content.ts 줄바꿈 묶기는 모든 문장에 닿을 수 있으나 유지한 칸은 이번에 열지 않았다(속도 요청).

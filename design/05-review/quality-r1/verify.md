# quality-r1 수정 확인 (뿌리 이슈 92건)
- 판정일 2026-11-08 · 코드 해시 sha256:2d3239d269922f8c1852a94937e19be653227a21c1b4c021b9b228a1c07cf02d (캡처 = 현재)
- 근거: design/05-review/quality-r1/verify/{A,B,R,C,D,F}.json 검증자 판정을 모으고, 묶음마다 다르면 더 나쁜 쪽을 따랐다. Critical · Major · 회귀는 ux-auditor 가 캡처 · 코드를 직접 열어 확인했다
- 범위 밖: keep-contract 1건(Q-049 — 계약 유지, D:fixed · F:keep-contract) · later 25건(Q-094~Q-118, Polish — 다음 라운드)

## 집계
| 상태 | 건수 |
|---|---|
| 고쳐짐 (fixed) | 74 |
| 일부 (partial) | 14 |
| 안 고쳐짐 (not-fixed) | 1 |
| 회귀 (regressed) | 3 |
| 합계 | 92 |

| 원래 심각도 | 고쳐짐 | 일부 | 안 고쳐짐 | 회귀 |
|---|---|---|---|---|
| Critical | 1 | 2 | 0 | 0 |
| Major | 17 | 4 | 0 | 1 |
| Minor | 56 | 8 | 1 | 2 |

## 수정 확인 표
| Q-id | 원래 심각도 | 요약 | 상태 | 묶음별 판정 | 근거 | 남은 지적 (review.json) |
|---|---|---|---|---|---|---|
| Q-001 | Critical | 이미 있는 방문의 식당을 정하거나 바꾸러 등록 확인을 열면, 그 방문이 아니라 다른 사진·일시·위치와 후보가 뜬다 | partial | R:partial · F:fixed | 감사자 확인: handlers.ts candidatesBody 34~45줄 — 사진·일시는 방문 것, 위치·후보는 고정 예시(R 판정 채택, F 는 사진·일시만 봄) | rv-q09 |
| Q-002 | Critical | 영수증을 붙일 방문을 묻지 않고(기록함 진입은 가장 최근 방문), 기존 메뉴를 확인 없이 영수증 내용으로 덮어쓴다 — 「영수… | fixed | R:fixed · F:fixed | receipt--result@mobile.png · receipt--result--visit-picker@mobile.png · receipt--result--replace-confirm@mobile.png · receipt--result-for-v… | - |
| Q-003 | Critical | 한 장 카드 공유가 실제로 전달되지 않는다(식당 이름 글자만 전송 · 「이미지로 저장」 누름 처리 없음) · 공유 시트에 이… | partial | C:partial · F:partial | [C] 남은 것: 사진 없는 식당에서만 보이는 「사진 고르기」(share-photo-pick)에 여전히 onClick 이 없다 — 제안대로 붙이거나 빼야 한다. 시트 닫기는 손잡이만(바깥 누르기 닫힘은 이번 범위 밖) / [F] 카드 이미지 저장 · 공유 동작은 생김. 남은 것: 사진 없는 식당의 share-photo-pick 누름 처리(C 묶음 판정과 같음) · 시트 닫기 버튼 없음 · 저장 토스트가 주 버튼을 덮음(VF-011) | rv-q10 |
| Q-004 | Major | 직접 고른 방문은 식당을 바꿀 길이 없다(「다른 곳인가요?」는 자동으로 정한 방문에만) — 한 번 잘못 누르면 지우고 다시 … | fixed | B:fixed · F:fixed | visit-detail--default--more-sheet@mobile.png · visit-detail--default--more-sheet@mobile-min.png · visit-detail--default--place-changed-toas… | - |
| Q-005 | Major | 식당을 정하지 못한 방문(unmatched)에는 더 보기가 없어 지우기·고치기를 못 하고, 식당이 목록에 없으면 「확인 필요… | fixed | B:fixed · F:fixed | visit-detail--unmatched@mobile.png · visit-detail--unmatched--more-sheet@mobile.png · visit-detail--unmatched--delete-confirm@mobile.png · … | - |
| Q-006 | Major | 저장이 막힌 상태 안내가 평범한 회색 한 줄뿐 — 원인과 할 일(기록 내보내기)이 없어 데이터 손실 신호가 약하다 (기록함 … | fixed | A:fixed · B:fixed | home--error@mobile.png 경고 아이콘 + '이 브라우저가 저장을 막고 있어요' + '바꾼 내용은 새로고침하면 사라지니 기록 내보내기로 남겨 두세요' + 링크 '기록 내보내기', 아래 확인 필요 상자 유지 | - |
| Q-007 | Major | 확인 창 버튼 순서·배치·간격이 창마다 다르다(아래 칸이 위험 행동이었다 안전 행동이었다 · 세로/가로 섞임 · 버튼 틈 0… | regressed | A:regressed · B:fixed · C:partial · F:partial | [A] design-rules 13-1 '가로 두 칸 · 왼쪽 안전 · 오른쪽 실행 · 세로로 쌓지 않는다'와 반대. 고치기 전에는 가로였음. src/ui/ConfirmDialog.tsx · app.css .confirm-dialog__footer 는 가로를 의도하지만 화면에 반영되지 않음 — 다른 확인 창(delete-confirm 등)도 같을 가능성. → VA-015 | rv-q01 |
| Q-008 | Major | 오류·위험 글자 빨강이 바탕 대비 3.69:1 로 본문 기준 4.5:1 미달 · 같은 「지우기」 항목 안에서 글자는 빨강, … | fixed | B:fixed | design/05-review/quality-r1/verify/evidence/VB-014--visit-detail--editing-invalid@mobile--audit.json · design/05-review/quality-r1/verify/e… | - |
| Q-009 | Major | 고치기 화면에서 메뉴 줄을 지우거나 더할 수 없다 — 메뉴 0줄이면 메뉴 칸 자체가 사라진다 | fixed | B:fixed | visit-detail--editing@mobile.png · visit-detail--editing-no-menu@mobile.png | - |
| Q-010 | Major | 고치기에서 합계만 바꾸면 메뉴 합과 맞지 않는 값이 경고 없이 저장된다 · 금액 칸에 쉼표·「원」이 없어 읽기 화면과 꼴이 … | fixed | B:fixed · F:fixed | visit-detail--editing@mobile.png · visit-detail--editing-no-menu@mobile.png · design/05-review/quality-r1/verify/evidence/VB-013--visit-det… | - |
| Q-011 | Major | 영수증 읽기 중·결과 화면에 고른 영수증 사진이 아니라 고정 그림이 보여, 흐릿하게 읽힌 값을 원본과 비교할 수 없다 | partial | R:partial | [R] 코드는 고른 사진이 있으면 결과 썸네일과 읽는 중 화면에 그 사진(+스캔 줄)을 쓴다. 캡처 시나리오는 사진 없이 상태를 열어 둘 다 그림(receipt-a · 스캔 줄 그림)으로 찍혀 화면으로는 확인하지 못했다. 썸네일을 눌러 크게 보기와 읽는 중 「그만두기」는 없다 | rv-q28 |
| Q-012 | Major | 설정에 개인정보 처리방침·이용약관·문의·버전이 없고, 로그인 시트의 약관 안내도 링크가 아니라 동의 내용을 읽을 길이 없다 | fixed | A:fixed · C:fixed | login--default@mobile.png 약관 문장 안 '이용약관' · '개인정보 처리방침' 밑줄 링크 · src/screens/login/index.tsx:33-37 policy-document 로 이동 | - |
| Q-013 | Major | 지도의 현재 위치 버튼이 눌리는 모양인데 아무 일도 하지 않는다(내 위치 점도 없음) | partial | D:partial | [D] onClick 과 내 위치 점은 생겼다. 그러나 위치 권한 거부 · 미지원이면 아무 안내 없이 끝나고(setMe(null) · return), 지도가 정적이라 실제 좌표가 종로 그림 범위 밖이면 점이 지도 밖에 찍혀 눌러도 변화가 없다. 제안의 「권한 없으면 nearby 와 같은 권한 안내」가 빠졌다 | rv-q11 |
| Q-014 | Major | 지도가 길·동네 이름 없는 일러스트 타일이라 핀이 어디인지 알 수 없고 확대·이동도 안 된다 — 「미식 지도」 구실을 못 한다 | partial | D:partial | [D] 이름 있는 정적 지도(map-default-static-seoul-jongno.svg + 코드 라벨 8개)로 바뀌었고 라벨 ↔ 핀 겹침은 없다(13-9 충족). 바탕은 핀 · 라벨보다 약하다. 다만 지도 그림이 높이 636.7 에서 끝나 화면(844) 아래 약 207 이 빈 종이 면으로 남는다(VD-001) | rv-q07 |
| Q-015 | Major | 재방문 알림에서 평가한 뒤 무엇을 골랐는지 안 보이고(목업 데이터 rating 비어 있음), 잘못 고른 평가를 바꾸거나 기록… | fixed | D:fixed | revisit-notification--rated@mobile.png · revisit-notification--rated@mobile-min.png | - |
| Q-016 | Major | 위치를 다시 켜는 유일한 길 「위치 허용하기」 링크가 높이 19 로 손가락 터치 영역에 한참 못 미친다 · 링크가 글 폭을 … | fixed | D:fixed | nearby--no-location@*.png · 측정: design/05-review/quality-r1/verify/evidence/vd-nearby-noloc--nearby--no-location@mobile-min--audit.json | - |
| Q-017 | Major | 위치 없는 방문의 「식당 정하기」가 계약대로 식당 찾기로 바로 가지 않고, 거리순 후보 목록을 한 번 더 거친다 | fixed | R:fixed · D:fixed · F:fixed | src/screens/register-confirm/index.tsx 40줄 | - |
| Q-018 | Major | 식당 찾기 목록이 위치를 모르거나 거리 숫자가 없는데도 첫 줄에 「가장 가까워요」를 달고 「근처 식당 보기」 줄을 보인다(누… | partial | R:fixed · F:partial | [F] 머리는 「자주 간 곳」인데 목록은 거리순(placesBody sort distance)이라 방문 0번 「삼청동 카페 온」이 둘째 — 머리말이 사실과 다름(VF-007) | rv-q38 |
| Q-019 | Major | 「고르지 않고 나가도 방문은 그대로 남아요」 안내가 새 사진 흐름에서는 사실이 아니다 — 나가면 아무것도 남지 않는다 | fixed | F:fixed | F2-b/02-register-confirm--find-place-empty(@mobile-min).png 안내 문구 · F2-b-leave/02-visit-detail--unmatched-toast(@mobile-min).png (/visit-de… | - |
| Q-020 | Major | 저장·식당 변경·지우기·전체 지우기 직후 결과 알림이 없어 저장됐는지, 무엇이 바뀌었는지 알 수 없다(토스트는 내보내기 하나… | fixed | C:fixed · F:fixed | settings--default--delete-all-done-toast@mobile.png · @mobile-min.png — 전체 지우기 뒤 home.empty 에 「기록을 모두 지웠어요」(되돌리기 없음) | - |
| Q-021 | Major | 고치기 중 브라우저·제스처 뒤로 가기는 미저장 이탈 확인 없이 빠져나가 고친 값이 사라진다 | fixed | F:fixed | 코드 src/screens/visit-detail/Editor.tsx setBlocker(dirty 면 leave-confirm) · src/lib/router.tsx popstate 에서 이동을 되돌리고 blocker 호출 | - |
| Q-022 | Major | 검색 결과 → 상세 → 뒤로 오면 검색어와 결과가 사라진다 · 찾은 검색어가 최근 검색어에 남지 않는다 | fixed | F:fixed | F4/07-after-back-2(@mobile-min).png (/search?q=%EC%9D%84%EC%A7%80 결과 복원) · F4-b/03-search--after-back.png · 코드 src/screens/search/index.tsx… | - |
| Q-023 | Major | 「준비중」 처리 방식이 흐름마다 다르다 — 설정은 흐린 줄+배지인데 로그인 시트는 카카오 노란 채움이 가장 강하고, 사진첩 … | fixed | A:fixed · C:fixed · F:fixed | login--default@mobile.png 세 버튼 같은 윤곽 · 흐린 라벨 · '준비중' 배지, 카카오 노란 채움 없음 · login--default--app-soon-login@mobile.png 설명 '지금은 계정 없이 쓰는 중이에요. 기록… | - |
| Q-024 | Major | 로그인 시트에 가입하면 무엇이 좋은지가 없다 — content.json 의 sheet-body(「기기를 바꿔도 기록이 남아요… | fixed | A:fixed | login--default@mobile.png 제목 아래 '기기를 바꿔도 기록이 남아요'(먹색) → '앱 출시 후 로그인할 수 있어요'(흐린 글) 순서 | - |
| Q-025 | Major | 등록 확인 빈 화면이 「위치 없음」과 「위치는 있는데 근처 후보 0곳」을 같은 문구로 보내, 위에 위치가 보이는데 아래는 위… | fixed | R:fixed | register-confirm--empty@mobile.png · register-confirm--no-candidates@mobile.png | - |
| Q-026 | Minor | 같은 그림 넷(scan-photos-a · empty-records-a · no-location-a · receipt-a)을… | fixed | A:fixed · B:fixed · R:fixed · R:fixed · C:fixed · D:fixed | onboarding--permission-denied@mobile.png(기록장에 끼워지는 사진) · scan--loading@mobile.png(사진 + 쌓이는 썸네일) · scan--empty@mobile.png(빈 액자 + 빈 그릇, 실선 · … | - |
| Q-027 | Minor | 사진 없는 칸의 점선 테두리가 「여기에 올리세요」 업로드 칸처럼 보이고, 반대로 영수증 화면의 점선 상자는 눌리지 않는다 —… | fixed | A:fixed · R:fixed · C:fixed · D:fixed | home--default@mobile.png 하동관 칸 점선 없음 · 종이 면 + 그릇 아이콘 | - |
| Q-028 | Minor | 로딩 뼈대(Skeleton)가 실제 화면 구조와 달라 다 불러오면 화면이 크게 튄다(기록함 · 등록 확인 · 방문 상세 · … | partial | A:partial · B:partial · R:partial · C:partial · D:partial | [A] home 은 일부 고침, login 은 회귀에 가까움(VA-006). 다른 화면은 다른 묶음 / [B] visit-detail.loading: 사진 뼈대 비율 · 배지 · 제목 · 일시 뼈대와 「불러오고 있어요」 글 줄 제거는 됨. 그러나 실제 화면의 「한 줄 평가」 줄 + 칩 세 개 자리, 메뉴 머리(「메뉴」·영수증 추가) · 표 머리 자리, 하단 「기록함으로」 바 자리가 없고 뼈대 세 줄이 칩 자리에 와서 다 불러오면 그 아래가 크게 밀린다(눈대중). / [R] 후보 행 뼈대는 거리 열 · 상호 2줄 · 오른쪽 열로 맞췄다. 그러나 올린 사진 자리는 그릇 아이콘이고 촬영 일시 원장 칸 · 질문 제목 · 위 구분선이 없다(사진·일시가 후보와 같은 요청에서 와서 로딩 중엔 비어 있음). 다 불러오면 사진·원장 칸·제목이 한꺼번에 생겨 화면이 여전히 크게 바뀐다 / [C] C-033 일부 고침(하단 공유 바 · 메뉴 · 방문 행 뼈대 없음), C-024 안 고쳐짐 / [D] map.loading(D-010): 지도 바탕 · 라벨을 그대로 깔아 튐은 없어졌으나 가운데 회색 원(Skeleton)뿐이고 안내 글이 안 보여 핀 없는 지도처럼 읽힌다 — partial. nearby.loading(D-037): 뼈대가 여전히 2줄 · 구분선 없음 · 거리 열 없음 · 행 간격이 실제 행보다 낮다 — not-fixed | rv-q14 |
| Q-029 | Minor | 고아 줄·구 중간 꺾임이 화면 곳곳에 있다(「수 있어요」 「있어요」 「보내요」만 다음 줄 · 「한 / 방문」) — text-… | regressed | A:partial · B:regressed · R:not-fixed · C:regressed · D:fixed | [B] visit-detail.first-saved(B-030): 지난번엔 360 에서만 꺾였는데 도장 그림이 들어오며 390 에서도 「기록은 이 브라우저에만 / 저장돼요 기록 내보내기」로 꺾인다(설명 폭 149.8 / 상자 356). VB-004. 다른 화면은 다른 묶음 몫. / [C] C-049 고침. C-050 은 전엔 390 에서 한 줄이었는데 문장이 늘며 두 크기 모두 구 가운데서 꺾임 → VC-004 | rv-q04 · rv-q12 · rv-q13 |
| Q-030 | Minor | 한 화면에서 같은 말·같은 정보를 두세 번 되풀이한다(확인 필요 배지 · 같은 물음 두 번 · 「메뉴」 두 번 · 자동으로 … | fixed | A:fixed · B:fixed · R:fixed · R:fixed · D:fixed | home--needs-check@mobile.png 행 배지 없음 · home--empty@mobile.png '전체 0건' 없음, 본문 '먹은 식당과 / 시간을 알아서 정리해 둬요' | - |
| Q-031 | Minor | 같은 대상·같은 행동을 다른 말로 부른다(기록함으로/기록함으로 가기/나가기 · 식당 찾기 진입 5가지 · 기록/방문 · 전체… | fixed | B:fixed · C:fixed · D:fixed · F:fixed | visit-detail--empty@mobile.png · design/03-rules/content.json | - |
| Q-032 | Minor | 웹은 사진을 「고르는」데 「찍기」가 섞이고, 「고른 사진만 읽어요」 직후 화면 제목이 준비중 기능 이름인 「사진첩 정리」다 | fixed | A:fixed · R:fixed · F:fixed | scan--default@mobile.png · scan--loading · scan--done · scan--done-first-saved · scan--empty 머리 제목 모두 '고른 사진 정리' | - |
| Q-033 | Minor | 빈 화면·오류 안내 짜임새가 제각각이다 — 제목 없이 회색 본문 한 덩어리 · 오류만 왼쪽 정렬 상자 · 안내보다 소제목이 … | partial | R:fixed · R:fixed · D:partial | [D] D-016 · D-034 fixed. D-039 not-fixed — 안내 「1km 안에는 가본 식당이 없어요」 16px(t5Bold) < 소제목 「가장 가까운 가본 식당」 18px(t6Bold), 가운데 ↔ 왼쪽 정렬 뒤집힘 그대로 | rv-q36 |
| Q-034 | Minor | 확인 창 문구가 무엇이 사라지는지·어떤 방문인지 말하지 않고, 꼴(제목만 두 문장 / 제목+본문 · 물음표 유무)도 창마다 … | fixed | A:fixed · B:fixed | home--demo-edited--demo-exit-confirm@mobile.png '예시에서 바꾼 내용은 지워지고 빈 기록함에서 시작해요. 내 기록은 그대로예요' | - |
| Q-035 | Minor | 버튼 이름이 누른 뒤 결과를 말하지 않는다 — 「건너뛰기」(마지막 장 · 영수증 오류) · 「다음」(전체 지우기) · 「다음… | partial | A:fixed · R:partial · C:fixed · D:fixed | [R] 「건너뛰기」가 「영수증 없이 계속하기」로 바뀌어 무엇을 건너뛰는지는 말한다. 누른 뒤 어디로 가는지(방문 상세 · 기록함)는 여전히 말하지 않는다 | rv-q27 |
| Q-036 | Minor | 누를 수 있는 줄에 눌림 신호(›·선택 원)가 없고, 반대로 못 누르는 칩이 눌려 보인다 · 날짜·시각 칸에 달력·시계 신호… | fixed | B:fixed · R:fixed · C:fixed · D:fixed | visit-detail--editing@mobile.png | - |
| Q-037 | Minor | 방문 상세·고치기의 하단 고정 바가 첫 화면 끝 글자(합계)와 입력 칸을 반쯤 잘라 가린다 · 360 고치기 바는 버튼 둘이… | partial | B:partial | [B] 하단 바 위 그라데이션으로 잘린 줄이 흐려지고(B-014), 360 사진 비율을 낮춰 합계 쪽이 더 보이며, 360 고치기 바는 「저장」 하나(B-039). 그러나 확인 창이 뜨면 바는 숨고 본문 잘림은 남는 문제(B-023)가 이번엔 390 에 보인다 — VB-010. | rv-q18 |
| Q-038 | Minor | 검색칸에 지우기(×) 단추가 없다 — 다른 말로 찾으려면 글자를 하나씩 지우거나 맨 아래 「검색어 지우기」까지 가야 한다 | fixed | R:fixed · C:fixed | register-confirm--find-place-empty@mobile.png | - |
| Q-039 | Minor | 검색 결과 없음 문구가 무엇으로 찾았는지 되짚지 않고 「다른 글자」가 무슨 말인지 모호하다 (식당 찾기 · 검색) | fixed | R:fixed · C:fixed | register-confirm--find-place-empty@mobile.png | - |
| Q-040 | Minor | 단독 주 행동 버튼 자리가 화면마다 다르다(빈 화면은 아래에서 56 · 영수증은 하단 바 · 설정은 내용 중간) — 규칙과 … | fixed | C:fixed | search--empty@mobile.png · place-detail--empty@mobile.png — 단독 주 행동이 하단 바(y 776 부근, 눈대중) · design-rules 13-12 표 「단독 주 행동 자리」에 settings 예외 명시 | - |
| Q-041 | Minor | 되돌릴 수 없는 전체 지우기 확인 창 두 장 어디에도 「먼저 기록 내보내기」 길이 없다 | fixed | C:fixed · F:fixed | settings--default--delete-all-confirm · delete-all-final (@mobile · @mobile-min) — 설명 아래 「먼저 기록 내보내기」 | - |
| Q-042 | Minor | 사진첩 정리 완료가 숫자 한 줄뿐 — 어떤 방문을 찾았는지, 확인 필요가 몇 건인지 안 보이고 기록함에서도 새 방문 표시가 … | partial | A:partial · F:partial | [A] 모양은 들어왔지만 src/screens/scan/index.tsx:30 · 154 가 /api/visits(기록함 전체)에서 앞 4건과 전체 확인 필요 수를 가져와, 이번 스캔에서 찾은 방문이 아님 → VA-013. 기록함 쪽 새 방문 표시는 home.default 캡처에서 확인 못 함(아래 home 항목) / [F] 앞 verify 항목과 같은 판정 — 썸네일 띠가 이번 정리 결과가 아님(VF-001, A 묶음 VA-013 과 같은 뿌리) | rv-q03 |
| Q-043 | Minor | 첫 기록을 남긴 순간이 회색 「이 브라우저에만 저장돼요」 경고성 안내 한 줄로만 끝난다 — 첫 기록 도장 같은 피드백이 없다 | partial | B:partial · F:partial | [B] 안내 상자 왼쪽에 48px 인주 도장 「1」(새 그림, 기존 도장과 같은 인주색·점선 테두리, 움직임 줄이기 대응)이 들어감 — 뜻·크기·품질은 맞다. 그러나 content.json 에 더한 제목 「첫 방문을 남겼어요」가 화면에 없어 도장 옆 글은 여전히 저장 위치 안내뿐이다 — VB-007. / [F] 제안의 제목 「첫 방문을 남겼어요」가 화면에 없어 도장 옆 글이 여전히 경고성 저장 안내뿐(B 묶음 VB-007). 스캔 첫 완료(done-first-saved)는 이 흐름 캡처가 done 으로 열려 확인 못 함 | rv-q16 |
| Q-044 | Minor | 예시 데이터의 방문 횟수가 화면마다 어긋난다(첫 저장인데 「3번째」 · 알림 3번째 ↔ 상세 「처음」 ↔ 근처 1번 방문) | fixed | B:fixed · F:fixed | visit-detail--first-saved@mobile.png | - |
| Q-045 | Minor | 화면 상태가 브라우저 이력과 어긋난다 — 같은 방문 상세가 두 칸 · 「기록함으로」 뒤 뒤로 가기가 지도로 · 식당 찾기·소… | fixed | F:fixed | F1/02~03 주소 ?page=1 · ?page=2(replace) · F2-a/02 · F5-c/02 ?mode=find-place 한 칸 · F5-e/04 /visit-detail/v1?state=default(history.back, 두 칸 … | - |
| Q-046 | Minor | 지도 빈 화면·오류에 「미식 지도」 제목이 없어 어느 화면인지 모른다 | fixed | D:fixed | map--empty@*.png · map--error@*.png | - |
| Q-047 | Minor | 근처 목록 행이 상태마다 정보가 다르고(기본 행엔 방문 수 없음) 평가가 맨 글자라 태그로 안 보이며 평가 없는 행은 높이가… | fixed | D:fixed | nearby--default@*.png | - |
| Q-048 | Minor | 공유 대체 화면이 왜 바로 못 보내는지 말하지 않고 제목도 없으며, 시트에 있던 「금액은 넣지 않았어요」 안내가 빠진다 | fixed | C:fixed | place-detail--share-fallback@mobile.png — 제목 「이미지로 저장」 · 「이 브라우저에서는 바로 보낼 수 없어요. 이미지로 저장한 뒤 보내 주세요」 · 「금액은 넣지 않았어요」 | - |
| Q-050 | Minor | 소개 1·2장은 실사 액자인데 3장만 작은 2D 선 그림이라 그림 언어와 제목 높이가 장마다 다르다 | fixed | A:fixed | onboarding--page-3@mobile.png 그림 액자가 1·2장(onboarding--default@mobile.png)과 같은 크기 · 같은 자리, 제목이 세 장 모두 같은 높이 | - |
| Q-051 | Minor | 소개 3장에서 안심 상자가 「무엇을 하는지」 설명보다 먼저 와 순서가 뒤집혔다 | partial | A:partial | [A] onboarding--page-3@mobile.png 제목 → 설명 → 안심 상자 순서로 바뀜 · onboarding--page-3@mobile-min.png 상자 글 '보지는 / 않아요' 고아 줄 남음 순서는 고쳐짐, 360 balance 처리 안 됨 → VA-002 | rv-q12 |
| Q-052 | Minor | 권한 거부 화면에 권한을 다시 켤 길(설정에서 허용하기)이 없다 (앱 기준 상태) | fixed | A:fixed | onboarding--permission-denied@mobile.png 주 행동 아래 보조 글자 버튼 '설정에서 사진 접근 허용하기' | - |
| Q-053 | Minor | 카카오 버튼만 아이콘이 있고 Apple · Google 버튼은 로고 없이 글자만 있어 비공식 버튼처럼 보인다 | regressed | A:regressed | [A] login--default@mobile.png · @mobile-min.png 세 버튼 모두 로고 자리(왼쪽 들여쓰기)만 비고 로고가 없음 — 전에는 카카오 아이콘이 있었음. src/screens/login/index.tsx:85-87 이 부르는 logo/login-social-{kakao/apple/google}-mark.svg 가 public/assets/2d-graphic/logo/ … | rv-q06 |
| Q-054 | Minor | 계정 옮기기에서 「옮기지 않기」를 누르면 이 브라우저 기록이 어떻게 되는지 알 수 없다 | fixed | A:fixed | login--migrate@mobile.png 설명 '…옮기지 않아도 이 브라우저 기록은 그대로예요' · 보조 버튼 '이 브라우저에만 두기' | - |
| Q-055 | Minor | 스캔 중 큰 「64%」가 무엇의 비율인지 라벨이 없어 「찾은 방문 7건」과 관계가 안 읽힌다 | fixed | A:fixed | scan--loading@mobile.png '사진 27/42장' 라벨 + 64% (27/42 = 64%, 막대와 일치) | - |
| Q-056 | Minor | 스캔 첫 저장 안내에는 방문 상세와 달리 「기록 내보내기」 링크가 없다 | fixed | A:fixed | scan--done-first-saved@mobile.png 안내 상자 안 밑줄 링크 '기록 내보내기' | - |
| Q-057 | Minor | 확인 필요 보기의 두 행이 날짜 말고는 구별 단서가 없다 | fixed | A:fixed | home--needs-check@mobile.png '20:40 · 사진 1장' / '21:10 · 사진 0장' | - |
| Q-058 | Minor | 「방문 한 건을 열어 식당을 정해 주세요」가 「한 건만」으로 읽히고 무엇을 누를지 모호하다 | fixed | A:fixed | home--needs-check@mobile.png '방문을 눌러 식당을 정해 주세요' | - |
| Q-059 | Minor | 채운 버튼 모서리가 하단 주 행동은 각진 r1, 창·시트 안은 둥근 모서리로 두 가지다(규칙 없음) | not-fixed | A:not-fixed | [A] 규칙(design-rules 13-3)은 정해졌고 코드가 SEED 기본 모서리에 덮이는 것으로 보임. scan.default.app-soon-scan-all 에서도 같음 | rv-q01 |
| Q-060 | Minor | 상호 위 배지 「3번째」가 무엇의 3번째인지 바로 안 읽힌다(「3번째 방문」) | fixed | B:fixed | visit-detail--default@mobile.png · visit-detail--save-blocked@mobile.png | - |
| Q-061 | Minor | 메뉴 표에서 이름(보통 굵기)보다 단가(굵게)가 더 진하다 | fixed | B:fixed | visit-detail--default@mobile.png · visit-detail--default@mobile-min.png | - |
| Q-062 | Minor | 자동으로 정함의 「맞아요」·「다른 곳인가요?」 두 버튼 모양이 다르고 안내 상자 밖에 떨어져 있다 | fixed | B:fixed | visit-detail--auto-decided@mobile.png · design/05-review/quality-r1/verify/evidence/VB-003--visit-detail--auto-decided@mobile-min--audit.js… | - |
| Q-063 | Minor | 「이 시각은 사진을 찍은 때가 아닐 수 있어요」가 이유도, 고칠 방법도 말하지 않는다 | fixed | B:fixed | visit-detail--unmatched@mobile.png | - |
| Q-064 | Minor | 식당 미정 방문의 메뉴 칸에 「영수증 추가」가 없는데 이유를 알려 주지 않아 막다른 칸처럼 보인다 | fixed | B:fixed | visit-detail--unmatched@mobile.png · visit-detail--unmatched-kept@mobile.png | - |
| Q-065 | Minor | 식당 미정 + 첫 저장 화면에 같은 모양 회색 안내 상자 둘이 붙어 뜻·중요도가 같은 무게로 읽힌다 | fixed | B:fixed | visit-detail--unmatched-first-saved@mobile.png | - |
| Q-066 | Minor | 입력 오류가 여러 곳일 때 요약·첫 오류로 이동이 없고, 셋째 오류는 하단 바에 가리며 수량 오류 문구 위치가 모호하다 | fixed | B:fixed | visit-detail--editing-invalid@mobile.png · visit-detail--editing-invalid@mobile-min.png | - |
| Q-067 | Minor | 흐릿하게 읽힌 영수증 줄은 지우기만 되고 값을 고칠 수 없다 | fixed | R:fixed | receipt--result-row-edit@mobile.png · @mobile-min.png | - |
| Q-068 | Minor | 영수증 결과 표의 합계가 단가 열과 오른쪽 끝이 48 어긋난다 | fixed | R:fixed | design/05-review/quality-r1/verify/evidence/vr-receipt-total--receipt--result@mobile--audit.json | - |
| Q-069 | Minor | 영수증 결과가 통째로 틀렸을 때 다른 사진을 다시 고를 길이 화면에 없다 | partial | R:partial | [R] 「다른 사진 고르기」가 생겼지만 썸네일 옆 안내 묶음 안 ghost 버튼(배경 투명 · 바탕 대비 1:1 · 좌우 여백 0)이라 소제목처럼 보이고, 제안한 하단 바 2단 자리가 아니다 (VR-003) | rv-q22 |
| Q-070 | Minor | 최근 검색어를 하나씩·전체 지울 방법이 없다 | fixed | C:fixed | search--default@mobile.png — 칩마다 ×(recent-delete 48×48), 머리 오른쪽 「모두 지우기」(recent-clear-all 높이 48) — 측정: design/05-review/quality-r1/verify/e… | - |
| Q-071 | Minor | 검색 첫 화면의 방문 목록에 구역 머리가 없어 최근 기록인지 검색 결과인지 알 수 없다 | fixed | C:fixed | search--default@mobile.png — 「최근 기록」 머리 | - |
| Q-072 | Minor | 검색 방문 행의 둘째 줄이 행마다 메뉴·금액·「메뉴 기록 없음」으로 종류가 바뀐다 | fixed | C:fixed | search--default@mobile.png — 둘째 줄이 메뉴로 고정, 메뉴 없으면 「메뉴 기록 없음」 | - |
| Q-073 | Minor | 검색 결과 「4건」이 식당 1곳 + 방문 3번을 합친 수라 무엇을 센 것인지 알기 어렵다 | fixed | C:fixed | search--results@mobile.png — 「식당 1곳 · 방문 3건」 | - |
| Q-074 | Minor | 식당 상세에 분류(한식·냉면)와 위치(지도에서 보기)가 없다 | fixed | C:fixed | place-detail--default@mobile.png — 「한식 · 냉면 · 3번 방문 · 마지막 방문 8월 19일」 + 「지도에서 보기」 | - |
| Q-075 | Minor | 공유 카드의 「좋음」이 무엇에 대한 말인지 받는 사람은 알 수 없다 | fixed | C:fixed | place-detail--default--share-card@mobile.png · place-detail--share-fallback@mobile.png — 「평가 좋음」 | - |
| Q-076 | Minor | 설정 구역 머리와 첫 줄 간격이 구역마다 8 · 12 로 다르다 | fixed | C:fixed | 서비스 머리 끝 623 → 첫 줄 635(12), 정보 머리 끝 953 → 첫 줄 965(12) — 측정: design/05-review/quality-r1/verify/evidence/VC-set--settings--default@mobile--a… | - |
| Q-077 | Minor | 내보내기 알림 띠가 화면 좌우 여백 밖으로 나오고, 넣은 확인 아이콘이 그려지지 않는다 | fixed | C:fixed | 내보내기 띠 x16 · 폭 358 — 측정: design/05-review/quality-r1/verify/evidence/VC-etoast--settings--default--export-toast@mobile--audit.json · 13-4 대… | - |
| Q-078 | Minor | 「기록을 내보냈어요」가 파일 이름·저장 위치를 말하지 않는다 | fixed | C:fixed | settings--default--export-toast@mobile.png — 「내려받기 폴더에 저장했어요 (gourmet-log-export.json)」 | - |
| Q-079 | Minor | 지도 핀에 방문 수 숫자만 있고 식당 이름이 없어 하나씩 눌러 봐야 안다 | fixed | D:fixed | map--default@*.png | - |
| Q-080 | Minor | 2회 핀과 3회 핀 지름이 같아 「핀 크기 = 방문 수」 원칙(SCR-10)과 어긋난다 | fixed | D:fixed | src/components/custom/PinMarker/index.tsx diameter() · map--default@*.png | - |
| Q-081 | Minor | 핀 시트 방문 행 날짜가 「19 / 수」뿐이라 몇 월 방문인지 알 수 없다 | fixed | D:fixed | map--default--pin-sheet@*.png | - |
| Q-082 | Minor | 빈 지도 문구 「식당을 정한 방문」이 앱 안 말이고 버튼이 기록함에서 할 일을 말하지 않는다 | fixed | D:fixed | map--empty@*.png | - |
| Q-083 | Minor | 지도 오류 문구가 원인 단서·대안 길(기록함에서 보기)을 주지 않고 버튼과 같은 말을 되풀이한다 | fixed | D:fixed | map--error@*.png | - |
| Q-084 | Minor | 재방문 알림의 핵심인 평가 3종이 접힌 상태에서 안 보이고 펼칠 단서가 없으며 목업 안내도 펼친 뒤에만 나온다 | fixed | D:fixed | revisit-notification--default@*.png | - |
| Q-085 | Minor | 알림 펼친 뒤 접기 버튼에 눌림 면이 남아 카드 모서리에 각진 회색 네모가 붙어 보인다 | fixed | D:fixed | revisit-notification--default--notification-actions@*.png | - |
| Q-086 | Minor | 근처 「가까운 순이에요」 아래 구분선만 진한 먹선이라 다른 선과 모양이 다르다 | fixed | D:fixed | nearby--default@*.png | - |
| Q-087 | Minor | 근처 목록이 어디를 기준으로 잰 거리인지 말하지 않는다 | fixed | D:fixed | nearby--default@*.png · 측정: design/05-review/quality-r1/verify/evidence/vd-nearby-default--nearby--default@mobile-min--audit.json | - |
| Q-088 | Minor | 1km 넘는 거리가 「2,400m」로 나온다(km 표기 필요) | fixed | D:fixed | nearby--empty@*.png | - |
| Q-089 | Minor | 「가까운 곳에는 가본 식당이 없어요」가 반경 기준을 말하지 않는다 | fixed | D:fixed | nearby--empty@*.png | - |
| Q-090 | Minor | 내보내기 토스트가 이어서 연 전체 지우기 확인 창 위에서 딤에 덮이지 않고 그대로 보인다 | fixed | C:fixed · F:fixed | settings--default--delete-all-confirm@mobile.png 에 토스트 없음 · src/ui/ConfirmDialog.tsx 가 열릴 때 dismissResultToast() | - |
| Q-091 | Minor | 권한 없음 안내가 「사진이나 영수증을 올려 주세요」라는데 도착한 빈 기록함에는 영수증 길이 없다 | fixed | A:fixed · F:fixed | onboarding--permission-denied@mobile.png 안내 '…기록함에서 사진을 골라 주세요' | - |
| Q-092 | Minor | 메뉴가 있는 방문에서 「한 줄 평가」 칩이 첫 화면 아래라 누른 결과가 안 보인다 | fixed | F:fixed | F8-b/01~03-visit-detail(@mobile-min).png — 평가 칩이 이름 · 일시 아래(390 y≈537 · 360 y≈473, 첫 화면 안), 메뉴 표 위 | - |
| Q-093 | Minor | 같은 「사진 고르기」가 한 장일 때 소개 3장은 자동 정리, 빈 기록함은 등록 확인으로 가 식당 확인 기회가 달라진다 | fixed | A:fixed · F:fixed | src/screens/onboarding/index.tsx:43 items.length === 1 ? '/register-confirm' : '/scan' · flows.md 74행 장수 규칙 | - |

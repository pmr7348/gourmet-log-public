# 수정 확인 — 묶음 F (UX 흐름)

- 대상: design/04-build/flow-strips-r2/ 시나리오 52개 · 캡처 386장(390 = 기본 · 360 = @mobile-min), r1(flow-strips/)과 비교
- 점수: 이 묶음은 흐름 판정만 한다(3단계 점수 없음 — 화면별 점수는 A~D · R 묶음)
- 수정 확인: fixed 20 · partial 5 · not-fixed 0 · regressed 0 · keep-contract 1(Q-049)
- 새 이슈: Critical 0 · Major 4 · Minor 8 · Polish 1

## 보고된 관찰 판정 — 새 사진 첫 방문에 「3번째 방문」
- 판정: 실제 사용자에게는 생기지 않음 — 버그 아님
- 근거: F2/04-visit-detail--default-toast · F2-undo/04 — 흐름이 /home?state=default(캡처용 fixture 모드, 예시 기록 13건)에서 시작해 고른 후보 「삼청수제비」에 이미 예시 방문 2건(v10 2026-05-20 · v11 2026-04-11)이 있다. 등록 확인 후보 줄도 「2번 방문」이라고 보였다. 코드: mocks/data/db.ts nthOf = 같은 placeId 이고 at ≤ 이 방문 at 인 방문 수 → 3 이 맞다. 공개본(real 모드)은 loadStore("real") 이 빈 기록으로 시작하고 후보의 방문 수 · nth 모두 실제 기록(db.visits)만 세므로 첫 방문은 nth 1 → 「첫 방문」. F5-e 에서 방문 0번 「삼청동 카페 온」으로 바꾸면 「첫 방문」이 뜨는 것으로도 계산이 확인된다
- 메모: 캡처 데이터에서 「새 기록 = 첫 방문」으로 보이게 하려면 흐름을 방문 없는 식당 후보로 고르거나 real 모드로 찍어야 한다(캡처 쪽 몫)

## 수정 확인

| 루트 | 판정 | 근거 | 메모 |
|---|---|---|---|
| Q-091 | fixed | F1-b/01-onboarding--permission-denied.png · @mobile-min.png — 「사진 접근을 허용하지 않아도 괜찮아요. 기록함에서 사진을 골라 주세요」 | 영수증 언급 제거 |
| Q-019 | fixed | F2-b/02-register-confirm--find-place-empty(@mobile-min).png 안내 문구 · F2-b-leave/02-visit-detail--unmatched-toast(@mobile-min).png (/visit-detail/v20 unmatched + 「식당을 정하지 못한 방문으로 남겼어요」) | 계약대로 고르지 않고 나가면 식당 빈 방문을 남김. 안내와 동작이 일치 |
| Q-093 | fixed | 코드 src/screens/onboarding/index.tsx pickPhotos — items.length === 1 이면 /register-confirm, 아니면 /scan (F2-c 와 같은 규칙). F1 캡처는 3장이라 scan 경로만 보임 | 한 장 갈래는 캡처에 없음 — 코드로 판정 |
| Q-042 | partial | F1/05-scan--done · F2-c2/03-scan--done (@mobile-min) | 앞 verify 항목과 같은 판정 — 썸네일 띠가 이번 정리 결과가 아님(VF-001, A 묶음 VA-013 과 같은 뿌리) |
| Q-002 | fixed | F3/06-visit-detail--after-attach(@mobile-min).png (visit-picker 시트 — 가까운 날짜 · 새 방문 만들기) · F3-b/04-receipt--result.png (붙일 방문 줄) · F3-b/05-…png · F3-attach-toast/02 (replace-confirm 더하기·바꾸기·취소) · F3-attach-toast/04-after-undo (되돌리기로 원래 메뉴 복원) · 코드 handlers /api/receipt/attach: visitId 없으면 db.visits[0] 이 아니라 새 방문 | 묻지 않고 덮어쓰기 해소. 시트가 결과 화면 줄과 겹치는 이중 질문은 VF-003(Minor) |
| Q-032 | fixed | F3/03 · F3-a/01 · F1/04~05 · F10-a/01 머리 「고른 사진 정리」 | 앞 verify 항목과 같은 판정(중복 기록) |
| Q-022 | fixed | F4/07-after-back-2(@mobile-min).png (/search?q=%EC%9D%84%EC%A7%80 결과 복원) · F4-b/03-search--after-back.png · 코드 src/screens/search/index.tsx replaceState ?q= · addRecent(q) | 최근 검색어 반영(F-034)은 코드로만 확인 |
| Q-001 | fixed | F5-auto/02-register-confirm--default(@mobile-min).png (그 방문 사진 · 7월 21일 13:00) · F5-e/03-register-confirm--default.png (8월 19일 12:20) · F5-c/02 · F5-d/02 (위치 없는 방문은 거리 후보 없이 식당 찾기) · 코드 handlers candidatesBody(visitId) |  |
| Q-004 | fixed | F5-e/02-visit-detail--more-sheet(@mobile-min).png 「고치기 · 식당 바꾸기 · 지우기」 · F5-e/04 · F5-e/05 (바꾸기 + 되돌리기) | F5/07 에서 저장 토스트가 이 줄을 덮는 문제는 VF-006 |
| Q-005 | fixed | F5-h/02-visit-detail--more-sheet (unmatched 고치기 · 지우기) · F5-g/01 보조 「식당 없이 두기」 · F5-g/02 토스트 | unmatched-kept 도착 화면은 캡처 데이터 한계로 흐름에서 안 보임 — B 묶음 화면 캡처로 확인 몫 |
| Q-010 | fixed | F5/04 · F5-b/01 금액 칸 「15,000 원」 · F5-f/02 · F5-f/04 합계 잠김 + 「메뉴 합으로 자동 계산돼요」 · F5-edit-toast/03 (12,000원 저장) | 메뉴 줄이 있으면 합계 직접 입력이 없어 어긋난 합계가 만들어지지 않음. 줄을 처음 더할 때 원래 합계가 사라지는 문제는 VF-009 |
| Q-017 | fixed | F5-c/02-register-confirm--after-set-place (/register-confirm/v3?mode=find-place) · F5-d/02-register-confirm--after-bundle (바로 식당 찾기) | F6-b 1건 갈래는 캡처가 2건 갈래라 코드(goNeeds)로만 — 같은 register-confirm 경로 |
| Q-018 | partial | F5-c/02 · F5-d/02 — 위치 없는 방문의 찾기 목록에 거리 · 「가장 가까워요」 · 「근처 식당 보기」 줄 없음, 머리 「자주 간 곳」. 코드 FindPlace: 근처 보기 줄은 검색어가 있을 때만 | 머리는 「자주 간 곳」인데 목록은 거리순(placesBody sort distance)이라 방문 0번 「삼청동 카페 온」이 둘째 — 머리말이 사실과 다름(VF-007) |
| Q-020 | fixed | F2/04 place-set · F2-b-leave/02 left-unmatched · F5/06 · F5-edit-toast/03 edit-saved · F5/09 · F5-h/04 delete-done · F5-auto/03 · F5-e/04 place-changed · F5-c/03 place-decided · F5-g/02 keep-without-place · F3-attach-toast/03 receipt-attached · F9/06 delete-all-done — 되돌리기 동작 확인(F2-undo · F2-b-leave · F3-attach-toast · F5-e · F5-edit-toast · F5-g · F5-h) | 토스트 자리 문제(주 행동 · 시트 덮음)는 VF-002 · VF-006 |
| Q-021 | fixed | 코드 src/screens/visit-detail/Editor.tsx setBlocker(dirty 면 leave-confirm) · src/lib/router.tsx popstate 에서 이동을 되돌리고 blocker 호출 | 흐름 캡처에 고치기 중 브라우저 뒤로 가기 단계가 없어 코드로만 판정 |
| Q-007 | partial | F5/08 · F5-h/03 지우기 확인(취소 위 · 지우기 아래, 틈 8 · 취소 윤곽) — 측정 design/05-review/quality-r1/verify/evidence/VF-005--visit-detail--default--delete-confirm@mobile--audit.json (취소 y419 · 지우기 y479 · 둘 다 x 43.5 폭 303) · F9/04 · F9/05 · demo/02 도 같은 세로 배치 | 창마다 순서가 뒤바뀌던 문제(F-025 · B-020)는 모든 창이 「위 안전 · 아래 실행」으로 같아져 풀렸고 틈 0 · 윤곽 안 보임도 고쳐짐. 그러나 확정 규칙 13-1(가로 두 칸 · 왼쪽 안전 · 오른쪽 실행)과 다르게 그려짐 — VF-005(VA-015 · VC-001 과 같은 원인) |
| Q-003 | partial | F7/04-place-detail--share-card-sheet(@mobile-min).png (공유하기 + 이미지로 저장 · 손잡이) · F7/05 (공유 창 없을 때 대체 화면) · F7-a/02-place-detail--after-save-image (「이미지를 저장했어요」 토스트) · 코드 src/lib/shareImage.ts | 카드 이미지 저장 · 공유 동작은 생김. 남은 것: 사진 없는 식당의 share-photo-pick 누름 처리(C 묶음 판정과 같음) · 시트 닫기 버튼 없음 · 저장 토스트가 주 버튼을 덮음(VF-011) |
| Q-044 | fixed | F8/01 · F8-a/01 알림 「3번째」 · F8-a/02-visit-detail--default 「3번째 방문」 · F6/04 · F6-a/02 근처 「3번 방문」 · F7/03 식당 상세 「3번 방문」 · 코드 db.ts visitRecs v15 · v16 추가 · nthOf | 보고된 관찰(새 사진 첫 방문에 「3번째 방문」)은 버그가 아님 — 아래 VF 보고 관찰 판정 참고 |
| Q-092 | fixed | F8-b/01~03-visit-detail(@mobile-min).png — 평가 칩이 이름 · 일시 아래(390 y≈537 · 360 y≈473, 첫 화면 안), 메뉴 표 위 |  |
| Q-049 | keep-contract | F6-b/01-nearby--no-places(@mobile-min).png — ?state=no-places 주소로만 열림 · flows.md F6-b 단계 2 유지 | keep-contract — 확인만 |
| Q-023 | fixed | F9-login/02-login--default(@mobile-min).png (세 버튼 같은 윤곽 + 준비중 배지) · F9-login/03-login--app-soon-dialog (지금 되는 일 한 줄) · F10-a/01 scan.default 주소 전용(flows.md 웹 배포 라운드 표) · F10/02 닫기 하나 | 출시 소식 받기 없음(결정대로). 로고 누락 · 마침표 빠짐은 A · C 묶음 별건 |
| Q-031 | fixed | F1/05 · F5-a/01 · F2-b-leave/02 하단 「기록함으로」 한 이름 · F5-a/01 「이 방문을 찾을 수 없어요」 · F9/04~05 「모두」 통일 · F6-a/02 「위치 허용하기」 · F7/03 「한 장으로 공유하기」 · F7/04 「공유하기 · 이미지로 저장」 | 식당 찾기 진입은 정하기(식당 빈 방문) · 바꾸기(정해진 방문) · 찾기(목록에 없을 때) 세 동사로 정리됨 |
| Q-041 | fixed | F9/04-settings--delete-all-dialog · F9/05-settings--delete-all-final-dialog (@mobile-min) — 두 창 모두 「먼저 기록 내보내기」 링크 상자 | 상자가 창 안쪽 여백을 무시하는 배치는 C 묶음 VC-002 |
| Q-043 | partial | F12-a/01-visit-detail--first-saved(@mobile-min).png — 안내 상자 왼쪽 「1」 인주 도장 그림(48px, SealStamp 와 같은 인주 빨강 · 점선) · 뜻 · 크기 · 자리 맞음 | 제안의 제목 「첫 방문을 남겼어요」가 화면에 없어 도장 옆 글이 여전히 경고성 저장 안내뿐(B 묶음 VB-007). 스캔 첫 완료(done-first-saved)는 이 흐름 캡처가 done 으로 열려 확인 못 함 |
| Q-045 | fixed | F1/02~03 주소 ?page=1 · ?page=2(replace) · F2-a/02 · F5-c/02 ?mode=find-place 한 칸 · F5-e/04 /visit-detail/v1?state=default(history.back, 두 칸 안 남음) · F2/05 /home?state=default(처음 기록함 칸으로 go) · F13/05 뒤로 = 앱 밖(r1 은 지도) · 코드 router goToLibrary · goBackTo | F5-c 캡처의 /visit-detail/v1 → v3 는 unmatched 시나리오가 v1 주소에 v3 데이터를 싣는 캡처 탓. 소개 장 번호는 0부터(?page=2 = 셋째 장) — 계약 예시 ?page=3 과 숫자만 다름. 설정에서 연 소개의 건너뛰기 이력 겹침은 VF-013(별건) |
| Q-090 | fixed | F9/03-settings--export-toast → F9/04-settings--delete-all-dialog(@mobile-min) — 확인 창이 뜨자 내보내기 토스트가 사라짐 · 코드 ConfirmDialog 열릴 때 dismissResultToast | BottomSheet 쪽은 같은 처리가 없어 VF-006 |

## 새 문제 · 회귀

| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| VF-001 | F1#5 scan.done · F2-c2#3 (scan.done · done-first-saved) | both | flow | Major | pyramid-2 · usability:정확성 · prd | 정리 완료의 「찾은 방문 썸네일 띠」가 이번에 찾은 방문이 아니라 기록 전체의 최신 4건을 보인다. F1#5 는 「사진 3장에서 방문 1건을 찾았어요」인데 썸네일이 4장(고성막국수 · 을지면옥 · 부촌육회 · 장소를 못 찾음)이다. 코드: scan/index.tsx 가 /api/visits 전체를 받아 slice(0,4) 한다. 「확인 필요 n건」 줄도 전체 기록 기준이라 정리가 만든 방문(모두 자동으로 식당을 정함)과 무관한 건수다. 기록이 이미 있는 사람이 올리기 시트로 여러 장을 고르면 찾은 방문과 다른 사진을 결과로 보게 된다 (첫 실행 빈 기록에서만 우연히 맞다) 같은 뿌리: A 묶음 VA-013(done-first-saved) | /api/scan/status 의 done 응답에 이번 정리로 만든 방문 id 목록을 실어 그 방문만 띠에 보이고(최대 4 + n), 확인 필요 줄은 이번 정리에서 생긴 식당 빈 방문 수로 센다 | prototype-builder | 없음 |
| VF-002 | F2-b-leave#2 visit-detail.unmatched (register-confirm.default.left-unmatched-toast) · 같은 하단 바를 쓰는 unmatched 계열 토스트 | both | visual | Major | law:피츠의 법칙 · usability:행동유도성 · ui-detail:F · pyramid-3 | 고르지 않고 나가 식당 빈 방문 상세에 도착하면 결과 토스트가 하단 주 행동 「식당 정하기」 버튼 위쪽을 덮는다. 390: 토스트 y 676~744 · 버튼 y 720~772 → 24px 겹침(버튼 높이 52 의 46%). 360: 토스트 632~700 · 버튼 676~728 → 24px 겹침. 버튼 글자가 반쯤 가려지고 6초(되돌리기 있는 토스트) 동안 주 행동 윗부분을 누르면 토스트가 눌린다. 토스트 위치 규칙(바 윗면 + x3)이 버튼 한 개짜리 바 높이를 기준으로 잡혀, 버튼 아래 보조 줄(식당 없이 두기 · 기록함으로)이 있는 3단 바에서 어긋나는 것으로 보인다 — 측정: design/05-review/quality-r1/verify/evidence/VF-002--register-confirm--default--left-unmatched-toast@mobile--audit.json · …@mobile-min--audit.json 같은 뿌리: B 묶음 VB-002(keep-without-place-toast) · R 묶음 VR-001(left-unmatched-toast) — 흐름에서는 F3-picker#3 · F5-g#2 에서도 같은 겹침이 보인다 | 토스트 영역 하단 기준을 실제 하단 고정 바 요소의 윗면(getBoundingClientRect().top) + x3 으로 잡는다. unmatched · unmatched-kept · first-saved 계열 모든 하단 바 높이에서 겹침 0 을 measure 로 확인 | prototype-builder | 없음 |
| VF-003 | F3#5→#6 receipt.result (기록함에서 연 영수증) · visit-picker | both | flow | Minor | usability:예측가능성 · usability:단축성 · law:힉스의 법칙 | 기록함에서 연 영수증 결과 화면이 맨 위에 「을지면옥 · 8월 19일 >」 줄과 하단 주 버튼 「이 방문에 붙이기」를 보여 이미 붙일 방문이 정해진 것처럼 읽히는데, 버튼을 누르면 「어느 방문에 붙일까요」 시트가 같은 질문을 다시 한다(코드: targetId 가 없으면 onAttach 가 늘 setPicker). 「이 방문」이 가리키는 것과 실제 동작이 다르고 한 번 더 고른다 | 둘 중 하나로 맞춘다 — (a) 주 버튼은 위 줄에 보인 방문(가까운 날짜)에 바로 붙이고, 다른 방문은 위 줄(>)을 눌러 시트에서 고른다, 또는 (b) 기록함 진입에서는 위 줄을 빼고 주 버튼 이름을 「붙일 방문 고르기」로 바꾼다. 어느 쪽이든 flows.md F3 단계 4 문장을 같은 뜻으로 고친다 | structure-builder · prototype-builder · ux-writer | 필요 |
| VF-004 | receipt.result-for-visit.replace-confirm (F3-b#5 · F3-attach-toast#2) | both | writing | Minor | writing:원칙1 · usability:이해가능성 | 확인 창 제목이 「메뉴를 영수증 내용으로 바꿀까요?」로 바꾸기만 묻는데, 가장 강한 버튼(위 먹색)은 「더하기」, 바꾸기는 윤곽 버튼이다. 제목의 예/아니오 질문에 답하려는 사람이 제일 강한 버튼을 「네, 바꾸기」로 읽고 누를 수 있다(design-rules 13-1 은 제목이 묻는 행동 = 실행 버튼 구조) | 제목을 두 선택지를 함께 묻는 꼴로 — 예 「이미 있는 메뉴를 어떻게 할까요?」, 설명 「영수증 메뉴를 더하거나, 영수증 내용으로 바꿀 수 있어요」. 버튼 이름 「더하기 · 바꾸기 · 취소」는 그대로 | ux-writer | 필요 |
| VF-005 | visit-detail.default.delete-confirm (F5#8) · visit-detail.unmatched.delete-confirm (F5-h#3) — settings · demo 창과 같은 원인 | both | visual | Major | usability:일반화 가능성 · law:피츠의 법칙 · prd | 방문 지우기 확인 창 두 버튼이 세로로 쌓인다 — 「취소」 x 43.5 y 419 폭 303, 「지우기」 x 43.5 y 479 폭 303(360: 지우기 y 457 폭 276). design-rules 13-1 은 「가로 두 칸 같은 너비 · 왼쪽 안전 · 오른쪽 실행 · 세로로 쌓지 않는다」. 코드(.confirm-dialog__footer flex-direction: row)는 가로를 의도하지만 SEED ContentDialog.Footer 스타일이 이겨 세로로 그려지는 것으로 보인다. 확정 규칙과 다른 화면이 모든 확인 창에 보인다 — 측정: design/05-review/quality-r1/verify/evidence/VF-005--visit-detail--default--delete-confirm@mobile--audit.json · …@mobile-min--audit.json. 같은 뿌리: A 묶음 VA-015(예시 끝내기) · C 묶음 VC-001(전체 지우기) | ContentDialog.Footer 의 SEED 기본 배치를 이기도록 선택자 우선순위를 올리거나(Footer 안에 HStack 을 두고 그 안에 버튼) 렌더 결과를 measure 로 확인한다. replace-confirm 만 세로 셋 예외 | prototype-builder | 없음 |
| VF-006 | F5#6→#7 visit-detail.default 저장 토스트 + more-sheet (같은 코드: home 올리기 시트 · place-detail 공유 시트) | both | flow | Major | usability:예측가능성 · law:피츠의 법칙 · pyramid-3 | 고친 내용을 저장한 뒤(토스트 6초) 곧바로 더 보기를 열면 「고친 내용을 저장했어요 · 되돌리기」 토스트가 시트 위에 그대로 떠 둘째 줄 「식당 바꾸기」를 덮는다(F5/07-visit-detail--more-sheet-2.png · @mobile-min). design-rules 13-4 「확인 창 · 시트 위에는 서지 않는다(열리면 즉시 닫힘)」 위반. 코드: 확인 창(ConfirmDialog)과 영수증 visit-picker 는 열 때 dismissResultToast 를 부르지만 visit-detail 더 보기 · home 올리기 · place-detail 공유 BottomSheet 는 onOpenChange 에 이 처리가 없다. 시트 줄 대신 토스트의 「되돌리기」를 누르면 방금 저장한 값이 되돌려진다 | 앱의 모든 BottomSheet 를 여는 자리(visit-detail more · home upload · place-detail share · map pin-sheet)에서 열릴 때 dismissResultToast() 를 부른다. 또는 토스트 층을 시트 딤 아래로 둔다 | prototype-builder | 없음 |
| VF-007 | register-confirm.find-place (위치 없는 방문 · F5-c#2 · F5-d#2) | both | writing | Minor | usability:정확성 · writing:원칙8 | Q-018 수정으로 위치를 모를 때 목록 머리가 「자주 간 곳」이 됐지만 목록은 여전히 거리순(handlers placesBody 가 distance 로 정렬)이다. 그래서 「자주 간 곳」 바로 아래 둘째 줄이 방문 0번 「삼청동 카페 온 · 지난 방문 없음」이고, 3번 간 을지면옥 · 들기름막국수가 그 뒤다. 머리말이 정렬 기준과 다르다 | 위치가 없으면 목록을 방문 수 내림차순(같으면 최근 방문순)으로 정렬하고 방문 0번 식당은 뒤로 보낸다. 또는 머리말을 실제 기준(예: 「식당 목록」)으로 바꾼다 | prototype-builder | 없음 |
| VF-008 | visit-detail.unmatched ↔ visit-detail.default (같은 방문 v3 · F5-c#1→#3) | both | writing | Minor | writing:원칙6 · usability:일반화 가능성 | 같은 방문(찍은 시각을 모름)의 시각 안내가 식당을 정하기 전에는 「사진에 찍은 시각이 없어 올린 시각으로 적었어요 고치기」, 정한 뒤에는 「이 시각은 사진을 찍은 때가 아닐 수 있어요 고치기」로 바뀐다. 사실은 같은데 앞은 단정, 뒤는 추정이라 식당을 정하면 시각 정보가 달라진 것처럼 읽힌다 | timeUncertain 안내 문구를 상태와 상관없이 한 키로 맞춘다(ux-writer — 둘 중 정확한 쪽 하나) | ux-writer | 필요 |
| VF-009 | visit-detail.editing-no-menu (F5-f#1→#2) | both | flow | Minor | usability:사전방지성 · pyramid-2 · prd | 합계만 있던 방문(18,000원)에서 「메뉴 더하기」를 누르는 순간 합계 칸이 잠긴 「0원」으로 바뀌고 18,000원이 사라진다. 두 메뉴 중 하나만(물냉면 9,000) 적고 저장하면 합계가 9,000원으로 줄어든다. 알림 없이 앞서 적은 합계를 지운다(flows F5-f 「줄을 더하면 합계는 줄 합」대로지만 원래 합계를 잃는 경우를 다루지 않음) | 원래 합계가 있는 방문에 첫 줄을 더하면 합계 칸 아래에 「원래 합계 18,000원」을 보조 줄로 남기고, 줄 합과 다르면 저장 전에 어느 값을 쓸지 묻는다. 또는 줄 합이 원래 합계보다 작으면 원래 합계를 유지한다 — flows F5-f 에 규칙을 적는다(structure-builder) | structure-builder · prototype-builder | 필요 |
| VF-010 | visit-detail.editing-invalid (F5-b#3→#4) | both | ux | Polish | usability:오류감지성 · llm-inferred | 빈 메뉴 이름에 「물냉면」을 적어 고친 뒤에도 빨간 테두리와 「메뉴 이름을 적어 주세요」가 저장을 누를 때까지 남는다. 고쳤는지 알 수 없어 다시 확인하게 된다 | 칸 값이 규칙을 채우면 그 칸 오류 표시를 바로 지운다(저장 때 다시 검사) | prototype-builder | 없음 |
| VF-011 | place-detail.share-fallback 이미지 저장 토스트 (F7-a#2) | both | visual | Minor | law:피츠의 법칙 · ui-detail:F | 「이미지로 저장」을 누르면 뜨는 「이미지를 저장했어요」 토스트가 주 버튼 바로 위에 붙어 버튼 윗부분을 덮는다(눈대중 — 390 토스트 아래끝이 버튼 윗면보다 아래, 360 도 같음). 되돌리기가 없는 4초 토스트라 과업은 막지 않지만 13-4 「바 윗면 + x3 · 주 행동과 겹치지 않음」과 다르다. 토스트가 한 줄인데 높이가 결과 토스트보다 낮아 붙어 보인다 | VF-002 와 같은 고침(토스트 아래 기준을 실제 하단 바 윗면 + x3)으로 함께 맞추고 measure 로 겹침 0 확인 | prototype-builder | 없음 |
| VF-012 | home.demo-edited.demo-exit-confirm (demo#2→#3) | both | writing | Minor | writing:원칙8 · usability:예측가능성 | 예시 끝내기 확인 창 본문이 「예시에서 바꾼 내용은 지워지고 빈 기록함에서 시작해요. 내 기록은 그대로예요」인데, 끝내기를 누르면 빈 기록함이 아니라 소개(onboarding)가 열린다(demo/03-onboarding--after-exit). 실제 기록이 있으면 그 기록이 든 기록함이 열려 「빈 기록함」도 아니다. 두 갈래 모두 문장과 도착이 다르다(flows 「예시 모드」 단계 2 · F11). A-036 제안 문구를 그대로 옮기며 생긴 어긋남 | 도착을 말하지 않거나 두 갈래에 맞는 말로 — 예 「예시에서 바꾼 내용은 지워져요. 내 기록은 그대로예요」 또는 「…지워지고 처음 화면으로 돌아가요」 | ux-writer | 필요 |
| VF-013 | F11#3→#4 onboarding(?from=settings) 건너뛰기 → settings | both | flow | Minor | usability:예측가능성 · usability:일반화 가능성 · llm-inferred | 설정에서 연 소개의 「건너뛰기」가 소개 칸을 설정으로 replace 해 이력이 [설정, 설정]이 된다. 설정에서 뒤로 가기를 누르면 같은 설정 화면이 한 번 더 나와(/settings?state=default) 두 번 눌러야 앞 화면에 닿는다. Q-045(F-016)에서 고친 [기록함, 기록함] 쌓임과 같은 모양이 이 길에 남았다 (r1 캡처도 같음 — 지난 검수에서 빠짐) | 설정에서 연 소개(from=settings)의 건너뛰기 · 마지막 장 끝은 goBackTo(설정 칸) 으로 돌아간다(없으면 replace). flows 화면 이력 규칙에 한 줄 더한다 | prototype-builder · structure-builder | 필요 |

## 흐름별 판정

| 시나리오 | 판정 | 본 것 |
|---|---|---|
| F1 | partial | 소개 1→2→3 장 번호가 주소 ?page= 로 실림(Q-045 F-018). 정리 머리 제목 「고른 사진 정리」(Q-032) · 나가기 「기록함으로」(Q-031) 확인. scan.done 에 썸네일 띠 + 확인 필요 한 줄이 생겼으나 띠는 이번에 찾은 방문이 아니라 전체 기록 최신 4건(1건을 찾았는데 4장) — VF-001. 기록함 도착 OK(전체 14건 = 예시 13 + 1) |
| F1-a | pass | 건너뛰기 → 기록함(/home), 뒤로 가기 = 앱 밖(about:blank — 시작 주소를 직접 연 캡처라 앞 이력 없음). 계약 F1-a 「이력 대체, 소개로 돌아오지 않음」대로 |
| F1-b | pass | 안내가 「기록함에서 사진을 골라 주세요」로 바뀌어 도착 화면(사진 고르기·올리기)과 맞음(Q-091). 보조 「설정에서 사진 접근 허용하기」 추가. 앱 기준 상태라 도착이 예시 기록 기록함인 것은 캡처 데이터 탓 |
| F2 | pass | 후보 탭 → 방문 상세(replace) + 토스트 「삼청수제비 방문으로 남겼어요 · 되돌리기」(Q-020). 「기록함으로」 → /home?state=default (처음 기록함 칸으로 history.go — [기록함, 기록함] 안 쌓임, Q-045). 토스트가 기록함까지 따라오는 것은 design-rules 13-4 「이동해도 이어서 선다」대로. 「3번째 방문」은 예시 데이터(삼청수제비 지난 방문 2건) 기준이라 맞음 — 아래 보고 관찰 판정 참고 |
| F2-a | pass (캡처 한계) | 위치 없음 → 식당 찾기 → 고름 → 토스트. #2 에 거리 · 「가장 가까워요」가 보이는 것은 ?state=empty 시나리오가 ?mode=find-place 이동에서 풀려 기본 응답(위치 있음)을 받은 캡처 탓 — 코드(FindPlace hasLocation)는 위치 없으면 거리·배지를 숨기고 「자주 간 곳」 머리를 단다. 위치 없는 실제 경로는 F5-c · F5-d 에서 확인 |
| F2-a2 | pass | 위 원장에 위치가 보이고 아래 안내는 「근처에서 식당을 찾지 못했어요」라 모순 없음. 위치가 있으니 찾기 목록 거리·배지는 맞음 |
| F2-b | pass (뒤로 가기 캡처 한계) | 빈 결과 안내 「고르지 않고 나가면 식당을 정하지 못한 방문으로 남아요」 — 실제 동작(F2-b-leave)과 맞음(Q-019). #4 about:blank 은 ?state=find-place 를 직접 연 탓(앞 칸 없음). 실제 진입은 openFind 가 ?mode=find-place 한 칸을 쌓아 뒤로 가기가 후보 목록으로 돌아옴(코드 확인) |
| F2-b-leave | partial | 후보 화면에서 < → 식당 빈 방문 생성 + unmatched 상세 + 토스트 · 되돌리기 → 기록함 + 「되돌렸어요」 한 줄(계약대로). 다만 토스트가 하단 주 행동 「식당 정하기」 위쪽 절반을 덮는다 — VF-002 |
| F2-c | pass | 빈 기록함 한 장 → 등록 확인. 빈 기록함 그림 · 「한 장은 바로, 여러 장은 한꺼번에 정리해요」 안내 |
| F2-c2 | partial | 두 장 → 정리 → 완료 → 기록함. 완료 썸네일 띠가 찾은 방문(1건)이 아닌 기록 전체 최신 4장 — VF-001. ?state=empty 는 msw 응답만 바꾸고 예시 기록 13건이 남아 있어 done-first-saved 가 아닌 done 으로 열림(캡처 데이터 탓 — 실제 빈 기록에서는 firstSaved 계산이 맞음, handlers createFromScan wasEmpty) |
| F2-undo | pass | 되돌리기 → 방문 상세(empty)로 가지 않고 기록함(/home?state=default, 전체 13건으로 복원) + 「되돌렸어요」 한 줄(되돌리기 없음). 계약 결과 토스트 첫 행 · pc-44 대로 |
| F3 | partial | 기록함 → 영수증 → 결과 → 붙이기 누르면 「어느 방문에 붙일까요」 시트(가까운 날짜 · 새 방문 만들기)가 뜬다 — Q-002 의 확인 없는 덮어쓰기 해소. 다만 결과 화면이 이미 「을지면옥 · 8월 19일」 줄과 「이 방문에 붙이기」를 보여 놓고 같은 질문을 시트로 다시 묻는다 — VF-003 |
| F3-a | pass | 오류 주 행동 「다른 사진 고르기」 · 설명 「…사진으로 골라 주세요」(Q-032). #2 는 파일 창 취소로 같은 화면 유지 |
| F3-b | pass | 방문 상세에서 연 영수증은 결과 위에 붙일 방문 한 줄(을지면옥 · 8월 19일, 화살표 없음)을 보이고, 메뉴가 있는 방문이라 붙이기 전에 더하기 · 바꾸기 · 취소 창이 뜬다(Q-002). 창 배치는 design-rules 13-1 replace-confirm 예외(세로 셋)대로. 제목·주 버튼 뜻 어긋남 — VF-004 |
| F3-attach-toast | pass | 바꾸기 → 방문 상세 메뉴 물냉면 · 편육 · 만두 + 토스트 「영수증을 붙였어요 · 되돌리기」 → 되돌리기 후 평양냉면 2 · 편육 1 로 복원(같은 상세에 머묾). 390 #3 「보통」 칩 회색은 포인터가 머문 자리(캡처 탓) |
| F3-c | pass | 흐린 줄을 누르면 수량 · 단가 칸이 열려 고칠 수 있음. 칸 안 금액 쉼표 표시 |
| F3-picker | partial | 「새 방문 만들기」 → 식당 빈 방문(장소를 못 찾음) + 메뉴 물냉면 · 편육 + 토스트. 토스트가 하단 주 행동 「식당 정하기」를 덮음 — VF-002 와 같은 원인 |
| F4 | pass | 「을지」 결과 → 방문 상세 → 식당 상세 → 뒤로 두 번 = /search?q=을지 로 검색어와 결과(식당 1곳 · 방문 3건)가 그대로(Q-022). 식당 상세 주 행동 「한 장으로 공유하기」(Q-031 C-027) |
| F4-a | pass | 찾는 기록 없음 → 「검색어 지우기」 → 최근 검색어 · 최근 기록 |
| F4-b | pass | 뒤로 와도 「냉면」 결과 유지 · 칩 × 로 하나(냉면) 지우기 · 「모두 지우기」로 전부 지우면 최근 검색어 구역이 사라지고 최근 기록이 위로 붙음. 결과를 연 검색어를 앞에 더하는 것은 코드(addRecent, 입력해서 연 경우)로 확인 — 캡처는 이미 맨 앞인 「냉면」이라 변화가 안 보임 |
| F5 | partial | 더 보기에 「식당 바꾸기」가 생김(Q-004). 고치기 금액 칸 쉼표 + 「원」, 합계는 줄 합(Q-010). 저장 → 「고친 내용을 저장했어요」, 지우기 → 기록함 「방문을 지웠어요 · 되돌리기」(Q-020). 다만 저장 토스트가 이어서 연 더 보기 시트 위에 남아 「식당 바꾸기」 줄을 덮는다 — VF-006. 지우기 확인 창 버튼이 세로로 쌓임 — VF-005. 360 날짜 칸 「수요일」 잘림은 B 묶음 VB-013 |
| F5-auto | pass | 「다른 식당으로 바꾸기」 → 등록 확인이 그 방문의 사진(물막국수) · 7월 21일 13:00 으로 열림(Q-001). 고른 뒤 /visit-detail/v5 로 돌아가 「식당을 바꿨어요 · 되돌리기」 |
| F5-a | pass | 「이 방문을 찾을 수 없어요 / 지운 방문일 수 있어요. 기록함에서 다시 골라 주세요」 + 「기록함으로」(Q-031 B-035) |
| F5-b | pass | 빈 메뉴 이름 저장 → 칸 빨간 테두리 + 「메뉴 이름을 적어 주세요」, 고쳐서 저장 → 토스트. 고친 뒤에도 저장 전까지 오류 표시가 남음 — VF-010(Polish). 저장 뒤 화면 값은 시나리오 고정 데이터라 반영 확인 불가(캡처 한계) |
| F5-c | partial | 위치 없는 방문의 「식당 정하기」가 거리 후보 없이 바로 식당 찾기(/register-confirm/v3?mode=find-place)로 열림(Q-017) · 거리 · 「가장 가까워요」 · 근처 보기 줄 없음(Q-018). 다만 머리 「자주 간 곳」 아래 목록이 거리순이고 방문 0번 카페가 둘째 — VF-007. 같은 방문의 시각 안내가 unmatched 와 default 에서 다른 말 — VF-008 |
| F5-d | partial | 「확인 필요 1건 · 식당 정하기」 → 바로 식당 찾기(Q-017) → 고름 → 방문 상세 replace + 「식당을 정했어요」(pc-47). 「자주 간 곳」 정렬 문제 VF-007 같음 |
| F5-e | pass | 더 보기 → 식당 바꾸기 → 그 방문 사진 · 8월 19일 12:20 으로 후보 → 둘째 후보 → 같은 상세 칸(/visit-detail/v1?state=default, history.back) + 「식당을 바꿨어요」 → 되돌리기로 을지면옥 복원 |
| F5-edit-toast | pass | 단가 12,000 저장 → 상세 12,000원 + 토스트 → 되돌리기로 15,000원 |
| F5-f | partial | 메뉴 0줄에서도 메뉴 구역 · 「메뉴 더하기」 · 합계 직접 칸. 줄을 더하는 순간 합계 18,000원이 잠긴 0원으로 바뀜 — VF-009. #5 저장 뒤 메뉴 줄이 안 보이는 것은 시나리오가 고정 v2 복제본을 돌려준 캡처 탓(scenarios.ts v()) |
| F5-g | partial | 「식당 없이 두기」 → 토스트 「확인 필요에서 뺐어요 · 되돌리기」 → 되돌리기. 뒤 화면이 unmatched-kept 로 안 바뀐 것은 시나리오 고정 데이터 탓(B 묶음 VB-006 참고). 토스트가 「식당 정하기」를 덮음 — VB-002 와 같은 원인(VF-002) |
| F5-h | partial | 식당 빈 방문에도 더 보기(고치기 · 지우기)(Q-005). 지우면 기록함 12건 · 확인 필요 묶음 사라짐 + 토스트, 되돌리면 13건 · 확인 필요 1건 복원. 지우기 창 세로 쌓임 VF-005 |
| F6 | pass | 근처 진입 → 위치 물음(보조 「위치 없이 자주 간 곳 보기」) → 가까운 순 목록 → 식당 상세. 「방금 위치로 다시 찾기」가 소제목처럼 보이는 것은 D 묶음 VD-011 |
| F6-a | pass | 「위치를 알 수 없어 자주 간 곳부터 보여 드려요」 + 「위치 허용하기」(Q-031 D-044 용어 통일) + 방문 수 순 목록 |
| F6-b | pass | 2건 갈래: 「식당 정하기」 → 기록함 확인 필요 보기(/home?view=needs-check). 본문은 2건인데 도착 보기는 1건 — ?state=no-places 시나리오가 needsCheck+1 로 숫자만 올린 캡처 데이터 탓(handlers nearbyBody). keep-contract 루트 Q-049 는 주소 전용 상태 유지로 확인 |
| F6-c | pass | 1km 안 없음 + 가장 가까운 가본 식당(2.4km) → 식당 상세. 행과 주 버튼이 같은 일 — D 묶음 VD-012 |
| F7 | partial | 공유 시트에 「공유하기」 + 보조 「이미지로 저장」(Q-003 C-030). 공유 창이 없는 캡처 브라우저에서 「공유하기」 → 이미지 저장 대체 화면(share-fallback)으로 감. 지도 아래 빈 면은 D 묶음 VD-001. 공유 창이 있는 환경에서 보낸 뒤 시트 닫기 · 토스트(F-030)는 캡처로 확인 불가 |
| F7-a | partial | 「이미지로 저장」 → 토스트 「이미지를 저장했어요」(Q-003 해소 — 전에는 무반응). 그러나 토스트가 주 버튼 「이미지로 저장」 위에 붙어 버튼 윗부분을 덮는다 — VF-011. 상자 글 390 꺾임은 C 묶음 VC-007 |
| F7-b | pass | 기록함 지도 아이콘 → 지도 → 뒤로 = 기록함(/home?state=default). #3 지도 아이콘 회색 면은 포커스가 남은 자리 |
| F7-c | pass | 「지도에서 보기」 → 그 식당(을지면옥) 핀 시트가 열린 채 지도(/map?pin=p-eulji) |
| F8 | pass | 「3번째 삼청동 들기름막국수…」 — 식당 상세 · 근처 「3번 방문」 · 방문 상세 「3번째 방문」과 같은 수(Q-044). rated 문구 「평가 좋음 평가를 남겼어요」 중복 · 예시 안내 사라짐은 D 묶음 VD-007 · VD-008 |
| F8-a | pass | 알림 → 방문 상세 v6 「3번째 방문」(Q-044 — 전에는 「처음」) |
| F8-b | pass | 평가 칩이 식당 이름 · 일시 바로 아래, 메뉴 표 위로 올라와 첫 화면에서 누른 결과가 보임(Q-092). 이 방문은 원래 「좋음」이라 #2 가 해제 · #3 이 다시 좋음(파일 이름과 반대) — 토글 동작은 맞음 |
| F8-c | pass (캡처 범위 밖) | 단가 13,000 저장 → 상세 + 저장 토스트. 저장이 막힌 브라우저(save-blocked) 갈래는 ?state=editing 으로 시작해 이 흐름에서 닿지 않음 — 화면 묶음 캡처 몫 |
| F9 | partial | 내보내기 토스트가 이어서 연 확인 창에서 사라짐(Q-090). 확인 창 두 장 모두 「먼저 기록 내보내기」(Q-041), 버튼 「기록 모두 지우기 · 계속 지우기 · 모두 지우기」로 「모두」 통일(Q-031 C-042). 끝까지 지우면 빈 기록함 + 「기록을 모두 지웠어요」. 확인 창 세로 쌓임 · 링크 상자 폭은 C 묶음 VC-001 · VC-002, 토스트-안내 줄 붙음은 VC-009 |
| F9-login | pass | 소셜 버튼 셋 모두 윤곽 + 「준비중」 배지(카카오 노란 채움 없음), 안내 창 「지금은 계정 없이 쓰는 중이에요. 기록은 이 브라우저에 그대로 남아요」(Q-023). 닫으면 시트 유지, 뒤로 가기 = 설정. 로고 안 보임은 A 묶음 VA-004 |
| F9-migrate | pass | 앱 기준 상태. 「이 브라우저에만 두기」 → 기록함. 그림 왼쪽 붙음은 A 묶음 VA-008 |
| F10 | pass | 알림 줄 → 안내 창 → 닫기. 두 문장 사이 마침표 빠짐은 C 묶음 VC-004 |
| F10-a | pass | 주소 전용 앱 기준 상태로 계약에 표시(Q-023 F-027). 머리 「고른 사진 정리」. 안내 창 마침표 빠짐은 A 묶음 VA-011 |
| F11 | partial | 설정 → 소개 다시 보기 → 건너뛰기 = 설정. 그러나 뒤로 가기가 같은 설정을 한 번 더 연다(/settings → /settings?state=default) — VF-013 (r1 과 같은 동작, 지난 검수에서 빠진 것) |
| F12-a | partial | 첫 기록 상세에 「1」 인주 도장 그림(icons/visit-detail-first-saved-first-record-stamp.svg, 48px) + 저장 안내 + 기록 내보내기 → 설정. 배지 「첫 방문」(Q-044 B-032). 성취 제목 「첫 방문을 남겼어요」가 화면에 없음은 B 묶음 VB-007, 안내 글 꺾임은 VB-004 |
| F13 | pass | 지도 → 핀 시트 → 방문 상세 → 「기록함으로」 → 기록함, 뒤로 가기 = 앱 밖(about:blank). r1 은 지도로 돌아갔음(F-016). 코드 goToLibrary: 앞 칸에 기록함이 없으면 앱 첫 칸까지 돌아가 기록함으로 replace — flows 화면 이력 규칙의 「소개 · 스캔 칸」 경우를 지도 · 검색 첫 칸에도 넓혀 적용한 것으로, 「기록함에서 뒤로 가기가 방문 상세 · 지도로 돌아가지 않는다」는 뜻에 맞음 |
| demo | partial | 예시 끝내기 → 확인 창 → 끝내기 → 소개(실제 기록 0건, F11). 확인 창 본문 「빈 기록함에서 시작해요」가 실제 도착(소개)과 다름 — VF-012. 버튼 세로 쌓임은 A 묶음 VA-015(VF-005 와 같은 원인) |

## 새 그림 (graphic)
- F12-a 첫 기록 「1」 인주 도장(icons/visit-detail-first-saved-first-record-stamp.svg): 뜻 · 크기(48) · 자리(안내 상자 왼쪽) · 질감 맞음. 곁 제목 없음은 VB-007.
- 흐름에서 지난 그림(scan 진행 · 완료 책 도장 · 빈 기록함 · 위치 없음 · 근처 레이더 · 근처 반경 밖 핀 · 없는 방문 펼친 책 · 이전 그림)은 모두 제자리에 보였고 흐름 뜻과 어긋난 것은 없음. 그림별 품질 판정은 화면 묶음(A · R · D) 몫.

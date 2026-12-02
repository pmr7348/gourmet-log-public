# quality-r1 최종 검수 3라운드(마지막) — 2라운드 남은 지적 판정 · 집계
- 검수일 2026-11-08 · 회차 3/3 · 캡처 해시 = 현재 해시 `sha256:7cc6517fe5806376dea2c68424f78ce5af89b63fcaae92d22dec5cc1ab8377d6`
- 근거: 검증자 6묶음 판정 design/05-review/quality-r1/verify-r3/{A,B,R,C,D,F}.json · .md 를 ux-auditor 가 모음. 판정 파일: design/05-review/review.json (3라운드 상한 FAIL 이라 fix-list.md 는 쓰지 않음 — 2라운드 fix-list 는 history/fix-list-quality-r1-2.md)
- 묶음 판정이 갈린 것: rv-q12 (A·C·D fixed · B partial → partial) · rv-q13 (A regressed · B partial → regressed) · rv-q14 (A·B fixed · C not-fixed → partial)
- ux-auditor 직접 확인: 상단 정렬(settings--default@mobile · register-confirm--default@mobile 캡처 + measure 6칸 다시 잼 design/04-build/evidence/rv-q80--*--audit.json) · nearby--empty@mobile(48m) · src/mocks/handlers.ts nearbyBody · content.json 929/948줄 · scan--done-first-saved@mobile(안내 상자 빈 줄)
- 범위 밖: Polish(rv-q47~q60, polish: true 로만 남김) · 인터랙션/모션(quality-r2) · 알려진 다음 묶음(처리방침 자리 표시 rv-q32 · 소셜 로고 파일)

## 1. 2라운드 남은 지적 33건 — 3라운드 판정
| id | 화면.상태 | 심각도 | 3라운드 판정 | 근거 · 메모 | 상태 |
|---|---|---|---|---|---|
| rv-q03 | scan.done-first-saved | Minor | fixed | A·F fixed — 11건 = 4칸 + 「+7」 · 3건 = 3칸, 흐름 1건 = 1장 | resolved |
| rv-q04 | settings.default.app-soon-notification | Minor | fixed | A·C fixed — 안내 창 설명 마침표 · 문장마다 줄 · 「쓸 / 수」 꺾임 없음 (설명 높이 57, 측정 V3C) | resolved |
| rv-q12 | scan.default | Minor | partial | A·C·D 자리 fixed. B partial: visit-detail.unmatched 계열 360 「…없어 올린 / 시각으로 적었어요」 구 가운데 꺾임(글 칸 326 · 높이 36, 측정 V3B-rvq12--visit-detail--unmatched@mobile-min) · auto-decided 360 「다른 식당으로 바꾸기」 라벨이 폭 145 버튼을 거의 꽉 채움. 공통 처리가 새로 만든 꺾임은 rv-q84 · rv-q93 · rv-q95 · rv-q96 로 따로 올림 | open |
| rv-q13 | visit-detail.first-saved | Minor | regressed | A regressed · B partial — home.error 는 고쳐짐(링크 x61 = 글 x61). 그러나 Callout 설명 안에 Sentences 를 넣은 상자마다 빈 둘째 줄(19)이 생김: scan.done-first-saved 상자 68 → 89 · 글 ↔ 링크 23(규칙 12-4 x1 = 4), visit-detail.auto-decided 설명 38(문장 19) → 버튼까지 31(의도 12), first-saved · unmatched-first-saved 글 ↔ 링크 23. ux-auditor 가 scan--done-first-saved@mobile.png 에서 빈 줄 직접 확인. 측정 V3A-001--scan--done-first-saved@mobile(-min)--audit.json · V3B-001--visit-detail--auto-decided@mobile--audit.json (V3A-001 · V3B-001 합침) | open |
| rv-q14 | login.loading | Minor | partial | A·B fixed (home.loading · login.loading · visit-detail.loading 뼈대 일치). C not-fixed: search.loading 뼈대에 날짜 열 · 월 머리 · 필터 자리가 아직 없음 — R4 수정이 기록함 · 방문 상세에만 닿음 | open |
| rv-q15 | login.default.app-soon-login | Minor | fixed | A·R·B·C fixed — 모든 확인 창 설명 아래 ↔ 첫 버튼 16 (측정 V3A-rvq15 · V3R-replace · V3C-rvq15) | resolved |
| rv-q19 | visit-detail.unmatched.keep-without-place-toast | Minor | fixed | B·F fixed — 토스트 뒤 「식당 미정」 · 배지 없음 · 윤곽 「식당 정하기」 (F5-g) | resolved |
| rv-q21 | visit-detail.editing | Minor | fixed | B fixed — 지우기 오른쪽 끝 358 ↔ 입력 오른쪽 끝 360, 보통 굵기 | resolved |
| rv-q26 | register-confirm.find-place-empty | Minor | fixed | R·F fixed — 두 상태 모두 검색 칸 바로 아래(y 116/108), 문구 「정하지 않고 등록을 나가면 …」, 방문 id 진입엔 숨김. 꺾임은 rv-q95 | resolved |
| rv-q28 | receipt.loading | Minor | fixed | R·F fixed — 결과 3상태에 thumb-zoom 겹침 등록 · 캡처, 확대 원 24 · 눌림 96×72 · 제목 「영수증 사진」, 읽는 중엔 누를 곳 0 (측정 V3R-zoom) | resolved |
| rv-q32 | policy-document.default | Minor | not-fixed | 알려진 다음 묶음(처리방침 자리 표시 — 출시 체크리스트). deferred 유지, 미해결 수에서 뺌 | open (deferred) |
| rv-q34 | map.default | Minor | fixed | D fixed — 라벨 halo 로 선 위에서도 글자 끊김 없음 · 핀 7개 모두 블록 안 | resolved |
| rv-q36 | nearby.empty | Minor | fixed | D fixed — 안내 18px > 소제목 14px · 소제목 전폭 가운데 · 하단 버튼 아래 16 (측정 V3D-q36 · V3D-nearby-empty) | resolved |
| rv-q46 | onboarding.page-3 | Minor | fixed | A fixed — 접시 · 그릇이 카드 안에 온전히 들어감 | resolved |
| rv-q61 | map.default | Major | fixed | D fixed — 라벨 8 · 말풍선 3 · 핀 원 7 상자 교차 0 (390 · 360), 가장 가까운 쌍 10.1 · 7.7 (측정 V3D-map-overlap.json), 「북촌」 온전 | resolved |
| rv-q62 | register-confirm.find-place-empty | Major | fixed | R·F fixed — 「검색어 지우기」 neutralSolid, 390 356×52 · 360 326×52, 면 ↔ 바탕 16:1 (측정 rv-q62--register-confirm--find-place-empty@mobile(-min)--audit.json, 2라운드 1.11:1) | resolved |
| rv-q63 | login.default | Minor | fixed | A fixed — 약관 안내 2줄(높이 36), 「봅니다」 홀로 줄 없음 | resolved |
| rv-q64 | visit-detail.editing-no-menu | Minor | fixed | B fixed — 360 에서도 문장마다 한 줄 | resolved |
| rv-q65 | settings.default.delete-all-confirm | Minor | fixed | C fixed — 확인 창 · 공유 대체 안내 · 설정 안내 모두 구 경계에서만 꺾임 | resolved |
| rv-q66 | visit-detail.unmatched-kept | Minor | fixed | B fixed — 「영수증 추가」가 메뉴 머리 오른쪽 | resolved |
| rv-q67 | visit-detail.unmatched-first-saved | Minor | fixed | B fixed — 식당 없는 첫 기록에도 「첫 방문을 남겼어요」 | resolved |
| rv-q68 | visit-detail.editing-no-menu.total-mismatch-confirm | Minor | fixed | B·F fixed — 값을 채운 줄에서만 비교 창 「메뉴 합은 10,000원」, 단가만 있는 줄은 이름 오류만 | resolved |
| rv-q69 | receipt.result | Minor | fixed | R·F fixed — 영수증 그림(을지면옥 · 46,000)이 결과 표와 같음 (흐름 스크립트 업로드 사진은 캡처 픽스처 관찰) | resolved |
| rv-q70 | receipt.loading | Minor | fixed | R fixed — receipt.loading reason 「주 행동 없음 — 보조 그만두기만」 | resolved |
| rv-q71 | receipt.result.visit-picker | Minor | fixed | R fixed — flows F3 · screens.json purpose 를 content 키 이름으로 적음 | resolved |
| rv-q72 | place-detail.default.share-card | Minor | fixed | C fixed — 글자 뒤 빈 곳이 왼쪽 여백과 비슷해짐 | resolved |
| rv-q73 | search.default | Minor | partial | C partial — 높이 48 → 36 고쳐짐. 보이는 알약이 × 눌림 칸 48 까지 감싸 글자 ↔ × 사이가 크게 비고, 360 에서 셋째 칩이 둘째 줄(y 224)로 넘어감 (측정 V3C-topbar--search--default@mobile-min--audit.json) | open |
| rv-q74 | nearby.default | Minor | fixed | D fixed — 목록 48 · 231 · 463 · 615m ↔ 지도 핀 거리 같은 순서, m/px 4.0~4.1 고름. 다만 같은 변경이 nearby.empty 모순(rv-q81)을 만듦 | resolved |
| rv-q75 | map.default | Minor | fixed | D·F fixed — 굳은 거부면 한 버튼 창, 아니면 두 버튼 창(코드 확인 · 한 버튼 창은 캡처 없음). 본문 문구는 rv-q93 | resolved |
| rv-q76 | map.default | Minor | fixed | D·F fixed — 겹침 셋 routes.json 등록 · 캡처, 토스트가 「현재 위치」 위에 섬. 토스트 독립 열기 불가는 rv-q94 | resolved |
| rv-q77 | register-confirm.default | Minor | partial | R·F partial — 머리 「식당 바꾸기」 · 「어느 식당으로 바꿀까요」 · 지금 식당 읽기 줄, 같은 식당 고르면 바꾸지 않고 토스트 없이 돌아감(고쳐짐). 남은 것: 바로 아래 후보 목록 맨 위에 같은 식당이 「가장 가까워요 · 43m · 을지면옥 · 3번 방문 ›」 고르기 줄로 또 나오고(지금 식당 표시 없음), 누르면 아무 말 없이 돌아가 눌림이 먹었는지 모름. 안내는 「한 곳을 누르면 바로 정해져요」 그대로 (F5-e2 #3→#4 · F5-e #3 · F5-auto #2, 390 · 360). V3R-004 · V3F-001 합침 | open |
| rv-q78 | login.migrate | Minor | fixed | A·F fixed — 시트 「방문 13건」 = 기록함 「전체 13건」 | resolved |
| rv-q79 | visit-detail.default | Minor | fixed | B·F fixed — F2 「삼청동 카페 온 · 첫 방문」 · F2-c 「첫 방문」 · F6-b 2건 → 확인 필요 2건 | resolved |

Polish 14건(rv-q47~q60)은 범위 밖 — 판정 안 함, open · polish: true 그대로.

## 2. 새 지적 20건 (Major 2 · Minor 18)
| id | 화면.상태 | 심각도 | 근거 태그 | 지적 (요약) | 담당 | 합친 검증자 지적 | 회귀 |
|---|---|---|---|---|---|---|---|
| rv-q80 | register-confirm.default | Major | ui-detail:D · usability:일반화 가능성 · law:유사의 법칙 | design-rules 13-14 ③ 은 「아이콘 왼쪽 끝 = 본문 왼쪽 선(첫 버튼 margin-inline-start −x3)」 · 「제목 = 뒤로 버튼 오른쪽 x1」 을 이름 들어 정했다. 측정하면 뒤로 버튼이 x17 · 폭 56 으로 서고(음수 여백 · 폭 48 이 먹지 않음) 아이콘 x33, 제… | prototype-builder | V3R-001 · V3C-001 · V3D-002 · V3B-002 | 예 |
| rv-q81 | nearby.empty | Major | ui-detail:I · usability:정확성 · pyramid-2 · prd | 「1km 안에는 가본 식당이 없어요」 바로 아래 유일한 데이터가 삼청수제비 48m 다 — 한 화면 안에서 제목과 숫자가 서로를 부정한다. ux-auditor 가 nearby--empty@mobile.png 에서 직접 확인. 원인: rv-q74 로 거리를 좌표에서 계산하게 바꾼 뒤 empty 시나리오가 「… | prototype-builder | V3D-001 | 예 |
| rv-q82 | receipt.result | Minor | ui-detail:M · law:피츠의 법칙 | 고정 영역 합이 design-rules 13-14 ⑤ⓖ 상한 17% 를 넘는다: receipt.result · result-for-visit · result-row-edit 193/844(22.9%) · 185/800(23.1%), visit-detail.unmatched · unmatched-first… | rules-builder | V3R-005 · V3A-003 · V3B-003 | - |
| rv-q83 | home.error | Minor | writing:원칙8 · usability:일반화 가능성 · usability:정확성 | 같은 내보내기인데 토스트가 둘이다 — 저장 불가 「지금 내보내기」 뒤는 「기록을 내보냈어요」, 설정 「기록 내보내기」 뒤는 「내려받기 폴더에 저장했어요 (gourmet-log-export.json)」. 코드(src/ui/BlockedBanner.tsx:16)는 design-rules 13-5 대로 com… | ux-writer → prototype-builder | V3A-004 · V3F-002 | - |
| rv-q84 | login.migrate | Minor | ui-detail:G · usability:이해가능성 | 360 에서 「옮기지 않아도 이 / 브라우저 기록은 그대로예요」 — 관형사 「이」가 줄 끝에 홀로 남는다(문장 높이 44, 측정 design/04-build/evidence/V3A-002--login--migrate@mobile-min--audit.json). 13-7a 끝말 묶음 + balance 가 … | prototype-builder | V3A-002 | - |
| rv-q85 | home.needs-check | Minor | usability:일반화 가능성 · llm-inferred | 13-14 ③ · seed-map 은 기록함 전 상태가 「로고 + 미식 지도 · 검색 · 설정」 인데 needs-check 는 왼쪽이 뒤로(back-to-all, 계약에 없음), empty 는 설정 하나뿐. 화면 자체는 말이 되나 계약과 코드가 갈라졌다… | rules-builder (→ structure-builder) | V3A-005 | - |
| rv-q86 | home.loading | Minor | usability:반응성 · llm-inferred | 뼈대에 「근처에서 가본 곳」 줄 자리가 없어 불러온 뒤 목록이 그만큼 아래로 밀린다(R4 뿌리, 수치는 재지 않음)… | prototype-builder | V3A-006 | - |
| rv-q87 | policy-document.default | Minor | usability:일반화 가능성 · llm-inferred | 바 제목 「개인정보 처리방침」 바로 아래에 같은 글자의 문서 제목이 다시 선다(terms 도 같음). 같은 상황인 설정은 큰 제목이 지나간 뒤에야 바 제목을 보여 준다. 13-14 ③ 「그 밖 화면」 대로 만든 결과… | rules-builder | V3C-002 | - |
| rv-q88 | place-detail.default | Minor | llm-inferred | 360 에서 사진을 지나면 바에 「을지면옥」이 나오는데 최대 스크롤이 그 지점이라 바 제목과 본문 이름이 위아래로 붙은 채 멈춘다. 13-14 ④ 가 미리 적어 둔 경우(B 는 visit-detail 에서 같은 구간을 거슬리지 않는다고 판정 — visual-spec pending, 사용자 결정 몫)… | rules-builder | V3C-003 | - |
| rv-q89 | settings.default | Minor | usability:예측가능성 · llm-inferred | 스크롤 약 20~59 구간에서 큰 제목은 가려졌는데 바 제목은 아직 없어 화면 어디에도 「설정」이 보이지 않는다(감시 요소가 글자를 감싼 div). 증거: design/05-review/quality-r1/verify-r3/evidence/C-scroll.json… | prototype-builder | V3C-004 | - |
| rv-q90 | login.default | Minor | usability:예측가능성 · llm-inferred | 시트 뒤 설정 화면에 상단 바 대신 높이 56 으로 고정된 빈 자리가 있어 뒤로 버튼이 없고, 360 에서는 실제 높이(48)보다 8 커서 제목이 아래로 밀린다 — 13-14 ⑤ⓕ(시트를 연 상태에서 상단이 딤에 덮임)를 확인할 수 없다… | prototype-builder | V3C-005 | - |
| rv-q91 | policy-document.default | Minor | ui-detail:G | 390 에서 「(카카오 / ·Apple·Google)」 — 둘째 줄이 가운뎃점으로 시작한다… | prototype-builder | V3C-006 | - |
| rv-q92 | nearby.loading | Minor | ui-detail:E · usability:일관성 | 뼈대 썸네일 48(실제 56) · 행 간격 64(실제 97~119) · 거리 칸 · 정렬 줄 없음 · 첫 행 y 64(실제 109) — 13-7 Skeleton 일치 위반(R4 뿌리, rv-q14 수정이 근처에는 닿지 않음). 측정: design/05-review/quality-r1/verify-r3/e… | prototype-builder | V3D-003 | - |
| rv-q93 | map.default.location-denied | Minor | writing:원칙8 · usability:정확성 · ui-detail:G | 다시 물을 수 있을 때만 뜨는 두 버튼 창인데 본문은 「브라우저 설정에서 … 허용으로 바꾸면」 — 버튼 「위치 허용하기」(이 자리에서 다시 물음)와 어긋난다. 같은 본문이 두 크기 모두 「…허용으로 / 바꾸면…」 구 가운데서 꺾인다(높이 38, 측정 design/05-review/quality-r1/ve… | ux-writer → prototype-builder | V3D-004 · V3D-005 | - |
| rv-q94 | map.default.location-unsupported-toast | Minor | ui-detail:E · llm-inferred | 여는 방법이 거부 창과 같은 「현재 위치 누르기」이고 어느 것이 뜰지는 같은 창 안 누른 횟수(localStorage)가 정한다 — measure 4회(두 토스트 × 두 크기) 모두 「겹침 화면을 열지 못함」 FAIL. 캡처는 순서에 기대어 찍혀 재현 · 수치 증거가 되지 않는다(location-out-… | prototype-builder · structure-builder | V3D-006 | - |
| rv-q95 | register-confirm.find-place | Minor | ui-detail:G · usability:이해가능성 | 「…나가면 식당을 / 정하지 못한 방문으로 남아요」 — 명사구 「식당을 정하지 못한 방문」이 갈리고 두 줄 모두 칸 폭의 약 6할만 쓴다. 측정: design/04-build/evidence/rv-q62--register-confirm--find-place-empty@mobile(-min)--audit.… | prototype-builder · ux-writer | V3R-002 | - |
| rv-q96 | receipt.result.replace-confirm | Minor | ui-detail:G · usability:이해가능성 | 360 에서 「을지면옥 · 8월 19일 / 방문에 이미 메뉴가 있어요」 — 대상 이름 「8월 19일 방문」이 둘로 갈린다. 측정: design/04-build/evidence/V3R-replace--receipt--result--replace-confirm@mobile-min--audit.json (높이… | prototype-builder | V3R-003 | - |
| rv-q97 | visit-detail.first-saved | Minor | usability:일반화 가능성 · usability:예측가능성 | 같은 회색 안내 상자 안 밑줄 링크 「…내보내기」가 자리마다 다르게 움직인다 — 첫 기록 안내 · 스캔 완료의 「기록 내보내기」는 설정으로 이동(F12-a #2), 저장 불가의 「지금 내보내기」는 그 자리에서 바로 내려받음(F8-blocked #2). 둘 다 계약대로지만 바로 내려받기를 겪은 사람은 첫 … | structure-builder | V3F-003 | - |
| rv-q98 | register-confirm.no-candidates | Minor | usability:정확성 · pyramid-2 | 「근처에서 식당을 찾지 못했어요」 바로 다음 식당 찾기 첫 줄이 「가장 가까워요 · 48m · 삼청수제비」(F2-a2 #1→#2). 「위치 정보가 없는 사진이에요」 뒤 찾기 목록도 48m · 73m 와 「가장 가까워요」를 단다(F2-a #1→#2, 무엇에서 가까운지 없음). 고정 응답과 찾기 목록 데이터… | prototype-builder | V3F-004 | - |
| rv-q99 | home.demo-edited.demo-exit-confirm | Minor | usability:행동유도성 · ui-detail:L | 흐름 demo #2(/home?state=demo-edited&demo=1)에서 예시 끝내기 확인 창이 떴는데 예시 띠만 딤 밖에 원래 밝기로 남는다 — 13-14 ① 쌓임 순서(예시 띠 1 < 확인 창 · 딤 2)와 다르고 띠 버튼이 눌러도 되는 것처럼 보인다. 1라운드 흐름에선 띠도 어두웠으므로 상단… | prototype-builder | V3F-005 | 예 |

### 심각도 확정 (Major 2)
- **rv-q80 상단 뒤로 아이콘 · 제목 시작선 — Major.** design-rules 13-14 ③ 이 「아이콘 왼쪽 끝 = 본문 왼쪽 선 · 제목 = 뒤로 버튼 오른쪽 x1」 을 이름 들어 정했다. 측정 아이콘 x33 · 제목 x77 (규칙 17 · 57), 뒤로 + 제목 형 상단 31칸 전부 같은 값(ux-auditor 가 6칸 다시 잼). settings 캡처에서 화살표가 큰 제목 「설정」보다 확연히 오른쪽이라 눈에 보인다 → §1 Major 「확정 규칙 위반이 사용자에게 보인다」. 근거 태그 ui-detail:D · usability:일반화 가능성 · law:유사의 법칙(llm-inferred 아님). 과업은 막지 않아 Critical 아님. 2라운드(약 21)보다 벌어진 회귀. 묶음 R(Major) · C · D · B(Minor) 판정을 Major 로 통일하고 31칸 일관성을 3 으로 맞춤. 사진 상세 원 변형(x21 · 지난 뒤 x29)은 같은 지적 안에 두되 캡처 상태 어긋남 4 라 그 칸은 4.
- **rv-q81 nearby.empty 48m — Major.** 「1km 안에는 가본 식당이 없어요」 바로 아래 유일한 데이터가 48m — 한 화면 안 모순(캡처 직접 확인). 피라미드 2(정확성)가 그 상태의 목적 자리에서 깨지지만, 원인이 목 시나리오(handlers.ts nearbyBody empty 길)이고 실제 위치 길(located)은 1km 밖만 고르므로 Critical 에서 한 단계 내려 Major. rv-q74 수정이 만든 회귀.

### 하나로 묶은 것
- rv-q82 고정 영역 17% 초과 = V3R-005 (receipt 결과 3상태) · V3A-003 (home.demo-edited) · V3B-003 (visit-detail.unmatched 계열). 모두 기준 화면에서 스크롤 없이 들어가 실제로 답답하지 않음(B 판정 채택) — 남는 것은 규칙 문장과 화면의 어긋남 → Minor, 담당 rules-builder (13-14 ⑤ⓖ 예외 문장). visit-detail.unmatched 밀도 5 → 4 로 다른 칸과 맞춤
- rv-q83 내보내기 토스트 = V3A-004 · V3F-002 (content.json 평평한 키 "toast.exported" 가 중첩 키를 가림) → Minor, ux-writer → prototype-builder
- rv-q13 (regressed) ← V3A-001 · V3B-001 (Callout 설명 안 Sentences 빈 둘째 줄)
- rv-q77 (partial) ← V3R-004 · V3F-001 (식당 바꾸기에서 지금 식당이 후보 줄로 한 번 더)
- rv-q93 = V3D-004 · V3D-005 (위치 거부 창 본문 문구 · 꺾임 — 문구를 고치면 꺾임도 같이 풀림)

## 3. 집계
- 2라운드 남은 지적 33건: 고쳐짐 27 · 일부 4 (rv-q12 · q14 · q73 · q77) · 회귀 1 (rv-q13) · 안 고쳐짐 1 (rv-q32 다음 묶음 · deferred) · Polish 14 판정 안 함
- 새 지적 20건: Major 2 · Minor 18 · 그중 회귀 3 (rv-q80 · q81 · q99)
- 미해결: Critical 0 · Major 2 · Minor 23 (Polish 14 · 다음 묶음 1 별도)
- 흐름: 시나리오 57 — pass 50 · partial 7 · fail 0
- 점수 (103칸 중 가장 낮은 값 · 평균):
| 차원 | 점수 | 평균 | 최저 칸 수 | 최저 원인 |
|---|---|---|---|---|
| 위계 | 4 | 4.8 | 21 | 지적 없는 묶음 A 4점 유지 (3점 칸 없음) |
| 가독성 | 4 | 4.9 | 10 | rv-q12 · q84 · q95 · q96 등 줄바꿈 Minor |
| 밀도 | 4 | 4.7 | 31 | rv-q82 · rv-q13 · 묶음 A 4점 유지 |
| 일관성 | 3 | 4.34 | 31 | rv-q80 (Major) 31칸 |
| 사용성 | 3 | 4.91 | 1 | rv-q81 (Major) nearby.empty |
| 라이팅 | 4 | 4.96 | 4 | rv-q83 · rv-q93 · policy 문서 |

- 점수 조정 (ux-auditor):
| 칸 | 차원 | 검증자 → 확정 | 이유 |
|---|---|---|---|
| nearby.default | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| nearby.ask-location | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| nearby.loading | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| nearby.empty | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| nearby.no-location | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| nearby.no-places | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| search.default | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| search.results | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| search.loading | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| search.empty | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| place-detail.empty | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| place-detail.share-fallback | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| settings.default | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| policy-document.default | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| policy-document.terms | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| visit-detail.editing | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| visit-detail.editing-no-menu | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| visit-detail.editing-invalid | 일관성 | 4 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| visit-detail.empty | 일관성 | 5 → 3 | rv-q80 (Major 확정) — 뒤로 아이콘 x33 · 제목 x77 ↔ 본문 선 17 (design-rules 13-14 ③ 위반, 측정) |
| settings.default.export-toast | 일관성 | 4 → 5 | 겹침 화면 칸은 겹침 화면 자체로 판정(묶음 R 방식으로 통일) — 뒤 화면 상단 어긋남은 settings.default 칸에서 셈 |
| visit-detail.unmatched | 밀도 | 5 → 4 | rv-q82 (Minor) 고정 영역 22.9% · 23.1% — 13-14 ⑤ⓖ 17% 상한 밖 (실제 답답하지 않음 · 규칙 예외 필요), 같은 지적이 걸린 다른 칸(receipt · demo-edited 4)과 맞춤 |

## 4. 판정
- **FAIL** — 미해결 Major 2 (rv-q80 · rv-q81) · 일관성 3 · 사용성 3 (기준: 모든 차원 4점 이상 + 미해결 Critical · Major 0)
- 3라운드(상한) FAIL — fix-list 를 쓰지 않음. 남은 지적과 선택지는 사용자 판단 몫 (ux-auditor 완료 보고)
- check-review: FAIL 9/11 — 형식 항목 모두 통과, 실패 2항목은 판정 그대로(점수 미달 · 미해결 Major)

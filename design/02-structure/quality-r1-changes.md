# quality-r1 화면 계약 변경 기록 (structure-builder)

기준: `design/05-review/quality-r1/issues.json` 뿌리 이슈 중 계약(screens.json · flows.md)에 걸린 것 + `decisions.md`.
바꾼 파일: `design/02-structure/screens.json` · `design/02-structure/flows.md`. check-contract: PASS (9/9).

## 새로 생긴 것
- 화면: `policy-document` (처리방침·이용약관 문서, 상태 default=처리방침 · terms=이용약관, prdRef SCR-09)
- 상태: `register-confirm.no-candidates` · `visit-detail.unmatched-kept` · `visit-detail.editing-no-menu` · `receipt.result-for-visit` · `receipt.result-row-edit`
- 겹침 화면 (신규 17 — sheet 4 · dialog 5 · toast 8): receipt.result `visit-picker`(sheet) · `replace-confirm`(dialog) / receipt.result-for-visit `replace-confirm`(dialog) · `receipt-attached-toast`(toast) / visit-detail.default `delete-done-toast` · `place-changed-toast` / visit-detail.unmatched `more-sheet` · `delete-confirm` · `keep-without-place-toast` / visit-detail.unmatched-first-saved · unmatched-kept `more-sheet` · `delete-confirm` / visit-detail.editing `edit-saved-toast` / register-confirm.default `place-set-toast` · `left-unmatched-toast` / settings.default `delete-all-done-toast`
- 공통 요소: 결과 토스트 `result-toast` + 되돌리기 `result-toast-undo` (flows.md 「결과 토스트」 절에 동작별 표)

## 이슈별 변경
| Q-id | 바뀐 파일 | 바뀐 내용 | 다음 담당에게 넘길 것 |
|---|---|---|---|
| Q-002 | screens.json · flows.md | receipt 에 `result-for-visit` 추가, result 에 `visit-picker` 시트(영수증 날짜 가까운 방문 기본 · 새 방문 만들기) · `replace-confirm` 확인 창(바꾸기/더하기/취소). F3 · F3-b 단계 재작성 | 규칙: 시트·확인 창 위계. 문구: 붙일 방문 한 줄, 버튼 이름(메뉴 있을 때 「영수증으로 바꾸기」 등), 확인 창. 코드: visitId 없이 db.visits[0] 쓰지 않기, 더하기 구현, 캡처 시나리오(맨 위 후보는 메뉴 있는 방문) |
| Q-004 | screens.json · flows.md | visit-detail 더 보기에 「식당 바꾸기」(`change-place-menu-item`), 신규 F5-e, `place-changed-toast` | 문구: 더 보기 항목 · 토스트. 코드: register-confirm/{id} 연결, 되돌리기 |
| Q-005 | screens.json · flows.md | unmatched · unmatched-first-saved 에 `more-sheet` · `delete-confirm`, 새 상태 `unmatched-kept`(식당 없이 두기), 신규 F5-g · F5-h | 문구: 「식당 없이 두기」, 제목 「식당 미정」, 토스트. 규칙: unmatched-kept 카드·배지(확인 필요 없음). 코드: 확인 필요 묶음에서 제외하는 필드 |
| Q-009 | screens.json · flows.md | 새 상태 `editing-no-menu`, 줄 지우기 `edit-line-delete` · 메뉴 더하기 `edit-line-add`, 신규 F5-f | 규칙: 줄 지우기·더하기 모양. 문구: 라벨. 코드: 0줄이어도 섹션 표시 |
| Q-010 | screens.json · flows.md | 메뉴 줄이 있으면 합계는 줄 합으로 자동 계산·잠금, 메뉴 0줄일 때만 직접 입력(어긋난 값이 저장되지 않게 함). 금액 칸 쉼표+「원」. leave-confirm · 저장 토스트 overlay 의 입력 칸을 `edit-total-input` → `edit-price-input`(첫 메뉴 줄 단가) 로 바꿈 | 규칙: 잠긴 합계 칸 모양, 「메뉴 합」 보조 줄. 문구: 합계 자동 계산 안내. 코드: 자동 계산, 금액 포맷, testid `edit-price-input` · `save-edit-button` |
| Q-012 | screens.json · flows.md | 새 화면 `policy-document`, 설정 「정보」 구역(`privacy-row` · `terms-row` · `contact-row` · `version-row`), 로그인 시트 약관 링크(`terms-link` · `privacy-link`), 신규 F9 단계 8~9-a | 규칙: 정보 구역·링크·문서 화면 틀 (design-rules, 필요 시 visual-spec). 문구: 처리방침·이용약관 초안(법률 검토 별도), 줄 라벨. 코드: 문서 화면·라우트, mailto, 버전 값 |
| Q-019 | flows.md · screens.json | F2-b 를 계약대로 확정: 새 사진에서 고르지 않고 나가면(어느 상태에서든) 식당 빈 방문 생성 후 visit-detail.unmatched. `left-unmatched-toast`. 방문 id 가 있으면 만들지 않음 | 코드: 나갈 때 POST 방문(unmatched) 후 replace. 문구: 「식당 미정 방문으로 남겼어요」 토스트(find-place-empty 안내는 그대로 사실) |
| Q-020 | screens.json · flows.md | 결과 토스트 8종 overlay + 「결과 토스트」 절(동작 · overlay id · 도착 화면 · 되돌리기 표). F2 · F5 · F5-c · F3 · F9 단계에 토스트 반영 | 규칙: 토스트 위치·위계(하단 고정 바와 겹침 포함). 문구: 토스트 8종. 코드: `result-toast` 공통 컴포넌트, 되돌리기 |
| Q-023 | flows.md · screens.json | 「준비중」 통일 규칙 절(비활성 보조 색 + 배지, 소셜 로그인 버튼마다 배지·노란 채움 없음, 안내 창은 지금 할 수 있는 일 한 줄·닫기만, 출시 소식 받기 없음). scan.default 를 주소 전용 앱 기준 상태로(웹에서 닿지 않음 — 닿는 길을 새로 만들지 않음). login purpose 의 「버튼마다 배지 없음」 대체 | 규칙: 준비중 요소 한 모양(로그인 버튼 포함) design-rules 12-1 근처 정리, 카카오 브랜드색 제거. 문구: app-soon 안내 창 설명(현재 상태 한 줄). 코드: 로그인 버튼 스타일, 배지 |
| Q-025 | screens.json · flows.md | register-confirm 에 `no-candidates` 추가(`empty` 는 위치 없음 전용), 신규 F2-a2. error 제외 사유 갱신 | 문구: 두 상태 문구 분리(위치 없음 / 근처 후보 0곳). 코드: 두 경우 분기, 후보 0곳 캡처 시나리오 |
| Q-037 | screens.json · flows.md | 편집 중 하단 고정 바는 「저장」 하나, 취소 단추 없음(상단 뒤로 가기 + leave-confirm) | 규칙: 하단 바 그라데이션 · 360 사진 비율 · 간격 (visual-spec). 코드: 취소 단추 제거 |
| Q-041 | screens.json · flows.md | delete-all-confirm · delete-all-final 둘 다에 보조 「먼저 기록 내보내기」(`export-before-delete`), F9 단계 4 | 문구: 링크 라벨. 규칙: Callout.Link 모양. 코드: 확인 창 유지한 채 내보내기 실행 |
| Q-042 | screens.json · flows.md | scan.done · done-first-saved 에 찾은 방문 썸네일 띠(최대 4) + 「확인 필요 n건」 사실 한 줄, 캡처 시나리오 조건(방문 3건↑ · 확인 필요 1건↑) | 규칙: 띠 모양. 문구: 한 줄. 코드: 결과 요약 데이터(방문 목록 · 확인 필요 수) |
| Q-045 | flows.md · screens.json | 「화면 이력 규칙」 절 신설: 등록 확인→방문 상세 replace · 식당 정한 뒤 history.back · `?mode=find-place` · `?page=N` · 「기록함으로」는 history.go(-n)(없으면 replace) · 고치기 뒤로 가기도 leave-confirm. F13 이력 줄 수정(옛 「replace 로 정리」는 앞 이력이 남아 사실이 아니었음) | 코드: 위 이력 규칙 구현 |
| Q-052 | screens.json · flows.md | onboarding.permission-denied 에 보조 「설정에서 사진 접근 허용하기」(`open-photo-settings`), 앱 기준 | 문구: 라벨. 규칙: 주 행동 아래 글자 버튼. 코드: 앱 출시 때만 연결(웹에서 닿지 않음) |
| Q-067 | screens.json · flows.md | receipt 에 `result-row-edit` 상태 추가(흐릿한 줄 눌러 수량·단가 고침), 신규 F3-c | 문구: 「흐린 줄은 고치거나 지울 수 있어요」. 코드: ReceiptTable edit 모드 재사용 |
| Q-070 | screens.json · flows.md | search purpose 에 칩 ×(`recent-delete`) · 「모두 지우기」(`recent-clear-all`), 신규 F4-b | 문구: 라벨(「지우기」 용어 통일). 규칙: 칩 × 모양. 코드: 구현 |
| Q-074 | screens.json · flows.md | place-detail purpose 에 분류 메타 줄 + 보조 「지도에서 보기」(`see-on-map`, 위치 있을 때만), map purpose 에 핀 시트 연 채로 시작, 신규 F7-c | 문구: 메타 줄 · 링크. 코드: 분류 데이터 · 지도로 이동 |
| Q-093 | flows.md · screens.json | F1 에 단계 3-a 추가: 소개 3장 사진 고르기도 한 장이면 register-confirm, 두 장 이상이면 scan (F2-c 와 같은 규칙). onboarding purpose 갱신 | 코드: 소개 3장 사진 고르기 분기 |

## 계약 변경이 필요 없다고 판단한 것
| Q-id | 이유 | 다음 담당 |
|---|---|---|
| Q-049 (keep-contract) | 사용자 결정 「F6-b 주소 전용 상태 유지」 — F6-b · nearby.no-places 를 바꾸지 않았다 | 없음 |
| Q-001 | 계약은 이미 맞고 코드가 틀림. 명확화만 register-confirm purpose · F5-c 에 한 줄 더함(주소에 방문 id 가 있으면 그 방문의 사진 · 일시 · 위치로 채운다) | 코드 |
| Q-017 | 계약(F5-c/F5-d/F6-b 1건: 위치 없는 방문의 「식당 정하기」는 바로 find-place)을 유지하고 코드를 맞추는 방향으로 정함. F5-c · F5-d 단계에 「거리순 후보를 거치지 않는다」를 명시 | 코드 |
| Q-018 | 문구·코드 문제(「가장 가까워요」 · 「근처 식당 보기」 줄). 상태 구조는 그대로 | 문구 · 코드 |
| Q-021 | 계약에 leave-confirm 이 이미 있음. 브라우저·제스처 뒤로 가기도 거친다는 한 줄만 purpose · 이력 규칙에 더함 | 코드 |
| Q-022 | 구조 변화 없음. 검색어·결과 유지, 최근 검색어 기록을 purpose · F4-b 에 한 줄 명시 | 코드 |
| Q-003 · Q-090 · Q-092 | 공유 전달·토스트 겹침·평가 칩 위치는 코드/규칙 몫이라 상태·흐름 변경 없음 | 코드 · 규칙 |

## precheck 회차 6 반영 (pc-43 ~ pc-53)
이미 정한 testid · 상태 id · 겹침 화면 id 는 하나도 바꾸지 않았다(문장·표·규칙만 수정). check-contract: PASS (9/9).

| pc | 바뀐 파일 | 정한 것 | 다음 담당에게 넘길 것 |
|---|---|---|---|
| pc-43 (Major) | flows.md F2-b · screens.json register-confirm purpose | 방문은 「등록 확인 화면 전체를 벗어날 때」만 만든다. find-place · find-place-empty 의 뒤로 가기는 한 단계 앞 상태(default · empty · no-candidates)로 돌아가는 단계 이동(방문 안 만듦). 앞 상태에서 한 번 더 뒤로 가면 만든다. 근거: 후보를 다시 보려는 사람에게 원치 않는 방문이 생기지 않음(예측가능성). loading 에서 나가면 후보를 보기 전 취소라 방문을 만들지 않고 사진 고르기 전 화면으로. F2-b 단계 3 · 3-a 로 분리 | 코드: 나가기 처리를 상태별로 분기 |
| pc-44 (Major) | flows.md 결과 토스트 표 | 표에 「되돌리기와 그 뒤 도착」 칸 추가. 방문을 없애는 되돌리기(place-set · left-unmatched · 영수증 새 방문)는 visit-detail.empty 로 가지 않는다. 앞 둘은 사진 고르기 전 화면(기록함 — go(-n) 또는 replace, 소개 3장 출신이면 기록 0건 규칙)으로 가서 「되돌렸어요」 한 줄만(되돌리기의 되돌리기 없음). 영수증 새 방문은 새 방문을 만들지 않고 receipt.result 로 돌아감 | 문구: 「되돌렸어요」. 코드: 되돌리기 도착 분기. 규칙: 한 줄 알림 모양 |
| pc-45 | flows.md 결과 토스트 표 | 「식당 빈 방문에 식당 정하기」 행 추가(대표 overlay 는 place-changed-toast), 각 행에 같은 토스트가 서는 다른 길(find-place 선택 · auto-decided 바꾸기 · receipt.result 경유 붙이기) 병기. 새 overlay 는 만들지 않음 | 코드: 모든 길에서 토스트 표시 |
| pc-46 | flows.md F12-a | `first-save-note` 는 화면 안에 남는 줄이라 토스트가 사라져도 읽힌다고 명시, 첫 기록 토스트는 짧게. 자리 겹침은 규칙 단계 | 규칙: 안내 줄(위)과 토스트(아래) 자리 겹침, 문구: 첫 기록 토스트 짧은 문구 |
| pc-47 | flows.md F5-c 이후 · 이력 규칙 · screens.json register-confirm | 방문 상세를 거치지 않고 연 식당 정하기(F5-d 1건 · F6-b)는 고른 뒤 그 방문 상세로 replace(뒤로 가기는 기록함/근처). 토스트는 그 방문 상세에 선다 | 코드: 이력 처리 |
| pc-48 | flows.md F13 | needs-check 는 `?view=needs-check` 한 칸이지만 기록함 항목으로 세지 않아 「기록함으로」의 go(-n) 이 그 아래 home.default 까지 간다. 방문 상세에서 <는 needs-check 로 돌아온다. 확인 필요가 0건이 되면 빈 카드 대신 home.default 로 replace | 코드: view 파라미터, 0건 처리 |
| pc-49 | flows.md 이력 규칙 | scan.done → 기록함은 replace, 기록이 생긴 뒤 기록함에서 소개 · 스캔 칸은 건너뜀(뒤로 가기 = 앱 밖). 소개 장으로 돌아오는 것은 사진 고르기 취소 · scan.loading 중 뒤로 갈 때뿐. 기록함 항목이 없으면 앱 첫 칸까지 돌아가 replace | 코드: 이력 처리 |
| pc-50 | flows.md 이력 규칙 · screens.json policy-document | 이력에 앞 화면이 없으면 뒤로 가기는 설정을 replace 로 연다 | 코드 |
| pc-51 | screens.json visit-detail purpose · flows.md F5-f | AC-F4-26 「취소」 = 상단 < 또는 브라우저 뒤로 → 바뀐 값이 있으면 leave-confirm 의 버리고 나가기, 없으면 바로 나감. 고치기 안에서 메뉴를 모두 지우면 합계 칸은 비어 있음(앞 줄 합 안 옮김, 총액을 지어내지 않음 — 원본 §3 · AC-F4-22). 원래 총액만 있던 방문은 그 값을 고침. 메뉴도 총액도 없던 방문에 사용자가 직접 적는 총액은 허용(원본 밖, llm-inferred 근거: 앱이 만든 값이 아님) | 코드: 줄 모두 지우면 합계 비우기. 문구: 합계 비었을 때 칸 안내 |
| pc-52 | screens.json visit-detail · login purpose | 옛 문장 바꿔 쓰기: 「홈으로 갈 때는 이력을 대체…」→ F13 · 이력 규칙 가리킴, 「편집 중」에 editing-no-menu 추가, login 의 「버튼마다 배지는 달지 않는다」 삭제(Q-023 대로 버튼마다 배지) | 없음 |
| pc-53 | flows.md 결과 토스트 절 · screens.json settings purpose | 확인 창 안 「먼저 기록 내보내기」 결과는 창 안에서 보임(링크 자리가 「내보냈어요」 한 줄로 바뀜, 창 위 토스트 없음). 실패하면 「내보내지 못했어요」 + 다시 시도, 지우기 버튼은 막지 않음(두 번 확인한 사용자 결정 존중) | 문구: 「내보냈어요」 · 「내보내지 못했어요」. 규칙: 링크 자리 상태 변화 모양. 코드 |

## 수정 라운드 2
기준: `design/05-review/fix-list.md` 의 설계 파일 변경 몫 중 rv-q23 · rv-q24 · rv-q40 · rv-q42. rv-q55(Polish)는 사용자 방침으로 다음 라운드. 이미 정한 testid · 상태 id · 겹침 화면 id 는 바꾸지 않았고 새로 만든 것도 없다.

| rv | 바뀐 파일 | 정한 것 | 넘길 것 |
|---|---|---|---|
| rv-q23 | flows.md F3 단계 4 · 규칙 절 · screens.json receipt purpose | 안 (b) 채택. 기록함에서 연 receipt.result 는 위 방문 줄을 두지 않고 주 버튼 이름을 「붙일 방문 고르기」로 한다(누르면 visit-picker 시트). 방문이 정해진 길(result-for-visit)만 위 줄 앞에 라벨 「붙일 방문」 + 식당 · 날짜 한 줄(읽기 줄)을 보이고 시트 없이 바로 붙인다 | ux-writer: 버튼 「붙일 방문 고르기」 · 라벨 「붙일 방문」. prototype-builder: result 에서 방문 줄 제거, result-for-visit 에 라벨 |
| rv-q24 | flows.md F3 규칙 절 · screens.json receipt · visit-detail purpose | 규칙 하나: 영수증은 식당 빈 방문에도 붙는다. 시트는 식당 빈 방문을 빼거나 흐리게 하지 않는다. visit-detail unmatched · unmatched-first-saved · unmatched-kept 에서도 「영수증 추가」가 보이고 「식당을 정하면 영수증을 더할 수 있어요」 안내는 쓰지 않는다 | ux-writer: 해당 안내 문구 삭제. prototype-builder: unmatched 계열에 영수증 추가 노출. rules-builder: 해당 상태 버튼 위계 확인 |
| rv-q40 | flows.md F5-f · screens.json visit-detail purpose | 합계만 있던 방문에 메뉴를 더하면 원래 합계를 칸 아래 보조 줄로 남기고, 줄 합과 다른 채 저장하려 하면 저장 전에 한 번 묻는다(바꾸기 · 원래 합계 유지 · 계속 고치기). 같으면 묻지 않음. 확인은 새 겹침 화면 등록 없이 기존 상태 안 확인으로 둔다(필요하면 다음 라운드에 testid 추가) | ux-writer: 보조 줄 · 확인 문구. prototype-builder: 보조 줄 · 저장 전 확인 |
| rv-q42 | flows.md 화면 이력 규칙 · F11 단계 3 | from=settings 소개의 건너뛰기(와 사진 정리로 가지 않고 마치는 길)는 goBackTo(설정). 이력에 설정이 없으면 설정 replace | prototype-builder: 이력 처리 |

확인 요청: fix-list 의 「마지막 장 끝」은 F11 에서 마지막 장 버튼이 사진 고르기로 이어지므로 「소개를 사진 정리 없이 마치는 길」로 읽어 적었다.

### 수정 라운드 2 추가 — rv-q40 확인 창을 겹침 화면으로 등록 (코디네이터 요청)
앞 표의 「겹침 화면 등록은 다음 라운드」를 취소한다. 재승인을 한 번만 받기 위해 이번에 넣었다.
- visit-detail.editing-no-menu 에 dialog `total-mismatch-confirm` 추가. 창 요소 testid `total-mismatch-dialog`.
- 버튼 testid: `total-mismatch-replace`(줄 합으로 바꾸기) · `total-mismatch-keep`(원래 합계 유지) · `total-mismatch-continue`(계속 고치기).
- 여는 조작: `{click: edit-line-add}` → `{click: save-edit-button}`, waitFor `total-mismatch-dialog`.
- prototype-builder: 위 testid 를 단다. editing-no-menu 캡처 시나리오(msw)는 원래 합계만 있는 방문(메뉴 0줄)이어야 한다. routes.json 에 겹침 화면 여는 방법을 반영한다. ux-writer: 창 제목 · 설명 · 버튼 3개 문구. rules-builder: 확인 창 모양은 기존 leave-confirm 과 같은 규칙.

## 3라운드 설계 묶음
기준: `design/05-review/fix-list.md`(2라운드 FAIL) 「설계 파일 변경이 필요한 것」 중 structure-builder 몫 + `design/05-review/quality-r1/decisions.md` 의 상단 영역 · 저장 불가 · 로그인 문구 결정. 바꾼 파일: screens.json · flows.md. 이미 정한 testid · 상태 id · 겹침 화면 id 는 바꾸지 않았고 추가만 했다. G2 · G3 재승인은 이 묶음 전체로 한 번.

| 지적 / 결정 | 바뀐 곳 | 정한 것 |
|---|---|---|
| rv-q28 | receipt result · result-for-visit · result-row-edit overlays + purpose + flows F3 | dialog `thumb-zoom` 등록. 여는 조작 `{click: receipt-thumb-zoom}`, waitFor `thumb-zoom-dialog`(닫기 `thumb-zoom-close`). **loading 에서는 뺀다** — 읽는 중은 몇 초 뒤 결과로 넘어가 창이 사라지므로(fix-list 제안 중 「빼기」 채택). |
| rv-q76 | map.default overlays + purpose | dialog `location-denied`(waitFor `location-denied-dialog`), toast `location-unsupported-toast`, toast `location-out-of-range-toast`. 셋 모두 `{click: current-location-button}` 로 열되 브라우저 위치 조건이 달라야 갈린다(거부 / geolocation 없음 / 지도 범위 밖 좌표). |
| rv-q70 | receipt.loading primaryAction.reason | 「주 행동 없음 — 보조 그만두기만」 |
| rv-q71 | receipt purpose · flows F3 단계 4·5 · F3-b | 계약 문장을 content 키 이름으로: `visit-picker-new` · `visit-picker-nearest` · `replace-confirm-add`(맨 위) · `replace-confirm-ok` · `replace-confirm-cancel` · `replace-confirm-title` · `replace-confirm-body` |
| rv-q68 | visit-detail editing-no-menu `total-mismatch-confirm` open · purpose · flows F5-f | 빈 이름 줄이면 이름 검증이 먼저, 창은 안 뜬다. 여는 조작: `edit-line-add` → fill `edit-menu-name-0` "냉면" → fill `edit-menu-price-0` "10000" → `save-edit-button` (원래 합계가 10000 이 아닌 방문 전제) |
| rv-q77 | register-confirm purpose · flows F5 단계 3 · F5-e | 식당 바꾸기 길 default 머리 제목 「식당 바꾸기」 + 지금 식당 줄(새 testid `current-place-row`, 읽기 줄). 같은 식당 선택은 변경 없음 · 「바꿨어요」 토스트 없음 · 방문 상세로 복귀. 식당 정하기(빈 방문) 길은 그대로 |
| 상단 영역(GNB) | home · visit-detail · place-detail · search · nearby · settings · policy-document · receipt · register-confirm purpose 의 「[3라운드 상단 영역]」 | 고정 + 상태. 기록함 상단: 로고 + 지도 · 검색 · 설정. 사진으로 시작하는 상세(visit-detail 읽기 · place-detail): 뒤로·더 보기 고정, 맨 위/스크롤 중은 사진 위 버튼에 원형 바탕·제목 없음, 사진이 지난 뒤 종이 색 바탕 + 식당 이름 제목. 그 밖: 뒤로 + 제목 고정. 두 상태(맨 위 경계 없음 / 스크롤 중 구분선·그림자), 즉시 전환. 지도 · 온보딩 · 스캔 · 로그인은 스크롤 화면이 아니라 제외 |
| 저장 불가 | home purpose(home.error) · visit-detail purpose(save-blocked) · flows F8-c | 링크 「지금 내보내기」는 설정으로 가지 않고 바로 내려받는다. 구성: 제목 · 본문 · 도움 줄(새 키) · 링크 |
| 로그인 문구 | login purpose · default reason · flows 웹 배포 표 · 주 행동 정책 | 사유를 「서버(백엔드) 연결 전」으로, 「앱 출시 후」 표현 제거. 웹 불가 기능(알림 · 사진첩 전체 정리)의 「앱 출시 준비중」은 그대로 |

### 넘길 것
- **rules-builder**: 상단 영역 시각 규칙(구분선/그림자 · 사진 위 원형 바탕 · 종이 색 바탕 · 360×800 높이) · seed-map 에 `thumb-zoom-dialog`(크게 보기 창) · 지도 위치 거부 창/토스트 둘 · `current-place-row` 지금 식당 줄 · 저장 불가 안내 구성(도움 줄 + 링크).
- **ux-writer**: 저장 불가 문구 확정 + 도움 줄 새 키 · 로그인 문구 정정(login-note · app-soon 로그인 창 · 설정 계정 줄) · register-confirm 식당 바꾸기 머리 키(없으면 추가) + 지금 식당 줄 표시 키 · rv-q75 거부 창 문구 · receipt.loading 의 `thumb-zoom` 키 3쌍은 loading 에서 안 쓰므로 정리 가능.
- **prototype-builder**: ① 상단 영역 고정 ② `receipt-thumb-zoom` 은 result 3상태에만(읽는 중 썸네일에서 ThumbZoom 제거) ③ routes.json 에 새 겹침 화면 4종(thumb-zoom 3상태 · 지도 셋)의 여는 조작 반영, 지도 셋은 캡처 때 위치 권한/좌표 조건 설정 ④ total-mismatch 새 여는 조작 · 이름 검증 순서 ⑤ `current-place-row` · 같은 식당 선택 시 무변경/토스트 없음 ⑥ 「지금 내보내기」 즉시 내려받기(home.error · save-blocked) ⑦ editing-no-menu 캡처 시나리오는 원래 합계가 10000 이 아닌 방문.

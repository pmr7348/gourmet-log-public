# quality-r2 화면 계약 변경 기록 (structure-builder)

기준: `design/05-review/quality-r2/issues.json` 뿌리 이슈 중 계약(screens.json · flows.md)에 걸린 것 + `decisions.md`(영수증 찍기 · Q2-007 · Q2-017 · Q2-018).
바꾼 파일: `design/02-structure/screens.json` · `design/02-structure/flows.md`. 이미 정한 testid · 상태 id · 겹침 화면 id 는 바꾸지 않았고 추가만 했다. viewport 는 모든 화면 `["mobile","mobile-min"]` 그대로. 문구는 content 키 이름으로만 적고 시간 · 이징은 적지 않았다.

## 새로 생긴 것
- 상태 (receipt, 필수 3): `camera` · `camera-review` · `camera-unavailable` (주소 `?state=…`, camera-unavailable 은 `&reason=` 값 denied / no-device / unsupported)
- 주 행동 id: `take-receipt` · `shutter` · `use-photo` · `use-phone-camera` (기존 `pick-receipt` · `retake-receipt` 유지)
- testid (계약 정함, prototype-builder 가 단다): `take-receipt` `camera-viewfinder` `camera-guide-frame` `camera-hint` `camera-shutter` `camera-close` `camera-pick-instead` `camera-review-photo` `retake-photo` `use-photo` `camera-unavailable-note` `use-phone-camera` `phone-camera-input` / `blocked-export-link` · `error-export-link` (내보내기 링크) / `back-to-all`(기록함 needs-check, 코드에 이미 있던 id 를 계약에 등록)
- 겹침 화면 (신규 toast 6): home.error `export-now-toast` · visit-detail.save-blocked `export-now-toast` · visit-detail.first-saved / unmatched-first-saved `export-note-toast` · scan.done-first-saved `export-note-toast` · settings.default `export-before-delete-toast` (모두 `waitFor: export-toast`).
- flows: F3-d(영수증 찍기) · F3-e(카메라를 쓸 수 없음) · F7-d(지도 위치 결과 셋 따로 열기) · 「품질 보강 라운드 quality-r2 추가 규칙」 절

## 이슈별 변경
| Q2-id | 바뀐 파일 | 바뀐 내용 | 다음 담당에게 넘길 것 |
|---|---|---|---|
| F-REC | screens.json · flows.md | receipt 에 camera / camera-review / camera-unavailable 추가. default 하단 바 = 「사진에서 고르기」(왼쪽 테두리) + 「영수증 찍기」(오른쪽 채움 · 메인) 같은 폭, 주 행동 collection(`take-receipt`, `pick-receipt`). camera-review = 「다시 찍기」 + 「이 사진 쓰기」(메인), camera-unavailable = 「사진에서 고르기」 + 「휴대폰 카메라로 찍기」(capture). error 「다시 찍기」→ camera + 보조 「사진에서 고르기」. 방문 상세 「영수증 추가」도 같은 화면. 이력(camera→default, camera-review→camera, 실패 시 camera 칸을 unavailable 로 replace, 촬영 칸은 loading/result 이력에 남기지 않음) · 캡처 방법(가짜 카메라 영상 + 고정 샘플 사진 + `reason` 주소) · 고지 한 줄을 camera-review / camera-unavailable 에도 | 규칙: 어두운 촬영 화면 · 가이드 프레임 브래킷 · 셔터 모양 · 하단 바 같은 폭 두 버튼(vis-03 · vis-04), 셔터 누름 · 프레임 안내 모션, seed-map(ScreenTopBar 없이 닫기만)·custom-registry(촬영 부품이 SEED 에 없으면). 문구: 안내 한 줄 · 이유별 3종 안내(단추와 어긋나지 않게 — Q2-021 교훈) · 버튼 이름. 코드: getUserMedia · 가짜 카메라 · 이력 처리 · routes.json 에 3상태와 reason 변형 |
| Q2-007 | screens.json (visit-detail · place-detail · settings · policy-document 상단 영역, 전 화면 공통 전환 문장) | 사진 상세 상단 상태 셋→넷: ③사진 지난 뒤 종이 바탕 + 버튼이 다른 화면과 같은 자리, ④본문 식당 이름 줄 아랫면이 상단 아래로 지난 뒤에 바 제목(이중 표기 없음, 360 에서 못 지나면 제목 없음). 설정 · 문서는 큰 제목 글자 요소 아랫면 기준. 「전환은 즉시」 문장을 「모션 체계가 정한다」로 교체 | 규칙: 13-14 ③④ 교체(버튼 자리 x17 · 제목 x57, 150ms), 감시 기준. 코드: 감시 요소를 이름 글자 요소로 |
| Q2-017 | screens.json · flows.md | 내보내기 링크 전부(설정 · 첫 기록 안내 3곳 · 저장 불가 2곳 · 확인 창 안) 바로 내려받기 + 결과 토스트 `export-toast` 로 통일. 결과 토스트 절의 옛 「창 안에서 보인다」(pc-53) 방식 폐기, 실패 시 실패 토스트 + 링크 유지. 겹침 화면 toast 6칸 추가 | 문구: 토스트 한 종류(content.json 평평한 `toast.exported` 중복 제거 — R2C-020), 실패 토스트. 규칙: 확인 창 위 토스트 층, 13-4b 갱신. 코드: 첫 기록 안내 · 스캔 완료 링크가 설정으로 가던 것 수정, 캡처 재촬영 |
| Q2-018 | (변경 없음) | 규칙 몫 — 계약에서 할 일 없음 | 규칙: 13-14 에 두 줄 하단 바 상한 25% 예외 |
| Q2-003 | screens.json (login) · flows.md (F9 6-a · 메모 · 이력 규칙) | 로그인 시트를 뒤 화면을 유지하는 모달 라우트로 정의. 닫는 모든 방식 동일, 닫힘 모션 뒤 주소 복귀, 뒤 설정은 다시 그리지 않고 상단 바 유지, 약관 링크 왕복 | 코드: 모달 라우트(설정을 그대로 두고 시트만), Esc/뒤로 가기 닫힘 모션. 규칙: 시트 닫힘 모션 |
| Q2-004 | flows.md (결과 토스트 절) | 「전환 → 내용 → 결과 토스트」, 「토스트 내린 뒤 상태 교체」, 「하단 바 배치 뒤 자리 잡기 · 바뀐 내용을 덮지 않기」 순서와 자리 규칙 | 규칙: 시간 · 이징 · 13-4 토스트 150(d3). 코드: 순서 구현 |
| Q2-016 / rv-q85 | screens.json (home · scan · map · policy-document) · flows.md (F7-b · quality-r2 절) | 기록함 상단은 목록 상태 전부 로고 + 지도 · 검색 · 설정(코드 쪽이 계약으로 오게 함), needs-check 는 상단 뒤로 대신 본문 제목 줄의 보조 「전체 보기」(`back-to-all`), empty 는 로고 + 설정. scan 5상태 · map empty/error 는 화면 상단 형(ScreenTopBar 형)으로. 문서 화면은 바 제목 아래 같은 제목을 또 두지 않음 | 규칙: seed-map needs-check / scan / map 상단 갱신, `back-to-all` 모양. 코드: 옛 TopBar 제거, needs-check 상단. 문구: 「전체 보기」 키 |
| Q2-019 / rv-q77 | screens.json (register-confirm) · flows.md (F5 3 · F5-e 2) | 바꾸기 길 후보 목록에서 지금 식당을 뺌(지금 식당 줄이 이미 있음), 「가장 가까워요」는 남은 후보 중 가장 가까운 곳. find-place 결과에서 지금 식당을 고르면 바꾸지 않고 토스트 없이 돌아가는 규칙은 유지 | 코드: 후보 필터. 문구: 바꾸기 길 안내(「한 곳을 누르면 바로 정해져요」 등) 확인 |
| Q2-020 | screens.json (register-confirm) · flows.md (F2-a2) | 위치 기준이 없을 때(위치 없는 사진 · 후보 0곳) 식당 찾기 목록은 거리 · 「가장 가까워요」 없이 자주 간 곳 순 | 코드: 목록 · 캡처 데이터 |
| Q2-022 / rv-q94 | screens.json (map) · flows.md (신규 F7-d) | 위치 결과 겹침 셋을 주소 조각 `?locate=` 값 denied / unsupported / out-of-range 로 따로 열게 정함(여는 조작은 모두 `current-location-button` 한 번 클릭, 누른 횟수 의존 제거) | 코드: `locate` 조각 처리. routes.json 에 겹침마다 주소 조각을 적고 캡처 · 측정이 따로 열기 |
| Q2-031 | screens.json (nearby) · flows.md (F6-c) | nearby.empty 의 주 행동을 별도 단추가 아니라 가장 가까운 가본 식당 한 줄 자체로 정함(id `open-nearest-place` 유지, testid 는 그 줄) — 같은 일을 하는 단추 제거 | 규칙: seed-map nearby.empty 의 단추(ActionButton) 제거 · 줄에 testid. 문구: `screens.nearby.empty.open-nearest-place` 키 정리. 코드 |

## 계약 몫이 아니라 손대지 않은 것 (참고)
- Q2-001 · 002 · 004~006 · 008~015 · 018 · 021 · 023~030 · 032 · 033: 코드 · 규칙 · 문구 몫(시간 · 이징 · 뼈대 · 예시 데이터 · 줄바꿈 · 문서 목차 등). Q2-005 의 줄 지우기 되돌리기 토스트는 규칙이 정하면 그때 계약에 겹침 화면으로 더한다.

## 확인 요청 (계약 판단이 들어간 곳)
- Q2-016 needs-check: 「뒤로 단추를 상단에 두는 현재 모양」 대신 「계약대로 같은 상단 + 본문 보조 전체 보기」를 골랐다. 반대로 가고 싶으면 13-14 ③ 과 seed-map 에 예외를 등록하는 쪽이다.
- Q2-017 확인 창 안 내보내기: 결정 문장대로 토스트로 통일했다(창 위 토스트 층 필요).
- Q2-022 `?locate=` 는 검증용 주소 조각이다. 정식 화면 동작이 아니라 캡처 · 측정에서 결과를 고정하는 장치.

## precheck 회차 7 반영 (pc-54 ~ pc-62)
위 표의 `?locate=` 조각 · `?reason=` 주소 변형은 아래로 **대체**됐다 (하네스는 상태 주소 하나에서 click · fill 로만 겹침을 연다). 기존 id 는 바꾸지 않았다. 단, 위치 결과 겹침 3개(`location-denied` · `location-unsupported-toast` · `location-out-of-range-toast`)는 id 그대로 map.default 에서 새 상태로 **옮겼다**(default 에서는 캡처할 수 없어서). map.default 에는 `pin-sheet` 만 남는다.

| pc-id | 바뀐 파일 | 반영 내용 | 다음 담당에게 넘길 것 |
|---|---|---|---|
| pc-54 (Major) | screens.json · flows.md (F5 3 · F5-e 2) | 바꾸기 길 남은 후보 0곳 = 새 상태 `register-confirm.change-no-others`: 지금 식당 줄 + 「근처에 다른 식당이 없어요」 취지 한 줄(`change-no-others-note`) + 주 행동 single `search-place`(「다른 식당 찾기」). 후보 1곳 이상이면 default. AC-F1-11 의 50m 밖 식당 출처 = find-place(사진 또는 방문 위치에서의 거리순) | 규칙: change-no-others 배치(지금 식당 줄 아래 안내 + 큰 버튼). 문구: 안내 한 줄. 코드: 후보 0곳 분기, 캡처 데이터(auto-decided 방문 = 50m 안 후보 1곳) |
| pc-55 | screens.json(receipt) · flows.md (F3-d · F3-a · 이력 규칙) | 이력 한 줄: default 가 기준 칸 / 사진 고르기 · 이 사진 쓰기 · 휴대폰 카메라는 default 까지 되감고 loading 을 쌓음 / result · error 는 loading 을 replace / loading 그만두기 · result · error 뒤로 가기 = default / error 다시 찍기 = default 로 되감고 camera 쌓기 | 코드: 이력 처리 |
| pc-56 | 같은 파일 (F3-e) | no-device = 신규 상태 `camera-unavailable-no-device`, 대비 경로는 「사진에서 고르기」 하나(single). 「휴대폰 카메라로 찍기」는 뺌, 안내는 「휴대폰으로 열면 바로 찍을 수 있어요」 취지 | 문구 · 규칙 |
| pc-57 | 같은 파일 | 「막아 둠」(기존 `camera-unavailable`, 설정 허용 안내, 권한 조회가 거부면 camera 를 거치지 않고 바로 이 상태) / 「묻기 창을 닫음」(신규 `camera-dismissed`, 「다시 누르면 다시 물어요」 + `retry-camera` → camera-starting, 설정 안내 없음) 분리 | 문구: 두 안내가 서로 말을 바꾸지 않게. 코드: 권한 조회 · 닫음 판별 |
| pc-58 | 같은 파일 | 이유별 3상태를 `?state=` 로 열게 함: `camera-unavailable`(막아 둠) · `camera-unavailable-no-device` · `camera-unavailable-unsupported` + `camera-dismissed`. 권한 대기 = 신규 `camera-starting`(주 행동 none). 캡처 문장: 앱이 `?state=camera` 에서 고정 영수증 영상을 영상 칸에 흘림(하네스는 가짜 장치 안 켬). `?reason=` 폐기 | 코드: 고정 영상 시나리오(앱 쪽), routes.json 에 새 상태. 규칙: camera-starting 모양 |
| pc-59 | screens.json(map) · flows.md (F7-d) | 위치 결과를 상태로 분리: 신규 `map.locate-denied` · `map.locate-unsupported` · `map.locate-out-of-range`(주소 `?state=…`, 시나리오가 결과 고정, 각 상태에서 `current-location-button` 한 번 클릭으로 겹침 하나). `?locate=` 폐기 | 코드: 상태별 위치 결과 시나리오. routes.json 갱신 |
| pc-60 | screens.json(home · login) · flows.md (이력 규칙) | `back-to-all`: 앞 칸이 기록함 기본이 아니면 home.default 로 replace / `/login` 앞 칸 없이 열면 뒤에 설정을 그리고 닫기는 설정으로 replace | 코드 |
| pc-61 | screens.json(visit-detail) · flows.md (결과 토스트 절) | 신규 상태 `visit-detail.save-blocked-export-failed`(save-blocked 와 같은 화면, 주 행동 `go-home-done`) + 겹침 `export-failed-toast`(toast, 여는 조작 = `blocked-export-link` 클릭, waitFor `export-failed-toast`). 내려받기 실패는 시나리오가 고정. 여섯 자리 실패 모양은 같음 | 문구: 실패 토스트. 규칙: 실패 토스트 모양. 코드: 실패 시나리오 |
| pc-62 | screens.json(register-confirm) · flows.md (F2-a2) | 위치 있는 사진의 후보 0곳 뒤 찾기 목록은 사진 위치에서의 거리와 거리순을 남기고 「가장 가까워요」만 뺌. 위치 없는 사진만 거리 없이 자주 간 곳 순 | 코드 · 캡처 데이터 |

### 회차 7 에서 추가한 id
- 상태: `register-confirm.change-no-others` · `receipt.camera-starting` · `receipt.camera-dismissed` · `receipt.camera-unavailable-no-device` · `receipt.camera-unavailable-unsupported` · `map.locate-denied` · `map.locate-unsupported` · `map.locate-out-of-range` · `visit-detail.save-blocked-export-failed`
- 주 행동 id: `retry-camera` (다른 새 행동 id 없음 — 기존 `search-place` · `pick-receipt` · `use-phone-camera` · `open-pin` · `go-home-done` 재사용)
- testid: `change-no-others-note` · `retry-camera`
- 겹침: `visit-detail.save-blocked-export-failed` 의 `export-failed-toast` (waitFor 도 `export-failed-toast`)
- 옮긴 것: map.default 의 위치 결과 겹침 3개 → 새 locate-* 상태 (id 동일)
- 폐기: 주소 조각 `?locate=` · `?reason=` (아직 구현 전이라 영향 없음)

## 규칙 단계 요청 반영 — 줄 지우기 되돌리기 토스트 (Q2-005)
| Q2-id | 바뀐 파일 | 바뀐 내용 | 다음 담당에게 넘길 것 |
|---|---|---|---|
| Q2-005 | screens.json (visit-detail.editing) · flows.md (F5 단계 5-a) | 겹침 `edit-line-removed-toast`(toast) 등록: 여는 조작 `edit-line-delete` 클릭, waitFor `result-toast`(되돌리기 `result-toast-undo`). editing-no-menu 는 줄을 더해야 지울 수 있어 대표를 editing 한 곳에만 둠. 되돌리기면 줄이 제자리로 복귀 | 코드: 줄 지우기 + 토스트 + 복귀, routes.json 에 겹침 추가 |

## 날짜 · 시각 피커를 SEED 컴포넌트로 교체 (사용자 결정, decisions.md)
| 항목 | 바뀐 파일 | 바뀐 내용 | 다음 담당에게 넘길 것 |
|---|---|---|---|
| 날짜 · 시각 시트 | screens.json (visit-detail.editing · editing-no-menu · editing-invalid) · flows.md (F5 단계 5-b) | 세 상태에 sheet 겹침 `date-sheet`(`edit-date-input` 클릭, waitFor `date-sheet`) · `time-sheet`(`edit-time-input` 클릭, waitFor `time-sheet`) 등록. 확인 버튼 testid `date-sheet-confirm` · `time-sheet-confirm`. 확인하면 칸 값 갱신, 시트 밖 · 닫기는 바뀌지 않음 | 코드: BottomSheet + DatePicker(미래 날짜 막기) / TimePicker 휠, routes.json 겹침 추가. 규칙: seed-map 매핑 (id 동일) |

## 수정 라운드 2 (최종 검수 1라운드 FAIL 뒤 · decisions.md 「최종 검수 1라운드 FAIL 뒤」)
| 지적 id | 바뀐 파일 | 바뀐 내용 | 다음 담당에게 넘길 것 |
|---|---|---|---|
| rv-r2-34 (V5F-005 · pc-54 갱신) | screens.json (register-confirm purpose) · flows.md (F5 단계 3 · F5-e 단계 2) | 바꾸기 길에서 50m 안에 다른 후보가 없으면 지금 식당을 뺀 근처 후보를 거리순으로 조금 먼 곳까지 default 에 보인다. 거리는 줄마다 유지(Q2-020 · pc-62 와 같은 규칙), 50m 안 후보가 없으면 「가장 가까워요」는 붙이지 않음(있으면 그중 가장 가까운 곳에 붙임). 맨 아래 「이름으로 찾기」(find-place 진입). change-no-others 는 후보가 정말 0곳일 때만. 「늘 change-no-others」 문장 삭제 | 코드: 먼 후보 조회 · 거리순 · 목록 아래 찾기 줄, 캡처 데이터(auto-decided 방문은 먼 후보가 있는 값으로, change-no-others 는 후보 0곳 값으로). 규칙: 목록 맨 아래 찾기 줄 배치. 문구: 「이름으로 찾기」 키 |
| 그 밖 계약 몫 | - | fix-list 3절 중 계약(screens.json · flows.md)에 걸린 것은 rv-r2-34 하나뿐. 나머지(rv-r2-07 · 32 · 42 = 문구 · 규칙)는 계약 변경 없음. 3-2 항목은 모두 코드로 맞추므로 계약 변경 없음 | - |

추가한 id: 없음 (상태 · 행동 · testid · 겹침 모두 기존 그대로)

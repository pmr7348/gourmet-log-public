# quality-r2 최종 검수 1라운드 — 묶음 F: UX 흐름
- 검수일 2026-11-09 · 대상 design/04-build/flow-strips-r3/ (62 시나리오 × 390 · 360, blocked 0) · 기계용 판 `F.json`
- 계약: design/02-structure/flows.md · quality-r2-changes.md · 사용자 결정 design/05-review/quality-r2/decisions.md
- 연 화면: 390 은 244 단계 전부, 360 은 바뀐 흐름(F3 계열 전부 · F9-login · F5-line-undo · F7-loc · F8-blocked · F8-export-failed · F2-b-leave)과 토스트 · 시트 · 확인 창 단계. 비교로 flow-strips-r2 2장, captures 1장도 열었다
- 프로브(Playwright 실제 클릭, 개발 서버 5279): 영수증 이력 10가지 × 2크기(`evidence/V5F-receipt-history-probe.json`), 크게 보기 창, find-place 시나리오, 합계 유지 저장, 위치 거부 창, 날짜 · 시각 시트(`evidence/V5F-*.png`)
- 점수는 매기지 않았다

## 1. 뿌리 이슈 판정 (fixed 10 · partial 5 · not-fixed 0 · regressed 0)
| id | 판정 | 근거 |
|---|---|---|
| F-REC | **partial** | 찍기 길은 계약대로다: 두 버튼 같은 폭, 촬영 · 확인 · 다시 찍기, 카메라 불가 4종, 방문 상세에서 들어와도 같은 화면. 이력 결과도 pc-55 와 같다. 다만 receipt.error 에 보조 「사진에서 고르기」가 없다 (F3-a/01 → V5F-001) |
| pc-55 | **fixed** | 프로브 결과: camera 뒤로 · 닫기 = default, review 뒤로 = camera. 「이 사진 쓰기」 · 고르기 · 촬영 중 고르기 → 결과 → 뒤로 = /receipt → 한 번 더 = 기록함. 읽는 중 그만두기 = default. 방문 상세 길은 /receipt/v1 → 방문 상세. 코드는 loading 을 replace 하는 대신 읽기 칸 하나(?step=read)를 쓰지만 사용자가 겪는 결과는 같다 |
| Q2-003 | **partial** | 흐름은 맞다: 시트 뒤 설정과 상단 바가 그대로 있고, 닫기 · 뒤로 · Esc 모두 /settings 로 돌아오며 로그인 칸 한 칸만 걷힌다. /login 을 직접 열고 닫으면 설정으로 replace 된다. 뒤 설정이 뼈대로 번쩍이는 모션은 V5A-001 · V5C-004 몫이라 partial |
| Q2-004 | **partial** | 토스트가 도착 화면과 함께 서고, 되돌리기 때 새 버튼과 겹치지 않는다. 하지만 영수증을 붙인 네 흐름(F3 #8 · F3-b #6 · F3-attach-toast #3 · F3-picker #3) 모두 토스트가 붙인 줄을 덮는다. 두 크기 같다 |
| Q2-005 | **fixed** | 줄을 지우면 되돌리기 토스트가 서고, 되돌리면 같은 자리로 돌아온다. 메뉴를 더하면 새 줄이 하단 바 위로 스크롤되고 이름 칸에 초점이 간다 |
| Q2-016 | **fixed** | 흐름으로 닿는 needs-check 상단이 로고 + 지도 · 검색 · 설정이고, 제목 줄에 「전체 보기」가 있다 |
| Q2-017 | **fixed** | 첫 기록 안내 · 저장 불가 · 기록함 error · 설정 모두 이동 없이 같은 토스트가 뜬다. 실패하면 실패 토스트가 뜨고 링크는 그대로 남는다 |
| Q2-019 | **fixed** | 「지금 식당」 줄이 따로 있고 후보 목록에서는 빠진다. 「가장 가까워요」는 남은 후보 중 가장 가까운 곳에 붙는다 (F5-e · F5-auto) |
| Q2-020 | **partial** | 시나리오를 주소에 붙여 바로 열면 규칙대로 나온다. 하지만 흐름(F2-a · F2-a2)에서는 find-place 로 갈 때 ?state 가 빠져 48m 「가장 가까워요」가 그대로 보인다 (V5F-004) |
| Q2-021 | **fixed** | 다시 물을 수 있는 거부: 「위치를 허용하면…」 + 위치 허용하기로 문구와 버튼이 맞다. 막아 둔 경우는 설정 안내만 있는 별도 창이다 |
| Q2-022 | **fixed** | 위치 결과 셋이 상태로 나뉘어 각각 따로 열린다 |
| Q2-023 | **fixed** | 예시 끝내기 창에서 예시 띠도 어둠 아래로 들어간다 |
| Q2-031 | **fixed** | nearby.empty 는 별도 버튼 없이 가장 가까운 행이 주 행동이고, 누르면 식당 상세로 간다 |
| Q2-032 | **fixed** | 이름을 채우자마자 오류 표시가 사라진다 |
| Q2-033 | **partial** | 안내 한 키를 두 길이 같이 쓴다. 그래서 기록함 길에서는 화면에 없는 「이 방문에 붙이기」 버튼을 가리킨다 (V5F-003) |

## 2. 흐름 판정 (62 시나리오: pass 50 · issue 9 · regressed 1 · gap 2, 프로브 2 pass)
- **issue**: F2-a · F2-a2 (V5F-004), F3 · F3-b · F3-attach-toast · F3-picker (Q2-004 덮음), F3-a (V5F-001), F3-c (V5F-003), F5-auto (V5F-005)
- **regressed**: F3-zoom (V5F-002, r2 에서는 정상)
- **gap**(시나리오가 규칙을 못 봄): F5-e2 · F8-c (V5F-006)
- 막다른 길: 없다. 카메라 불가 4종에도 모두 나가는 버튼이 있다
- 이력 규칙 위반: 없다. 로그인 모달 · 영수증 촬영 · F11 goBackTo · F13 모두 맞다. `about:blank` 로 끝나는 흐름은 goto 로 시작했기 때문이다
- 되돌리기 도착: 모두 맞다. F2-undo · F2-b-leave → 기록함 「되돌렸어요」, F5-e/g/h · F5-edit-toast · F3-attach-toast · F5-line-undo → 제자리
- 날짜 · 시각 시트(F5 5-b)는 흐름 캡처에 없어서 프로브로 확인했다. 확인을 누르면 칸에 반영되고, Esc 로 닫으면 값이 그대로다. 두 크기 같고 페이지 오류는 0

## 3. 새 이슈 (Critical 0 · Major 2 · Minor 3 · Polish 1, 회귀 2)
| id | 대상 · 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 · 설계 변경 |
|---|---|---|---|---|---|---|
| V5F-001 | receipt.error · F3-a (both) | Major | prd · usability:대체성 · usability:오류회복성 · writing:원칙8 | 읽기 실패 화면에는 「다시 찍기」와 「영수증 없이 기록함으로」만 있다. 계약의 보조 「사진에서 고르기」가 없는데 본문은 「다시 찍거나 사진에서 골라 주세요」라고 한다 | error 의 보조를 pick-receipt 로 둔다 | prototype-builder · 없음 |
| V5F-002 | receipt.result · result-for-visit · result-row-edit 의 thumb-zoom · F3-zoom (both) | Major (회귀) | pyramid-1 · prd · usability:예측가능성 | 크게 보기 창이 깨졌다. reduced 에서는 표 줄과 하단 바가 창 · 어둠 위에 그려진다. 일반 모션에서는 창이 썸네일(86×72) 안에 갇히는데, 남아 있는 thumb-fly transform 이 기준 상자가 되기 때문이다 (Q2-009 수정이 원인). 최종 캡처 receipt--result--thumb-zoom@mobile.png 도 같다 | 애니메이션이 끝나면 transform 을 none 으로 돌리거나 포털로 그린다. 쌓임 순서도 정리한다 | prototype-builder · 없음 |
| V5F-003 | receipt.result-row-edit 기록함 길 · F3-c (both) | Minor (회귀) | writing:원칙8 · usability:일관성 | 안내 「다 고쳤으면 ‘이 방문에 붙이기’를…」가 뜨는데 이 화면의 버튼은 「붙일 방문 고르기」다 | 길마다 키를 나누거나 버튼 이름을 부르지 않는 문장으로 바꾼다 | ux-writer · content.json |
| V5F-004 | register-confirm.find-place · F2-a · F2-a2 (both) | Minor | prd · usability:정확성 · usability:일관성 | find-place 로 갈 때 ?state 가 빠져 앞 화면(위치 없음 · 근처 0곳)과 모순되는 48m 「가장 가까워요」가 보인다. no-candidates 데이터도 50m 안 장소를 담고 있다 | 시나리오를 다음 칸으로 넘기고 데이터 거리를 바로잡는다 | prototype-builder · 없음 |
| V5F-005 | auto-decided → 식당 바꾸기 · F5-auto (both) | Minor | prd · usability:일관성 | 계약 pc-54 는 「자동 결정 방문은 늘 change-no-others」인데 실제로는 239m~ 후보 3곳이 뜬다. 후보 목록이 50m 안으로 한정되지 않는다 | 화면을 계약에 맞추거나 계약 문장을 고친다 | prototype-builder (계약을 고치면 structure-builder) · 없음 |
| V5F-006 | run-flows.mjs (F5-e2 · F8-c · F8-b · F5-f · 날짜 · 시각 시트) | Polish | llm-inferred | 시나리오가 지금 화면과 어긋나 확인하려던 규칙을 못 본다. 날짜 · 시각 시트 시나리오는 아예 없다 | 시나리오를 고치고 F5 5-b 를 더한다 | prototype-builder · 없음 |

## 4. 참고 (이슈 아님)
- 촬영 흐름 캡처의 영상은 Chromium 가짜 장치(초록 시험 화면)다. 찍은 사진 확인 화면에는 가로 4:3 전체가 보여서 촬영 화면의 세로 프레임과 범위가 다르다. 실제 휴대폰은 세로 영상이라 차이가 작을 것으로 보고 이슈로 올리지 않았다
- F3-camera #10 등에서 버튼이 진하게 보이는 것은 마지막 클릭 위치에 마우스가 남은 hover 표시다
- F9 · F10 · F11 의 설정 화면은 fullPage 캡처라 어둠과 시트가 844(800) 아래에서 끊겨 보인다. 캡처 방식 때문이다

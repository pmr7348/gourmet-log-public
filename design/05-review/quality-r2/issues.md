# 품질 보강 검수 quality-r2 — 통합 이슈 목록

- 원본: `parts/carry.json` 39 · `parts/M1.json` 14 · `parts/M2.json` 15 · `decisions.md` 「영수증 찍기」 1 = 원래 이슈 69건 — 원본과 `issues/` 폴더는 그대로 둔다 (F-REC 용 `issues/receipt--default/` 만 새로 만듦)
- 통합일 2026-11-08 · 새 검수 아님 (원본 지적을 같은 뿌리로 묶음 · 심각도는 묶인 것 중 가장 높은 것)
- 기계용: `issues.json` · 영역별 보기: `by-area.md` · 모션 체계 제안: `motion-system-proposal.md` (rules-builder 입력 · 제안) · 검토 페이지: `index.html`

## 요약

| 항목 | 값 |
|---|---|
| 원래 이슈 | 69건 (Critical 0 · Major 9 · Minor 39 · Polish 21) — carry 39 · M1 14 · M2 15 · F-REC 1 |
| 뿌리 이슈 | **34건** (Critical 0 · Major 7 · Minor 18 · Polish 9) |
| 묶은 뿌리 | 15건이 원래 이슈 50건을 묶음 (겹친 지적 35건 줄어듦) · 단독 19건 |
| carry ↔ 모션 겹침 | 4 뿌리에서 묶음 — Q2-001(로딩 뼈대 rv-q14 · rv-q86 · rv-q92) · Q2-003(로그인 시트 뒤 rv-q90) · Q2-004(토스트 rv-q57) · Q2-007(상단 바 rv-q88 · rv-q89 · rv-q100) |
| 모션 뿌리 | 14건 (모션 체계 제안에 걸린 뿌리 11건) |
| 설계 파일 변경 필요 | 뿌리 24건 (코드만 10건) |
| 사용자 판단 필요 | 3건 (+ F-REC 은 이미 「확정」) |
| 아직 판정 못 함 | 4건 (아래 목록) |

**영역별 (뿌리 이슈 대표 영역)**: motion 14 · ux/flow 1 · ux 5 · flow 3 · writing 3 · visual 6 · graphic 1 · responsive 1

**담당별 (뿌리 이슈에 걸린 수 · 한 이슈에 여러 담당 가능)**: prototype-builder 27 · rules-builder 17 · ux-writer 7 · structure-builder 5 · graphic 3

> `graphic` 은 하네스 에이전트가 아니라 그림 제작 담당(2D=Claude · 3D/실사=Codex · 모션=Blender, 자산은 `public/assets/{그룹}`)이다. 코드 반영은 prototype-builder.

> 모션 뿌리의 「체계」 부분(시간 · 이징 · 순서 규칙)은 `motion-system-proposal.md` 한 장으로 rules-builder 에게 넘긴다. 뿌리 표의 담당이 rules-builder 를 포함하는 것은 그 때문이다.

## 사용자 판단 필요

| Q-id | 심각도 | 요약 | 원래 id | 판단할 것 |
|---|---|---|---|---|
| Q2-007 | Minor | 상단 바 바뀜이 스크롤 경계에서 툭 바뀌고 시점이 어긋난다 — 사진 상세에서 투명 바 뒤로 글이 비치고, 설정은 제목이 아무 데도 없는 구간이 있으며, 식당 상세 360 은 바 제목과 본문 이름이 붙은 채 멈추고, 방문 상세는 바뀐 뒤 아이콘 · 제목 자리가 다른 화면과 8 갈린다 | M2-005 · M2-006 · R2C-026 · R2C-025 · R2C-037 | R2C-025 는 visual-spec pending — 바 제목 나오는 시점을 옮길지 사용자 확인 뒤 / R2C-037 은 바뀐 뒤 버튼 자리를 다른 화면에 맞출지(전환 순간 아이콘이 8 옮겨 감) 지금 규칙 13-14 ④ 를 둘지 정해야 한다 |
| Q2-017 | Minor | 「내보내기」가 자리마다 다르게 움직이고 다르게 알린다 — 같은 회색 상자 링크가 한 곳은 설정으로 이동, 한 곳은 바로 내려받기이고, 내보낸 뒤 토스트도 둘(content.json 같은 키 중복) | R2C-034 · R2C-020 | R2C-034 — 첫 기록 안내 · 스캔 완료의 「기록 내보내기」 링크를 바로 내려받기로 바꿀지, 이동 링크로 두고 이름만 이동을 말하게 할지(flows F12-a) 정해야 한다 |
| Q2-018 | Minor | 두 줄 하단 바 · 예시 띠 화면의 고정 영역이 화면의 22~23% 로 design-rules 13-14 상한 17% 를 넘는다 | R2C-019 | 확정 규칙 기준을 바꾸는 일 — 코드는 두고 13-14 ⑤ⓖ 에 「두 줄 하단 바 · 예시 띠 화면은 25% 까지」 예외를 둘지, 상한 17% 에 맞춰 화면을 고칠지 정해야 한다 |

- 이미 정한 것: **F-REC 영수증 찍기** — `decisions.md` 사용자 결정 (결정 칸 「확정」). 반영 순서 계약 → 규칙 → 문구 → 👤 재승인 → 구현 → 검수.
- 모션 체계 제안(`motion-system-proposal.md`)은 rules-builder 가 design-rules.md 에 옮긴 뒤 설계 수정 묶음 재승인(👤)으로 확정된다 — 이 문서는 확정이 아니다.

## 아직 판정 못 함

| 대상 | 원래 id | 뿌리 | 이유 | 다음에 할 것 | 폴더 |
|---|---|---|---|---|---|
| appear-home-list · appear-nearby · appear-search-results | M2-014 | Q2-001 | 캡처 창 1000ms 안에 뼈대 → 실제 목록 전환이 찍히지 않음 (흰 → 종이색 번쩍임만 판정) | 캡처 창 2000ms 로 다시 캡처 | [motion--appear-home-list](issues/motion--appear-home-list/) |
| art-first-save-stamp (첫 기록 도장) | M2-015 | Q2-011 | 캡처 창 1000ms 안에 뼈대(990ms)까지만 찍혀 도장 움직임 · 토스트와 동시 시작 여부(design-rules 354행)를 못 봄 | 캡처 창 2000ms 로 다시 캡처 | [motion--art-first-save-stamp](issues/motion--art-first-save-stamp/) |
| load-scan-result (scan.loading → done) | M2-009 | Q2-009 | msw 시나리오 한계로 캡처 없음 — src/screens/scan/index.tsx 코드로만 판정 | loading → done 이 이어지는 시나리오로 캡처 | [motion--load-scan-result](issues/motion--load-scan-result/) |
| 움직임 줄이기 — 뼈대 빛 띠 · 진행 원 (참고) | M2-003 | Q2-006 | reduced 비교본이 스캔선 · 올리기 시트 · 토스트 셋뿐 — 반복 움직임은 코드(app.css:217)로만 판정, 확신 중간이라 Major 로 둠 | reduced 캡처에 home.loading · nearby.loading · settings(진행 원) 추가 | [motion--reduced-compare](issues/motion--reduced-compare/) |

## 심각도

- 묶은 뿌리의 심각도는 묶인 원본 중 가장 높은 것이다. 원본 심각도는 `issues.json` 의 `sourceDetails` 에 그대로 있다.
- carry 의 Polish 14건은 원본 `severity: Minor` + `polish: true` 라 Polish 로 셌다 (carry.md 「Minor (Polish)」).
- Major 의 근거 태그를 모두 확인했다 — `llm-inferred` 단독 Major 0건. llm-inferred 가 달린 원본 27건(carry 20 · M1 1 · M2 6)은 모두 Minor 이하이고, 그중 llm-inferred 하나만 달린 것(M2-006 · M2-013 · R2C-005 · R2C-009 · R2C-010 · R2C-011 · R2C-025)은 Polish · Minor 다.

## 뿌리 이슈

결정 칸: 사용자가 `고칠 것` · `나중` · `안 고침` 중 하나를 적는다 (F-REC 은 「확정」).

| Q-id | 심각도 | 영역 | 대상 화면/흐름/인터랙션 | 한 줄 요약 | 원래 id | 담당 | 바뀌는 설계 파일 | 폴더 | 결정 |
|---|---|---|---|---|---|---|---|---|---|
| F-REC | Major | ux/flow | receipt.default · receipt.error · visit-detail 「영수증 추가」 진입 | 영수증을 앱 안에서 찍을 수 없다 — PRD 의 영수증 촬영(가이드 프레임 · 확인 · 다시 찍기)이 빠지고 사진 고르기만 있다 (사용자 확정: 「영수증 찍기」 메인 + 「사진에서 고르기」 나란히) | F-REC | prototype-builder · rules-builder · ux-writer · structure-builder | design-rules.md · content.json · screens.json · flows.md · seed-map.json · custom-registry.json | [receipt--default](issues/receipt--default/) | 확정 |
| Q2-001 | Major | motion | select-rating · toast-show · toast-show@reduced · nav-home-to-visit · nav-home-to-settings · nav-visit-back · nav-receipt-to-visit · nav-register-to-visit · nav-home-to-search · appear-home-list · appear-nearby · appear-search-results · search.loading · home.loading · nearby.loading | 제자리 갱신이 없다 — 평가 칩 · 식당 없이 두기 · 화면 들어가기마다 화면 전체가 뼈대로 번쩍이며 0.4초 안에 2~3번 갈아 그리고, 그 뼈대도 실제 화면 구조와 달라 다 불러오면 튄다 | M2-001 · M1-008 · M1-002 · M1-003 · M2-014 · R2C-002 · R2C-023 · R2C-029 | prototype-builder · rules-builder | design-rules.md | [motion--select-rating](issues/motion--select-rating/) [motion--toast-show@reduced](issues/motion--toast-show@reduced/) [motion--toast-show](issues/motion--toast-show/) [motion--nav-home-to-visit](issues/motion--nav-home-to-visit/) [motion--nav-home-to-settings](issues/motion--nav-home-to-settings/) [motion--nav-visit-back](issues/motion--nav-visit-back/) [motion--nav-receipt-to-visit](issues/motion--nav-receipt-to-visit/) [motion--nav-register-to-visit](issues/motion--nav-register-to-visit/) [motion--nav-home-to-search](issues/motion--nav-home-to-search/) [motion--appear-home-list](issues/motion--appear-home-list/) [search--loading](issues/search--loading/) [home--loading](issues/home--loading/) [nearby--loading](issues/nearby--loading/) |  |
| Q2-002 | Major | motion | nav-home-to-visit · nav-visit-back · nav-home-to-map · nav-home-to-search · nav-home-to-settings · nav-receipt-to-visit · nav-register-to-visit | 화면 전환에 방향이 없다 — 8종 모두 한 칸(33ms)에 통째로 바뀌어 들어갔는지 돌아왔는지 움직임으로 알 수 없다 | M1-001 | rules-builder | design-rules.md · visual-spec.json | [motion--nav-visit-back](issues/motion--nav-visit-back/) [motion--nav-home-to-visit](issues/motion--nav-home-to-visit/) [motion--nav-home-to-search](issues/motion--nav-home-to-search/) [motion--nav-home-to-settings](issues/motion--nav-home-to-settings/) [motion--nav-receipt-to-visit](issues/motion--nav-receipt-to-visit/) [motion--nav-register-to-visit](issues/motion--nav-register-to-visit/) |  |
| Q2-003 | Major | motion | nav-settings-to-login · sheet-login-close · login.default | 로그인 시트가 시트가 아니라 화면 교체로 열리고 닫힌다 — 뒤 설정 화면이 빈 화면 · 뼈대 · 설정으로 세 번 바뀌고, Esc 로 닫으면 내려가는 움직임 없이 사라지며, 시트 뒤 설정에는 상단 바 대신 빈 자리가 있다 | M1-004 · M1-005 · R2C-027 | prototype-builder | - | [motion--nav-settings-to-login](issues/motion--nav-settings-to-login/) [motion--sheet-login-close](issues/motion--sheet-login-close/) [login--default](issues/login--default/) |  |
| Q2-004 | Major | motion | toast-show · toast-show@mobile-min · nav-receipt-to-visit · nav-register-to-visit · toast-undo · receipt.result-for-visit.receipt-attached-toast | 토스트가 자리 · 순서를 지키지 않는다 — 자리 잡은 뒤 하단 바를 따라 다시 움직이고, 도착 화면보다 먼저 뜨며, 되돌리기 때 새 버튼 위에 겹치고, 붙인 영수증 표를 덮는다 | M1-006 · M1-007 · M1-009 · R2C-013 | prototype-builder · rules-builder | design-rules.md | [motion--toast-show](issues/motion--toast-show/) [motion--toast-show@mobile-min](issues/motion--toast-show@mobile-min/) [motion--nav-receipt-to-visit](issues/motion--nav-receipt-to-visit/) [motion--nav-register-to-visit](issues/motion--nav-register-to-visit/) [motion--toast-undo](issues/motion--toast-undo/) [receipt--result-for-visit--receipt-attached-toast](issues/receipt--result-for-visit--receipt-attached-toast/) |  |
| Q2-005 | Major | motion | edit-line-delete · edit-line-add | 고치기의 메뉴 줄 지우기 · 더하기가 움직임 없이 한 프레임에 바뀐다 — 지우면 아랫줄 「지우기」가 손가락 아래로 올라와 연달아 지울 수 있고 되돌리기가 없으며, 더하면 새 줄이 하단 바 아래로 가려진다 | M2-002 · M2-010 | prototype-builder · rules-builder | design-rules.md · content.json | [motion--edit-line-delete](issues/motion--edit-line-delete/) [motion--edit-line-add](issues/motion--edit-line-add/) |  |
| Q2-006 | Major | motion | reduced-motion 전역 규칙 (app.css:217) — Skeleton · ProgressCircle 반복 움직임 · sheet-upload-open@reduced · toast-show@reduced · reduced-compare | 움직임 줄이기 설정이 반복 움직임(뼈대 빛 띠 · 진행 원)을 멈추지 않고 0.01ms 주기로 돌게 두며, 반대로 짧은 페이드까지 모두 꺼 시트 · 토스트가 툭 나타난다 | M2-003 · M1-013 | prototype-builder · rules-builder | design-rules.md | [motion--reduced-compare](issues/motion--reduced-compare/) [motion--sheet-upload-open@reduced](issues/motion--sheet-upload-open@reduced/) [motion--toast-show@reduced](issues/motion--toast-show@reduced/) |  |
| Q2-007 | Minor ⚑ | motion | topbar-photo-scroll · topbar-home-scroll · settings.default · place-detail.default · visit-detail.default | 상단 바 바뀜이 스크롤 경계에서 툭 바뀌고 시점이 어긋난다 — 사진 상세에서 투명 바 뒤로 글이 비치고, 설정은 제목이 아무 데도 없는 구간이 있으며, 식당 상세 360 은 바 제목과 본문 이름이 붙은 채 멈추고, 방문 상세는 바뀐 뒤 아이콘 · 제목 자리가 다른 화면과 8 갈린다 | M2-005 · M2-006 · R2C-026 · R2C-025 · R2C-037 | prototype-builder · rules-builder | design-rules.md | [motion--topbar-photo-scroll](issues/motion--topbar-photo-scroll/) [motion--topbar-photo-scroll@mobile-min](issues/motion--topbar-photo-scroll@mobile-min/) [motion--topbar-home-scroll](issues/motion--topbar-home-scroll/) [motion--topbar-home-scroll@mobile-min](issues/motion--topbar-home-scroll@mobile-min/) [settings--default](issues/settings--default/) [place-detail--default](issues/place-detail--default/) [visit-detail--default](issues/visit-detail--default/) |  |
| Q2-008 | Minor | motion | press-chip · press-button · press-icon · press-row · sheet-upload-open · sheet-upload-open@mobile-min | 눌림 피드백이 부품마다 세기 · 속도가 다르다 — 행은 바로, 큰 버튼은 색 차이가 거의 없고, 아이콘 · 칩은 늦거나 안 보이며, 기록함 「올리기」는 누른 뒤 0.1초 넘게 아무 변화가 없다 | M2-004 · M1-014 | prototype-builder · rules-builder | design-rules.md | [motion--press-chip](issues/motion--press-chip/) [motion--press-button](issues/motion--press-button/) [motion--press-icon](issues/motion--press-icon/) [motion--sheet-upload-open](issues/motion--sheet-upload-open/) |  |
| Q2-009 | Minor | motion | load-receipt-result · load-scan-result (scan.loading → done) | 로딩 → 결과가 한 프레임에 바뀐다 — 영수증 사진이 가운데에서 썸네일 자리로 순간 이동하고, 사진 정리 진행 막대는 0.2초 움직이고 0.5초 멈추다 100% 에 닿지 않고 완료로 넘어간다 | M2-007 · M2-009 | prototype-builder · rules-builder | design-rules.md | [motion--load-receipt-result](issues/motion--load-receipt-result/) [motion--load-scan-result](issues/motion--load-scan-result/) |  |
| Q2-010 | Minor | motion | art-onboarding-next · search-clear · art-notification-expand | 다음 그림을 미리 받지 않아 그림이 늦게 · 반쪽으로 뜬다 — 온보딩 다음 쪽 빈칸 · 검색 최근 기록 썸네일 하나씩 툭툭 · 알림 펼침 아이콘이 뒤늦게 붙음 | M2-011 · M2-012 · M2-013 | prototype-builder · rules-builder | design-rules.md | [motion--art-onboarding-next](issues/motion--art-onboarding-next/) [motion--search-clear](issues/motion--search-clear/) [motion--art-notification-expand](issues/motion--art-notification-expand/) |  |
| Q2-011 | Minor | motion | dialog-replace-open · dialog-delete-open · sheet-more-open · toast-show · art-first-save-stamp | 모션 시간 · 이징 체계 표가 없다 — 시간이 SEED 부품마다 따로이고(창 200 · 어둠 100 등) 「SEED 기본」과 「토스트 d4」가 섞이며, 그림 파일 안 움직임(도장 · 동심원 · 스캔)은 체계와 인벤토리에서 빠졌다 | M1-012 · M2-015 | rules-builder · graphic | design-rules.md · visual-spec.json | [motion--dialog-replace-open](issues/motion--dialog-replace-open/) [motion--dialog-delete-open](issues/motion--dialog-delete-open/) [motion--toast-show](issues/motion--toast-show/) [motion--art-first-save-stamp](issues/motion--art-first-save-stamp/) |  |
| Q2-012 | Minor | motion | dialog-delete-open | 더 보기 시트 → 지우기 확인 창 교체 때 내려가는 시트 · 나타나는 창 · 어둠 두 겹이 한꺼번에 움직인다 | M1-010 | rules-builder | design-rules.md | [motion--dialog-delete-open](issues/motion--dialog-delete-open/) |  |
| Q2-013 | Minor | motion | sheet-pin-open | 지도 핀 시트가 지도 전체를 어둡게 덮어 고른 핀 표시가 흐려진다 (레퍼런스는 지도를 그대로 둔다) | M1-011 | rules-builder | design-rules.md | [motion--sheet-pin-open](issues/motion--sheet-pin-open/) |  |
| Q2-014 | Minor | motion | art-scanline (+ load-receipt-result 사진 위 스캔선) | 영수증 읽는 중 스캔선이 실제 사진 위에서는 거의 안 보이고, 움직임 줄이기에서는 사진 가운데 멈춰 취소선처럼 보인다 | M2-008 | prototype-builder · graphic | design-rules.md | [motion--art-scanline](issues/motion--art-scanline/) [motion--load-receipt-result](issues/motion--load-receipt-result/) |  |
| Q2-015 | Minor | responsive | visit-detail.unmatched · login.migrate · policy-document.default · register-confirm.find-place · receipt.result.replace-confirm · visit-detail.auto-decided | 줄바꿈 공통 처리가 여러 자리에 안 먹거나 새 꺾임을 만든다 — 구 가운데 꺾임 · 고아 줄 · 홀로 남은 「이」 · 가운뎃점으로 시작하는 줄 · 「8월 19일 / 방문」 갈림 (360 중심) | R2C-001 · R2C-021 · R2C-028 · R2C-032 · R2C-033 · R2C-038 | prototype-builder · ux-writer | - | [visit-detail--unmatched](issues/visit-detail--unmatched/) [visit-detail--auto-decided](issues/visit-detail--auto-decided/) [login--migrate](issues/login--migrate/) [policy-document--default](issues/policy-document--default/) [register-confirm--find-place](issues/register-confirm--find-place/) [receipt--result--replace-confirm](issues/receipt--result--replace-confirm/) |  |
| Q2-016 | Minor | visual | home.needs-check · policy-document.default · scan.default | 상단 바 구성이 계약 · 다른 화면과 갈린다 — 기록함 needs-check · empty 가 13-14 ③ · seed-map 과 다르고, 문서 화면은 바 제목 아래 같은 제목이 또 서며, scan 은 옛 TopBar 라 정렬 수정이 닿지 않았다 | R2C-022 · R2C-024 · R2C-039 | prototype-builder · rules-builder · structure-builder | design-rules.md · seed-map.json | [home--needs-check](issues/home--needs-check/) [home--empty](issues/home--empty/) [policy-document--default](issues/policy-document--default/) [scan--default](issues/scan--default/) [map--empty](issues/map--empty/) [map--error](issues/map--error/) |  |
| Q2-017 | Minor ⚑ | flow | flow.F12-a · flow.F8-blocked | 「내보내기」가 자리마다 다르게 움직이고 다르게 알린다 — 같은 회색 상자 링크가 한 곳은 설정으로 이동, 한 곳은 바로 내려받기이고, 내보낸 뒤 토스트도 둘(content.json 같은 키 중복) | R2C-034 · R2C-020 | prototype-builder · ux-writer · structure-builder | content.json · flows.md | [flow--F12-a](issues/flow--F12-a/) [flow--F8-blocked](issues/flow--F8-blocked/) |  |
| Q2-018 | Minor ⚑ | visual | receipt.result | 두 줄 하단 바 · 예시 띠 화면의 고정 영역이 화면의 22~23% 로 design-rules 13-14 상한 17% 를 넘는다 | R2C-019 | rules-builder | design-rules.md | [receipt--result](issues/receipt--result/) |  |
| Q2-019 | Minor | flow | flow.F5-e | 식당 바꾸기 목록 맨 위 「가장 가까워요」가 지금 식당 자신인데 표시가 없다 | R2C-018 | prototype-builder · rules-builder · ux-writer | flows.md | [flow--F5-e](issues/flow--F5-e/) |  |
| Q2-020 | Minor | flow | flow.F2-a2 | 위치 없는 사진 · 근처 후보 0곳 뒤 식당 찾기 목록에 무엇에서 가까운지 모르는 거리와 「가장 가까워요」가 붙는다 | R2C-035 | prototype-builder | - | [flow--F2-a2](issues/flow--F2-a2/) |  |
| Q2-021 | Minor | writing | map.default.location-denied | 지도 위치 거부 창 본문은 「브라우저 설정에서 바꾸라」는데 버튼은 이 자리에서 다시 묻는 「위치 허용하기」라 어긋나고, 본문이 구 가운데서 꺾인다 | R2C-030 | prototype-builder · ux-writer | content.json | [map--default--location-denied](issues/map--default--location-denied/) |  |
| Q2-022 | Minor | ux | map.default.location-unsupported-toast | 지도 위치 미지원 · 범위 밖 토스트가 거부 창과 같은 조작으로 열려(누른 횟수에 기댐) 따로 재현 · 측정이 안 된다 | R2C-031 | prototype-builder · structure-builder | screens.json | [map--default--location-unsupported-toast](issues/map--default--location-unsupported-toast/) |  |
| Q2-023 | Minor | visual | flow.demo | 흐름 주소(demo=1)로 연 예시 끝내기 확인 창에서 예시 띠만 어둠 밖에 밝게 남아 눌러도 되는 것처럼 보인다 | R2C-036 | prototype-builder | - | [flow--demo](issues/flow--demo/) |  |
| Q2-024 | Minor | visual | search.default | 검색 최근 검색어 칩의 보이는 알약이 × 눌림 칸까지 감싸 커지고, 360 에서 칩 셋이 두 줄로 넘어가 「최근 기록」을 밀어낸다 | R2C-017 | prototype-builder | - | [search--default](issues/search--default/) |  |
| Q2-025 | Polish | graphic | map.error · map.empty · register-confirm.empty · receipt.error | 상태 그림이 상태 뜻과 어긋난다 — 지도 오류에 온전한 와이파이 물결 · 빈 지도에 꽂힌 핀 · 세 상태에 같은 수첩 + 돋보기 · 영수증 오류 그림에 인주 빨강 없음 | R2C-009 · R2C-010 · R2C-015 · R2C-016 | prototype-builder · graphic | - | [map--error](issues/map--error/) [map--empty](issues/map--empty/) [register-confirm--empty](issues/register-confirm--empty/) [receipt--error](issues/receipt--error/) |  |
| Q2-026 | Polish | ux | visit-detail.default.place-changed-toast · visit-detail.unmatched-kept | 캡처 예시 데이터가 어색하다 — 카페로 바꿨는데 평양냉면 사진 · 식당 없이 둔 방문이 다른 방문과 같은 사진 | R2C-004 · R2C-005 | prototype-builder | - | [visit-detail--default--place-changed-toast](issues/visit-detail--default--place-changed-toast/) [visit-detail--unmatched-kept](issues/visit-detail--unmatched-kept/) |  |
| Q2-027 | Polish | writing | home.empty | 기록함 빈 화면이 같은 행동을 「올리면」 · 「고르기」 두 동사로 부른다 | R2C-003 | ux-writer | content.json | [home--empty](issues/home--empty/) |  |
| Q2-028 | Polish | visual | search.results | 검색 결과의 식당 구분선만 화면 끝까지 닿고 다른 선은 본문 여백 안이다 | R2C-006 | prototype-builder | - | [search--results](issues/search--results/) |  |
| Q2-029 | Polish | visual | place-detail.default | 식당 상세 「지도에서 보기」 아래가 다른 구역 사이보다 넓게 빈다(눌림 상자 패딩 + 구역 간격) | R2C-007 | prototype-builder | - | [place-detail--default](issues/place-detail--default/) |  |
| Q2-030 | Polish | ux | policy-document.default | 처리방침 문서가 조항 12개를 한 줄로 이어 목차 · 맨 위로 가기가 없다 | R2C-008 | prototype-builder · rules-builder | design-rules.md | [policy-document--default](issues/policy-document--default/) |  |
| Q2-031 | Polish | ux | nearby.empty | 근처 빈 화면의 주 행동 「가장 가까운 곳 보기」가 바로 위 행을 누르는 것과 같은 일을 한다 | R2C-011 | structure-builder | screens.json | [nearby--empty](issues/nearby--empty/) |  |
| Q2-032 | Polish | ux | visit-detail.editing-invalid | 고치기에서 빈 메뉴 이름을 채워도 빨간 테두리 · 오류 문구가 저장을 누를 때까지 남는다 | R2C-012 | prototype-builder | - | [visit-detail--editing-invalid](issues/visit-detail--editing-invalid/) |  |
| Q2-033 | Polish | writing | receipt.result-row-edit | 영수증 줄 고치기 중 안내가 결과 화면 안내와 한 단어만 다르고 고치기를 끝내는 단추가 없다 | R2C-014 | prototype-builder · ux-writer | content.json | [receipt--result-row-edit](issues/receipt--result-row-edit/) |  |

⚑ = 사용자 판단 필요

## 원래 id → 뿌리

| 원래 id | r1 id | 심각도 | 뿌리 |
|---|---|---|---|
| F-REC | - | Major | F-REC |
| M1-001 | - | Major | Q2-002 |
| M1-002 | - | Major | Q2-001 |
| M1-003 | - | Minor | Q2-001 |
| M1-004 | - | Major | Q2-003 |
| M1-005 | - | Major | Q2-003 |
| M1-006 | - | Major | Q2-004 |
| M1-007 | - | Minor | Q2-004 |
| M1-008 | - | Minor | Q2-001 |
| M1-009 | - | Minor | Q2-004 |
| M1-010 | - | Minor | Q2-012 |
| M1-011 | - | Minor | Q2-013 |
| M1-012 | - | Minor | Q2-011 |
| M1-013 | - | Polish | Q2-006 |
| M1-014 | - | Polish | Q2-008 |
| M2-001 | - | Major | Q2-001 |
| M2-002 | - | Major | Q2-005 |
| M2-003 | - | Major | Q2-006 |
| M2-004 | - | Minor | Q2-008 |
| M2-005 | - | Minor | Q2-007 |
| M2-006 | - | Polish | Q2-007 |
| M2-007 | - | Minor | Q2-009 |
| M2-008 | - | Minor | Q2-014 |
| M2-009 | - | Minor | Q2-009 |
| M2-010 | - | Minor | Q2-005 |
| M2-011 | - | Minor | Q2-010 |
| M2-012 | - | Polish | Q2-010 |
| M2-013 | - | Polish | Q2-010 |
| M2-014 | - | Polish | Q2-001 |
| M2-015 | - | Polish | Q2-011 |
| R2C-001 | rv-q12 | Minor | Q2-015 |
| R2C-002 | rv-q14 | Minor | Q2-001 |
| R2C-003 | rv-q47 | Polish | Q2-027 |
| R2C-004 | rv-q48 | Polish | Q2-026 |
| R2C-005 | rv-q49 | Polish | Q2-026 |
| R2C-006 | rv-q50 | Polish | Q2-028 |
| R2C-007 | rv-q51 | Polish | Q2-029 |
| R2C-008 | rv-q52 | Polish | Q2-030 |
| R2C-009 | rv-q53 | Polish | Q2-025 |
| R2C-010 | rv-q54 | Polish | Q2-025 |
| R2C-011 | rv-q55 | Polish | Q2-031 |
| R2C-012 | rv-q56 | Polish | Q2-032 |
| R2C-013 | rv-q57 | Polish | Q2-004 |
| R2C-014 | rv-q58 | Polish | Q2-033 |
| R2C-015 | rv-q59 | Polish | Q2-025 |
| R2C-016 | rv-q60 | Polish | Q2-025 |
| R2C-017 | rv-q73 | Minor | Q2-024 |
| R2C-018 | rv-q77 | Minor | Q2-019 |
| R2C-019 | rv-q82 | Minor | Q2-018 |
| R2C-020 | rv-q83 | Minor | Q2-017 |
| R2C-021 | rv-q84 | Minor | Q2-015 |
| R2C-022 | rv-q85 | Minor | Q2-016 |
| R2C-023 | rv-q86 | Minor | Q2-001 |
| R2C-024 | rv-q87 | Minor | Q2-016 |
| R2C-025 | rv-q88 | Minor | Q2-007 |
| R2C-026 | rv-q89 | Minor | Q2-007 |
| R2C-027 | rv-q90 | Minor | Q2-003 |
| R2C-028 | rv-q91 | Minor | Q2-015 |
| R2C-029 | rv-q92 | Minor | Q2-001 |
| R2C-030 | rv-q93 | Minor | Q2-021 |
| R2C-031 | rv-q94 | Minor | Q2-022 |
| R2C-032 | rv-q95 | Minor | Q2-015 |
| R2C-033 | rv-q96 | Minor | Q2-015 |
| R2C-034 | rv-q97 | Minor | Q2-017 |
| R2C-035 | rv-q98 | Minor | Q2-020 |
| R2C-036 | rv-q99 | Minor | Q2-023 |
| R2C-037 | rv-q100 | Minor | Q2-007 |
| R2C-038 | rv-q101 | Minor | Q2-015 |
| R2C-039 | rv-q102 | Minor | Q2-016 |

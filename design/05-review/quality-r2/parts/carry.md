# quality-r2 · 묶음 carry — r1 에서 넘어온 지적 39건

- 새 검수가 아니다. 판정 · 측정은 r1(review.json 4라운드 · verify-r4.md §5) 그대로 옮겼고, 현재 캡처(코드 해시 sha256:d0f4cb81caca…)에서 아직 보이는지만 열어 확인했다.
- 옮긴 수 39 (Minor 25 · Polish 14) · 해소됨으로 뺀 수 0 · 폴더 36개
- 설계 파일 변경 필요 14 · 코드만 25
- area 는 review.json 에 칸이 없어 r1 묶음 분류(ux · writing · visual · flow · graphic · responsive)로 다시 붙였다 — carry.json 에 원래 dimension 도 함께 적음
- 정적 캡처로 안 보이는 동작 이슈(R2C-012 rv-q56 · R2C-026 rv-q89 · R2C-027 rv-q90 · R2C-031 rv-q94)는 코드 · routes.json 으로, 스크롤 이슈(R2C-025 rv-q88 · R2C-037 rv-q100)는 같은 해시의 verify-r4 스크롤 끝 화면으로 확인했다
- rv-q32(처리방침 자리 표시)는 다음 묶음(출시 체크리스트) 몫이라 넣지 않음

| id | r1 id | 대상 | 크기 | area | severity | 담당 | 설계 파일 | 폴더 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|
| R2C-001 | rv-q12 | visit-detail.unmatched | 360 | responsive | Minor | prototype-builder | 없음 | visit-detail--unmatched/ | 보임 |
| R2C-002 | rv-q14 | search.loading | both | ux | Minor | prototype-builder | 없음 | search--loading/ | 보임 |
| R2C-003 | rv-q47 | home.empty | both | writing | Minor (Polish) | ux-writer | design/03-rules/content.json | home--empty/ | 보임 |
| R2C-004 | rv-q48 | visit-detail.default.place-changed-toast | both | ux | Minor (Polish) | prototype-builder | 없음 | visit-detail--default--place-changed-toast/ | 보임 |
| R2C-005 | rv-q49 | visit-detail.unmatched-kept | both | ux | Minor (Polish) | prototype-builder | 없음 | visit-detail--unmatched-kept/ | 보임 |
| R2C-006 | rv-q50 | search.results | both | visual | Minor (Polish) | prototype-builder | 없음 | search--results/ | 보임 |
| R2C-007 | rv-q51 | place-detail.default | both | visual | Minor (Polish) | prototype-builder | 없음 | place-detail--default/ | 보임 |
| R2C-008 | rv-q52 | policy-document.default | both | ux | Minor (Polish) | rules-builder · prototype-builder | design/03-rules/design-rules.md (문서 화면 목차 규칙 — 넣을 경우) | policy-document--default/ | 보임 |
| R2C-009 | rv-q53 | map.error | both | graphic | Minor (Polish) | graphic | 없음 | map--error/ | 보임 |
| R2C-010 | rv-q54 | map.empty | both | graphic | Minor (Polish) | graphic | 없음 | map--empty/ | 보임 |
| R2C-011 | rv-q55 | nearby.empty | both | ux | Minor (Polish) | structure-builder | design/02-structure/screens.json | nearby--empty/ | 보임 |
| R2C-012 | rv-q56 | visit-detail.editing-invalid | both | ux | Minor (Polish) | prototype-builder | 없음 | visit-detail--editing-invalid/ | 보임 |
| R2C-013 | rv-q57 | receipt.result-for-visit.receipt-attached-toast | both | ux | Minor (Polish) | prototype-builder | 없음 | receipt--result-for-visit--receipt-attached-toast/ | 보임 |
| R2C-014 | rv-q58 | receipt.result-row-edit | both | writing | Minor (Polish) | ux-writer · prototype-builder | design/03-rules/content.json | receipt--result-row-edit/ | 보임 |
| R2C-015 | rv-q59 | register-confirm.empty | both | graphic | Minor (Polish) | graphic · prototype-builder | 없음 | register-confirm--empty/ | 보임 |
| R2C-016 | rv-q60 | receipt.error | both | graphic | Minor (Polish) | graphic | 없음 | receipt--error/ | 보임 |
| R2C-017 | rv-q73 | search.default | both | visual | Minor | prototype-builder | 없음 | search--default/ | 보임 |
| R2C-018 | rv-q77 | flow.F5-e | both | flow | Minor | rules-builder · prototype-builder · ux-writer | design/02-structure/flows.md | flow--F5-e/ | 보임 |
| R2C-019 | rv-q82 | receipt.result | both | visual | Minor | rules-builder | design/03-rules/design-rules.md | receipt--result/ | 보임 |
| R2C-020 | rv-q83 | flow.F8-blocked | both | writing | Minor | ux-writer → prototype-builder | design/03-rules/content.json | flow--F8-blocked/ | 보임 |
| R2C-021 | rv-q84 | login.migrate | 360 | responsive | Minor | prototype-builder | 없음 | login--migrate/ | 보임 |
| R2C-022 | rv-q85 | home.needs-check | both | visual | Minor | rules-builder (→ structure-builder) | design/03-rules/design-rules.md, design/03-rules/seed-map.json | home--needs-check/ | 보임 |
| R2C-023 | rv-q86 | home.loading | both | ux | Minor | prototype-builder | 없음 | home--loading/ | 보임 |
| R2C-024 | rv-q87 | policy-document.default | both | visual | Minor | rules-builder | design/03-rules/design-rules.md | policy-document--default/ | 보임 |
| R2C-025 | rv-q88 | place-detail.default | 360 | visual | Minor | rules-builder | design/03-rules/design-rules.md | place-detail--default/ | 보임 |
| R2C-026 | rv-q89 | settings.default | both | ux | Minor | prototype-builder | 없음 | settings--default/ | 보임 |
| R2C-027 | rv-q90 | login.default | both | visual | Minor | prototype-builder | 없음 | login--default/ | 보임 |
| R2C-028 | rv-q91 | policy-document.default | 390 | responsive | Minor | prototype-builder | 없음 | policy-document--default/ | 보임 |
| R2C-029 | rv-q92 | nearby.loading | both | ux | Minor | prototype-builder | 없음 | nearby--loading/ | 보임 |
| R2C-030 | rv-q93 | map.default.location-denied | both | writing | Minor | ux-writer → prototype-builder | design/03-rules/content.json | map--default--location-denied/ | 보임 |
| R2C-031 | rv-q94 | map.default.location-unsupported-toast | both | ux | Minor | prototype-builder · structure-builder | design/02-structure/screens.json | map--default--location-unsupported-toast/ | 보임 |
| R2C-032 | rv-q95 | register-confirm.find-place | both | responsive | Minor | prototype-builder · ux-writer | 없음 | register-confirm--find-place/ | 보임 |
| R2C-033 | rv-q96 | receipt.result.replace-confirm | 360 | responsive | Minor | prototype-builder | 없음 | receipt--result--replace-confirm/ | 보임 |
| R2C-034 | rv-q97 | flow.F12-a | both | flow | Minor | structure-builder | design/02-structure/flows.md | flow--F12-a/ | 보임 |
| R2C-035 | rv-q98 | flow.F2-a2 | both | flow | Minor | prototype-builder | 없음 | flow--F2-a2/ | 보임 |
| R2C-036 | rv-q99 | flow.demo | both | visual | Minor | prototype-builder | 없음 | flow--demo/ | 보임 |
| R2C-037 | rv-q100 | visit-detail.default | both | visual | Minor | rules-builder | design/03-rules/design-rules.md | visit-detail--default/ | 보임 |
| R2C-038 | rv-q101 | visit-detail.auto-decided | 360 | responsive | Minor | prototype-builder | 없음 | visit-detail--auto-decided/ | 보임 |
| R2C-039 | rv-q102 | scan.default | both | visual | Minor | prototype-builder | 없음 | scan--default/ | 보임 |

## 폴더별

- `issues/visit-detail--unmatched/` — R2C-001
- `issues/visit-detail--auto-decided/` — R2C-038 · R2C-001(함께)
- `issues/search--loading/` — R2C-002
- `issues/home--empty/` — R2C-003 · R2C-022(함께)
- `issues/visit-detail--default--place-changed-toast/` — R2C-004
- `issues/visit-detail--unmatched-kept/` — R2C-005
- `issues/search--results/` — R2C-006
- `issues/place-detail--default/` — R2C-007 · R2C-025
- `issues/policy-document--default/` — R2C-008 · R2C-024 · R2C-028
- `issues/map--error/` — R2C-009 · R2C-039(함께)
- `issues/map--empty/` — R2C-010 · R2C-039(함께)
- `issues/nearby--empty/` — R2C-011
- `issues/visit-detail--editing-invalid/` — R2C-012
- `issues/receipt--result-for-visit--receipt-attached-toast/` — R2C-013
- `issues/receipt--result-row-edit/` — R2C-014
- `issues/register-confirm--empty/` — R2C-015
- `issues/receipt--error/` — R2C-016
- `issues/search--default/` — R2C-017
- `issues/flow--F5-e/` — R2C-018
- `issues/receipt--result/` — R2C-019
- `issues/flow--F8-blocked/` — R2C-020
- `issues/login--migrate/` — R2C-021
- `issues/home--needs-check/` — R2C-022
- `issues/home--loading/` — R2C-023
- `issues/settings--default/` — R2C-026
- `issues/login--default/` — R2C-027
- `issues/nearby--loading/` — R2C-029
- `issues/map--default--location-denied/` — R2C-030
- `issues/map--default--location-unsupported-toast/` — R2C-031
- `issues/register-confirm--find-place/` — R2C-032
- `issues/receipt--result--replace-confirm/` — R2C-033
- `issues/flow--F12-a/` — R2C-034
- `issues/flow--F2-a2/` — R2C-035
- `issues/flow--demo/` — R2C-036
- `issues/visit-detail--default/` — R2C-037
- `issues/scan--default/` — R2C-039

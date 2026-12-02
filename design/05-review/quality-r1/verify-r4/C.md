# quality-r1 최종 검수 4라운드 — 검증 2 (묶음 C: 안내 상자 · 알림 띠 · nearby · 흐름 회귀)
- 검수일 2026-11-08 · 회차 4 (사용자 승인 추가 라운드) · 캡처 해시 = 현재 해시 `sha256:d0f4cb81cacaf90b320eb40219e3f6bf1fc8c24983431479124fc93709c76ea2` (code-hash 다시 계산해도 같음)
- 확인한 캡처: 49장 (화면×상태 25칸 · 390 @mobile · 360 @mobile-min) + 흐름 연속 캡처 7장 · 흐름 묶음판 10장(360, `evidence/V4C-flow-sheet--*`) · 3라운드 비교 1장 — 한 장씩 직접 열어 봄
- 측정(measure, --phase audit): `evidence/V4C-rvq13--*` (8) · `V4C-nearby--nearby--empty@*` · `V4C-scan-top--scan--done-first-saved@*`
- 안내 상자 · 알림 띠 전수 확인: `evidence/V4C-callout-probe.json` (routes.json 전 칸 × 2크기 + 겹침 화면 — 상자가 있는 58개 (칸×크기))
- 기계용 판: `C.json`

## 1. 앞 라운드 지적 판정
| id | 판정 | 근거 |
|---|---|---|
| rv-q81 (Major) | **fixed** | nearby.empty 390 · 360 「1km 안에는 가본 식당이 없어요」 → 을지면옥 **1.1km** (3라운드 삼청수제비 48m). 행 (1,364) 388×97 · 버튼 (17,776) (측정 V4C-nearby). 그림 핀도 원 밖. F6-c 에서 을지면옥 상세로 이어짐. 다른 상태: default 48 · 231 · 463 · 615m 모두 1km 안 · 가까운 순 / no-location 거리 없이 자주 간 순 / 식당 찾기 목록도 을지면옥 1.1km — 같은 값 |
| rv-q13 (회귀) | **fixed** | 글↔링크(규칙 4): scan.done-first-saved 580.5 → 584.5 = **4** (360 573.5 → 577.5) · 상자 70 / first-saved 551 → 555 = **4** (360 483.8 → 487.8) · 상자 89 / unmatched-first-saved 512 → 516 = **4** (360 462.8 → 466.8). 설명↔버튼(규칙 12): auto-decided 390 532 → 544 = **12** · 360 (설명 두 줄 38) 483.8 → 495.8 = **12**. 3라운드 23 · 31 → 4 · 12 |

## 2. 회귀 확인 — 안내 상자 · 알림 띠 전부
- 상자가 있는 칸: onboarding.page-3 · permission-denied, scan.done-first-saved, home.default · needs-check · demo-edited · error (+겹침 upload-sheet · demo-exit-confirm), visit-detail.first-saved · unmatched-first-saved(+more-sheet · delete-confirm) · auto-decided · save-blocked, receipt.default, place-detail.share-fallback, settings.default(+export-toast · delete-all-confirm · delete-all-final · app-soon-notification), revisit-notification.rated, nearby.no-location, login.default · migrate · loading(+app-soon-login, 시트 뒤 설정)
- 모든 title · description 높이 = 줄 수 × 19 → **빈 줄 0**. title 과 (뒤에 링크 · 버튼이 오는) description 의 `::after` = none (probe)
- 제목↔설명: 제목 19 바로 아래 설명이 다음 줄(간격 0 — 3라운드와 같은 줄 간격, 굵기로 구분). 한 줄 제목 뒤 간격이 사라진 곳 없음: 제목만 있는 rated-note 60 · 아이콘과 가운데 정렬 그대로
- 저장 불가 상자(home.error · visit-detail.save-blocked)는 SEED title/description 대신 Text 를 써서 이번 변경을 받지 않음 — 네 줄 · 상자 167 두 크기 같음
- 확인 창 안 「먼저 기록 내보내기」 상자 64 = 링크만 · 최소 높이 48 + 위아래 8 (설정 코드의 의도 높이)
- 줄바꿈: 두 문장 상자는 문장마다 한 줄 유지. 새로 깨진 곳 없음. 이미 있던 꺾임 1건(auto-decided 360 「가장 / 가까운」)을 V4C-001 로 올림

## 3. 흐름 (flow-strips-r2, 단계 순서대로)
| 시나리오 | 결과 | 본 것 |
|---|---|---|
| F6-c | pass | nearby.empty 을지면옥 1.1km → 식당 상세 을지면옥(3번 방문) — rv-q81 흐름 쪽도 맞음 |
| F6 | pass | 기록함 → 위치 물음 → 목록 48~615m → 삼청수제비 상세(2번 방문) |
| F6-a | pass | 위치 없이 → 안내 상자 한 줄 + 자주 간 순 → 을지면옥 상세 |
| F6-b | pass | 식당 없음 → 확인 필요 목록, 안내 상자 제목 + 설명 두 줄 |
| F8-blocked | pass | 저장 불가 상자 네 줄 그대로 → 내보내기 토스트가 떠도 상자 유지 → 기록함 error 같은 상자 → 토스트 |
| F2 | pass | 업로드 시트 → 식당 정하기 → 상세 토스트 → 기록함 |
| F2-c | pass | 빈 기록함 → 첫 방문 → 첫 기록 상자(제목 · 설명 · 링크, 빈 줄 없음) |
| F2-c2 | pass | 스캔 → 완료 저장 안내 상자 한 줄 + 링크 → 기록함 |
| F2-undo · F2-b-leave · F2-a2 · F2-b · F5-auto | pass | 단계 순서대로 이상 없음. F2-b#4 뒤로 = about:blank 는 goto 로 시작한 흐름(지난 라운드와 같음 · 결함 아님). F5-auto 첫 장의 360 꺾임은 V4C-001 |

## 4. 새 이슈 (Critical 0 · Major 0 · Minor 2, 회귀 0)
| id | 대상 · 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 · 설계 변경 |
|---|---|---|---|---|---|---|
| V4C-001 | visit-detail.auto-decided (360) | Minor | ui-detail:G | 360 에서 「사진 찍은 곳에서 가장 / 가까운 식당으로 정했어요」 — 「가장 가까운」 이 한 구인데 그 가운데서 꺾인다(설명 높이 38 · 폭 298, 측정 V4C-rvq13--visit-detail--auto-decided@mobile-min). 3라운드 캡처(design/04-build/evidence/V3B-rvq12--visit-detail--auto-decided@mobile-min--audit.png)에도 같은 꺾임이 있어 이번 ::after 변경이 만든 회귀는 아님. 390 은 한 줄 | 문구는 그대로 두고 「가장 가까운 식당으로」를 nowrap 덩어리로 묶거나, 첫 줄을 「사진 찍은 곳에서」 로 끊는다 | prototype-builder · 없음 |
| V4C-002 | scan.* (상단 바가 있는 상태) · map (같은 TopBar — 측정 안 함) (both) | Minor | ui-detail:C · usability:일반화 가능성 | scan 화면 상단은 ScreenTopBar 가 아니라 옛 TopBar(src/ui/Frame.tsx)를 써서 이번 rv-q80 수정이 닿지 않았다. 측정: 뒤로 버튼 (9,12) 48×48 · 아이콘 x21 · 제목 「고른 사진 정리」 x61 y25 (두 크기 같음, V4C-scan-top--scan--done-first-saved@mobile(-min)). 같은 라운드 nearby.empty 는 아이콘 x17 · 제목 x57 · y17(390)/13(360) (V4C-nearby). 본문 왼쪽 선 17 보다 4 안쪽이고, 화면을 오가면 뒤로 · 제목 자리가 가로 4 · 세로 8~12 만큼 뛴다. rv-q80 대상 31칸 목록에 scan · map 이 없어 함께 빠졌다. 4 차이라 과업 영향은 없어 Minor | scan(과 map) 상단을 ScreenTopBar 로 바꾸거나 TopBar 에 같은 정렬 규칙(아이콘 = 본문 선 · 제목 = 뒤로 오른쪽 x1)을 적용한다 | prototype-builder · 없음 |

## 5. 다시 매긴 점수 (두 크기 중 나쁜 쪽 · 위계/가독성/밀도/일관성/사용성/라이팅)
| 화면.상태 | 점수 | 메모 |
|---|---|---|
| nearby.empty | 5/5/5/5/5/5 | rv-q81 fixed — 「1km 안에는 가본 식당이 없어요」 아래 을지면옥 1.1km(두 크기). 그림의 핀도 원 밖. 상단 뒤로 아이콘 x17 · 제목 x57(측정 V4C-nearby) — 앞 라운드 사용성 3 · 일관성 4 회복 |
| nearby.default | 5/5/5/5/5/5 | 1km 안 4곳 48 · 231 · 463 · 615m 가까운 순 그대로(모두 1km 안). 상단 바는 nearby.empty 와 같은 부품(측정 x17 · x57) |
| nearby.ask-location | 5/5/5/5/5/5 | 변화 없음 · 상단 바 정렬(nearby.empty 와 같은 부품) |
| nearby.loading | 5/5/5/4/5/5 | 뼈대 5행이 실제 행(사진 56 · 3줄)과 크기 다름 — V3D-003 그대로(이번 범위 밖) |
| nearby.no-location | 5/5/5/5/5/5 | 안내 상자 한 줄(상자 50 · 설명 19 — probe) · 자주 간 순 7곳 · 거리 표시 없음(위치 없음이라 맞음) |
| nearby.no-places | 5/5/5/5/5/5 | 두 문장 문장마다 한 줄 · 「식당 정하기」 |
| scan.done-first-saved | 4/5/5/4/5/5 | rv-q13 fixed — 상자 70 · 설명 19(한 줄) · 글↔링크 4(측정). 밀도 4 → 5. 일관성 4: 이 화면 상단은 옛 TopBar(아이콘 x21 · 제목 x61, 측정 V4C-scan-top) → V4C-002. 위계 4 는 앞 라운드 사유 그대로 |
| visit-detail.first-saved | 5/5/5/5/5/5 | rv-q13 fixed — 제목 19 → 설명 19 → 링크(설명 아래 4), 상자 89(두 크기), 설명 한 줄. 밀도 4 → 5 |
| visit-detail.unmatched-first-saved | 5/4/5/5/5/5 | rv-q13 fixed(글↔링크 4) · 밀도 4 → 5. 가독성 4 는 360 시각 안내 「…없어 올린 / 시각으로」 rv-q12 partial 그대로 — 안내 상자 밖 |
| visit-detail.auto-decided | 5/4/5/5/5/5 | rv-q13 fixed — 설명 끝 ↔ 버튼 12(390: 532 → 544 · 360: 483.8 → 495.8) · 밀도 4 → 5. 360 설명 「사진 찍은 곳에서 가장 / 가까운 식당으로 정했어요」 구 가운데 꺾임 → V4C-001(3라운드 캡처에도 같은 꺾임 — 새 회귀 아님) |
| visit-detail.save-blocked | 5/5/5/5/5/5 | 저장 불가 상자는 SEED title/description 대신 Text 를 써서 이번 ::after 변경을 받지 않음 — 네 줄 · 상자 167 두 크기 같음(probe) · 제목 ↔ 본문 · 본문 ↔ 도움 줄 간격 유지 |
| home.error | 4/5/4/5/5/4 | 저장 불가 상자 167(두 크기) 변화 없음. 아래 확인 필요 상자: 제목 19 → 설명(390 한 줄 · 360 두 줄 38) → 오른쪽 링크, 빈 줄 없음(probe). 앞 라운드 위계 · 밀도 · 라이팅 4 의 사유(A 묶음)는 이번 변경과 무관해 그대로. 일관성은 다른 묶음 판정을 따름 — 여기서는 상자 관련 감점 없음 |
| home.default | 4/5/4/5/5/5 | 확인 필요 상자 66(390) · 85(360) — 제목/설명/링크 겹침 · 빈 줄 없음(probe). 360 은 F6 · F2-undo 흐름 첫 장으로 확인. 앞 라운드 점수 유지 |
| home.needs-check | 4/5/4/4/5/5 | 안내 상자 제목 19 + 설명 19 = 상자 66(두 크기). 앞 라운드 사유(V3A-005 뒤로 · 로고) 그대로 |
| home.demo-edited | 4/5/4/5/5/5 | 확인 필요 상자 home.default 와 같음(probe). 앞 라운드 점수 유지 |
| settings.default | 5/5/5/5/5/5 | 저장 안내 상자 두 문장 각 한 줄(상자 66 · 설명 38, probe). ::after 제거 뒤 둘째 문장 뒤 빈 줄 없음. 뒤로 화살표가 큰 제목 「설정」과 같은 선으로 보임(rv-q80 판정은 다른 묶음) |
| settings.default.delete-all-confirm | 5/5/5/5/5/5 | 창 안 「먼저 기록 내보내기」 상자 64(두 크기) — 링크만 있는 상자라 ::after 영향 없음, 최소 높이 48 + 위아래 8 의 의도 높이(src/screens/settings/index.tsx). 확인 창 문장 줄바꿈 유지 |
| settings.default.delete-all-final | 5/5/5/5/5/5 | 같은 상자 64 · 한 줄 설명 |
| place-detail.share-fallback | 5/5/5/5/5/5 | 공유 대체 안내 두 문장 각 한 줄(상자 66 · 설명 38, probe) |
| onboarding.page-3 | 5/5/4/5/5/5 | 안심 상자 두 문장 각 한 줄(상자 66 · 설명 38). 앞 라운드 밀도 4 사유 그대로 |
| onboarding.permission-denied | 4/5/4/5/5/5 | 거부 안내 상자 두 문장 각 한 줄(상자 66 · 설명 38). 앞 라운드 점수 유지 |
| receipt.default | 5/5/5/5/5/5 | 외부 전송 안내 상자 한 문장이 두 줄(두 크기 「…읽으려고 / 외부 서비스로 보내요」, 설명 38 · 2줄 — probe) — 구 경계에서 꺾여 문제 없음. 뒤로 + 「영수증」 자리가 nearby 와 같은 위치(캡처 대조) |
| revisit-notification.rated | 5/5/5/5/5/5 | 제목만 있는 상자 60 · 아이콘과 가운데 정렬 — ::after 제거 뒤에도 같은 높이(probe) |
| login.default | 4/5/4/5/4/5 | 시트 뒤 설정의 저장 안내 상자 66 · 38(probe 두 크기). 앞 라운드 점수 유지 |
| login.migrate | 5/4/4/5/5/5 | 시트 뒤 설정 안내 상자 같음(probe 두 크기). 앞 라운드 V3A-002 그대로 |

4점 미만 칸: 없음. nearby.empty 사용성 3 → 5 (rv-q81 fixed). 이 묶음에 남은 Critical · Major 는 0이다.
rv-q80(상단 바) 판정은 다른 검증 묶음 몫이다. 점수에는 직접 잰 값만 넣었다: nearby.empty 아이콘 x17 · 제목 x57, scan 아이콘 x21 · 제목 x61(V4C-002).

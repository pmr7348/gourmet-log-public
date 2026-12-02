# quality-r2 최종 검수 3라운드 — 합친 판정 · 다음 라운드로 넘길 것

- 검수일 2026-11-13 · 캡처 design/04-build/captures/index.json · 코드 해시 캡처 sha256:9307add3… = 현재 sha256:9307add3… (code-hash)
- 판정 파일: design/05-review/review.json (round 3 · **PASS** — 미해결 Critical 0 · Major 0 · 모든 차원 4점) · check-review 11/11 PASS
- 근거: verify3/S.json · S.md (화면) · verify3/FM.json · FM.md (흐름 · 모션) · ux-auditor 표본 확인 16칸 · 모션 띠 직접 확인 3장(rv-r2-03 · 31 · 57)
- 앞 판정: history/review-quality-r2-2.json · history/fix-list-quality-r2-2.md

## 1. 두 검증이 다르게 본 곳 — 정한 판정
| id | S | FM · build-log | 정한 판정 | 근거 |
|---|---|---|---|---|
| rv-r2-23 | Major 몫 fixed · 바 높이 not-fixed | partial | partial · **Major→Minor** · open | 본문 전체 깜빡임은 두 검증 모두 사라짐. 남은 한 프레임 교체 · 바 높이 d4 없음은 과업 영향 없음 |
| rv-r2-31 | fixed | partial | partial · open | 모션 띠 직접 확인 — 10% · 55% · 89% · 100% 모두 「사진 32/42장 · 찾은 방문 6건」, 완료는 「42장에서 11건」 |
| rv-r2-03 | fixed | partial | partial · open | 모션 띠 직접 확인 — 기록함 첫 열기 1556ms 뼈대 → 1639ms 본문(약 83ms). 느린 첫 로딩 조건 |
| rv-r2-20 | partial | fixed(home 만 봄) | partial · open | S 가 4화면을 대조 — search 뼈대만 썸네일이 다름 |
| rv-r2-57 | — | build-log 「이미 단색」 / FM not-fixed | not-fixed | 모션 띠 직접 확인 — reduced 뼈대에 왼쪽 회색 → 오른쪽 바탕색 그라데이션 |
| rv-r2-30 | — | build-log 「0.05s 측정」 / FM not-fixed | not-fixed | 프레임 밝기 68→168ms. 측정한 층과 바뀌는 층이 다를 수 있음 |
| rv-r2-52 | 범위 밖 | 범위 밖 | fixed | build-log measure 증거(rv-r2-52--policy-document--default@mobile--after.json, 목차 머리 x 17) + 표본 캡처. 눌림 바탕 프레임 확인은 없음 |

## 2. 표본 확인 (그대로 옮긴 107칸 중 글 많은 16칸 · 360 캡처 직접 열람)
onboarding.default · onboarding.permission-denied · scan.empty · home.needs-check · home.error · home.empty · register-confirm.default · visit-detail.unmatched-first-saved · visit-detail.save-blocked-export-failed · receipt.camera-unavailable · receipt.error · settings.default.delete-all-final · policy-document.default · nearby.ask-location · revisit-notification.default · map.locate-out-of-range.location-out-of-range-toast

- 이상 없음 15칸. 이상 1칸: **receipt.error** — 「조금 더 밝은 곳에서 평평하게 / 놓고 다시 찍거나 사진에서 골라 주세요」(390 도 같음). 「놓고」「다시」가 연달아 뒤로 묶여 「평평하게 놓고」가 갈림 → rv-r2-61 에 합침 · 가독성 5→4
- home.error 360 은 V7S-003 과 같은 「식당을 아직 정하지 / 못한 방문이에요」 꺾임 확인(점수 이미 4)
- 한계: 나머지 91칸은 열지 않음 — 묶기 연쇄로 같은 꺾임이 더 있을 수 있음

## 3. 다음 라운드로 넘길 것 (열린 16건 · Critical 0 · Major 0 · Minor 13 · Polish 3)
| 순 | id | 칸 | 심각도 | 3라운드 | 남은 것 | 담당 | 설계 변경 |
|---|---|---|---|---|---|---|---|
| 1 | rv-r2-61 | home.default · home.error · receipt.error | Minor (회귀) | 새 | content.ts 묶기가 「정하지 / 못한」 · 「평평하게 / 놓고」를 가름. 고친 뒤 글 많은 칸 두 크기 다시 보기 | prototype-builder | 아니오 (content.json 값 그대로) |
| 2 | rv-r2-60 | scan.loading | Minor (회귀) | 새 (V7S-002 = V7M-001) | 진행 시작 한 프레임 「-1%」 — p 아래 한도 | prototype-builder | 아니오 |
| 3 | rv-r2-31 | scan.loading | Minor | partial | 진행 중 장 수 · 건수가 % 와 따로 놀아 100% 에서 32/42장 · 6건 | prototype-builder | 아니오 |
| 4 | rv-r2-59 | login.default | Minor | 새 | 약관 · 처리방침 링크 누름 칸 높이 18 | prototype-builder | 아니오 |
| 5 | rv-r2-23 | visit-detail.unmatched(.keep-without-place-toast) | Minor (Major 에서 내림) | partial | 바뀐 덩어리 겹침 교체 · 하단 바 높이 d4 | prototype-builder | 아니오 |
| 6 | rv-r2-28 | receipt.result-for-visit.receipt-attached-toast | Minor | not-fixed | 토스트 전에 스크롤 끝내기(흐름 F3-picker 합계 반쯤 가림) | prototype-builder | 아니오 |
| 7 | rv-r2-03 | home · nearby 첫 열기 | Minor | partial | 기록함 첫 열기 뼈대 약 83ms | prototype-builder | 아니오 |
| 8 | rv-r2-20 | search.loading | Minor | partial | 뼈대 식당 구역 썸네일 없애기 | prototype-builder | 아니오 |
| 9 | rv-r2-21 | search.default | Minor | partial | 검색 들어갈 때 최근 목록 첫 프레임에 | prototype-builder | 아니오 |
| 10 | rv-r2-57 | home.loading (reduced) | Minor | not-fixed | 움직임 줄이기 뼈대 그라데이션 → 단색 면 | prototype-builder | 아니오 |
| 11 | rv-r2-30 | 버튼 눌림 | Minor | not-fixed | SEED 큰 버튼 눌림 약 100ms → d1 (바뀌는 층부터 찾기) | prototype-builder | 아니오 |
| 12 | rv-r2-22 | 화면 전환 시작 | Minor | not-fixed | 전환 시작이 초기 응답을 기다림 — 처음 모습(init) 캐시 위험 | prototype-builder (구조 결정 먼저) | 결정 필요 (화면 구조) |
| 13 | rv-r2-29 | home → search 바 | Minor | not-fixed | 검색 칸 바 제자리 vs 46 규칙(종류 다르면 본문과 같이) 충돌 | rules-builder → prototype-builder | **예** (design-rules 6절) |
| 14 | rv-r2-62 | onboarding.page-2 | Minor · Polish | 새 (V7M-002) | 쪽 넘김 d3(약 135ms) vs 규칙 표 d5 | rules-builder 결정 → prototype-builder | 결정에 따라 (표를 고치면 design-rules 6절) |
| 15 | rv-r2-39 | map.error 외 상태 그림 | Minor · Polish | not-fixed | 상태 그림 다시 만들기(no-candidates 수첩 + 돋보기) | prototype-builder (그림 자산) | 아니오 |
| 16 | rv-r2-40 | visit-detail.default.place-changed-toast | Minor · Polish | not-fixed | 식당 바꾼 뒤 사진 · 메뉴 · 확인 필요 건수 예시 데이터 맞추기 | prototype-builder | 아니오 |

범위 밖(올리지 않음): 처리방침 자리 표시 · 소셜 로고 · 문의 이메일.

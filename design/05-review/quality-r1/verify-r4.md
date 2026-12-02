# quality-r1 최종 검수 4라운드 (사용자 승인 추가 라운드) — 판정 · 집계
- 검수일 2026-11-08 · 회차 4 (3라운드 상한 FAIL 뒤 사용자가 고른 추가 라운드 — `quality-r1/decisions.md` 「최종 검수 3라운드 FAIL 뒤 결정」)
- 범위: rv-q80 · rv-q81 · rv-q13 을 코드로만 고침 (설계 파일 변경 없음 · 재승인 없음). 나머지 Minor · Polish 는 quality-r2
- 캡처 해시 = 현재 해시 `sha256:d0f4cb81cacaf90b320eb40219e3f6bf1fc8c24983431479124fc93709c76ea2` (ux-auditor 가 code-hash 를 다시 돌려 같음) · index.json 206장 = 103칸 × 390(mobile) · 360(mobile-min)
- 근거: 검증 2묶음 `verify-r4/T.json · T.md` (상단 바를 쓰는 9화면 47칸 94장 + 스크롤 probe) · `verify-r4/C.json · C.md` (안내 상자 · 알림 띠 58곳 probe · nearby · 흐름 13개). search 일관성은 T.md 쪽(3 → 5)을 따름
- 판정 파일: `design/05-review/review.json` (앞 판정 → `history/review-quality-r1-3.json`) · PASS 라 fix-list.md 는 쓰지 않음
- ux-auditor 직접 확인
  - 캡처: scan--default@mobile · scan--loading@mobile-min · map--empty@mobile · map--default@mobile · nearby--default@mobile · home--empty@mobile · visit-detail--unmatched@mobile-min · visit-detail--unmatched-kept@mobile · place-detail--loading@mobile · settings--default--export-toast@mobile-min
  - 측정: map.empty 뒤로 버튼 두 크기 — `design/04-build/evidence/V4C-002--map--empty@mobile--audit.json` · `@mobile-min--audit.json` (svg x21 y24, 두 크기 같음)
  - 코드: 옛 TopBar 를 쓰는 곳 — `src/screens/scan/index.tsx:70` (5상태 모두) · `src/screens/map/index.tsx:128 · 147` (error · empty)

## 1. 범위 안 지적 판정
| id | 화면.상태 | 심각도 | 4라운드 판정 | 근거 | 상태 |
|---|---|---|---|---|---|
| rv-q80 | register-confirm.default 외 31칸 | Major | fixed | T: 14칸 × 2크기 측정 — 뒤로 버튼 x5 · 48×48, 아이콘 svg x17 = 본문 선 17, 바 제목 x57 (3라운드 x33 · x77). 사진 위 원 x17~57. 31칸 캡처 모두 맞음. ux-auditor 가 settings(360) · nearby(390) 캡처에서 화살표와 본문 선이 같은 것을 확인 | resolved |
| rv-q81 | nearby.empty | Major | fixed | C: 「1km 안에는 가본 식당이 없어요」 아래 을지면옥 1.1km (두 크기 · 측정 V4C-nearby). 흐름 F6-c 가 을지면옥 상세로 이어짐. default 48~615m 모두 1km 안 | resolved |
| rv-q13 | visit-detail.first-saved 외 | Minor (회귀) | fixed | C: 글 ↔ 링크 4 (scan.done-first-saved · first-saved · unmatched-first-saved) · 설명 ↔ 버튼 12 (auto-decided) — 3라운드 23 · 31. probe 58곳 모두 설명 높이 = 줄 수 × 19 (빈 줄 0) | resolved |

- 범위 밖 Minor 22건 (rv-q12 · q14 · q73 · q77 · q82~q99): 판정하지 않음 · open 그대로 (T.md §2 · C.md §5 에서 캡처상 그대로 보임 확인)
- rv-q32 (처리방침 자리 표시): 알려진 다음 묶음 — deferred, 미해결 수에서 뺌. 소셜 로고 파일도 새 지적으로 올리지 않음
- Polish 14건 (rv-q47~q60): 판정 안 함 · polish: true 그대로

## 2. 새 지적 3건 (Critical 0 · Major 0 · Minor 3 · 회귀 0)
| id | 화면.상태 | 심각도 | 근거 태그 | 지적 (요약) | 담당 | 출처 |
|---|---|---|---|---|---|---|
| rv-q100 | visit-detail.default (읽기 상태 · place-detail.default 360) | Minor | ui-detail:D · usability:일반화 가능성 | 사진을 지나 종이 바탕이 된 뒤에도 버튼이 원 자리 그대로라 아이콘 x25 · 바 제목 x65 — 다른 화면(x17 · x57)과 8 갈림. 13-14 ④ 대로 만든 결과 (측정 verify-r4/evidence/V4T-scroll.json) | rules-builder | V4T-001 |
| rv-q101 | visit-detail.auto-decided (360) | Minor | ui-detail:G | 「사진 찍은 곳에서 가장 / 가까운 식당으로 정했어요」 구 가운데 꺾임 (설명 38 · 폭 298, 측정 V4C-rvq13). 3라운드 캡처에도 있던 꺾임 | prototype-builder | V4C-001 |
| rv-q102 | scan 5상태 · map.empty · map.error (두 크기) | Minor | ui-detail:C · usability:일반화 가능성 | 옛 TopBar(`src/ui/Frame.tsx`)라 rv-q80 수정이 닿지 않음 — 아이콘 x21 · 제목 x61 (scan 측정 V4C-scan-top · map.empty 측정 V4C-002--map--empty). 화면을 오가면 뒤로 · 제목이 가로 4 · 세로 8~12 뜀. 4 차이라 과업 영향 없음 → Minor | prototype-builder | V4C-002 |

## 3. 점수 — 103칸
- 방법: 3라운드 칸 점수(verify-r3 6묶음 최저 + 3라운드 조정 — 다시 만들어 3라운드 차원 점수 · 평균과 같음을 확인) 위에 4라운드 T · C 가 다시 매긴 49칸을 덮어씀(두 묶음이 같이 매긴 칸은 낮은 값) + ux-auditor 조정. 차원 점수 = 103칸 최저
- 다시 매긴 칸 49 · 3라운드 점수를 옮긴 칸 54 (그중 6칸 — scan 4상태 · map.empty · map.error — 은 ux-auditor 가 rv-q102 로 일관성만 조정)
- 옮긴 칸이 이번 변경 영향 밖인 근거 (칸별 근거는 review.json `summary.carriedCells`)
  - T 화면(상단 바 9화면)의 상태 칸 6개 (home.loading · home.empty · visit-detail.unmatched · unmatched-kept · visit-detail.loading · place-detail.loading): T 가 47칸 94장을 모두 열고 바뀐 칸만 다시 매김. ux-auditor 가 home.empty · visit-detail.unmatched · unmatched-kept · place-detail.loading 을 직접 열어 3라운드 사유 그대로임을 확인
  - T 화면의 겹침 칸 29개 (delete-all-confirm · delete-all-final 은 C 가 다시 매김): 겹침 화면 자체로 판정(3라운드 방식) — 뒤 상단 바는 상태 칸에서 셈. 안내 상자가 있는 겹침은 C probe 에서 빈 줄 0. ux-auditor 가 settings.default.export-toast(360) 를 직접 확인
  - onboarding · login · revisit-notification 중 안 다시 매긴 칸: 상단 바 없음 · 안내 상자 있는 칸은 C 가 다시 매김
  - map 10칸: 지도 위 원 뒤로(ScreenTopBar 아님) · 목 데이터 변경은 nearby 만. map.empty · error 옛 TopBar 는 rv-q102 로 셈
  - scan 6칸: 옛 TopBar (rv-q102) — 안내 상자 칸 done-first-saved 는 C 가 다시 매김
- 점수 조정 (ux-auditor)
| 칸 | 차원 | 묶음 점수 → 확정 | 이유 |
|---|---|---|---|
| scan.default · loading · done · empty | 일관성 | 5 → 4 | rv-q102 (Minor) — 옛 TopBar 아이콘 x21 · 제목 x61 |
| map.empty · map.error | 일관성 | 5 → 4 | rv-q102 (Minor) — map.empty 측정 svg x21 (두 크기), error 는 같은 TopBar |
| scan.done-first-saved | 일관성 | 4 (C) | C 가 이미 4 — 그대로 |
| home.error | 일관성 | C 5 → 4 | C 가 일관성 판정을 다른 묶음에 맡김 — 3라운드 4 유지 |
| visit-detail.save-blocked | 일관성 | T 4 · C 5 → 4 | 두 묶음 중 낮은 값 (rv-q100) |

| 차원 | 3라운드 최저 · 평균 | 4라운드 최저 · 평균 | 최저 칸 수 | 최저 원인 |
|---|---|---|---|---|
| 위계 | 4 · 4.80 | **4 · 4.80** | 21 | 묶음 A 유지 칸 · search.loading · policy 문서 |
| 가독성 | 4 · 4.90 | **4 · 4.90** | 10 | rv-q12 · q84 · q95 · q96 · q101 줄바꿈 |
| 밀도 | 4 · 4.70 | **4 · 4.74** | 27 | rv-q82 · 묶음 A 유지 칸 (rv-q13 해소로 4칸 회복) |
| 일관성 | 3 · 4.34 | **4 · 4.84** | 16 | rv-q100 · rv-q102 · rv-q85 · rv-q87 · rv-q92 · rv-q14 |
| 사용성 | 3 · 4.91 | **4 · 4.92** | 8 | rv-q77 · login · policy 등 3라운드 4 유지 칸 |
| 라이팅 | 4 · 4.96 | **4 · 4.96** | 4 | rv-q83 · rv-q93 · policy 문서 |

- 흐름: C 가 13개 시나리오(F6-c · F6 · F6-a · F6-b · F8-blocked · F2 · F2-c · F2-c2 · F2-undo · F2-b-leave · F2-a2 · F2-b · F5-auto)를 단계 순서대로 다시 봄 — 모두 pass. 3라운드 partial 7 은 범위 밖 Minor 몫으로 그대로

## 4. 판정
- **PASS** — 미해결 Critical 0 · Major 0, 모든 차원 4점 이상 (기준: 모든 차원 4 이상 + 미해결 Critical · Major 0)
- 미해결: Minor 25 (범위 밖 22 + 새 3) · Polish 14 · 다음 묶음 1 (rv-q32) — 별도
- check-review: 11/11 PASS (`design/gate-results/check-review.json`)
- 다음: 👤 최종 승인 (`/approve G5`). fix-list 는 쓰지 않음

## 5. quality-r2 로 넘길 남은 Minor (25건)
| id | 화면.상태 | 고칠 것 (요약) | 담당 | 설계 파일 변경 |
|---|---|---|---|---|
| rv-q12 | scan.default 외 | 360 · 390 구 가운데 꺾임 남은 자리 (visit-detail.unmatched 계열 시각 안내 · auto-decided 버튼 라벨) | prototype-builder | 없음 |
| rv-q14 | search.loading | 검색 뼈대를 결과 구조(날짜 열 · 월 머리 · 필터)에 맞춤 | prototype-builder | 없음 |
| rv-q73 | search.default | 최근 검색어 칩 — 글자 ↔ × 사이 빈 곳 · 360 셋째 칩 줄 넘김 | prototype-builder | 없음 |
| rv-q77 | register-confirm.default | 식당 바꾸기 후보 목록에서 지금 식당이 고르기 줄로 한 번 더 나오고 눌러도 말없이 돌아감 | rules-builder · prototype-builder · ux-writer | 있음 (flows.md) |
| rv-q82 | receipt.result 외 | 고정 영역 17% 상한 예외 문장 (receipt 결과 · demo-edited · unmatched 계열) | rules-builder | 있음 (design-rules.md) |
| rv-q83 | home.error · visit-detail.save-blocked | 내보내기 토스트 문구 키 충돌 (「기록을 내보냈어요」 ↔ 「내려받기 폴더에 저장했어요 …」) | ux-writer → prototype-builder | 있음 (content.json) |
| rv-q84 | login.migrate | 360 「이 / 브라우저」 관형사 홀로 줄 끝 | prototype-builder | 없음 |
| rv-q85 | home.needs-check · home.empty | 기록함 상단 구성이 계약(로고 + 지도 · 검색 · 설정)과 다름 | rules-builder (→ structure-builder) | 있음 (design-rules.md · seed-map.json) |
| rv-q86 | home.loading | 뼈대에 「근처에서 가본 곳」 줄 자리 | prototype-builder | 없음 |
| rv-q87 | policy-document.default · terms | 바 제목과 문서 제목 중복 | rules-builder | 있음 (design-rules.md) |
| rv-q88 | place-detail.default | 360 사진 지난 뒤 바 제목 ↔ 본문 이름 붙어 멈춤 | rules-builder | 있음 (design-rules.md) |
| rv-q89 | settings.default | 스크롤 20~59 구간 「설정」이 어디에도 안 보임 | prototype-builder | 없음 |
| rv-q90 | login.default | 시트 뒤 설정 화면 상단이 빈 56 자리 (뒤로 없음 · 360 높이 어긋남) | prototype-builder | 없음 |
| rv-q91 | policy-document.default | 390 「(카카오 / ·Apple·Google)」 가운뎃점으로 줄 시작 | prototype-builder | 없음 |
| rv-q92 | nearby.loading | 뼈대 크기 · 간격이 실제 행과 다름 | prototype-builder | 없음 |
| rv-q93 | map.default.location-denied | 거부 창 본문 「브라우저 설정에서…」 ↔ 버튼 「위치 허용하기」 어긋남 · 꺾임 | ux-writer → prototype-builder | 있음 (content.json) |
| rv-q94 | map.default.location-unsupported-toast · out-of-range-toast | 겹침 여는 방법이 누른 횟수에 기대어 재현 · 측정 불가 | prototype-builder · structure-builder | 있음 (screens.json) |
| rv-q95 | register-confirm.find-place · find-place-empty | 「식당을 / 정하지 못한 방문」 구 가르기 | prototype-builder · ux-writer | 없음 (문구를 바꾸면 content.json) |
| rv-q96 | receipt.result(-for-visit).replace-confirm | 360 「8월 19일 / 방문」 대상 이름 갈림 | prototype-builder | 없음 |
| rv-q97 | visit-detail.first-saved · scan.done-first-saved | 같은 모양 「…내보내기」 링크가 자리마다 다르게 동작 (설정 이동 ↔ 바로 내려받기) | structure-builder | 있음 (flows.md) |
| rv-q98 | register-confirm.no-candidates · empty | 「식당을 찾지 못했어요」 뒤 찾기 첫 줄 「가장 가까워요 · 48m」 모순 | prototype-builder | 없음 |
| rv-q99 | home.demo-edited.demo-exit-confirm | 예시 띠가 딤 밖에 밝게 남음 (쌓임 순서) | prototype-builder | 없음 |
| rv-q100 | visit-detail 읽기 · place-detail.default | 사진 지난 뒤 상단 버튼 자리 x25 · x65 — 13-14 ④ 를 바꿀지 결정 | rules-builder | 있음 (design-rules.md 13-14 ④) |
| rv-q101 | visit-detail.auto-decided | 360 「가장 / 가까운」 꺾임 — nowrap 묶음 | prototype-builder | 없음 |
| rv-q102 | scan 5상태 · map.empty · map.error | 옛 TopBar → ScreenTopBar 로 바꾸거나 같은 정렬 규칙 적용 | prototype-builder | 없음 |

- 설계 파일 변경이 있는 것 10건 (rv-q77 · q82 · q83 · q85 · q87 · q88 · q93 · q94 · q97 · q100) — quality-r2 에서 설계 수정 묶음(ux-writer · rules-builder · structure-builder → G2/G3 재승인)으로 모아 처리. 나머지 15건은 코드만
- 함께 넘기는 것: Polish 14건 (rv-q47~q60 — 담당 graphic · prototype-builder · ux-writer · structure-builder · rules-builder, 그중 q47 · q52 · q55 · q58 은 설계 파일 변경 있음) · 인터랙션/모션 축 · 이미 정한 설계 수정 묶음(로그인 안내 문구 정정 · 저장 불가 문구 · 동작 정정)
- 다음 묶음(출시 체크리스트): rv-q32 처리방침 자리 표시 · 소셜 로고 파일

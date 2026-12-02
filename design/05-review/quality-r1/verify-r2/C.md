# quality-r1 최종 검수 2라운드 — 묶음 C (search · place-detail · settings · policy-document)
- 검수일 2026-11-08 · 캡처 해시 = 현재 해시 `sha256:de388d80ca47…` (code-hash 재계산 결과 같음)
- 확인한 캡처: 36장 (화면×상태 17칸 · 390 @mobile · 360 @mobile-min). 한 장씩 직접 열어 봄
- 기계용 판: `C.json` · 측정 증거: `evidence/V2C-*` (measure, --phase audit)
- 범위 밖: Polish · 인터랙션/모션. 알려진 다음 묶음(로그인 「앱 출시」 정정 · 저장 불가 문구)과 처리방침 자리 표시(출시 체크리스트)는 지적으로 올리지 않음

## 1. 앞 라운드 지적 확인
| id | 판정 | 근거 |
|---|---|---|
| rv-q01 확인 창 버튼 | **fixed** | measure: delete-all-confirm 390 취소 (39.5, 484) · 계속 지우기 (199, 484) 둘 다 폭 151.5 · 높이 52 / 360 폭 138 · 138 같은 y. delete-all-final도 같음. 왼쪽 안전 · 오른쪽 실행 (이 묶음 창 둘만 확인) |
| rv-q04 준비중 창 설명 | **partial** | 마침표가 생겼고 390은 문장마다 한 줄(설명 높이 38). 360은 높이 57 = 세 줄로, 「…쓸 수 / 있어요」로 꺾여 셋째 줄에 한 낱말만 남음 — `settings--default--app-soon-notification@mobile-min.png` |
| rv-q10 공유 시트 | **fixed** | 두 크기 모두 시트 머리에 닫기 × · `share-photo-pick` onClick=pickShot (src/screens/place-detail/index.tsx 250줄). 사진 없는 식당 캡처가 없어 사진 고르기 버튼 모양은 코드로만 확인 |
| rv-q29 검색어 칩 | fixed | 한 겹 알약 (measure V2C-rvq29) |
| rv-q30 내보내기 상자 | fixed | 상자 x39.5 폭 311 = 버튼 줄 · 높이 64 (48 + 위아래 8) |
| rv-q31 앱 버전 | fixed | 1.0.0 |
| rv-q32 문서 자리 표시 | not-fixed | 출시 체크리스트 — 지적 아님 |
| rv-q50 · q51 · q52 | not-fixed | Polish로 미룸 — 범위 밖 |

집계: fixed 6 · partial 1 · not-fixed 3 (모두 범위 밖 또는 체크리스트) · regressed 0

## 2. 새 이슈 (회귀 0)
| id | 대상 · 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 · 설계 변경 |
|---|---|---|---|---|---|---|
| V2C-001 | delete-all-confirm(390) · share-fallback(390) · settings 안내 상자(both) | Minor | ui-detail:G · usability:일관성 | 두 문장 줄바꿈 처리(rv-q12)가 준비중 창에만 걸림. 「이 브라우저에서 / 지워져요.」 · 「이미지로 / 저장한 뒤」 · 「브라우저 / 데이터를」 | 확인 창 설명 · Callout 두 문장 안내에도 같은 처리를 공통으로 | prototype-builder · 없음 |
| V2C-002 | place-detail share-card · share-fallback (both) | Minor | ui-detail:B · llm-inferred | 공유 카드 로고 배지(91×32, measure) 안에서 글자 뒤 오른쪽이 넓게 빔(눈대중). lockup SVG 속 글자가 img 안에서 대체 글꼴로 그려지는 것으로 보임 | 글자를 path로 바꾼 lockup을 쓰거나 viewBox를 글자 끝에 맞춤. 공유 그림도 확인 | prototype-builder(로고 파일이면 그래픽) · 없음 |
| V2C-003 | search.default (both) | Minor | ui-detail:C · llm-inferred | 칩 글자 칸 48 + × 48×48이라 칩이 크고, 360에서는 두 줄로 넘어감(measure) | 보이는 칩은 SEED Chip medium 높이로, 눌림 영역만 48 | prototype-builder · 없음 |

Critical 0 · Major 0 · Minor 3 · Polish 0

## 3. 화면별 점수 (두 크기 중 나쁜 쪽 · 위계/가독성/밀도/일관성/사용성/라이팅)
| 화면.상태 | 점수 | 메모 |
|---|---|---|
| search.default | 5/5/4/5/5/5 | V2C-003 |
| search.results | 5/5/5/4/5/5 | rv-q50(Polish) |
| search.loading | 5/5/5/5/5/5 | |
| search.empty | 5/5/5/5/5/5 | |
| place-detail.default | 5/5/4/5/5/5 | rv-q51(Polish) |
| place-detail.default.share-card | 5/5/5/4/5/5 | V2C-002 · 360 「이미지로 저장」 회색 면은 캡처할 때 생긴 hover |
| place-detail.loading | 5/5/5/5/5/5 | |
| place-detail.empty | 5/5/5/5/5/5 | |
| place-detail.share-fallback | 5/4/5/4/5/5 | V2C-001 · V2C-002 |
| settings.default | 5/4/5/5/5/5 | V2C-001 |
| settings.default.export-toast | 5/4/5/5/5/5 | 뒤 화면 V2C-001 |
| settings.default.delete-all-confirm | 5/4/5/5/5/5 | V2C-001(390) |
| settings.default.delete-all-final | 5/5/5/5/5/5 | |
| settings.default.app-soon-notification | 5/4/5/5/5/5 | rv-q04 partial(360) |
| settings.default.delete-all-done-toast | 5/5/5/5/5/5 | |
| policy-document.default | 5/5/5/5/4/4 | rv-q52(Polish) · rv-q32(체크리스트) |
| policy-document.terms | 5/5/5/5/4/4 | 위와 같음 |

모든 칸이 4점 이상이고, 이 묶음에 남은 Critical · Major는 0이다.

## 알려진 다음 묶음 (지적 아님)
- 로그인 「앱 출시」 문구 정정 — settings 계정 줄 「로그인·회원가입 · 준비중」
- 처리방침 · 약관 자리 표시 — 출시 체크리스트 (rv-q32)

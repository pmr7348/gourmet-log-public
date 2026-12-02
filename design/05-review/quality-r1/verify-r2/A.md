# quality-r1 최종 검수 2라운드 · 묶음 A 검증 (onboarding · login · scan · home)

- 검증일 2026-11-08 · 캡처 design/04-build/captures/ 의 이 묶음 44장(390=@mobile · 360=@mobile-min, 겹침 4종 포함)을 한 장씩 모두 열어 봄
- 코드 해시: 캡처 sha256:de388d80… = 현재 sha256:de388d80… (code-hash 로 확인)
- 수치는 measure 측정값만 씀 → verify-r2/evidence/V2A-*.json · png (못 잰 것은 「눈대중」이라고 적음)
- 범위 밖: Polish · 인터랙션/모션(사용자 방침). 아래 「알려진 다음 묶음」은 새 지적으로 올리지 않음
- 기계용 판: verify-r2/A.json

## 1. 앞 라운드 지적 확인 (15건)
집계: **fixed 8 · partial 5 · not-fixed 2 (그중 1건은 범위 밖 Polish) · regressed 0**

| id | 판정 | 근거 | 메모 |
|---|---|---|---|
| rv-q01 | fixed | home--demo-edited--demo-exit-confirm@mobile/-min · V2A-demo-exit…audit.json | 이 묶음 자리(예시 끝내기 창): 가로 두 칸 · 왼쪽 안전 · 오른쪽 실행 · 같은 y · 같은 폭(151.5 / 360 은 138) · 사이 8 |
| rv-q03 | partial | scan--done-first-saved@… · scan--done@… · V2A-scan-first…audit.json | done-first-saved 는 방문 3건 = 썸네일 3칸, 확인 필요 줄 없음(숫자가 맞음). done 은 11건에 4칸만 있고 「+7」이 없음 — ux-writer 키 반송 대기 |
| rv-q04 | fixed | scan--default--app-soon-scan-all@… | 이 묶음 자리: 마침표 · 문장마다 한 줄 · 「쓸 / 수」 꺾임 없음 (설정 자리는 다른 묶음) |
| rv-q06 | fixed | login--default@… | 빈 들여쓰기가 사라지고 세 버튼이 글자 가운데 · 배지 오른쪽 끝으로 같은 모양. 로고는 파일을 넣기 전이라 글자만 보이는 것이 13-3 대로 — 파일을 넣은 뒤 다시 캡처해 확인 필요 |
| rv-q12 | not-fixed | scan--default@… · V2A-scan-steps…audit.json · onboarding--page-3@mobile-min | scan 단계 2 「…사진은 한 / 방문으로 묶어요」가 두 크기 모두 그대로(390 글 칸 폭 318 · 2줄). onboarding.page-3 360 「보지는 / 않아요」 그대로 |
| rv-q13 | partial | V2A-login-terms · V2A-scan-first · V2A-home-error …audit.json | login 약관 안내(2줄 높이 38 · 「이용약관과」 붙음 · 시트 아래와 17) · scan 저장 안내 상자(높이 50/68)는 고쳐짐. home.error 링크 시작 x49 ≠ 글 x61, 설명에 틈 없이 붙음은 그대로 |
| rv-q14 | partial | login--loading@… · home--loading@… | login.loading 고쳐짐(기본과 같은 시트에서 버튼 자리만 뼈대). home.loading 은 월 머리 · 타임라인 선 없음 · 360 행 시작선 어긋남 그대로(눈대중) |
| rv-q15 | partial | V2A-appsoon…audit.json | 제목↔설명 8(x2)은 고쳐짐. 설명↔닫기 48 → 32 로 줄었지만 규칙 x4(16)의 두 배. 예시 끝내기 창도 32 로 같음 |
| rv-q41 | fixed | home--demo-edited--demo-exit-confirm@… | 「예시에서 바꾼 내용은 지워져요. 내 기록은 그대로예요」 |
| rv-q42 | fixed | src/screens/onboarding/index.tsx:34-36 · flow-strips-r2/F11/03 · 04 | 설정에서 연 소개의 건너뛰기 → goBackTo(설정), 뒤로 가기가 소개로 돌아오지 않음 |
| rv-q43 | fixed | V2A-demo-band…audit.json | 버튼이 띠 위아래 끝에서 5.5 · 6.5 떨어짐(x2 보다 조금 작지만 닿지 않음) |
| rv-q44 | fixed | home--needs-check@… | 「21:10 · 사진 1장」 |
| rv-q45 | fixed | V2A-migrate…audit.json | 그림 x16 = 버튼 x16 (두 크기) |
| rv-q46 | partial | onboarding--page-3@… | 스캔선은 가운데 카드 안 · 끝 흐림으로 고쳐짐. 왼쪽 접시 · 오른쪽 그릇이 가운데 카드 뒤에서 끊기는 것은 그대로(눈대중) |
| rv-q47 | not-fixed | home--empty@… | Polish — 범위 밖, 지적 아님 |

## 2. 새 이슈 · 회귀 (1건 — Minor 1)
| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| V2A-001 | login.default · app-soon-login · login.loading | 390 | readability | Minor | ui-detail:G · usability:이해가능성 | 약관 안내가 「…동의한 것으로 / 봅니다」로 끝나 둘째 줄에 한 낱말만 남음(360 은 괜찮음). terms-note 는 inline span(폭 334.9 · 높이 38) — balance 가 먹지 않는 것으로 보임 (V2A-login-terms…@mobile--audit.json) | terms-note 를 block 으로 두어 balance 가 걸리게(rv-q12 와 같은 원인) | prototype-builder | 아니오 |

회귀는 찾지 못했음 (확인 창 가로 배치 · 토스트/시트 겹침 · 하단 바 · 그림 교체 자리 모두 앞 라운드보다 나아짐).

## 3. 점수 (1~5, 두 크기 중 나쁜 쪽)
| 대상 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 |
|---|---|---|---|---|---|---|
| onboarding.default | 4 | 5 | 4 | 5 | 5 | 5 |
| onboarding.page-2 | 4 | 5 | 4 | 5 | 5 | 5 |
| onboarding.page-3 | 5 | 4 | 4 | 4 | 5 | 5 |
| onboarding.permission-denied | 4 | 4 | 4 | 5 | 5 | 5 |
| login.default | 4 | 4 | 4 | 4 | 4 | 4 |
| login.default.app-soon-login | 4 | 5 | 4 | 4 | 5 | 4 |
| login.migrate | 5 | 4 | 4 | 5 | 5 | 4 |
| login.loading | 4 | 4 | 4 | 4 | 4 | 4 |
| scan.default | 5 | 4 | 4 | 5 | 5 | 5 |
| scan.default.app-soon-scan-all | 4 | 5 | 4 | 4 | 5 | 5 |
| scan.loading | 4 | 5 | 4 | 5 | 5 | 5 |
| scan.done | 4 | 5 | 4 | 5 | 4 | 5 |
| scan.done-first-saved | 4 | 5 | 4 | 5 | 5 | 5 |
| scan.empty | 4 | 5 | 4 | 5 | 5 | 5 |
| home.default | 4 | 5 | 4 | 5 | 5 | 5 |
| home.default.upload-sheet | 4 | 5 | 4 | 5 | 5 | 5 |
| home.needs-check | 4 | 5 | 4 | 5 | 5 | 5 |
| home.demo-edited | 4 | 5 | 4 | 5 | 5 | 5 |
| home.demo-edited.demo-exit-confirm | 4 | 5 | 4 | 4 | 5 | 5 |
| home.loading | 4 | 5 | 4 | 4 | 4 | 5 |
| home.empty | 5 | 5 | 4 | 5 | 5 | 4 |
| home.error | 4 | 4 | 4 | 4 | 5 | 4 |

가장 낮은 값: 모든 차원 4 (3점 이하 없음). 앞 라운드에서 3이던 자리(demo-exit-confirm · scan.done-first-saved · app-soon-scan-all)가 모두 4 이상으로 오름.

## 4. 알려진 다음 묶음 (지적 아님)
- 로그인 「앱 출시」 문구 정정 — login-note · 로그인 안내 창 제목 · 설명 (decisions.md)
- 저장 불가 안내 문구 · 「지금 내보내기」 동작 — home.error 저장 막힘 상자 (decisions.md). rv-q13 의 링크 시작선도 이때 함께 맞추면 됨
- 스캔 결과 「+n」 키 — ux-writer 반송 (rv-q03 남은 부분)
- 소셜 로고 파일 — 사용자가 넣기 전까지 글자만 (13-3)

# quality-r2 최종 검수 1라운드 — 묶음 M: 인터랙션 · 모션 (motion-r2b)
- 검수일 2026-11-09 · 대상 `design/04-build/motion-r2b/` 81개 변형 (창 2000ms · 스캔 3600ms · reduced · 360 포함)
- 프레임 띠: `verify/motion-strips/{인터랙션}/frames-strip.png`(전체) · `frames-zoom-0-660.png`(0~660ms 33ms 칸) · `reduced-compare/` — 원본 `C:/tmp/raw-r2b` 에서 새로 만듦
- 기준: `design-rules.md` 6절 · `src/styles/motion.css`. 점수는 매기지 않는다. 기계 판독본은 `M.json`

## 1. 집계
- 인터랙션 81개 — 문제 없음 45 · 지적 있음 32 · 일부 맞음 2 · 판정 못 함 2 (art-first-save-stamp — 도장이 2000ms 창 밖, load-scan-result — 캡처 실패)
- 뿌리 14건 — 고쳐짐(fixed) 5 · 일부(partial) 8 · 나빠짐(regressed) 1 · 그대로(not-fixed) 0
- 새 지적 V5M 7건 — Major 2 · Minor 5

## 2. 체계대로 된 곳
- 화면 전환 세 가지: 들어가기 250 enter(오른쪽에서 · 앞 화면 1/4 · 어두워짐) · 돌아가기 약 184ms · 바꿔치기 150 크로스페이드 — 방향이 보인다
- 시트 300/200 · 확인 창 200/100 · 토스트 150/100 · 핀 시트 어둠 없음 · 시트 → 확인 창 교체 때 어둠 한 겹
- 메뉴 줄 지우기(투명도 → 접힘 → 다음 줄 초점 → 토스트) · 되돌리기(토스트 먼저 내림 → 같은 자리 펼침)
- 토스트 순서(전환 끝 뒤 · 배치 뒤 · 되돌리기 때 먼저 내림) · 자리 잡은 뒤 다시 움직이지 않음
- 셔터 → 번쩍임(d1 + d3) → 끝난 뒤 들어가기 · 영상 페이드 · 안내 d2 뒤
- 평가 칩 제자리 갱신(뼈대 없음) · 스캔 100% 머묾 약 300ms · 90→100% 직선 · 스캔선이 사진 위에서 잘 보임
- 움직임 줄이기: 이동 · 크기 꺼짐, 시트 · 토스트 · 화면 전환 100ms 페이드, Skeleton 빛 띠 · 스캔선 반복 멈춤

## 3. 체계와 다른 곳
| 규칙 | 다른 곳 | 관련 |
|---|---|---|
| 6-6 뼈대 200ms 기다림 · 최소 300 | 첫 열림 뼈대 50~116ms 번쩍임 (nearby · home · first-saved · 설정 재마운트) | V5M-002 |
| 6-6 뼈대 모양 = 실제 구조 | home(확인 필요 상자 · 근처 줄 · 로고) · search(필터 탭 · 구역 머리) · nearby(위치 줄) 없음 → 교체 때 밀림 | Q2-001 |
| 6-6 빈 화면 대기 금지 | 검색 들어가기 뒤 264~396ms 아래가 빔 | Q2-001(M1-003) |
| 6-6 사진 자리 먼저 · d3 페이드 | 근처 · 검색 최근 기록 썸네일 · 알림 펼침 아이콘이 툭툭 | Q2-010 |
| 6-7 ① 뒤로 가기는 다시 불러오지 않음 | nav-visit-back 아래 기록함 뼈대 217~267ms | Q2-001 |
| 6-7 ③ 바뀐 덩어리 d3 크로스페이드 · 하단 바 d4 | toast-show · toast-undo 한 프레임 교체 | V5M-004 |
| 6-5 로그인 모달 라우트 — 뒤 설정 그대로 | 열 때 · 닫은 뒤 설정 재마운트(뼈대 · 스크롤 맨 위) | Q2-003 |
| 6-8 새 줄 바 + x3 위에서 멈춤 | 새 줄 칸이 하단 바에 반쯤 가림 | Q2-005 |
| 6-9 사진 상세 바 전환 | 바뀐 뒤 뒤로 · 더 보기 아이콘이 사라짐 | V5M-001 |
| 6-10 눌림 켜짐 d1 | SEED 큰 버튼 · 칩은 150ms, 칩 눌림 바탕은 거의 안 보임 | Q2-008 |
| 6-10 누른 결과 다음 프레임 · 6-4 데이터는 전환 중 | 화면 전환 시작이 누른 뒤 165~264ms | V5M-003 |
| 6-12 스캔선 왕복 1.2s | 편도 1.2s(왕복 2.4s) | V5M-006 |
| 6-12 쪽 넘김 앞 쪽 d3 페이드 · 완료 교체 d3 | 온보딩 · 영수증 결과 · 스캔 완료 사이 빈 프레임 | V5M-007 |
| 6-12 진행 막대 | 0→90% 건너뜀 · 90% 약 800ms 정체 | Q2-009 |
| 6-14 어둠 d2 | reduced 에서 시트 어둠 300/200 그대로 | V5M-005 |

## 4. 뿌리 14건 판정
| 뿌리 | 판정 | 원본 지적별 |
|---|---|---|
| Q2-001 | partial | M2-001 fixed · M1-008 partial · M1-002 partial · M1-003 not-fixed · M2-014 partial(appear-* — 종이 바탕 OK, 뼈대 번쩍임 · 구조 다름) |
| Q2-002 | fixed | M1-001 fixed |
| Q2-003 | partial | M1-004 not-fixed · M1-005 partial |
| Q2-004 | fixed | M1-006 · M1-007 · M1-009 fixed |
| Q2-005 | partial | M2-002 fixed · M2-010 partial |
| Q2-006 | partial | M2-003 fixed(진행 원 reduced 는 캡처 없음, CSS 로만) · M1-013 partial(어둠) |
| Q2-007 | regressed | M2-006 fixed · M2-005 regressed(V5M-001) |
| Q2-008 | partial | M1-014 fixed · M2-004 partial |
| Q2-009 | partial | M2-007 partial · M2-009 partial(scan-loading-to-done 으로 판정) |
| Q2-010 | partial | M2-011 partial · M2-012 not-fixed · M2-013 not-fixed |
| Q2-011 | partial | M1-012 fixed · M2-015 판정 못 함(첫 기록 도장 — 첫 그림이 2118ms 라 창 밖) |
| Q2-012 | fixed | M1-010 fixed |
| Q2-013 | fixed | M1-011 fixed |
| Q2-014 | fixed | M2-008 fixed |

보류였던 것: appear-* 3종 → partial(위 Q2-001) · 첫 기록 도장 → 이번에도 판정 못 함(캡처 창을 3000ms 이상으로 늘리거나 미리 불러온 뒤 상태 진입 필요) · scan 로딩 → 완료 → partial · reduced 반복(뼈대 빛 띠 · 스캔선) → 멈춤 확인, 진행 원은 reduced 캡처 없음.

## 5. 새 지적
| id | 대상 | 크기 | 심각도 | 근거 태그 | 현상 (ms 프레임) | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|
| V5M-001 | topbar-photo-scroll · topbar-title-photo | 390 · 360 | Major | usability:행동유도성 · usability:사용자 주도권 · pyramid-3 | 93ms 이후 상단 바에 뒤로 · 더 보기 아이콘이 없다. ScreenTopBar 128~130행이 아이콘을 품은 .top-circle 의 opacity 를 0 으로 내린다. 77ms 본문 비침 | 투명도는 원형 바탕에만 | prototype-builder | 아니오 |
| V5M-002 | appear-home-list · appear-nearby · art-first-save-stamp · login-modal-open | 390 | Major | usability:반응성 · usability:변화제시성 · law:도허티 임계 | 첫 불러오기 뼈대 50~116ms 번쩍임(1330~1380 · 1125~1241 · 2118~2185 · 31~114) | 첫 불러오기에도 200 기다림 · 300 최소 · 본문 d3 | prototype-builder | 아니오 |
| V5M-003 | nav-home-to-visit 외 5 | 390 | Minor | usability:반응성 · law:도허티 임계 | 누른 뒤 165~264ms 무변화 뒤 전환 시작 | 전환 먼저, 데이터는 전환 중 | prototype-builder | 아니오 |
| V5M-004 | toast-show · toast-undo | 390 · 360 | Minor | usability:변화제시성 · law:선택적 주의 | 상태 교체 66ms(198ms) 한 프레임 · 하단 바 높이 즉시 | d3 크로스페이드 · 바 d4 | prototype-builder | 아니오 |
| V5M-005 | *-sheet-*@reduced · login-modal-open@reduced | 390 | Minor | usability:개인화 · usability:일반화 가능성 | reduced 에서 시트 어둠 300/200 | 어둠도 d2 | prototype-builder | 아니오 |
| V5M-006 | art-scanline | 390 | Minor | usability:일반화 가능성 | 편도 약 1.2s(-66 → 1221ms) · 왕복 2.4s | 편도 600ms 또는 규칙 수정 | prototype-builder | 아니오(규칙을 고치면 예) |
| V5M-007 | art-onboarding-next · load-receipt-result · scan-loading-to-done | 390 | Minor | usability:변화제시성 · law:선택적 주의 | 빈 프레임 65ms · 73ms · 2887~2987ms | 겹쳐 페이드 | prototype-builder | 아니오 |

표시한 띠: `verify/motion-strips/V5M-00{1~7}/frames-strip--marked.png`

## 6. 참고
- declared 의 CSS 애니메이션 easing 은 effect 값이라 `linear` 로 찍힌다 — 이징은 `motion.css` 로 대조했고 모두 토큰이다.
- 눈으로 읽은 ms 는 원본 프레임 시각(±17ms)이고, 크기 · 색 수치는 적지 않았다.
- 화면 점수는 다른 묶음 몫이다.

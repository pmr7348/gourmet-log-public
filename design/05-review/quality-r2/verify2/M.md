# quality-r2 최종 검수 2라운드 — 검증 3 · 묶음 M: 인터랙션 · 모션 (motion-r2c)
- 검수일 2026-11-12 · 대상 `design/04-build/motion-r2c/` 83개 변형(meta.json · frames-strip.png) + 원본 프레임 `C:/tmp/raw-r2c` 전 프레임 띠 · 기계용 판 `M.json`
- 기준 design-rules 6절 · motion.css. ms 는 원본 프레임 시각(±17ms). 크기 · 색 수치는 적지 않음. 점수 없음
- 표시한 띠: `verify2/motion-strips/{V6M-00n | nav-receipt-to-visit}/*--marked.png`

## 1. 집계
- 인터랙션 83개 — issue 16 · partial 6 · pass 59 · not-judged 2
- 지적 판정 — fixed 11 · partial 8 · not-fixed 5 · regressed 2
- 새 지적 V6M 4건 — Major 1 · Minor 3 (회귀 2: V6M-001 · V6M-002)

## 2. 6절 표와 실제 값
| 규칙 | 결과 | 근거 |
|---|---|---|
| 로딩 200/300 (6-6) | 다름 | 검색 결과만 300 이상. 기록함 · 근처 · 첫 기록 뼈대 50~100ms |
| 화면 전환 d5/d4 (6-4) | 맞음 | vt-push 250 · vt-pop 200 선언, 돌아가기 약 180ms 에 끝. 바꿔치기 150. 시작 지연 약 120~155ms 는 따로 |
| 바 고정 (6-4) | 맞음 | 상단 바 vt-top-bar 150 교차 · 하단 바 제자리 |
| 눌림 d1 (6-10) | 일부 | 칩 · 아이콘 · 행 맞음, SEED 큰 버튼 약 150 |
| 스캔선 왕복 1.2s (6-12) | 맞음 | 편도 600 |
| reduced 어둠 d2 (6-14) | 맞음 | 시트 · 로그인 · 날짜 · 시각 시트 약 100 |
| reduced 반복 정지 (6-14) | 일부 | 멈추나 뼈대 빛 띠가 그라데이션으로 남음(V6M-003) |
| 크게 보기 창 (13-15) | 맞음 | 일반 · reduced × 3상태 × 2크기 가운데 · 맨 위 |
| 제자리 갱신 d3 · 바 d4 (6-7 ③) | 다름 | V6M-001 |
| 진행 막대 (6-12) | 다름 | V6M-002 |
| 첫 기록 도장 d5 (6-12) | 일부 | 1회 찍힘 확인 · 늦게 그려져 앞부분 잘림 |

## 3. 지적 판정
| id | 판정 | 근거 |
|---|---|---|
| rv-r2-02 | **fixed** | topbar-photo-scroll · topbar-title-photo 두 크기: 바뀐 바에 뒤로 · 더 보기 아이콘이 보인다 |
| rv-r2-03 | **partial** | ① 로그인 모달 열기 · 닫기에서 설정 다시 그림 · 뼈대 없음(고쳐짐). ② 첫 불러오기 뼈대가 여전히 50~100ms 만 보임: 기록함 약 67ms · 근처 약 50ms · 첫 기록 약 85ms (6-6 최소 300). 검색 결과는 300 이상 |
| rv-r2-05 | **fixed** | 크게 보기 창 — 일반 · reduced 모두 가운데 · 맨 위(프로브, F 묶음과 같음) |
| rv-r2-19 | **not-fixed** | 기록함 · 근처 · 검색 지우기 썸네일 자리 바탕 없이 툭, 첫 기록 화면 사진 자리 빈칸 → 사진 툭, 도장 약 83ms 늦음. 알림 펼침 아이콘만 고쳐짐 |
| rv-r2-20 | **not-fixed** | 기록함 · 근처 · 검색 뼈대가 실제 구조와 다름(build-log 남은 것) |
| rv-r2-21 | **partial** | 뒤로 가기 기록함 뼈대 없음(고쳐짐). 검색 들어가기 뒤 약 120ms 빈 대기 그대로 |
| rv-r2-22 | **not-fixed** | 전환 시작 지연 약 120~155ms(앞 라운드 165~264) — 「다음 프레임」 아님 |
| rv-r2-23 | **regressed** | 덩어리 크로스페이드 대신 한 프레임 교체 뒤 본문 전체가 비었다 다시 나타남(V6M-001). 하단 바 높이 d4 없음 |
| rv-r2-24 | **fixed** | reduced 시트 · 확인 창 · 로그인 · 날짜 시트 어둠 약 100(d2), 스캔 완료 교체 d2 |
| rv-r2-25 | **fixed** | 스캔선 편도 600 · 왕복 1.2s |
| rv-r2-26 | **not-fixed** | 온보딩 42ms · 스캔 완료 2175ms 빈 프레임. 영수증 결과는 빈 프레임 없어짐 |
| rv-r2-29 | **fixed** | 상단 바 vt-top-bar 제자리 교차 · 하단 바 제자리 페이드(home → settings · visit · map · search) |
| rv-r2-30 | **partial** | 칩 · 아이콘 · 행 눌림 d1, 칩 눌림 바탕 보임. SEED 큰 버튼은 약 150ms 에 걸쳐 진해짐 |
| rv-r2-31 | **partial** | 숫자는 700ms 로 오르나 막대는 한 프레임에 건너뛰어 서로 어긋남(V6M-002) |
| rv-r2-11 | **fixed** | 바 제목 x57 |
| rv-r2-12 | **fixed** | 프로브: place-detail 최대 스크롤에서 바 바뀜 끝(두 크기) |
| rv-r2-14 | **fixed** | 끝 위치 바 위. 움직임은 V6M-004 |
| rv-r2-28 | **partial** | F 묶음 참고 — 일반 모션 끝 프레임 합계 줄 가림 |
| V5M-001 | **fixed** | = rv-r2-02 |
| V5M-002 | **partial** | 설정 재마운트는 고쳐짐, 첫 불러오기 번쩍임 남음(= rv-r2-03 ②) |
| V5M-003 | **not-fixed** | = rv-r2-22 |
| V5M-004 | **regressed** | = rv-r2-23 → V6M-001 |
| V5M-005 | **fixed** | = rv-r2-24 |
| V5M-006 | **fixed** | = rv-r2-25 |
| V5M-007 | **partial** | 영수증 결과 빈 프레임 없어짐, 온보딩 · 스캔 완료 남음(= rv-r2-26) |
| Q2-011 첫 기록 도장(판정 보류분) | **partial** | 도장 1회 · 위 · 크게 → 제자리 · 반복 없음 확인. 그림이 본문보다 약 83ms 늦게 그려져 찍힘 앞부분이 잘림(rv-r2-19) |

## 4. 새 지적
| id | 대상 | 크기 | 심각도 | 근거 태그 | 현상 (ms 프레임) | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|
| V6M-001 | toast-show · toast-undo (visit-detail.unmatched → 식당 없이 두기 · 되돌리기) | 390 · 360 · reduced | Major (회귀) | usability:변화제시성 · usability:예측가능성 · usability:개인화 · law:선택적 주의 | 식당 없이 두기를 누르면 41ms 에 바뀐 덩어리와 하단 바가 한 프레임에 갈리고, 이어 107ms 에 사진 · 제목을 포함한 본문 전체가 빈 종이로 사라졌다가 약 150ms 동안 다시 나타난다. 되돌리기도 같다(194ms 교체 → 211ms 빈 화면). 360(103ms) · 움직임 줄이기(112ms)에서도 똑같이 깜빡인다. 사진 영역 밝기를 프레임마다 재면 바뀌지 않은 사진도 빈 화면 수준으로 갔다 돌아온다. 원인 코드: Reader.tsx 가 교체 60ms 뒤 fadeBody() 를 부르고, motion.css 71행 html[data-body-fade] 가 .app-frame__body 의 자식 전체를 0 → 1 로 다시 나타나게 한다. 6-7 「지금 화면을 그대로 두고 바뀐 칸만 크로스페이드」 · ⑤ 「reduced 에서도 깜빡임 없음」 위반이며 rv-r2-23 수정이 만든 회귀(앞 라운드는 한 프레임 교체뿐). 같은 fadeBody 를 쓰는 스캔 완료 교체(2175ms 빈 프레임)도 같은 꼴 | 교체 뒤 본문 전체를 다시 나타나게 하지 말고, 바뀐 덩어리만 교체 전후를 겹쳐(앞 덩어리 내림 · 새 덩어리 올림 d3) 바꾼다. 하단 바 높이는 d4 exit. reduced 는 같은 겹침을 d2. 프레임 띠로 사진 영역이 그대로인지 다시 본다 | prototype-builder | 아니오 |
| V6M-002 | scan-loading-to-done (scan.loading → done) | 390 | Minor (회귀) | usability:변화제시성 · usability:정확성 · law:목표 구배 효과 | 진행 막대는 값이 올 때 한 프레임에 건너뛰고(첫 그림 425ms 에 90%, 1175ms 에 100%) 숫자만 700ms 로 따라 오른다 — 425~442ms 는 막대 90% 옆에 「0%」, 1125ms 에도 85%. 1158ms 한 프레임은 완료 화면이 번쩍였다가 다시 진행 화면으로 돌아오고, 2125ms 진행 → 2175ms 빈 프레임 → 완료 화면이 나타난다. rv-r2-31 에서 숫자 쪽만 고쳐 막대와 숫자가 갈라졌다. 코드: scan/index.tsx 69행 shownPercent(useTween) 와 166행 ProgressBar value={status.percent}(마운트 때 전환 없음 · 100% 머묾 진입 때 다시 그려짐) | 막대와 숫자를 같은 값(shownPercent)으로 그리거나 막대 첫 값도 0 에서 전환한다. 완료 응답을 받은 그 렌더에서 바로 100% 머묾 상태를 그려 완료 화면이 먼저 그려지지 않게 한다. 빈 프레임은 rv-r2-26 | prototype-builder | 아니오 |
| V6M-003 | skeleton-home-loading@reduced · skeleton-nearby-loading@reduced | 390 | Minor | usability:개인화 · usability:반응성 | 움직임 줄이기에서 뼈대 빛 띠 반복은 멈추지만, 띠의 그라데이션이 멈춘 채 남아 뼈대 모양마다 왼쪽은 옅은 회색 · 오른쪽은 거의 바탕색이다. 일반 모드 뼈대보다 훨씬 흐려 무엇을 불러오는지 덜 보인다. 6-14 는 「빛 띠를 숨긴 고정 바탕(bg-neutral-weak 면)」. 코드: motion.css 314~319행은 .seed-skeleton:after 를 숨기고 background 를 바꾸지만, 빛 띠는 요소 자체의 애니메이션(slide-x@div.seed-skeleton)이라 그대로 남는다 | reduced 에서 .seed-skeleton 자체의 background-image(그라데이션)를 없애고 bg-neutral-weak 단색으로 둔다. 비교본 두 장을 다시 찍는다 | prototype-builder | 아니오 |
| V6M-004 | edit-line-add (visit-detail.editing 메뉴 더하기) | 390 | Minor | usability:반응성 · usability:변화제시성 · law:도허티 임계 | 「메뉴 더하기」를 누르면 새 줄이 하단 바 뒤에서 펼쳐지고(118~301ms, 사용자는 못 봄) 변화 없이 약 180ms 지난 485ms 에 스크롤이 시작해, 551~568ms 한 번 멈췄다가 685ms 까지 다시 움직인다. 끝 위치는 맞지만(rv-r2-14) 6-8 「새 줄을 화면 안으로 스크롤 d5」 · 6-11 「한 동작에 움직이는 덩어리 하나」와 달리 늦고 두 번에 나뉜다. 코드: Editor.tsx 의 60ms 뒤 toTarget + 360ms 뒤 다시 toTarget | 펼침 끝 높이를 미리 계산해 누른 직후 한 번만 d5 로 스크롤하고, 펼침과 스크롤을 같은 시간에 돌린다 | prototype-builder | 아니오 |

## 5. 인터랙션별 (pass 외)
| 인터랙션 | 판정 | 메모 |
|---|---|---|
| appear-home-list | issue | 흰 번쩍임 없음(종이 바탕). 뼈대 489~539ms 만(약 67ms) 보였다 본문 — 300 최소 미달(rv-r2-03 ②). 뼈대에 로고 · 확인 필요 상자 · 근처 줄 없음(rv-r2-20). 본문 556ms 썸네일 자리 비었다가 589ms 툭(rv-r2-19) |
| appear-nearby | issue | 뼈대 427~460ms(약 50ms) — rv-r2-03 ② 그대로. 뼈대에 위치 줄 없음. 2~4행 썸네일 자리 바탕 없이 510ms 툭 |
| appear-search-results | issue | 뼈대 459~809ms(300 이상 — 맞음). 뼈대에 필터 · 개수 · 월 머리 없음(rv-r2-20), 826ms 한 프레임 교체 |
| art-first-save-stamp | partial | 판정 보류였던 도장: 895ms 위 · 크게에서 찍혀 929ms 제자리, 1012ms 색 안정 · 1회 · 반복 없음. 다만 도장 그림이 본문(812ms)보다 약 83ms 늦게 그려져 앞부분이 잘림(rv-r2-19 미리 받기). 뼈대 712~795ms(약 85ms) 번쩍임, 사진 자리가 812ms 빈칸 → 862ms 툭 |
| art-onboarding-next | issue | 42ms 빈 프레임 뒤 새 쪽 페이드 — rv-r2-26 그대로 |
| art-scanline@reduced | not-judged | meta · frames-strip 없음(clip.webm 만). 6-14 스캔선 숨김 · 띠는 CSS(motion.css .scanline-band)로만 확인 |
| edit-line-add | issue | 새 줄이 하단 바 뒤에서 펼쳐짐(118~301ms) → 변화 없이 약 180ms → 485ms 스크롤 시작, 551~568ms 멈췄다 685ms 까지 다시 이동. 끝 위치는 바 위(rv-r2-14 고쳐짐) · 초점 이름 칸 → V6M-004 |
| load-receipt-result | partial | 읽는 중 → 결과: 앞 라운드 73ms 빈 프레임은 없어졌고 결과 머리가 먼저, 표가 페이드. 썸네일은 공유 요소 없이 58ms 툭(규칙의 대체안 범위) |
| load-scan-result | not-judged | 캡처 도구 실패(앞 라운드와 같음) — scan-loading-to-done 으로 판정 |
| nav-home-to-map | partial | 들어가기 250 · 하단 바 제자리 페이드. 시작 약 140ms 지연 |
| nav-home-to-search | issue | 들어가기 250 · 바 제자리. 전환 뒤 264~381ms 검색 칸 아래가 빈 채 대기, 397ms 한 번에 나타남(rv-r2-21 그대로) · 시작 약 130ms 지연 |
| nav-home-to-settings | partial | 상단 바가 vt-top-bar 로 제자리 교차(150) · 본문 250 들어가기(rv-r2-29 고쳐짐). 시작 약 150ms 지연 |
| nav-home-to-visit | partial | 들어가기 250 · 앞 화면 1/4 밀림 · 어두워짐, 하단 바 제자리 교차. 시작 약 130ms 지연(앞 라운드 165~264 에서 줄었으나 「다음 프레임」 아님 — rv-r2-22) |
| nav-receipt-to-visit | issue | 바꿔치기 크로스페이드 150. 토스트(375ms) 뒤 492ms 부터 스크롤, 끝 프레임에서 합계 줄이 토스트에 반쯤 가림 → rv-r2-28 partial(F 묶음) |
| press-button | issue | 큰 버튼 눌림 바탕이 35ms 부터 약 150ms 까지 서서히 진해짐 — d1 아님(rv-r2-30 큰 버튼 부분 그대로) |
| scan-loading-to-done | issue | 막대는 첫 그림에 90%(425ms), 1175ms 에 100% 로 한 프레임에 건너뜀. 숫자는 0%(425ms)에서 700ms 로 따라 올라 85%(1125) · 막대와 어긋남. 1158ms 한 프레임 완료 화면이 번쩍. 2175ms 빈 프레임 뒤 완료 화면 페이드(rv-r2-26 그대로) → V6M-002 |
| scan-loading-to-done@reduced | partial | 막대 즉시 · 완료 교체 페이드 d2(rv-r2-24 고쳐짐). 2152ms 빈 프레임 |
| search-clear | issue | 최근 기록 2 · 3행 썸네일 자리 바탕 없이 103ms 툭(rv-r2-19 그대로) |
| skeleton-home-loading@reduced | issue | 반복은 멈췄으나 빛 띠 그라데이션이 멈춘 채 남아 뼈대가 흐림 — 6-14 「빛 띠를 숨긴 고정 바탕」과 다름 → V6M-003 |
| skeleton-nearby-loading@reduced | issue | home 과 같음 → V6M-003 |
| toast-show | issue | 41ms 본문 · 하단 바 한 프레임 교체 → 107ms 사진까지 본문 전체가 빈 화면 → 약 150ms 다시 나타남. 하단 바 높이 d4 없음 → V6M-001(회귀) |
| toast-show@mobile-min | issue | 같은 깜빡임(103ms) → V6M-001 |
| toast-show@reduced | issue | 같은 깜빡임(112ms) — 움직임 줄이기에서도 → V6M-001 |
| toast-undo | issue | 토스트 먼저 내림(77~127ms, 맞음) → 194ms 교체 → 211ms 본문 빈 화면 → 다시 나타남 → V6M-001 |

## 6. 참고
- topbar-photo-scroll 81ms · 71ms 한 프레임의 투명 바 본문 비침은 캡처가 한 번에 크게 스크롤해서 생긴 것으로 보고 지적하지 않았다
- nav-receipt-to-visit 은 주소로 바로 연 결과 화면이라 돌아가기 대신 바꿔치기가 나왔다 — 이력 조건 때문이며 지적하지 않았다

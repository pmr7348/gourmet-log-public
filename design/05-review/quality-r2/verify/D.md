# quality-r2 최종 검수 1라운드 — 묶음 D 검증 (map · revisit-notification · nearby)
- 검수일 2026-11-09 · 캡처 해시 = 현재 해시 `sha256:7e68b055a3d2d456c7be7308098f8778f745cb80848d688f4c62f82ea381bc4b` (code-hash 다시 계산해도 같음)
- 확인한 이미지: **51장** — 캡처 40장(20칸 × 390 @mobile · 360 @mobile-min, 겹침 4종 포함) + 수정 전 비교 2장 + 실시간 장면 11장(`D-live/`). 한 장씩 직접 열어 봄
- 측정(measure, --phase audit): `design/04-build/evidence/V5D-{topbar,nearby,pins,maplabels,pinsheet,locate}--*` 18건 — 모두 PASS
- 실시간 관찰(개발 서버 5279, 참고 증거): `D-live/live-log.json` · 스크립트 `D-live/live*.mjs` · 장면 `D-live/*.png`
- 기계용 판: `D.json`

## 1. 뿌리 판정 (9건: fixed 6 · partial 1 · not-fixed 2 · regressed 0)
| id | 범위 | 판정 | 근거 |
|---|---|---|---|
| Q2-013 (Minor) | 핀 시트 | **fixed** | 시트가 열려도 지도 픽셀이 rgb(244,241,234)로 시트 없을 때와 같다(어둠 없음, V5D-pinsheet). 고른 핀 32 → 40(1.25배) + 먹색 테두리, backdrop 요소 0. 같은 규칙의 「빈 곳 누르면 닫힘」은 안 됨 → V5D-001 |
| Q2-016 (Minor) | map.empty · map.error | **fixed** | 옛 TopBar → ScreenTopBar. 뒤로 아이콘 x17 · 제목 x57, y는 390에서 16/17, 360에서 12/13 — nearby 와 같은 자리(V5D-topbar). 앞서 있던 4 · 8~12 어긋남이 사라짐 |
| Q2-021 (Minor) | 위치 거부 창 | **fixed** | 「위치를 허용하면 지도에서 / 내 자리를 볼 수 있어요」 ↔ 「위치 허용하기」 뜻이 맞음. 두 줄 높이 38, 구 사이에서 꺾임. 브라우저가 이미 차단했으면 한 버튼 안내 창으로 따로 간다 |
| Q2-022 (Minor) | 위치 결과 상태 | **fixed** | locate-denied · -unsupported · -out-of-range 세 상태로 나뉨. 앞서 4회 모두 FAIL이던 measure가 이번에는 6회 모두 PASS. 토스트와 현재 위치 버튼 사이가 12라 겹치지 않음 |
| Q2-025 (Polish) | map.empty · map.error 그림 | **not-fixed** | 수정 전 캡처와 모양이 같다. 빈 지도는 핀 자리가 그대로이고 색만 브랜드 색으로 바뀌었다. 오류 그림의 물결 · 점도 그대로(map-error-torn-map.svg 는 graphics-r2 의 바뀐 파일 목록에 없음). build-log 에 「그래픽 담당 몫」으로 남아 있다 |
| Q2-031 (Polish) | nearby.empty | **fixed** | 하단 버튼이 없어지고 을지면옥 1.1km 행 하나가 주 행동이 됨. 버튼은 뒤로 48×48 과 행 388×96 둘뿐(V5D-nearby) |
| Q2-001 (Major) | 근처 · 지도 로딩 · 알림 평가 | **partial** | 고쳐짐: 알림 평가를 눌러도 뼈대 · 빈 화면 없이 33ms 뒤 제자리에서 바뀐다. 움직임 줄이기에서 뼈대 애니메이션 none. 남음: ① 근처 뼈대 모양이 실제 행과 다르다(썸네일 · 행 간격 · 거리 열 · 정렬 줄 — build-log 「손대지 않음」) ② 처음 열 때 40~55ms 번쩍임(V5D-002) ③ 지도 로딩 「안내 한 줄」은 규칙 13-7 안의 두 문장이 서로 엇갈려 감점하지 않음 — 규칙 쪽 확인 필요 |
| Q2-010 (Minor) | 알림 펼침 아이콘 | **not-fixed** | 펼침 뒤 버튼은 10ms 에 서지만 아이콘은 178ms 에야 받아진다(규칙 6-12 「접힌 상태에서 미리 받기」 미이행, build-log 「못 했다」). 평가 뒤 도장 그림도 상자보다 약 200ms 늦다(rate-050.png 에서 도장 자리가 빔) |
| Q2-011 (Minor) | 근처 동심원 | **fixed** | 0.3s × 3겹, 지연 0/0.1/0.2s, 반복 없음. 700 · 1500 · 3000ms 장면 md5 가 같아 한 번 퍼지고 멈춘다. 그림 파일에 reduced → none 규칙 있음(Playwright 흉내로는 확인 불가 — 판정에 쓰지 않음) |
| (판정 안 함) Q2-002 | nav-home-to-map | — | 프레임 띠가 없어 장면을 열어 보지 못함. meta 선언은 push 250ms — 모션 묶음에 맡긴다 |

## 2. 요청 항목별 확인
- **지도 상단 바:** 위 Q2-016 참고. map.default · locate-* 는 지도 위에 떠 있는 원형 바로, 규칙 13-14 제외 대상이라 그대로다.
- **map.empty / error:** 상단 바와 주 버튼(brandSolid, 글자 대비 5.76)은 맞다. 그림은 Q2-025 not-fixed.
- **위치 결과 3상태:** 위 Q2-021 · Q2-022 참고.
- **핀 시트 비모달:** 어둠은 없다(fixed). 다만 지도 빈 곳을 눌러도 닫히지 않는다 → V5D-001.
- **핀 색 · 겹침:**
  - 핀 7개 면은 rgb(185,57,1)이고, 숫자 대비 5.66 · 핀↔지도 5.1(화면 픽셀 3.94~5.52)로 모두 3:1 이상이다.
  - 말풍선 3 · 동네 라벨 8 · 핀 7 상자의 겹침은 두 크기 모두 0이다(V5D-pins · V5D-maplabels).
- **nearby.empty 행 주 행동:** fixed.
- **동심원:** 한 번 퍼지고 멈춘다(fixed).
- **근처 거리:** default 48 · 231 · 463 · 615m 가까운 순(모두 1km 안), empty 1.1km(1km 밖 가장 가까운 곳). 두 크기 모두 제목과 맞는다.
- **평가 칩 제자리 갱신:** 뼈대 · 빈 화면은 없다(fixed). 다만 즉시 반영(낙관적 갱신)은 아니다 → V5D-003.
- **도장 색:** rated 도장 그림이 #B93901 · 바탕 #F6DACD 이고(그림 파일 값), 옛 인주 색은 남아 있지 않다. 앱 아이콘도 브랜드 색이다.

## 3. 새 이슈 (Critical 0 · Major 1 · Minor 3 · 회귀 0)
| id | 대상 · 크기 | 심각도 | 근거 태그 | 현상 | 제안 | 담당 · 설계 변경 |
|---|---|---|---|---|---|---|
| V5D-001 | map.default.pin-sheet (both) | **Major** | usability:사용자 주도권 · law:제이콥의 법칙 | 시트를 연 뒤 지도 빈 곳을 눌러도 닫히지 않는다(시트 윗선 620 그대로, `D-live/pin-after-maptap.png`). 원인은 코드의 `closeOnInteractOutside={false}`다. 시트 안에 닫기 버튼이 없고, 시트가 현재 위치 버튼을 덮는다(버튼 자리 픽셀 = 시트 면, V5D-pinsheet). 그래서 닫는 길이 끌기 · Esc · 뒤로 가기뿐이다. 확정 규칙 6-5 「지도의 빈 곳이나 다른 핀을 누르면 시트가 닫히거나 바뀐다」 위반(다른 핀은 됨) | 바깥 누름으로 닫되 핀 누름은 예외로 두어 시트가 바뀌게 한다. 닫히면 핀 선택도 푼다 | prototype-builder · 없음 |
| V5D-002 | nearby.loading · map.loading (+ useRemote 공통) (both) | Minor | usability:변화제시성 · law:도허티 임계 | 주소로 바로 열면 뼈대가 짧게 번쩍인다 — nearby 44 · 55ms, map 41ms. 그동안 `data-skeleton-wait` 는 한 번도 잡히지 않았다(live-log firstLoadSkeleton). 규칙 6-6(200ms 안이면 안 보임 · 보이면 300 이상) 위반이다. 원인 후보는 useApi.ts 다: 숨김 속성을 그린 뒤(useEffect) 켜고, 응답이 오면 속성을 끈 뒤에 본문을 setState 한다. 개발 서버의 느린 그리기 탓일 수 있어 Minor | 숨김 속성은 첫 그리기 전에 켜고, 끄는 일은 본문이 반영된 뒤로 옮긴다. 고친 뒤 다시 잰다 | prototype-builder · 없음 |
| V5D-003 | revisit-notification.default.notification-actions · rated (both) | Minor | usability:반응성 · usability:오류회복성 | 평가를 누르면 POST가 끝나고 다시 불러온 뒤에야 확인 상자가 선다. 낙관적 갱신이 아니라서 규칙 6-7 ②와 다르다. 저장에 실패하면 잡는 곳이 없어 알림 없이 버튼 셋이 남는다(「바꾸기」도 같음) | 누르는 즉시 rated 로 그리고, 실패하면 되돌린 뒤 토스트를 띄운다(문구가 필요하면 ux-writer) | prototype-builder · 없음 |
| V5D-004 | nearby.empty (both) | Minor | ui-detail:D · llm-inferred | 주 행동이 된 행(왼쪽 정렬)의 머리 「가장 가까운 가본 식당」이 가운데 정렬이라, 머리와 목록의 기준선이 다르다. nearby.default 의 목록 머리는 왼쪽 선에 붙는다 | 머리를 본문 왼쪽 선으로 옮기거나, 빈 화면 설명 한 줄로 합친다 | prototype-builder · 없음 |

## 4. 점수 (두 크기 중 나쁜 쪽 · 위계/가독성/밀도/일관성/사용성/라이팅)
| 화면.상태 | 점수 | 메모 |
|---|---|---|
| map.default | 5/5/5/5/5/5 | 핀 대비 · 겹침 0 |
| map.default.pin-sheet | 5/5/5/5/**3**/5 | 어둠 없음(fixed) · V5D-001 |
| map.locate-denied | 5/5/5/5/5/5 | 바탕 지도 |
| map.locate-denied.location-denied | 5/5/5/5/5/5 | Q2-021 fixed |
| map.locate-unsupported | 5/5/5/5/5/5 | 바탕 지도 |
| map.locate-unsupported.location-unsupported-toast | 5/5/5/5/5/5 | Q2-022 fixed |
| map.locate-out-of-range | 5/5/5/5/5/5 | 바탕 지도 |
| map.locate-out-of-range.location-out-of-range-toast | 5/5/5/5/5/5 | 한 줄 토스트 |
| map.loading | 5/5/5/5/4/5 | V5D-002 |
| map.empty | 5/5/5/5/4/5 | Q2-016 fixed · 그림 Q2-025 not-fixed |
| map.error | 5/5/5/5/4/5 | Q2-016 fixed · 그림 Q2-025 not-fixed |
| nearby.default | 5/5/5/5/5/5 | 거리 가까운 순 |
| nearby.ask-location | 5/5/5/5/5/5 | 동심원 1회 |
| nearby.loading | 5/5/5/4/4/5 | 뼈대 모양(Q2-001 partial) · V5D-002 |
| nearby.empty | 5/5/4/5/5/5 | Q2-031 fixed · V5D-004 |
| nearby.no-location | 5/5/5/5/5/5 | 변화 없음 |
| nearby.no-places | 5/5/5/5/5/5 | 변화 없음 |
| revisit-notification.default | 5/5/5/5/5/5 | 브랜드 앱 아이콘 |
| revisit-notification.default.notification-actions | 5/5/5/5/4/5 | Q2-010 not-fixed · V5D-003 |
| revisit-notification.rated | 5/5/5/5/4/5 | 제자리 갱신 fixed · 도장 늦게 붙음 · V5D-003 |

**4점 미만:** map.default.pin-sheet 사용성 3 (V5D-001).

## 5. 참고 (판정 밖)
- nav-home-to-map meta 에 `seed-snackbar-region` bottom 200ms 전환이 아직 선언돼 있다(build-log 는 「토스트 영역 bottom 전환 삭제」). Q2-004 담당 묶음에서 확인이 필요하다.
- map.empty 의 「첫 기록 올리기」(go-home)와 본문 「식당을 정하면」의 뜻이 어긋날 수 있다. 쓰이지 않는 키 `go-set-place` 가 있으니 문구와 계약 쪽에서 확인이 필요하다(이번 수정 범위 밖 · 감점 안 함).

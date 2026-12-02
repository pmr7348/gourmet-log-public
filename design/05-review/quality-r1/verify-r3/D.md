# quality-r1 검증 3라운드 · 묶음 D — map · revisit-notification · nearby
- 검수일 2026-11-08 · 캡처 해시 = 현재 해시 `sha256:7cc6517fe5806376dea2c68424f78ce5af89b63fcaae92d22dec5cc1ab8377d6` (code-hash 로 확인)
- 직접 연 캡처 34장 (17 화면×상태 · 겹침 포함 × 390/360) + 직접 찍은 확대 · 스크롤 2장 (verify-r3/evidence/D-crop-map-upper@mobile-min.png · D-scroll-nearby-no-location@mobile-min.png)
- measure: verify-r3/evidence/V3D-* (map.default · map.empty · map.default.location-denied · nearby.default · nearby.loading · nearby.empty · nearby.no-places × 390/360). 겹침 계산: verify-r3/evidence/V3D-map-overlap.json
- measure FAIL 4회: map.default.location-unsupported-toast · location-out-of-range-toast × 390/360 — 「겹침 화면 … 를 열지 못함 — waitFor … 가 뜨지 않음」 (V3D-006). 그 두 토스트에는 수치를 적지 않음
- 범위 밖: Polish · 인터랙션/모션 (rv-q53 · q54 · q55 판정 안 함)

## 1. 지난 지적 판정 (fixed 7 · partial 0 · not-fixed 0 · regressed 0 · 범위 밖 3)
| id | 판정 | 근거 |
|---|---|---|
| rv-q61 (Major) | fixed | 다시 잼: 라벨 8 · 말풍선 3 · 핀 원 7 상자 교차 390 · 360 모두 겹침 0. 「북촌」 (317.2, 169.3) 24×16 ↔ 「삼청동 들기…」 말풍선 (205.7, 211.2) 99.6×24 (390) / (291.9, 155.6) ↔ (186, 190.9) (360). 삼청수제비 핀 원 아래 끝 175.2 ↔ 말풍선 윗면 211.2 (390), 162.7 ↔ 190.9 (360). 가장 가까운 쌍 10.1 (390) · 7.7 (360) — 측정 V3D-map · V3D-map-overlap.json. 확대 캡처에서도 「북촌」 온전 |
| rv-q74 | fixed | 목록 48 · 231 · 463 · 615m (측정) ↔ 기준점(58%, 17%)에서 핀 원 중심 거리 11.9 · 55.9 · 114.8 · 151.0 (390, 측정 좌표) — 같은 순서, m/px 4.0~4.1 고름. 을지면옥 약 1.1km 로 목록에서 빠짐. 단 같은 변경이 nearby.empty 모순을 만듦(V3D-001) |
| rv-q75 | fixed (코드 확인) | 굳은 거부면 한 버튼 창 + `location-denied-body-blocked`, 아니면 두 버튼 창 — 고리 해소. 한 버튼 창은 캡처 없음(시나리오는 늘 again). 두 버튼 창 본문 문구는 V3D-004 |
| rv-q76 | fixed | 겹침 셋 routes.json 등록 · 6장 캡처 모두 열어 봄. 토스트 둘의 독립 열기 불가는 V3D-006 |
| rv-q34 | fixed | 라벨 halo 로 선 위에서도 글자 끊김 없음(확대) · 핀 7개 모두 블록 안 |
| rv-q36 | fixed | 안내 18px > 소제목 14px · 소제목 전폭 가운데(356 · 326) · 하단 버튼 아래 16 (두 크기) — 측정 V3D-q36 · V3D-nearby-empty |
| rv-q12 (nearby.no-places 부분) | fixed | 두 문장 각각 높이 19 = 한 줄 (두 크기) — 측정 V3D-q12 |
| rv-q53 · q54 · q55 | 판정 안 함 | Polish — 범위 밖 |

## 2. 새 문제 · 회귀 (6건: Critical 0 · Major 1 · Minor 5)
| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| V3D-001 | nearby.empty | both | data | **Major** | ui-detail:I · usability:정확성 · prd | 「1km 안에는 가본 식당이 없어요」 바로 아래 「가장 가까운 가본 식당」이 삼청수제비 **48m** — 모순. rv-q74 로 거리를 좌표에서 계산하게 바꾼 뒤 empty 시나리오가 「전체 중 가장 가까운 곳」을 고름(handlers.ts 118~122줄). build-log 의 「을지면옥」과 다름 — 이번 수정의 회귀. 측정 V3D-nearby-empty (두 크기) | empty 시나리오는 1km 밖 식당만 남기고 그중 가장 가까운 곳(을지면옥 약 1.1km)을 nearest 로 · 거리 > 1000 검사 추가 | prototype-builder | 없음 |
| V3D-002 | nearby 전 상태 ↔ map.empty · error | both | visual | Minor | ui-detail:D · usability:일관성 | ScreenTopBar 뒤로 아이콘 x 33 · 제목 x 77 ↔ 본문 왼쪽 선 x 17 (16 안쪽, 코드 주석 「본문 왼쪽 선에 맞춘다」와 다름). TopBar(map.empty)는 아이콘 x 21 · 제목 x 61 — 화면 사이 자리가 뛴다. 측정 V3D-nearby · V3D-topbar (두 크기 같은 값). 공통 부품이라 다른 묶음과 겹칠 수 있음 | `.top-btn--first` 음수 여백이 먹는지 확인 · 아이콘 왼쪽 = 본문 선, TopBar 도 같은 기준 | prototype-builder | 없음 |
| V3D-003 | nearby.loading | both | visual | Minor | ui-detail:E · usability:일관성 | 뼈대 썸네일 48 (실제 56) · 행 간격 64 (실제 97~119) · 거리 칸 · 정렬 줄 없음 · 첫 행 y 64 (실제 109) — 13-7 Skeleton 일치 위반. R4 가 근처에는 안 닿음(회귀 아님). 측정 V3D-nearby-loading · V3D-nearby-row | PlaceRow 구조대로 뼈대 + 정렬 줄 실물 | prototype-builder | 없음 |
| V3D-004 | map.default.location-denied | both | writing | Minor | writing:원칙8 · usability:정확성 | 다시 물을 수 있는 경우에만 뜨는 두 버튼 창인데 본문은 「브라우저 설정에서 … 바꾸면」 — 버튼 「위치 허용하기」(이 자리에서 다시 물음)와 어긋남 | 「위치를 허용하면 지도에서 내 자리를 볼 수 있어요」처럼 | ux-writer | content.json (`screens.map.default.location-denied-body`) |
| V3D-005 | map.default.location-denied | both | visual | Minor | ui-detail:G | 본문 두 줄(높이 38, 측정)이 「…허용으로 / 바꾸면…」 구 가운데서 꺾임 (두 크기) | 「허용으로 바꾸면」 묶기 또는 V3D-004 문구로 뜻 단위 꺾임 | prototype-builder | 없음 |
| V3D-006 | map.default 미지원 · 지도 밖 토스트 | both | contract | Minor | ui-detail:E · llm-inferred | 여는 방법이 거부 창과 같은 「현재 위치 누르기」이고 어떤 것이 뜰지는 같은 창 안 누른 횟수(localStorage)가 정함 → 새 창의 measure 4회 모두 열지 못함(FAIL). 캡처는 순서에 기대어 찍혀 재현 · 수치 증거가 안 됨 | 겹침마다 따로 열리게(주소 조각 등) 여는 방법을 바꿈 | prototype-builder · structure-builder | screens.json (map.default overlays 여는 방법 — 바꾸면) |

새 목록 확인(지시 2): nearby 상단 고정 — 스크롤하면 바가 위에 남고 구분선이 생김(D-scroll, 360) · 높이 56 (390) / 48 (360) 측정. 줄바꿈 — no-places · map.error 문장마다 한 줄, 위치 거부 창만 구 가운데 꺾임(V3D-005). 근처 1km 안 4곳 — 가까운 순 · 지도와 같은 순서로 자연스럽게 읽힘, 다만 empty 상태가 같은 계산 때문에 모순(V3D-001).

## 3. 점수 (두 크기 중 나쁜 쪽)
| 대상 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 |
|---|---|---|---|---|---|---|
| map.default | 5 | 5 | 5 | 5 | 5 | 5 |
| map.default.pin-sheet | 5 | 5 | 5 | 5 | 5 | 5 |
| map.default.location-denied | 5 | 4 | 5 | 5 | 4 | 4 |
| map.default.location-unsupported-toast | 5 | 5 | 5 | 5 | 5 | 5 |
| map.default.location-out-of-range-toast | 5 | 5 | 5 | 5 | 5 | 5 |
| map.loading | 5 | 5 | 5 | 5 | 5 | 5 |
| map.empty | 5 | 5 | 5 | 5 | 5 | 5 |
| map.error | 5 | 5 | 5 | 5 | 5 | 5 |
| revisit-notification.default | 5 | 5 | 5 | 5 | 5 | 5 |
| revisit-notification.default.notification-actions | 5 | 5 | 5 | 5 | 5 | 5 |
| revisit-notification.rated | 5 | 5 | 5 | 5 | 5 | 5 |
| nearby.default | 5 | 5 | 5 | 4 | 5 | 5 |
| nearby.ask-location | 5 | 5 | 5 | 4 | 5 | 5 |
| nearby.loading | 5 | 5 | 5 | 4 | 5 | 5 |
| nearby.empty | 5 | 5 | 5 | 4 | **3** | 5 |
| nearby.no-location | 5 | 5 | 5 | 4 | 5 | 5 |
| nearby.no-places | 5 | 5 | 5 | 4 | 5 | 5 |

4점 미만: nearby.empty 사용성 3 (V3D-001). map.default 가독성은 2라운드 3 → 5 (rv-q61 고쳐짐).
점수 기준은 §4 그대로(지적 없음 5 · Minor 만 4 · Major 1개 이상 3). 2라운드에서 지적 없이 4를 줬던 칸(map.loading · revisit-notification 등)은 이번에 지적이 없어 5로 매김.

# quality-r1 검증 2라운드 · 묶음 D — map · revisit-notification · nearby
- 검수일 2026-11-08 · 캡처 해시 = 현재 해시 `sha256:de388d80ca473ed69b9236e56bb03355240ff94d052781cd4d251254ea8759a3`
- 직접 연 캡처 28장 (14 화면×상태 · 겹침 포함 × 390/360) · measure 8회 (verify-r2/evidence/V2D-*)
- 범위 밖: Polish · 인터랙션/모션 (rv-q53 · q54 · q55 는 판정만 기록)

## 1. 지난 지적 판정 (fixed 5 · partial 2 · not-fixed 4 · regressed 0)
| id | 판정 | 근거 |
|---|---|---|
| rv-q07 | fixed | 지도 판 아래 끝 895.4 ≥ 칸 844 (390) · 826.1 ≥ 800 (360) — 측정 V2D-map. 두 크기 모두 칸 끝까지 지도가 차고 loading 도 같음 |
| rv-q11 | fixed (코드 확인) | 미지원 토스트 · 거부 확인 창 · 범위 밖 토스트 세 갈래와 문구 키 있음. 겹침 화면으로 등록되지 않아 캡처로는 못 봄(V2D-004) · 거부 창 버튼 고리(V2D-003) |
| rv-q33 | fixed | pin-sheet 에서 뒤로 · 제목 · 현재 위치 버튼이 딤 아래로 어두워짐 (두 크기) |
| rv-q34 | partial | 라벨 halo 로 「을지로」 읽힘 · 삼청수제비 핀 이동은 됨. 핀 이동 결과 말풍선이 「북촌」을 가림(V2D-001) · 들기름막국수 핀은 여전히 종로 길 위 · 흰 블록 안 동네 이름 그대로 |
| rv-q35 | fixed | 「좋음 평가를 남겼어요」 한 문장 · rated 에도 예시 안내 보임 |
| rv-q36 | partial | 안내 18px > 소제목 14px (측정) · 하단 버튼 아래 여백 16 으로 map.empty 와 같음 (측정). 안내 가운데 ↔ 소제목 왼쪽(x 17) 정렬 섞임 남음 — 코드는 center 인데 화면은 왼쪽 |
| rv-q37 | fixed | 오른쪽 끝 아이콘 있는 ghost 버튼, 360 에서도 안내 줄과 겹치지 않음 (측정 V2D-nearby-default) |
| rv-q12 (nearby.no-places 부분) | not-fixed | 「…2건 / 있어요. 식당을…」 문장 가운데 꺾임 그대로 (두 크기) |
| rv-q53 · q54 · q55 | not-fixed | Polish — 범위 밖, 지적 안 함 |

## 2. 새 문제 · 회귀 (4건: Critical 0 · Major 1 · Minor 3 · Polish 0)
| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| V2D-001 | map.default · pin-sheet | both | visual | **Major** | ui-detail:A · usability:정확성 · prd | 「삼청동 들기…」 말풍선이 「북촌」 라벨의 45%(390) · 69%(360)를 가려 「촌」만 삐져나옴. 같은 말풍선이 삼청수제비 핀 원과도 겹침 59 · 171 (px²). 13-9 「라벨 · 핀과 겹치지 않는다」 위반, 1라운드에 없던 회귀 — 측정 V2D-map | 핀 좌표 재배치 또는 말풍선이 라벨과 겹치면 아래·옆으로 뒤집기, 두 크기에서 겹침 측정 | prototype-builder | 없음 |
| V2D-002 | nearby.default ↔ map.default | both | data | Minor | ui-detail:I · usability:정확성 | 근처 목록은 을지면옥 210m · 들기름막국수 720m 인데 지도에서는 을지면옥이 을지로, 들기름막국수가 삼청동 쪽 — 두 화면의 가까운 순서가 반대(거리 목업 고정 · 핀만 이동) | 거리 목업을 핀 좌표에서 계산 | prototype-builder | 없음 |
| V2D-003 | map.default 거부 창 | both | ux | Minor | usability:오류회복성 · usability:행동유도성 | 「위치 허용하기」가 locate() 를 다시 불러, 브라우저에서 거부해 둔 상태면 같은 창이 다시 뜨는 고리 (코드 추론, 캡처 없음) | 거부가 굳었으면 「확인」 하나 또는 설정 안내로 | prototype-builder · ux-writer | content.json (문구를 바꾸면) |
| V2D-004 | map.default 새 겹침 화면 셋 | both | contract | Minor | ui-detail:E · llm-inferred | 거부 창 · 미지원/범위 밖 토스트가 screens.json · routes.json overlays 에 없어 캡처 · 검수에서 빠짐 | map.default overlays 에 등록 → 캡처 | structure-builder · prototype-builder | screens.json |

## 3. 점수 (두 크기 중 나쁜 쪽)
| 대상 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 |
|---|---|---|---|---|---|---|
| map.default | 4 | **3** | 5 | 4 | 4 | 5 |
| map.default.pin-sheet | 5 | 4 | 5 | 5 | 5 | 5 |
| map.loading | 4 | 4 | 5 | 5 | 4 | 5 |
| map.empty | 5 | 5 | 5 | 5 | 5 | 5 |
| map.error | 5 | 5 | 5 | 5 | 5 | 5 |
| revisit-notification.default | 4 | 4 | 5 | 5 | 4 | 5 |
| revisit-notification.default.notification-actions | 4 | 4 | 5 | 5 | 4 | 5 |
| revisit-notification.rated | 4 | 5 | 5 | 5 | 5 | 5 |
| nearby.default | 5 | 5 | 5 | 5 | 4 | 5 |
| nearby.ask-location | 5 | 5 | 5 | 5 | 5 | 5 |
| nearby.loading | 4 | 5 | 4 | 4 | 4 | 5 |
| nearby.empty | 4 | 5 | 5 | 5 | 5 | 5 |
| nearby.no-location | 5 | 5 | 5 | 5 | 5 | 5 |
| nearby.no-places | 5 | 4 | 5 | 5 | 5 | 4 |

4점 미만: map.default 가독성 3 (V2D-001). 밀도 3 이던 map.default · map.loading 은 5 로 올라감 (rv-q07).

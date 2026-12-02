# quality-r1 수정 검증 — 묶음 D (map · revisit-notification · nearby)

- 캡처: design/04-build/captures/ (코드 해시 sha256:2d3239d2…) · 28장 (14 화면×상태·겹침 × 390/360) 모두 직접 열어 봄
- 측정 증거: design/05-review/quality-r1/verify/evidence/vd-*.json
- 기계 판독용: verify/D.json

## 0. 정적 지도 (13-9)
- 라벨 ↔ 핀: 겹침 없음 (측정: vd-map--map--default@mobile--audit.json — 라벨 8개 · 핀 7개 좌표).
- 바탕 세기: 바탕(종이 두 톤 · 옅은 윤곽선)이 먹 핀 · 라벨보다 약하다. 통과.
- 남은 것: 지도 그림이 높이 636.7 에서 끝나 화면 아래 약 207 이 빈 면이다 (VD-001, Major). 일부 라벨 위로 블록·도로 선이 지나간다 (VD-003).

## 1. 수정 확인 (decision fix 27건)
| 집계 | fixed 23 · partial 4 · not-fixed 0 · regressed 0 |
|---|---|

| root | 판정 | 근거 · 메모 |
|---|---|---|
| Q-013 | partial | 버튼 onClick · 내 위치 점은 생김. 권한 거부·미지원이면 아무 안내 없음, 정적 지도 범위 밖 좌표면 점이 안 보임 |
| Q-014 | partial | 이름 있는 정적 지도로 바뀜. 지도 그림이 화면 끝까지 안 닿음 (VD-001) |
| Q-015 | fixed | rated 에 「평가 좋음」 + 「기록 보기」·「바꾸기」 (문구 되풀이 VD-007) |
| Q-016 | fixed | 「위치 허용하기」 전폭 버튼 326×48, 안내 360 한 줄 |
| Q-017 | fixed | 코드 확인 — 위치 없는 방문은 바로 식당 찾기 |
| Q-026 | fixed | map.empty · map.error · nearby.ask-location · empty · no-places 전용 그림, ✕ 없음 |
| Q-027 | fixed | 사진 없는 썸네일 점선 → 종이 면 + 분류별 그릇 |
| Q-028 | partial | map.loading 튐은 없어졌으나 회색 원만 있어 로딩으로 안 읽힘 · nearby.loading 뼈대(2줄 · 구분선·거리 열 없음) 그대로 = not-fixed |
| Q-029 | fixed | map.error 문장마다 한 줄 |
| Q-030 | fixed | 시트 도장 빠짐 · no-places 본문 교체 (줄바꿈 VD-009) |
| Q-031 | fixed | 「위치 허용하기」 통일 |
| Q-033 | partial | D-016 · D-034 fixed, D-039 not-fixed — 안내 16px < 소제목 18px (측정 vd-nearby-empty) |
| Q-035 | fixed | 「위치 없이 자주 간 곳 보기」 |
| Q-036 | fixed | 시트 행 › · 근처 행 › |
| Q-046 | fixed | empty · error 에 「미식 지도」 |
| Q-047 | fixed | 방문 수 + 평가 배지 · 「평가 없음」 |
| Q-079 | fixed | 2회 이상 핀 상호 말풍선 |
| Q-080 | fixed | 핀 지름 네 단계 (코드 · 눈대중) |
| Q-081 | fixed | 「8월 19일 수」 |
| Q-082 | fixed | 빈 지도 문구 · 「첫 기록 올리기」 |
| Q-083 | fixed | 오류 제목 + 원인 + 대안 · 「다시 불러오기」 |
| Q-084 | fixed | 접힌 상태 펼침 단서 + 목업 안내 |
| Q-085 | fixed | 접기 버튼 회색 네모 없음 |
| Q-086 | fixed | 옅은 구분선 |
| Q-087 | fixed | 「삼청동 근처 · 가까운 순」 + 다시 찾기 (모양 VD-011) |
| Q-088 | fixed | 「2.4km」 |
| Q-089 | fixed | 「1km 안에는…」 |

확인만 (later · keep-contract): Q-049 확인(no-places 열림) · Q-112 · Q-116 · Q-117 덩달아 해결 · Q-111 · Q-113 · Q-114 · Q-115 · Q-118 그대로.

## 2. 새 문제 · 회귀 (12건: Major 1 · Minor 8 · Polish 3)
| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| VD-001 | map.default · map.loading | both | visual | Major | prd · law:심미적 사용성 효과 · ui-detail:M | 지도 그림이 390:640 비율로 끝나 아래 약 207(390) 빈 면 — 측정 vd-map | 지도를 칸 높이까지 채우고 좌표 기준 갱신 | prototype-builder · rules-builder | design-rules 14절 22행 |
| VD-002 | map.default.pin-sheet | both | visual | Minor | ui-detail:L · usability:행동유도성 | 시트 딤 위로 뒤로·제목·현재 위치 버튼이 밝게 남음 | 딤 아래로 내리기 | prototype-builder | - |
| VD-003 | map.default | both | visual | Minor | ui-detail:A · llm-inferred | 「북촌」·「을지로」 위로 선이 지나가고, 동네 이름이 흰 블록 안에 있어 건물 이름처럼 읽힘 (눈대중) | 라벨 자리 이동 또는 halo | prototype-builder | - |
| VD-004 | map.default | both | ux | Minor | usability:정확성 · llm-inferred | 삼청 상호 핀이 청계천·을지로 쪽에 꽂혀 「삼청동」 라벨과 멂 (13-9) | 목업 좌표 이동 | prototype-builder | - |
| VD-005 | map.error | both | graphic | Polish | llm-inferred | 신호 물결이 온전해 「연결됨」으로 읽힘 | 끊긴 물결 | graphic | - |
| VD-006 | map.empty | both | graphic | Polish | llm-inferred | 빈 지도인데 핀이 이미 꽂힌 그림 | 점선 빈 자리 + 뜬 핀 | graphic | - |
| VD-007 | revisit-notification.rated | both | writing | Minor | writing:원칙5 · writing:원칙6 | 「평가 좋음 평가를 남겼어요」 평가 두 번 | 「좋음으로 남겼어요」 | ux-writer | content.json |
| VD-008 | revisit-notification.rated | both | ux | Minor | usability:이해가능성 · usability:예측가능성 | rated 에서만 목업 안내가 사라짐 | mock-note 유지 | prototype-builder | - |
| VD-009 | nearby.no-places | both | responsive | Minor | ui-detail:G · writing:원칙7 | 「…2건 / 있어요. 식당을…」 구·문장 꺾임 | 문장마다 한 줄 | prototype-builder | - |
| VD-010 | nearby.empty | both | visual | Minor | ui-detail:C · usability:예측가능성 | 하단 버튼 아래 여백 56 (측정 vd-nearby-empty), 다른 빈 화면 약 16 (눈대중) | 같은 하단 바 부품 | prototype-builder | - |
| VD-011 | nearby.default | both | ux | Minor | ui-detail:H · usability:행동유도성 | 「방금 위치로 다시 찾기」가 굵은 글자뿐이라 소제목처럼 읽힘 | 아이콘 또는 자리 이동 | prototype-builder | - |
| VD-012 | nearby.empty | both | ux | Polish | llm-inferred | 주 행동이 바로 위 행 누르기와 같은 일 | 다른 길(지도)로 | structure-builder | screens.json |

## 3. 최종 점수 (두 크기 중 나쁜 쪽)
| 대상 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 |
|---|---|---|---|---|---|---|
| map.default | 4 | 4 | 3 | 4 | 4 | 5 |
| map.default.pin-sheet | 4 | 5 | 5 | 4 | 4 | 5 |
| map.loading | 4 | 5 | 3 | 4 | 4 | 4 |
| map.empty | 5 | 5 | 5 | 4 | 5 | 5 |
| map.error | 5 | 5 | 5 | 4 | 5 | 5 |
| revisit-notification.default | 4 | 4 | 5 | 5 | 4 | 5 |
| revisit-notification.default.notification-actions | 4 | 4 | 5 | 5 | 4 | 5 |
| revisit-notification.rated | 4 | 4 | 5 | 4 | 4 | 4 |
| nearby.default | 4 | 5 | 5 | 5 | 4 | 5 |
| nearby.ask-location | 5 | 5 | 5 | 5 | 5 | 5 |
| nearby.loading | 4 | 5 | 4 | 4 | 4 | 5 |
| nearby.empty | 4 | 5 | 4 | 4 | 4 | 5 |
| nearby.no-location | 5 | 5 | 5 | 5 | 5 | 5 |
| nearby.no-places | 5 | 4 | 5 | 5 | 5 | 4 |

4점 미만: map.default · map.loading 밀도 3 (VD-001).

## 4. 새 그림 확인 (graphic)
- map-default-static-seoul-jongno.svg — 뜻·품질 맞음, 크기가 화면을 못 채움 (VD-001).
- map-empty-empty-pin-spot.svg · map-error-torn-map.svg — 뜻 맞음, 세부 Polish (VD-006 · VD-005).
- nearby-ask-location-radar-bowl-pins.svg · nearby-empty-radius-far-pin.svg · nearby-no-places-pinless-radius.svg — 한 벌로 뜻이 갈리고 크기·자리 맞음.
- photoslot-empty-bowl-noodle · soup.svg — 점선 없이 종이 면 위 그릇, 맞음.
- revisit-notification-rating-*.svg · revisit-notification-rated-seal-check.svg — 뜻·크기·자리 맞음.

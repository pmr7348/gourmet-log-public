# quality-r3 「평가 이유 칩」 — 최종 검수 지적 정리 (1 · 2 · 3라운드)

- 검수: ux-auditor final · 2026-11-20 · 판정 파일 `design/05-review/review.json` (track `quality-r3` · round 3) · 1라운드 판정 `history/review-quality-r3-1.json` · 2라운드 판정 `history/review-quality-r3-2.json`
- 3라운드 캡처 해시 = 현재 코드 해시 `sha256:c697566f8cb0218482f7686ac5ff60e77ef481b0ece45ea22c569e447f4a7b36`
- 3라운드 범위: 2라운드 fix-list(rv-r3-07 · rv-r3-08) 반영 확인 — nearby(default · no-location · empty · loading) · visit-detail(rated · rated-with-reasons · first-saved) 두 크기 캡처 직접 확인 + 회귀 대표 장면(place-detail.default · home.default). 수치 증거(3라운드 · 현재 해시): `evidence/rv-r3-07-r3--*--audit.json` · `rv-r3-08-r3--*--audit.json` · `rv-r3-notes-r3--*--audit.json`
- 2라운드 캡처 해시 = 현재 코드 해시 `sha256:500b9e8cd162bf24a3e0d182a8a420bc9313984fd9b8e17c80c96fe8712d8a8a` (1라운드 `sha256:06a3d581…`)
- 2라운드 범위: 1라운드 Minor 6건 반영 확인 — visit-detail(rated · rated-with-reasons · first-saved) · nearby(default · no-location · empty) 두 크기(mobile 390 · mobile-min 360) 캡처 직접 확인 + design-rules 16-2 · 16-3 · 16-6 · visual-spec · content.json 대조. 나머지 칸은 1라운드 판정을 이어받음
- 수치 증거(2라운드): `design/04-build/evidence/rv-r3-01--*--audit.json` · `rv-r3-01-off--*--audit.json` · `rv-r3-07--*--audit.json` (이번 검수) · `r3b-*` (prototype-builder · 참고)

## 판정

**3라운드 PASS** — 미해결 Critical 0 · Major 0 · 모든 차원 4점(위계 4 · 가독성 4 · 밀도 4 · 일관성 4 · 사용성 4 · 라이팅 4 — 4 는 이어받은 quality-r2 칸 최저값, 이번 범위 칸은 모두 5). rv-r3-07 · rv-r3-08 resolved · 새 지적 0 · 회귀 0. fix-list 는 맨 위에 「해결됨 — 라운드 3 PASS」.

**2라운드 FAIL** — 미해결 Major 1(rv-r3-07 · 이번 수정이 만든 회귀) · 사용성 3점 (위계 4 · 가독성 4 · 밀도 4 · 일관성 4 · 사용성 3 · 라이팅 4)
1라운드 지적 6건은 모두 resolved. 새 지적 2건(Major 1 · Minor Polish 1). fix-list: `design/05-review/fix-list.md` (라운드 2).
(1라운드 PASS — 미해결 Critical 0 · Major 0 · 모든 차원 4점.)

## 지적

| id | 화면.상태 | 심각도 | 근거 태그 | 지적 (관찰) | 제안 | 담당 | 고칠 곳 | 상태 |
|---|---|---|---|---|---|---|---|---|
| rv-r3-01 | visit-detail.rated-with-reasons (· first-saved) | Minor | ui-detail:L · usability:변화제시성 · law:폰 레스토르프 효과 | 켜짐 · 꺼짐이 선의 진하기 하나로만 갈린다. 켜짐 면 ↔ 바탕 1.11:1 | 켜짐 신호 하나 더(면 · 선 · 체크 중) | rules-builder (→ prototype-builder) | design-rules 16-1 · 16-3 | **resolved (2라운드)** — 켜진 칩에만 체크(폭 20 · 꺼짐 0) + 면 1.32:1 · 글자 12.08:1. 캡처 두 크기에서 한눈에 갈림 · 평가 칩(먹 면)보다 약한 위계 유지 |
| rv-r3-02 | visit-detail.rated-with-reasons | Minor | ui-detail:C · law:근접의 법칙 | 마지막 칩 줄 ↔ 메뉴 구역이 규칙 x4 가 아니라 32 | 16-2 · visual-spec 을 x8 로 | rules-builder | design-rules 16-2 · visual-spec.json | **resolved (2라운드)** — 16-2 · visual-spec ratingToReasons 모두 x8, 구현 32 그대로 |
| rv-r3-03 | visit-detail.rated-with-reasons (· rated · first-saved) | Minor | ui-detail:A · prd | 이유 줄이 서면 메뉴 표가 첫 화면 밖으로 | 받아들일지 결정 | rules-builder | design-rules 16-2 | **resolved (2라운드 · 규칙으로 받아들임)** — 16-2 「메뉴 표 첫 화면 밖 허용」. 390 켜짐 2개는 3줄이라 표 윗면 745 / 바 763 — 규칙 범위 안. 16-2 의 예시 숫자(697)는 켜짐 전 값으로 낡음(지적 아님) |
| rv-r3-04 (Polish) | nearby.default (· no-location · empty) | Minor | ui-detail:G · usability:이해가능성 · llm-inferred | 말줄임이 마지막 이유에 붙어 잘린 낱말처럼 보임 | 말줄임 앞 틈 x1_5 | rules-builder · prototype-builder | design-rules 16-6 · app.css | **resolved (2라운드)** — 390 북촌 「무난 · 값 애매 …」 틈 확인. 단 같은 구조 변경이 360 회귀(rv-r3-07)를 만듦 |
| rv-r3-05 | nearby.default (· no-location · empty) | Minor | writing:원칙3 · writing:원칙6 · llm-inferred | 짧은 이름 「재방문」이 사실로 읽힐 수 있음 | 바람이 드러나는 6자 이내 이름 | ux-writer | content.json `reason-short-revisit` | **resolved (2라운드)** — 「또 가고픔」(5자). 캡처에 보이는 줄 없음 — 문구 대조로 판정 |
| rv-r3-06 (Polish) | visit-detail.rated-with-reasons · nearby.no-location · empty | Minor | ui-detail:I · usability:정확성 | 같은 방문(을지면옥 8/19)의 이유가 두 화면에서 다름 | 시나리오 · 픽스처 맞춤 | prototype-builder | src/mocks/scenarios.ts | **resolved (2라운드)** — 방문 상세 「가성비 좋았어요 · 분위기 좋았어요」 = 근처 390 「가성비 · 분위기」. 북촌 v9 도 두 화면 일치 |
| rv-r3-07 (2라운드 · 회귀) | nearby.default · no-location · empty (360) | **Major** | prd · ui-detail:G · usability:정확성 | 360 에서 이유 글자가 칸이 남는데도 통째로 숨는다 — 을지(no-location · empty, 1라운드엔 「가성비…」 보임) · 북촌(default · no-location). 남은 칸 약 67~71 > x12(48)인데, PlaceRow 가 숨김을 안쪽 글자 요소 폭(「가성비」 39 · 「무난」 26)으로 판정. 390 짧은 이름 하나뿐인 줄도 같은 식으로 숨을 것(코드로 본 것) — 측정: `evidence/rv-r3-07--nearby--{default,empty,no-location}@mobile-min--audit.json` | 숨김 판정을 「셋째 줄에 남은 칸 폭 < x12」로. 360 세 상태에서 을지 「가성비 …」 · 북촌 「무난 …」 · 줄 높이 96/118 · 거리 열 안 밀림을 measure 로 확인 | prototype-builder | src/components/custom/PlaceRow (RowReasons) | **resolved (3라운드)** — 360 default 수제비 「입맛 안 맞음」 · 북촌 「무난 …」 / no-location 을지 「가성비 …」 · 북촌 「무난 …」 / empty 을지 「가성비 …」 보임. 줄 높이 96 · 118 · 셋째 줄 한 줄 · 거리 열 · › 그대로. 390 도 온전(「무난 · 값 애매 …」 · 「가성비 · 분위기」) — 측정 `rv-r3-07-r3--*` |
| rv-r3-08 (2라운드 · Polish) | visit-detail.rated-with-reasons · first-saved | Minor | llm-inferred · law:유사의 법칙 | 켜진 칩 면 rgb(220,222,227) 이 파란 기 도는 차가운 회색 — 따뜻한 종이 톤 화면에서 그 칩만 다른 재질로 떠 보임. 구분 기능은 충분(의견) | 그대로 둘지 · 같은 밝기의 따뜻한 중성 면으로 바꿀지 사용자 판단 | rules-builder (👤) | design-rules 16-3 · visual-spec | **resolved (3라운드)** — 사용자 결정대로 따뜻한 중성 면 `--op-paper-strong` rgb(226,221,209). 종이 톤 화면과 한 재질 · 면↔바탕 1.33:1 · 글자 12:1 · 체크는 켜진 칩에만(폭 20 / 꺼짐 0) — 측정 `rv-r3-08-r3--*` |

## 3라운드 — 특히 본 것

| 물음 | 판단 |
|---|---|
| 360 이유 글자가 규칙(16-6)대로 보이나 | 보인다 — 세 상태 모두. N=1 초과는 「…」(앞 틈), 남은 칸 < x12 인 줄은 캡처에 없음 |
| 390 은 온전한가 | 온전 — N=2 · 말줄임 앞 틈 · 줄 높이 2라운드와 같음 |
| 줄 높이 · 정렬 회귀 | 없음 — 96 / 118 · 이유 시작점 185.7 · 거리 열 · › 제자리 |
| 켜진 칩 면이 종이와 어울리나 · 켜짐/꺼짐 구분 | 어울린다(태그 · 영수증 추가 면 · 안내 상자와 같은 계열) · 구분은 체크 + 면 + 선으로 유지 |
| brand.css 원시값 추가 회귀 | 없음 — `--op-paper-strong` 사용처는 이유 칩 켜짐 한 곳(Grep) · place-detail · home 캡처 변화 없음 |
| PlaceRow 숨김 판정 변경 회귀 | 없음 — 이유 없는 줄(평가만 · 평가 없음) 그대로 · nearby.loading 뼈대 그대로 |
| visit-detail.rated(이유 0개) | 꺼진 칩만 · 체크 · 면 없음 — 2라운드와 같음 |
| 16-2 예시 숫자 | 실측과 같음(390 표 745 · 바 763 / 360 677.8 · 719) — notes 만 |

## 2라운드 — 특히 본 것

| 물음 | 판단 |
|---|---|
| 켜짐/꺼짐이 한눈에 갈리나 | 갈린다 — 체크 + 회색 면 + 진한 선 셋이 겹침. 꺼진 칩은 선만 |
| 평가 칩보다 약한 위계인가 | 그렇다 — 평가 칩(48 · 먹 면 · 흰 글자) > 켜진 이유 칩(32 · 회색 면 · 먹 글자) |
| 차가운 회색 면이 종이 위에서 어색한가 (의견) | 조금 어색하다 — 화면에서 유일한 파란 기 회색이라 「시스템 기본 칩」처럼 보인다. 쓰는 데 지장은 없어 Polish(rv-r3-08)로 사용자 판단에 넘김 |
| 규칙 문서 ↔ 구현 (02 · 03) | 맞음 — x8 · 메뉴 표 밀림 허용 모두 16-2 · visual-spec 에 적힘 |
| nearby 말줄임 앞 틈 (04) | 390 에서 보임. 360 은 이유가 숨어 볼 수 없음(rv-r3-07) |
| 「또 가고픔」 (05) | content.json 반영 · 캡처에 보이는 줄 없음 |
| 같은 방문 이유 일치 (06) | 일치 |
| 회귀 — PlaceRow 줄 높이 · 정렬 | 줄 높이 96 / 두 줄 이름 118 · 셋째 줄 24 · 거리 열 · › 그대로. **이유 숨김 회귀 있음(rv-r3-07)** |
| 회귀 — rated(이유 0개) 꺼진 칩 | 체크 슬롯 폭 0 · 불투명도 0 · 칩 폭 94 / 126.9 / 117.8 로 1라운드와 같음 · 글자 좌우 대칭 |
| 회귀 — 예시 데이터 | v1 이유 변경이 다른 화면과 모순 없음(홈 · 검색 · 지도 · 식당 상세는 평가 · 이유를 안 보임) |
| 규칙이 받아들인 변화 | 390 에서 칩을 켜면 폭 +20 으로 뒤 칩이 줄을 옮겨 2줄 → 3줄 · 메뉴가 48 내려감 — 16-2 가 허용(최대 3줄) |

## 이번에 판정하지 않은 것

- 움직임(16-4 체크 슬롯 d3 · 나타남 · 사라짐)과 평가별 기억(16-7 ⓗ) — 정지 캡처로 볼 수 없다.
- 이유 칩 눌림 영역 44 · 켜짐 선 대비 — measure 가 `::after` · 선 색을 재지 않는다.

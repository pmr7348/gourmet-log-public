# E 묶음 — 작은 지적 정리 계획

- 작성: 2026-11-24 · 코디네이터 · 상태: **진행 중** (사용자 「너의 제안대로 진행」 2026-11-24 — D 묶음 배포 뒤 다음은 작은 지적 정리)
- 바탕: `design/05-review/review.json`(map-d 2회차 PASS)의 열린 Minor 21건
- 💰 비용 없음

## 이번에 고치는 것 (19건)

| 묶음 | 지적 | 담당 |
|---|---|---|
| 첫 그림 · 뼈대 | rv-r2-03 첫 로딩 뼈대 300ms · rv-r2-20 검색 뼈대 모양 · rv-r2-57 움직임 줄이기 뼈대 면 | prototype-builder |
| 전환 · 움직임 | rv-r2-21 검색 들어가기 · rv-r2-22 전환 시작 시점 · rv-r2-23 덩어리 교체 · 하단 바 높이 · rv-r2-29 검색 상단 바 제자리 · rv-r2-30 눌림 d1 · rv-r2-62 소개 쪽 넘김 d5(규칙 그대로 · 구현을 맞춤) | prototype-builder (rv-r2-29 규칙 한 줄은 rules-builder) |
| 진행 표시 | rv-r2-31 장 수 · 건수 함께 올림 · rv-r2-60 「-1%」 | prototype-builder |
| 배치 · 누름 | rv-r2-28 토스트가 합계 줄 가림 · rv-r2-59 동의 문장 링크 누름 높이 · md-09 「자주 간 곳」 간격 | prototype-builder |
| 글 | rv-r2-61 줄바꿈 묶음 · md-08 위치 고르기 길 이름 통일 · md-10 시각 칸 안내 잘림 | ux-writer · rules-builder · prototype-builder |
| 그림 | rv-r2-39 상태 그림(지도 오류 · 빈 지도 · 세 상태 같은 그림) · md-11 원인 모름 갈래에 신호 물결 없는 그림 | rules-builder(14절 한 줄) · prototype-builder(2D 그림 — 소스 제작 방침: 2D = Claude) |
| 예시 데이터 | rv-r2-40 상태 사이 데이터 맞춤 | prototype-builder |

## 넘기는 것

- ab-03 영수증 안내 ↔ 처리방침 6절 — OCR 연결 묶음에서(사용자 결정 2026-11-22)

## 순서

1. rules-builder: rv-r2-29 · md-10 칸 폭 · md-11 · rv-r2-39 그림 규칙 → ux-writer: md-08 · md-10 · rv-r2-61(문구 쪽) → 👤 `/approve G3`
2. prototype-builder: 나머지 전부 + 캡처
3. ux-auditor `/audit final` → 👤 `/approve G5` → 깃허브 · 배포(허락)
- polish-e 1회차 PASS (2026-11-25T00:18:57+09:00) · 이월 20건 해소 · 새 Minor pe-01~04(다음 정리로) · @mobile 캡처 3장 로딩 중 모습(다시 찍기 권장).
- 배포 완료 2026-11-25 00:2x (커밋 8165f65). 다음 정리로 넘긴 것: pe-01~04 · @mobile 캡처 3장 다시 찍기 · ab-03(OCR 때).

## E-2 라운드 (2026-11-25, 사용자 「남은 지적 진행」 · OCR 요금은 사용자가 확인 중)

- 대상: pe-01(로그인 동의 문장 링크 줄 간격) · pe-02(6-6 뼈대 없을 때 페이드 — 코디네이터 결정: 규칙을 지금 구현(처음 받는 본문 d3)에 맞춘다, 코드 위험이 더 작음) · pe-03(토스트 아래 틈에 다음 구역 머리가 비침) · pe-04(빈 지도 핀이 공중에 떠 보이게) · @mobile 캡처 3장(nearby--default · nearby--no-places · login--migrate-error) 다시 찍기.
- 순서: rules-builder(pe-01 짜임 · pe-02 6-6) → 👤 G3 → prototype-builder → ux-auditor → 👤 G5 → 배포(허락).
- G5 승인 2026-11-25T09:37:51+09:00 (polish-e 3회차 PASS). 이월: pe-06(규칙 문장) · ab-03(OCR 때).

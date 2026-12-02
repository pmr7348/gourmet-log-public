# 작은 지적 정리 G 묶음 — 계획

시작: 2026-12-02 · 사용자 「너의 제안대로 디테일하고 계획적으로 진행해줘」 · 기한: 처리방침 공지 기간 안(12-09 전) 배포

## 범위 (모두 Minor · design/05-review/review.json open)
| id | 담당 | 내용 |
|---|---|---|
| pn-10 | ux-writer | 처리방침 요약 끝 안내 360 시행 전 3줄 → request-before 「그 처리방침은 문의처로 요청하면 보내 드려요」(2줄 · 상자 217) |
| pn-11 | ux-writer (안 되면 prototype-builder) | item-3 「먹었지 서버」 줄바꿈 없이 묶기 (U+00A0 · lint 에 걸리면 코드 nowrap) |
| pn-12 | ux-writer | 영수증 고지 넷째 문장 「남기지」→「저장하지」 (요약과 같은 동사 · 고지 4줄 · 상자 100 유지 확인) |
| f5-05 | ux-writer | 방문 고르기 시트 제목 visit-picker-title-manual 360 한 줄 |
| pn-13 | rules-builder | 21-6 ④ 괄호 — 문구를 옮겨 적지 않고 키만 가리키게 |
| pe-06 | rules-builder → prototype-builder | 로그인 시트 동의 문장 두 링크 누름 칸(x12) · 시트 바닥 여백 |
| f5-06 | prototype-builder | 영수증 줄 고치기 입력 칸 오류·초점 선 굵기를 방문 상세 TextField 와 맞춤 |

구조(G2) 변경 없음 — screens.json · flows.md 그대로.

## 순서
/write-copy · /rules (동시 · 범위 밖 키 금지) → 코디네이터가 「바뀐 파일」 키를 범위와 대조 → 👤 G3 → /build (pe-06 · f5-06 · pn-11 확인 · 고지 4줄 재측정) → /audit final (시각 디테일 엄격) → 👤 G5 → 👤 배포 허락 → 깃허브 푸시 전 보안 점검

## 지난 묶음에서 배운 것 (적용)
- 문구 담당은 범위 안 키만 — G3 기록 전에 「바뀐 파일」 키 목록을 이 표와 대조한다.
- 검수 제안 문구는 길이(360 · 390 줄 수)를 같이 본다.
- 시행일 12-09 와 공지 시작일은 바꾸지 않는다(띠는 12-02 부터 이미 서 있음).

## 1라운드 결과 (2026-12-02)
대상 7건 해소 · G5 18:30:13 · Vercel 18:30:19 · 커밋 0a83e7a.

## 2라운드 (사용자 「지금 배포 → 3건은 바로 다음」)
| id | 담당 | 내용 |
|---|---|---|
| pg-01 | rules-builder → prototype-builder | SEED stroke-neutral-weak 가 차가운 회색 rgb(220,222,227) 그대로 — 4-1 재배선 표에 `--seed-color-stroke-neutral-weak → --op-line` (종이 톤). TextField · Checkbox 등 앱 전체 영향 → 넓은 회귀 점검 |
| pg-02 | prototype-builder | 영수증 고치는 줄 수량·단가 칸 모서리 r2 → r3 (규칙 5절) |
| pg-03 | rules-builder | 규칙 글 3곳 실제 값과 맞춤(13-11 d2 · pe-06 error 시트 265 · 20-6 TextField 52/16 vs 영수증 칸 48/9) |

- 사용자 결정 (2026-12-02 · pg-01): 입력 칸 · 체크박스 평상시 테두리만 op-ink-subtle(종이 위 3.59:1 · 약한 면 3.24:1)로. 카드 · 구분선은 op-line 그대로. stroke-neutral-weak 재배선은 이 결정에 맞춰 정한다.

## 완료 (2026-12-02)
1라운드 배포 18:30 · 2라운드 배포 19:11 (입력 칸·체크박스 선 3.59:1 · 모서리) · 규칙 글 정정 G3 19:23. 다음 후보: stroke-neutral-contrast → op-ink 재배선.

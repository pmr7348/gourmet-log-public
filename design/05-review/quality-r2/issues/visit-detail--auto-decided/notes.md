# visit-detail--auto-decided — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (visit-detail--auto-decided)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `visit-detail--auto-decided@mobile.png` · `visit-detail--auto-decided@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `visit-detail--auto-decided@mobile--marked.png` · `visit-detail--auto-decided@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-038 | rv-q101 | visit-detail.auto-decided | 360 | responsive | Minor | ui-detail:G | 360 에서 「사진 찍은 곳에서 가장 / 가까운 식당으로 정했어요」 — 「가장 가까운」 이 한 구인데 그 가운데서 꺾인다(설명 높이 38 · 폭 298, 측정 V4C-rvq13--visit-detail--auto-decided@mobile-min). 3라운드 캡처(design/04-build/evidence/V3B-rvq12--visit-detail--auto-decided@mobile-min--audit.png)에도 같은 꺾임이 있어 이번 ::after 변경이 만든 회귀는 아님. 390 은 한 줄 | 문구는 그대로 두고 「가장 가까운 식당으로」를 nowrap 덩어리로 묶거나, 첫 줄을 「사진 찍은 곳에서」 로 끊는다 | prototype-builder | 없음 | 보임 — 360 「사진 찍은 곳에서 가장 / 가까운 식당으로 정했어요」 구 가운데 꺾임 그대로 (박스: V4C-rvq13 측정 설명 자리). 390 은 한 줄 |
| R2C-001 | rv-q12 | visit-detail.unmatched (본 행: visit-detail--unmatched — 이 화면도 같은 이슈) | 360 | responsive | Minor | ui-detail:G · usability:이해가능성 | text-wrap balance 공통 처리가 여러 자리에서 화면에 먹지 않아 구 가운데 꺾임 · 고아 줄이 남는다: scan.default 단계 2 「한 / 방문」(390·360, 측정 design/05-review/quality-r1/verify/evidence/VA-010--scan--default@mobile--audit.json) · onboarding.page-3 360 「보지는 / 않아요」(Q-051 남음) · receipt.default 외부 전송 고지 「보내요」 홀로(Q-029 not-fixed) · settings.default 저장 안내 「브라우저 / 데이터」 · settings.default.export-toast 파일 이름 하이픈 꺾임 · place-detail.share-fallback 390 「이미지로 / 저장」 · nearby.no-places 「2건 / 있어요」 · visit-detail.auto-decided 360 「정했어요」 홀로 · 버튼 좌우 여백 거의 0 · visit-detail.unmatched 360 「올린 / 시각」 · register-confirm.find-place-empty 360 「식당을 / 정하지」. Polish 2건(onboarding.permission-denied 390 · login.migrate)도 같은 원인 ‖ r1 마지막 판정(partial): A·C·D 자리 fixed. B partial: visit-detail.unmatched 계열 360 「…없어 올린 / 시각으로 적었어요」 구 가운데 꺾임(글 칸 326 · 높이 36, 측정 V3B-rvq12--visit-detail--unmatched@mobile-min) · auto-decided 360 「다른 식당으로 바꾸기」 라벨이 폭 145 버튼을 거의 꽉 채움. 공통 처리가 새로 만든 꺾임은 rv-q84 · rv-q93 · rv-q95 · rv-q96 로 따로 올림 | Callout.Description · Text 등 SEED 부품 안 글에 balance/pretty 가 실제로 걸리게 선택자를 고치고, 두 문장 상자는 문장마다 한 줄. 파일 이름에는 줄바꿈 금지. 360 auto-decided 버튼은 세로로 쌓거나 라벨 줄임 | prototype-builder | 없음 | 보임 — 360 「사진에 찍은 시각이 없어 올린 / 시각으로 적었어요」 구 가운데 꺾임 그대로(박스: V3B-rvq12 측정 자리). auto-decided 360 「다른 식당으로 바꾸기」 라벨이 폭 145 버튼을 거의 꽉 채움 그대로(박스: V4C-rvq13 측정 change-button). 390 은 두 자리 모두 한 줄 |
<!-- carry:end -->

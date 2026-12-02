# flow--demo — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (flow--demo)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 캡처: design/04-build/flow-strips-r2/demo/ (현재 코드로 찍은 흐름 · 1배) · 복사한 단계: #1, #2 (390 · 360)
- 표시본: `strip--marked.png` (390 단계를 이어 붙임 · 빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-036 | rv-q99 | flow.demo | both | visual | Minor | usability:행동유도성 · ui-detail:L | 흐름 demo #2(/home?state=demo-edited&demo=1)에서 예시 끝내기 확인 창이 떴는데 예시 띠만 딤 밖에 원래 밝기로 남는다 — 13-14 ① 쌓임 순서(예시 띠 1 < 확인 창 · 딤 2)와 다르고 띠 버튼이 눌러도 되는 것처럼 보인다. 1라운드 흐름에선 띠도 어두웠으므로 상단 묶음 변경의 회귀로 보이나, 같은 겹침의 상태 캡처(home--demo-edited--demo-exit-confirm@mobile.png)는 띠가 어둡게 찍혀 진입 차이일 수 있고, 그 창은 띠 자신이 연 창이라 과업 영향이 작아 Minor | 예시 띠가 어느 틀에 있든 확인 창 · 시트 딤 아래에 들게 쌓임 순서를 맞추고, 흐름 주소로 다시 확인 | prototype-builder | 없음 | 보임 — 흐름 demo #2 예시 끝내기 확인 창이 떴는데 맨 위 예시 띠만 딤 밖에 밝게 남음 그대로 |
<!-- carry:end -->

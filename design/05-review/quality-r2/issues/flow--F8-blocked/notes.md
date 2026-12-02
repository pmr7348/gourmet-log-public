# flow--F8-blocked — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (flow--F8-blocked)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 캡처: design/04-build/flow-strips-r2/F8-blocked/ (현재 코드로 찍은 흐름 · 1배) · 복사한 단계: #1, #2, #3, #4 (390 · 360)
- 표시본: `strip--marked.png` (390 단계를 이어 붙임 · 빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-020 | rv-q83 | flow.F8-blocked | both | writing | Minor | writing:원칙8 · usability:일반화 가능성 · usability:정확성 | 같은 내보내기인데 토스트가 둘이다 — 저장 불가 「지금 내보내기」 뒤는 「기록을 내보냈어요」, 설정 「기록 내보내기」 뒤는 「내려받기 폴더에 저장했어요 (gourmet-log-export.json)」. 코드(src/ui/BlockedBanner.tsx:16)는 design-rules 13-5 대로 common.toast.exported 에 file 을 넘기지만, content.json common 아래에 같은 경로가 둘(평평한 키 "toast.exported" 「기록을 내보냈어요」 929줄 · 중첩 toast.exported 「내려받기 폴더에 저장했어요 ({file})」 948줄) 있어 평평한 옛 값이 잡힌다 — ux-auditor 가 content.json 에서 두 줄 확인. 기록이 사라질 수 있는 화면에서 파일 위치 · 이름을 말하지 않는다. 확정 규칙 문장과 화면이 어긋나지만 원인이 문구 파일 키 충돌이고 과업(내려받기)은 끝나 Minor. 증거: design/05-review/quality-r1/verify-r3/evidence/V3A-export-toast--home-error@mobile.png · flow-strips-r2/F8-blocked #2 · #4 ↔ F9 #3 | content.json 의 평평한 "toast.exported" 를 지우고 중첩 하나만 남긴다(ux-writer). 저장 불가 두 화면의 토스트가 설정과 같은 「내려받기 폴더에 저장했어요 ({file})」 인지 prototype-builder 가 다시 캡처로 확인 | ux-writer → prototype-builder | design/03-rules/content.json | 보임 — F8-blocked #2 · #4 「지금 내보내기」 뒤 토스트가 「기록을 내보냈어요」 그대로. content.json 929줄 평평한 "toast.exported" 와 948줄 중첩 exported 가 둘 다 남아 있음(ux-auditor 확인) |
<!-- carry:end -->

# register-confirm--find-place — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (register-confirm--find-place)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `register-confirm--find-place@mobile.png` · `register-confirm--find-place@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `register-confirm--find-place@mobile--marked.png` · `register-confirm--find-place@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-032 | rv-q95 | register-confirm.find-place | both | responsive | Minor | ui-detail:G · usability:이해가능성 | 「…나가면 식당을 / 정하지 못한 방문으로 남아요」 — 명사구 「식당을 정하지 못한 방문」이 갈리고 두 줄 모두 칸 폭의 약 6할만 쓴다. 측정: design/04-build/evidence/rv-q62--register-confirm--find-place-empty@mobile(-min)--audit.json (find-place-leave-note 높이 36 · 폭 356/326) | 조건절 끝에서 꺾이도록 묶거나 한 줄에 들어가게 줄인다 | prototype-builder · ux-writer | 없음 | 보임 — 「정하지 않고 등록을 나가면 식당을 / 정하지 못한 방문으로 남아요」 명사구 갈림 그대로 (두 크기 · find-place-empty 도 같은 문장, rv-q62 측정 자리) |
<!-- carry:end -->

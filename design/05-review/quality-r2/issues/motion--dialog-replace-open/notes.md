# motion--dialog-replace-open

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/dialog-replace-open/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-012 · Minor · 체계
- 대상: dialog-replace-open, dialog-delete-open, sheet-more-open, toast-show · 크기 both
- 근거: usability:일반화 가능성
- 현상: 지금 걸린 시간이 SEED 부품마다 따로 정해져 있고 앱 규칙이 없다: 시트 열림 300 · 닫힘 200(어둠 같은 시간), 확인 창 열림 200 인데 어둠은 100(99ms 에 어둠이 먼저 다 깔리고 창은 132ms 까지 커짐), 닫힘 100, 토스트 나타남 150 · 사라짐 100, 스낵바 영역 이동 200. 닫힘이 열림보다 빠른 원칙은 지켜진다. 다만 design-rules.md 는 「SEED 기본 그대로」와 「토스트 d4」 두 기준이 섞여 있고, 화면 전환 · 로딩 교체 · 같은 화면 상태 변경에는 기준이 없다.
- 제안: [체계] 모션 체계 표 하나로 묶는다 — 시간 단계: 눌림/색 100 · 작은 요소(토스트 · 상태 페이드) 150 · 창/닫힘 200 · 화면 전환/시트 열림 250~300. 이징: 들어옴 enter(감속) · 나감 exit(가속) · 제자리 변화 standard. 방향: 깊어지면 오른쪽에서, 돌아가면 오른쪽으로, 겹침 화면은 아래에서. SEED 부품은 기본값을 그대로 쓰고 표에 「SEED 값」으로 적는다. reduced: 이동 · 크기 변화 끔, 150ms 이하 페이드만 허용.
- 담당: rules-builder · 설계 파일: design-rules.md (모션 절), visual-spec.json (모션 토큰)

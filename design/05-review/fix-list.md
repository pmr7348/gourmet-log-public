해결됨 — 라운드 qs 3 PASS (qs-04)
해결됨 — 라운드 qs 2 PASS

# fix-list · 라운드 qs 1 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | qs-01 | home.scrolled-down | Major | 바가 숨으면 바 자리(81)가 빈 바탕으로 남고 목록이 본문 아랫선(763 / 719)에서 잘림 — 28-3 · 13-14 ⑥ 보강: home 목록 상태는 본문이 프레임 아래끝까지 차고 바가 그 위에 겹쳐 서게(목록 끝 여백 = 바 높이 + x5 를 본문 안에) → prototype-builder 반영 · scrolled-down 두 폭 재캡처 · 맨 끝 카드 ↔ 바 윗면 24 · scrollHeight 변화 0 측정 | rules-builder → prototype-builder | ui-detail:M · law:선택적 주의 · usability:일관성 |
| 2 | qs-02 | home.scrolled-down | Minor | 28-3 「숨은 모양」 값에 윗경계 그라데이션 높이 x5 를 더하는 한 줄 보강(구현 app.css 499 는 그대로) | rules-builder | usability:일관성 · ui-detail:M |
| 3 | qs-03 | home.scrolled-down | Minor | 28-3 구현 메모(sticky 면 자식에 transform)를 실제 구조에 맞춰 정리 — qs-01 반영 뒤 구조 기준 | rules-builder | usability:일관성 · llm-inferred |

- 범위 밖 open Minor(qb-02 · qb-03 · qb-04 · qb-05)는 review.json 에만 둔다.
- 설계 파일(design-rules 28절) 변경 — 라운드 끝 재승인 한 번.

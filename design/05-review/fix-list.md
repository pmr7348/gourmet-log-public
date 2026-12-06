해결됨 — 라운드 qa-c 5 PASS (qc-19 해소 · 남은 open Minor qd-05 · qc-20 은 review.json)
해결됨 — 라운드 qa-c 3 PASS (qc-15 · qc-16 해소 · 남은 open Minor qd-05 · qc-17 · qc-18 은 review.json)
해결됨 — 라운드 qa-c 2 PASS (qc-01 · qc-02 · qc-03 해소 · 남은 open Minor qd-05 · qc-15 · qc-16 은 review.json)

# fix-list · 라운드 qa-c 1 (최대 3라운드)
- 대상: QA 2026-12-05 묶음 C + 작은 정리 L 1회차 · 코드 해시 sha256:efd13cf5440f51032c10daba5e57657f83c7838319a5284c53175c9dec56867d · 검수일 2026-12-06
- 이번 라운드 해소: qd-01 · qd-02 · qd-03 · qd-04 · qd-06. 남은 open 은 review.json 에 있다(Major 1 · Minor 14 — 아래 3건 밖의 Minor 는 다음 라운드로 넘긴다).
- 앞 트랙(qa-ov) 해결 기록은 history/fix-list-qa-ov-resolved.md 로 옮겼다.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | qc-01 | scan.done-first-saved-revisit (· done · done-expanded, 390 · 360) | Major | 카드 날짜가 월 · 일만 보여 「을지면옥 3월 5일 2번째」 아래 「을지면옥 11월 12일」(2025년, 첫 방문)이 모순처럼 읽힌다. rules-builder 가 26-2 날짜 행에 「올해가 아닌 방문은 연도까지(이미 있는 common.format.date-full)」를 정하고 360 글 열 ≈ 204 에 한 줄로 드는지 확인 → prototype-builder 가 FoundVisitCard 날짜를 그 규칙대로 바꾸고 두 폭 캡처 · measure | rules-builder → prototype-builder | usability:정확성 · ui-detail:I · writing:원칙8 |
| 2 | qc-03 | scan.done (「11건 모두 보기」 누른 뒤) | Minor | 26-3 이 정한 펼침 알림(aria-live polite)이 키가 없어 빠졌다. ux-writer 가 「{n}건을 모두 펼쳤어요」 취지의 키를 만들고 → prototype-builder 가 펼칠 때 한 번만 알린다(done-expanded 주소로 열 때는 알리지 않음) | ux-writer → prototype-builder | usability:변화제시성 · usability:반응성 |
| 3 | qc-02 | map.loading (390 · 360) | Minor | 도는 표시 상자(159~231 / 144~216)가 세로 큰 길(227.8~239.8 / 209.8~221.8)을 3.2 / 6.2 파고들어 흰 길에 둥근 홈이 보인다. rules-builder 가 26-10 에 「상자와 큰 길 겹침 0(사이 ≥ x4)」을 더하고 길 자리 값(예: 0.6 → 0.66)을 준다 → prototype-builder 는 값만 바꾸고 qc-a01 과 같은 선택자로 다시 잰다 | rules-builder → prototype-builder | ui-detail:M · law:프래그난츠 법칙 |

해결됨 — 라운드 qa-ov 3 PASS (qo-06 해소 · 남은 open 은 Minor qo-07 하나 — review.json)

# fix-list · 라운드 qa-ov 2 (최대 3라운드)
- 대상: qa-ov 「온보딩 시각 리듬」 2회차 · 코드 해시 sha256:db25322eb0e491af5b44ff940c32eba5a8e4cfb5f40879120e970c1255bf127d · 검수일 2026-12-06
- 이번 라운드 해소: qo-01 · qo-02 · qo-04 · 의도된 결과로 닫음(design-rules 24-9): qo-03 · qo-05. 남은 open 은 아래 한 건뿐이다.
- 앞 트랙(qa-ag) 해결 기록은 history/fix-list-qa-ag-resolved.md 로 옮겼다.

| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | qo-06 | onboarding.default (390 · 360) | Major | 1쪽 본문 둘째 문장이 「같은 식당에 다시 가면 사진의」 / 「도장 숫자가 하나씩 늘어요」로 나뉘어 「사진의 도장 숫자」가 줄 끝에서 끊긴다. design-rules 24-1 은 이 문장을 「같은 식당에 다시 가면」 / 「사진의 도장 숫자가 하나씩 늘어요」로 정했고, 24-5 는 「-면」 뒤를 덩어리 경계로 삼고 구 가운데 꺾임을 금지한다. src/ui/Copy.tsx `TwoLines` 가 문장 안에 24-5 덩어리 경계(쉼표 뒤 · 「-면」 뒤)가 있으면 그 경계 중에서만 고르고, 없을 때만 낱말 경계 균형으로 나누게 한다(문구 · 키는 그대로). 그 뒤 onboarding.default 두 폭을 다시 캡처하고 measure 로 넷째 줄 글이 「사진의 도장 숫자가 하나씩 늘어요」인지 · 네 줄이 그대로인지 · 360 폭 326 안에 한 줄로 들어가는지 확인한다. `TwoLines` 를 쓰는 2쪽 intro-body 도 두 폭 캡처로 확인한다 | prototype-builder | ui-detail:G · usability:이해가능성 |

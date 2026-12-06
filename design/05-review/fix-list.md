해결됨 — 라운드 qa-b 2 PASS (qb-01 resolved · 남은 open Minor qb-02 · qb-03 · qb-04 · qb-05 는 review.json)
# fix-list · 라운드 qa-b 1 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | qb-01 | home.loading | Major | loading 뼈대(SkeletonHomeHead)의 옛 안내 상자 · 위아래 선 근처 줄을 없애 띠 칸 0(27-3 · 27-6 ⓘ) · 뼈대 첫 월 머리를 띠 없음 상태의 실제 자리에 맞추고 두 폭 측정 | prototype-builder | usability:일관성 · usability:예측가능성 · law:도허티 임계 |
| 2 | qb-02 | home.default | Minor | 식당 미정 띠 읽기 이름을 보이는 글과 같게(또는 다르게 둘 이유를 프로젝트 규칙에 적기) | ux-writer | usability:일관성 · writing:원칙6 |
| 3 | qb-03 | home.empty | Minor | seed-map 에 머리 세 버튼의 testid 위치(감싸개 span)를 적기 · 선택: span 의 aria-disabled 빼기 | rules-builder | usability:일관성 · llm-inferred |

남은 open: qb-04(Minor · 27-1 「옛 그대로」 문구 정리 · rules-builder)는 review.json 에 둔다.

해결됨 — 라운드 scan-leave 2 PASS (sl-r1-01 해소 · Minor sl-r1-02 · sl-r1-03 · sl-r2-01 은 다음 업데이트로)
# fix-list · 라운드 scan-leave 1 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | sl-r1-01 | visit-detail.unmatched | Major | 식당이 없는 방문에는 「가장 가까운 식당으로 정했어요 · 맞아요 · 다른 식당으로 바꾸기」 상자를 보이지 않는다 (이미 저장된 방문 포함) | prototype-builder | pyramid-2 · usability:정확성 · ui-detail:I |
| 2 | sl-r1-02 | scan.loading | Minor | 식당 조회가 길 때 78% 에서 멈춰 보이지 않게 한다 (판정을 막지 않음) | prototype-builder | usability:반응성 |

해결됨 — 라운드 release-120 1 PASS (새 지적 0 · sr-r1-01 은 다음 업데이트로 넘김)
해결됨 — 라운드 scroll-restore 1 PASS (gx-05 · gx-06 해소 · 새 Minor sr-r1-01 은 review.json 에만)
해결됨 — 라운드 policy-photo-access 2 PASS (pa-r1-01 ~ 05 해소 · 열린 지적 0)
해결됨 — 라운드 policy-photo-access 1 PASS (fr-r5-01 · 02 해소 · 새 Minor pa-r1-01 ~ 05 는 review.json 에만)
해결됨 — 라운드 first-run 5 PASS (fr-r4-01 ~ 05 해소 · 새 Minor fr-r5-01 · 02 는 review.json 에만)
# fix-list · 라운드 first-run 4 (상한 3라운드를 넘김 — 계속할지는 사용자 판단)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | fr-r4-01 | register-confirm.empty-recent | Major | 고른 사진이 없고 방문 번호도 없이 register-confirm 이 열리면 화면을 그리기 전에 홈(기록이 없으면 빈 홈)으로 바꿔 보낸다(이력은 replace). 이와 별도로 앱 전체를 감싸는 오류 화면을 두어 그리다 멈춰도 「기록함으로」가 남게 한다(문구는 ux-writer). first-run.mjs 에 「고른 뒤 새로고침」을 더한다. | prototype-builder | pyramid-2 · usability:오류회복성 · usability:정확성 |
| 2 | fr-r4-02 | onboarding.default | Minor | 2쪽 그림의 낮은 화면 최소 높이를 조금 줄여(종이 위아래 안쪽 여백 한 단계) 세 쪽이 함께 들게 한다. 그래도 안 들면 그림을 뺀 쪽의 글 묶음을 가운데 영역의 세로 가운데에 둔다. 30-1 의 셈도 실제 값으로 고친다. | rules-builder | ui-detail:M · ui-detail:B |
| 3 | fr-r4-03 | register-confirm.empty-recent | Minor | 불러오는 동안의 사진 칸도 같은 맞춤을 거치게 하거나, 맞춤이 끝날 때까지 사진 대신 뼈대를 둔다. | prototype-builder | ui-detail:C · llm-inferred |

남은 open 지적: fr-r4-04 · fr-r4-05 (모두 Minor) — review.json 에만 둔다.

---
해결됨 — 라운드 first-run 3 PASS (fr-r2-01 ~ 06 해소 · 새 Minor fr-r3-01 ~ 05 는 review.json 에만)
해결됨 — 라운드 first-run 2 PASS (fr-r1-01 ~ 12 해소 · 새 Minor fr-r2-01 ~ 06 은 review.json 에만)
# fix-list · 라운드 first-run 1 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | fr-r1-01 | register-confirm.photo-location-off | Major | 버튼 글이 넘치면 낱말 경계에서 두 줄이 되고 높이가 자라게 한다(30-2 「높이는 고정하지 않는다」와 같은 원칙 · 좌우 안쪽 여백 유지). 두 줄이 되면 「위치 읽기 허용하고 / 다시 고르기」. geometry.mjs 에 register-confirm 세 상태의 버튼 글 넘침 확인을 더한다. | prototype-builder | ui-detail:G · usability:이해가능성 · pyramid-3 |
| 2 | fr-r1-03 | scan.done-read-partial | Major | 다시 고른 것 중 못 읽은 사진이 있으면 화면에 알린다: 빠진 사진과 이름이 같으면 retried 로 보아 read-failed-again-note 를 세우고, 새 이름이면 빠진 목록과 빠진 장수에 더한다(순서 숫자가 처음 고른 것과 섞이지 않게 이름만 보이는 편이 안전 — 이름만 쓰는 줄이 필요하면 ux-writer 에게 키 요청). checks/first-run.mjs 에 이 흐름을 더한다. | prototype-builder | usability:오류감지성 · usability:오류회복성 · pyramid-3 |
| 3 | fr-r1-02 | scan.done-read-partial | Major | done-read-partial 에서는 ① 빠진 사진 → 카드 목록 → ② 첫 기록 안내 → ③ 위치 안내 순으로 옮긴다(② ③ 순서 유지). 다른 결과 상태의 순서는 그대로. rules-builder 가 30-11 순서 문장을 F28 에 맞추고 prototype-builder 가 Done.tsx 를 옮긴 뒤 crowded 를 360×800 으로 확인한다. | prototype-builder (30-11 순서 문장은 rules-builder) | usability:변화제시성 · ui-detail:A · prd · pyramid-3 |

남은 open 지적: fr-r1-04 · fr-r1-05 · fr-r1-06 · fr-r1-07 · fr-r1-08 · fr-r1-09 · fr-r1-10 · fr-r1-11 · fr-r1-12 (모두 Minor) — review.json 에만 두고 넘긴다.

---

해결됨 — 라운드 policy-date-1224 1 PASS (새 지적 0 · 열린 지적 0)
해결됨 — 라운드 minor-cleanup-1222 1 PASS (dp-01 · nf-04 해소 · 열린 지적 0)
해결됨 — 라운드 notify-fix 2 PASS (nf-01 · nf-02 · nf-03 해소 · 새 Minor nf-04 와 넘어온 Minor dp-01 은 review.json 에만)
# fix-list · 라운드 notify-fix 1 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | nf-02 | scan.done-all-unmatched (실제 기록 · 로그인 전 첫 정리 + 모두 식당 미정) | Major | 첫 기록 안내 상자의 first-save-note · export-from-note 가 done-all-unmatched → done 으로 넘어가 없는 키 이름이 그대로 보인다(Done.tsx tt 대체 · content 에 두 키는 done-first-saved 계열에만). firstSaved 일 때 두 키를 screens.scan.done-first-saved.* 로 고정해 읽는다(문구 새로 짓지 않음). 이 조합의 도장 개수(제안: 1)는 structure-builder · rules-builder 가 한 줄 정하고, ?state= 로 열 수 있게 해 캡처로 확인 | prototype-builder (도장 · 상태 결정은 structure-builder · rules-builder) | usability:정확성 · pyramid-2 · prd |
| 2 | nf-01 | scan.done-all-unmatched | Major | 설명 줄 「…식당은 비워 뒀어요」를 용어 사전 「식당 미정」에 맞춰 다시 쓴다 — 「비워 두다 · 없이 두다」 말꼴 금지(「식당 없이 둔 방문」과 갈림) · 「식당」 한 번 · 360 에서 「확실히 / 찾지」 같은 꺾임 없게. 모두 미정인 이 상태의 맨 아래 줄은 숫자 없이 줄여도 됨 | ux-writer | writing:원칙6 · prd · usability:이해가능성 |
| 3 | nf-03 | scan.done-all-unmatched (계약) | Minor | seed-map.json done-all-unmatched 의 result-detail 요소 contentKey 를 실제 키(unmatched-explain 또는 nf-01 뒤 새 이름)로 맞춘다 | rules-builder | usability:일반화 가능성 · llm-inferred |

---

해결됨 — 라운드 datepicker-wheel 3 PASS (dp-03 해소 · 열린 Minor dp-01 은 review.json 에만)
# fix-list · 라운드 datepicker-wheel 2 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | dp-03 | visit-detail.editing.date-sheet (editing-no-menu · editing-invalid 같은 시트) | Major | 연·월 휠을 다른 달로 돌렸다가 처음 달로 되돌리면 선택이 중간 달에 남는다 — wheelBase 가 펼친 순간 값에 고정이라서(Editor.tsx 451 · 452 · 476행). 반영할 때마다 `wheelBase.current = w` 로 기준을 옮긴다. dp02-verify.mjs 에 ⑤ 월 1칸 갔다 되돌리기 → 닫기 → 확인 = 8월 19일 · ⑥ 연 1칸 갔다 되돌리기 · ⑦ 되돌린 채 열린 상태로 확인 을 더하고 ①~④ · 회귀 두 건이 그대로인지 확인 | prototype-builder | usability:정확성 · pyramid-2 · prd |

남은 open 지적: dp-01 (Minor · 휠이 열린 동안 머리 라벨이 옛 연·월) — review.json 에만 두고 넘긴다.

---

해결됨 — 라운드 datepicker-wheel 1 PASS (날짜 휠 반영 버그 수정 확인 · 새 Minor dp-01 · dp-02 는 review.json 에만)
해결됨 — 라운드 revisit-notify 5 PASS (rn-r4-01 · rn-r4-02 해소 · 열린 지적 0)
해결됨 — 라운드 revisit-notify 4 PASS (resume-hang 1 회귀 확인 · 새 Minor rn-r4-01 · rn-r4-02 는 review.json 에만)
해결됨 — 라운드 revisit-notify 3 PASS (rn-r2-01 · rn-r2-02 해소 · 열린 지적 0)
해결됨 — 라운드 revisit-notify 2 PASS (rn-r1-01 ~ 13 모두 해소 · 남은 Minor rn-r2-01 · rn-r2-02 는 review.json 에만)

# fix-list · 라운드 revisit-notify 1 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | rn-r1-01 | policy-document.default (같은 길: notification-disclosure.default) | Major | 처리방침 1절 · 2절 · 7절에 앱 알림의 위치 사용(앱을 닫아 둔 동안 기록한 식당 반경 판정 · 휴대폰에서 처리 · 서버로 보내지 않음 · 끄는 법)을 더하고, 7절 「~때만 요청합니다」 목록에 알림을 켤 때를 넣는다. 「기기 안에서만」으로 넓히지 않는다(pc-229). 고지 문장 rn-r1-02(「알림에 쓰는 위치는 먹었지 서버로 보내지 않아요」 꼴)와 같은 날 바꾼다. 처리방침 변경이라 시행일 · 변경 안내 건은 prototype-builder 가 이어서 하고 시행일은 사용자가 정한다 | ux-writer (뒤이어 prototype-builder · 시행일은 사용자 결정) | prd · usability:정확성 · writing:원칙8 · pyramid-2 |
| 2 | rn-r1-04 | revisit-notification.passing (실제 알림 문장 — 재방문 · 근처 모두) | Major | `passing-sentence` 「지난번엔 {menu}를 드셨어요」의 고정 조사 「를」을 없앤다 — 받침 있는 메뉴(비빔밥 · 냉면)에서 「비빔밥를」이 잠금화면에 나간다. 조사가 메뉴 받침에 기대지 않는 문장으로 바꾸거나, 문장을 유지하면 prototype-builder 가 을/를 고르는 자리를 content 로더에 더한다. 받침 있음 · 없음 · 숫자 · 영문 끝 메뉴로 한 번씩 확인 | ux-writer (조사 고르기를 택하면 prototype-builder) | writing:원칙8 · usability:정확성 · prd |
| 3 | rn-r1-03 | settings.app | Major | 앱 설정 권한 「위치」 줄 설명 「근처에서 가본 곳을 찾을 때만 써요」가 앱에서는 사실과 다르다(알림도 위치를 씀). `permission-location-body-app` 을 더하고, 값 꼬리표가 앱에서 「항상 허용」 · 「사용 중에만」을 구분해 말해야 하는지 함께 정한다 | ux-writer | usability:정확성 · writing:원칙8 · pyramid-2 |

남은 open 지적(Minor 10 — rn-r1-02 · rn-r1-05 ~ rn-r1-13)은 review.json 에만 두고 다음 라운드로 넘긴다. rn-r1-02(고지 문장 범위)는 1순위와 같은 날 나가야 하므로 ux-writer 가 함께 고치는 것이 좋다.

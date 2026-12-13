해결됨 — 라운드 policy-2026-12-21 2 PASS
해결됨 — 라운드 policy-2026-12-21 1 PASS
해결됨 — 라운드 minor-cleanup 1 PASS
해결됨 — 라운드 release-prep 1 PASS
해결됨 — 라운드 app-copy 3 PASS

# fix-list · 라운드 app-copy 2 (최대 3라운드)
| 순위 | 지적 id | 화면.상태 | 심각도 | 고칠 것 | 담당 | 근거 태그 |
|---|---|---|---|---|---|---|
| 1 | ac-13 | place-detail.share-fallback (같은 길: place-detail.default.share-card 「공유하기」 · 「이미지로 저장」) | Major | 앱에서는 시트의 「공유하기」가 대체 화면을 거치지 않고 바로 공유 창(saveBlob)으로 가게 한다 — 앱의 「이미지로 저장」은 이제 공유 창을 열어 「이 앱에서는 바로 보낼 수 없어요」 안내 · 「저장」 버튼 이름과 어긋난다. 대체 화면을 앱에 남긴다면 ux-writer 가 fallback-note-app · save-image · nav-title · share-save-image 앱 값을 정한다. 기기에서 누른 순서를 build-log 에 적는다 | prototype-builder (뒤이어 ux-writer) | usability:정확성 · writing:원칙8 · pyramid-2 |
| 2 | ac-14 | home.error.export-now-toast (같은 길: settings.default 내보내기 · visit-detail.save-blocked · place-detail 이미지) | Minor | 앱 토스트 「고른 곳으로 보냈어요」가 받는 앱에서 취소해도 뜬다 — 확정할 수 있는 만큼만(예: 「고른 앱으로 넘겼어요. 그 앱에서 저장을 마쳐 주세요 ({file})」) 말하고 360 토스트 두 줄 안인지 확인 | ux-writer | usability:정확성 · writing:원칙8 |
| 3 | ac-15 | place-detail.default.share-card (그림 파일) | Minor | 공유 카드 그림을 화면 카드와 맞춘다 — 웹 그림 숫자가 명조꼴로 섞이는 글꼴 지정 · 도장 표시 빠짐 · 「1 번」 숫자와 단위 간격. 고친 뒤 웹 · 앱 그림을 evidence/share-card/ 에 다시 남긴다 | prototype-builder | usability:일관성 · ui-detail:A |

남은 open 지적(ac-08 · ac-16 · qb-02 ~ qb-05)은 review.json 에만 두고 다음 라운드로 넘긴다.

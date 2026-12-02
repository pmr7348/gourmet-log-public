# quality-r1 문구 변경 기록 (ux-writer)

기준: design/05-review/quality-r1/issues.json 뿌리 이슈 중 decision=fix 이고 owner 에 ux-writer 가 있거나 designFiles 에 content.json 이 있는 것 + design/03-rules/quality-r1-changes.md · design/02-structure/quality-r1-changes.md(precheck 회차 6 포함) + design-rules 13~15절.
바뀐 파일: content.json · design/rules/ux-writing.project.md · 이 파일. 키 이름은 seed-map contentKey 가 정본이다. 설계 파일이 바뀌었으므로 라운드 끝 재승인(G3)이 필요하다.

## 숫자
- 문구 442 → 756개 (처리방침·약관 93개 포함). 새 키 232개 = 새로 만든 222 + 이름을 맞춰 옮긴 10. 기존 키의 값을 바꾼 것 101개. 없앤 키 11개(이름을 옮긴 10 + 행 배지 1).
- 화면×필수 상태: 65/65칸.

## 처리한 Q-id
Q-002 Q-004 Q-005 Q-006 Q-007 Q-009 Q-010 Q-012 Q-015 Q-018 Q-019 Q-020 Q-023 Q-025 Q-028 Q-029 Q-030 Q-031 Q-032 Q-033 Q-034 Q-035 Q-039 Q-041 Q-042 Q-043 Q-048 Q-052 Q-054 Q-055 Q-056 Q-057 Q-058 Q-060 Q-063 Q-064 Q-066 Q-067 Q-069 Q-070 Q-071 Q-073 Q-074 Q-075 Q-078 Q-081 Q-082 Q-083 Q-084 Q-087 Q-088 Q-089 Q-091 (+ pc-44 · pc-45 · pc-46 · pc-51 · pc-53)

문구가 아니라 코드·그래픽·규칙 몫이라 키를 만들지 않은 것: Q-001 · Q-011 · Q-049 · Q-059. Q-003(공유 저장 길)과 Q-046(지도 빈·오류 제목)은 문구 키만 더했다.

## 이슈별 요약
| Q-id | 키 / 문구 요지 |
|---|---|
| Q-002 | receipt.result · result-for-visit: attach-target · visit-picker-title/option/nearest/new · replace-confirm-title/body/add/ok/cancel(선택지 셋: 더하기·바꾸기·취소) · receipt-attached-toast |
| Q-004 | visit-detail.default change-place-menu-item 「식당 바꾸기」 · place-changed-toast 「식당을 바꿨어요」(+ place-decided-toast 「식당을 정했어요」) |
| Q-005 | unmatched 계열 keep-without-place-button/toast, more-sheet·delete-confirm 키, unmatched-kept 제목 「식당 미정」 |
| Q-006 | home.error · save-blocked · common.save-blocked*: 원인 제목 「이 브라우저가 저장을 막고 있어요」 + 할 일 설명 + 링크 「기록 내보내기」 |
| Q-007 | 확인 창 버튼 7자 이내: 취소/지우기 · 계속 고치기/버리고 나가기 · 계속 보기/끝내기 · 취소/계속 지우기 |
| Q-009 · Q-010 | edit-line-delete 「지우기」 · edit-line-add 「메뉴 더하기」 · edit-total-auto-note 「메뉴 합으로 자동 계산돼요」 · total-placeholder(pc-51) · editing-no-menu 키 |
| Q-012 | 정보 구역 줄 6키 · 로그인 약관 링크 · policy-document 처리방침(12조)·이용약관(10조) 초안 |
| Q-015 | revisit-notification.rated: rated-choice · rated-view-record · rated-change |
| Q-018 | find-place: list-title-frequent · current-location-row 「검색어 지우고 사진 찍은 곳 근처 보기」 · 「가장 가까워요」는 위치와 거리가 있을 때만(코드 조건, notes 에 적음) |
| Q-019 | left-unmatched-toast · find-place-empty.leave-note 를 계약(식당을 정하지 못한 방문으로 남김)과 맞춤 |
| Q-020 | 결과 토스트 8종 + common.toast-undo · toast-undone 「되돌렸어요」(pc-44) |
| Q-023 | app-soon 안내 창: 안 되는 일 + 지금 되는 일. common.app-soon.hint.* · body-login. 출시 소식 받기 없음 |
| Q-025 · Q-033 | 빈·오류를 제목 + 본문 두 단으로: register-confirm.empty / no-candidates, receipt.error, map.error, nearby.ask-location |
| Q-028 | login.loading 「{provider} 계정을 확인하고 있어요」 (로딩 뼈대 모양은 코드 몫) |
| Q-029 | 고아 줄이 나던 문장을 줄이거나 다듬음(온보딩·빈 기록함·전체 지우기 최종·권한 거부 제목 등) |
| Q-030 | 같은 말 되풀이 정리: 식당 정하기 앱바 · 읽기 표 머리 「이름」 · 자동 정함 안내 · unmatched-note · 흐림/개수 · 핀 시트 머리 · nearby.no-places |
| Q-031 | 용어집 추가(아래) · 사진/방문/이 식당/기록함으로/모두 지우기/위치 허용하기/공유하기 통일 |
| Q-032 | 영수증 「고르기」 통일 · scan 앱바 「고른 사진 정리」 |
| Q-034 | 확인 창 문구: 어떤 방문인지 · 무엇이 지워지는지 · 물음표 유지 · 예시 끝내기 설명 |
| Q-035 | 건너뛰기 → 나중에 할게요 / 영수증 없이 계속하기, 다음 → 계속 지우기, 다음에 → 위치 없이 자주 간 곳 보기 |
| Q-039 | 검색어를 되짚는 빈 결과 제목 · 넣을 말 안내 |
| Q-041 | settings export-before-delete 5키(링크·성공·실패·다시 시도·설명) |
| Q-042 · Q-056 | scan.done needs-check-line · done-first-saved export-from-note |
| Q-043 | first-saved first-save-title 「첫 방문을 남겼어요」 |
| Q-048 · Q-075 | 공유 대체 화면 이유·제목·금액 곁글 · 카드 라벨 「평가 좋음」 |
| Q-052 | permission-denied open-photo-settings(앱 기준) |
| Q-054 | 옮기지 않아도 기록이 남는다는 설명 · 「이 브라우저에만 두기」 |
| Q-055 | scan.loading scan-progress-label 「사진 n/n장」 |
| Q-057 · Q-058 | 확인 필요 보기 unmatched-clue · 「방문을 눌러 식당을 정해 주세요」 |
| Q-060 | 「3번째 방문」 · 서수 사례 줄 갱신 |
| Q-063 · Q-064 | unmatched time-note + 링크 · receipt-locked-note |
| Q-066 | edit-error-summary · edit-error-text · error-qty 에 수량 명시 |
| Q-067 · Q-069 | row-edit-hint · low-confidence-hint · pick-other 「다른 사진 고르기」 |
| Q-070 · Q-071 · Q-073 | search 최근 검색어 지우기 · 구역 머리 · 식당/방문 개수 나눔 |
| Q-074 | place-detail 메타 줄 · 「지도에서 보기」 |
| Q-078 | 내보내기 토스트에 저장 위치와 파일 이름 |
| Q-081 · Q-088 | 핀 시트 날짜 달 포함 · 거리 숫자 키 + common.format.distance.m/km |
| Q-082 · Q-083 · Q-089 | 지도 empty/error 문구 · 근처 1km 기준 |
| Q-084 · Q-087 · Q-091 | 알림 펼치는 방법 곁글 · 근처 기준 위치 · 권한 거부 안내에서 영수증 말 뺌 |

## 이름을 맞춘 키 (seed-map contentKey 에 맞춰 옮김 — 옛 키는 없앰)
| 옛 키 | 새 키 |
|---|---|
| screens.login.default.soon-note | screens.login.default.login-note |
| screens.home.demo-edited.demo-banner | screens.home.demo-edited.demo-banner-text |
| screens.home.demo-edited.demo-exit-confirm | screens.home.demo-edited.demo-exit-confirm-action |
| screens.home.error.network-retry | screens.home.error.retry-button |
| screens.visit-detail.default · first-saved `.more-edit` | `.edit-menu-item` |
| screens.visit-detail.default · first-saved `.more-delete` | `.delete-menu-item` |
| screens.visit-detail.default · first-saved `.delete-confirm-action` | `.delete-confirm-ok` |

없앤 키 하나 더: screens.home.needs-check.unmatched-badge (design-rules 13-5: 확인 필요 보기에는 행 배지를 달지 않는다).

seed-map 이름과 옛 이름이 둘 다 필요해 같은 값으로 둘 다 남긴 별칭: settings.default 의 service-title↔service-section-title · permission-location↔location-permission-row · location-blocked-help↔location-blocked-note · login-open↔account-row, nearby.default 의 sort-note↔basis-note, login.loading 의 login-loading↔loading-text, common.app-soon 의 scan-all-hint↔hint.scan-all. 코드는 seed-map 이름을 쓰면 되고, 옛 이름 쪽은 다음 라운드에 정리한다.

## seed-map 에 없어 문구 쪽에서 더한 키 (코드가 쓸지 정한다)
home.error.error-banner-body · home.needs-check.unmatched-clue · register-confirm.find-place.list-title-frequent · visit-detail.default.place-decided-toast · visit-detail.first-saved.first-save-title · visit-detail.unmatched(-first-saved) time-note · time-note-link · receipt-locked-note · visit-detail.save-blocked.blocked-banner-body · visit-detail.editing(-no-menu).total-placeholder · editing-no-menu.menu-empty-note · receipt.result 계열 low-confidence-summary · pick-other · search.default.recent-delete · search.results.result-count-place/-menu · place-detail.default.share-save-image · share-card-rating · share-saved-toast · share-fallback.nav-title · map.default.pin-visit-date · map.empty.go-set-place · map.empty/error.screen-title · revisit-notification.rated.rated-choice/-view-record/-change · nearby.default.refresh-location · no-rating · nearby.ask-location.ask-title · nearby.no-places.empty-body-one · common.save-blocked-body · common.save-blocked-export · common.app-soon.body-login · scan.loading.scan-progress-label · map.default.map-label-district-{slug} · map-label-road-{slug}

## 코드가 채우는 자리 표시
{place} {date} {category} {rating} {area} {provider} {file} {version} {state} {query} {terms} {privacy} {distance}(숫자만) {done}/{total} {value}(common.format.distance.*)
- 로그인 terms-note 는 「계속하면 {terms}과 {privacy}에 동의한 것으로 봅니다」로 나뉘었다. 코드가 terms-link · privacy-link 를 밑줄 링크로 끼운다.
- 거리: 화면 키 candidate-distance · place-distance 는 숫자만 두었다. 1000m 미만은 common.format.distance.m, 이상은 .km(소수 한 자리).

## 처리방침 · 이용약관 초안 (Q-012)
- 위치: screens.policy-document.default.* (처리방침 12조) · screens.policy-document.terms.* (이용약관 10조). 키 구조는 doc-title · doc-effective-date · doc-section-N-title/-body/-item-M.
- 상태: 법률 검토 전 초안. 화면에는 초안이라고 쓰지 않았다. 출시 전 법률 검토가 필요하다.
- 처리방침 조항: 수집 항목 / 목적 / 보유 기간과 파기 / 제3자 제공 / 처리 위탁과 국외 이전 / 영수증 사진의 글자 읽기 / 위치 정보 / 브라우저 저장 특성 / 이용자 권리(열람·정정·지우기·내보내기·동의 철회) / 안전성 확보 조치 / 보호책임자·문의처 / 변경.
- 약관 조항: 목적 / 용어의 뜻 / 서비스 내용 / 계정 / 이용자 의무 / 기록의 권리와 책임 / 서비스 변경·중단 / 책임의 한계 / 분쟁 / 약관 변경.
- 자리 표시 목록: [회사명](처리방침 1조 · 약관 1조 · 문의처) · [시행일](두 문서) · [수집하는 이용 기록 항목] · [실제 보관 기간 확인 필요](영수증 이미지) · [국외 이전 내용] · [글자 읽기 업체명] · [서버 운영 업체명] · [현재 위치 저장 여부와 기간] · [안전성 확보 조치 내용: 암호화, 접근 권한 관리 등] · [책임자 이름과 직책] · [문의 이메일 주소] · [회사 주소] · [이전 방침 열람 방법] · [공지 기간](약관 7조)
- 사실 확인이 필요한 문장(notes 에 llm-inferred 로 표시): 음식 사진은 서버로 보내지 않는다 / 방문 기록은 브라우저에만 있고 회사 서버로 보내지 않는다 / 현재 위치는 거리 계산에만 쓴다 / 영수증 이미지는 글자 읽기 후 즉시 파기한다 / 만 14세 미만 동의 / 면책 범위. nearby.ask-location.ask-body 「지금 위치는 거리 계산에만 쓰고 저장하지 않아요」도 같은 확인이 필요하다.
- 개인정보보호법 처리방침 필수 기재 항목 대응: 처리 목적 · 처리·보유 기간 · 처리 항목 · 제3자 제공 · 처리 위탁 · 국외 이전 · 정보주체 권리와 행사 방법 · 안전성 확보 조치 · 보호책임자 · 변경 고지. 자동 수집 장치(쿠키)와 만 14세 미만 아동 조항은 [수집하는 이용 기록 항목] 확정 후 필요 여부를 법률 검토에서 확인한다.

## 용어집 변경 (design/rules/ux-writing.project.md)
- 용어 사전 +7줄: 기록함으로 / 식당 정하기·식당 찾기 / 모두 지우기 / 위치 허용하기 / 공유하기 / 내려받기 폴더 / 식당 미정. 「식당을 아직 정하지 못한 방문」의 쓰지 않는 표기에 「식당을 정하지 않은 방문」 추가.
- 말투 예외 +1줄(처리방침·이용약관 본문 하십시오체, 마침표 규칙).
- 실제 사례: 서수(3번째 방문) · Empty · Error · 저장 불가 · 위험 확인 · 이동 버튼 갱신 + 신규 6줄(Empty 원인 둘 · 확인 창 · 결과 토스트 · 준비중 안내 창 · 숫자·날짜 · 앱 안 말 · 처리방침 초안).
- lint-copy 사전 검사는 부분 문자열 비교라 「보내기」는 금지 표기에 넣지 못했다(「내보내기」와 겹침).

## 새 키 목록 (처리방침·약관 제외, 이름을 옮긴 10 포함)
- `onboarding.page-3` : `intro-visual-alt`
- `onboarding.permission-denied` : `intro-visual-alt` · `open-photo-settings`
- `scan.default` : `soon-badge` · `app-soon-close`
- `scan.loading` : `scan-progress-label` · `scan-illustration-alt`
- `scan.done` : `needs-check-line` · `done-illustration-alt`
- `scan.done-first-saved` : `needs-check-line` · `done-illustration-alt` · `export-from-note`
- `home.needs-check` : `month-header` · `nearby-entry` · `unmatched-clue`
- `home.error` : `error-banner-body` · `error-export-link` · `retry-button`
- `home.demo-edited` : `demo-banner-text` · `demo-exit-confirm-action`
- `register-confirm.default` : `place-set-toast` · `left-unmatched-toast`
- `register-confirm.empty` : `empty-title`
- `register-confirm.find-place` : `list-title-frequent`
- `register-confirm.find-place-empty` : `empty-title`
- `register-confirm.no-candidates` : `nav-title` · `empty-title` · `empty-body` · `search-place`
- `visit-detail.default` : `edit-menu-item` · `delete-menu-item` · `delete-confirm-ok` · `place-name` · `section-title` · `rating-chips` · `menu-name-label` · `more-sheet-title` · `change-place-menu-item` · `delete-done-toast` · `place-changed-toast` · `place-decided-toast`
- `visit-detail.auto-decided` : `place-name` · `menu-name-label`
- `visit-detail.unmatched` : `time-note` · `time-note-link` · `receipt-locked-note` · `keep-without-place-button` · `more-button` · `more-sheet-title` · `edit-menu-item` · `delete-menu-item` · `delete-confirm-title` · `delete-confirm-body` · `delete-confirm-cancel` · `delete-confirm-ok` · `keep-without-place-toast`
- `visit-detail.save-blocked` : `place-name` · `blocked-banner-body` · `blocked-export-link`
- `visit-detail.editing` : `edit-line-delete` · `edit-line-add` · `edit-total-auto-note` · `total-placeholder` · `edit-saved-toast` · `leave-confirm-body`
- `visit-detail.editing-invalid` : `date-label` · `time-label` · `total-label` · `menu-name-label` · `edit-line-delete` · `edit-line-add` · `edit-total-auto-note` · `edit-error-summary` · `edit-error-text`
- `visit-detail.first-saved` : `edit-menu-item` · `delete-menu-item` · `delete-confirm-ok` · `place-name` · `section-title` · `rating-chips` · `menu-name-label` · `more-sheet-title` · `change-place-menu-item` · `first-save-title`
- `visit-detail.unmatched-first-saved` : `time-note` · `time-note-link` · `receipt-locked-note` · `keep-without-place-button` · `more-button` · `more-sheet-title` · `edit-menu-item` · `delete-menu-item` · `delete-confirm-title` · `delete-confirm-body` · `delete-confirm-cancel` · `delete-confirm-ok`
- `visit-detail.unmatched-kept` : `back-button` · `place-name` · `unmatched-note` · `set-place` · `menu-none` · `go-home-done` · `more-button` · `more-sheet-title` · `edit-menu-item` · `delete-menu-item` · `delete-confirm-title` · `delete-confirm-body` · `delete-confirm-cancel` · `delete-confirm-ok`
- `visit-detail.editing-no-menu` : `nav-title` · `date-label` · `time-label` · `menu-name-label` · `menu-empty-note` · `edit-line-add` · `total-label` · `total-placeholder` · `save-edit`
- `receipt.loading` : `loading-illustration-alt`
- `receipt.result` : `low-confidence-summary` · `attach-target` · `pick-other` · `visit-picker-title` · `visit-picker-option` · `visit-picker-nearest` · `visit-picker-new` · `replace-confirm-title` · `replace-confirm-body` · `replace-confirm-add` · `replace-confirm-ok` · `replace-confirm-cancel`
- `receipt.error` : `error-title`
- `receipt.result-for-visit` : `nav-title` · `low-confidence-badge` · `low-confidence-summary` · `attach-receipt` · `attach-target` · `pick-other` · `replace-confirm-title` · `replace-confirm-body` · `replace-confirm-add` · `replace-confirm-ok` · `replace-confirm-cancel` · `receipt-attached-toast`
- `receipt.result-row-edit` : `nav-title` · `low-confidence-badge` · `low-confidence-summary` · `attach-receipt` · `attach-target` · `pick-other` · `row-edit-hint`
- `search.default` : `recent-chip` · `recent-delete` · `recent-clear-all` · `recent-visit-title`
- `search.results` : `result-count-place` · `result-count-menu` · `place-section-title` · `visit-section-title`
- `place-detail.default` : `place-name` · `see-on-map` · `share-save-image` · `share-card-rating` · `share-saved-toast`
- `place-detail.share-fallback` : `nav-title` · `share-no-price` · `share-card-rating` · `share-saved-toast`
- `settings.default` : `section-title` · `service-section-title` · `info-section-title` · `location-permission-row` · `location-permission-status` · `location-blocked-note` · `account-row` · `soon-badge` · `app-soon-close` · `privacy-row` · `terms-row` · `contact-row` · `version-row` · `version-value` · `export-before-delete-note` · `export-before-delete` · `export-before-delete-done` · `export-before-delete-failed` · `export-before-delete-retry` · `delete-all-done-toast`
- `map.default` : `map-label-district` · `map-label-road` · `map-label-district-samcheong` · `map-label-district-bukchon` · `map-label-district-gwanghwamun` · `map-label-district-myeongdong` · `map-label-district-euljiro` · `map-label-road-jongno` · `map-label-road-euljiro` · `map-label-road-sejong` · `map-label-road-cheonggyecheon` · `pin-name-bubble` · `pin-sheet-title` · `pin-visit-date`
- `map.empty` : `screen-title` · `go-set-place`
- `map.error` : `screen-title` · `error-title` · `error-body`
- `revisit-notification.default` : `expand-hint`
- `revisit-notification.rated` : `rated-choice` · `rated-view-record` · `rated-change`
- `nearby.default` : `basis-note` · `refresh-location` · `no-rating`
- `nearby.ask-location` : `ask-title`
- `nearby.no-places` : `empty-body-one`
- `login.default` : `login-note` · `terms-link` · `privacy-link` · `app-soon-close`
- `login.migrate` : `migrate-illustration-alt`
- `login.loading` : `loading-text`
- `common` : `toast-undo` · `toast-undone` · `save-blocked-body` · `save-blocked-export` · `format.distance.m` · `format.distance.km` · `app-soon.body-login` · `app-soon.hint.scan-all` · `app-soon.hint.notification`

## 값을 바꾼 기존 키 (101)
- `onboarding.default` : `intro-body`
- `onboarding.page-2` : `intro-body`
- `onboarding.page-3` : `skip-button`
- `onboarding.permission-denied` : `denied-title` · `denied-note` · `go-home`
- `scan.default` : `nav-title`
- `scan.loading` : `nav-title` · `leave-button`
- `scan.done` : `nav-title` · `go-home`
- `scan.empty` : `nav-title` · `go-home` · `pick-hint`
- `scan.done-first-saved` : `nav-title` · `go-home`
- `home.default` : `photo-unreadable`
- `home.needs-check` : `needs-check-bundle-body`
- `home.empty` : `pick-hint`
- `home.error` : `error-banner`
- `home.demo-edited` : `photo-unreadable` · `demo-exit-title` · `demo-exit-body` · `demo-exit-cancel`
- `register-confirm.default` : `nav-title` · `candidate-distance`
- `register-confirm.loading` : `nav-title`
- `register-confirm.empty` : `nav-title` · `empty-body` · `search-place`
- `register-confirm.find-place` : `current-location-row`
- `register-confirm.find-place-empty` : `empty-body` · `leave-note`
- `visit-detail.default` : `photo-unreadable` · `nth-first` · `nth-badge` · `delete-confirm-title` · `delete-confirm-body`
- `visit-detail.auto-decided` : `auto-note` · `change-button`
- `visit-detail.unmatched` : `unmatched-note`
- `visit-detail.save-blocked` : `blocked-banner`
- `visit-detail.empty` : `empty-title` · `empty-body` · `go-home`
- `visit-detail.editing` : `leave-confirm-title`
- `visit-detail.editing-invalid` : `error-qty`
- `visit-detail.first-saved` : `photo-unreadable` · `nth-first` · `nth-badge` · `delete-confirm-title` · `delete-confirm-body`
- `visit-detail.unmatched-first-saved` : `unmatched-note`
- `receipt.default` : `guide` · `guide-detail`
- `receipt.result` : `col-menu` · `low-confidence-badge` · `low-confidence-hint`
- `receipt.error` : `read-error` · `retake-receipt` · `skip`
- `search.results` : `result-count`
- `search.empty` : `empty-title` · `empty-body`
- `place-detail.default` : `place-meta` · `menu-title` · `photo-unreadable` · `show-share` · `share-send`
- `place-detail.empty` : `empty-title` · `empty-body` · `go-home`
- `place-detail.share-fallback` : `fallback-note`
- `settings.default` : `export-toast` · `delete-all-button` · `delete-all-confirm-title` · `delete-all-next` · `delete-all-final-title` · `delete-all-final-body`
- `map.empty` : `empty-body` · `go-home`
- `map.error` : `map-error-banner` · `retry-map`
- `nearby.default` : `sort-note` · `place-distance`
- `nearby.ask-location` : `ask-body` · `allow-location` · `later`
- `nearby.empty` : `empty-body`
- `nearby.no-places` : `empty-body` · `open-needs-check`
- `login.default` : `terms-note`
- `login.migrate` : `migrate-body` · `migrate-later`
- `login.loading` : `login-loading`
- `common` : `go-home` · `photo.unreadable` · `not-found.title` · `not-found.body` · `save-blocked` · `toast.exported`

## 수정 라운드 2
기준: design/05-review/fix-list.md 의 content.json 몫 + design/03-rules/quality-r1-changes.md 「수정 라운드 2」 절 + 1차에서 미룬 정리. Polish(rv-q47 · rv-q58)는 사용자 방침으로 미룬다. rv-q44 는 코드 몫이 커서 이번에 키를 바꾸지 않았다. 설계 파일이 바뀌었으므로 라운드 끝 재승인이 필요하다. 바뀐 파일: content.json · design/rules/ux-writing.project.md · 이 파일.

### 반영 항목
| 항목 | 한 일 |
|---|---|
| rv-q04 | 준비중 안내 창 본문을 기능별 완성 문장 키로 (두 문장 사이 마침표). 옛 body · feature.* · hint.* · scan-all-hint 삭제 |
| rv-q05 | replace-confirm 제목 「이미 있는 메뉴를 어떻게 할까요?」 · 본문 「{place} · {date} 방문에 이미 메뉴가 있어요」 · 버튼 「메뉴에 더하기」 / 「메뉴 바꾸기」 / 「취소」 (result · result-for-visit 둘 다) |
| rv-q11 | 지도 현재 위치: 권한 거부 안내 4키 + 미지원 · 범위 밖 토스트 2키 |
| rv-q26 | find-place-empty.leave-note 를 「나가면 식당을 정하지 못한 방문으로 남아요」로 줄임 + find-place.leave-note 추가 (새 사진 진입에서만 보임 — 코드) |
| rv-q27 | receipt.error.skip 「영수증 없이 기록함으로」 + skip-to-visit 「영수증 없이 방문 보기」 |
| rv-q28 | receipt.loading.leave-button 「그만두기」 · 썸네일 thumb-zoom · thumb-zoom-close |
| rv-q32 | 문구 변경 없음. ux-writing.project.md 「6. 출시 전 확인」에 올림 |
| rv-q35 | rated-note 「{rating} 평가를 남겼어요」 한 문장, rated-choice 삭제 (mock-note 는 default.mock-note 를 코드가 rated 에도 보임) |
| rv-q39 | time-note 네 상태 모두 「사진에 찍은 시각이 없어 올린 시각으로 적었어요」 |
| rv-q41 | demo-exit-body 「예시에서 바꾼 내용은 지워져요. 내 기록은 그대로예요」 |
| 계약·규칙 몫 | total-mismatch 제목 · 본문 · 버튼 3 · edit-total-original-note · edit-total-auto-note, result.attach-receipt 「붙일 방문 고르기」, result-for-visit.attach-target-label 「붙일 방문」, unmatched 계열 receipt-add 3 |
| 1차에서 미룬 것 | login.loading provider-kakao · -apple · -google, onboarding 1·2장 intro-visual-alt |

### 새 키
- `common.app-soon` : `body-notification` · `body-scan-all`
- `screens.map.default` : `location-denied-title` · `location-denied-body` · `location-denied-allow` · `location-denied-close` · `location-unsupported-toast` · `location-out-of-range-toast`
- `screens.register-confirm.find-place` : `leave-note`
- `screens.receipt.error` : `skip-to-visit`
- `screens.receipt.loading` : `leave-button` · `thumb-zoom` · `thumb-zoom-close`
- `screens.receipt.result` · `result-for-visit` · `result-row-edit` : `thumb-zoom` · `thumb-zoom-close`
- `screens.receipt.result-for-visit` : `attach-target-label`
- `screens.visit-detail.editing-no-menu` : `total-mismatch-confirm-title` · `total-mismatch-confirm-body` · `total-mismatch-keep` · `total-mismatch-replace` · `total-mismatch-continue` · `edit-total-original-note` · `edit-total-auto-note`
- `screens.visit-detail.unmatched` · `unmatched-first-saved` · `unmatched-kept` : `receipt-add`
- `screens.login.loading` : `provider-kakao` · `provider-apple` · `provider-google`
- `screens.onboarding.default` · `page-2` : `intro-visual-alt`

### 값을 바꾼 기존 키
`screens.receipt.result` · `result-for-visit` : `replace-confirm-title` · `-body` · `-add` · `-ok` · `-cancel`(값 같음) / `screens.receipt.result.attach-receipt` / `screens.register-confirm.find-place-empty.leave-note` / `screens.receipt.error.skip` / `screens.revisit-notification.rated.rated-note` / `screens.visit-detail.default · first-saved · unmatched · unmatched-first-saved .time-note` / `screens.home.demo-edited.demo-exit-body`

### 삭제한 키
`common.app-soon.body` · `common.app-soon.scan-all-hint` · `common.app-soon.feature.notification|scan-all|login` · `common.app-soon.hint.notification|scan-all` · `screens.receipt.result.attach-target` · `screens.visit-detail.unmatched.receipt-locked-note` · `screens.visit-detail.unmatched-first-saved.receipt-locked-note` · `screens.revisit-notification.rated.rated-choice`

### 코드가 알아야 할 것
- AppSoonDialog: 본문은 `common.app-soon.body-{notification|scan-all|login}` 키 하나만 쓴다 (빈칸 잇기 · feature 키 삭제).
- receipt 의 `attach-receipt`: seed-map 이 result-for-visit · result-row-edit 의 버튼 contentKey 도 `screens.receipt.result.attach-receipt` 로 적어 두었다. 이제 그 값이 「붙일 방문 고르기」(이동)라서 result-for-visit 의 붙이기 버튼은 `screens.receipt.result-for-visit.attach-receipt`(「이 방문에 붙이기」)를 써야 한다. seed-map 정정은 rules-builder 몫.
- receipt `attach-target` 읽기 줄은 `screens.receipt.result-for-visit.attach-target` 만 남는다 (result 쪽 줄은 요소째 삭제).
- rated 상태: 알림 예시 안내는 `screens.revisit-notification.default.mock-note` 를 쓴다.
- `{original}` `{sum}` `{amount}` 는 common.format.money 로 채운 값(끝 「원」).


## 3라운드 설계 묶음
기준: design/05-review/quality-r1/decisions.md(저장 불가 · 로그인 정정) + design/05-review/fix-list.md 「설계 파일 변경이 필요한 것」 중 content.json 몫 + design/03-rules/quality-r1-changes.md 「3라운드 설계 묶음」 키 목록. 키 이름은 seed-map contentKey 가 정본. 바뀐 파일: content.json · design/rules/ux-writing.project.md. 설계 파일이 바뀌었으므로 G3 재승인(묶음 전체 한 번)이 필요하다.

### 반영 항목
| 항목 | 내용 |
|---|---|
| 저장 불가 (사용자 결정) | 제목 「기록을 저장하지 못하고 있어요」 · 본문 「창을 닫거나 새로고침하면 지금까지 남긴 기록이 사라져요. 먼저 내보내 두세요」 · 도움 줄(새 키) 「시크릿 모드이거나 사이트 데이터 저장을 막아 두었다면 일반 창에서 다시 열어 주세요」 · 링크 「지금 내보내기」. home.error · visit-detail.save-blocked · common 세 곳 같은 말 |
| 로그인 정정 (사용자 결정) | 「앱 출시」 표현 제거. login-note 「로그인은 준비중이에요. 지금은 계정 없이 쓸 수 있어요」. 로그인 안내 창 제목은 로그인 전용 새 키 「로그인 준비중이에요」(공용 title 은 「앱 출시 준비중이에요」라 로그인에 쓸 수 없음). 본문 body-login 은 이미 앱 출시가 없어 값 그대로(노트만 갱신). 설정 계정 줄(`account-row` 「로그인·회원가입」)에는 앱 출시 표현이 없어 바꾼 것 없음. 알림 · 사진첩 전체 정리의 「앱 출시 준비중」은 그대로 |
| rv-q26 | 식당 찾기 나가기 안내를 실제 조건(새 사진에서 등록 전체를 나갈 때만 방문이 남음, F2-b 단계 3-a, ‹ 한 단계 뒤로는 방문을 만들지 않음 pc-43)에 맞춰 「정하지 않고 등록을 나가면 식당을 정하지 못한 방문으로 남아요」. 두 상태 같은 말. 자리(검색칸 바로 아래)는 코드 몫 |
| rv-q67 | `unmatched-first-saved.first-save-title` 「첫 방문을 남겼어요」 (first-saved 와 같은 말) |
| rv-q03 | `scan.done` · `done-first-saved` 의 `thumb-more` 「+{n}」 |
| rv-q75 | `map.default.location-denied-body-blocked` 한 버튼 창 설명 |
| rv-q77 | `register-confirm.default` 의 `change-place-title` · `current-place-badge` · `change-place-question` |
| 크게 보기 창 | `receipt.{result, result-for-visit, result-row-edit}.thumb-zoom-title` 「영수증 사진」. `receipt.loading` 의 `thumb-zoom` · `thumb-zoom-close` 삭제 |

### 새 키
- `common.save-blocked-help` · `common.app-soon.title-login`
- `screens.home.error.error-banner-help` · `screens.visit-detail.save-blocked.blocked-banner-help`
- `screens.visit-detail.unmatched-first-saved.first-save-title`
- `screens.scan.done.thumb-more` · `screens.scan.done-first-saved.thumb-more`
- `screens.map.default.location-denied-body-blocked`
- `screens.register-confirm.default.change-place-title` · `current-place-badge` · `change-place-question`
- `screens.receipt.result.thumb-zoom-title` · `result-for-visit.thumb-zoom-title` · `result-row-edit.thumb-zoom-title`

### 값을 바꾼 기존 키
- 저장 불가: `screens.home.error.error-banner` · `error-banner-body` · `error-export-link` / `screens.visit-detail.save-blocked.blocked-banner` · `blocked-banner-body` · `blocked-export-link` / `common.save-blocked` · `save-blocked-body` · `save-blocked-export`
- 로그인: `screens.login.default.login-note`
- 나가기 안내: `screens.register-confirm.find-place.leave-note` · `find-place-empty.leave-note`

### 삭제한 키
`screens.receipt.loading.thumb-zoom` · `screens.receipt.loading.thumb-zoom-close`

### 코드가 알아야 할 것
- 로그인 안내 창(AppSoonDialog, 로그인 쪽)은 제목에 `common.app-soon.title-login`, 본문에 `common.app-soon.body-login` 을 쓴다. 알림 · 사진첩 전체 정리는 `common.app-soon.title` 그대로.
- `change-place-question` 은 식당 바꾸기 길(방문 id 있음, 이미 식당이 있는 방문)에서 `question` 대신 쓴다. 식당 정하기 길은 `question` 그대로.
- `thumb-more` 의 `{n}` 은 띠에 안 보이는 나머지 방문 수.
- `leave-note` 는 새 사진(방문 id 없음) 진입에서만 보인다(코드).

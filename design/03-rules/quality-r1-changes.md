# quality-r1 규칙 변경 기록 (rules-builder)

기준: design/05-review/quality-r1/issues.json 뿌리 이슈 + decisions.md + graphic-plan.md + design/02-structure/quality-r1-changes.md(precheck 회차 6 반영 포함).
바뀐 파일: design-rules.md(13~15절 신설 + 앞 절 보정, status confirmed 그대로) · seed-map.json · custom-registry.json · visual-spec.json. src/preview 는 건드리지 않았다. 설계 파일이 바뀌었으므로 라운드 끝 재승인 필요.

## 처리한 뿌리 이슈
| Q-id | 바뀐 파일 | 내용 | 다음 담당에게 넘길 것 |
|---|---|---|---|
| Q-002 | design-rules 13-12 · seed-map(receipt.*) | visit-picker 시트 · attach-target 줄 · replace-confirm 선택지 셋(세로, 13-1 예외) | 문구: 시트 제목·새 방문 만들기·가까운 날짜·확인 창. 코드: 시트/확인 창 |
| Q-004 | seed-map(visit-detail.default) | 더 보기 시트 change-place-menu-item · place-changed-toast | 문구 · 코드 |
| Q-005 | design-rules 13-12 · seed-map | unmatched-kept 제목 「식당 미정」 · keep-without-place-button · 더 보기/삭제 확인 | 문구 · 코드 |
| Q-006 | 13-5 · seed-map(home.error, save-blocked) | 저장 막힘 경고 ①단계 모양(원인 제목+할 일+내보내기 링크, 안내 상자 위) | 문구: 원인·할 일 · 코드: 자리 통일 |
| Q-007 | 13-1 · 12-3 | 확인 창 한 규칙(가로·왼쪽 안전·오른쪽 실행·x2) | 문구: 버튼 7자 이내 · 코드: 5개 창 통일 |
| Q-008 | 13-2 · 4-1 재배선 표 | 오류·위험 글자/아이콘 --seed-color-fg-critical = --op-danger, 선도 | 코드: brand.css 재배선 2행 추가, 시트 지우기 아이콘 색 |
| Q-009/010/061/066/067/068 | 13-11 · seed-map(editing*, receipt.*) | 줄 지우기·더하기, 잠긴 합계 칸+자동 계산 보조 줄, 금액 쉼표+원, 메뉴 표 위계, 합계 정렬 | 문구: 라벨·안내 · 코드: 자동 계산/잠금 |
| Q-012 | 13-3 · 13-10 · seed-map(settings, policy-document, login) | 정보 구역, 문서 화면 틀, 약관 링크 | 문구: 처리방침·이용약관 초안 · 코드: 라우트·mailto·버전 |
| Q-014/079/080 | 13-9 · 14-2 22행 · custom-registry(MapCanvas·PinMarker) | 정적 지도 바탕, 라벨 레이어, 핀 4단계, 상호 말풍선 | 그래픽: 지도 SVG · 문구: 라벨 · 코드 |
| Q-016/036/038/070 | 13-6 · 13-8 | 눌림 영역 x12, › 신호, 입력 × , 최근 검색 칩 × | 코드 |
| Q-020/077/090 | 13-4 · seed-map(토스트 8종) | result-toast 위치·위계·바 관계·시간·접근성 | 문구 8종 · 코드 공통 컴포넌트 |
| pc-44 | 13-4a | 「되돌렸어요」 한 줄 알림 = 되돌리기 없는 토스트 | 문구 common.toast-undone · 코드 |
| pc-53 | 13-4b | 확인 창 안 내보내기 링크 상태 변화 4상태 | 문구 3키 · 코드 |
| pc-46 | 13-4c | first-save-note 와 토스트 자리·도장 모션 순서 | 코드 |
| pc-51 | 13-11 | 줄 모두 지우면 합계 비움 | 문구: 빈 칸 안내 · 코드 |
| Q-023/024/053/059 | 13-3 · 4-2 폐지 · custom-registry(SocialLoginButton) | 준비중 한 모양, 로그인 시트 순서, 소셜 로고, 버튼 모서리 r1 | 문구: sheet-body·안내 창 · 그래픽: 로고 3 · 코드: KakaoLoginButton→SocialLoginButton |
| Q-026/027/043/050 | 14절 · 13-12 | 그래픽 22자리 표, 점선 금지, 사진 없는 칸, 첫 기록 도장 | 그래픽 |
| Q-028/029/033/037/051/040/086 | 13-7 · 13-12 | 360 규칙, Skeleton 일치, 빈·오류 짜임, 하단 바 그라데이션, 단독 주 행동 자리 | 코드 · 문구(balance 단위) |
| Q-030/047/062/065/072/074/076/084/085/092 | 13-5 · 13-8 · 13-10 · 13-12 | 중복 표기 금지, 근처 행 형식, 자동 정함 버튼, 안내 상자 합치기, 검색 둘째 줄, 식당 메타, 설정 구역 간격, 알림 곁글, 평가 칩 위치 | 문구 · 코드 |
| Q-041/042/052/093 | 13-1 · 13-12 | 내보내기 링크 · 썸네일 띠 · open-photo-settings | 문구 · 코드 |
| Q-049 | - | keep-contract, 변경 없음 | - |

## 그래픽 표
design-rules 14-2 (22자리, 파일 수 큰 그림 17 · 아이콘 12 · 로고 3). prototype-builder/그래픽 담당은 이 표와 14-1 스타일 기준만으로 제작한다. seed-map 의 graphic 칸에 파일 이름을 적었다.

## content 키 이름 (ux-writer 용)
규칙: seed-map 요소의 contentKey 가 정본이다. 기본형 screens.{화면}.{상태}.{요소}, 공통은 common.*. 아래는 현재 content.json 에 없는 키(새로 쓸 것).
- `common` : `toast-undo` · `toast-undone`
- `screens.home.demo-edited` : `demo-banner-text` · `demo-exit-confirm-action`
- `screens.home.error` : `error-export-link` · `retry-button`
- `screens.home.needs-check` : `month-header` · `nearby-entry`
- `screens.login.default` : `app-soon-close` · `login-note` · `privacy-link` · `terms-link`
- `screens.login.loading` : `loading-text`
- `screens.login.migrate` : `migrate-illustration-alt`
- `screens.map.default` : `map-label-district` · `map-label-road` · `pin-name-bubble` · `pin-sheet-title`
- `screens.map.error` : `error-body` · `error-title`
- `screens.nearby.default` : `basis-note`
- `screens.onboarding.page-3` : `intro-visual-alt`
- `screens.onboarding.permission-denied` : `intro-visual-alt` · `open-photo-settings`
- `screens.place-detail.default` : `place-name` · `see-on-map`
- `screens.policy-document.default` : `back-button` · `doc-effective-date` · `doc-section-N-body` · `doc-section-N-title` · `doc-title` · `nav-title`
- `screens.policy-document.terms` : `back-button` · `doc-effective-date` · `doc-section-N-body` · `doc-section-N-title` · `doc-title` · `nav-title`
- `screens.receipt.error` : `error-title`
- `screens.receipt.loading` : `loading-illustration-alt`
- `screens.receipt.result-for-visit` : `attach-target` · `receipt-attached-toast` · `replace-confirm-add` · `replace-confirm-cancel` · `replace-confirm-ok` · `replace-confirm-title`
- `screens.receipt.result-row-edit` : `row-edit-hint`
- `screens.receipt.result` : `attach-target` · `replace-confirm-add` · `replace-confirm-cancel` · `replace-confirm-ok` · `replace-confirm-title` · `visit-picker-nearest` · `visit-picker-new` · `visit-picker-option` · `visit-picker-title`
- `screens.register-confirm.default` : `left-unmatched-toast` · `place-set-toast`
- `screens.register-confirm.empty` : `empty-title`
- `screens.register-confirm.find-place-empty` : `empty-title`
- `screens.register-confirm.no-candidates` : `empty-body` · `empty-title` · `nav-title` · `search-place`
- `screens.revisit-notification.default` : `expand-hint`
- `screens.scan.default` : `app-soon-close` · `soon-badge`
- `screens.scan.done-first-saved` : `done-illustration-alt` · `needs-check-line`
- `screens.scan.done` : `done-illustration-alt` · `needs-check-line`
- `screens.scan.loading` : `scan-illustration-alt`
- `screens.search.default` : `recent-chip` · `recent-clear-all` · `recent-visit-title`
- `screens.search.results` : `place-section-title` · `visit-section-title`
- `screens.settings.default` : `account-row` · `app-soon-close` · `contact-row` · `delete-all-done-toast` · `export-before-delete` · `export-before-delete-done` · `export-before-delete-failed` · `export-before-delete-note` · `export-before-delete-retry` · `info-section-title` · `location-blocked-note` · `location-permission-row` · `location-permission-status` · `privacy-row` · `section-title` · `service-section-title` · `soon-badge` · `terms-row` · `version-row` · `version-value`
- `screens.visit-detail.auto-decided` : `place-name`
- `screens.visit-detail.default` : `change-place-menu-item` · `delete-confirm-ok` · `delete-done-toast` · `delete-menu-item` · `edit-menu-item` · `more-sheet-title` · `place-changed-toast` · `place-name` · `rating-chips` · `section-title`
- `screens.visit-detail.editing-invalid` : `date-label` · `edit-error-summary` · `edit-error-text` · `edit-line-add` · `edit-line-delete` · `edit-total-auto-note` · `menu-name-label` · `time-label` · `total-label`
- `screens.visit-detail.editing-no-menu` : `date-label` · `edit-line-add` · `menu-name-label` · `nav-title` · `save-edit` · `time-label` · `total-label`
- `screens.visit-detail.editing` : `edit-line-add` · `edit-line-delete` · `edit-saved-toast` · `edit-total-auto-note`
- `screens.visit-detail.first-saved` : `place-name` · `rating-chips` · `section-title`
- `screens.visit-detail.save-blocked` : `blocked-export-link` · `place-name`
- `screens.visit-detail.unmatched-first-saved` : `delete-confirm-cancel` · `delete-confirm-ok` · `delete-confirm-title` · `delete-menu-item` · `edit-menu-item` · `keep-without-place-button` · `more-button` · `more-sheet-title`
- `screens.visit-detail.unmatched-kept` : `delete-confirm-cancel` · `delete-confirm-ok` · `delete-confirm-title` · `delete-menu-item` · `edit-menu-item` · `go-home-done` · `more-button` · `more-sheet-title` · `place-name` · `set-place` · `unmatched-note`
- `screens.visit-detail.unmatched` : `delete-confirm-cancel` · `delete-confirm-ok` · `delete-confirm-title` · `delete-menu-item` · `edit-menu-item` · `keep-without-place-button` · `keep-without-place-toast` · `more-button` · `more-sheet-title`

이름 정리: login 의 안내 줄은 기존 키 soon-note → login-note 로 맞춘다. 정적 지도 라벨 slug 는 seed-map map-label-* note 참고. 정책 문서 조항은 doc-section-N-title / -body / -item-M 으로 번호를 붙여 쓴다.

## 사용자 확인이 필요한 카탈로그 밖 결정 (visual-spec uncataloged, status pending)
1. 방문 상세 일시 줄 ↔ 메뉴 섹션 간격 x8 (카탈로그 C 는 x12) 2. 폭 390 미만 사진 비율 16:10 3. 잠긴 합계 칸 모양(선 없는 약한 면+자물쇠) 4. 지도 핀 말풍선 말줄임(6자) 5. 소셜 로고 공식 색 유지(카카오 심볼 먹색 단색) 6. 결과 토스트 시간 6초/4초.

## 수정 라운드 2
기준: design/05-review/fix-list.md 의 규칙 몫 + design/02-structure/quality-r1-changes.md 「수정 라운드 2」 절 + 1차 라운드에서 미룬 정리. Polish(rv-q52)는 사용자 방침으로 미룬다. `status: confirmed` 는 그대로, src/preview 는 건드리지 않았다. 설계 파일이 바뀌었으므로 라운드 끝 재승인(G3)이 필요하다.
바뀐 파일: design-rules.md(4-1 · 4-2 · 10-1 · 11 · 12-5 · 13-1 · 13-3 · 13-6 · 13-9 · 13-11 · 13-12 · 14-2 · 15-2) · seed-map.json · custom-registry.json · visual-spec.json.

| rv / 항목 | 바뀐 곳 | 정한 것 | 다음 담당에게 넘길 것 |
|---|---|---|---|
| rv-q07 | design-rules 13-9 · 10-1 · 14-2 22행 · custom-registry MapCanvas | 지도 그림을 **viewBox 390×900 한 장**으로 늘린다(이어 붙이기 반복 아님). 위 640 구간은 그대로, 640~900 은 같은 문법으로 이어 그린다. 「지도 판」 상자(폭 100% · 비율 390:900 · 칸 왼쪽 위 정렬 · 칸이 아래를 자름) 안에 그림 · 라벨 · 핀을 함께 둔다. 좌표 정본은 SVG px, 퍼센트는 `(x/390, y/900)`. 기존 640 기준 y% 는 `×640/900`. 높이 = 칸 폭 × 900/390 → 390 에서 900, 360 에서 약 831 이라 두 폭 모두 칸(< 844)보다 크다 | 그래픽: SVG 640~900 구간 추가 · 코드: 지도 판 상자 · 핀 mock y% 환산 · 라벨 y% (아래 표) · map.loading 도 같은 상자 |
| rv-q13 | 13-3 · 13-6 | 글 속 링크 눌림 영역 x12 는 링크에 패딩 · min-height 를 주지 않고 가상 요소(::after) 또는 음수 여백으로 얻는다. 링크 좌우 여백 없음, 상자 · 배너 안 링크는 글 시작선에 맞춘다. 가로 틈 x2 는 같은 줄에 링크 둘이 나란할 때 그 둘 사이에만 | 코드: `.inline-link` 등 공통 처리 |
| rv-q01 원인 | 13-1 「구현 방법」 · seed-map `confirmDialog` + 확인 창 note 8곳 | 원인: 앱 규칙 `.confirm-dialog__footer`(클래스 하나)와 SEED `.seed-content-dialog__footer`(클래스 하나)의 선택 강도가 같고, 빌드 CSS 에서 SEED 쪽(위치 414960)이 앱 쪽(357573)보다 뒤라 SEED 가 이긴다. 측정에서 간격 x2(앱 규칙)는 적용되고 방향만 column. SEED 기본: Footer column + stretch + padding-inline x6, ActionButton large 모서리 r3, Content 모서리 r5. 구현: Footer 안 `HStack gap=x2` + 버튼 둘 `flexGrow=1`(셋짜리는 `VStack`), 나머지는 `.seed-content-dialog__content.confirm-dialog …` 두 클래스 선택자(대안: `all.layered.css`) | 코드: ConfirmDialog.tsx · receipt/index.tsx · AppSoonDialog 정리, 전 확인 창 재캡처 · measure(y 같음 · width 같음 · 모서리 r1) |
| 새 dialog | 13-1 · seed-map visit-detail.editing-no-menu | `total-mismatch-confirm` 은 `replace-confirm` 과 같은 선택지 셋 규칙: 위 `neutralSolid` 「원래 합계 유지」 → 가운데 `neutralOutline` 「줄 합으로 바꾸기」 → 아래 `ghost` 「계속 고치기」. 순서 이유: 기록을 덜 바꾸는 쪽이 채운 버튼, 더 바꾸는 쪽이 윤곽, 안전 행동은 끝자리. `criticalSolid` 쓰지 않음(방문이 지워지지 않는다). testid `total-mismatch-dialog` · `total-mismatch-keep` · `total-mismatch-replace` · `total-mismatch-continue` | 문구 · 코드 |
| `replace-confirm` 맞춤 | seed-map receipt.result · result-for-visit | seed-map 의 취소가 `neutralOutline` 이던 것을 규칙대로 `ghost`(맨 아래), 바꾸기는 가운데 `neutralOutline`, 더하기는 맨 위 `neutralSolid` | 코드 확인 |
| rv-q23 | 13-12 · seed-map receipt | `result`: 방문 줄(`attach-target`) 요소 삭제, 하단 바 주 버튼 「붙일 방문 고르기」(`neutralSolid` large, 이동 — 붙이지 않음) → visit-picker. `result-for-visit`: 라벨 `attach-target-label`(t3Regular muted) + x1 + 읽기 줄(식당 t4Bold · 날짜 muted · `›` · 눌림 면 · 테두리 없음) + 아래 x4. 라벨은 읽기 줄보다 약하다 | 문구 · 코드 |
| rv-q24 | 12-5 · seed-map visit-detail unmatched 계열 | `receipt-add` = `neutralWeak` medium 모든 상태 같은 모양, 콘텐츠 안. unmatched · unmatched-first-saved: 바 안 식당 정하기(solid large) > 영수증 추가(weak medium) > ghost. unmatched-kept: 바 안 기록함으로(solid large) > 식당 정하기(outline medium) 위 · 영수증 추가(weak medium) 아래, 사이 x2. 「식당을 정하면 영수증을 더할 수 있어요」 안내 삭제 | 문구 · 코드 |
| rv-q40 보조 줄 | 13-11 · seed-map editing-no-menu | `edit-total-original-note`: 자동 계산 보조 줄 바로 아래 한 줄 「원래 합계 15,000원」 취지, t3Regular muted, 눌리지 않음, 취소선 · 경고색 없음. 줄 합과 같으면 · 줄을 모두 지우면 숨김 | 문구 · 코드 |
| 이월: custom-registry | custom-registry.json | `KakaoLoginButton` 항목 삭제(컴포넌트 14 → 13). `brandTokens` 의 K 팔레트를 지우고 `deprecated` 목록으로 대체 | 코드: brand.css · design/stack.json 의 `--op-kakao-*` 두 줄 삭제 |
| 이월: 14-2 표 | 14-2 2 · 7행 | 2행 「손」 → 기울어진 사진이 기록장 틈으로 들어가는 장면 + 움직임 선 3개. 7행 「젓가락」 → 사진을 떼어 낸 빈 자리 + 테이프 두 조각 (graphics-r1 「표와 다름」) | - |
| 이월: 소셜 로고 | 13-3 · 14-2 17행 | 사용자가 공식 SVG 를 직접 넣는다. 세 파일 중 하나라도 없으면 세 버튼 모두 로고 칸 · 간격을 접고 글자만 가운데(배지는 오른쪽 끝). 다른 이미지로 채우지 않는다 | 코드: 없는 파일 처리 |

### 지도 라벨 좌표 (390×900 기준, 코드가 씀)
px 는 라벨 중심(기존 640 구간은 변하지 않음). y% 만 새 높이에 맞게 바뀐다. 옛 표(graphics-r1.md 「22행 지도」)의 y% 는 쓰지 않는다.
| slug | 종류 | x px | y px | x % | y % (새) |
|---|---|---|---|---|---|
| samcheong-dong | 동네 | 250 | 88 | 64 | 9.8 |
| bukchon | 동네 | 330 | 178 | 84.6 | 19.8 |
| gwanghwamun | 동네 | 82 | 90 | 21 | 10 |
| myeongdong | 동네 | 160 | 560 | 41 | 62.2 |
| jongno | 큰길 | 82 | 232 | 21 | 25.8 |
| euljiro | 큰길 | 336 | 452 | 86 | 50.2 |
핀 mock 의 기존 y%(640 기준)는 `× 0.711`(= 640/900) 로 옮긴다.

### ux-writer 가 쓸 새 content 키
| 키 | 뜻 (문구는 ux-writer) |
|---|---|
| `screens.visit-detail.editing-no-menu.total-mismatch-confirm-title` | 창 제목 — 합계가 메뉴 합과 다르다는 물음 |
| `screens.visit-detail.editing-no-menu.total-mismatch-confirm-body` | 설명 — 원래 합계 {original} · 메뉴 합 {sum} 을 둘 다 보이고 어느 쪽으로 저장할지 |
| `screens.visit-detail.editing-no-menu.total-mismatch-keep` | 맨 위 버튼 「원래 합계 유지」 (한 줄, 공백 제외 10자 이내) |
| `screens.visit-detail.editing-no-menu.total-mismatch-replace` | 가운데 버튼 「줄 합으로 바꾸기」 |
| `screens.visit-detail.editing-no-menu.total-mismatch-continue` | 맨 아래 버튼 「계속 고치기」 |
| `screens.visit-detail.editing-no-menu.edit-total-original-note` | 「원래 합계 {amount}」 취지 보조 줄 |
| `screens.visit-detail.editing-no-menu.edit-total-auto-note` | 「메뉴 합으로 자동 계산돼요」 (editing 의 같은 키와 같은 말) |
| `screens.receipt.result-for-visit.attach-target-label` | 라벨 「붙일 방문」 |
| `screens.visit-detail.unmatched.receipt-add` · `screens.visit-detail.unmatched-first-saved.receipt-add` · `screens.visit-detail.unmatched-kept.receipt-add` | 「영수증 추가」 (default 의 같은 키와 같은 말) |

값을 바꿀 기존 키: `screens.receipt.result.attach-receipt` → 「붙일 방문 고르기」. 삭제할 키: `screens.receipt.result.attach-target` · `screens.visit-detail.unmatched.receipt-locked-note` · `screens.visit-detail.unmatched-first-saved.receipt-locked-note` (더 이상 seed-map 에서 쓰지 않는다).

### 카탈로그 밖 결정
이번 라운드에 새로 올리는 것은 없다. 앞 라운드 pending 6건은 그대로(소셜 로고 건은 note 에 파일 없을 때 규칙 추가).

### seed-map contentKey 정정 (문구 단계 요청)
| 요소 | 전 | 후 |
|---|---|---|
| receipt.result-for-visit.attach-receipt | `screens.receipt.result.attach-receipt` | `screens.receipt.result-for-visit.attach-receipt` (「이 방문에 붙이기」) |
| receipt.result-row-edit.attach-receipt | `screens.receipt.result.attach-receipt` | `screens.receipt.result-row-edit.attach-receipt` (「이 방문에 붙이기」) |
| receipt.result-row-edit.attach-target | `screens.receipt.result-for-visit.attach-target` | `screens.receipt.result-row-edit.attach-target` |
| app-soon-dialog 설명 note 3곳(scan · settings · login) | 삭제된 `common.app-soon.body` · `feature.*` · `scan-all-hint` | `common.app-soon.body-{notification\|scan-all\|login}` |
result-row-edit 는 방문이 정해진 길(result-for-visit)에서 열려 content.json 에 자기 키가 이미 있어 그 키를 가리킨다(새로 필요한 키 없음). `receipt.result.attach-target` · `receipt-locked-note` · `rated-choice` 를 가리키던 seed-map 항목은 없었다.


## 3라운드 설계 묶음
기준: `design/05-review/fix-list.md`(2라운드 FAIL) 중 규칙 몫 + `design/05-review/quality-r1/decisions.md` 「상단 영역(GNB) 고정」 + `design/02-structure/quality-r1-changes.md` 「3라운드 설계 묶음」(계약 단계, check-contract PASS).
바뀐 파일: `design-rules.md`(12-4 · 13-1 · 13-5 · 13-7/13-7a · 13-14 신설 · 13-15 신설 · 15-3, status confirmed 그대로) · `seed-map.json` · `custom-registry.json` · `visual-spec.json`. src/preview 는 건드리지 않았다. 설계 파일이 바뀌었으므로 G3 재승인(이 묶음 전체로 한 번)이 필요하다.

### 반영 항목
| 지적 / 결정 | 바뀐 곳 | 정한 것 |
|---|---|---|
| 상단 영역(GNB) 고정 | design-rules 1 · 8 · 13-14 / seed-map `screen-top-bar`(47개 상태) / custom-registry `ScreenTopBar` / visual-spec | 아래 「상단 영역 규칙 요약」 |
| R1 줄바꿈 (rv-q12 · q04 · q63 · q64 · q65) | 13-7 · 13-7a | 앱 공통 한 곳: 글 요소 `display:block` + `keep-all` + `balance`(긴 본문 `pretty`), 두 문장은 `Sentences` 부품이 문장마다 줄, 끝에서 공백 제외 6자 이상(최대 3낱말)을 `.nowrap` 으로 묶음, `break-all` 덮기 유지. 원인: balance 는 블록에서만 동작하는데 SEED Text · Callout/Dialog Description 이 inline |
| R2 확인 창 설명↔버튼 간격 (rv-q15) | 13-1 구현 ③ | SEED Header `padding-bottom:x4` + Footer `padding-top:x4` 가 겹쳐 32. `.seed-content-dialog__content.confirm-dialog .seed-content-dialog__header { padding-bottom:0 }` 로 덮고 Footer 위 x4 하나만 → 모든 창 16 |
| R3 안내 상자 (rv-q13) | 12-4 「상자 안 짜임」 · 13-7 | Callout 글 칸 `.seed-callout__content { flex:1 1 0; min-width:0; margin-right:0 }` 로 남은 폭 전부, 링크는 설명 아래 새 줄 `display:block` x1 틈, 링크 x = 글 x |
| rv-q62 | seed-map(register-confirm.find-place-empty · search.empty `clear-query`) | seed-map 이 neutralWeak medium 으로 어긋나 있던 것을 design-rules 7 대로 `neutralSolid large` 로 맞춤 |
| rv-q28 | 13-15 · seed-map(receipt.result · result-for-visit · result-row-edit) · custom-registry PhotoSlot(`zoomBadge`) | 썸네일 오른쪽 아래 확대 아이콘 원(x6, 먹 면 + 종이 아이콘), `thumb-zoom-dialog`(제목 = 대상 이름 「영수증 사진」, 사진 contain 최대 60dvh, 닫기 한 버튼). loading 은 누를 수 없다 |
| rv-q76 · rv-q75 | 13-15 · seed-map(map.default) | `location-denied-dialog`(닫기 neutralOutline + 다시 시도 neutralSolid, 거부가 굳으면 한 버튼 창), `location-unsupported-toast` · `location-out-of-range-toast`(결과 토스트, 현재 위치 버튼 윗면 + x3) |
| rv-q77 | 13-15 · seed-map(register-confirm.default) | `nav-title-change-place`(식당 바꾸기 길 머리) · `current-place-row`(읽기 줄: 이름 t5Bold + Badge weak 「지금 식당」, › 없음, 아래 구분선) |
| 저장 불가 안내 | 13-5 ① · 위계 · 링크 동작 / seed-map(home.error · visit-detail.save-blocked) | 제목 → 본문 → 도움 줄(새 키) → 링크 「지금 내보내기」 네 줄, 글 칸 같은 시작선. 위계: 제목(경고색 + 아이콘) > 링크(굵은 밑줄) > 본문 > 도움 줄(muted). 경고색은 제목 + 아이콘만. 링크는 설정 이동 없이 바로 내려받고 `common.toast.exported` 토스트 |

### 상단 영역 규칙 요약 (design-rules 13-14)
- **부품**: Custom `ScreenTopBar`(SEED 에 쓸 고정 상단 바가 없다 — `@seed-design/react` 2.6.1 이 AppBar 를 내보내지 않음). 지금의 `TopBar`(src/ui/Frame.tsx)를 대체.
- **고정**: `position: sticky; top: 0`(화면 틀 스크롤 영역 안, 하단 `.bottom-bar` 와 같은 방식 · `fixed` 아님) + `padding-top: --seed-safe-area-top`. 예시 띠가 있으면 띠 + 바를 한 sticky 묶음.
- **쌓임**: 본문 0 < 상단 · 하단 바 · 예시 띠 1 < 시트 · 확인 창(SEED 2) < 토스트 5. 딤이 상단까지 덮는다.
- **높이**: 390 이상 `--seed-dimension-x14`(56), 360 `--seed-dimension-x12`(48) — 360×800 에서 상단 + 하단 바(80) = 128 = 16%, 390×844 136 = 16.1%. 검색 칸이 같이 고정되는 화면(search · find-place 계열)은 칸 줄 62 가 더해져 최대 23.8%.
- **두 상태**: 맨 위 = 종이 바탕, 경계 없음(1px 자리만 투명). 스크롤 중 = 1px `--seed-color-stroke-neutral-muted` **구분선**(그림자 쓰지 않음 — 앱의 다른 선과 한 종류). 전환은 즉시, `IntersectionObserver` 1px 감시(스크롤 이벤트 계산 아님).
- **기록함**: 로고 + 미식 지도 · 검색 · 설정(아이콘 + 아래 글자, 눌림 x12). 이중 먹선 제목 줄은 본문에 남아 올라간다.
- **그 밖 화면**: 뒤로 + 제목(t5Bold 한 줄). settings 는 큰 제목이 지나가면 같은 글자가 바에 나타남. empty 계열은 뒤로만.
- **사진으로 시작하는 상세(visit-detail 읽기 8상태 · place-detail default/loading)**: 사진이 화면 맨 위에서 시작, 바는 그 위에 겹침. ①맨 위 ②스크롤 중 = 투명 바탕 + **사진 위 원형 바탕**(지름 x10, 종이 `--seed-color-bg-layer-default` **불투명**, 아이콘 먹 x6, `--seed-shadow-s1` 로 분리, 눌림 영역 x12, 아이콘 ↔ 면 약 15:1) ③ **사진 지난 뒤** = 종이 바탕 + 구분선 + 식당 이름 제목(t5Bold 한 줄, 끝 낱말 보존 앞 말줄임), 원형 바탕은 사라짐. 식당 빈 방문은 그 상태의 `place-name` 글자.
- **「사진을 지났다」 기준점**: 사진 칸 아랫면이 상단 아랫면(상단 높이 + 안전 영역) 위로 올라간 순간(`scrollTop ≥ 사진 칸 높이 − 상단 높이`), 사진 칸에 `IntersectionObserver`(rootMargin 위 = −상단 높이).
- **사용자 확인 필요(visual-spec uncataloged, status pending)**: 상단 높이 56/48 · 구분선(그림자 아님) · 원형 바탕 불투명 + s1 · 제목 시작 직후 본문 이름과 잠시 겹치는 구간 허용.

### ux-writer 가 쓸 새 contentKey
| 키 | 용도 |
|---|---|
| `screens.home.error.error-banner-help` | 저장 불가 도움 줄 (예: 시크릿 모드이거나 사이트 데이터 저장을 막아 두었다면 일반 창에서 다시 열어 주세요) |
| `screens.visit-detail.save-blocked.blocked-banner-help` | 위와 같음 |
| `common.save-blocked-help` | 위와 같음 (common 판) |
| `screens.receipt.result.thumb-zoom-title` · `screens.receipt.result-for-visit.thumb-zoom-title` · `screens.receipt.result-row-edit.thumb-zoom-title` | 크게 보기 창 제목 = 대상 이름 「영수증 사진」. 기존 `thumb-zoom`(「영수증 사진 크게 보기」)은 썸네일의 접근성 이름으로만 남는다 |
| `screens.register-confirm.default.change-place-title` | 식당 바꾸기 길 머리 「식당 바꾸기」 |
| `screens.register-confirm.default.current-place-badge` | 지금 식당 줄 배지 「지금 식당」 |
| `screens.register-confirm.default.change-place-question` (선택) | 식당 바꾸기 길에서 `question` 이 「이 사진은 어느 식당에서 먹었나요」 그대로면 어색할 때만 |
| `screens.map.default.location-denied-body-blocked` | 거부가 굳어 「다시 시도」가 없는 한 버튼 창의 설명 (브라우저 설정에서 허용하는 방법 한 문장) |

기존 키의 **문구 변경**(키는 그대로): `screens.home.error.error-banner`(제목 「기록을 저장하지 못하고 있어요」) · `error-banner-body`(본문 「창을 닫거나 새로고침하면 지금까지 남긴 기록이 사라져요. 먼저 내보내 두세요」) · `error-export-link`(「지금 내보내기」) · visit-detail.save-blocked 의 `blocked-banner` · `blocked-banner-body` · `blocked-export-link` · `common.save-blocked` · `save-blocked-body` · `save-blocked-export` · ux-writing.project.md 「저장 불가」 사례. 로그인 문구(login-note · app-soon 로그인 창 · 설정 계정 줄) 정정과 rv-q75 거부 창 문구, `receipt.loading` 의 `thumb-zoom` 3쌍 정리는 계약 문서에 이미 적혀 있다. 상단 영역은 새 키가 없다(제목은 기존 `nav-title` · `place-name` · `screen-title`, 뒤로는 `common.back`).

### prototype-builder 가 할 일
1. **상단 영역**: `ScreenTopBar` 를 만들어 `TopBar` 를 대체하고 대상 화면 전부에 적용(seed-map `screen-top-bar` 의 `variant`: home · photo-detail · plain · plain-search · plain-title-on-scroll). sticky + z-index + safe-area, 예시 띠와 한 묶음, 맨 위 감시 `IntersectionObserver`, 앵커 이동 `scroll-margin-top`. 기록함 머리(로고 + 3버튼)를 바 안으로. 사진 시작 상세는 사진을 화면 맨 위에 두고 바를 겹치며, 원형 바탕 · 사진 지난 뒤 상태 · 끝 낱말 보존 제목. 전환 `transition` 없음. 360×800 / 390×844 에서 상단 높이 · 합산 비율을 measure.
2. **줄바꿈 R1**: 공통 `Copy`(or `.copy`) + `Sentences` 부품 + 공통 CSS 한 블록. 화면별 인라인 `keep-all` 제거. 13-7a 의 확인 자리 11곳을 390 · 360 으로 다시 캡처하고 줄 수를 measure.
3. **확인 창 R2**: confirm-dialog Header `padding-bottom: 0`. 모든 창 설명 ↔ 첫 버튼 16 measure.
4. **안내 상자 R3**: Callout 글 칸 남은 폭 · 링크 새 줄 · 시작선 일치 (first-saved · unmatched-first-saved · 저장 불가 두 곳).
5. **저장 불가**: 네 줄 구성, 링크는 설정 이동 없이 즉시 내려받기 + 토스트. 경고색은 제목 + 아이콘 하나.
6. **rv-q62**: find-place-empty · search.empty 의 `clear-query` 를 `neutralSolid large` 하단 바 자리로.
7. **영수증 크게 보기**: 확대 표시 원, 결과 3상태에서만 `ThumbZoom`, 읽는 중 썸네일에서는 제거. 제목 `thumb-zoom-title`.
8. **지금 식당 줄**: `change-place-title` · `current-place-row`(읽기 줄) · 같은 식당 선택 시 변경 없음 · 토스트 없음.
9. **지도 위치 셋**: 거부 창(굳은 거부면 한 버튼) · 미지원 토스트 · 범위 밖 토스트(현재 위치 버튼 윗면 + x3), routes.json 여는 조작 반영(계약 문서 참고).
10. **코드 속 이름**: seed-map 의 새 요소(`receipt-thumb-zoom` · `thumb-zoom-dialog` · `current-place-row` · `location-*` · `*-banner-help`)와 custom-registry `ScreenTopBar` 를 이름 그대로 쓴다. 새 Custom 이름을 만들지 않는다.

### 문구 단계 요청 반영 (seed-map 등록 2건)
- 로그인 `app-soon-dialog` 제목 → `common.app-soon.title-login`(「로그인 준비중이에요」). design-rules 12-1 · 13-3 에 「로그인 창만 전용 제목」 문장 보강.
- register-confirm.default 에 `question-change-place` 요소 등록(contentKey `screens.register-confirm.default.change-place-question`, 기존 `question` 과 같은 자리·모양 t7Bold, 식당 바꾸기 길에서만). 앞 절의 선택 키 목록과 같다.
- prototype-builder: 로그인 안내 창 제목에 전용 키, 식당 바꾸기 길 질문 줄에 새 키.

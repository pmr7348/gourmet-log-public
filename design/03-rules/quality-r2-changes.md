# quality-r2 규칙 변경 기록 (rules-builder)

기준: `design/05-review/quality-r2/issues.json` 뿌리 이슈 34건 · `decisions.md`(영수증 찍기 · Q2-007 · Q2-017 · Q2-018 · 모션 체계 · **브랜드 메인 컬러 #B93901**) · `motion-system-proposal.md` · `design/02-structure/quality-r2-changes.md`(precheck 회차 7 포함).
바뀐 파일: `design-rules.md`(6절 전면 교체 + 4 · 4-1 · 7 · 12 · 13-1 · 13-4 · 13-4b · 13-7 ~ 13-12 · 13-14 · 13-15 · 13-16 신설 · 14 · 15-4) · `seed-map.json` · `custom-registry.json` · `visual-spec.json`. `status: confirmed` 는 그대로 두었다. 설계 파일이 바뀌었으므로 묶음 끝 재승인(G2 → G3)이 필요하다. `src/` 와 `content.json` 은 건드리지 않았다.

## 1. Q2-id 처리표
| Q2-id | 바뀐 곳 | 내용 | 다음 담당 |
|---|---|---|---|
| F-REC | 13-16 · 7 · 13-12 · seed-map(receipt 새 상태 7개 + default · error · result 계열) · custom-registry(CameraViewfinder · ShutterButton) · visual-spec | 같은 폭 두 버튼(왼쪽 테두리 · 오른쪽 `brandSolid` 메인), 어두운 촬영 화면(먹 바탕 · 모서리 브래킷 · 셔터 링 x16 + 원 x13 · 안내 줄), camera-review(밝은 화면 · 먹 사진 칸), 카메라를 쓸 수 없음 4상태 | 문구 · 코드 |
| Q2-001 | 6-6 · 6-7 · 13-7 | 뼈대 200ms 안이면 없음 · 보이면 300 · 뼈대→본문 d3 · 제자리 갱신(다시 불러오지 않음) · 화면별 뼈대 필수 칸 목록 · 첫 화면 종이 바탕 | 코드 |
| Q2-002 | 6-4 | 들어가기 d5 enter · 돌아가기 d4 exit · 바꿔치기 d3 · 이력 동작이 종류를 정함 · View Transition + 미지원 대체 | 코드 |
| Q2-003 | 6-5 | 로그인 모달 라우트(뒤 설정 유지, 닫힘 d4 뒤 주소 복귀) | 코드 |
| Q2-004 | 6-11 · 13-4(순서 · 자리 · 모션 d3) | 전환→내용→토스트 · 하단 바 배치 뒤 토스트 · 토스트 내린 뒤 상태 교체 · 바뀐 내용 안 덮기 | 코드 |
| Q2-005 | 6-8 · 13-11 | 줄 들어옴/나감 · 접히는 동안 누름 막기 · 초점 이동 · **되돌리기 토스트(규칙 채택)** | 문구 · 계약(아래 4) · 코드 |
| Q2-006 | 6-14 | 이동·크기 끔, 투명도 d2 유지, 반복 정지(iteration-count 1 + 부품별 정지 모습), 동작 보조 유지 | 코드 |
| Q2-007 | 6-9 · 13-14 ②③④ ⑤ⓗⓘ | 구분선 d2 · 사진 상세 4단계(바탕 전환 = 마지막 x14 구간 스크롤 연동 · 버튼 자리 17 · 제목 57 · 제목은 본문 이름 글자 요소가 지난 뒤) · 감시 기준 = 글자 요소 · 「즉시」 문장 삭제 | 코드 |
| Q2-008 | 6-10 · 13-8 | 눌림 켜짐 d1 · 복귀 d3 · 종이 위 투명 부품은 `bg-neutral-weak-pressed` · 앱 클래스 통일 · 올리기 지연 제거 | 코드 |
| Q2-009 | 6-12 | 로딩→결과 공유 요소 d5 · 진행 막대 linear · 100% 머묾 d6 | 코드 |
| Q2-010 | 6-12 · 6-6 | 쪽 넘김 · 다음 그림 미리 받기 · 그림 자리 바탕 + d3 · 알림 아이콘 미리 받기 | 코드 |
| Q2-011 | 6-1 ~ 6-3 · 6-12 · 14-1 · 14-2 | 체계 표 하나 · SEED 값 표기 · 토스트 d3 · 그림 안 움직임(도장 · 동심원 · 스캔)을 표에 편입 | 그림 · 코드 |
| Q2-012 | 6-5 | 겹침 교체: d2 간격 뒤 다음 것, 어둠 한 겹 | 코드 |
| Q2-013 | 6-5 · 13-9 | 핀 시트 비모달(Backdrop 없음) · 고른 핀 d3 커짐 | 코드 |
| Q2-014 | 6-12 · 6-14 | 스캔선 종이색 테두리 · 왕복 1.2s `easing` · reduced = 선 숨김 + 옅은 띠 | 코드 · 그림 |
| Q2-016 | 13-14 ③ · 13-10 · seed-map | needs-check 로고 + `back-to-all` · 문서 화면 뒤로만 + 큰 제목 지난 뒤 바 제목 · scan 5상태 · map.empty/error ScreenTopBar | 코드 · 문구(`back-to-all`) |
| Q2-017 | 13-4b · 13-1 · 13-5 · seed-map 토스트 6칸 | 내보내기 한 종류 토스트(성공/실패) · **확인 창 위 토스트 층** · 옛 줄 바뀜(pc-53) 폐기 | 문구 · 코드 |
| Q2-018 | 13-14 ⑥ | 두 줄 하단 바 화면만 25% 예외 | 코드(84→80 맞춤) |
| Q2-019 | 13-15 | 바꾸기 길 후보에서 지금 식당 제외, 「가장 가까워요」는 남은 후보 중 | 코드 · 문구 |
| Q2-024 | 13-8 | 최근 검색어 알약은 SEED Chip medium 높이, × 눌림은 투명 패딩 | 코드 |
| Q2-029 | 13-12 | 「지도에서 보기」 눌림 패딩을 구역 간격에 더하지 않음 | 코드 |
| Q2-030 | 13-10 · seed-map | 문서 목차(Accordion) · 맨 위로 | 문구 · 코드 |
| Q2-031 | 7 · 13-12 · seed-map(nearby.empty) | 근처 빈 화면 주 행동 = 근처 행 한 줄, 버튼 제거 | 문구 · 코드 |
| Q2-032 | 13-11 | 고쳐서 유효해지면 오류 선·문구 바로 사라짐 | 코드 |
| pc-54 | 13-16 ⑥ · seed-map `register-confirm.change-no-others` | 지금 식당 줄 아래 안내 한 줄 + 하단 「다른 식당 찾기」 single | 문구 · 코드 |
| pc-56 ~ 58 | 13-16 ①④ · seed-map | no-device = 「사진에서 고르기」 하나(single) · dismissed(`retry-camera`) · unsupported · starting(셔터 막힘) | 문구 · 코드 |
| pc-59 | 13-15 · seed-map | 위치 결과 겹침 3개를 `map.locate-denied/unsupported/out-of-range` 로 옮김. `?locate=` · `?reason=` 는 규칙에 적힌 곳 없음(걷을 것 없음) | 코드 |
| pc-61 | 13-4b · seed-map `visit-detail.save-blocked-export-failed` | 실패 토스트 `export-failed-toast` | 문구 |
| 코드/문구 몫(규칙 변경 없음) | — | Q2-015 줄바꿈 · 021 · 022(상태로 해결) · 023 · 025 · 026 · 027 · 028 · 033 · pc-55 · 60 · 62 | 해당 담당 |

## 2. 모션 체계 요약 (design-rules 6절)
| 구분 | 값 |
|---|---|
| 시간 | d1 50 눌림 켜짐 · d2 100 구분선/나감/닫힘/reduced · d3 150 토스트 나타남/크로스페이드/복귀/바꿔치기 · d4 200 돌아가기/접힘/창 열림/뼈대 지연 · d5 250 들어가기/쪽/공유 요소/도장 · d6 300 시트 열림/뼈대 최소/100% 머묾 (`--seed-duration-d1~d6`, 설치본 확인) |
| 이징 | enter (0,0,.15,1) · exit (.35,0,1,1) · easing (.35,0,.35,1) · enter-expressive · linear · pressed-scale |
| 화면 전환 | 들어가기 d5 enter(앞 화면 1/4 밀림 + 어두워짐) · 돌아가기 d4 exit · 바꿔치기 d3 · 이력 동작(push/pop/replace)이 결정 · View Transition 미지원 = d3 페이드 |
| 로딩 | 200 안이면 뼈대 없음 · 최소 300 · 본문 d3 · 제자리 갱신은 뼈대 금지 |
| 상단 바 | 구분선 d2 · 사진 상세 마지막 x14 구간 스크롤 연동 · 제목 d3 + x1 · 감시는 글자 요소 |
| 눌림 | 켜짐 d1 · 복귀 d3 · 종이 위 `bg-neutral-weak-pressed` |
| 촬영 | 셔터 d1/d3 · 번쩍임 d1/d3 후 확인 화면 d5 · 브래킷 d5 1회 |
| reduced | 이동·크기 끔 · 투명도 d2 · 색 즉시 · 반복 정지 · 동작 보조 유지 |

## 3. 브랜드 메인 컬러 `#B93901` (사용자 결정 2026-11-08)
결정: SEED brand 의미 토큰을 `--op-brand*` 로 **재배선**한다(13-2 위험 색과 같은 방식, 라이트·다크 선택자 둘 다). 앱 코드는 `--op-*` 를 직접 쓰지 않고 SEED 토큰만 쓴다. 주 버튼은 `neutralSolid` → `brandSolid`(seed-map 52곳 일괄), 글자·아이콘은 먹 유지, 브랜드 색은 채운 주 버튼 · 도장 · 지도 핀 · 그림 포인트에만.
| 변수 | 값 | 대비 |
|---|---|---|
| `--op-brand` | `#B93901` | 흰 글자 5.76 · 종이 `#FFFDF8` 위 5.66 · 종이 약한 면 5.10 |
| `--op-brand-pressed` | `#962D00` | 흰 글자 7.86 · 종이 위 7.73 · 연한 면 위 6.77 |
| `--op-brand-weak` | `#FBEBE3` | 먹 14.01 · 브랜드 글자 4.96 |
| `--op-brand-weak-pressed` | `#F6DACD`(도장 바탕, 옛 `#F6DCD5`) | 먹 12.26 · 브랜드 글자 4.34 → 이 면 위 브랜드 글자 금지 |
| `--op-danger` | `#BE123C`(옛 `#CA1D13`) | 흰 6.29 · 종이 6.18 · 종이 약한 면 5.57 |
| `--op-danger-pressed` | `#9F0E2E`(옛 `#A5170F`) | 흰 8.15 |
위험 색 판단: 옛 `#CA1D13`은 브랜드와 CIELAB ΔE76 14.5 · 색상각 9° 차이로 가까워 「지우기」가 주 버튼과 헷갈릴 수 있었다. `#BE123C` 로 장미색 쪽으로 옮겨 ΔE 33.1 · 색상각 27° 차이이고 흰 글자 4.5:1 이상을 유지한다(명도는 둘 다 비슷해 구분은 색상 차이에 기댄다 — 그래서 위험 면은 확인 창 안에서만, 글자 「지우기」가 늘 함께).
재배선 SEED 토큰: `bg-brand-solid`(+pressed) · `bg-brand-weak`(+pressed) · `fg-brand` · `fg-brand-contrast` · `stroke-brand-solid`. 설치본 `brandSolid` 는 `bg-brand-solid` 와 흰 글자(`palette-static-white`)를 쓴다(확인).
인주 통합: `--op-seal` · `-pressed` · `-weak` 폐기 → `--op-brand` · `--op-brand-pressed` · `--op-brand-weak-pressed`(seed-map · custom-registry · visual-spec · design-rules 일괄 치환, `PinMarker` 면을 `bg-brand-solid` 로).

## 4. ux-writer 새 contentKey (23개) 와 값 변경
| 키 | 비고 |
|---|---|
| `common.toast.export-failed` | 내려받기 실패 토스트(6곳 공통). `common.toast.exported` 한 종류만 남기고 평평한 `toast.exported` 중복 삭제. `settings.default.export-toast` 는 이 공통 키로 바뀜 |
| `screens.receipt.default.take-receipt` | 「영수증 찍기」 |
| `screens.receipt.camera.camera-hint` · `camera-shutter` · `camera-close` · `camera-pick-instead` | 안내 한 줄 · 셔터(「촬영」) · 닫기 · 「사진에서 고르기」(보조) |
| `screens.receipt.camera-starting.camera-hint` | 「카메라 확인 중」 취지 |
| `screens.receipt.camera-review.camera-review-photo` · `retake-photo` · `use-photo` | 사진 대체 글 · 「다시 찍기」 · 「이 사진 쓰기」 |
| `screens.receipt.camera-dismissed.camera-unavailable-note` · `retry-camera` | 「다시 누르면 다시 물어요」 취지(설정 안내 없음) · 「다시 시도」 취지 |
| `screens.receipt.camera-unavailable.camera-unavailable-note` · `use-phone-camera` | 막아 둠: 설정에서 허용 안내 · **라벨 7자 이내 한 줄**(예 「휴대폰으로 찍기」, 13-16 ①) |
| `screens.receipt.camera-unavailable-no-device.camera-unavailable-note` | 「휴대폰으로 열면 바로 찍을 수 있어요」 취지 |
| `screens.receipt.camera-unavailable-unsupported.camera-unavailable-note` | 브라우저 미지원 |
| `screens.register-confirm.change-no-others.change-no-others-note` | 「근처에 다른 식당이 없어요」 취지 |
| `screens.home.needs-check.back-to-all` | 「전체 보기」 |
| `screens.visit-detail.editing.edit-line-removed-toast` | 「메뉴 1줄을 지웠어요」 취지(+ 공통 되돌리기) |
| `screens.policy-document.default.doc-toc-title` · `doc-back-to-top` / `.terms.` 같은 둘 | 「목차」 · 「맨 위로」. 조항 제목에 번호(`doc-section-N-title`), 목차 항목은 같은 키 |
값을 바꿀 기존 키: `screens.receipt.default.pick-receipt` →「사진에서 고르기」(error · camera-unavailable* · camera-dismissed · no-device 가 이 키 공유) · `screens.receipt.error.retake-receipt` →「다시 찍기」 · `screens.receipt.default.guide` · `guide-detail`(고르기만 말하던 안내를 찍기도 포함) · `screens.nearby.empty.open-nearest-place`(버튼 이름 키 → 줄 라벨 정리) · `screens.receipt.*.receipt-ocr-notice`(default 키를 camera-review · unavailable* 가 공유). 폐기: `screens.settings.default.export-before-delete-done` · `-failed` · `-retry`. 위치 결과 키(`screens.map.default.location-*`)는 seed-map 이 그대로 가리킨다(상태만 locate-*로 옮김 — 키 이동은 ux-writer 선택).

## 5. prototype-builder 할 일
1. **brand.css**: `--op-seal*` 삭제 → `--op-brand` `#B93901` · `--op-brand-pressed` `#962D00` · `--op-brand-weak` `#FBEBE3` · `--op-brand-weak-pressed` `#F6DACD`; `--op-danger` `#BE123C` · `-pressed` `#9F0E2E`; SEED brand 7개 토큰 재배선(`:root[data-seed-color-mode]` 와 `…[data-seed-user-color-scheme]` 둘 다). `design/stack.json` projectVars 변수 이름 교체(`--op-seal*` → `--op-brand*`, `--op-brand-weak` 추가). `src/preview/brand.css` 는 건드리지 않음(버리는 코드).
2. **그래픽**: 생성기 색 상수 `#C8402E/#A93322/#F6DCD5` → `#B93901/#962D00/#F6DACD`, 해당 SVG 17개 재생성(`public/assets/2d-graphic/` 의 revisit-notification-rated-seal-check · seal-a · visit-detail-first-saved-first-record-stamp · empty-records-a · home-empty-photo-to-card-stamp · map-empty-empty-pin-spot · map-tile-a · nearby-ask-location-radar-bowl-pins · nearby-empty-radius-far-pin · no-location-a · onboarding-denied-photo-into-book · receipt-a · scan-done-book-stamped · scan-photos-a · logo/lockup-a · logo/mark-a, 목록은 grep 결과이며 14-2 제작 표의 인주 자리 19곳과 수가 달라 점검). 모션 편입: 동심원 1회(반복 폐지) · 스캔 읽는 중 주기 1.2s 하나 · 스캔선 종이색 테두리.
3. **모션**: 6절 전부 — 전역 reduced 규칙에서 시간 0.01ms 일괄 제거 → 이동·크기만 끄고 투명도 d2 · `animation-iteration-count: 1` · Skeleton/ProgressCircle 정지 모습, 눌림 `:active` 시 `transition-duration: d1`, `.press` · `.row-press` · `.social-login` · `.notif-toggle` 통일, View Transition(`data-nav`), 로딩 지연/최소/페이드, 제자리 갱신(`useRemote` loading 되돌림 제거), 토스트 d3 · 순서, 로그인 모달 라우트, 줄 지움/더하기 펼침·접힘 + 되돌리기, 상단 바 스크롤 연동 + 글자 요소 감시, 핀 시트 비모달, 진행 막대 linear · 100% 머묾, 쪽 넘김, 첫 화면 바탕 종이색.
4. **영수증 촬영**: 13-16 전부(CameraViewfinder · ShutterButton · 7 + 2 상태 · 같은 폭 두 버튼 · 이력 · 가짜 영상 시나리오 · routes.json).
5. 상태 이동: 위치 결과 겹침 3개를 `map.locate-*` 로, `save-blocked-export-failed` · `change-no-others` 상태, 내보내기 토스트 6칸(성공/실패 한 종류, 확인 창 위 토스트 층), 옛 TopBar 제거(scan · map.empty/error), needs-check `back-to-all`, nearby.empty 행, 정책 문서 목차.
6. 하단 바 높이를 계산식(80 + 윗선 1px)에 맞춤(예시 띠 화면 84), 24% 이내 두 줄 바 점검.
7. seed-map 의 `brandSolid` 52곳을 코드 `variant` 에 반영(`neutralSolid` 채운 버튼 → `brandSolid`), 확인 창 오른쪽 `criticalSolid` 는 그대로.

## 6. 다른 담당에게 (참고)
- **structure-builder**: ① Q2-005 줄 지우기 되돌리기 토스트 `edit-line-removed-toast` 를 `visit-detail.editing` 의 겹침 화면(toast, 여는 조작 = `edit-line-delete` 클릭, waitFor `result-toast`)으로 계약에 더해야 한다 — 규칙은 채택했고 seed-map 에는 넣었다. ② 위 확정 후 G2 재승인.
- **ux-auditor**: 변경 후 새 상태 9개 + 브랜드 색(주 버튼 흰 글자 5.76) 재검수.

## 7. 카탈로그 밖 결정 · 사용자 확인 필요 (visual-spec uncataloged · status pending)
1. 앱에서 유일한 **어두운 화면**(촬영 camera · camera-starting)을 먹 바탕으로 — 4-1 의 다크 고정 금지와 부딪히는지 확인.
2. 두 줄 하단 바 25% 예외를 **고지 줄 + 버튼 줄**인 바(receipt.default · camera-review · camera-unavailable*)까지 포함하는 해석. 예시 띠 화면(home.demo-edited, 22%대)은 사용자 결정 범위(두 줄 바만)에 없어 넓히지 않았다 — 25% 를 줄지, 화면을 줄일지 결정 필요.
3. 위치 묻기 동심원 반복 폐지(1회) · 스캔 읽는 중 3.6s 주기 폐지(1.2s 하나) — 14-2 제작 표 변경.
4. nearby.empty 주 행동이 하단 버튼이 아닌 근처 행 한 줄(7절 예외) — 계약 결정의 규칙 반영.
5. 위험 색 `#CA1D13` → `#BE123C` 조정(결정문의 「필요하면 조정」 근거, 브랜드와 ΔE 14.5 → 33.1).
6. camera-review · 카메라 불가 화면은 밝은 화면(촬영 중만 어두움) — 버튼 모양이 앱 전체와 같게.

## 8. 카탈로그 밖 결정 6건 확정 반영 (사용자 결정 2026-11-08, decisions.md 「규칙 카탈로그 밖 결정 6건」)
| # | 반영 |
|---|---|
| 1 | design-rules 4-1 「다크 고정 금지」에 예외 문장: camera · camera-starting 두 상태만 어두운 바탕 |
| 2 | 13-14 ⑥ 의 25% 예외를 ① 두 줄 하단 바 ② 안내 한 줄 + 버튼 바 ③ 예시 띠 화면(home.demo-edited 등)으로 넓힘 |
| 3 | 동심원 1회 · 스캔 주기 1.2s 확정 — 14-2 제작 표(3 · 13행)와 6-12 가 이미 이 값 |
| 4 | nearby.empty 주 행동 = 근처 행 한 줄 — 7절 예외로 이미 적혀 있음(확정) |
| 5 | 위험 색 `#BE123C` 확정 |
| 6 | camera-review · 카메라 불가 화면은 밝은 화면 확정(13-16 ③④) |
visual-spec uncataloged 의 quality-r2 항목은 모두 `approved`(user-decision 2026-11-08)로 바꿨다.

### 사본 키 정리 (ux-writer 사본 13개)
**정본 = 새 상태 쪽 키.** seed-map 이 새 상태 요소를 `screens.map.locate-denied.*` · `screens.map.locate-unsupported.location-unsupported-toast` · `screens.map.locate-out-of-range.location-out-of-range-toast` · `screens.visit-detail.save-blocked-export-failed.*` 로 가리키게 옮겼다. 사본이 없는 요소(지도 뒤로 · 라벨 · 현재 위치 버튼 · 핀 이름 등)는 `screens.map.default.*` 를 계속 공유한다. 원본(`map.default.location-*` · `save-blocked.*`)은 남아도 seed-map 에서 가리키지 않으니 쓰이지 않는 키로 남을 뿐 문제없다(다음 문구 정리에서 지워도 된다).

## 9. 날짜 · 시각 피커를 SEED 컴포넌트로 (사용자 결정 2026-11-08)
바뀐 곳: design-rules 13-8(날짜·시각 칸 + 날짜 시트 + 시각 시트 + 피커 색 · 모양) · 6-5 겹침 표(시트 한 줄) · 15-4 · seed-map(`visit-detail.editing` · `editing-invalid` · `editing-no-menu`) · visual-spec(visit-detail).
- 칸 `edit-date-field` · `edit-time-field` = SEED `FieldButton`(TextField 와 같은 자리 · 높이 x12 · 아이콘). 누르면 `BottomSheet` — 겹침 id `date-sheet` · `time-sheet`, 칸 testid `edit-date-input` · `edit-time-input`.
- 시트 안: 날짜 = `DatePicker`(`selectionMode=single` · `locale=ko-KR` · `weekStartsOn=0` · `constraints=[dateOnOrBefore(오늘)]`), 시각 = `TimePicker`(`locale=ko-KR` · `minuteStep=1`, 값 `{hour, minute}` 24시간). 하단 「확인」 `brandSolid large`(testid `date-sheet-confirm` · `time-sheet-confirm`)가 값을 반영하며 닫는다. 닫기 · 밖 누름 · Esc 는 값을 바꾸지 않는다.
- props 는 설치본 `react/lib/components/DatePicker · TimePicker` d.ts 와 `@seed-design/react-date-picker · react-time-picker` 타입에서 확인했다(`constraints` · `dateOnOrBefore` · `locale` · `weekStartsOn` · `ariaLabels` · `today` · `yearRange` / `minuteStep` · `locale` · `value` · `onValueChange`).
- **선택색 확인 결과**: 레시피(`date-picker.css`)의 선택일은 `bg-neutral-inverted` + `fg-neutral-inverted`(먹)이고 brand 토큰이 아니다. 그래서 재배선된 `bg-brand-solid` 를 쓰지 않고 **SEED 기본(먹)을 그대로** 둔다 — 평가 칩 선택과 같은 규칙. 오늘 = `bg-neutral-weak`, 막힌 날짜 = `fg-disabled`, 요일 머리 = `fg-neutral-subtle`(한국어는 `locale=ko-KR`로 나옴), 시각 휠 선택 띠 `bg-neutral-weak`(`time-picker.css` · `wheel-picker-public.css`).
- 시트 모션은 SEED 값(열림 d6 · 닫힘 d4, 6-5).

### ux-writer 새 contentKey (키는 3상태가 `editing` 쪽 한 벌을 공유)
`screens.visit-detail.editing.date-sheet-title`(날짜 시트 제목) · `time-sheet-title` · `date-sheet-confirm`(「확인」) · `time-sheet-confirm` · `sheet-close`(「닫기」, 두 시트 공유) · DatePicker 접근성 이름 5개 `date-picker-aria-root` · `-previous-month` · `-next-month` · `-year-wheel` · `-month-wheel` (※ seed-map 에는 키 이름만 표기 없이 `ariaLabels` 로 묶어 둠 — 이 5개 키 이름이 정본). TimePicker 열 이름은 `locale=ko-KR` 기본값을 쓰므로 키 없음. 기존 `date-label` · `time-label` 은 FieldButton 라벨로 유지.

### prototype-builder 할 일
투명 native 입력(`.native-picker`) 제거 → `FieldButton` + `BottomSheet` + `DatePicker`/`TimePicker`. 시트 안 임시 값 상태를 두고 확인에서만 칸에 반영, 닫기 · 밖 누름 · Esc 는 버림. 오늘 이후 날짜 막기(`dateOnOrBefore`), `locale="ko-KR"`. 눌림 바탕은 종이 위에서 보이게 `bg-neutral-weak-pressed`. 캡처: `edit-date-input` · `edit-time-input` 클릭 → `date-sheet` · `time-sheet`.

## 10. 수정 라운드 2 — 최종 검수 1라운드 FAIL 뒤 규칙 반영 (사용자 결정: 05-review/quality-r2/decisions.md 「최종 검수 1라운드 FAIL 뒤」)
| 지적 | 반영 |
|---|---|
| rv-r2-07 (V5B-002) | design-rules 13-8 에 「지금보다 늦은 시각 막기」 행 추가. 설치본 `react-time-picker` d.ts 확인: TimePicker 에 최소·최대 제약 props 없음(`disabled`·`minuteStep`·`locale`·`value`·`onValueChange`) → 「확인」·「저장」 때 시각 칸 Field 오류로 막는다. 오늘·지금은 기기 현지 시간(UTC 아님, rv-r2-08). seed-map `edit-time-field` note 3곳(editing · editing-invalid · editing-no-menu)에 반영 |
| rv-r2-42 (V5A-009) | design-rules 8절 기록함 「올리기」 문장 → brandSolid(브랜드 색). seed-map 「먹 면 brandSolid」 3곳 · 「전폭 먹색 버튼」 5곳을 브랜드 색 규칙 문장으로 정리 |
| rv-r2-04 | 13-4 되돌리기 글자 = `fg-neutral-inverted`(종이색) 명시 + 「구현 주의 — 브랜드 재배선」 행 추가(규칙 변경 없음) |
| 규칙 몫 나머지 | 없음. 「코드로 맞출지 규칙을 고칠지」 항목(rv-r2-25 · 36 · 24 · 06)은 모두 코드로 맞추기로 했으므로 규칙 변경 없음 |

### ux-writer 새 contentKey
- `screens.visit-detail.editing-invalid.error-time` (제안 「지금보다 늦은 시각은 넣을 수 없어요」, error-date 와 같은 말투)
- `screens.visit-detail.editing.time-sheet-future-note` (제안 「오늘은 지금 시각까지만 고를 수 있어요」)
- 변경 종류: 키 추가만. (rv-r2-32 문구는 ux-writer 몫이며 이 단계가 아님)

### prototype-builder 할 일
시각 시트 「확인」 · 저장에서 오늘 + 현지 현재 시각보다 늦으면 `error-time` 오류 + 저장 막힘, 오늘일 때만 `time-sheet-future-note` 표시, 즉시 해소. 되돌리기 글자 색이 브랜드 재배선에 물들지 않게 측정으로 확인.

### 계약 요청 반영 — 먼 후보 + 「이름으로 찾기」 줄 (rv-r2-34, 02-structure/quality-r2-changes.md)
- design-rules 13-16 ⑥ 뒤에 「조금 먼 곳까지 보이는 바꾸기 길과 목록 맨 아래 『이름으로 찾기』 줄」 표 추가. 거리는 줄마다 유지, 「가장 가까워요」는 50m 안 후보가 있을 때만, 후보 0곳이면 change-no-others.
- 찾기 줄은 **기존 `find-other-button` testid 그대로**(새 testid 없음) — `neutralOutline medium` 전폭 + 돋보기 아이콘, 목록 맨 아래 x3. seed-map default 의 해당 요소 note 에 반영.
- ux-writer 새 contentKey: `screens.register-confirm.default.find-by-name` (「이름으로 찾기」, 키 추가만).

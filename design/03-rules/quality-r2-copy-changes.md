# quality-r2 문구 변경 기록 (ux-writer)

기준: `design/05-review/quality-r2/issues.json`(owner 에 ux-writer 가 든 뿌리 7건) · `decisions.md`(영수증 찍기 · Q2-017) · `design/03-rules/quality-r2-changes.md` 4절(새 contentKey) · `design/02-structure/quality-r2-changes.md`(precheck pc-54 ~ 62).
바뀐 파일: `design/03-rules/content.json` · `design/rules/ux-writing.project.md`. `src/` 는 건드리지 않았다. 문구 파일이 바뀌었으므로 묶음 끝 재승인이 필요하다.
lint-copy: 화면×필수 상태 77/77칸 · 맞춤법 0 · 크롬 마침표 0 · 사전 금지 표기 0. FAIL 한 줄은 「G2 승인 뒤 산출물 변경」(screens.json · flows.md · ux-precheck.md) 하나 — 재승인 대기.

## 1. Q2-id 처리표
| Q2-id | 처리 | 내용 |
|---|---|---|
| F-REC | 반영 | 영수증 default 두 버튼(`사진에서 고르기` 왼쪽 · `영수증 찍기` 오른쪽), camera 안내 한 줄 · 셔터 · 닫기 · 보조 고르기, camera-starting 안내, camera-review(`다시 찍기` · `이 사진 쓰기`), 이유별 안내 4종(막아 둠 · 묻기 창 닫음 · 카메라 없음 · 미지원), error `다시 찍기` + 안내 문장 맞춤. 외부 전송 고지는 기존 `receipt-ocr-notice` 를 재사용(값 그대로, 같은 키를 camera-review · camera-unavailable* 가 가리킴). 정책 문서 영수증 항목에 「고르거나 찍은」 반영 + 카메라 사용 권한 항목 추가 |
| pc-54 | 반영 | `change-no-others-note` = 「근처에 다른 식당이 없어요. 이름으로 찾아보세요」 (아래 「다른 식당 찾기」 버튼과 맞음) |
| pc-56 · 57 | 반영 | 안내 문장이 그 화면 버튼이 하는 일과 같은 말: 막아 둠 = 설정에서 허용(다시 묻는 버튼 없음) / 묻기 창 닫음 = ‘다시 시도’를 누르면 한 번 더 물어요(설정 안내 없음) / 카메라 없음 = 사실 + 휴대폰으로 열기, 버튼은 고르기 하나 / 미지원 = 이유 + 두 버튼 이름 그대로 |
| pc-58 | 반영 | camera-starting 안내 「카메라를 확인하고 있어요」 (무엇을 기다리는지) |
| pc-59 | 반영 | `map.locate-denied/unsupported/out-of-range` 칸에 사본 키(아래 3절). 키 이동은 하지 않음 — seed-map 은 `map.default.location-*` 를 가리킴 |
| pc-61 | 반영 | 실패 토스트 `common.toast.export-failed`, `visit-detail.save-blocked-export-failed` 칸에 save-blocked 사본 키 |
| Q2-005 | 반영 | `visit-detail.editing.edit-line-removed-toast` = 「메뉴 1줄을 지웠어요」 (오른쪽은 기존 `common.toast-undo`) |
| Q2-016 | 반영 | `home.needs-check.back-to-all` = 「전체 보기」 |
| Q2-017 | 반영 | 내보내기 토스트 한 쌍(성공 `common.toast.exported` · 실패 `common.toast.export-failed`). 평평한 옛 `toast.exported` 삭제(키 충돌 해소 — 코드의 `t()` 는 가장 긴 키부터 맞춰 평평한 옛 값이 잡혔다). 폐기 키 삭제 |
| Q2-019 | 확인만 | 바꾸기 길 안내 `hint` 「한 곳을 누르면 바로 정해져요」는 목록에서 지금 식당이 빠져도 사실과 맞아 그대로 둠. 「가장 가까워요」는 남은 후보 중이라 코드 필터만 필요 |
| Q2-021 | 반영 | `map.default.location-denied-body` = 「위치를 허용하면 지도에서 내 자리를 볼 수 있어요」 (버튼 「위치 허용하기」와 맞음). 구 가운데 꺾임은 코드(13-7) 몫 |
| Q2-027 | 반영 | `home.empty.empty-body` 「사진을 올리면」→「사진을 고르면」 |
| Q2-030 | 반영 | 정책 문서 `doc-toc-title`(「목차」) · `doc-back-to-top`(「맨 위로」) — 처리방침(default) · 이용약관(terms) 둘 |
| Q2-031 | 반영 | `nearby.empty.open-nearest-place` 를 줄 라벨로 정리 「가장 가까운 가본 식당 상세 보기」 |
| Q2-033 | 반영 | `receipt.result-row-edit.row-edit-hint` = 「다 고쳤으면 ‘이 방문에 붙이기’를 눌러 주세요」 (고치기를 끝내는 법 + 결과 화면 안내와 다른 말). 「완료」 단추는 문구 몫이 아니라 계약 몫 — 의견 참고 |
| Q2-015 | 일부 | ux-writer 몫은 R2C-032(찾기 목록 나가기 안내)뿐인데, 사전 때문에 줄일 수 없다(`식당을 정하지 못한 방문` 고정, 한 줄 불가). 문구는 그대로 두고 코드가 「나가면」 뒤에서 꺾고 명사구를 묶도록 넘김. login.migrate · auto-decided · replace-confirm 은 owner 가 prototype-builder 라 문구를 건드리지 않음 |

## 2. 새 · 바꾼 · 삭제 키 (코드가 쓸 이름)
### 새 키 (24 + 사본 13)
| 키 | 값 |
|---|---|
| `common.toast.export-failed` | 내보내지 못했어요. 다시 시도해 주세요 |
| `screens.receipt.default.take-receipt` | 영수증 찍기 |
| `screens.receipt.camera.camera-hint` | 영수증을 틀 안에 맞춰 주세요 |
| `screens.receipt.camera.camera-shutter` | 촬영 |
| `screens.receipt.camera.camera-close` | 닫기 |
| `screens.receipt.camera.camera-pick-instead` | 사진에서 고르기 |
| `screens.receipt.camera-starting.camera-hint` | 카메라를 확인하고 있어요 |
| `screens.receipt.camera-review.camera-review-photo` | 찍은 영수증 사진 |
| `screens.receipt.camera-review.retake-photo` | 다시 찍기 |
| `screens.receipt.camera-review.use-photo` | 이 사진 쓰기 |
| `screens.receipt.camera-unavailable.camera-unavailable-note` | 카메라가 막혀 있어요. 브라우저 설정에서 허용으로 바꾸면 여기서 바로 찍을 수 있어요 |
| `screens.receipt.camera-unavailable.use-phone-camera` | 휴대폰으로 찍기 |
| `screens.receipt.camera-dismissed.camera-unavailable-note` | 카메라 허용을 묻는 창이 닫혔어요. ‘다시 시도’를 누르면 한 번 더 물어요 |
| `screens.receipt.camera-dismissed.retry-camera` | 다시 시도 |
| `screens.receipt.camera-unavailable-no-device.camera-unavailable-note` | 카메라를 찾지 못했어요. 휴대폰으로 열면 바로 찍을 수 있어요 |
| `screens.receipt.camera-unavailable-unsupported.camera-unavailable-note` | 이 브라우저에서는 카메라를 쓸 수 없어요. 휴대폰으로 찍거나 사진에서 골라 주세요 |
| `screens.register-confirm.change-no-others.change-no-others-note` | 근처에 다른 식당이 없어요. 이름으로 찾아보세요 |
| `screens.home.needs-check.back-to-all` | 전체 보기 |
| `screens.visit-detail.editing.edit-line-removed-toast` | 메뉴 1줄을 지웠어요 |
| `screens.policy-document.default.doc-toc-title` · `.terms.doc-toc-title` | 목차 |
| `screens.policy-document.default.doc-back-to-top` · `.terms.doc-back-to-top` | 맨 위로 |
| `screens.policy-document.default.doc-section-1-item-7` | 카메라 사용 권한: … (처리방침 초안, 자리 표시 포함) — 항목 키는 `item-N` 을 끊김 없이 읽는 코드와 맞음 |

사본 키(칸 채움, 값은 원본과 같음 — 바꿀 때 둘을 함께):
- `screens.map.locate-denied.{location-denied-title, location-denied-body, location-denied-allow, location-denied-close}` · `screens.map.locate-unsupported.location-unsupported-toast` · `screens.map.locate-out-of-range.location-out-of-range-toast` ← 원본 `screens.map.default.location-*` (seed-map 이 가리키는 쪽)
- `screens.visit-detail.save-blocked-export-failed.{back-button, blocked-banner, blocked-banner-body, blocked-banner-help, blocked-export-link, go-home-done, place-name}` ← 원본 `screens.visit-detail.save-blocked.*`

### 값을 바꾼 기존 키 (11)
| 키 | 옛 → 새 |
|---|---|
| `screens.receipt.default.pick-receipt` | 영수증 사진 고르기 → 사진에서 고르기 |
| `screens.receipt.default.guide` | 영수증이 한 장 가득 나온 사진을 골라 주세요 → 영수증을 찍거나 사진에서 골라 주세요 |
| `screens.receipt.default.guide-detail` | 밝은 곳에서 평평하게 찍은 사진일수록 잘 읽어요 → 영수증이 가득 나오게, 밝은 곳에서 평평하게 찍을수록 잘 읽어요 |
| `screens.receipt.error.retake-receipt` | 다른 사진 고르기 → 다시 찍기 |
| `screens.receipt.error.read-error` | …찍은 사진으로 골라 주세요 → 조금 더 밝은 곳에서 평평하게 놓고 다시 찍거나 사진에서 골라 주세요 |
| `screens.receipt.result-row-edit.row-edit-hint` | 흐린 줄은 고치거나 지울 수 있어요 → 다 고쳤으면 ‘이 방문에 붙이기’를 눌러 주세요 |
| `screens.map.default.location-denied-body` | 브라우저 설정에서 위치를 허용으로 바꾸면 … → 위치를 허용하면 지도에서 내 자리를 볼 수 있어요 |
| `screens.nearby.empty.open-nearest-place` | 가장 가까운 곳 보기 → 가장 가까운 가본 식당 상세 보기 (줄 라벨) |
| `screens.home.empty.empty-body` | 사진을 올리면 … → 사진을 고르면 먹은 식당과 시간을 알아서 정리해 둬요 |
| `screens.policy-document.default.doc-section-1-item-3` · `doc-section-6-body` | 「고른」 → 「고르거나 찍은」 (6조는 전송 조건도 「고르거나 찍어 쓰기로 한 때」) |

### 삭제한 키 (5)
`common.toast.exported` 의 평평한 옛 키(중첩 `common.toast.exported` = 「내려받기 폴더에 저장했어요 ({file})」 하나만 남음) · `screens.settings.default.export-toast` (공통 키로 바뀜) · `screens.settings.default.export-before-delete-done` · `-failed` · `-retry`.
코드 영향: `src/screens/settings/index.tsx` 가 `export-toast` · `export-before-delete-done/failed/retry` 를 읽는다 → `common.toast.exported` · `common.toast.export-failed` 로 바꾸고 확인 창 링크 상태 바뀜(pc-53)을 걷어야 한다.

## 3. 알림
- **structure-builder**: ① Q2-033 은 문구만으로는 부족할 수 있다 — result-row-edit 에 고치기를 끝내는 보조 「완료」가 필요한지 계약 판단. ② Q2-005 `edit-line-removed-toast` 겹침 화면 추가는 이미 전달됨(rules 기록 6절).
- **rules-builder**: 지도 위치 결과 · 저장 불가 실패 칸의 사본 키를 없애려면 seed-map 의 contentKey 를 `map.locate-*` · `save-blocked-export-failed` 로 옮기고 default 쪽 키를 지우면 된다.
- **prototype-builder**: `common.toast.export-failed` 는 토스트 한 줄(360 에서 줄바꿈 확인). `doc-section-1-item-N` 은 코드가 끊김 없이 읽으므로 7번 항목이 자동으로 나온다.
- **출시 전 확인**: 처리방침 카메라 항목의 「영상은 저장하지 않고」는 실제 동작 확인이 필요하다 (llm-inferred, 자리 표시 `[실제 동작 확인 필요]`).

## 4. 날짜 · 시각 피커 교체 (quality-r2-changes.md 9절) — 새 키 10개
`visit-detail` 의 editing · editing-invalid · editing-no-menu 가 `editing` 쪽 한 벌을 공유한다.
| 키 (`screens.visit-detail.editing.`) | 값 |
|---|---|
| `date-sheet-title` | 방문 날짜 |
| `time-sheet-title` | 방문 시각 |
| `date-sheet-confirm` · `time-sheet-confirm` | 확인 |
| `sheet-close` | 닫기 |
| `date-picker-aria-root` | 날짜 고르기 |
| `date-picker-aria-previous-month` | 이전 달 |
| `date-picker-aria-next-month` | 다음 달 |
| `date-picker-aria-year-wheel` | 연도 |
| `date-picker-aria-month-wheel` | 월 |

## 5. 수정 라운드 2 (최종 검수 1라운드 — quality-r2-changes.md 10절)
| 지적 | 처리 | 키 · 값 |
|---|---|---|
| rv-r2-07 | 새 키 | `screens.visit-detail.editing-invalid.error-time` 지금보다 늦은 시각은 넣을 수 없어요 |
| rv-r2-07 | 새 키 | `screens.visit-detail.editing.time-sheet-future-note` 오늘은 지금 시각까지만 고를 수 있어요 |
| rv-r2-34 | 새 키 | `screens.register-confirm.default.find-by-name` 이름으로 찾기 |
| rv-r2-32 | 값 변경 | `screens.receipt.result-row-edit.row-edit-hint`: 다 고쳤으면 ‘이 방문에 붙이기’를 눌러 주세요 → 다 고쳤으면 아래 버튼을 눌러 주세요 (버튼 이름을 부르지 않아 두 길 모두 맞음) |
| rv-r2-16 | 새 키 | `common.toast.save-failed` 저장하지 못했어요. 다시 시도해 주세요 (제자리 갱신 실패 시 되돌린 뒤 쓰는 공통 토스트, 6-7 ②) |
| rv-r2-35 | 확인만 | 새 키 없음. 안내 `register-confirm.default.hint` 를 change-no-others 에서 숨기는 것은 코드 몫 |

## 6. 수정 라운드 3 (최종 검수 2라운드 rv-r2-55)
| 지적 | 처리 | 키 · 값 |
|---|---|---|
| rv-r2-55 | 값 변경 | `screens.visit-detail.editing.time-sheet-future-note`: 오늘은 지금 시각까지만 고를 수 있어요 → 오늘은 지금 이후 시각을 고르면 저장할 수 없어요 (SEED TimePicker 에 최대 시각이 없어 휠에서는 늦은 시각도 골라지고 확인 · 저장 때 막히는 동작에 안내를 맞춤. 시각 칸 오류 `error-time` 과 낱말이 겹치지 않게 「지금 이후」) |

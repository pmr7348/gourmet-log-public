# account-a 최종 검수 · 라운드 1 — 지적 정리본

- 대상: 백엔드 1단계 「계정 · 카카오 로그인」 A 묶음 · 코드 해시 sha256:596f7cb3c36750e2c33418badf16b3df6bdb6ae9c086c3a14040b61d527fc406 (code-hash 결과와 같음)
- 판정: **FAIL** — 미해결 Critical 0 · Major 6 · Minor 11 (+ quality-r2 에서 넘어온 Minor 16)
- 점수: 위계 4 · 가독성 3 · 밀도 4 · 일관성 3 · 사용성 2 · 라이팅 2
- 판정 파일: `design/05-review/review.json` · `design/05-review/fix-list.md` (지난 판정: `history/review-quality-r3-3.json` · `history/fix-list-quality-r3-2.md`)
- 픽스처 촬영: `fx/shoot.mjs` (12종 × 390 · 360 + DOM 확인 → `fx/dom-notes.json`) · `fx/shoot2.mjs` (로그인 중 기록 전체 삭제 서버 실패)

## Major
| id | 화면.상태 | 지적 | 근거 태그 | 고칠 방향 | 담당 |
|---|---|---|---|---|---|
| aa-01 | login.migrating | 옮기기를 누르면 시트가 453 → 125 로 줄었다가 done 239 로 커짐 (17-5 「높이 고정」 위반) — evidence aa-01 | usability:예측가능성 · usability:일반화 가능성 | migrating 블록이 migrate 높이를 이어 받게 | prototype-builder |
| aa-02 | home.login-nudge 외 띠 4종 | 띠 닫기 버튼 안이 비어 X 가 안 보임 (innerHTML "") — 권유 띠를 치울 길이 숨음 | usability:서비스 주도권 · usability:행동유도성 · ui-detail:H | CloseButton 에 닫기 아이콘 | prototype-builder |
| aa-03 | settings.signed-in.logout-erase-warning | 끝까지 스크롤해도 흐림이 남아 「먼저 기록 내보내기」가 흐리게 보임 — evidence aa-03 · dom-notes | ui-detail:L · usability:사전방지성 · prd | 스크롤 끝에서 흐림 걷기 / 아래 여백 | prototype-builder |
| aa-04 | login.migrate-done (merged-menu) | 합침 안내가 360 에서 6줄 · 문장 구분 없음 (규칙 최대 3줄) | writing:원칙7 · ui-detail:G · pyramid-2 | 두~세 줄 한 문단으로 줄이기 | ux-writer |
| aa-05 | settings.signed-in.delete-all-final-signed-in | 지우기 서버 실패에 「저장하지 못했어요」 (임시 키) | writing:원칙8 · usability:오류감지성 · pyramid-2 | 지우기 실패 전용 키 | ux-writer → prototype-builder |
| aa-06 | login.migrate-done (이동) | 기록함에서 로그인을 끝내도 뒤로 가기 한 번 = 설정 (규칙 ⑤) | usability:예측가능성 · prd | 규칙 ⑤ 「연 곳으로」 변경 + 구현 | rules-builder (👤 재승인) |

## Minor
| id | 화면.상태 | 지적 | 근거 태그 | 담당 |
|---|---|---|---|---|
| aa-07 | settings.signed-in.logout-erase-warning | 체크 켜짐이 체크 표시 없는 검은 네모 (Indicator 없음) | usability:친숙성 · ui-detail:L | prototype-builder |
| aa-08 | home.login-nudge 외 | 띠 글에 행동 말 밑줄 단서 없음 · logged-out-faint 「로그인」만 밑줄 없음 | ui-detail:H · law:유사의 법칙 | ux-writer |
| aa-09 | home.empty (account-deleted-empty) | 빈 화면 안 줄이 360 에서 3줄 (최대 2줄) | ui-detail:G · writing:원칙5 | ux-writer |
| aa-10 | login.cancelled | 시트 높이 255 < default 274 — evidence aa-10 | usability:예측가능성 · ui-detail:C | prototype-builder |
| aa-11 | login.migrate · cancelled · error | 「남은 방문」 ↔ 「남겨 둔 기록」 ↔ 「로그인 전 기록」 · 「기록은 그대로예요」 ↔ 「이 기기의 기록은 그대로예요」 | writing:원칙6 | ux-writer |
| aa-12 | settings 위험 창 여럿 | 「이 기기의 이 계정 기록」 「이」 겹침 | writing:원칙5 | ux-writer |
| aa-13 | settings.signed-in-sync-pending 외 | 360 줄바꿈 「남겨 / 둔」 · 「로그인 / 전」 · 「둘 / 다」 | ui-detail:G | prototype-builder |
| aa-14 | settings.signed-in.logout-erase-warning | 경고 펼침 때 확정 버튼 5px 움직임 (build-log ④ · 화면 직접 확인 못 함) | usability:예측가능성 | prototype-builder |
| aa-15 | settings.default.delete-all-confirm (hidden-account) | 로그아웃해 둔 계정 기록이 「남는 것」이 아니라 risk-note 로 섬 — 계약(pc-84) ↔ 17-3 어긋남 | prd · usability:예측가능성 | rules-builder |
| aa-16 | settings.signed-in.logout-confirm | 올리지 못한 기록 0건인데 「남는 것」에 그 말이 있음 | writing:원칙8 | ux-writer |
| aa-17 | login.migrate | 아직 묻는 중인데 뒤 설정에 「남겨 둔 기록 5건 · 계정으로 옮기기」 | usability:정확성 | prototype-builder |

## 충족한 것 (혼동 방지 7가지 — 화면에서 제자리 확인)
1. 로그아웃 직후 기록함: home.logged-out 「로그아웃했어요 · 이 기기의 기록은 지우지 않았어요」 + 카카오 로그인 outline · 주 행동 사진 고르기 — 충족 (logged-out-list 띠 · logged-out-faint 줄도 섬)
2. 위험 창 같은 틀: 로그아웃 · 기록 전체 삭제(로그인 전 · 중) · 계정 지우기 · 이 기기에서 지우기 모두 「지워지는 것 / 남는 것 / 되돌릴 수 있나」 순서 · 확정 동사 「로그아웃 · 지우고 로그아웃 · 기록 지우기 · 계정 지우기 · 계속 지우기」로 갈림 — 충족 (aa-15 한 곳 어긋남)
3. 설정 한눈 요약: 「계정에 n건 보관 · 사진은 이 기기에만 · 아직 올리지 못한 기록 n건 · 이 기기에 남겨 둔 기록 n건」 — 충족 (aa-13 줄바꿈)
4. 옮기기 화면: 건수 + 최근 3줄 + 합침 미리 알림 + 옮기지 않으면 안내 — 충족 (aa-11 용어)
5. 완료 화면 「기록은 계정에, 사진은 이 기기에만 보관해요」 상자 — 충족 (aa-04 합침 안내 길이)
6. 다른 기기 사진 자리 설명 — 충족 (그림과 겹침 없음, 360 포함)
7. 「이 기기에서 기록도 지우기」 경고 + 먼저 내보내기 — 서지만 내보내기 링크가 흐림 아래 (aa-03) · 체크 표시 없음 (aa-07)

## 사용자 결정이 필요한 것
- 카카오 버튼: 심볼 파일(`public/assets/2d-graphic/logo/login-social-kakao-mark.svg`)이 없어 글자만 · 노랑 면 ↔ 시트 면 1.26:1 (규칙 17-1 의 사용자 확인 항목 — 공식 리소스를 넣을지, 면 대비를 이대로 둘지)
- aa-06: 로그인 끝난 뒤 뒤로 가기의 도착 — 이력 규칙 ⑤를 「연 곳으로」로 바꾸려면 설계 변경 → 재승인
- aa-15: 로그아웃 상태 기록 전체 삭제 창에서 「로그아웃해 둔 계정 기록」을 「남는 것」 줄로 세울지 (규칙 17-3 ↔ flows pc-84)

## 회귀 (공통 부품)
search.default(최근 검색어 묶음) · map.default · nearby.default · place-detail.default(PhotoSlot) · onboarding.default · home.demo-edited(예시 모드 — 띠 · 계정 요소 없음) 360 · 390 대표 캡처 확인 — 새 지적 없음.

## 진행 기록
- 23:12 해시 일치 확인 · build-log 끝 묶음 · design-rules 17절 · decisions.md · fixtures.ts 읽음
- 23:25 login 8상태 + skip-migrate-toast 캡처 확인 · measure aa-01
- 23:45 settings 6상태 · 위험 창 · 토스트 · home 새 상태 · photo-unavailable 캡처 확인 · fx 촬영 · DOM 확인
- 이후 픽스처 12종 · 회귀 대표 장면 확인 · measure aa-02 · aa-03 · aa-10 · 서버 실패 토스트 촬영 · 판정 파일 작성

# 핵심 시나리오

> 표기: 「보조」 = 주 행동이 아닌 곁 행동(screens.json 에는 주 행동만 적는다). 근거 태그는 원본 기획문서(refeat-01~03) 항목이며, 사용자 결정은 `user-decision` 으로 따로 적는다.
> 반응형 기준(user-decision): 지원 폭 360~390px(모바일만, 데스크톱 대상 아님). 한 코드가 창 너비로 배치를 바꾸는 반응형이며, 모든 화면을 mobile(390) · mobile-min(360) 두 크기로 캡처·검수한다. 360에서 글자 잘림·가로 스크롤·겹침이 없어야 한다.

## 용어 사전 (QA 2026-12-05 · W-01 · W-02 · W-03 — 화면에 보이는 말의 정본)
계약 문장 · 문구가 같은 것을 다른 이름으로 부르지 않게 하나로 정한다. 상태 id · testid · 주소(`needs-check` · `?view=needs-check` 등)는 바꾸지 않는다 — 코드 · 캡처 주소가 끊기지 않게 화면에 보이는 말만 바꾼다. 문구 값 자체는 /write-copy 가 쓴다.
| 개념 | 화면에 보이는 말 | 쓰지 않는 옛 이름 | 규칙 |
|---|---|---|---|
| 식당이 안 정해져 정해 주길 기다리는 방문 | **식당 미정** | 확인 필요 · 장소를 못 찾음 · 식당을 아직 정하지 못한 방문 | 꼬리표 · 「식당 미정 n건」 묶음 · 「식당 미정」 보기 · 띠 · 토스트가 모두 이 이름 하나이고 **정해 주길 기다리는 방문만** 뜻한다. 목록 카드의 이름 자리는 가게 이름 모양이 아니라 흐린 안내(「어느 식당인지 정해 주세요」 꼴)이고 꼬리표는 이 방문에만 붙는다. **세는 규칙(pc-162): 꼬리표 「식당 미정」이 붙은 카드 수 = 묶음 숫자 = 「식당 미정」 보기의 카드 수** — 셋은 늘 같다. 「식당 없이 둔 방문」(아래 줄)은 셋 어디에도 세지 않고 보기에도 나오지 않는다 |
| 「식당 없이 두기」로 일부러 둔 방문 | **식당 없이 둔 방문**(방문 상세 제목 · 홈 카드 이름 자리는 흐린 「식당 없음」 꼴) · 토스트는 한 일을 말하는 **「식당 없이 뒀어요」 꼴** | 식당 미정(이 방문에는 쓰지 않는다) | 「식당 미정」과 **뜻이 다른 말**이다 — 정해 주길 기다리는 것이 아니라 사용자가 정하지 않기로 한 방문이라 꼬리표 · 독촉 · 묶음 숫자가 없다. 이름 자리는 가게 이름처럼 보이지 않게 흐리게 둔다. 토스트와 그 뒤 화면 제목은 같은 말 계열이라 서로 부딪치지 않는다(「식당 미정에서 뺐어요」 + 제목 「식당 미정」 짝을 쓰지 않는다). 식당 정하기는 보조로 남아 다시 정하면 일반 방문이 된다. 말 값은 /write-copy |
| 식당 미정 방문의 할 일 | **식당 정하기** | 위치 고르기 · 식당 확인 · 식당 확인하기 | 홈 · 방문 상세 · 근처 · 정리 끝 어디서나 같은 말. **「확인」은 식당을 고르는 일에 쓰지 않는다**(「식당 확인」 · 「식당만 확인하면 끝」 · 「식당을 확인하는 …」 금지 — pc-163). 등록 확인 화면 머리가 「식당 정하기」다 |
| 사진과 영수증이 남기는 것 (first-run 2026-12-27 — 옛 「사진 고른 뒤 세 단계」를 대신) | **사진은 식당을, 영수증은 메뉴를** — 사진 → 식당 후보 · 날짜 / 영수증 → 메뉴 · 가격 | 사진으로 메뉴가 적힌다는 말 · 식당이 늘 자동으로 정해진다는 말 | 온보딩 2쪽 그림 · 본문과 빈 홈 `empty-inputs-line` 이 같은 뜻을 말한다. 사진 쪽 결과는 확정값이 아니라 「식당 후보」로 읽히게 하고(그림 결과 글자 「식당 후보 · 날짜」), 빈 홈 한 줄은 서술어가 있는 문장(「사진으로 식당을 찾고, 영수증으로 메뉴를 적어요」 취지 — pc-263)이다. scan.default 의 `scan-steps` 는 혼자 읽는 목록이다(공유 규칙 폐기). 말 값은 /write-copy |
| 이미 정한 식당의 지도 위치 | **지도 위치 정하기** | 위치 고르기 | 지도 시트(`change-place-from-map`) · 지도에서 연 find-place 길 제목. '식당을 정하는 일'과 '지도에 올릴 위치를 정하는 일'을 가른다 |
| 도장 | **n번째** (붙여 쓴다) | n 번째 | 방문에 붙는 도장은 언제나 '이 방문이 그 식당에 몇 번째인지' 하나만 뜻한다(홈 카드 · 온보딩 1쪽 · 방문 상세 식당 이름 옆 `visit-stamp` · 알림 안 도장). 알림 도장은 알림이 떠올리는 **지난 방문**의 n번째다(pc-168 — 알림에는 도장이 늘 있고 지난 방문 날짜 줄과 붙어 있다). 식당 단위 총 횟수는 도장이 아니라 글자로 말한다(아래 줄) — 지도 핀에도 도장은 없다(D-03 기본안). 한 방문 상세에서 「처음」과 「첫 기록」을 두 도장으로 겹쳐 말하지 않는다(first-saved 는 이름 옆 도장 하나 + 저장 위치 안내 글 · pc-191). 정리 끝 화면(scan.done 계열)의 도장은 「정리 결과를 대표하는 도장(n번째 아님)」 한 곳뿐이다 — 위쪽 결과 그림의 대표 도장 하나이고 안은 글자 없는 인주(인장 무늬만)이며, 숫자는 도장 옆 글자 「다시 간 식당 n곳」이 말한다(pc-208). 카드에는 도장 없이 글자 「n번째」만 둔다(pc-197 · 도장 합계 1). n 은 날짜순으로 그때그때 센 값이라 지난 사진을 정리하면 이미 있던 방문의 번호가 한 칸 밀릴 수 있다(pc-205) |
| 식당 단위 총 횟수 | **n번 갔어요**(도장 없이 글자) | n번 방문 · n 번 방문 | 그 식당에 모두 몇 번 갔는지를 숫자로 말하는 **모든 자리**가 이 꼴 하나다(pc-165): 식당 상세 메타 줄 · 공유 카드 · 온보딩 2쪽 샘플 카드(그림 설명 포함) · 등록 확인 후보 줄(`candidate-visits`) · 식당 찾기 결과 줄 · 검색 결과 줄 · 근처 목록 줄(default · no-location · no-coords) · 지도 핀에 딸린 방문 수(`pin-visits`) · 핀 시트 머리(`pin-sheet-title`) · 지도 묶음 시트 줄 · 「지도에 없는 식당」 시트 줄. 좁은 자리라도 다른 꼴을 따로 두지 않는다(넘치면 말줄임). 지도 핀은 묶음 핀이 「n곳」 알약이고 낱개 핀의 방문 횟수는 이름 꼬리표(`map-pin-tag`) 안 글자(`pin-visits`)이며 도장은 없다(QA 묶음 D D-03 기본안 · pc-187). 방문 상세 배지 「n번째 방문」은 도장과 같은 뜻(이 방문이 n번째)이라 별개의 말이 아니다 — QA 묶음 D(D-01)로 배지는 식당 이름 옆 붉은 도장(`visit-stamp`)으로 올라가 홈 목록과 같은 모양 · 같은 글 「n번째」가 된다. 지도 핀에 딸린 방문 수(`pin-visits`) · 핀 시트 머리 · 묶음 시트 줄 · 「지도에 없는 식당」 시트 줄은 모두 이 꼴 글자 그대로다(도장이 아니라 글자 — 4-1 · 23-8 · 23-3 그대로 지킨다) |
| 기록함 | **기록함** | 최근 방문(홈 제목) | 홈 화면의 이름이다. 제목 「기록함」 + 부제 「최근 방문 순」(목록이 있을 때). 「기록함으로」 · 「기록함 보기」 · 「기록함에서 …」는 모두 이 화면을 가리킨다. **쓰는 기준(pc-166):** 일을 마치고 돌아가는 자리(방문 상세 하단 · 로그인 옮기기 끝 · 소개의 사진 접근 거절 · 비어 있는 scan)는 「기록함으로」, 방금 저장된 것을 새로 보러 가는 자리(정리 끝 scan.done · done-first-saved)와 오류에서 길을 여는 자리(map.error `error-open-home`)는 「기록함 보기」. 한 자리에서 두 말을 섞지 않는다 |
| 소개 건너뛰기 | **나중에 할게요** | 건너뛰기 | 소개 1 · 2 · 3쪽 모두 같은 말 |
| 개인정보 안내 | 한 줄 요약 + 「자세히」 | 4문장 상시 노출 | 영수증(`receipt-ocr-notice`) · 등록 확인의 위치 전송(`location-send-notice`) 모두 접힘이 기본이고 처음 한 번 펼쳐 보이지 않는다. **요약 줄 규칙은 두 화면이 하나다(pc-169):** 「저장하지 않는다」(위치는 「먹었지 서버에는」을 밝힌다 — 이 기기의 방문 기록에는 남으므로, pc-250) + 「밖으로 보낸다는 사실」(영수증은 사진을 글자 읽기 서비스로, 위치는 식당 찾는 서비스로)을 한 줄에 함께 담고, 받는 곳 이름 · 보내는 값의 자세한 말은 펼친 쪽에 둔다 |

## F1 · 첫 실행 온보딩과 사진첩 스캔 (prd: SCR-01 스플래시·온보딩 · SCR-02 사진첩 스캔 · UF-01 · F3 상세 8)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | onboarding | default | 앱 이름 · 한 줄 정의 · 「그 집에서 뭘 먹었더라」 제목 · 짧은 본문(도장 풀이 포함)을 읽고 「다음」. 보조: 「나중에 할게요」 → 기록함 (쪽 이동은 F1-c) | onboarding |
| 2 | onboarding | page-2 | 「사진은 식당을, 영수증은 메뉴를」 — 사진 → 식당 후보 · 날짜, 영수증 → 메뉴 · 가격이 나란한 두 열(각 열은 재료 → 채워진 칸, 위에서 아래)로 선 그림(`onboarding-inputs`)을 보고 「다음」. 공유 소개는 없다. 보조: 「나중에 할게요」 · 「이전」 | onboarding |
| 3 | onboarding | page-3 | 「고른 사진만 읽어요」 안내를 읽고 주 버튼 「사진 고르기」(`start-photo-pick`) — 안드로이드 앱이면 F27 의 안내가 먼저 열릴 수 있다. **두 장 이상**이면 일괄 만들기로. 고르기 창을 닫으면 page-3 에 머문다(Q-045 의 ?page=3 유지). 보조: 「나중에 할게요」 · 「이전」 | scan |
| 3-a | onboarding | page-3 | **한 장만** 고르면 등록 확인(「식당 정하기」)으로 간다 — 「사진 고르기」는 어디서나 같은 규칙이다(Q-093). 이 규칙은 화면에서 미리 설명하지 않는다 | register-confirm |
| 3-b | onboarding | page-3 | (영수증으로 시작) 로그인이 필요하다는 한 줄(`receipt-login-hint`)을 읽고 「영수증으로 남기기」(`start-receipt`) — 로그인 전이면 F3-i 의 login-required. 뒤로 가면 page-3 | receipt |
| 4 | scan | loading | 진행률과 찾은 방문 수를 보며 기다린다 | scan |
| 5 | scan | done | 결과 제목에 「저장됐어요」 취지가 있고 결과 요약(숫자 — loading 이 센 값 그대로 · 다시 간 기록이 있으면 대표 도장 + 「다시 간 식당 n곳」 · 찾은 방문 카드 목록 · 식당 미정이 있으면 「식당 미정 n건」 사실 한 줄 — Q-042 · 말은 ux-writer · 아래 F1-d)을 보고 「기록함 보기」 꼴의 주 버튼으로 기록함 화면에 간다. 공개본 첫 실행이면 첫 기록이 스캔으로 생긴 것이므로 done-first-saved 로 열린다(다시 보기로 연 소개에서 기록이 이미 있으면 done) — F12-a 단계 3 | home |
| 6 | home | default | 첫날부터 채워진 기록 카드를 본다 | - |

## F1-a · 소개를 건너뜀 (prd: SCR-01 · F3 상세 8 · AC-F3-17/21)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | onboarding | default | 첫 장(또는 page-2 · page-3 어느 장이든)에서 「나중에 할게요」(세 장 모두 같은 말)를 누른다. 아무것도 남지 않고, 이력은 대체되어 뒤로 가도 소개로 돌아오지 않는다 | home |
| 2 | home | empty | 입력 안내 한 줄(`empty-inputs-line`)과 「고른 사진만 읽어요」를 읽고 「사진 고르기」(주) 또는 「영수증으로 남기기」(`start-receipt`, 로그인 필요 한 줄 곁)로 시작한다. 처음 쓰는 사람에게는 변경 안내 띠가 없다(F26) | register-confirm |
| 2-a | home | empty | (영수증으로) `start-receipt` 를 누른다. 뒤로 · 취소하면 빈 홈 | receipt |

(웹 공개본은 빈 기록으로 시작하므로 F1 단계 6 · F1-a 의 home 은 기록이 생기기 전이면 home.empty 다 — 아래 「공개본 기본 출발」)

## F1-g · 영수증으로 첫 기록 (prd: SCR-06 · SCR-01 · UF-03 · first-run 2026-12-27 · pc-258 · usability:예측가능성 · law:멘탈 모델)
영수증만 있는 사람이 방문이 하나도 없는 채로 첫 기록을 남기는 길이다. 「방문이 먼저 있어야 하나」 하고 멈추지 않는다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | empty | 로그인 필요 한 줄(`receipt-login-hint`)을 읽고 「영수증으로 남기기」(`start-receipt`)를 누른다. 온보딩 3쪽(page-3)의 같은 버튼도 같은 길이다 | receipt |
| 2 | receipt | login-required | 「카카오로 로그인」(`login-for-receipt`) | login |
| 3 | login | default | 로그인한다(F-로그인 계약 그대로). 끝나면 receipt 로 돌아온다(F3-i 2-a). 이번 달 한도면 limit-reached 로 열리고 「메뉴 직접 적기」(`add-menu-by-hand`)로 간다(0건이면 시트 없이 새 방문의 고치기) | receipt |
| 4 | receipt | default | 「영수증 찍기」 또는 「사진에서 고르기」 | receipt |
| 5 | receipt | result | 메뉴 · 금액을 확인한다. 지금 보관함에 붙일 방문이 **0건**이면 주 버튼(`attach-receipt` 그대로)의 이름이 「이 영수증으로 기록 남기기」 취지가 되고, 붙일 방문 시트(`visit-picker`)를 건너뛰어 새 방문을 만든다. 「붙일 방문 고르기」는 쓰지 않는다 | visit-detail |
| 6 | visit-detail | unmatched | 영수증의 메뉴 · 금액 · 결제 시각이 든 첫 기록을 본다. 「식당 정하기」를 누른다(영수증 속 가게 후보가 있으면 맨 위 — F3-j) | register-confirm |
| 7 | register-confirm | find-place | 식당을 고른다(후보 칸이 있으면 find-place-receipt) | visit-detail |

- 계정에 이미 방문이 있는 사람(새 휴대폰 등)은 0건이 아니므로 평소 길(F3 단계 4 「붙일 방문 고르기」)이다. 식당 빈 방문도 1건으로 센다.
- 로그인하지 않고 「메뉴 직접 적기」를 고르면 F3-i 2-b 그대로다. 지금 보관함이 0건이면 login-required · limit-reached 의 「메뉴 직접 적기」도 붙일 방문 시트 없이 새 방문의 고치기(visit-detail.editing-no-menu)로 바로 간다(pc-271 · 픽스처 receipt.limit-reached `zero-records`).
- 캡처 픽스처: receipt.result `first-record`.

## F1-c · 소개 쪽 이동 — 밀기 · 점 · 이전 (prd: SCR-01 · QA 2026-12-05 O-07 · M-04 · usability:사용자 통제와 자유 · usability:예측가능성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | onboarding | default | 손가락으로 왼쪽으로 밀어 둘째 장으로 간다(손을 따라 움직이다 놓으면 넘어간다). 「다음」 대신 쓰는 같은 이동이다 | onboarding |
| 2 | onboarding | page-2 | 오른쪽으로 밀거나 「이전」(`prev-page`)을 눌러 앞 쪽으로 돌아간다 | onboarding |
| 3 | onboarding | default | 쪽 점(`onboarding-dot-3`)을 눌러 셋째 장으로 바로 간다 | onboarding |
| 4 | onboarding | page-3 | 새로고침하거나 주소 ?page=3 을 직접 열어도 셋째 장이 열린다(1 · 범위 밖 · 숫자가 아닌 값은 1쪽, `?state=` 주소가 ?page 와 다르면 `?state=` 가 이긴다). 어느 이동이든 이력은 쌓이지 않는다(replace) | - |

세 쪽은 같은 골격이다(qa-ov · law:제이콥의 법칙 · usability:일반화 가능성 — first-run: 글씨 배율이 커지면 그림 틀이 함께 줄고 그래도 넘치면 본문 쪽이 스크롤한다): 그림 틀 높이 · 판 · 제목 시작 y 가 쪽마다 같아, 넘겨도 시선이 제목을 다시 찾지 않는다. 쪽마다 본문 길이가 달라도 빈자리를 채우려 늘이지 않는다(1쪽도 같다). 하단은 1 · 2쪽은 주 버튼이 화면 아래에 붙고, 3쪽은 보조 버튼과 로그인 안내 줄 높이만큼 주 버튼이 올라간다. 쪽 점은 세 쪽 모두 주 버튼 바로 위다. 쪽이 바뀐 직후 아주 짧은 동안(값은 design-rules 30-2)은 하단 버튼 누름을 무시해, 연달아 누름으로 3쪽 버튼이 잘못 눌리지 않게 한다. 맨 윗줄(왼쪽 1쪽은 앱 이름 · 2 · 3쪽은 「이전」 / 오른쪽 「나중에 할게요」) · 한 줄 정의 슬롯 · 하단 줄은 밀어도 고정이고 그림 틀 · 제목 · 본문만 넘어간다. 고정 줄 안 1쪽 전용 표시(아이콘 + 앱 이름 · 한 줄 정의)는 넘김이 확정될 때 한 번만 「이전」 · 빈 슬롯으로 바뀌고, 끄는 중 · 놓아서 되돌아올 때는 바뀌지 않으며 점 · 「이전」 · 「다음」으로 넘길 때도 같다(바꾸는 방식은 /rules 몫 — pc-182). 2 · 3쪽 윗줄 아래 한 줄 정의 자리는 비어 있으나 정의 줄은 윗줄에 바짝 붙고 본문보다 크지 않아 작게 잡는다(pc-181). 「나중에 할게요」는 맨 윗줄 오른쪽 한 곳뿐이고 하단 줄에는 없다(pc-180).

밀기 · 점 · 「이전」은 주 행동이 아니라 곁 이동이다 — 밀기를 못 쓰는 사람도 점 · 「이전」 · 「다음」으로 같은 곳에 닿는다.

## F1-b · 사진 속 위치 읽기를 거절해도 기록한다 — 안드로이드 앱 (prd: SCR-01 · EX-01 · first-run 2026-12-27 — 옛 「사진 권한 없이 시작」 · onboarding.permission-denied 를 대신)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | onboarding | page-3 | 「사진 고르기」 → 안내 시트에서 「위치 없이 고르기」(`photo-location-skip`) 또는 「계속」 뒤 시스템 창에서 허용 안 함 → 예전 사진 선택기에서 한 장 | register-confirm |
| 2 | register-confirm | photo-location-off | 「사진 속 위치를 읽지 않았어요」라는 사실과 허용하면 무엇이 되는지를 읽고 「이름으로 찾기」 | register-confirm |
| 3 | register-confirm | find-place | 상호명으로 찾아 한 줄을 고른다 | visit-detail |

다음 고르기: 시트를 지난 뒤의 고르기는 마지막 시스템 창의 답으로 가른다: 허용(전체 · 제한)했다가 만료됐으면 시트 없이 시스템 요청 · 「허용 안 함」 또는 「위치 없이 고르기」면 자동으로 다시 묻지 않고 예전 사진첩 · 사용자가 직접 누를 때만 다시(flows F27 · pc-266).

## F2 · 음식 사진으로 방문 남기기 — 탭 2회 이하 (prd: SCR-03 기록함 · SCR-04 등록 확인 · UF-02)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 기록 남기기에서 「사진」을 고른다 | register-confirm |
| 2 | register-confirm | default | 식당 후보 3개 중 하나를 탭한다. 등록 확인은 방문 상세로 바뀌어 들어간다(replace — 같은 화면 이력이 쌓이지 않는다, Q-045) | visit-detail |
| 3 | visit-detail | default | 방금 만든 방문을 확인한다. 하단에 토스트 「{식당} 방문으로 남겼어요」 + 되돌리기가 선다 (Q-020 · 결과 토스트 절). 이 브라우저의 첫 기록이면 first-saved — F12-a | - |

기록 남기기 시트 「사진」도 F2-c 와 같은 장수 규칙을 따른다 — 한 장이면 register-confirm, 두 장 이상이면 scan (pc-42 · llm-inferred, F2-c 와 같은 근거). 기록이 있든 없든 「사진 고르기」는 같은 방식으로 움직인다.

(기록함이 비어 있는 home.empty 에서는 기록 남기기 시트가 없고 사진(주 행동 start-photo-pick — 아래 F2-c) · 영수증(보조 start-receipt — F1-g) 두 길이다)

## F2-a · 위치를 알 수 없는 오래된 사진 (prd: SCR-04 · EX-02 · 2단계 C 묶음)
사진에 위치가 없고 **방금 찍은 사진이 아닐 때**의 길이다(방금 찍은 사진은 F2-a3). 사진에 찍은 시각이 없거나 믿을 수 없을 때(파일 날짜가 고른 순간으로 바뀜 · 지금보다 뒤 시각)도 방금이 아니므로 이 길이다(pc-98). 지금 있는 곳은 그 식당이 아니므로 「지금 위치로 찾기」를 내지 않고 이름 찾기가 주 행동이다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | register-confirm | empty | 「사진에서 위치를 찾지 못했어요」 취지 제목을 읽고(원인은 단정하지 않는다 — pc-253) 식당 직접 찾기를 연다 | register-confirm |
| 2 | register-confirm | find-place | 상호명으로 찾아 한 줄을 고른다 | visit-detail |

## F2-a2 · 위치는 있는데 근처에 후보가 0곳 (prd: SCR-04 · EX-02 · Q-025)
사진에 위치는 있고 조회도 성공했으나 근처 식당이 0곳인 경우(조회가 **실패**한 것은 여기가 아니라 F2-a5 의 error). F2-a 의 empty(위치 없음)와 문구가 달라야 한다 — 위 원장에 위치가 보이는데 아래가 위치를 모른다고 말하면 안 된다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | register-confirm | no-candidates | 「사진 찍은 곳 근처에서 식당을 찾지 못했어요」 취지의 안내를 읽고 식당 직접 찾기를 연다 | register-confirm |
| 2 | register-confirm | find-place | 상호명으로 찾아 한 줄을 고른다. 사진 위치는 있으므로 목록은 사진 위치에서의 거리와 거리순을 그대로 보이고 「가장 가까워요」 표시만 뺀다(50m 안 후보가 0곳이라 가까운 곳을 짚을 수 없다 — pc-62, 50m 밖에서 먹은 사람은 거리로 알아본다). 위치가 없는 사진(F2-a)만 거리 없이 자주 간 곳 순이다 (Q2-020 · F5-c 와 같은 모양) | visit-detail |

## F2-a3 · 위치 없는 방금 찍은 사진 — 지금 위치로 찾기 (prd: SCR-04 · 2단계 C 묶음 결정 2 · ref:kakaogolf ux-15 · usability:사용자 주도권)
휴대폰 브라우저는 사진을 고를 때 위치를 지우는 일이 많다. 방금 찍은 사진이면 지금 있는 곳이 곧 식당 근처이므로 이름을 치기 전에 한 번의 탭으로 후보를 받는다. **「방금 찍은 사진」 = 사진 찍은 시각(`takenAt` — 그 방문의 일시로 쓰는 값과 같은 값)이 화면을 연 순간의 기기 시각부터 거꾸로 2시간 안**(사용자 결정 2026-11-23 · 같은 방문 묶음 기준과 같음, pc-98). 찍은 시각이 없거나 지금보다 뒤이면 방금이 아니다 → F2-a(empty). 위치를 못 쓴다고 이미 알면 이 길의 첫 칸은 empty-recent 가 아니라 locate-denied 다(F2-a4 단계 0).
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | register-confirm | empty-recent | 「사진에서 위치를 찾지 못했어요」 사실 한 줄을 읽고 주 행동 「지금 위치로 찾기」(`use-current-location`)를 누른다. 단추 곁에 위치 전송 고지 한 줄(`location-send-notice` — 「위치를 보내요 · 먹었지 서버에 저장하지 않아요」 취지, pc-104 · pc-250)이 있어 누르기 전에 읽힌다. 보조 「이름으로 찾기」(`search-place`)도 같은 화면에 있다. 뒤로 가기는 화면을 벗어난다(첫 칸 — F2-b 규칙, 식당 빈 방문이 남는다) | register-confirm |
| 2 | register-confirm | loading | 브라우저의 위치 허용 물음에 답하는 동안 · 후보를 구하는 동안 기다린다(두 대기가 한 모양이다). 주 행동은 없고 보조 「이름으로 찾기」(`search-place`)가 있어 기다리다 그만둘 수 있다. 뒤로 가기는 방문을 만들지 않고 empty-recent 로 돌아간다(진행 중 요청은 버린다). 허용 물음에 일정 시간 답이 없으면(값은 /rules · 구현 몫) 3-b 의 locate-denied `timeout` 으로 넘어간다 — 끝나지 않는 loading 은 없다 (pc-100). 위치를 보낸 칸이라 목록 자리 위에 고지 줄(`location-send-notice`)이 선다(pc-106) | register-confirm |
| 3 | register-confirm | default | 목록 바로 위의 「지금 위치 기준」 한 줄(`current-location-basis`)로 거리가 지금 있는 곳에서 잰 것임을 읽는다. 「가장 가까워요」 표시와 「이 사진은 …에서」 요약 문장은 없다(pc-97 — 이미 식당을 떠났을 수 있어 가까운 줄이 식당처럼 읽히지 않게 한다). 기준 줄이 위에서 먼저 읽히고 고지 줄(`location-send-notice`)은 그 바로 아래 더 작고 약한 보조 한 줄로 붙는다 — 같은 회색 줄 둘이 서로 묻히지 않는다(pc-106). 후보 줄(이름 · 거리 · 주소)에서 하나를 탭한다 — 이후는 F2 단계 2 와 같다. 뒤로 가기는 empty-recent 로 돌아간다 | visit-detail |
| 3-a | register-confirm | no-candidates | (근처 0곳) 「지금 있는 곳 근처에서 식당을 찾지 못했어요」 취지 안내를 읽고 이름으로 찾기를 연다(문구는 사진 위치 기준의 F2-a2 와 분기). 위치를 보낸 칸이라 안내 위 같은 자리에 고지 줄이 선다(pc-106). 뒤로 가기는 empty-recent 로 돌아간다 | register-confirm |
| 3-b | register-confirm | locate-denied | (위치를 못 씀) F2-a4 | register-confirm |
| 4 | register-confirm | find-place | 이름으로 찾기를 눌렀다면 상호명으로 찾아 한 줄을 고른다(F2-a 단계 2 와 같다). 지금 위치 길(default · no-candidates · error)에서 연 것이면 방금 구한 지금 위치로 입력 전 목록과 검색 결과에 거리와 가까운 순을 유지한다(no-candidates 출신 find-place 와 같은 규칙, pc-62 · pc-108). 뒤로 가기는 그것을 연 상태(empty-recent · locate-denied · 지금 위치 default · no-candidates · error)로 돌아간다 | visit-detail |

뒤로 가기 한 줄 (pc-99): 지금 위치 길의 loading · locate-denied · default · no-candidates · error 는 모두 한 단계 앞 empty-recent 로 돌아가고 방문은 만들지 않는다. empty-recent 에서 한 번 더 뒤로 가야 화면을 벗어나 식당 빈 방문이 남는다(F2-b).

이력 규칙 (한 줄, pc-105 — receipt 이력 규칙 pc-55 와 같은 방식): 「지금 위치로 찾기」(`use-current-location`)를 누르는 순간 empty-recent 위에 이력 한 칸(주소 `?mode=current-location`, 이름은 구현 몫)을 쌓는다. 그 칸 안의 상태 바뀜 — loading → default · no-candidates · locate-denied · error, 「다시 시도」(`retry-locate` · `retry-place-search`)로 loading 다시 가기 — 은 모두 그 칸을 **replace** 한다. 그래서 「다시 시도」를 몇 번 눌러도 뒤로 가기 횟수가 늘지 않고, 상단 <, 브라우저 · 휴대폰 제스처 뒤로 가기는 모두 한 번에 empty-recent 이며(진행 중 요청은 버린다) 거기서 한 번 더 가야 화면을 벗어난다. 그 위의 find-place(`?mode=find-place`)는 한 칸을 더 쌓고, 뒤로 가기는 그것을 연 칸(지금 위치 default · no-candidates · locate-denied · error)으로 돌아간다. loading 에서 「이름으로 찾기」를 누르면 요청을 버리고 current-location 칸을 되감은(history.go(-1)) 뒤 empty-recent 위에 find-place 를 쌓는다 — 돌아와도 끝난 요청이 되살아나지 않고 뒤로 가기는 empty-recent 다. empty-recent 에서 바로 연 find-place 는 empty-recent 로 돌아간다. 누르기 전에 알고 바로 연 locate-denied(`blocked-known` · `unsupported`)는 칸을 쌓지 않는 첫 칸이다(뒤로 가기 = 화면을 벗어남).

## F2-a4 · 위치를 쓸 수 없음 — 막다른 길 없음 (prd: SCR-04 · EX-16 · 2단계 C 묶음 · usability:오류회복성)
이유별 모양은 상태를 늘리지 않고 locate-denied 의 픽스처로 나눈다(캡처 시나리오 절). 네 이유(거절 · 차단 / 닫음 / 미지원 / 시간 초과) 모두 주 행동은 「이름으로 찾기」(`search-place`)다. 다시 시도(`retry-locate`)가 서는 것은 **닫음 · 시간 초과뿐**이고 미지원 · 차단에는 없다(다시 해도 같다 — 캡처 시나리오 표와 같다, pc-101).
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 0 | register-confirm | locate-denied | (위치를 못 쓴다고 누르기 전에 아는 경우) 위치 권한이 차단이라고 브라우저가 알려 주거나 · 위치 기능이 없는 브라우저이거나 · 이 앱을 연 동안 같은 이유로 막힌 적이 있으면, 방금 찍은 사진이어도 empty-recent 를 거치지 않고 이 모양(`blocked` · `unsupported`)으로 바로 열린다 — 누를 때마다 같은 곳으로 끝나는 헛걸음을 없앤다. 이유 한 줄 + 주 행동 「이름으로 찾기」. 앞 상태가 없으므로 뒤로 가기는 화면을 벗어난다(식당 빈 방문이 남는다) | register-confirm |
| 1 | register-confirm | locate-denied | (「지금 위치로 찾기」를 누른 뒤) 위치를 못 얻은 이유를 한 줄로 읽는다 — 차단(설정에서 허용하는 방법 한 줄, 다시 시도 없음) / 거절 · 묻기 창을 닫음(보조 「다시 시도」 `retry-locate` → loading) / 시간 초과 · 허용 물음 무응답(다시 시도 있음) / 이 브라우저가 위치를 못 구함(다시 시도 없음). **거절과 닫음을 브라우저가 가르지 못하면 닫음(`dismissed`) 모양으로 둔다** — 다시 시도를 눌러도 바로 같은 화면으로 돌아올 뿐 잃는 것이 없다. 뒤로 가기는 empty-recent 로 돌아간다 | register-confirm |
| 2 | register-confirm | find-place | 주 행동 「이름으로 찾기」로 상호명을 찾아 한 줄을 고른다. 뒤로 가기는 locate-denied 로 돌아간다(앞 상태) | visit-detail |

(nearby 의 위치 물음 · 거절은 F6 · F6-a 가 따로 맡는다 — 같은 브라우저 위치 권한이지만 화면이 다르다)

## F2-a5 · 장소 조회가 실패함 · 요청 수 제한 (prd: SCR-04 · EX-02 · 2단계 C 묶음 결정 4 · usability:오류회복성 · usability:예측가능성)
조회 실패는 「근처에 식당이 없다」가 아니다 — 0곳(F2-a2 · find-place-empty)으로 말하면 거짓이 되므로 따로 서고 같은 일이 다시 되는 길을 준다. 로그인하지 않아도 검색되므로 같은 모양이 로그인 전에도 선다. 이유별(연결 끊김 · 서버 실패 · 요청 수 제한) 모양은 픽스처로 나누고 문구만 분기한다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | register-confirm | loading | 후보를 구하는 동안 기다린다 (사진 위치 · 지금 위치 어느 쪽이든) | register-confirm |
| 2 | register-confirm | error | 「식당을 불러오지 못했어요」 취지 안내를 읽고 주 행동 「다시 시도」(`retry-place-search`)를 누른다 → loading 으로 되돌아가 같은 위치로 다시 구한다. 안내 아래 「나가도 방문은 남아요」 취지 한 줄(`leave-keeps-note` — find-place-empty 와 같은 사실, pc-99). 위치를 보낸 칸이라 사진 위치 길 · 지금 위치 길 모두 안내 위 같은 자리에 고지 줄(`location-send-notice`)이 선다(pc-106). 요청 수 제한이면 「잠시 뒤에 다시 해 주세요」 취지로 알리고(기다리면 풀린다고 말한다 · 응답이 기다릴 시간을 주면 안내에 쓴다) 같은 단추를 쓴다. 그 시간이 지나기 전에 누르면 서버를 부르지 않고 같은 안내를 다시 보인다 — 단추를 막지 않는다(막으면 이 칸에 남는 길이 없다). **기다리는 동안 누르면(pc-107)**: 서버는 부르지 않되 받아들여졌음을 보인다 — 안내 줄의 남은 시간을 지금 값으로 새로 고치고 안내 줄을 잠깐 다시 강조한다(모양 · 시간은 /rules 몫 · 움직임 줄이기 설정에서는 값 갱신만 · 화면 읽기 프로그램에는 안내 줄을 다시 읽게 한다). 응답이 기다릴 시간을 주지 않았으면 정해 둔 기본 대기(값은 /rules · 구현 몫)를 같은 규칙으로 쓴다 — 「다시 시도」가 곧바로 같은 제한 안내로 되돌아오는 길은 없다. 시간이 지나면 실제로 다시 구한다 (pc-102). 나가면 새 사진은 Q-019 규칙대로 식당 빈 방문이 남는다 | register-confirm |
| 3 | register-confirm | find-place-loading | (이름 찾기 중) 입력칸은 그대로 두고 목록 자리만 불러오는 모양이다. **검색을 부르는 때(pc-102)**: 글자마다 부르지 않는다 — 2글자 이상일 때 입력을 잠시 멈춘 뒤 한 번(시간 값은 /rules · 구현 몫), 또는 키보드의 검색 · 엔터를 누르면 기다리지 않고 바로 한 번. 한 글자 이하이면 부르지 않고 입력 전 목록을 그대로 둔다. 새 입력이 오면 앞 요청의 결과는 버리고 같은 글자로 연달아 다시 부르지 않는다. 요청 수 제한 값은 한 사람이 보통으로 써서는 닿지 않게 고른다(구현 몫) | register-confirm |
| 4 | register-confirm | find-place-error | 검색이 실패하면 입력한 글자는 그대로 두고 목록 자리에 실패 안내와 「다시 시도」(`retry-place-search`)가 선다 — 요청 수 제한은 문구만 다르고 error 와 같은 기다림 규칙(기다릴 시간을 안내에 씀 · 그 전에 눌러도 서버를 부르지 않고 받아들여졌음을 보임 · 기본 대기)을 따른다. **입력으로 부르는 검색에도 같다(pc-107)**: 기다리는 동안은 입력을 멈추거나 엔터를 눌러도 서버를 부르지 않고 제한 안내가 그대로 남는다(입력한 글자는 그대로). 입력이 바뀌었다면 기다릴 시간이 지난 뒤 마지막 입력으로 한 번만 부르고, 입력이 그대로면 「다시 시도」를 누를 때 부른다 | register-confirm |
| 5 | register-confirm | find-place-empty | (조회는 성공했으나 결과 0곳) F2-b 와 같다 — 실패와 문구가 서로 달라야 한다 | register-confirm |

뒤로 가기 한 줄: 사진 위치 길의 error 는 앞 상태가 없는 첫 칸(후보 단계)이라 화면을 벗어나는 뒤로 가기이고 F2-b 규칙(식당 빈 방문 남김)을 따른다. 지금 위치 길(F2-a3)의 error 는 앞에 empty-recent 가 있어 거기로 돌아간다(pc-99) — error 는 current-location 칸을 replace 한 것이라 한 번에 돌아가고 「다시 시도」로 loading 을 거쳐도 칸이 늘지 않는다(pc-105). find-place-loading · find-place-error 는 find-place 와 같은 `?mode=find-place` 칸이라 뒤로 가기는 한 단계 앞(default · empty · empty-recent · locate-denied · no-candidates · error)으로 돌아간다. 지금 위치 길에서 연 find-place 는 방금 구한 지금 위치를 쓴다(pc-108).

## 식당 줄의 주소와 같은 식당 판정 (prd: SCR-04 · SCR-08 · 2단계 C 묶음 결정 3 · law:선택적 주의 · usability:예측가능성)
- 후보 줄 · 찾기 결과 줄 · 지금 식당 줄(`current-place-row`)에는 이름 · 거리(위치가 있을 때) 아래에 **주소 한 줄**을 보인다 — 같은 이름의 분점 · 체인점을 알아보게 하는 자리다. 도로명 주소 우선, 없으면 지번, 한 줄 말줄임.
- 식당 상세(place-detail)는 이름 · 분류 줄 아래에 주소 한 줄(`place-address`)을 보인다. 지도에서 보기 · 거리 · 방문 이력은 그대로.
- 기록함 카드 · 방문 상세 · 검색 결과 · 근처(nearby)의 식당 줄에는 주소를 더하지 않는다(줄 밀도 · 360 폭 — 이름이 먼저).
- 주소가 없는 옛 기록의 식당은 주소 줄을 내지 않는다(빈 자리 · 값 없음 표시 없음).
- 카카오 장소 번호가 같은 곳은 하나의 식당이다 — 같은 곳을 두 번 고르면 방문 이력이 한 식당에 쌓인다. 새 식당을 만드는 길은 여전히 없다(EX-11).
- find-place 의 입력 전 목록(pc-103): 위치가 있으면 그 위치 주변 가까운 순, 없으면 자주 간 곳(이 기기 기록) 순이다. 위치도 없고 기록도 0건이면(첫 기록을 만드는 사람) 상태는 find-place 그대로(고를 줄 0 · collection)이고 find-place-empty 를 쓰지 않는다 — 목록 자리에 「식당 이름을 입력해 찾아요」 취지 한 줄(`find-place-hint`)만 둔다. find-place-empty 는 찾는 글자로 결과 0곳일 때만이다(주 행동 `clear-query` 는 지울 글자가 있어야 맞다).
- 위치를 카카오로 보내는 칸에는 같은 고지 한 줄(`location-send-notice`, pc-104 · pc-106)이 선다. **자리 한 문장**: 사진 위치 · 방문 위치 · 지금 위치 어느 쪽이든 위치를 보낸 뒤의 칸(loading · default · no-candidates · error · change-no-others · 위치(사진 · 방문 · 지금 위치)가 있는 find-place 계열)은 입력칸이 있으면 그 아래, 없으면 목록 위의 같은 자리에 한 줄이고(상태가 바뀌어도 자리가 같다), 보내기 전에 누르는 칸(empty-recent)은 「지금 위치로 찾기」 단추 곁이다. 식당 바꾸기 · 위치가 있는 방문의 식당 정하기 길(방문 위치로 후보를 구함)의 default · change-no-others 도 같다(change-no-others 는 지금 식당 줄 아래). 위치를 보내지 않는 칸(empty · 위치 없는 find-place · locate-denied)에는 없다. 지금 위치 default 는 같은 자리에서 기준 줄(`current-location-basis`)이 위에서 읽히고 고지 줄이 그 바로 아래 더 작고 약한 보조 모양으로 붙는다(한 묶음 · 문구가 짧아 한 줄로 합쳐도 되는지는 /write-copy). 팝업 · 동의 체크를 더하지 않는다(영수증 고지 선례).
- 검색(search 화면)은 내 기록만 찾으며 카카오를 부르지 않는다 — 이번 묶음의 장소 검색은 register-confirm 에만 있다. 위치 · 검색어는 서버에 남기지 않는다.

## F2-b · 찾는 식당이 없어 고르지 않고 나감 (prd: SCR-04 · EX-11 · AC-F1-15 · Q-019 user-decision 2026-11-08 · pc-43)
새 사진(방문 id 없음)에서 식당을 고르지 않고 **등록 확인 화면 전체를 벗어날 때만** 그 사진 · 시각으로 「식당 미정」 방문을 남기고 방문 상세 unmatched 로 보낸다 — find-place-empty 아래 「고르지 않고 나가도 방문은 그대로 남아요」 안내가 사실이 되게 계약에 맞춘다.

뒤로 가기 규칙 한 줄 (pc-43 · pc-99): 상단 <, 브라우저·제스처 뒤로 가기는 모두 같다 — find-place · find-place-empty 에서는 **한 단계 앞(default · empty · no-candidates · error · empty-recent · locate-denied)으로 돌아가고 방문을 만들지 않는다**(이력 규칙의 `?mode=find-place` 한 칸). 방문은 그 앞 상태에서 한 번 더 뒤로 가 화면을 벗어날 때 만들어진다 — 앞 상태가 없는 첫 칸(default · empty · no-candidates · error 의 사진 위치 길 · empty-recent · 미리 알고 연 locate-denied)에서만 벗어난다. 지금 위치 길의 loading · locate-denied · default · no-candidates · error 는 먼저 empty-recent 로 돌아가므로 거기서는 방문이 만들어지지 않는다. 근거: 후보 목록을 다시 보려는 사람에게 원치 않는 방문이 생기지 않고(예측가능성), 방문을 남기는 동작이 「화면을 떠난다」는 한 가지 일에만 붙는다. 사진 위치 길의 loading(앞 상태 없음)에서 나가면 후보를 아직 보지 못한 취소라 방문을 만들지 않고 사진 고르기 전 화면(기록함 또는 소개 3장)으로 돌아간다. 지금 위치 길의 loading 은 empty-recent 로 돌아간다. 지금 위치 길의 이력은 `?mode=current-location` 한 칸이고 그 안의 상태 바뀜은 replace 라 뒤로 가기 한 번이 empty-recent 다 — 휴대폰 제스처도 같다(pc-105, F2-a3). 이미 있는 방문의 식당을 정하는 중(방문 id 있음)에 나가면 아무것도 만들지 않고 그 방문 상세로 돌아간다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | register-confirm | find-place | 어느 식당 이름에도 없는 글자로 찾는다 | register-confirm |
| 2 | register-confirm | find-place-empty | 찾는 식당이 없다는 안내(「이 사진은」을 쓰지 않는 문구)를 읽고 글자를 지운다. 새 식당은 만들지 않는다 | register-confirm |
| 3 | register-confirm | find-place-empty | 뒤로 가기를 한 번 누르면 한 단계 앞 상태(default · empty · no-candidates · error · empty-recent · locate-denied)로 돌아간다 — 방문은 아직 만들지 않는다 | register-confirm |
| 3-a | register-confirm | default | (또는 empty · no-candidates) 고르지 않고 한 번 더 뒤로 가기로 화면을 벗어난다 (새 식당은 만들지 않고, 식당 빈 방문 1건이 생긴다) | visit-detail |
| 4 | visit-detail | unmatched | (나간 뒤) 제목은 「식당 미정」이고 꼬리표도 「식당 미정」이며 「식당 미정 n건」에 이 방문이 더해진다. 하단에 토스트 「식당 미정 방문으로 남겼어요」 + 되돌리기(= 이 방문을 만들지 않은 것으로) (Q-020). 이 브라우저의 첫 기록이면 unmatched-first-saved. 이후 식당 정하기(F5-c) · 식당 없이 두기(F5-g) · 지우기(F5-h)를 할 수 있다 | - |

## F2-c · 빈 기록함에서 사진 고르기 — 장수에 따라 길이 갈림 (prd: SCR-03 · SCR-02 · SCR-04 · pc-36)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | empty | 「사진 고르기」(start-photo-pick)로 사진을 고른다(앱은 F27 안내가 먼저일 수 있다). 한 장이면 F2 와 같은 등록 확인으로 간다. 영수증으로 시작하는 길은 `start-receipt`(F1-a 2-a) | register-confirm |
| 1-a | home | empty | 두 장 이상을 한꺼번에 고르면 일괄 만들기로 간다 | scan |
| 2 | scan | loading | 진행률을 보며 기다린다 | scan |
| 3 | scan | done | 결과 요약(카드 목록 · 식당 미정 n건 한 줄 포함 — Q-042 · F1-d)을 보고 기록함으로 간다. 첫 기록이면 저장 안내 한 줄(done-first-saved) | home |

앱의 안내 시트 · 권한 요청: 시트를 지난 뒤의 고르기는 마지막 시스템 창의 답으로 가른다: 허용(전체 · 제한)했다가 만료됐으면 시트 없이 시스템 요청 · 「허용 안 함」 또는 「위치 없이 고르기」면 자동으로 다시 묻지 않고 예전 사진첩 · 사용자가 직접 누를 때만 다시(flows F27 · pc-266).

규칙 근거: 한 장 → register-confirm 은 F2(기록 남기기 시트 「사진」), 여러 장 → scan 은 F1 단계 3(onboarding 의 start-photo-pick 이 scan 으로 이어짐)과 같은 처리를 따른다. 원본 기획문서에 빈 기록함 전용 분기가 따로 적혀 있지는 않아 두 기존 길을 합친 것이다 (llm-inferred — 원본 확인이 되면 그것을 따른다).

## F3 · 영수증으로 메뉴 붙이기 (prd: SCR-06 영수증 촬영·결과 · UF-03)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 기록 남기기에서 「영수증」을 고른다 | receipt |
| 2 | receipt | default | 하단 바의 「영수증 찍기」(`take-receipt`, 메인)로 찍거나 「사진에서 고르기」(`pick-receipt`)로 고른다 — 두 버튼은 같은 폭으로 나란히 있고 같은 목적의 두 경로다 (F-REC · 찍는 길은 F3-d, 고르면 바로 읽기 시작) | receipt |
| 3 | receipt | loading | 읽는 동안 기다린다 | receipt |
| 4 | receipt | result | 메뉴·수량·단가 표를 확인한다. 기록함에서 연 결과는 붙일 방문이 아직 없으므로 **위에 방문 줄을 두지 않고**, 주 버튼 이름을 「붙일 방문 고르기」로 한다(방문이 정해진 것처럼 읽히지 않게 — rv-q23, 근거 usability:예측가능성 · writing:원칙8). 누르면 **붙일 방문 고르기** 시트(overlay `visit-picker`)가 올라온다(붙일 방문이 0건이면 시트 없이 새 방문 — 버튼 이름도 다르다, F1-g) — 영수증 날짜와 가까운 방문이 맨 위 기본 후보, 줄마다 식당 · 날짜, 끝에 새 방문 줄(`visit-picker-new`). 첫 줄에는 `visit-picker-nearest` 표시가 붙는다. 시트는 식당 빈 방문도 그대로 보인다(영수증은 식당 빈 방문에도 붙는다 — 아래 규칙, rv-q24). 붙일 방문을 고른다 (Q-002) | receipt |
| 5 | receipt | result | 고른 방문에 메뉴가 이미 있으면 확인 창(overlay `replace-confirm`)이 뜬다 — `replace-confirm-add` · `replace-confirm-ok` · `replace-confirm-cancel` (제목 `replace-confirm-title`, 설명 `replace-confirm-body` — 계약은 content 키 이름으로 적는다, rv-q71) (확인 없이 덮어쓰지 않는다). 메뉴가 없는 방문이면 확인 없이 붙는다 | visit-detail |
| 6 | visit-detail | default | 붙은 방문을 본다. 하단에 토스트 「영수증을 붙였어요」 + 되돌리기 (Q-020). `visit-picker-new` 를 골랐다면 식당 빈 방문(unmatched)이 열리고 식당을 정할 수 있다 — 영수증 속 가게 후보가 있으면 식당 정하기 맨 위에 보인다(F3-j) | - |

크게 보기 (rv-q28): 결과 상태(result · result-for-visit · result-row-edit)에서 영수증 썸네일(`receipt-thumb-zoom`)을 누르면 사진 크게 보기 창(overlay `thumb-zoom`, `thumb-zoom-dialog`)이 뜨고 `thumb-zoom-close` 로 닫는다. 읽는 중(loading)에는 결과로 넘어가며 창이 사라지므로 두지 않는다.

규칙 (rv-q23 · rv-q24):
- 붙일 방문이 정해져 있는 길(방문 상세의 「영수증 추가」 — F3-b, result-for-visit)만 결과 위에 라벨 「붙일 방문」 + 식당 · 날짜 한 줄을 보이고 시트 없이 바로 붙인다. 기록함 길(receipt.result)은 방문 줄이 없고 주 버튼이 「붙일 방문 고르기」다. 한 화면에서 주 버튼과 위 줄이 같은 질문을 두 번 하지 않는다.
- **영수증은 식당 빈 방문에도 붙는다**(한 규칙). 따라서 붙일 방문 시트는 식당 빈 방문을 빼거나 흐리게 하지 않고, 방문 상세 unmatched · unmatched-first-saved · unmatched-kept 도 「영수증 추가」를 보이며 「식당을 정하면 영수증을 더할 수 있어요」 안내를 쓰지 않는다. 근거: usability:일반화 가능성(같은 일은 같은 규칙) · 영수증의 메뉴 · 금액은 식당과 따로 기록 가치가 있고 나중에 식당을 정해도 붙은 값은 그대로.

## F3-a · 영수증을 읽지 못함 (prd: SCR-06 · EX-03)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | receipt | error | 밝은 곳에서 「다시 찍기」(`retake-receipt`)를 누른다 — 앱 안 촬영 화면(camera)으로 간다. 카메라를 쓸 수 없으면 camera-unavailable (F3-e). 보조: 「사진에서 고르기」(`pick-receipt`) | receipt |
| 2 | receipt | camera | (F3-d 로 이어진다 — camera-starting 을 거쳐) 가이드 프레임에 맞춰 다시 찍는다. error 칸은 default 로 되감긴 뒤 camera 가 쌓인다 (pc-55) | receipt |

## F3-b · 방문 상세에서 영수증 추가 (prd: SCR-06 · UF-03 진입점 「방문 상세의 영수증 추가」)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | default | 「영수증 추가」를 누른다 (보조) | receipt |
| 2 | receipt | default | 「영수증 찍기」로 찍거나 「사진에서 고르기」로 고른다 — 기록함에서 온 길과 같은 화면 · 같은 두 버튼이다 (F-REC · F3-d) | receipt |
| 3 | receipt | result-for-visit | 결과 위의 「붙일 방문」 한 줄(식당 · 날짜)을 확인하고 붙인다 — 붙일 방문이 이미 정해져 있어 시트는 없다. 그 방문에 메뉴가 있으면 `replace-confirm` 확인 창에서 `replace-confirm-ok`(바꾸기) · `replace-confirm-add`(더하기)를 고른다. 버튼 이름도 동작에 맞춘다 (Q-002) | visit-detail |
| 4 | visit-detail | default | 붙은 방문을 본다. 하단에 토스트 「영수증을 붙였어요」 + 되돌리기 (Q-020) | - |

## F3-c · 흐릿하게 읽힌 줄 고치기 (prd: SCR-06 · Q-067)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | receipt | result | 줄을 누른다 — 흐린 줄이든 흐리지 않은 줄이든 같은 고치기가 열린다(흐린 줄은 표시만 다르다, pc-125). 지우기뿐 아니라 메뉴 이름 · 수량 · 단가를 고칠 수 있다 (결정 2026-11-26 — 이름 입력 `row-edit-name`) | receipt |
| 2 | receipt | result-row-edit | 값을 고치고 붙이기로 이어 간다 (F3 단계 4~). 이름을 비운 채 붙이기를 누르면 그 줄에 오류가 보이고 그 줄로 옮겨 간다(방문 상세 editing-invalid 와 같은 규칙 · 붙지 않는다, pc-122). 줄 지우기는 그대로 된다 | receipt |

## F3-d · 영수증 찍기 (prd: SCR-06 · UF-03 · F2 · user-decision 2026-11-08 · F-REC · pc-55)
영수증을 앱 안에서 찍는다. PRD 의 「가이드 프레임 · 촬영 → 확인 2번 · 재촬영 안내」다. 기록함 기록 남기기 시트 「영수증」, 방문 상세 「영수증 추가」(F3-b) 어느 쪽으로 들어와도 같은 화면 · 같은 흐름이다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | receipt | default | 하단 바 오른쪽 채운 버튼 「영수증 찍기」(`take-receipt`)를 누른다 (왼쪽 테두리 「사진에서 고르기」와 같은 폭) | receipt |
| 1-a | receipt | camera-starting | 권한 확인(브라우저 창)을 기다리는 동안 영상 칸이 비고 셔터가 막힌 채 안내 한 줄만 보인다. 허용하면 camera, 못 쓰면 F3-e 의 이유별 상태로 바뀐다 | receipt |
| 2 | receipt | camera | 가이드 프레임(`camera-guide-frame`)과 안내 한 줄(`camera-hint`)을 보고 영수증을 맞춘 뒤 셔터(`camera-shutter`)를 누른다. 그만두려면 닫기(`camera-close`) 또는 뒤로 가기 → default. 보조 「사진에서 고르기」(`camera-pick-instead`)로 고르는 길로 바꿀 수 있다 | receipt |
| 3 | receipt | camera-review | 찍은 사진(`camera-review-photo`)을 확인한다. 흐리거나 잘렸으면 「다시 찍기」(`retake-photo`, 뒤로 가기와 같다) → camera. 괜찮으면 「이 사진 쓰기」(`use-photo`, 메인). 사진이 나가기 직전이라 고지 한 줄이 버튼 위에 보인다 | receipt |
| 4 | receipt | loading | 읽는 동안 기다린다 (F3 단계 3 과 같다). 「그만두기」를 누르면 receipt.default 로 돌아간다 | receipt |
| 5 | receipt | result | 표를 확인하고 붙인다 (F3 단계 4~6). 방문 상세에서 온 길이면 result-for-visit (F3-b). 읽기에 실패하면 error (F3-a) | visit-detail |

이력 규칙 (한 줄, pc-55): receipt.default 칸이 기준이다. camera 는 default 위에, camera-review 는 camera 위에 쌓인다. 「이 사진 쓰기」 · 휴대폰 카메라 사진 · 사진 고르기는 모두 이력을 default 칸까지 되감은(history.go(-n)) 뒤 그 칸 위에 loading 을 한 칸 쌓고, result · error 는 그 loading 칸을 replace 한다. 그래서 loading 의 「그만두기」와 result · error 에서의 뒤로 가기는 모두 receipt.default 다(방문 상세에서 온 길도 같은 칸 구조). error 의 「다시 찍기」는 error 칸을 default 로 되감은 뒤 camera 를 쌓으므로 camera 의 뒤로 가기는 언제나 default 다. 뒤로 가기: camera · camera-starting → default, camera-review → camera(영상을 다시 켠다), 이유별 상태 → default(camera 칸을 replace 한 것이라 실패한 camera 로 돌아오지 않는다).

캡처 방법: 앱이 `?state=camera` 일 때 고정 영수증 영상을 영상 칸에 흘려 보내는 개발용 시나리오로 촬영 화면을 만든다(하네스는 가짜 카메라 장치 · 권한 허용을 켜지 않는다). camera-starting · camera-review(고정 샘플 사진) · 이유별 상태는 모두 `?state=<상태 id>` 로 연다. 문구 · 규칙은 규칙 · 문구 단계 몫이다. 근거: ref:payhere · ref:sato (analysis ux-12 · vis-03 · vis-09), prd.

## F3-e · 카메라를 쓸 수 없음 (prd: SCR-06 · UF-03 · F2 · EX · user-decision 2026-11-08 · F-REC · pc-56 · pc-57 · pc-58)
이유별로 상태를 나눠 안내와 버튼이 어긋나지 않게 하고, 모두 막다른 길이 없다. 안내 문장은 그 상태의 두 버튼이 실제로 하는 일과 맞게 쓴다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | receipt | default | 「영수증 찍기」를 누른다 (이미 막아 둔 것을 권한 조회로 알면 camera 를 거치지 않고 바로 아래 camera-unavailable) | receipt |
| 2 | receipt | camera-unavailable | (카메라가 차단됨) 설정에서 허용하는 방법을 안내 한 줄(`camera-unavailable-note`)로 읽고, 왼쪽 「사진에서 고르기」(`pick-receipt`) 또는 오른쪽 「휴대폰 카메라로 찍기」(`use-phone-camera`, 휴대폰 기본 카메라)를 고른다. 이 자리에서 권한을 다시 묻는 단추는 없다 | receipt |
| 2-a | receipt | camera-dismissed | (묻기 창을 거부하지 않고 닫음) 「다시 누르면 다시 물어요」 안내를 읽고 오른쪽 「다시 시도」(`retry-camera`) → camera-starting, 또는 왼쪽 「사진에서 고르기」. 설정으로 가라는 말은 하지 않는다 | receipt |
| 2-b | receipt | camera-unavailable-no-device | (카메라가 없는 기기 · 주로 PC) 「휴대폰으로 열면 바로 찍을 수 있어요」 취지 안내를 읽고 「사진에서 고르기」(`pick-receipt`) 하나로 간다 — PC 에서 파일 고르기 창만 여는 「휴대폰 카메라로 찍기」는 두지 않는다 | receipt |
| 2-c | receipt | camera-unavailable-unsupported | (브라우저 미지원 · 보안 연결 아님) 안내를 읽고 2 와 같은 두 버튼 중 하나로 간다 | receipt |
| 3 | receipt | loading | 둘 중 한 길로 사진을 만들면 곧바로 읽기 시작한다 (휴대폰 기본 카메라는 자체 확인이 있어 camera-review 를 거치지 않는다. 이력은 F3-d 의 한 줄 규칙) | receipt |
| 4 | receipt | result | 표를 확인하고 붙인다 (F3 단계 4~6) | visit-detail |

## F3-f · 읽는 데 오래 걸림 · 연결 · 서버 · 요청 수 제한 (prd: SCR-06 · EX-03 · 4단계 F 묶음 · usability:오류회복성 · usability:예측가능성)
사진은 문제가 없는데 읽기가 안 된 경우다 — 「영수증을 못 읽었다」(F3-a)로 말하면 사진 탓으로 읽히므로 따로 서고, 같은 사진으로 다시 읽는 길을 준다. 이유별(연결 끊김 · 서버 실패 · 시간 초과 · 한 기기 요청 수 제한)은 시나리오로 나누고 문구만 분기한다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | receipt | loading | 읽는 동안 기다린다. 오래 걸리면 같은 상태에 안내 한 줄(`loading-slow-note`)이 더해지고 「그만두기」는 그대로다(시나리오 `slow`) | receipt |
| 2 | receipt | error-connection | 「읽지 못했어요 · 사진은 그대로예요」 취지 안내를 읽고 주 행동 「다시 읽기」(`retry-read`)를 누른다 → 같은 사진으로 loading 에서 다시 읽는다(사진을 다시 고르지 않는다). 뒤로 가기는 receipt.default. 요청 수 제한이면 「잠시 뒤에 다시 해 주세요」 취지로 알리고(기다릴 시간이 오면 안내에 쓴다) 같은 단추를 쓴다 — 그 시간 안에 눌러도 서버를 부르지 않고 남은 시간이 새로 보이며 단추를 막지 않는다(pc-107 과 같은 규칙). 고지 한 줄(`receipt-ocr-notice`)은 사진이 다시 나가므로 단추 위에 둔다 | receipt |
| 3 | receipt | loading | 다시 읽는다. 이력은 pc-55 규칙 그대로 error-connection 칸을 replace 한 loading 이다(다시 시도를 몇 번 눌러도 뒤로 가기 횟수가 늘지 않는다) | receipt |

## F3-g · 이번 달 읽기 한도에 닿음 — 막다른 길 없음 (prd: SCR-06 · 4단계 F 묶음 · usability:오류회복성 · usability:사용자 주도권 · law:손실 회피)
읽기 한도는 서비스 전체 한 달 300건(`service-limit`) 하나뿐이다(넘으면 건당 요금이 붙으므로). 계정당 한도는 사용자가 쌓이면 다시 고려(사용자 결정 2026-11-26). 서버 함수가 이유 코드를 돌려주고, 상태는 limit-reached 하나 · 문구 하나다. 서비스 전체 한도는 사용자 한 사람의 잘못이 아니며 「내가 많이 썼다」로 읽히지 않게 말한다. 이번 달에는 다시 시도해도 안 되므로 `retry-read` 를 두지 않고, 영수증 없이 메뉴를 적는 길을 준다. 「한 달」은 한국 시각 달력 기준이라 매달 1일 0시에 다시 채워지며, 안내에 「다음 달 1일부터 다시 쓸 수 있어요」 취지(`limit-reached-reset`)가 들어간다(문구는 ux-writer). 한도가 가까워져도 미리 알리지 않고 남은 건수도 보이지 않는다. 네이버로 보낸 호출은 성공 · 실패 · 그만둔 것 모두 센다 — 「다시 읽기」도 1건을 쓰지만 미리 경고는 두지 않는다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | receipt | limit-reached | 「이번 달 영수증 읽기를 다 썼어요 · 다음 달에 다시 쓸 수 있어요 · 메뉴는 직접 적을 수 있어요」 취지 안내(`limit-reached-note`)를 읽고 주 행동 「메뉴 직접 적기」(`add-menu-by-hand`)를 누른다 | receipt |
| 2-a | receipt | limit-reached | (기록함에서 온 길) 붙일 방문 시트(overlay `visit-picker`, `visit-picker-sheet`)가 올라온다 — result 의 시트와 같은 줄(영수증 날짜를 모르므로 맨 위 기본 후보 표시 `visit-picker-nearest` 는 없다 · 끝에 새 방문 줄). 방문을 고른다. 지금 보관함이 0건이면 시트 없이 새 방문의 고치기로 바로 간다(pc-271) | visit-detail |
| 2-b | visit-detail | editing-no-menu | 고른 방문(방문 상세에서 온 길이면 시트 없이 그 방문)의 고치기가 열려 메뉴를 적는다(F5-f). 메뉴가 이미 있는 방문이면 고치기의 기존 상태 | - |

규칙: 서버가 한 번 limit-reached(`service-limit`)로 답하면 이 기기가 그 사실을 다음 달 1일 0시(한국 시각)까지 기억하고, 그동안 receipt 를 열면 default 대신 limit-reached 로 바로 열린다(login-required 와 같은 열 때 판정 · 사진을 고르기 전에 알린다 · 다음 달이 되면 기억을 버린다, pc-123). 앱이 건수를 세거나 가까워짐을 알리지는 않는다. 새 방문 줄(`visit-picker-new`)로 만드는 방문은(2-a · F3-i 의 login-required 도 같다) 영수증 날짜가 없으므로 지금 시각으로 일시를 정하고, 방문은 고치기를 저장할 때 만들어진다 — 아무것도 적지 않고 나가면 빈 방문을 남기지 않는다(pc-124). 로그인하지 않은 사람은 한도 이전에 F3-i 로 간다. 뒤로 가기 = receipt.default. 근거: usability:오류회복성 · law:손실 회피(찍어 둔 사진 대신 적던 일이 막히지 않게) · prd(저장 안 함 · 월 300건 상한, backend/stage4-ocr-plan.md).

## F3-i · 로그인하지 않고 영수증 진입 (prd: SCR-06 · 4단계 F 묶음 · 결정 2026-11-26 · usability:오류예방 · usability:사용자 주도권)
영수증 읽기는 로그인한 사람만 쓴다. 사진을 고른 뒤 막히지 않게, 영수증 진입을 누르는 순간(receipt 가 열릴 때) 알린다 — default 대신 새 상태 login-required 가 열려 찍기 · 고르기 버튼이 서지 않는다(겹침이 아니라 상태).
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | receipt | login-required | 「영수증 읽기는 로그인하면 쓸 수 있어요」 취지 안내(`login-required-note`)를 읽는다. 주 행동 「카카오로 로그인」(`login-for-receipt`) · 보조 「메뉴 직접 적기」(`add-menu-by-hand`) | login |
| 2-a | login | default | 카카오로 로그인한다(F-로그인 계약 그대로). 끝나면 — 옮기기(migrate 계열)를 지났어도 — 영수증 진입이 있던 receipt 로 돌아온다. 도착은 receipt 를 다시 여는 것과 같아 열 때 판정을 다시 한다: 보통은 default 로 돌아와 바로 사진을 고르고, 이 기기가 이번 달 한도를 기억 중이면 limit-reached 로 바로 열린다(사진을 고른 뒤 막히지 않게, pc-128)(이때 login-required 칸은 도착한 상태(default 또는 limit-reached)로 replace · migrate-done 주 행동은 「영수증 계속」 취지 `finish-migrate-receipt`). 취소 · 오류 뒤 닫아도, 카카오에 다녀온 뒤에도 login-required 로 돌아온다(연 곳 · 방문 id 를 세션 저장소에 남긴다 — pc-119). 방문 상세 길(`for-visit`)에서 로그인한 뒤 그 방문이 지금 보관함에 없으면(옮기지 않기 · 옛 옮기지 않기 기록) 기록함 길의 default 로 돌아오고 한 줄 `for-visit-hidden-note`(「그 방문은 로그인 전 기록에 있어요」 취지)를 알리며 붙일 때는 붙일 방문 시트(`visit-picker`)에서 고른다 — 옮기기를 강제하지 않는다(pc-120) | receipt |
| 2-b | receipt | login-required | (보조 길) 「메뉴 직접 적기」 — 방문 상세에서 온 길이면 시트 없이 그 방문의 고치기, 기록함에서 온 길이면 붙일 방문 시트(overlay `visit-picker`, `visit-picker-sheet` · 맨 위 기본 후보 표시 없음 · 끝에 새 방문 줄)에서 방문을 고른다. 지금 보관함이 0건이면 시트 없이 새 방문의 고치기로 바로 간다(pc-271) | visit-detail |

규칙: 로그인 판정은 열 때 한 번이다. 사진을 읽는 도중 서버가 login-required 로 답하면(로그인이 풀림) loading 칸을 replace 해 같은 상태로 보내되 안내는 「로그인이 풀렸어요 · 다시 로그인한 뒤 사진을 다시 골라 주세요」 취지(`login-required-expired-note`, 픽스처 `session-expired`)로 갈린다(pc-126). 로그인 시트는 login-required 위의 겹침(overlay `login-sheet`)으로 캡처한다(pc-127). 「메뉴 직접 적기」의 새 방문은 F3-g 규칙을 따른다(pc-124). 뒤로 가기 = receipt 를 벗어난다(진입 지점으로). 예시 · 캡처 모드(가짜 응답)에서는 로그인 없이도 default 로 열려 기존 캡처 상태가 그대로이며, login-required 는 `?state=login-required` 로만 캡처한다. **드나드는 길(first-run 2026-12-27):** 진입은 upload-sheet 「영수증」 · 빈 홈 `start-receipt` · 온보딩 3쪽 `start-receipt` · 방문 상세다. 빈 홈 · 온보딩은 누르기 전에 `receipt-login-hint` 로 로그인이 필요함을 알린다. login-required 의 `back-button` · 휴대폰 뒤로 · 고르기 취소 뒤 뒤로는 온 곳(빈 홈 · page-3 · 방문 상세)으로, 직접 연 주소는 기록함으로 간다. 로그인에 성공하면 온보딩(처음 본 것이든 설정에서 다시 본 것이든)에서 온 사람의 뒤로는 늘 기록함(기록 0건이면 home.empty)이고, 빈 홈 · 방문 상세에서 온 사람은 온 곳이다(pc-259). 영수증 사진 고르기는 위치 권한을 묻지 않는다.

## F3-h · 일부만 읽힘 — 흐린 줄 · 합계만 · 합계 불일치 · 날짜 못 읽음 (prd: SCR-06 · Q-067 · 4단계 F 묶음 · usability:정확성 · usability:사용자 주도권)
읽은 값이 확실하지 않아도 값을 조용히 바꾸지 않고 사용자가 보고 고치게 한다. 모두 result · result-for-visit 안의 모양이며 새 상태는 없다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | receipt | result | 흐린 줄을 알아본다. 한 줄이 흐린 줄이 되는 때: 이름 · 수량 · 단가 · 가격 중 확신도가 기준보다 낮은 칸이 있음 · 읽은 글자(text)와 정리된 값(formatted)이 다름(예: 「1,145」 대 1445) · 수량 × 단가 ≠ 가격. 보이는 값은 정리된 값이다. 줄(흐린 줄 · 흐리지 않은 줄 모두)을 누르면 이름 · 수량 · 단가를 고친다(F3-c, pc-125) | receipt |
| 2 | receipt | result-row-edit | 이름 · 수량 · 단가를 고치고 붙인다(이름도 같은 자리에서 고친다 — 결정 2026-11-26). 이름이 빈 줄이 있으면 그 줄에 오류를 보이고 그 줄로 옮겨 가며 붙지 않는다(pc-122) | visit-detail |
| 3 | receipt | result | (메뉴 0줄 · 합계만) 줄 자리에 안내 한 줄(`no-rows-note`)이 서고 합계만 보인다. 붙일 방문에 메뉴가 없으면 주 행동 `attach-receipt` 으로 합계만 붙고(total_amount 는 메뉴 줄이 없을 때만 — PRD §8) 메뉴는 방문 상세에서 손으로 더한다(F5-f). 붙일 방문에 메뉴 줄이 있으면 합계를 쓰지 않으므로 붙이기가 알림 창(`total-only-dialog` · `total-only-title` · `total-only-body`)을 열고 주 갈래 `total-only-edit`(메뉴 직접 적기 → 그 방문의 고치기) · `total-only-cancel` 로 닫는다(pc-121) | visit-detail |
| 4 | receipt | result | (줄 합 ≠ 영수증 합계) 합계 줄에 흐림 표시와 안내 한 줄(`total-check-note`). 숨기거나 한쪽으로 바꾸지 않는다 — 안내가 영수증 합계 · 줄 합 · 「붙이면 줄 합이 저장돼요」를 함께 알린다(메뉴 줄이 있으면 방문의 합계는 줄 합이다 — PRD §8 · 방문 상세 Q-010 · 영수증 합계는 저장되지 않는다). 할인 · 봉사료 · 세금 줄은 메뉴 줄로 가져오지 않고 그 차이가 이 안내에 보인다(서버 함수 정리 규칙). 사용자는 줄을 고쳐 맞추거나 그대로 붙인다(pc-121) | receipt |
| 5 | receipt | result | (결제 시각 · F-8) 시각을 읽으면 새로 만드는 방문의 시각으로 쓰고 못 읽으면 정렬에만 정오를 쓰고 화면은 날짜만 — 네 경우 표는 F3-j. (영수증 날짜를 못 읽음) 맨 위 후보를 고른 파일의 시각으로 정한다(지금과 같다 — 시각만 읽혀도 날짜가 없으면 쓰지 않는다). 날짜 줄은 읽은 날짜가 있을 때만 보이고 빈 자리 · 값 없음 표시를 두지 않는다 | receipt |
| 6 | receipt | result | (붙일 방문이 메뉴 0줄 · 원래 합계만 있음) 방문 상세 고치기(rv-q40)와 같은 규칙이다 — 붙인 뒤 그 방문의 합계 칸은 저장값(읽은 메뉴 줄이 있으면 줄 합, `no-rows` 면 영수증 합계)이 되고 **원래 합계는 칸 아래 보조 줄(`original-total-note`, 「원래 합계 18,000원」 취지)로 남긴다**. 저장값이 원래 합계와 다르면 붙이기 전에 한 번 묻는다 — 알림 창 `original-total-dialog`(제목 `original-total-title` · 설명 `original-total-body`) · 버튼 `original-total-replace`(합계를 바꾸고 붙이기) · `original-total-keep`(원래 합계 유지하고 붙이기 — 메뉴 줄만 붙고 합계는 원래 값) · `original-total-cancel`(닫기, 붙이지 않음). 같으면 묻지 않는다. 원래 합계가 없는 메뉴 0줄 방문은 보조 줄도 확인도 없다. 메뉴 줄이 있는 방문은 기존 `replace-confirm` · `total-only-dialog` 가 맡는다. 붙인 뒤 되돌리기(Q-020)는 원래 합계도 함께 되돌린다. 새 문구 키: `original-total-note` · `original-total-title` · `original-total-body` · `original-total-replace` · `original-total-keep` · `original-total-cancel`(문구는 ux-writer — pc-129) | visit-detail |

## F3-j · 영수증 속 가게를 식당 후보로 · 결제 시각을 방문 시각으로 (prd: SCR-06 · SCR-04 · 사용자 결정 2026-12-01 F-8 묶음 · pc-130 ~ pc-135 반영 · usability:사용자 주도권 · usability:오류회복성 · usability:예측가능성 · usability:정확성 · law:선택적 주의)
영수증만 올렸을 때 식당을 처음부터 다시 찾는 수고를 줄이되, 사진 속 식당을 앱이 맘대로 정하지 않는다. 새 겹침 화면은 없다. 새 상태는 register-confirm 의 `find-place-receipt` · `find-place-receipt-loading` 둘이다. 영수증 화면(receipt)의 상태는 바뀌지 않는다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | receipt | default | 고지 한 줄(`receipt-ocr-notice`)이 영수증 글자를 읽기 위해 사진을 보낸다는 사실에 더해 **식당이 정해지지 않은 방문에 붙일 때는 가게 이름 · 주소로 카카오에서 식당을 찾는다**는 사실을 함께 말한다(문구는 /write-copy · 위치를 보내는 칸의 고지와 같은 무게 — pc-104 · pc-106). 사진 고르기 · 찍기 확인(camera-review)의 고지에도 같다 | receipt |
| 2 | receipt | result | 메뉴 표를 확인하고 「붙일 방문 고르기」(기록함 길)에서 새 방문 줄(`visit-picker-new`)이나 식당 빈 방문을 고르거나, 식당 빈 방문의 「영수증 추가」(result-for-visit)로 붙인다. **후보 검색은 이때 시작한다**: 붙일 방문이 정해졌고 그 방문에 식당이 없을 때만, 서버가 준 가게 이름 + 주소로 카카오 장소 검색(기존 place-search · 음식점+카페)을 뒤에서 한다 — 화면에는 보이지 않는다. 식당이 이미 정해진 방문이 붙일 방문이면 검색도 전송도 하지 않는다(pc-135). result-for-visit 은 읽기를 마친 때, 기록함 길은 방문을 고른 때 시작한다 | visit-detail |
| 3 | visit-detail | unmatched | 식당 빈 방문을 본다. 「식당 정하기」를 누른다(F5-c 단계 2 와 같은 진입 — 새 행동 없음) | register-confirm |
| 4 | register-confirm | find-place-receipt | 목록 맨 위 「영수증 속 가게」 줄(`receipt-place-label` · `receipt-place-candidate`)이 있다. 맞으면 누른다(`pick-place` — 다른 줄과 같은 행동). 자동으로 정해지지 않는다. 아니면 그 아래 자주 간 곳 · 입력칸으로 찾는다 — 글자를 입력하면 후보 칸이 접히고 검색 결과가 온다. 후보 줄은 360 에서도 **이름 한 줄 + 주소 한 줄**이고 넘치면 각 줄을 말줄임한다(다른 식당 줄과 같은 규칙 — 줄이 잘려 보이는 것이 아니라 말줄임이다) | visit-detail |
| 5 | visit-detail | default | 같은 방문에 식당이 채워진 것을 본다. 토스트 「식당을 정했어요」 + 되돌리기 (Q-020 · F5-c 단계 4 와 같다) | - |

**어디서 열어도 같다 (pc-132)**: 후보는 방문 id 로 들고 있으므로 그 식당 빈 방문의 find-place 를 여는 모든 길 — 방문 상세 unmatched(F5-c) · unmatched-kept 의 「식당 정하기」(F5-g) · 「식당 미정」 묶음의 1건 갈래와 목록에서 한 건을 연 갈래(F5-d) · 근처 1건 갈래(F6-b) — 에서 같은 후보가 같은 모양으로 선다. 진입에 따라 보였다 안 보였다 하지 않는다. F5-d · F6-b 의 find-place 단계는 이 절을 가리킨다.

후보가 없는 갈래 (모두 새 상태 없이 find-place 그대로 · 후보 칸 없음 · 안내 없음):
- 영수증에 가게 이름 · 주소가 없거나 읽지 못함 / 검색 결과 0곳 / 주소가 맞는 곳이 없음 / 맞는 곳이 둘 이상이라 한 곳을 가릴 수 없음(체인 지점 혼동 — 추측해서 하나를 내지 않는다).
- **후보 검색이 실패함(연결 · 서버 · 요청 수 제한) 또는 기다림 상한을 넘김**: 조용히 물러나 지금의 find-place 로 연다. 근거: 후보는 덤이고 사용자의 일은 식당 찾기라 실패 안내가 일을 막거나 겁주면 안 된다(usability:오류회복성). find-place 자체의 검색이 실패하면 기존대로 find-place-error 가 서며 둘은 섞이지 않는다.

**후보를 찾는 중 (find-place-receipt-loading) · 기다림 상한 (pc-134)**: 검색이 아직 끝나지 않았는데 식당 정하기를 열었을 때 선다. 상한 `receipt-candidate-wait-limit`(값은 /rules 20-1)을 넘기면 실패와 같이 조용히 find-place 로 물러난다 — 불러오는 모양이 끝없이 남지 않는다. 방향은 계약이 정한다: 후보 칸 자리는 **처음부터 후보 칸 높이만큼 잡아 둔다**(후보가 오면 아래 줄이 밀리지 않고 그 자리를 채운다 — 후보가 오는 것이 가장 흔한 결과이므로). 후보가 없거나 상한을 넘겨 자리가 접힐 때, 또 후보가 늦게 도착할 때는 **사용자가 목록을 만지는 중(스크롤 · 줄 누르는 중 · 입력칸에 초점이 있음)에는 자리를 그대로 두고 만지기가 끝난 뒤에 한 번 바꾼다** — 누르려던 줄이 손가락 아래에서 움직이지 않는다. 근거: usability:사전방지성 · usability:반응성 · law:선택적 주의. 접히는 모양과 시간은 /rules 모션 몫이다. 기다리는 동안 사용자가 이미 다른 줄을 눌러 식당을 정했으면 그 선택이 우선이고 늦게 온 후보는 버린다. 아래 목록 · 입력칸은 기다리는 동안에도 그대로 쓸 수 있다(주 행동 `pick-place`).

**후보의 수명 (pc-133)**: 후보는 방문 id 와 함께 이 세션 메모리에만 두며 저장하지 않는다.
- 새로고침 · 앱 종료 · 다른 기기 · 방문이 지워짐 · 영수증 붙이기 되돌리기(「영수증을 붙였어요」 토스트의 되돌리기 · 새로 만든 방문이 되돌려져 사라지는 경우 포함) → 버린다. 떼어 낸 영수증의 가게를 근거로 한 제안은 남기지 않는다(usability:정확성).
- 같은 방문에 영수증을 다시 붙임(replace-confirm 으로 바꾸거나 더함) → 마지막에 붙인 영수증 기준으로 바꾼다. 새 영수증에 가게 정보가 없거나 못 찾으면 후보는 없어진다(앞 영수증의 후보를 남기지 않는다).
- 식당이 정해짐 → 후보는 쓸 일이 없지만 **세션 안에서는 버리지 않고 둔다**. 식당 정하기를 되돌려 다시 식당 빈 방문이 되면 후보가 다시 보인다(되돌린 사람이 같은 일을 처음부터 다시 하지 않게 · usability:오류회복성). 식당이 정해진 상태에서는 어디에도 보이지 않고 「식당 바꾸기」 목록에도 두지 않는다.
- 후보를 쓰려고 로그인 보관함에 올리지 않고 영수증을 다시 읽지도 않는다(OCR 월 한도 비용).

범위 규칙:
- 후보는 **식당이 아직 없는 방문**에만 쓴다. 식당이 이미 정해진 방문에 영수증을 붙였을 때 영수증 속 가게가 다르면 이번 묶음에서는 아무것도 하지 않는다 — 기존 식당 유지 · 안내 없음 · 검색도 전송도 하지 않음 · 「식당 바꾸기」(F5-e) 목록에도 영수증 후보 칸을 두지 않는다. 근거: usability:사용자 주도권 · law:선택적 주의 · usability:예측가능성. 신고가 쌓이면 다음 라운드에서 다룬다.
- 예시 모드(`?demo=1`)와 캡처 시나리오는 가짜 응답이 가게 이름 · 주소 · 후보를 공급한다(실제 CLOVA · 카카오 호출 없음).

**결제 시각 — 날짜 · 시각 읽힘 네 경우 (pc-130)**: 영수증 시각은 사진을 찍은 시각이 아니고, 못 읽었을 때의 정오는 읽은 값이 아니라 정렬을 위해 채운 값이다. 그래서 기존 「시각 모름」 규칙(아래 「찍은 시각을 믿을 수 없는 방문의 일시」· pc-115)을 영수증 길에도 그대로 쓴다. 새로 만드는 방문(`visit-picker-new` · 영수증으로 시작한 식당 빈 방문)만 해당한다.
| 영수증 날짜 | 영수증 시각 | 새 방문의 일시 (저장 · 정렬) | 화면(방문 상세 · 기록함 카드) | 시각 출처 값 |
|---|---|---|---|---|
| 읽음 | 읽음 | 읽은 날짜 + 읽은 시각 | 날짜 + 시 · 분, 영수증 출처 라벨 | `receipt` |
| 읽음 | 못 읽음 · 흐림 | 읽은 날짜의 정오(정렬에만 씀) | **날짜만** · 시 · 분 · 출처 라벨 없음 · 값 없음 표시 없음 | `unknown` |
| 못 읽음 | 읽음 | 날짜 없는 시각은 쓰지 않는다 — 아래 넷째 줄과 같다 | 넷째 줄과 같다 | 넷째 줄과 같다 |
| 못 읽음 | 못 읽음 | 영수증 사진 파일의 시각(지금과 같음 · F3-h 단계 5) | 파일 시각을 사진에서 읽은 것이면 시 · 분 + 사진 출처 라벨, 믿을 수 없으면 날짜만 | `photo` 또는 `unknown`(사진 규칙 pc-115 를 따름) |
이미 있는 방문에 붙일 때는 그 방문의 일시와 시각 출처를 바꾸지 않는다(사진 · 사용자가 정한 값이 우선 · 영수증은 메뉴 · 금액을 더하는 일 — usability:예측가능성). 고치기(editing)에서 사용자가 시각을 넣거나 바꿔 저장하면 시각 출처는 `manual` 이 된다(`unknown` 에서 날짜만 바꾸면 `unknown` 유지 — 아래 시각 출처 값). 「영수증 날짜와 가까운 방문」 순서는 날짜 기준이다.

**시각 출처 값 (pc-131 · pc-136)**: 방문에 시각이 어디서 왔는지 남긴다 — `timeSource` 네 값 `photo`(사진에서 읽음 · 기존 `takenAtKnown` 참) · `receipt`(영수증 결제 시각) · `unknown`(시각 모름 · 기존 `takenAtKnown` 거짓과 같은 뜻) · `manual`(사용자가 고치기에서 날짜 · 시각을 넣거나 바꿔 저장함). 일시 줄 · 기록함 카드는 이 값으로 자리를 가른다: `photo` → 지금의 라벨 `label-datetime`(촬영) · `receipt` → 영수증 결제 취지의 별도 라벨 자리 `label-datetime-receipt`(문구는 /write-copy · 「촬영」을 쓰지 않는다) · `unknown` → 라벨 없이 날짜만 · `manual` → **라벨 없이 날짜 · 시 · 분**(「촬영」 · 영수증 라벨이 붙지 않는다 — 고친 시각 옆에 사실과 다른 출처를 말하지 않는다. 근거: usability:정확성 · usability:일반화 가능성). 표시 규칙(자리 · 크기 · 줄 높이)은 /rules 몫이고, 계약은 어느 값에서 어느 자리를 쓰는지만 정한다.
- 고치기에서 날짜나 시각을 바꾸지 않고 저장하면 출처는 그대로다(다른 칸만 고친 경우). 시각을 넣거나 바꿔 저장하면 어느 값이었든 `manual` 이 된다(`unknown` 이던 방문에 시각을 넣어도 `manual`). 날짜만 바꾸면 `photo` · `receipt` 였던 방문은 `manual` 이 되지만, **`unknown` 이던 방문에서 날짜만 바꾸고 시각 칸이 비어 있으면 `unknown` 그대로**다 — 시각은 여전히 모르는데 `manual` 로 바꾸면 사용자가 고른 적 없는 12:00 이 보이기 때문(usability:정확성). 화면은 날짜만 보이고 새 날짜가 반영된다.
- **한도(limit-reached) · 로그인(login-required) 길에서 지금 시각으로 만드는 새 방문(pc-124)은 `manual`** 이다. 이유: 영수증을 읽지 못해 사용자가 손으로 적는 고치기 화면에서, 앱이 채워 둔 일시를 사용자가 보고 저장하는 방문이라 사진에서 읽은 값(`photo`)도 영수증 값(`receipt`)도 아니고, 시각을 모르는 방문(`unknown` — 시 · 분을 숨김)도 아니다(사용자가 보고 저장한 시각을 숨기면 오히려 부정확하다). 라벨 없이 날짜 · 시 · 분이 보인다.
- **`timeSource` 는 이 기기 저장과 로그인 보관함(방문 본문 `visits.body` jsonb 안의 한 값 — DB 구조 변경 불필요) 모두에 반드시 저장한다.** 새로고침 · 다른 기기에서도 같은 출처로 보인다. 값이 없는 예전 기록은 기존 `takenAtKnown` 으로 정한다(참 → `photo` · 거짓 → `unknown`).

개인정보 메모 (계약):
- 가게 이름 · 주소는 사업장 정보다 — **장소 검색에만 쓰고 저장하지 않는다**(앱 저장소 · 서버 · 로그인 보관함 · 로그 모두). 사용자가 후보를 눌러 정한 식당의 카카오 장소 번호 · 이름 · 분류 · 주소 · 좌표만 기존 규칙(register-confirm 계약 (7))대로 식당 기록에 담긴다.
- 전화번호는 쓰지 않는다(체인은 본사 번호라 지점을 가리지 못한다). 사업자번호 · 카드 · 적립 번호는 지금처럼 서버 함수가 버려 **앱에 오지 않는다**.
- 사진 · 읽은 결과는 저장하지 않는다는 기존 약속(4단계 F 묶음)은 그대로다. 가게 이름 · 주소가 카카오 검색으로 간다는 사실은 영수증 글자 읽기 고지(`receipt-ocr-notice`)가 함께 말한다(위 단계 1 · 계약 결정 — 문구만 /write-copy, 처리방침 갱신은 stage4-ocr-plan 순서표). 식당이 정해진 방문에는 보내지 않는다.

## F4 · 지난 기록 찾아 열기 (prd: SCR-07 검색 · SCR-05 방문 상세 · SCR-08 식당 상세 · UF-05)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 검색을 연다 | search |
| 2 | search | default | 상호명이나 메뉴명을 입력한다 | search |
| 3 | search | results | 결과 한 줄을 탭한다 | visit-detail |
| 4 | visit-detail | default | 같은 식당 이력에서 식당 상세로 간다 | place-detail |
| 5 | place-detail | default | 이름 · 분류 · 주소 한 줄(카카오 장소로 고른 식당만)과 전체 방문 이력 · 먹은 메뉴를 본다 | - |

## F4-b · 검색 흐름 유지와 최근 검색어 지우기 (prd: SCR-07 · Q-022 · Q-070)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | search | results | 결과를 열어 상세를 보고 뒤로 오면 검색어와 결과가 그대로 있다. 결과를 연 검색어는 최근 검색어에 남는다 | search |
| 2 | search | default | 최근 검색어 칩의 ×로 하나씩, 머리 오른쪽 「모두 지우기」로 전부 지운다 (용어는 「지우기」로 통일) | search |

## F4-a · 찾는 기록이 없음 (prd: SCR-07 · EX-08 · QA 2026-12-05 U-07 · pyramid-2 · usability:오류회복성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | search | empty | 「맞는 기록이 없어요」 안내를 읽는다. 화면에서 가장 강한 버튼은 없다 — 말을 지우는 일은 입력칸 ✕ 가 맡는다(옛 주 버튼 「검색어 지우기」 `clear-query` 는 뺐다). 안내 아래 최근 검색어 칩(`empty-recent-chip-{말}`)을 눌러 다른 말로 다시 찾는다 | search |
| 1-a | search | empty | (칩 대신) 자주 간 식당 줄(`empty-frequent-row-{식당 id}`, 방문 2번 이상 · 최대 3곳)을 눌러 그 식당의 기록으로 바로 간다 | place-detail |
| 1-b | search | empty-no-suggestions | 최근 검색어도 자주 간 식당도 없으면 안내만 서고 누를 행동이 없다 — 입력칸에서 다른 말을 쓰거나 ✕ 로 지운다 | search |

데이터 출처: 최근 검색어는 default 와 같은 저장(응답 `recentWords`), 자주 간 식당은 검색 응답에 새로 더하는 `frequentPlaces`(id · 이름 · 분류 · 방문 수 · 방문 2번 이상 중 방문 많은 순 3곳 · 같으면 최근 방문이 가까운 쪽 · 지금 보이는 묶음만 — pc-82). 입력한 말 자신은 칩에서 뺀다. 이 칸의 칩에는 지우기(×)를 두지 않는다 — 지우는 길은 default 에만 있다. 새 상태 empty-no-suggestions · 바뀐 empty 모두 `?state=` 주소 + msw 시나리오 필요(search 계약 참고).

## F5 · 자동으로 정한 값 고치기와 방문 지우기 (prd: SCR-05 방문 상세 · SCR-04 등록 확인 · UF-09)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 방문 카드를 연다 | visit-detail |
| 2 | visit-detail | auto-decided | 「자동으로 정함」 표시 곁에서 「맞아요」를 누르거나(누르지 않아도 됨) 「다른 곳인가요?」 바꾸기를 누른다 | register-confirm |
| 3 | register-confirm | default | 머리 제목 「식당 바꾸기」와 지금 식당 줄(`current-place-row`)을 보고 다른 식당 후보를 탭한다 — 후보 목록에서 지금 식당은 뺀다(지금 식당 줄이 위에 이미 있어 같은 곳이 고르기 줄로 또 나오지 않는다, Q2-019 · rv-q77). 「가장 가까워요」는 남은 후보 중 가장 가까운 곳에 붙는다. 50m 안에 다른 후보가 없으면(자동으로 정한 방문은 50m 안 후보가 1곳뿐이라 흔한 갈래) 지금 식당을 뺀 근처 후보를 거리순으로 조금 먼 곳까지 보인다 — 거리는 줄마다 유지하고 「가장 가까워요」는 붙이지 않으며, 맨 아래에 「이름으로 찾기」(find-place)가 있다(원본 AC-F1-11 의 출처, pc-54 · rv-r2-34). 후보가 정말 0곳일 때만 상태 change-no-others 로 보인다 — 지금 식당 줄 아래 「근처에 다른 식당이 없어요」 한 줄과 주 행동 「다른 식당 찾기」(`search-place`). 다른 식당 찾기(find-place) 결과에서 지금 식당을 고르면 바꾸지 않고 토스트도 없이 방문 상세로 돌아간다. 정한 뒤 history.back 으로 원래 방문 상세에 돌아와 다시 불러온다(같은 방문 상세가 이력에 두 칸 남지 않는다, Q-045). 토스트 「식당을 바꿨어요」 + 되돌리기 (Q-020). 방문 위치로 후보를 구하는 칸이라 목록 위(change-no-others 는 지금 식당 줄 아래) 같은 자리에 고지 줄(`location-send-notice`)이 선다(pc-106) | visit-detail |
| 4 | visit-detail | default | 더 보기에서 고치기를 연다 | visit-detail |
| 5 | visit-detail | editing | 수량 · 단가를 고쳐 저장한다(합계는 줄 합으로 따라 바뀐다, Q-010). 메뉴 줄을 지우거나 더할 수 있다(Q-009). 저장하면 토스트 「고친 내용을 저장했어요」 (Q-020) | visit-detail |
| 5-a | visit-detail | editing | 메뉴 줄의 지우기(`edit-line-delete`)를 누르면 줄이 지워지고 되돌리기 토스트(overlay `edit-line-removed-toast`, `result-toast` + `result-toast-undo`)가 선다 — 되돌리기를 누르면 지운 줄이 제자리로 복귀하고, 누르지 않으면 토스트가 사라지며 지운 채 이어서 고친다 (Q2-005) | visit-detail |
| 5-b | visit-detail | editing | 날짜 칸(`edit-date-input`) 또는 시각 칸(`edit-time-input`)을 누르면 시트(overlay `date-sheet` — DatePicker, 미래 날짜는 고를 수 없음 / `time-sheet` — TimePicker 휠)가 올라온다. 고르고 「확인」(`date-sheet-confirm` · `time-sheet-confirm`)을 누르면 시트가 닫히며 칸 값이 갱신된다. 시트 밖을 누르거나 닫으면 칸 값은 바뀌지 않는다. editing-no-menu · editing-invalid 도 같다 | visit-detail |
| 6 | visit-detail | default | 더 보기에서 지우기를 눌러 확인한다. 기록함에 토스트 「방문을 지웠어요」 + 되돌리기 (Q-020) | home |

## F5-e · 직접 고른 방문의 식당 바꾸기 (prd: SCR-05 · SCR-04 · Q-004)
식당을 직접 고른(자동이 아닌) 방문도 한 번 잘못 누르면 지우고 다시 올릴 필요가 없도록 더 보기에 길을 둔다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | default | 더 보기에서 「식당 바꾸기」(`change-place-menu-item`)를 누른다 | register-confirm |
| 2 | register-confirm | default | 머리 제목 「식당 바꾸기」 · 지금 식당 줄(`current-place-row`)을 보고 다른 후보를 탭하거나 「다른 식당 찾기」로 찾는다 (후보 목록에서 지금 식당은 뺀다 — Q2-019, 먼 후보까지 보여 주고 맨 아래 「이름으로 찾기」, 후보가 정말 0곳이면 change-no-others — pc-54 · rv-r2-34 · 그 방문의 사진 · 일시 · 위치 기준 — Q-001 · 방문 위치를 보내는 칸이라 목록 위에 고지 줄 — pc-106) | visit-detail |
| 3 | visit-detail | default | 바뀐 식당을 본다. 토스트 「식당을 바꿨어요」 + 되돌리기. 지금 식당과 같은 곳을 골랐다면 바뀐 것이 없으므로 토스트 없이 그대로다 (rv-q77) | - |

이 길은 **방문 하나 단위**다. 지도의 「지도에 없는 식당」 시트에서 여는 식당 바꾸기(F7-f)는 같은 화면을 쓰지만 식당 단위(그 식당의 방문 모두)이고 돌아가는 곳이 지도다 (pc-109 · pc-113).

## F5-a · 없는 방문으로 들어옴 (prd: SCR-05 · EX-08)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | empty | 기록함으로 간다 | home |

## F5-b · 넣을 수 없는 값을 고침 (prd: SCR-05 · UF-09 단계 2 · F4 상세 9)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | editing | 금액 칸에 숫자가 아닌 값을(또는 오늘보다 늦은 날짜를, 빈 메뉴 이름을) 넣고 「저장」을 누른다. 메뉴 줄이 있으면 합계는 줄 합으로 자동 계산되어 잠기므로 합계만 달라지는 값은 만들어지지 않는다(Q-010). 금액 칸은 쉼표 + 「원」으로 읽기 화면과 같은 꼴이다 | visit-detail |
| 2 | visit-detail | editing-invalid | 잘못된 칸 아래의 한 문장 안내를 읽고 고친다. 잘못된 칸이 있으면 어느 칸도 저장되지 않는다 | visit-detail |
| 3 | visit-detail | editing | 올바른 값으로 저장한다 | visit-detail |

## F5-c · 식당이 빈 방문에 식당 정하기 (prd: SCR-05 · SCR-04 · UF-09 단계 4 · F4 상세 5 · AC-F4-19)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 이름 자리가 흐린 안내(「어느 식당인지 정해 주세요」 꼴)이고 꼬리표가 「식당 미정」인 카드를 연다 | visit-detail |
| 2 | visit-detail | unmatched | 「식당 정하기」를 누른다 (식당 바꾸기 링크 · 「이 식당의 지난 방문」은 없다). 위치가 없는 방문이라 거리순 후보 없이 바로 식당 찾기(find-place)가 열린다 — 주소 ?mode=find-place, 브라우저 뒤로 가기는 방문 상세로 돌아간다 (Q-017 · Q-045). 더 보기(⋯)와 보조 「식당 없이 두기」는 F5-g · F5-h | register-confirm |
| 3 | register-confirm | find-place | 상호명으로 찾아 한 줄을 고른다 | visit-detail |
| 4 | visit-detail | default | 같은 방문에 식당이 채워진 것을 본다. 토스트 「식당을 정했어요」 + 되돌리기 (Q-020). 방문 상세는 이력에 한 칸만 남는다 (Q-045) | - |

(찾는 식당이 없을 때: F2-b 와 같은 find-place-empty 갈래 — EX-11. 단 이미 있는 방문이라 나가도 새로 만들어지는 것은 없고 그 방문 상세로 돌아간다)

방문 상세를 거치지 않고 식당 정하기를 연 길(F5-d 의 1건 갈래 · F6-b 의 1건 갈래)은 고른 뒤 **그 방문 상세로 replace** 한다 — 등록 확인 항목을 방문 상세로 바꾸므로 방문 상세 뒤로 가기는 열었던 기록함(또는 근처)이고, 「식당을 정했어요」 토스트는 그 방문 상세에 선다 (pc-47). 지도 시트에서 연 식당 바꾸기(F7-f)는 이 둘과 다르다 — 돌아가는 곳이 지도이고 식당 단위다 (pc-113).

계약 확인 (Q-001 · Q-017): 위치가 없는 방문의 「식당 정하기」는 거리순 후보를 거치지 않고 **바로 find-place** 로 열린다(단계 2→3 이 하나). 주소에 방문 id 가 있으면 등록 확인은 그 방문의 사진 · 일시 · 위치로 채워진다. 위치가 있는 방문의 「다른 곳인가요?」(F5)는 후보 목록(default)이 맞다.

## F5-d · 「식당 미정」 띠로 식당 없는 방문 정하기 (prd: SCR-03 · F4 상세 5 · AC-F4-31 · AC-F4-35)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 「식당 미정 1건」(n = 1) 띠를 탭한다 — 그 방문의 식당 정하기로 바로 간다 | register-confirm |
| 2 | register-confirm | find-place | 상호명으로 찾아 한 줄을 고른다 (거리순 후보를 거치지 않고 바로 이 상태로 열린다 — Q-017) | visit-detail |

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 「식당 미정 2건」(n ≥ 2) 띠를 탭한다 | home |
| 2 | home | needs-check | 식당이 빈 방문 카드만 모은 「식당 미정」 보기에서 한 카드를 탭한다 (확정된 방문 카드는 없다) | visit-detail |
| 3 | visit-detail | unmatched | 「식당 정하기」를 누른다 | register-confirm |
| 4 | register-confirm | find-place | 한 줄을 고른다 | visit-detail |

(pc-162) 띠 숫자 · 「식당 미정」 보기의 카드 수 · 꼬리표는 한 규칙이다 — 정해 주길 기다리는 방문만 센다. 「식당 없이 두기」로 둔 방문(「식당 없이 둔 방문」, F5-g)은 셋 어디에도 없으므로 홈 목록에 카드가 있어도 묶음 숫자와 보기 장수가 어긋나지 않는다.

(F-8 · pc-132) 식당 빈 방문의 find-place 는 영수증 속 가게 후보가 있으면 어느 길로 열어도 find-place-receipt 로 선다 — F3-j.

## F5-f · 메뉴 없는 방문에 손으로 메뉴 더하기 (prd: SCR-05 · Q-009)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | default | 메뉴가 0줄인 방문에서 더 보기 → 고치기를 연다 | visit-detail |
| 2 | visit-detail | editing-no-menu | 메뉴 섹션과 「메뉴 더하기」가 보인다(0줄이어도 섹션이 사라지지 않는다). 줄을 더하면 합계는 줄 합으로 자동 계산, 줄이 없을 때만 합계를 직접 입력한다. 고치기 안에서 줄을 모두 지우면 합계 칸은 비어 있다(앞 줄 합을 옮기지 않는다 — 원본 §3 · AC-F4-22). 원래 총액만 있던 방문은 그 값을 고친다. 메뉴도 총액도 없던 방문에 사용자가 직접 적는 총액은 허용한다(앱이 만든 값이 아님, llm-inferred). 저장한다 | visit-detail |

메뉴 이름이 빈 줄이 있으면 저장 때 이름 검증(editing-invalid)이 먼저 걸리고 `total-mismatch-confirm` 창은 띄우지 않는다(rv-q68). 창의 여는 조작은 값을 채운 줄로 한다: `edit-line-add` → `edit-menu-name-0` 채움 → `edit-menu-price-0` 채움(원래 합계와 다른 값) → `save-edit-button`.

합계 보조 줄 (rv-q40): 합계만 있던 방문(예: 18,000원)에서 「메뉴 더하기」를 누르면 합계 칸은 줄 합으로 바뀌지만 **원래 합계는 칸 아래 보조 줄(「원래 합계 18,000원」 취지)로 남긴다**. 줄 합이 원래 합계와 다른 채 저장하려 하면 저장 전에 한 번 묻는다(「합계를 줄 합으로 바꿀까요」 취지 — 바꾸기 · 원래 합계 유지 · 계속 고치기). 같으면 묻지 않는다. 원래 합계가 없던 방문(메뉴도 총액도 없음)은 보조 줄도 확인도 없다. 줄을 모두 지우면 합계 칸은 비어 있다(위 규칙 그대로). 근거: usability:사전방지성(값이 조용히 줄어드는 실수를 막음) · prd(총액 지어내지 않음). 확인 창은 editing-no-menu 의 겹침 화면 `total-mismatch-confirm`(dialog, 창 요소 `total-mismatch-dialog`)이다. 버튼: `total-mismatch-replace`(합계를 줄 합으로 바꾸기 — 저장 진행) · `total-mismatch-keep`(원래 합계 유지 — 줄 합 대신 원래 합계로 저장) · `total-mismatch-continue`(계속 고치기 — 창만 닫음). 여는 조작: `edit-line-add` 로 줄을 더하고 그 줄의 이름 · 단가를 채운 뒤 `save-edit-button` (원래 합계만 있던 방문에서, rv-q68).

고치기의 「취소」(AC-F4-26) = 상단 < 또는 브라우저·제스처 뒤로 가기 → 바뀐 값이 있으면 leave-confirm 의 「버리고 나가기」, 없으면 확인 없이 나간다. 어느 쪽이든 고치기 전과 같은 상태다 (pc-51).

## F5-g · 식당을 못 찾아 「식당 없이 두기」 (prd: SCR-05 · UF-09 · Q-005 · 자이가르닉 효과 주의)
찾는 식당이 목록에 없어도(F2-b · EX-11) 「식당 미정」(정해 주길 기다리는 방문)에서 영영 못 빠지는 일이 없게 끝맺음 길을 둔다. 둔 방문은 「식당 미정」이 아니라 다른 이름 「식당 없이 둔 방문」을 갖는다(용어 사전 · pc-162). 새 식당은 만들지 않는다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | unmatched | 보조 「식당 없이 두기」(`keep-without-place-button`)를 누른다. 토스트는 한 일을 말하는 「식당 없이 뒀어요」 꼴 + 되돌리기(「식당 미정에서 뺐어요」는 쓰지 않는다 — 방금 바뀐 화면 제목과 부딪친다) | visit-detail |
| 2 | visit-detail | unmatched-kept | 화면 제목은 토스트와 같은 말 계열의 「식당 없이 둔 방문」 꼴이고(「식당 미정」으로 남지 않는다) 이름 자리는 흐린 「식당 없음」 꼴이며 꼬리표 · 독촉은 없다. 기록함의 「식당 미정 n건」 묶음에서 빠지고 「식당 미정」 보기에도 나오지 않는다. 식당 정하기는 보조로 남아 언제든 다시 정할 수 있고(F5-c), 주 행동은 「기록함으로」 | home |

## F5-h · 식당 빈 방문을 고치거나 지우기 (prd: SCR-05 · Q-005)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | unmatched | 더 보기(⋯)에서 고치기(날짜 · 시각 — 「이 시각은 사진을 찍은 때가 아닐 수 있어요」를 바로잡는다) 또는 지우기를 연다 | visit-detail |
| 2 | visit-detail | unmatched | 지우기를 확인하면 방문이 사라진다. 기록함에 토스트 「방문을 지웠어요」 + 되돌리기 | home |

## F6 · 점심 전 근처에서 가본 곳 열기 (prd: SCR-12 근처에서 가본 곳 · UF-10)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 「근처에서 가본 곳」을 연다 (식당이 정해진 방문이 1건 이상이거나 꼬리표 「식당 미정」 방문이 1건 이상일 때만 진입을 낸다 — UF-10 사전조건 · F6-b. 기록이 없는 home.empty 와 「식당 없이 둔 방문」만 있는 home.kept-only 에서는 흐리게 자리만 지키고 누르면 이유 토스트만 뜬다 — pc-170 · 묶음 B 로 바뀜, 이 파일 끝 절) | nearby |
| 2 | nearby | ask-location | 위치 사용을 허용한다 | nearby |
| 3 | nearby | loading | 위치를 구하는 동안 기다린다 | nearby |
| 4 | nearby | default | 지난 메뉴와 평가를 보고 한 줄을 탭한다 | place-detail |

## F6-a · 위치를 쓸 수 없음 (prd: SCR-12 · EX-16)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | nearby | ask-location | 위치 물음에서 「다음에」를 누른다 (보조 — 강요하지 않는다) | nearby |
| 2 | nearby | no-location | 「위치를 알 수 없어 자주 간 곳부터 보여 드려요.」를 읽고 자주 간 곳 순 목록에서 한 줄을 탭한다 (위치를 다시 허용하는 한 줄이 곁에 있다) | place-detail |

## F6-b · 가본 식당이 하나도 없음 (prd: SCR-12 · UF-10 사전조건 · user-decision 2026-11-03)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | empty | 기록함이 비어 있으면 「근처에서 가본 곳」 진입 자체를 내지 않는다 (숨김) | - |
| 1-b | home | default | (기록은 있으나 식당이 정해진 방문이 없고 「식당 없이 둔 방문」뿐인 경우) 진입 자체를 내지 않는다 (숨김 · 단계 1 과 같다 — 둔 사람의 선택을 다시 독촉하지 않는다 · pc-170) | - |
| 2 | home | default | (식당이 정해진 방문은 없고 꼬리표 「식당 미정」 방문이 1건 이상인 경우) 「근처에서 가본 곳」을 연다 | nearby |
| 3 | nearby | no-places | 「기록함에서 식당을 정하면 여기에 보여요」 취지의 안내를 읽고 주 행동 open-needs-check 를 누른다. 갈래는 꼬리표 「식당 미정」 수로 나눈다(기록함 묶음 숫자 n 과 같은 세는 법 — 용어 사전 · F5-d, 「식당 없이 둔 방문」은 세지 않는다) — 1건이면 그 방문의 식당 정하기로 바로 간다 | register-confirm |
| 3-b | nearby | no-places | (식당 미정이 2건 이상) open-needs-check 를 누르면 기록함의 식당 미정 보기로 간다 | home |
| 4 | home | needs-check | (3-b 이후) 식당이 빈 방문을 골라 식당을 정한다 (F5-d 의 2건 이상 갈래로 이어짐) | - |
| 4-a | register-confirm | find-place | (3 이후) 상호명으로 찾아 한 줄을 고른다 | visit-detail |

(pc-170) **캡처 픽스처 줄**: nearby.no-places × `no-places-one`(식당 미정 1건 → 바로 식당 정하기) · `no-places-many`(식당 미정 2건 이상 → 식당 미정 보기) · `no-places-mixed`(식당 미정 1건 + 식당 없이 둔 방문 1건 — 띠 n = 1 과 같이 1건 갈래로 바로 식당 정하기, 보기에 닿아도 카드는 n 장) · home.kept-only(식당 없이 둔 방문만 — 근처 버튼이 흐리고 누르면 이유 토스트 `nearby-faint-toast`). 둔 방문만 있는 사람은 no-places 에 닿지 않으므로 그 칸의 주 행동은 늘 식당 미정 ≥ 1 에서만 서고 상태 · 행동 id 는 늘리지 않는다. 식당 미정이 0건인데 주소로 열린 no-places 는 pc-48 처럼 home.default 로 바뀐다.

(F-8 · pc-132) 1건 갈래의 식당 빈 방문에 영수증 속 가게 후보가 있으면 find-place-receipt 로 선다 — F3-j.

## F6-c · 반경 안에 가본 식당이 없음 (prd: SCR-12 · F9 상세 7)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | nearby | empty | 빈 상태와 함께 보이는 가장 가까운 가본 식당 한 줄(거리 포함, `open-nearest-place`)을 연다 — 이 줄이 주 행동의 전부이고 같은 일을 하는 별도 단추는 없다 (Q2-031) | place-detail |

## F6-d · 위치는 구했으나 식당 위치를 모름 (prd: SCR-12 · 3단계 D 묶음 · usability:정확성 · usability:오류회복성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | nearby | no-coords | 내 식당이 모두 좌표 없는 식당(C 묶음 전 · 이름만 적은 식당)이라 거리순을 만들 수 없다 — 「식당 위치를 몰라 거리를 못 재요」 취지의 이유 줄을 읽고 자주 간 곳 순 목록(거리 없음)에서 한 줄을 탭한다 (위치를 다시 허용하는 줄은 없다 — 위치는 이미 구했다) | place-detail |

## F6-e · 일부 식당만 위치를 모름 (prd: SCR-12 · 3단계 D 묶음 · usability:예측가능성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | nearby | default | 좌표 있는 식당만 실제 직선 거리 · 가까운 순으로 보고, 맨 아래 읽기 전용 한 줄(`nearby-unplaced-note`)에서 빠진 식당 수를 안다. 줄은 누르는 곳이 아니다 | place-detail |

기준 한 줄은 동네 이름이 아니라 고정 문구(`nearby-basis`)다 — 좌표→주소 변환을 쓰지 않는다(범위 밖). 거리는 기기 안에서 계산하고 카카오를 부르지 않는다.

## F7 · 식당 기록 보여주기 (prd: SCR-08 식당 상세 · SCR-10 미식 지도 · UF-11)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | map | default | 핀을 탭해 핀 시트(pin-sheet)를 연다 | map |
| 2 | map | default | 핀 시트에서 식당 상세로 간다 | place-detail |
| 3 | place-detail | default | 보여주기를 눌러 한 장 카드를 만든다 | place-detail |
| 4 | place-detail | default | 기기 공유 창으로 보낸다 | - |

## F7-a · 공유 창을 쓸 수 없음 (prd: SCR-08 · EX-17)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | place-detail | share-fallback | 이미지로 저장한다 | - |

## F7-b · 기록함에서 미식 지도로 들어감 (user-decision 2026-11-03: 기록함 상단 아이콘으로 지도 진입 — 원본 기획문서에는 진입점이 없음)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 기록함 상단의 지도 아이콘을 누른다 (보조 행동 — 목록이 보이는 default · needs-check · demo-edited · error 에 같은 상단으로 선다. 기록이 없는 empty 에서는 지도 · 검색 · 근처가 흐리게 자리를 지키고 누르면 이유 토스트만 뜨며 사진 고르기가 주 행동이다, Q2-016 · 묶음 B 로 바뀜) | map |
| 2 | map | default | 방문 수에 따라 크기가 다른 핀을 본다 (F7 단계 1 로 이어진다) | - |

근처(nearby)에는 지도 전환을 두지 않는다 (analysis ux-08).

## F7-d · 지도에서 현재 위치 버튼 — 결과 셋은 상태로 나눠 따로 연다 (prd: SCR-10 · Q2-022 · rv-q94 · pc-59)
하네스는 상태 주소 하나에서 click · fill 로만 겹침을 열기 때문에 위치 결과를 상태 축으로 나눈다. 세 상태는 default 와 같은 지도이고 시나리오가 위치 시도의 결과를 고정한다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | map | locate-denied | 현재 위치 버튼(`current-location-button`)을 누른다 — 위치 허용이 거부된 브라우저라 위치 안내 창(`location-denied-dialog`)이 뜬다 | map |
| 2 | map | locate-unsupported | 같은 버튼을 누른다 — 이 브라우저가 위치를 못 구해 미지원 토스트(`location-unsupported-toast`)가 선다 | map |
| 3 | map | locate-out-of-range | 같은 버튼을 누른다 — 위치는 구했으나 카카오맵이 지원하는 한국 밖이라(3단계 D 묶음에서 뜻이 바뀜: 그림 지도 범위 → 한국) 지도를 옮기지 않고 범위 밖 토스트(`location-out-of-range-toast`)만 선다 | map |

## F7-c · 식당 상세에서 지도로 (prd: SCR-08 · SCR-10 · Q-074)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | place-detail | default | 이름 아래 분류(한식 · 냉면)와 방문 수를 보고, 위치가 있으면 보조 「지도에서 보기」(`see-on-map`)를 누른다. 위치가 없으면 링크가 없다 | map |
| 2 | map | default | 지도가 그 식당 핀 가까이에서 열리고 그 핀의 시트가 열린 채 시작한다 (모든 식당이 보이게 맞추는 첫 범위를 쓰지 않는다). 좌표 없는 식당은 1단계의 링크 자체가 없다 | - |

그 식당이 묶음 핀 안에 있으면(pc-111) 낱개 핀으로 보일 때까지 확대한 뒤 그 핀의 시트를 연다. 최대 확대에서도 풀리지 않는 자리(좌표가 같거나 몇 m 차이)면 최대 확대까지 확대하고, 그 식당이 든 묶음 핀(`map-cluster-same`)을 강조한 채 그 식당의 pin-sheet 를 연다 — 시트는 열리는데 어느 표시가 그 식당인지 보이지 않는 일이 없다.

## F7-e · 지도를 처음 열면 내 식당이 모두 보임 · 묶음 핀 풀기 (prd: SCR-10 · 3단계 D 묶음 결정 3 · 4 · law:선택적 주의)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | map | loading | 지도를 불러오는 동안 기다린다 (누를 행동 없음). 빈 회색 + 돌아가는 아이콘 대신 옅은 지도 결 뼈대(`map-skeleton`)와 흐린 핀 자리가 먼저 보이고, 지도 타일이 뜨면 페이드로 지도로 바뀐다(QA M-05 · law:도허티 임계 · 움직임 줄이기면 바로) | map |
| 2 | map | default | 핀이 있는 내 식당이 서로 가까우면 모두 화면 안에 들어오게 맞춰진 지도를 본다(흩어져 있으면 단계 6 — F-02). 가까운 핀은 「n곳」 알약 모양 묶음 핀(`map-cluster` · D-03 — 방문 횟수를 말하는 낱개 핀 꼬리표 도장과 모양이 다르다)이다. 묶음의 숫자는 **식당 수**다(방문 수가 아니다 — pc-111) | map |
| 3 | map | default | 묶음 핀을 누르면 그 묶음이 한 번에 보이게 확대돼 낱개 핀으로 풀린다 (시트는 열리지 않는다). 확대로 풀리는 묶음일 때만 이렇게 한다 — 풀리지 않는 묶음은 단계 5 | map |
| 4 | map | default | 낱개 핀을 누르면 핀 시트가 열린다 (F7 단계 1 · 2) | place-detail |
| 5 | map | default | 최대 확대에서도 풀리지 않는 묶음 핀(`map-cluster-same`)을 누르면 확대 없이 목록 시트(`cluster-sheet`)가 열리고, 식당 줄(`cluster-row`)을 누르면 그 식당의 식당 상세로 간다 (핀 시트를 거치지 않음). 풀리지 않는 묶음 = 좌표가 같거나 몇 m 차이라 최대 확대에서도 화면에서 다시 묶이거나 포개지는 묶음이다(pc-110) | place-detail |
| 6 | map | scattered | 식당이 멀리 흩어져 있으면(예: 서울 4곳 + 경북 1곳) 지도는 한반도 전체가 아니라 가장 최근 방문한 식당 핀 주변으로 열린다. 낱개 핀 꼬리표(`map-pin-tag`)의 이름과 방문 횟수 글자(`pin-visits` · 도장 없음)가 읽힌다. 내 위치는 쓰지 않는다(웹 위치 물음 없음 · pc-114) — 내 위치로 가려면 현재 위치 버튼 (QA F-02 · usability:예측가능성) | map |
| 6-a | map | scattered | 「모든 식당 보기」(`show-all-places`)를 누르면 지도에 핀이 있는 식당이 모두 보이게 맞춰진다. 모두 보이면 이 버튼은 사라진다. **화면 전체 규칙(pc-189)**: default · scattered · locate-* 어느 상태든, 묶음 핀을 눌러 확대한 뒤에도, 지금 화면에 핀이 다 보이지 않으면 선다(사용자가 지도를 옮기거나 확대해 안 보이게 되면 다시 선다). 식당 상세 「지도에서 보기」로 들어온 경우 · default 처럼 다 보이는 경우에는 처음부터 서지 않는다. 판정은 지도 움직임이 멈춘 뒤 한 번이라 끄는 동안 깜빡이지 않고, 자리는 고정이라 현재 위치 버튼 · 「지도에 없는 식당」 줄을 밀지 않는다(자리는 rules). 「가장 최근 방문한 식당」은 핀이 있는 식당 중 가장 최근 방문이다(가장 최근 방문이 좌표 없는 식당 · 식당 미정이면 건너뜀). 라벨 「모든 식당」은 지도에 있는 식당만 가리키게 /write-copy 가 쓴다 | map |

**풀리지 않는 묶음의 정의 (pc-110):** 이름 `map-cluster-same` 은 그대로 두되 뜻을 「좌표가 정확히 같음」에서 「최대 확대에서도 풀리지 않는 묶음」으로 넓힌다. 묶음을 눌렀을 때 이미 최대 확대이거나, 확대해도 풀리지 않을 묶음(묶음 안 식당들의 거리가 최대 확대의 묶음 거리보다 짧음 · 값은 /rules · 구현 몫)이면 확대하지 않고 cluster-sheet 를 연다. 같은 좌표는 그 한 경우다. 섞인 묶음(같은 좌표 식당 + 가까운 다른 식당)은 먼저 확대하고, 확대 뒤 남은 풀리지 않는 묶음만 시트로 연다 — 두 단계(확대 → 시트)를 이어 누를 수 있다. 시트 줄은 식당 이름 · 방문 수이고 시트 줄 수는 묶음 핀의 숫자(식당 수)와 같다.

핀이 없는 지도의 첫 범위(all-unplaced): 이미 위치 허용이 된 것을 **알 수 있는** 경우에만 현재 위치, 아니면 서울 시청. 권한 상태를 읽을 수 없으면 허용 안 됨으로 보아 위치를 쓰지 않는다(물음도 띄우지 않는다). 지도를 여는 것만으로 위치 물음을 띄우지 않는다. 허용은 됐으나 위치가 정해 둔 시간(값은 /rules · 구현) 안에 오지 않거나 실패하면 서울 시청 그대로 두고 토스트를 띄우지 않는다(누르지 않은 일에 토스트가 뜨지 않는다). 늦게 온 위치는 사용자가 이미 지도를 움직였으면(끌기 · 확대) 지도를 옮기지 않는다 — 움직인 자리를 빼앗지 않는다 (pc-114). 식당이 하나도 없으면 지도를 불러오지 않고 empty.

## F7-f · 좌표 없는 식당을 지도에 올리기 — 방문 모두를 한 번에 옮긴다 (prd: SCR-10 · SCR-04 · 3단계 D 묶음 결정 1(precheck 회차 16 뒤 변경) · usability:정확성 · usability:사용자 주도권 · pc-109 · pc-113)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | map | default | 지도 아래 「지도에 없는 식당 n곳」 줄(`unplaced-line`)을 누른다 — 핀은 가짜 위치에 꽂지 않는다. n 은 식당 수이고 0 이면 줄이 없다 | map |
| 2 | map | default | 목록 시트(`unplaced-sheet`)에서 식당 줄(`unplaced-row`)의 「식당 바꾸기」(`change-place-from-map`)를 누른다. 줄에는 이름 · 방문 수가 있고, 방문이 둘 이상이면 「방문 n건을 함께 옮겨요」 취지 한 줄(`unplaced-move-note` · 문구 /write-copy)이 줄에 함께 보인다 | register-confirm |
| 3 | register-confirm | default | 「식당 바꾸기」 머리 아래에 같은 취지 한 줄(`move-all-note`, 방문 둘 이상일 때)이 보인다. 후보는 그 식당의 방문 중 사진 위치가 있는 가장 최근 방문의 사진 · 일시 · 위치로 구한다. 그런 방문이 없으면 find-place 로 바로 열린다(F2-a) — 이 길의 find-place 는 입력 전 목록 · 검색 결과 모두 **좌표 없는 식당(고치려는 그 식당과 다른 「지도에 없는 식당」)을 고르기 줄로 내지 않고**, 고치려는 식당은 목록 위에 읽기 전용 `current-place-row` 로 둔다(F5-e 와 같은 표시 · 누르지 않음). 빼고 나서 보일 줄이 없으면 `find-place-hint` 모양으로 둔다. 실제 장소를 고르면 그 식당의 **방문 모두**가 그 장소로 한 번에 옮겨진다 | map |
| 4 | map | default | 지도로 돌아와(아래 이력) 그 식당의 새 실제 위치에 핀이 보이고 지도가 그 핀 가까이로 간다(핀 시트는 열지 않는다 · `unplaced-sheet` 는 닫힌 채). 옮긴 식당이 묶음 핀 안이면 F7-c 와 같은 규칙으로 보인다 — 낱개로 보일 때까지 확대하고, 최대 확대에서도 안 풀리면(`map-cluster-same`) 그 묶음 핀을 강조한다. 이미 있는 식당에 합쳐졌으면 그 식당 핀에 같은 규칙을 쓴다. 결과 토스트(`result-toast` · 「식당을 바꿨어요」 + 방문 n건 취지 · 되돌리기는 n건을 함께 되돌린다)가 선다. 그 식당의 방문이 모두 옮겨졌으므로 시트의 줄은 사라지고 「지도에 없는 식당」 n 은 1 줄며, n 이 0 이면 줄이 없다 | - |

**두 길의 차이 (pc-109):** 지도의 「지도에 없는 식당」 시트에서 연 「식당 바꾸기」는 **식당 단위**(그 식당의 방문 모두 한 번에)이고, 방문 상세 더 보기의 「식당 바꾸기」(F5-e)는 **방문 하나 단위**다. 같은 식당이 핀과 시트 줄로 갈라지거나 줄의 n 이 줄지 않는 일이 없도록 지도 길만 식당 단위로 한다. 방문 상세 길은 그 방문 하나만 바꾼다(기존 그대로).

**find-place 진입 길 차이 (pc-116):** 이 길의 find-place 는 좌표 없는 식당을 고르기 줄로 내지 않는다(골라도 지도에 핀이 생기지 않으므로). 방문 상세의 식당 바꾸기(F5-e) · 등록 길의 find-place 는 지금처럼 그대로 둔다.

**되돌리기 뒤 (pc-117):** 결과 토스트의 「되돌리기」를 누르면 방문 모두가 원래 식당으로 돌아간다 — 새 핀이 사라지고(이미 있던 식당에 합쳐졌다면 그 핀의 크기가 원래대로), 「지도에 없는 식당」 줄의 n 이 원래대로 돌아오고, 지도는 그 자리(확대 · 중심) 그대로, `unplaced-sheet` 는 닫힌 채다.

**이력 (pc-113):** 지도 시트 길은 방문 상세를 거치지 않는다. 고르면 register-confirm 칸을 거두고 지도로 돌아온다(이력에 지도가 두 칸 쌓이지 않게 지도 칸까지 되감아 새 값으로 다시 그린다 — 지도 칸이 이력에 없으면 지도를 replace 로 연다). 고르지 않고 나가면(상단 뒤로 · 브라우저 · 제스처 · find-place 뒤로 가기) 지도로 돌아오고 `unplaced-sheet` 가 열린 채이며 방문은 바뀌지 않는다 — 식당 여럿을 차례로 고치는 사람의 손 수가 늘지 않는다. 찾는 식당이 없을 때(find-place-empty)도 같다.

## F7-g · 좌표 있는 식당이 하나도 없음 (prd: SCR-10 · 3단계 D 묶음 결정 1 · 3 · usability:정확성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | map | all-unplaced | 핀이 없는 지도 위에서 「지도에 없는 식당 n곳」 줄을 연다 (주 행동 `open-unplaced` · 지도 범위는 현재 위치(허용된 경우만) 또는 서울 시청) | map |
| 2 | map | all-unplaced | 시트에서 「식당 바꾸기」로 간다 (F7-f 단계 2 이후와 같다 — 식당의 방문 모두를 함께 옮긴다). 고르고 돌아오면 그 식당 핀이 처음으로 생기고 지도가 그 핀 가까이로 간다(묶음 안이면 F7-f 단계 4 와 같은 규칙) | register-confirm |

## F7-h · 지도를 불러오지 못함 (prd: SCR-10 · 3단계 D 묶음 · EX · usability:오류회복성 · usability:예측가능성 · pc-107 · pc-112)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | map | loading | 지도를 불러오는 동안 기다린다. SDK 응답이 정해 둔 시간(값은 /rules · 구현) 안에 오지 않으면 error(네트워크 문구)로 간다 — 끝나지 않는 loading 은 없다 | map |
| 2 | map | error | 지도를 못 불러왔다는 안내를 읽고 「다시 시도」(`retry-map`)를 누른다. 원인별 문구는 /write-copy 가 가른다 | map |
| 2-a | map | error | (다시 시도 대신) 보조 「기록함 보기」(`error-open-home`)를 눌러 기록함으로 간다 — 안심 문장 대신 길로 보여 준다(W-06). 오류 문장은 제목 + 본문 한 문장 | home |
| 3 | map | default | (연결이 돌아온 경우) 지도가 열린다 | - |

원인 처리 (pc-112): SDK 파일 불러오기 실패는 브라우저가 원인을 알려 주지 않는 일이 많다 — **원인을 가를 수 없으면 네트워크 문제로 본다.** 네트워크(원인 모름 포함)는 「다시 시도」가 서버를 실제로 다시 부른다. 다시 눌러도 낫지 않는 원인(키 · 등록하지 않은 도메인 · 사용량 한도)은 누르면 서버를 다시 부르지 않고 안내를 갱신해 반응한다(안내 줄이 잠깐 다시 강조됨 · pc-107 과 같은 방식 · 단추는 막지 않는다). 사용량 한도는 다음 날까지 낫지 않으므로 「오늘은 지도를 열 수 없어요」 취지 문구를 쓴다(문구 /write-copy). 어느 원인이든 상단 뒤로가 기록함으로 나가는 길이다.

## F8 · 재방문 알림으로 지난 평가 떠올리기 (prd: SCR-11 재방문 알림 · SCR-05 방문 상세 · UF-04 · UF-06 · Layer 3 회상 · 사용자 결정 2026-12-03)
지난 방문에 평가가 있으면 알림이 메뉴와 평가를 함께 보여 주고 다시 묻지 않는다(F8). 평가가 없을 때만 평가 액션 3종으로 묻는다(F8-e). [2026-12-17 사용자 결정] 이 알림은 이제 안드로이드 앱의 실제 기능이다(F24 · F25) — 이 장의 상태는 실제 알림이 따를 모양의 시안이며 웹에서는 닿지 않는다(`?state=` 로만 연다). 알림에는 도장이 늘 있고 그 도장은 지난 방문이 n번째였는지를 말하며 지난 방문 날짜 줄과 붙어 있다 — 지금 도착한 이번 방문의 수가 아니다(pc-168).
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | revisit-notification | default | 잠금화면 알림의 한 문장에서 지난 메뉴와 그때 남긴 평가(이유가 있으면 최대 1개 — 여럿이면 SCR-12 근처 목록과 같은 정해진 순서의 첫째)를 읽는다 — 평가 액션 3종은 없다 (평가가 있는 방문 = 그 식당의 가장 최근 방문 · 근처 목록 줄과 같은 방문) | revisit-notification |
| 2 | revisit-notification | default | 알림을 탭한다 (F8-a) | place-detail |

## F8-e · 지난 방문에 평가가 없을 때 알림에서 바로 평가 (prd: SCR-11 · F6 ② 알림에서 바로 응답 · UF-06)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | revisit-notification | unrated | 잠금화면 알림의 지난 메뉴 한 문장을 읽는다 — 평가가 없는 방문이다 | revisit-notification |
| 2 | revisit-notification | unrated | 알림을 펼쳐(`notification-expand`) 나온 평가 액션(좋음·보통·별로) 중 하나를 누른다. 액션이 「지난 방문」에 대한 평가임이 안내로 밝혀져 있다 | revisit-notification |
| 3 | revisit-notification | rated | 저장 확인을 본다 (unrated 에서만 닿는다) | - |

## F8-a · 알림을 탭해 식당 상세로 (prd: SCR-11 · UF-04)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
[2026-12-17] 알림을 탭하면 식당 상세로 간다(옛 목업의 방문 상세 직행을 바꿈 — 실제 알림은 식당 단위이고, 지난 방문 하나를 보려면 식당 상세의 지난 방문 줄을 누른다). 1a~1c 는 같은 도착이다.
| 1a | revisit-notification | default | 평가가 있는 방문의 알림을 탭한다 (주 행동 open-notification) | place-detail |
| 1b | revisit-notification | unrated | 평가가 없는 방문의 알림을 탭한다 (주 행동 open-notification) | place-detail |
| 1c | revisit-notification | rated | 방금 평가를 남긴 뒤 알림을 탭한다 (보조 행동 — rated 의 주 행동은 없음 · 같은 식당을 가리킨다) | place-detail |
| 1d | place-detail | revisit-arrival | 지난 방문 줄이 보이는 위치로 열린 식당 상세에서 그 줄(알림이 말한 방문)을 탭한다 | visit-detail |
| 2a | visit-detail | rated-with-reasons | 출발이 default(평가 있는 방문)이고 이유가 있을 때 — 과거 메뉴와 평가 · 이유를 본다 | - |
| 2a' | visit-detail | rated | 출발이 default(평가 있는 방문)이고 평가만 있을 때 — 과거 메뉴와 평가를 본다(이유 없음) | - |
| 2b | visit-detail | default | 출발이 unrated(평가 없는 방문)일 때 — 과거 메뉴를 보고 평가는 비어 있다 | - |
| 2c | visit-detail | rated | 출발이 rated(방금 평가함)일 때 — 방금 남긴 평가를 본다(이유 없음) | - |

## F8-b · 방문 상세에서 한 줄 평가 (prd: SCR-05 · UF-06 ①)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | default | 하단 평가 칩(좋음·보통·별로) 중 하나를 누른다 — 미평가가 기본이고 독촉하지 않는다 (보조) | visit-detail |
| 2 | visit-detail | default | 같은 칩을 다시 누르면 미평가로 돌아간다 | - |

모션 의도 (QA 2026-12-05 M-01 · usability:변화제시성 — 구조 문서는 의도만 적고 시간 · 이징은 design-rules 6장이 정한다): 칩을 누르면 ① 눌리는 동안 살짝 눌림 → ② 선택 모양으로 채워짐(기록장에 도장을 찍는 느낌) → ③ 이유 칩이 열리는 평가면(F8-d) 이유 칩이 아래에서 순서대로 올라온다(앱에 이미 있는 올라오기 모션 `mo-rise-in` 재사용). 미평가로 돌아갈 때는 이유 칩이 한꺼번에 짧게 사라진다. 움직임 줄이기면 눌림 · 순서 올라오기 없이 바로 최종 모양. 새 상태 · 새 겹침 없음 — default · rated · rated-with-reasons 사이의 전환 연출이다.

## F8-d · 평가 이유 고르기와 근처 목록에서 다시 보기 (prd: SCR-05 · SCR-12 · UF-06 · UF-10 · prd 결정 파일 design/05-review/quality-r3/decisions.md 2026-11-20 · usability:오류회복성 · law:작업 기억)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | default | 평가가 없는 방문이다 — 이유 줄은 없고 화면은 지금과 같다. 한 줄 평가 칩(`rating-good` 등) 하나를 누른다 (보조 — 독촉하지 않는다) | visit-detail |
| 2 | visit-detail | rated | 평가 바로 아래에 그 평가의 이유 칩 줄(`rating-reasons`)이 나타난다. 이유는 하나도 안 골라도 된다 (보조 · 글자 입력 없음 · 주 행동은 그대로 「기록함으로」) | visit-detail |
| 3 | visit-detail | rated-with-reasons | 이유 칩(`rating-reason-tasty` 등)을 하나 이상 누른다 — 누르는 즉시 저장되고 켜짐으로 보인다. 다시 누르면 그 이유만 빠진다 | visit-detail |
| 4 | visit-detail | rated | 평가를 다른 값으로 바꾸거나 같은 평가를 다시 눌러 푼다. 저장되는 값은 항상 지금 켜진 평가의 이유만이다(평가가 없으면 빈 배열). 같은 화면에 있는 동안은 평가별로 고른 이유를 기억해 두므로 앞 평가로 돌아오면(풀었다가 같은 평가를 다시 눌러도) 그 이유가 다시 켜진다. 토스트 · 확인 창 없음. 처음 고르는 평가는 이유 줄이 비어 있고, 풀면 이유 줄이 사라져 default 가 된다. 화면을 떠나면 기억은 사라진다 | visit-detail |
| 5 | visit-detail | rated-with-reasons | 다시 이유를 고른 뒤 상단 뒤로 가기 또는 「기록함으로」로 나간다 (고치기 · 지우기와 무관하게 저장은 이미 끝나 있다) | home |
| 6 | home | default | 점심 전 「근처에서 가본 곳」을 연다 (F6 와 같은 길) | nearby |
| 7 | nearby | default | 식당 줄의 지난 평가 옆에 고른 이유가 함께 보인다 — 이름 · 거리 · 지난 메뉴가 먼저이고 이유는 최대 N개만 보이고 넘치면 「+n」 없이 말줄임으로 줄이며(줄바꿈 없음) 360 폭에서도 넘치지 않는다. empty 의 가장 가까운 식당 줄도 같은 규칙이다. 줄을 탭한다 | place-detail |
| 8 | place-detail | default | 방문 이력 줄에는 평가만 보이고 이유는 넣지 않는다 (이번 범위 밖 — 이유는 방문 상세 · 근처에서 본다) | - |

- 이유 칩은 방문 상세 읽기 화면에만 선다. 고치기(editing 계열)에는 평가 · 이유가 없고 고치기를 저장해도 보존된다. 식당 없는 방문에는 평가 칩이 없으므로 이유도 없다. 재방문 알림 목업(SCR-11)의 평가 액션 3종에서는 이유를 고르지 않는다(범위 밖).

## F8-c · 저장이 막힌 브라우저에서 고침 (prd: SCR-05 · EX-13 · AC-F4-53)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | editing | 값을 고쳐 저장한다 | visit-detail |
| 2 | visit-detail | save-blocked | 저장 불가 안내(제목 · 창을 닫거나 새로고침하면 지금까지 남긴 기록이 사라진다는 본문 · 도움 줄)를 읽는다. 링크 「지금 내보내기」(`blocked-export-link`)를 누르면 설정으로 이동하지 않고 그 자리에서 기록 파일을 바로 내려받고 결과 토스트(`export-toast`)가 선다 (결정 2026-11-08 · Q2-017) | - |

(기록함 쪽 같은 안내는 home.error — 목록 조작은 default 와 같다. 안내 구성과 「지금 내보내기」 동작은 위와 같다: 설정으로 가지 않고 바로 내려받으며 결과 토스트(`export-toast`)를 띄우고 기록함에 머문다 — 링크는 `error-export-link`, Q2-017)

## F9 · 설정에서 내보내기와 전체 삭제, 로그인 시트 (prd: SCR-09 설정 · SCR-13 로그인·회원가입 · UF-07 · UF-12 · F11 결정 2026-11-21)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 설정을 연다 | settings |
| 2 | settings | default | 「기록 내보내기」 줄(`export-row` — 맨 위 꽉 찬 주 버튼이 아니라 다른 줄과 같은 무게의 일반 목록 줄 · QA U-08)을 눌러 기록을 내보낸다 — 그 자리에서 바로 내려받고 결과 토스트(`export-toast`)가 선다 (모든 화면의 「기록 내보내기」와 같다, Q2-017) | settings |
| 3 | settings | default | 「기록 전체 삭제」를 누르면 첫째 확인(delete-all-confirm)이 뜬다 — 창에는 결과 한 줄(지워지는 것 + 되돌릴 수 없음)과 「자세히」(`delete-detail-toggle`)만 보이고 남는 것 · 자세한 말은 눌러야 창 안에서 펼쳐진다(`delete-detail` · 시트가 아닌 자리 안 펼침 · QA U-08 · law:손실 회피) 접힌 한 줄에 꼭 들어가는 것은 상태마다 다르다(pc-188): default · kept = 이 기기의 로그인 전 기록이 지워짐 · 되돌릴 수 없음(kept 의 「계정 기록은 남는다」는 펼침) / signed-in = 계정 기록이 지워짐 · **다른 기기에서도 사라짐** · 되돌릴 수 없음 / erase-deleted = 지워진 계정의 이 기기 기록이 지워짐 · 되돌릴 수 없음. 「자세히」에 펼쳐지는 것: 지워지는 것(방문 n건 · 사진 n장) · 남는 것 · 되돌릴 수 있나. 로그인 상태(signed-in)에서는 계정 기록만 지운다 — 계정에 보관한 기록(서버)과 이 기기 안의 이 계정 기록 · 사진을 지우고 다른 기기에서도 사라지며, 계정과 로그인 · 이 브라우저에 남겨 둔 로그인 전 기록은 남는다고 같은 틀(지워지는 것 / 남는 것 / 되돌릴 수 있나)로 알린다(delete-all-confirm-signed-in — 결정 11 · pc-70, F17-a). 로그아웃 상태(default)에서는 지금 보이는 로그인 전 기록만 지우고, 이 기기에 가려 둔 계정 기록이 있을 때만 창의 「남는 것」에 그 줄이 선다(F17-b). 내보내기는 지금 보이는 기록만 담는다. 「취소」하면 기록은 그대로다 | settings |
| 4 | settings | default | 첫째 확인을 넘기면 둘째 확인(delete-all-final)이 한 번 더 뜬다 — 「되돌릴 수 없어요」를 다시 알린다 (1·2단계 문구는 /write-copy 에서 정한다 — user-decision 2026-11-03). 두 확인 창 모두 설명 아래에 보조 「먼저 기록 내보내기」(`export-before-delete`)가 있어 누르면 그 자리에서 바로 내려받고 결과 토스트(`export-toast`)가 확인 창 위에 서며 창은 그대로 남는다 (Q-041 · Q2-017 — 링크 자리를 「내보냈어요」 줄로 바꾸던 방식은 쓰지 않는다. 실패하면 실패 토스트가 서고 링크는 그대로라 다시 누를 수 있으며 지우기 버튼은 막지 않는다). 어느 확인에서 그만둬도 기록은 그대로다 (AC-F4-52). 끝까지 지우면 빈 기록함에 토스트 「기록을 모두 지웠어요」 (Q-020) | home |
| 5 | settings | default | 계정 항목(testid `account-row`, 로그인 전 · 「준비중」 배지 없음)에서 로그인 시트를 연다 (user-decision 2026-11-03: 설정에서 여는 시트 — analysis ux-13 · cmp-01. 기록함의 로그인 권유 띠에서도 같은 시트가 열린다 — F14) | login |
| 6 | login | default | 「카카오로 로그인」(`login-kakao`)을 누른다 — 카카오 화면으로 나갔다가 돌아온다(F14~F18). 소셜 버튼은 카카오 하나(Apple · Google 은 추후 더할 수 있다 — 지금은 두지 않는다) | login |
| 6-a | login | default | (로그인하지 않고) 시트를 닫는다 — 닫기 · 어둠 누르기 · 아래로 끌기 · Esc · 브라우저 뒤로 가기가 모두 같은 일을 한다: 시트가 내려가는 닫힘이 끝난 뒤 주소가 설정으로 돌아가며, 뒤에 계속 떠 있던 설정은 다시 그려지지 않는다 (Q2-003) | settings |
| 7 | login | migrate | (로그인 직후 이 브라우저에 기록이 있을 때만 뜬다) 기록을 계정으로 옮긴다 — 기본 「옮기기」, 보조 「옮기지 않기」(옮기지 않은 기록은 지우지 않고 로그인 전 기록으로 남는다 — F14-a. 옮기기를 지난 뒤에는 옮기든 옮기지 않든 연 곳과 상관없이 기록함으로 간다). 자세한 흐름은 F14 · F15 | home |
| 8 | settings | default | 맨 아래 「정보」 구역에서 「개인정보 처리방침」 또는 「이용약관」을 누른다 (Q-012) | policy-document |
| 8-a | policy-document | default | 개인정보 처리방침을 읽는다. 뒤로 가기(<)로 설정에 돌아온다 (이용약관은 terms 상태) | settings |
| 8-b | settings | default | 「문의하기」(`contact-row`, 외부 링크 표시)를 누르면 메일 앱이 열린다. 「앱 버전」(`version-row`)은 값만 보이는 읽기 줄이다 | - |
| 9 | login | default | 시트 아래 약관 안내의 밑줄 링크 「이용약관」 · 「개인정보 처리방침」을 누른다 (Q-012) | policy-document |
| 9-a | policy-document | terms | 읽고 뒤로 가기(<)를 누르면 로그인 시트가 열린 설정으로 돌아온다 | login |

메모: login 은 별도 화면이 아니라 연 곳(설정 · 기록함) 위에 올라오는 하단 시트다. 처리 중(loading · migrating)에는 닫을 수 없다. 로그인된 모습의 상태(`?state=` 로 여는 migrate 계열 · settings.signed-in 계열 · home.signed-in 등)는 실제 로그인 없이 가짜 세션으로 열린다. 캡처 때 뒤에 설정 화면이 딤으로 깔려야 한다 (analysis ux-13 · cmp-01). **모달 라우트 (Q2-003):** 주소(`/login`)는 바뀌지만 뒤의 설정 화면은 내려가거나 다시 불러오지 않고 그대로 두며(빈 화면 · 뼈대로 바뀌지 않고, 상단 바도 계속 보인다) 시트만 올라오고 내려간다. 시트 안 약관 링크(단계 9)로 문서 화면에 갔다가 뒤로 오면 같은 모달 라우트로 로그인 시트가 열린 설정에 돌아온다.

---

# 웹 배포 라운드 (user-decision 2026-11-03 · prd)

출시 전략: 최종은 앱 출시, 그 전에 웹으로 배포해 반응을 본다. 기능 설계는 앱 기준 그대로 두고, 웹에서 못 하는 기능은 숨기지 않는다 — 「준비중」 표시를 달아 눌리게 두고, 누르면 「앱 출시 준비중」 안내 겹침 화면(팝업)을 띄운다.

## 「앱 출시 준비중」 겹침 화면 (공통 한 종류)
- 종류 dialog · 요소 `data-testid="app-soon-dialog"` (모든 화면 공통). 기능 이름만 문구 키로 바꿔 끼운다 (문구는 /write-copy).
- 닫기: 확인 버튼 `app-soon-close`. 주 행동은 닫기 하나. 닫으면 열기 전 화면 그대로다.
- screens.json 에는 여는 조작마다 overlay 항목을 둔다 (id 는 상태 안에서만 유일해야 해서 `app-soon-…` 로 나눔, waitFor 는 모두 `app-soon-dialog`).

[2026-11-21 F11] 로그인은 이 표에서 뺐다 — 카카오 로그인이 실제 연동이 되어 「준비중」 배지 · app-soon-login 안내 창이 없다. 아래 표의 login 줄과 알림 줄 · 사진첩 전체 정리 줄은 그대로 읽는다.

Q-023 통일 규칙 (user-decision 2026-11-08): **「준비중」 요소는 모든 화면에서 같은 모양** — 비활성 보조 색 + 「준비중」 배지(눌러도 기록이 바뀌지 않고, 누르면 아래 안내 창 하나가 뜬다). 안내 창은 시트 머리 · 줄 배지와 같은 말을 되풀이하지 않고 지금 할 수 있는 일(예: 기록은 이 브라우저에 그대로 남는다)을 한 줄 더하며 닫기 하나뿐이다. 「출시 소식 받기」 같은 보조 행동은 넣지 않는다(design-rules 12-1 유지).

| 기능 (끼울 이름) | 화면 · 상태 | 여는 조작 data-testid | overlay id | 웹에서 못 하는 이유 |
|---|---|---|---|---|
| 알림 (재방문 알림 + 알림 권한을 한 줄 「알림」으로 합침) | settings · default | `notification-row` | app-soon-notification | 웹은 잠금화면 알림을 보낼 수 없고 앱 푸시 권한도 없음. 같은 알림 이야기를 두 줄로 나눠 같은 안내를 두 번 보이지 않으려 한 줄로 합쳤다 (user 권고 반영 — pc-29). 재방문 알림 화면(revisit-notification)은 앱 기준 목업으로 계약에 남고 웹에서는 들어가는 길이 없다 — ?state= 로만 연다 (pc-31) |
| 사진첩 전체 자동 정리 | scan · default (**주소 전용 앱 기준 상태 — 웹에서는 닿는 길이 없다**, Q-023) | `scan-all-button` | app-soon-scan-all | 웹은 사진첩 전체를 읽을 수 없음 (사용자가 고른 사진 읽기 start-photo-pick 은 웹에서 동작). 소개 3장 · 빈 기록함 · 기록 남기기 시트 모두 사진을 고르면 바로 scan.loading 이나 등록 확인으로 가서 scan.default 를 지나지 않는다 |

웹에서 사진 접근 권한 줄(옛 `photo-permission-row`)은 두지 않는다 — 웹은 사진을 고를 때마다 허용되고 따로 관리할 권한이 없어, 「준비중」으로 보이면 사진 기능이 안 되는 것으로 읽힌다 (pc-29). 앱 기준 설정에는 남는다.

이 밖에 계약 안에서 웹 불가로 본 것: 없음. 위치(nearby)는 브라우저 위치 허용으로, 내보내기는 파일 내려받기로, 공유는 공유 창 없을 때 share-fallback(F7-a)로 웹에서 동작한다. 설정의 위치 권한 줄(testid `location-permission-row`)은 웹에서 동작하는 줄이다 — 값 칸에 브라우저 위치 허용 상태(허용됨 · 묻는 중 · 막힘)를 보이고 준비중 배지·팝업은 없다. 막힘일 때는 브라우저 설정에서 풀어야 한다는 한 줄을 곁에 둔다(문구는 /write-copy). onboarding.permission-denied 는 first-run 2026-12-27 에 폐기했다 — 웹에서 사진 고르기 창을 닫으면 onboarding.page-3 에 그대로 머문다 (pc-30).

**앱에서만 닿는 실제 상태**(목업이 아니다 — 안드로이드 앱에서 실제로 돈다): register-confirm.photo-location-off. 웹에서는 `?state=` 로만 연다.

**웹에서 닿지 않는 앱 기준 목업**: revisit-notification 전 상태 · scan.default. `?state=` 로만 열며 해당 화면의 purpose 에도 같은 사실을 적었다 (pc-31). [2026-11-21 F11] login.migrate · login.loading 은 이 목록에서 뺐다 — 카카오 로그인이 실제로 돌아 웹에서도 닿는 실제 상태다(다만 캡처 · 검수는 실제 로그인 없이 가짜 세션으로 연다).

## 비활성 요소의 상태 (화면별)
「준비중 요소」 = 어두운 보조 색 + 「준비중」 배지, 네이티브 disabled 가 아니라 눌림 가능(탭하면 위 팝업). 기록이 바뀌거나 이동하지 않는다.

| 화면 · 상태 | 준비중 요소 | 보이는 것 | 누르면 |
|---|---|---|---|
| settings · default | 알림 줄 (`notification-row`) | 줄 오른쪽 「준비중」 배지, 값 칸 없음 | 알림 이름이 끼워진 app-soon-dialog |
| settings · default | 계정 줄 (`account-row`) | (2026-11-21 F11) 더 이상 준비중이 아니다 — 「준비중」 배지 없이 보통 활성 줄. 로그인 후에는 닉네임 읽기 줄 + 「로그아웃」 줄로 바뀐다 | 로그인 시트(login)가 열린다 |
| scan · default (주소 전용) | 사진첩 전체 자동 정리 (`scan-all-button` · 단계 목록 아래 보조 줄 · 주 행동 start-photo-pick 은 화면 맨 아래 고정 — D-04) | 비활성 보조 색 + 「준비중」 배지 | app-soon-dialog |
| login · default | (2026-11-21 F11) 준비중 요소 없음 — 카카오 버튼 하나(`login-kakao`, 카카오 채움 · 주 행동). 옛 Apple · Google 줄과 「준비중」 배지 · 어두운 보조 색 · app-soon-login 안내 창은 없앴다. 추후 Apple · Google 버튼을 더할 수 있게 자리만 열어 둔다 | 카카오 화면으로 나갔다 돌아온다 |
| login · migrate | (2026-11-21 F11) 실제 상태 — 로그인 직후 브라우저 기록이 있을 때만 뜬다 | - | - |

주 행동 정책: settings · scan 은 그대로다(준비중 요소는 보조 줄). **login.default 는 single `login-kakao` 로 되돌렸다** (2026-11-21 — 서버 연결로 위 메모대로 되돌림, 근거 usability:예측가능성). 「주 행동은 가장 강해야 한다」와 「준비중은 어둡게」가 부딪치지 않는다(login 에는 준비중 요소가 없다).

## F10 · 겹침 화면 열기 — 앱 출시 준비중 (prd · user-decision 2026-11-03)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | default | 「알림」 줄(준비중)을 누른다. (계정 줄은 준비중이 아니라 로그인 시트를 연다 — F9 단계 5) | settings |
| 2 | settings | default | 앱 출시 준비중 안내(app-soon-dialog)를 읽고 닫는다 | - |

## F10-a · 사진첩 전체 정리를 눌러 봄 (prd · user-decision 2026-11-03)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | scan | default | (앱 기준 · 주소 전용 — 웹에서는 이 화면으로 오는 길이 없다, Q-023 · pc-202 사용자 결정 2026-12-06 으로 설정에서 되돌림) 단계 목록 아래 보조 줄 「사진첩 전체 자동 정리」(`scan-all-button`, 준비중)를 누르고 안내를 읽고 닫는다. 주 버튼 사진 고르기(`start-photo-pick`)는 화면 맨 아래 고정이고 그대로 쓸 수 있다 | scan |

## F10-b · 카카오 로그인 (prd · F11 결정 2026-11-21 — 옛 「로그인을 눌러 봄」(준비중 안내)을 대체)

옛 시나리오(소셜 버튼 · 준비중 안내 창)는 없앴다. 카카오 로그인의 실제 흐름은 아래 F14~F18 이 정한다.

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | login | default | 시트의 「카카오로 로그인」(`login-kakao`)을 누른다. 소셜 버튼은 카카오 하나다. 닫기 · 어둠 누르기 · 아래로 끌기 · Esc · 뒤로 가기는 모두 시트를 닫고 연 곳으로 돌아간다(F9 단계 6-a) | login |



## F11 · 온보딩은 첫 방문에만, 설정에서 다시 보기 (prd · user-decision 2026-11-03)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | (이 브라우저에 기록이 1건 이상 있는 사람이 앱 주소로 들어옴) 소개 없이 바로 기록함이 열린다. 첫 실행 = 이 브라우저에 기록을 남긴 적이 없는 것(이 기기의 모든 묶음 기준 — 로그인 전 기록이든 어느 계정의 가려 둔 기록이든 있으면 첫 실행이 아니다, pc-82 · 원본 기준 — refeat-02 §2 · AC-F3-17, user-decision 2026-11-03). 「온보딩을 지났다」는 표지는 따로 남기지 않고 건너뛴 사실도 남기지 않는다 — 건너뛰기만 하고 기록이 없으면 다음 방문에 소개가 다시 뜬다 | - |
| 2 | settings | default | 「서비스 소개 다시 보기」 줄을 누른다 (testid `replay-onboarding-row`, 보조 줄 — 「준비중」 아님) | onboarding |
| 3 | onboarding | default | 소개를 다시 읽는다. 설정에서 일부러 연 사람은 끝나면 설정으로 돌아오리라 기대하므로 다시 보기로 연 소개의 「나중에 할게요」는 설정으로 돌아간다(이력은 설정 칸까지 되감겨 뒤로 가도 소개로 돌아오지 않는다 — 화면 이력 규칙 rv-q42). 마지막 장 「사진 고르기」는 평소처럼 사진 고르기 → scan 으로 이어지고, 고르기를 닫으면 page-3 에 머문다 (pc-26, 근거 usability:사용자 주도권) | settings |

첫 방문 판정은 새 화면 상태가 아니라 처음 열 때 어느 화면으로 갈지의 규칙이다(이 기기의 어느 묶음이든 기록 1건 이상 여부로만 정한다). **`?state=` 로 연 주소(캡처 · 검수)는 이 규칙의 예외** — 기록 유무와 상관없이 주소가 가리킨 화면·상태를 그대로 연다 (onboarding 의 기존 상태 주소도 그대로).

## F12 · 기록이 이 브라우저에만 저장된다는 안내 (prd · user-decision 2026-11-03)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | default | 설정 위쪽 데이터 구역의 안내(testid `local-storage-note`)를 읽는다 — 로그인 없이 기록은 이 브라우저에만 저장되고, 브라우저 데이터를 지우면 사라진다. 곁에 「기록 내보내기」가 있어 백업으로 이어진다 (읽기만 하는 줄, 눌러야 할 것 없음) | - |

## 영수증 OCR 은 웹에서도 동작 + 전송 고지 제안 (prd · user-decision 2026-11-03)
- F3 · F3-a · F3-b 는 그대로다 (준비중 대상 아님). 실제 연동은 서버 경유 CLOVA OCR 예정.
- 고지 위치 제안: receipt · default 의 「영수증 고르기」 바로 위 한 줄 (testid `receipt-ocr-notice`) — 「영수증 사진은 글자를 읽기 위해 외부 서비스로 보내져요」 취지. 사진이 나가기 전(고르는 순간 전송이 시작됨)에 읽혀야 하므로 default 가 맞다. 팝업·동의 체크는 한 번 더 누르게 만들어 F3 의 탭 수를 늘리므로 권하지 않는다. 근거: llm-inferred (개인정보 전송 전 고지 관례) + prd (OCR 서버 경유). 문구는 /write-copy, 개인정보 처리방침 링크 여부는 사용자 결정.
- loading · result 에는 반복하지 않는다. 단 사진이 나가기 직전인 camera-review 와 camera-unavailable 에는 같은 한 줄을 버튼 위에 보인다 (F-REC, 찍는 길은 고르는 길과 달리 「이 사진 쓰기」를 눌러야 사진이 나간다).

## F12-a · 기록이 처음 생기는 순간의 저장 안내 (prd · pyramid-2 · user-decision 2026-11-03 · pc-27)
설정의 안내(F12)는 기록을 쌓는 과업이 지나지 않는 곳이라, 이 브라우저의 첫 기록이 생긴 직후 같은 취지의 한 줄을 한 번 더 보인다. 겹침 화면이 아니라 화면 안 한 줄이라 overlays 는 두지 않고, 캡처가 열 수 있게 visit-detail 에 상태 `first-saved` 를 더했다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | register-confirm | default | (기록 0건에서) 식당 후보를 탭해 첫 방문을 저장한다 | visit-detail |
| 2 | visit-detail | first-saved | 위쪽 한 줄 `first-save-note` 「기록은 이 브라우저에만 저장돼요」 취지를 읽는다. 곁의 「기록 내보내기」(`export-from-note`)는 설정으로 이동하지 않고 그 자리에서 바로 내려받으며 결과 토스트(`export-toast`)가 선다(보조, Q2-017). 주 행동은 하단 「기록함으로」(F13 · `go-home-done`)이고 안내와 `export-from-note` 는 보조다. 다른 화면으로 가면 사라지고 같은 방문을 다시 열면 default 로 보인다 | settings |
| 2-a | visit-detail | unmatched-first-saved | (첫 기록이 식당 없는 방문인 경우 — 스캔 결과이거나 F2-b 처럼 고르지 않고 나온 경우) unmatched 와 같은 화면 위쪽에 같은 한 줄 `first-save-note` 가 선다. 주 행동은 식당 정하기, 안내와 `export-from-note` 는 보조(링크는 first-saved 와 같이 그 자리에서 바로 내려받고 결과 토스트를 띄운다, Q2-017). 캡처는 이 상태로 연다 (pc-35) | register-confirm |
| 3 | scan | done-first-saved | (첫 기록이 스캔으로 생긴 경우) 결과 요약 아래에 같은 한 줄 `first-save-note` 가 서고, 곁의 「기록 내보내기」(`export-from-note`)는 그 자리에서 바로 내려받으며 결과 토스트(`export-toast`)가 선다 (Q2-017). 캡처는 이 상태로 연다 (scan.done 은 안내가 없는 보통 결과) (pc-35) | home |

`first-save-note` 는 화면 안에 남는 줄이라 같은 순간에 서는 결과 토스트가 사라진 뒤에도 읽을 수 있다 — 토스트가 사라져도 저장 위치 안내를 놓치지 않는다. 첫 기록에서는 토스트 문구를 짧게 둔다. 위(안내 줄)·아래(토스트) 자리 겹침은 규칙 단계(visual-spec) 몫이다 (pc-46).

선 조건: 로그인 전 기록이 0건이던 이 브라우저에 로그인하지 않은 채 첫 방문이 저장된 그 한 번(로그인 중 첫 기록에는 서지 않는다 — 저장 위치가 계정이다, pc-82). 예시 모드(?demo=1)에서는 이 안내를 띄우지 않는다 (pc-33). 설정 안내 `local-storage-note` 는 그대로 둔다. 문구는 /write-copy.

## 공개본 기본 출발 — 빈 기록 (user-decision 2026-11-03 · pc-28)
- **웹 공개본의 기본 출발은 기록 0건이다.** 예시 방문 11건(픽셀 데이터)을 공개본 기록함에 넣지 않는다 — 남의 방문이 내 기록처럼 섞이는 것을 막는다. 예시는 온보딩 소개 이미지로만 쓴다.
- 그래서 처음 들어온 사람은 onboarding(F1) → (건너뛰기) → **home.empty** 로 들어가고, 첫 기록은 home.empty 의 주 행동 start-photo-pick 또는 보조 start-receipt 로 만든다(F2 단계 1 의 기록 남기기 시트 대신 — 같은 register-confirm 으로 이어짐). 기록이 없으니 머리의 지도 · 검색 · 근처 버튼은 흐리게 자리만 지키고 눌러도 이유 토스트만 뜬다 (F6-b · F7-b · 묶음 B 로 바뀜 — 이 파일 끝 절).
- **캡처 · 검수 흐름은 따로다**: `?state=<상태 id>` 주소는 msw 시나리오의 예시 데이터(방문 11건 등)로 채워 그대로 열린다. 이 계약의 시나리오(F1~F9)에서 「채워진 기록 카드」가 나오는 단계는 이 캡처 데이터를 전제로 읽는다.
- 첫 방문 판정과의 결과: 기록이 하나도 없는 사람은 앱 주소로 들어올 때마다 소개를 다시 본다 (F11).

## 예시 모드 `?demo=1` — 사용성 테스트용 (user-decision 2026-11-03 · prd)
공개본 기본은 빈 기록이다(위). 진행자가 참가자에게 주는 **테스트 전용 링크 `?demo=1`** 로만 예시 기록 11건으로 시작해, 모든 참가자가 같은 데이터를 본다.

| 구분 | 주소 | 데이터 | 첫 방문 규칙 | 용도 |
|---|---|---|---|---|
| 공개본 기본 | (없음) | 빈 기록 | 적용 (F11) | 실제 사용자 |
| 예시 모드 | `?demo=1` | 예시 11건 — 실제 기록과 **따로 저장**해 섞이지 않는다 | **적용하지 않음** — 소개 없이 기록함(home.default)이 열린다 | 사용성 테스트 진행 |
| 캡처 · 검수 | `?state=<상태 id>` | msw 시나리오 예시 데이터 | 적용하지 않음 (F11) | 하네스 캡처 |

- 예시 기록은 첫 방문 판정의 「기록 1건 이상」에 세지 않는다 (F11 은 실제 기록만 본다). 예시 모드에서 만든 새 기록도 예시 저장소에 들어가 실제 기록이 되지 않는다.
- 온보딩에 「예시로 둘러보기」 버튼은 두지 않는다 (반응을 본 뒤 결정). `?demo=1` 말고 예시 모드로 들어가는 길은 없다.
- 예시 모드 안에서는 모든 화면 상단에 **예시 띠**(testid `demo-banner`, 「지금은 예시예요」 취지 — 문구는 /write-copy)가 고정으로 선다. 띠 안의 **「예시 끝내고 내 기록 시작」**(testid `demo-exit-button`)은 보조 조작이다. 새 화면 상태나 겹침 화면이 아니라 앱 공통 요소이므로 screens.json 에는 상태·overlay 를 더하지 않았고 모든 화면의 주 행동 정책도 그대로다.
- 띠가 서는 곳: `?demo=1` 로 열린 세션의 모든 화면. `?state=` 만 있는 캡처에는 서지 않고, `demo=1` 이 함께 붙은 주소(예 `?state=demo-edited&demo=1`)에서만 선다 — 예시 띠는 home.demo-edited 칸(`?state=demo-edited&demo=1`) 캡처로 검수한다 — 캡처 칸은 화면×상태 하나에 주소 하나라 home.default 칸은 띠 없는 `?state=default` 로 찍힌다. `?state=default&demo=1` 은 수동 확인용 주소일 뿐 캡처 칸이 아니다 (pc-34 · pc-41).
- 띠는 화면 안내 겹침이 아니라 앱 공통 보조 요소다: 화면의 주 행동(예: 방문 카드 열기)보다 약하게 보여야 하고(크기 · 색 · 위치는 규칙 단계에서 정한다) 「예시 끝내고 내 기록 시작」도 채운 주 버튼이 아니다 (근거 usability:위계 · pc-34).

**예시 모드 세션 규칙 (pc-33)**
- 예시 11건 초기화: 새 탭이나 새 방문자처럼 이 탭에 예시 모드 표지가 없는 상태에서 `?demo=1` 을 열 때마다 처음 11건으로 되돌린다 (다음 참가자가 앞사람 흔적을 보지 않도록).
- 같은 탭 안에서 새로고침하거나 앱 안을 오갈 때는 예시 모드를 유지한다 — 새로고침으로 참가자가 만든 것이 사라지지 않는다 (주소에 demo=1 이 남아 있어도 이 경우 초기화하지 않는다).
- 끝내기 뒤에는 주소창에서 `demo=1` 을 지운다 (뒤로 가기·새로고침으로 예시 모드가 되살아나지 않게).
- 예시 모드에서는 첫 기록 저장 안내(`first-save-note`, F12-a)를 띄우지 않는다. 예시 데이터는 실제 기록이 아니라서다.

**예시 끝내기 확인 창 (pc-32)**: 예시 안에서 참가자가 만들거나 고친 것이 있을 때만 확인 창 `demo-exit-confirm`(overlay · dialog · `demo-exit-dialog`)이 뜬다 — 「만든 예시가 지워져요」 취지, 문구는 /write-copy. 없으면 바로 나간다. 확인 창이 뜨는 상태를 캡처할 수 있게 home 에 상태 `demo-edited` 를 더했다(주소 `?state=demo-edited&demo=1`, 목록은 default 와 같고 만든 것이 있는 쪽). 여는 조작은 `demo-exit-button`. default 에는 만든 것이 없어 이 창이 뜨지 않는다.

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | (`?demo=1` 링크로 열림) 상단 예시 띠를 보며 예시 기록 11건을 훑는다 — 어느 참가자나 같은 데이터다 | - |
| 2 | home | default | 띠의 「예시 끝내고 내 기록 시작」(`demo-exit-button`)을 누른다. 만든 것이 없으면 바로 나가고, 있으면 먼저 확인 창(아래 「예시 끝내기 확인」)을 거친다. 예시 기록만 지워지고 실제 기록은 건드리지 않는다. 이어서 첫 방문 규칙(F11)을 따른다 — 실제 기록이 없으면 온보딩(소개를 이미 건너뛰었어도 기록이 없으므로 다시 뜬다), 있으면 기록함 | onboarding |
| 2-a | home | default | (이 브라우저에 실제 기록이 이미 있는 경우) 같은 조작 뒤 기록함 | home |


## 예시 끝내기 확인 (pc-32 · user 코디네이터 권고)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | demo-edited | (예시에서 기록을 만들거나 고친 뒤) 띠의 `demo-exit-button` 을 누르면 확인 창 `demo-exit-confirm` 이 뜬다 | home |
| 2 | home | demo-edited | 확인하면 예시가 지워지고 첫 방문 규칙(F11)으로 간다. 그만두면 예시 모드로 그대로 남는다 | onboarding |

## F13 · 방문 상세에서 하단 「기록함으로」로 기록함에 돌아가기 (prd · user-decision 2026-11-03)
출발: 지도 · 검색 · 식당 상세 등 여러 단계를 거쳐 방문 상세에 들어오면 상단 뒤로 가기(<)를 여러 번 눌러야 홈에 닿았다. 하단 고정 버튼(testid `visit-detail-done`, 주 행동 id `go-home-done`)을 둔다. 이름 기록: 처음 사용자 안은 「확인하기」였으나, 사전 점검 pc-38 이 auto-decided 의 「맞아요」와 겹쳐 확인한 줄 알고 나가게 된다고 지적해 **사용자가 2026-11-03 이동을 말하는 이름으로 바꾸기로 정했다**(예: 「기록함으로」, 최종 문구는 /write-copy).

**계약 조건 (pc-38)**: 이름은 목적지(이동)를 말하고 확인 · 확정 뜻의 말을 쓰지 않는다. 누르면 「자동으로 정함」 등 어떤 값도 확정하지 않는다.
- **어디서 들어왔든 항상 home** 으로 간다 (코디네이터 권고). 뒤로 가기 < 는 「이전 화면」, 하단 버튼은 「기록함으로」로 역할을 나눈다.
- 이동만 한다. 「자동으로 정함」 표시를 확정하거나 기록을 바꾸지 않는다 (F1 상세 4 — 확인을 강요하지 않음. 이름이 이동을 말하므로 확정으로 읽히지 않는다 — 문구 후보가 확인·확정 뜻이 아닌지는 /write-copy 가 위 조건으로 살핀다).
- **이력 (pc-40 · Q-045 수정)**: 브라우저는 앞 이력을 지울 수 없으므로 「대체(replace)」 하나로는 앞 단계(지도 · 검색 · 식당 상세)가 남는다. 앱 안 이력 깊이를 세어 **가장 가까운 기록함 항목까지 history.go(-n) 으로 돌아간다**. 이력에 기록함이 없으면(방문 상세를 주소로 직접 연 경우) replace 로 기록함을 연다. 어느 쪽이든 기록함에서 뒤로 가기가 방금 방문 상세로 돌아가지 않고, [기록함, 기록함] 이 두 칸 쌓이지도 않는다.
- **도착 상태 (pc-40 · pc-48)**: 기본은 home.default(기록함 기본 보기). 「식당 미정」 보기(home.needs-check)는 기록함 위에 한 칸(`?view=needs-check`) 쌓이지만 **기록함 항목으로 세지 않는다** — 「기록함으로」의 history.go(-n) 은 needs-check 칸을 지나 그 아래 기록함 기본(home.default)까지 간다. 묶음 보기로 되돌리지 않으며 남은 방문은 「식당 미정 n건」 묶음에서 다시 연다. 방문 상세에서 상단 <로 돌아오면 needs-check 가 그대로 열린다.
- **식당 미정이 0건이 되면 (pc-48)**: 식당 정하기 · 「식당 없이 두기」(F5-g) · 지우기로 마지막 남은 방문이 묶음에서 빠진 뒤 home.needs-check 로 돌아오면 빈 카드를 보이지 않고 home.default 로 바꿔(replace) 연다.
- 상태별 정리:

| 상태 | 하단 「기록함으로」 | 주 행동 |
|---|---|---|
| default · auto-decided · save-blocked · first-saved · unmatched-kept | 하단에 선다 | single `go-home-done` (읽는 화면의 나가는 길이 주 행동. 「맞아요」·「바꾸기」·기록 내보내기·영수증 추가는 보조) |
| unmatched · unmatched-first-saved | 보조로 낮춰 선다 | 그대로 single `set-place` (식당 정하기가 먼저, 두 개를 채운 버튼으로 두지 않음) |
| editing · editing-no-menu · editing-invalid | 서지 않는다 — 저장이 주 행동이고 하단 고정 바는 「저장」 하나다(취소 단추는 두지 않는다, Q-037). 저장 않고 나가는 길은 뒤로 가기(미저장 이탈 확인 leave-confirm)가 맡는다 | 그대로 save-edit |
| loading | 서지 않는다 — 불러오는 동안 누를 행동이 없음 | none |
| empty | 서지 않는다 — 이미 주 행동 go-home 이 같은 일을 함 | 그대로 go-home |
| 더 보기 시트 · 지우기 확인 · 미저장 이탈 확인이 떠 있는 동안 | 가려진다 | 겹침 화면 안 버튼이 먼저 |

기존 「영수증 추가」 · 평가 칩 · 「다른 곳인가요?」 같은 화면 안 행동과 「기록함으로」의 시각 위계(채움 정도 · 위치)는 /rules 에서 정한다.

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | map | default | (지도 → 식당 상세 → 방문 상세처럼 여러 단계를 거쳐) 방문 상세에 들어온다 | visit-detail |
| 2 | visit-detail | default | 하단 「기록함으로」(`visit-detail-done`)를 한 번 누른다 | home |

---

## 계정 · 서버 보관 시나리오 F14~F20 (prd · F11 결정 2026-11-21 · 사전 점검 회차 9 · 10 반영 · design/00-prd/backend/decisions.md)
**보관함 모델 (이 절 전체의 바탕):** 이 기기 안에는 「로그인 전 기록」과 「계정별 기록」이 서로 섞이지 않게 따로 보관된다(사진 · 올리지 못한 기록도 같은 보관함). 로그인 = 그 계정의 보관함을 보고 서버와 맞춘다. 로그아웃 = 그 계정의 보관함을 가려 두고 로그인 전 기록을 본다 — 지우지 않는다. 같은 계정으로 다시 로그인하면 사진 · 올리지 못한 기록까지 그대로 돌아오고, 다른 계정에는 보이지 않는다. 지우는 길은 사용자가 직접 고르는 것뿐이다(로그아웃 확인 창의 「이 기기에서 기록도 지우기」 · 설정의 「기록 전체 삭제」 · 「계정 지우기」). 말은 「계정」과 「이 기기」 두 낱말로만 가르고, 설명은 늘 띄워 두지 않고 헷갈릴 그 순간 그 자리에 한 줄만 둔다(문구 메모는 screens.json settings 계약 끝). 이전 결정 4(「로그아웃하면 지운다」)는 이 모델로 바뀌었다.

**세는 규칙 (pc-82 · 결정 2026-11-21):** 모든 화면은 **지금 보이는 묶음 하나**만 쓴다 — 기록함 목록 · 검색(최근 검색어는 묶음마다 따로 둔다) · 미식 지도의 핀 · 근처에서 가본 곳 · 식당 상세의 방문 이력과 방문 횟수 · 방문 상세의 같은 식당 이력 · 「n번째 방문」 계산 · 내보내기 · 기록 전체 삭제. 가려 둔 묶음의 기록은 어느 목록 · 계산에도 나오지 않고 세지도 않는다(그래서 기록함에는 1건인데 「3번째 방문」이 서거나, 가려 둔 남의 기록이 지도 핀으로 나오지 않는다). 최근 검색어는 로그아웃해도 지워지지 않고 그 묶음을 다시 볼 때 돌아온다 — 공용 기기의 다음 사람이 앞 계정의 검색어를 보지 않는다. 옮긴 뒤 · 합친 뒤에는 n번째를 새 묶음 기준으로 다시 센다. **목록 · 계산은 지금 보이는 묶음만이고, 다른 묶음의 건수를 알리는 안내 줄은 예외가 아니라 안내다** — 설정 요약(`summary-local-kept` · `summary-account-deleted`) · 빈 기록함 한 줄(`empty-kept-note`) · 확인 창 「남는 것」 · migrate 의 옛 m건 한 줄 · 로그아웃 안내가 서는지 보는 「가려 둔 기록이 있나」 판정 · 계정 지워짐 띠는 이름과 건수로만 가리키고 목록으로는 보이지 않으며, 지워진 계정 묶음은 설정의 그 줄에서만 센다 · 내보낸다. **예외(목록 · 판정이 지금 보이는 묶음 밖을 보는 곳)는 셋뿐이다.** ① 첫 실행(온보딩) 판정은 이 기기의 **모든 묶음**을 본다 — 어느 묶음에든 기록이 있으면 첫 실행이 아니다(로그아웃 뒤 로그인 전 기록이 0건이어도 소개가 다시 뜨지 않는다). ② 로그인 권유 띠는 **로그인 전 기록만** 센다. ③ 첫 기록 안내 `first-save-note`(「이 브라우저에만 저장돼요」 취지)는 **로그인 전 첫 기록**에만 선다 — 로그인 중 첫 기록에는 서지 않는다(저장 위치가 계정이고 설정 요약이 말한다. 계정 기준 안내가 필요하면 /write-copy 가 정한다).

**지워진 계정의 보관함 (pc-86 · 결정 2026-11-21):** 다른 기기에서 계정이 지워졌다고 서버가 분명히 알리면(신호 값은 구현 몫) 이 기기의 그 계정 보관함은 올리기를 영영 멈춘다. 저절로 지우지 않는다(잘못된 신호로 사진을 잃지 않게). 신호를 받은 순간 로그인은 끝난 것으로 보고 기록함은 로그인 전 기록을 보인다(pc-92) — 지워진 계정 기록은 「지금 보이는 묶음」이 아니고 어느 목록에도 나오지 않는다. 사용자는 설정의 그 줄에서만 전용 내보내기(`export-deleted`) · 「이 기기에서 지우기」(두 단계) 중 고른다. 같은 카카오로 새로 가입해도 그 보관함은 새 계정으로 올리지 않고, 로그인 전 기록처럼 옮길지 묻는 대상에도 넣지 않는다 — 「지워진 계정의 기록」임을 알리고 사용자가 고르게 한다. 로그아웃해 둔 기기는 신호를 알 수 없고 그 계정으로 다시 로그인하는 순간에야 알게 된다 — 그래서 로그아웃 안내는 「다시 로그인하면 돌아와요」를 단정하지 않는 말로 쓴다(/write-copy, pc-94). 세션 만료(F19)와 다르다: 만료는 같은 계정으로 다시 들어오면 이어 올리지만, 지워진 계정에는 이어 올릴 곳이 없다.

공통 전제: 실제 카카오 · 서버 없이 캡처 · 검수하므로 로그인된 모습의 상태(login 의 loading · cancelled · error · migrate 계열, settings.signed-in 계열, home.signed-in · logged-out · logged-out-list · upload-late · login-nudge, visit-detail.photo-unavailable)는 가짜 세션으로 `?state=` 주소가 직접 그린다. 이 표의 「돌아옴」 단계(카카오 화면에서 앱으로)는 상태 주소가 대신한다.

## F14 · 로그인 없이 쓰다가 권유 띠로 로그인 → 기록 옮기기 → 기록함 (prd: SCR-03 · SCR-13 · UF-12 · 결정 1 · 2 · 7 · usability:서비스 주도권 · usability:예측가능성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | login-nudge | (로그인한 적 없고 기록 3건 이상) 목록 위 보조 띠 「기록을 지키려면 로그인해 두세요」(`login-nudge-banner`)를 본다. 닫거나 누를 때까지 보이고, 닫으면(`login-nudge-dismiss`) 다시 뜨지 않고 기록함에 머문다. 식당 미정 묶음 · 근처 진입이 있으면 그 아래 · 목록 바로 위에 서며, 보조 요소가 겹쳐 첫 카드가 첫 화면 아래로 밀리면 띠가 그 열기에서만 접힌다 | home |
| 2 | home | login-nudge | 띠를 눌러(`login-nudge-open`) 로그인 시트를 연다. 누른 뒤에는 로그인을 하지 않고 닫아도 띠가 다시 뜨지 않는다. 설정의 계정 줄에서도 같은 시트를 열 수 있다(F9 단계 5) | login |
| 3 | login | default | 「카카오로 로그인」(`login-kakao`)을 누른다 — 시트를 연 곳(기록함)을 기억해 두고 브라우저가 카카오 화면으로 나갔다가 돌아온다 | login |
| 4 | login | loading | (돌아온 직후) 기억한 연 곳(기록함)을 먼저 그린 위에 시트가 「로그인을 확인하고 있어요」로 선다 — 처리 중에는 닫을 수 없고 누를 것이 없다 | login |
| 5 | login | migrate | (로그인 전 기록이 있을 때만 — 앞 결정 뒤에 새로 생긴 기록이 대상이다. 이 브라우저에서 처음이면 모든 로그인 전 기록이 새 기록이다) 「이 브라우저의 기록 n건을 계정으로 옮길까요?」 — 건수와 최근 기록 2~3건(식당 이름 · 날짜)이 무엇을 옮기는지 알려 준다. 계정에 이미 기록이 있으면 「계정의 기록 k건과 합쳐요」 한 줄이 더해진다(F15). 기본 「옮기기」(`migrate-records`), 곁 한 줄(`migrate-skip-note`)이 옮기지 않으면 어떻게 되는지 알린다 | login |
| 6 | login | migrating | 옮기는 중 — 건수와 진행 표시, 닫기 막힘 | login |
| 7 | login | migrate-done | 「n건을 계정에 옮겼어요」와 한 번만 보이는 「기록은 계정에, 사진은 이 기기에만 보관해요」(`storage-split-note`)를 읽고 「기록함으로」(`finish-migrate`)를 누른다. 옮길 기록이 없는 첫 로그인도 같은 상태가 건수 줄 없이 한 번 뜬다(4 → 7) | home |
| 8 | home | signed-in | 계정 보관함의 기록이 기록함에 그대로 보인다. 권유 띠는 없다. 돌아온 이력 칸은 기록함 주소로 replace 되어 있어 뒤로 가기가 카카오 화면으로 가지 않는다 | - |

## F14-a · 옮기지 않기 = 로그인 전 기록으로 남김 (prd: SCR-13 · 결정 2 · pc-69 · usability:오류회복성 · usability:예측가능성 · usability:변화제시성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | login | migrate | 「옮기지 않기」(`skip-migrate`)를 누른다. 곁 한 줄이 미리 알렸다 — 옮기지 않은 기록은 지우지 않고 로그인 전 기록으로 남고, 로그인해 있는 동안은 가려지며, 로그아웃하면 다시 보이고, 설정에서 나중에 옮길 수 있다. 이 기록은 다시 묻지 않는다(설정 줄로만 옮긴다). 앞 결정 뒤에 새로 생긴 로그인 전 기록이 있으면 그 새 기록만 다시 로그인할 때 한 번 더 묻는다(F16 단계 5-a) | home |
| 2 | home | signed-in | 시트가 닫히고 기록함은 계정 보관함만 보인다. 결과 토스트(`result-toast`, 「로그인했어요. 이 브라우저의 기록은 그대로 두었어요」 취지)가 선다. 계정 기록이 0건이면 home.empty 에 「이 브라우저에 남겨 둔 기록 n건 · 계정으로 옮기기」 한 줄이 서서 기록이 사라진 것으로 보이지 않는다 | settings |
| 3 | settings | signed-in-sync-pending | (남겨 둔 기록 줄이 올리지 못한 기록 줄과 함께 보이는 한 상태 — 한쪽만 있으면 그 줄만 보인다, pc-90) 요약에 「이 브라우저에 남겨 둔 기록 n건」과 보조 「계정으로 옮기기」(`migrate-later-row`)가 보인다 — 토스트를 놓쳤어도 이유가 설정에 남는다. 마음이 바뀌면 F14-c | - |

결정의 근거: 어느 쪽도 지우지 않아 돌이킬 수 없는 손실이 없고, 로그인 = 계정 보관함 · 로그아웃 = 로그인 전 기록이라는 한 가지 규칙이라 예측하기 쉽고, 섞어 보이면 같은 식당이 둘로 보이는 혼란이 생기므로 갈라 둔다. 옮길지 묻는 대상은 「앞 결정 뒤에 새로 생긴 로그인 전 기록」뿐이다(pc-83) — 이미 「옮기지 않기」로 남겨 둔 옛 기록은 다시 묻지 않고 설정 줄로만 옮긴다(공용 기기 사용자를 같은 질문의 반복에서 보호하고, 마음이 바뀐 사람에게는 설정 줄이 있다). 새 기록은 가려지기 전에 한 번 물어, 방금 남긴 기록이 말없이 사라진 것으로 보이지 않게 한다.

## F14-b · 기록 옮기기 실패 · 도중 이탈 (prd: SCR-13 · 결정 2 · pc-73 · usability:오류회복성 · usability:정확성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | login | migrating | (옮기는 중 연결이 끊기거나 서버가 실패) | login |
| 2 | login | migrate-error | 「n건 중 m건 옮겼어요」(`migrate-partial-count`)와 함께, 로그인은 끝났고 나머지 기록은 그대로라는 것을 읽는다. 「다시 시도」(`retry-migrate`)를 누르면 이미 올라간 기록은 다시 올리지 않고 이어 올린다 | login |
| 3 | login | migrate-error | 또는 「옮기지 않고 계속」(`skip-migrate`)을 누른다(시트를 닫아도 같다) — 이미 옮긴 m건은 계정에 남고 나머지 (n−m)건은 로그인 전 기록으로 남는다. 안내 한 줄이 두 묶음의 행방을 모두 적는다. 도착은 F14-a 와 같다 | home |
| 4 | login | migrate-error | (옮기는 도중 탭을 닫았거나 연결이 끊긴 뒤 앱을 다시 열었을 때) 옮기기가 끝나지 않았으면 로그인 시트가 이 모양(이어 옮기기)으로 한 번 열린다 — 앱이 저절로 이어 올리지 않고 사용자가 고른다. 나머지를 말없이 숨겨 두지 않는다. 시트를 닫으면 3 과 같다 | login |
| 5 | login | migrate | (옮길지 묻는 중 — 아직 고르기 전 — 앱을 닫았다 다시 열었을 때) 묻는 시트가 다시 뜬다. 고르기 전까지 설정의 「로그인 전 기록」 줄에는 그 기록을 세지 않는다 — 묻는 시트가 유일한 입구이고 고른 뒤(옮기기 · 옮기지 않기)에야 줄에 센다(의도 — 결정 2026-11-22) | login |

## F14-c · 남겨 둔 기록을 나중에 계정으로 옮기기 — 로그인한 채로 (prd: SCR-09 · SCR-13 · pc-69 · usability:서비스 주도권)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | signed-in-sync-pending | 「이 브라우저에 남겨 둔 기록 n건」 줄의 「계정으로 옮기기」(`migrate-later-row`)를 누른다 — 로그아웃했다가 다시 로그인하는 우회로 없이 옮긴다 | login |
| 2 | login | migrate | 같은 migrate 가 설정 위에 열린다. 보조는 「옮기지 않기」가 아니라 「나중에」(시트 닫기 — 아무것도 바뀌지 않고 설정으로) | login |
| 3 | login | migrating | 옮기는 중 | login |
| 4 | login | migrate-done | 「n건을 계정에 옮겼어요」(계정에 이미 기록이 있으면 합친 건수 줄도). 「기록함으로」 — 옮기기를 지난 뒤에는 연 곳과 상관없이 기록함으로 간다 | home |
| 5 | home | signed-in | 옮긴 기록이 계정 보관함에 합쳐져 보인다 | - |

## F15 · 다른 기기에서 로그인 → 계정 기록과 합침 (prd: SCR-13 · SCR-03 · 결정 3 · 6 · pc-74 · pc-75)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | login | default | (다른 기기에서 쓰던 계정으로, 이 기기에도 로그인 전 기록이 있다) 「카카오로 로그인」을 누르고 돌아온다 | login |
| 2 | login | migrate | 건수와 최근 기록 2~3건, 그리고 「계정의 기록 k건과 합쳐요」를 읽고 「옮기기」를 누른다 | login |
| 3 | login | migrate-done | 옮긴 건수에 더해 「같은 식당 · 같은 날 · 2시간 안의 방문 n건은 하나로 합쳤어요」와 「메뉴는 두 기록의 줄을 모두 남겼어요 · 평가는 비어 있지 않은 쪽, 둘 다 있으면 더 최근에 고친 쪽을 남겼어요」 취지(`migrate-merged-note` — 사라진 내용이 없다는 것과 고른 값만 말한다)를 읽는다. 합치기 값 규칙(pc-85): 메뉴는 줄 단위로 합친다 — 같은 이름의 줄은 하나로 두고(수량 · 단가가 다르면 더 최근에 고친 쪽의 값) 나머지 줄은 모두 남긴다. 평가와 이유는 한 묶음이라 더 최근에 고친 쪽의 평가와 그 이유를 함께 남긴다(다른 쪽의 이유를 붙이지 않는다). 식당은 비어 있지 않은 쪽 · 둘 다 있고 다르면 더 최근에 고친 쪽. 합계는 합친 줄에서 파생 계산한다(줄이 없는 방문의 금액은 식당과 같은 규칙). 「메모」는 범위 밖 필드라 규칙에 없다 · 사진은 이 기기 것이 붙는다. 「기록은 계정에, 사진은 이 기기에만 보관해요」가 한 번 보인다. 「기록함으로」(`finish-migrate`) | home |

(합치기 값 규칙 · pc-96: 평가와 이유는 한 묶음이라 「한쪽만 비어 있지 않으면 그쪽 · 둘 다 있으면 평가를 마지막으로 고친 쪽」을 남긴다. 「고친 때」는 기록 단위가 아니라 값 묶음 단위다 — 평가(+ 이유) · 메뉴 줄 · 식당 · 날짜 시각이 각각 자기 묶음의 고친 때를 따로 본다. 같은 이름 메뉴 줄의 메뉴별 평가도 같다. 일부러 푼 평가와 빈 값을 가를지는 구현 몫. 사진 표시 `hasPhoto` 는 묶음 없이 「한쪽이라도 참이면 참」 — pc-154 · F23.)
| 4 | home | signed-in | 합친 기록이 보인다. 다른 기기에서 만든 기록은 사진 원본이 없어 카드의 사진 자리가 기존 사진 없음 모양이다(결정 6 — 목록 카드에는 설명 글을 두지 않는다) | visit-detail |
| 5 | visit-detail | photo-unavailable | 메뉴 · 금액 · 이력은 그대로 보고, 접힌 사진 자리의 「이 기기에는 사진이 없어요」 설명으로 고장이 아님을 안다. 이 기기에 사진을 넣을 수 있다(F23-b · 2026-12-03 재정의, 앞선 pc-75 대신) | - |

(새로 생긴 로그인 전 기록이 없으면 migrate 를 지나지 않는다 — 처음 로그인이면 migrate-done 이 건수 줄 없이 한 번, 그 밖에는 시트가 닫혀 연 곳에서 닉네임이 보인다.)

## F16 · 로그아웃 — 지우지 않고 가려 둔다 (prd: SCR-09 · 결정 4 변경 2026-11-21 · pc-68 · usability:오류회복성 · law:손실 회피 · law:멘탈 모델)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | signed-in | 닉네임 줄 아래 「로그아웃」(`logout-button`)을 누른다 | settings |
| 2 | settings | signed-in | 로그아웃 확인 창(`logout-confirm`)을 읽는다 — 틀은 「지워지는 것: 없음(이 기기에서 계정 기록이 가려질 뿐) / 남는 것: 계정의 기록 · 이 기기의 사진 · 올리지 못한 기록 / 되돌릴 수 있나: 같은 계정으로 다시 로그인하면 그대로 돌아와요」. 로그아웃하면 로그인 전 기록이 보인다는 한 줄. 「취소」하면 아무것도 바뀌지 않는다 | settings |
| 3 | settings | signed-in | 「로그아웃」(`logout-ok`)을 누르면 계정의 기록 · 사진 · 올리지 못한 기록이 이 기기에서 가려지고(지워지지 않는다) 로그인 전 모습의 설정(default)에 머문다. 결과 토스트(`result-toast`, 「로그아웃했어요」 취지) | settings |
| 4 | home | logged-out | 기록함으로 가면 — 로그인 전 기록이 없을 때(옮긴 기록은 모두 계정으로 갔으므로 흔한 경우) 빈 화면 대신 「로그아웃했어요 · 다시 로그인하면 기록이 돌아와요」가 선다. 이 상태의 주 행동은 빈 기록함과 같은 새 기록 시작(`start-photo-pick`)이고, 카카오 로그인(`login-open`)은 안내 곁 보조 · 닫기(`logged-out-dismiss`, 닫으면 home.empty)가 있다. 기록이 사라졌다고 믿지 않게 하는 한 줄이다 | login |
| 4-a | home | logged-out-list | 로그인 전 기록이 있으면 그 목록이 보이고 위에 약한 한 줄(`logged-out-band`)이 같은 말을 한다. 이 안내는 다시 로그인 · 닫기 · 로그인 전 기록 새로 남김 · 지우기 선택 · 로그아웃 상태의 「기록 전체 삭제」(F17-b)에 사라진다. 정한 기간이 지나도 가려 둔 기록이 있는 동안은 없애지 않고, 큰 안내(logged-out)는 빈 화면 안 약한 한 줄(`logged-out-faint-note`, 닉네임 없이)로 낮아진다 — 오래 뒤 돌아온 사람이 「처음 쓰는 빈 화면」만 보지 않게 한다(pc-88) | login |
| 5 | login | default | 같은 계정으로 「카카오로 로그인」 — 돌아오면 새로 남긴 로그인 전 기록이 없을 때 옮기기를 묻지 않고(있으면 5-a) 시트가 닫혀 연 곳(기록함)에서 사진 · 올리지 못한 기록까지 그대로 돌아온 계정 기록이 보인다. 다른 계정이면 그 계정의 보관함이 열리고 앞 계정의 것은 보이지 않는다 | home |
| 5-a | login | migrate | (로그아웃한 채 로그인 전 기록을 새로 남겼다면) 돌아오면 그 새 기록만 대상으로 옮길지 한 번 더 묻는다 — 건수 · 최근 기록 2~3건 · 공용 기기 단서는 처음과 같다. 이미 「옮기지 않기」로 남겨 둔 옛 기록은 다시 묻지 않고 한 줄(「남겨 둔 옛 기록 m건은 설정에서 옮길 수 있어요」 취지)로만 알린다. 「옮기기」면 새 기록이 계정으로 가고, 「옮기지 않기」면 F14-a 와 같이 결과 토스트가 선다 | home |

## F16-a · 「이 기기에서 기록도 지우기」를 골라 로그아웃 — 공용 기기 (prd: SCR-09 · 결정 4 변경 · 혼동 방지 7 · pc-68 · law:손실 회피 · usability:사전방지성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | signed-in | 로그아웃 확인 창에서 보조 선택 「이 기기에서 기록도 지우기」(`logout-erase-option`)를 누른다. 이 체크는 설명 아래, 확정 버튼 줄과 떨어진 따로 한 줄이고 줄 전체가 눌림 영역이다(버튼을 누르려던 손이 체크를 먼저 건드리지 않게). 창을 열 때마다 꺼진 채로 시작한다 | settings |
| 2 | settings | signed-in | 같은 창에 경고(`logout-erase-warning`)가 선다 — 지워지는 것: 이 기기 안의 이 계정 기록 · 사진(올리지 못한 기록이 있으면 그 n건은 서버에도 없어 영영 사라진다) / 남는 것: 계정의 서버 기록 / 되돌릴 수 있나: 사진은 다시 로그인해도 돌아오지 않는다. 확정 버튼이 위험 모양의 「지우고 로그아웃」으로 바뀐다. 올리지 못한 기록이 있는 채 지우기를 고른 모양(sync-pending + 지우기 경고)이 가장 무거워 따로 캡처한다(`logout-erase-warning-sync-pending`) — 360×800 에서 버튼 줄이 창 안에 남는지 보고, 넘치면 창 본문만 스크롤하고 버튼 줄은 고정한다 | settings |
| 3 | settings | signed-in | 먼저 「기록 내보내기」(`export-before-logout`)를 권한다 — 누르면 그 자리에서 내려받고 결과 토스트(`export-toast`)가 창 위에 선다. 지우기 버튼은 막지 않는다 | settings |
| 4 | home | default | 지우고 로그아웃하면 이 기기에 가려 둔 기록이 없으므로 「로그아웃했어요」 안내가 서지 않고 평소의 기록함(로그인 전 기록 목록 · 없으면 빈 화면)이 보인다 | - |
| 5 | visit-detail | default | (나중에 같은 계정으로 다시 로그인하면) 기록은 돌아오지만 이 기기에서 지운 사진 자리는 기존 사진 없음 모양(설명 글 없음)이다 — 이 기기가 찍은 기기라 「사진은 찍은 기기에만 있어요」는 사실과 다르다. 그 설명은 다른 기기에서 만든 기록(F15 단계 5)에만 선다 | - |

## F16-b · 올리지 못한 기록이 있는 채 로그아웃 (prd: SCR-09 · pc-68 · 서버 저장 원칙 · law:손실 회피)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | signed-in-sync-pending | 요약의 「아직 올리지 못한 기록 n건」을 보고 로그아웃을 누른다 | settings |
| 2 | settings | signed-in-sync-pending | 확인 창(`logout-confirm-sync-pending`)에 「올리지 못한 n건은 이 기기에 그대로 있다가 다시 로그인하면 이어 올려요」 한 줄과 보조 「지금 올리기」(`sync-now`)가 더해진다. 그대로 로그아웃해도 그 n건은 지워지지 않고 가려진다. 남겨 둔 로그인 전 기록 줄이 함께 보이는 모양이면 창에 「남겨 둔 n건이 보여요」 한 줄이 더 든다(같은 상태). 「이 기기에서 기록도 지우기」를 고르면 그 n건은 서버에도 없어 사라진다고 경고가 따로 적는다 | settings |
| 3 | settings | signed-in-sync-pending | 확인하면 F16 단계 3 과 같다. 같은 계정으로 다시 로그인하면 이어 올린다(같은 `id` 라 둘이 되지 않는다 — 결정 10) | settings |

## F17 · 계정 지우기 (prd: SCR-09 · 결정 5 · pc-77 · pc-78 · usability:사전방지성 · usability:오류회복성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | signed-in | 맨 아래 위험 구역의 「계정 지우기」(`delete-account-button`)를 누른다 | settings |
| 2 | settings | signed-in | 첫째 확인(`delete-account-confirm`) — 틀은 「지워지는 것: 계정과 서버에 보관한 모든 기록 · 이 기기 안의 이 계정 기록과 사진 / 남는 것: 이 브라우저의 로그인 전 기록(있으면) · 다른 계정의 가려 둔 기록 · 다른 기기에 남은 이 계정의 기록(「다른 기기에 남은 기록은 그 기기에서 지워야 해요」 — 계정 지우기는 다른 기기에 따라가지 않는다, pc-86) / 되돌릴 수 있나: 없음, 바로 완전히 지우며 다시 가입하면 빈 계정」. 보조 「먼저 기록 내보내기」(`export-before-delete-account`)는 그 자리에서 내려받고 결과 토스트(`export-toast`)가 창 위에 선다. 「취소」하면 아무것도 바뀌지 않는다 | settings |
| 3 | settings | signed-in | 둘째 확인(`delete-account-final`)에서 되돌릴 수 없음을 한 번 더 읽고 「계정 지우기」 위험 버튼(`delete-account-final-ok`)을 누른다 | home |
| 4 | home | empty | 계정과 서버 기록과 이 기기 안의 이 계정 기록 · 사진이 지워지고 로그아웃된 채 기록함에 선다 — 로그인 전 기록이 있으면 home.default(그 목록), 없으면 home.empty. 가려 둔 기록이 없으므로 「로그아웃했어요」 안내는 서지 않는다. 결과 토스트(`result-toast`, 「계정과 기록을 지웠어요」 취지) | - |
| 3-a | settings | signed-in-delete-failed | (서버에 닿지 않아 지우지 못함) 창은 닫히지 않고 실패 토스트(`result-toast`, `delete-account-failed-toast`)가 서며 기록은 그대로다. 다시 누를 수 있다 | settings |

## F17-a · 로그인 중 「기록 전체 삭제」 — 계정 기록만 (prd: SCR-09 · 결정 11 · pc-70 · pc-77 · pc-78 · law:손실 회피)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | signed-in | 「기록 전체 삭제」(`delete-all-button`)를 누른다. (내보내기 줄 아래 한 줄이 「지금 보이는 기록(계정 기록 n건)을 내보내요」라고 범위를 알린다) | settings |
| 2 | settings | signed-in | 첫째 확인(`delete-all-confirm-signed-in`) — 틀은 「지워지는 것: 계정에 보관한 기록 n건(서버) + 이 기기 안의 이 계정 기록 · 사진, 다른 기기에서도 사라져요 / 남는 것: 계정과 로그인(계정까지 지우려면 계정 지우기) · 이 브라우저에 남겨 둔 로그인 전 기록 m건(있으면, 건드리지 않아요) / 되돌릴 수 없어요」 | settings |
| 3 | settings | signed-in | 둘째 확인(`delete-all-final-signed-in`)에서 「기록 지우기」 위험 버튼을 누른다. 두 창 모두 「먼저 기록 내보내기」(`export-before-delete`)가 있다 | home |
| 4 | home | empty | 빈 기록함에 완료 토스트(`delete-all-done-toast-signed-in`)가 선다. 남겨 둔 로그인 전 기록이 있으면 빈 기록함의 한 줄이 그 사실과 「계정으로 옮기기」를 알린다 | - |

## F17-b · 로그아웃 상태의 「기록 전체 삭제」 — 로그인 전 기록만 (prd: SCR-09 · 결정 11 · pc-84 · law:손실 회피 · usability:정확성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | default | (로그아웃 상태 — 지금 보이는 것은 로그인 전 기록) 「기록 전체 삭제」(`delete-all-button`)를 누른다 | settings |
| 2 | settings | default | 첫째 확인(`delete-all-confirm`) — 지워지는 것: 로그인 전 기록(방문 n건 · 사진 n장) / 남는 것: 이 기기에 가려 둔 계정 기록(있을 때만 — 아래 따로 한 줄이 아니라 「남는 것」 줄 안에 「로그아웃해 둔 계정의 기록은 이 기기에 그대로 남아요(다시 로그인하면 돌아와요)」를 둔다. 로그인 없이 계정 기록을 지울 수 없다) / 되돌릴 수 없어요. 계정 기록까지 이 기기에서 비우는 길은 「그 계정으로 로그인 → 로그아웃 창의 이 기기에서 기록도 지우기」(F16-a) 하나다 | settings |
| 3 | settings | default | 둘째 확인(`delete-all-final`)에서 지운다. 가려 둔 계정 기록 · 사진은 건드리지 않는다 | home |
| 4 | home | empty | 빈 기록함에 완료 토스트가 선다. 가려 둔 계정 기록이 남아 있어도 「로그아웃했어요」 안내(home.logged-out)는 세우지 않는다 — 방금 지우기를 골랐으므로 안내와 부딪치지 않는다(home 계약의 사라지는 조건). 가려 둔 기록은 다시 로그인하면 돌아온다 | - |

## F18 · 카카오 복귀 — 취소 · 실패 · 결과 없음 · 새로고침 · 이미 로그인됨 (prd: SCR-13 · EX · pc-71 · usability:오류회복성 · usability:예측가능성 · usability:기억성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | login | default | 「카카오로 로그인」을 누르고 카카오 화면에서 취소한 뒤 앱으로 돌아온다. 떠나기 전에 시트를 연 곳(설정 · 기록함)을 기억해 두어 돌아오면 그곳을 그린 위에 시트가 선다 | login |
| 2 | login | cancelled | 「로그인하지 않았어요. 기록은 그대로예요」 취지를 읽는다 — 오류가 아니라 사용자가 정한 일이다. 「다시 로그인」(`login-kakao`)을 누르면 카카오로 다시 나가고, 시트를 닫으면 연 곳으로 돌아간다 | login |
| 3 | login | error | (네트워크 실패 · 서버 실패) 무엇이 안 됐고 무엇을 하면 되는지만 읽는다 — 연결 확인 또는 잠시 뒤 다시. 「다시 시도」(`retry-login`)는 처음부터 카카오로 다시 나간다. 시트를 닫으면 연 곳으로 돌아가고 이 브라우저의 기록은 건드리지 않았다 | login |
| 4 | login | cancelled | (카카오 화면에서 취소 버튼 대신 브라우저 뒤로 가기로 돌아와 결과가 없다) loading 에 머물지 않고 cancelled 로 보인다 | login |
| 5 | login | loading | (loading 에서 새로고침) 로그인 확인값을 다시 쓰지 않는다 — 로그인이 이미 끝났으면 다음 단계(migrate · migrate-done 또는 닫힘)로, 끝나지 않았으면 default 로 간다. 성공한 로그인이 error 로 보이지 않는다 | login |
| 6 | login | migrate | 처리를 마치면 돌아온 이력 칸이 연 곳 주소로 replace 된다 — 이후 뒤로 가기가 카카오 화면이나 끝난 로그인으로 가지 않는다 | home |
| 7 | settings | signed-in | (이미 로그인된 채 `/login` 에 닿았을 때 — 주소로 열기 · 옮기기를 지난 뒤 뒤로 가기로 낡은 `/login` 칸에 닿기 포함) default 시트가 다시 서지 않고 시트를 열었던 화면으로 replace 된다(연 곳을 모르면 설정 — 이 표는 설정에서 연 경우). 옮기기가 끝나지 않았으면 F14-b 단계 4 의 시트가 열린다 | - |

## F19 · 세션 만료 — 로그아웃이 아니다 (prd: SCR-09 · pc-72 · usability:기억성 · usability:오류회복성 · law:손실 회피 · law:몰입)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | signed-in | (오래 안 씀 · 카카오 연결 끊음 · 서버의 거절로 로그인이 끝남) 기록함은 평소와 같이 그대로 보인다 — 보관함을 가리거나 지우지 않고 서버에 올리는 것만 멈춘다. 과업 도중 끼어드는 알림은 없다 | settings |
| 2 | settings | signed-in-expired | 계정 줄 아래 「다시 로그인해 주세요」(`relogin-row`)와 요약의 「로그인이 끝나 올리지 못해요. 기록은 이 기기에 그대로 있어요」를 읽는다. 올리지 못한 기록이 있으면 건수 줄도 함께 | login |
| 2-a | settings | signed-in-expired | (서버가 필요한 행동 — 계정 지우기 · 로그인 상태의 기록 전체 삭제 · 지금 올리기)를 누르면 「먼저 다시 로그인해 주세요」 안내와 함께 로그인 시트로 간다(`relogin-row` 와 같은 일 — 이 기기만 지우고 서버에 남는 반쪽 상태를 만들지 않는다, pc-89). 로그아웃 · 내보내기는 서버 없이 되므로 그대로다 | login |
| 3 | login | default | 같은 계정으로 다시 들어오면 이어 올리고 옮기기는 묻지 않는다. 다른 계정이면 그 계정의 보관함이 열리고 먼저 계정의 보관함은 그대로 가려 둔다 | home |

## F19-a · 계정이 지워짐 — 다른 기기에서 지움 · 로그아웃한 기기에서 알게 됨 — 만료와 다르다 (prd: SCR-09 · SCR-03 · pc-86 · pc-92 · pc-93 · pc-94 · usability:정확성 · law:멘탈 모델 · law:손실 회피 · usability:오류회복성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | (로그인 중 서버가 계정이 지워졌다고 분명히 알림 — 로그인은 끝난 것으로 본다) 기록함은 **로그인 전 기록**을 보인다(없으면 home.empty, 캡처 픽스처 `account-deleted-empty`). 지워진 계정 기록은 목록에 나오지 않는다. 그 뒤 새로 남기는 기록은 로그인 전 기록이다. 보조 띠 자리에 약한 한 줄 `account-deleted-band`(「이 기기에 남은 기록 n건 · 설정에서 내보내거나 지울 수 있어요」 취지)가 선다 — 닫거나 누를 때까지 보이고(접힌 열기는 세지 않음) 닫으면(`account-deleted-dismiss`) 누르면(`account-deleted-open`) 다시 뜨지 않는다. 띠는 한 번에 하나 규칙에서 가장 앞선다(올릴 계정이 없으므로 올리지 못한 기록 띠는 서지 않고, 지워진 계정 기록은 「가려 둔 기록」 판정에 세지 않아 로그아웃 안내도 서지 않는다) | settings |
| 2 | settings | account-deleted | 로그인 전 모습의 설정에서 요약 `summary-account-deleted`(「이 계정은 지워졌어요 · 이 기기에 남은 기록 n건」 취지)를 읽는다. 올리기는 멈췄고 `relogin-row` 는 없다. 계정 줄은 「로그인하기」(`account-row`). 그 줄의 보조 둘: 전용 「지워진 계정의 기록 내보내기」(`export-deleted` · 범위 줄 `export-deleted-scope-note` — 지워진 계정 기록을 담는다고 밝히며 결과 토스트 겹침 `export-deleted-toast`) · 「이 기기에서 지우기」(`erase-deleted-button`). 일반 「기록 내보내기」(`export-data`, 주 행동 그대로)는 지금 보이는 로그인 전 기록만 담는다. 저절로 지우지 않는다 | settings |
| 3 | settings | account-deleted | 「이 기기에서 지우기」를 누르면 첫째 확인(`erase-deleted-confirm`) — 지워지는 것: 이 기기 안의 지워진 계정 기록 n건 · 사진 / 남는 것: 이 브라우저의 로그인 전 기록(있으면) · 다른 계정의 가려 둔 기록 / 되돌릴 수 있나: 없어요 — 서버에도 없는 마지막 사본이에요. 「먼저 기록 내보내기」(`export-before-erase-deleted`, 겹침 `export-before-erase-deleted-toast`)가 있고 지우기 버튼은 막지 않는다. 다음 단계(`erase-deleted-next`) | settings |
| 4 | settings | account-deleted | 둘째 확인(`erase-deleted-final`)에서 「되돌릴 수 없어요 · 사진은 어디에도 남지 않아요」를 한 번 더 읽고 위험 버튼(`erase-deleted-final-ok`)으로 지운다. 완료 토스트(`erase-deleted-done-toast`). F17-b 와 같은 두 단계 · 같은 틀이다 | home |
| 5 | home | empty | 도착: 로그인 전 기록이 없으면 home.empty, 있으면 home.default. 로그아웃 안내(home.logged-out)는 세우지 않고 계정 지워짐 띠도 사라진다 | - |
| 6 | login | default | (로그아웃해 둔 기기에서 그 계정이 다른 기기에서 지워졌다면 — 이 기기는 로그인이 없어 그때까지 알 수 없다) 같은 카카오로 다시 로그인하면 서버가 계정이 없다고 알려 새 빈 계정이 생긴다. 이 기기의 지워진 계정 기록은 새 계정으로 올리지 않고 옮길지 묻는 대상에도 넣지 않는다(새 로그인 전 기록이 있으면 그 기록만 묻는다) | home |
| 7 | home | empty | 도착한 기록함(빈 새 계정 — 캡처는 home.empty 의 `account-deleted-empty` 와 같은 모양)에 같은 띠 `account-deleted-band` 가 한 번 선다. 로그아웃 안내의 「다시 로그인하면 돌아와요」는 단정하지 않는 말이라 거짓이 되지 않고, 이 띠가 바로 이유를 말한다. 누르면 설정으로 간다. 지우기 전까지 설정(로그인 전 · 새 계정 로그인 후 모두)에 같은 줄 `summary-account-deleted`(「지워진 계정의 기록 n건」)와 두 보조가 계속 보여 사용자가 고른다 | settings |

## F20 · 올리지 못한 기록 — 지금 올리기 · 약한 한 줄 (prd: SCR-09 · SCR-03 · pc-76 · usability:변화제시성 · usability:사용자 주도권)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | upload-late | (올리지 못한 기록 중 가장 오래된 것이 하루를 넘김) 목록 위 약한 한 줄(`upload-late-band`)이 선다. 닫으면(`upload-late-dismiss`) 그 묶음에는 다시 안 뜬다. 누르면(`upload-late-open`) 설정으로 간다. 하루 안의 짧은 실패에는 서지 않는다 | settings |
| 2 | settings | signed-in-sync-pending | 요약의 「아직 올리지 못한 기록 n건」 곁 「지금 올리기」(`sync-now`)를 누른다 | settings |
| 3 | settings | signed-in-sync-pending | 올리면 건수 줄과 기록함의 한 줄이 사라진다. 못 올리면 결과 토스트(`sync-now-failed-toast`)가 서고 건수가 그대로이며 새 화면은 없다 | - |

## F21 · 처리방침 변경 안내 — 기록함 띠 · 보기 · 닫기 · 기간 끝 (prd: SCR-03 · SCR-09 · f8-07 · usability:정확성 · usability:서비스 주도권 · usability:사용자 주도권 · law:선택적 주의)
날짜는 모두 한국 시각(Asia/Seoul)의 달력 날짜로 센다 — 기기 시간대가 달라도 같다. 보이는 기간 = 공지 시작일(시행일 − 공지 일수) ~ 시행일 + 7일(포함). 변경 건은 코드 한 곳의 데이터(변경 id · 대상 문서 · 시행일 · 공지 일수 · 문구 키)다. **7일은 앱 안 안내 띠가 선 날(배포일)부터 센다 — 시행일 = 띠 배포일 + 7일(사용자 결정 2026-12-02 · pc-142).** 아래 날짜(예: 「12월 9일」)는 예시일 뿐이고 실제 값은 데이터의 시행일 한 칸에서 나온다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | policy-notice | (공지 기간 안 · 이 브라우저에서 그 변경 건을 아직 접지 않음) 기록함에 들어오면 목록 위에 변경 안내 띠(`policy-notice-band`)가 서 있다. 방문 카드와 기록 남기기 단추를 가리지 않는다. 기록이 없으면 policy-notice-empty 로 같은 띠가 빈 기록함 위에 선다. **이 기기에서 처음 쓰기 시작한 사람은 예외(F26)** | home |
| 2 | home | policy-notice | 「보기」(`policy-notice-open`)를 누른다 — 그 건을 읽은 것으로 접고 처리방침을 연다 | policy-document |
| 3 | policy-document | notice | 머리의 「바뀌는 점」 요약(`policy-change-summary`)을 읽고 뒤로 가기(<)를 누른다 | home |
| 4 | home | default | 돌아온 기록함에는 띠가 없다. 다시 들어와도(새로고침 · 다음 날 · 로그인 · 로그아웃 후에도) 같은 변경 건의 띠는 안 보인다 | - |

### F21-a · 닫기
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | policy-notice | 띠의 닫기(`policy-notice-dismiss`)를 누른다 — 확인 창 없이 띠가 접히고 목록이 올라온다 | home |
| 2 | home | default | 다시 들어와도 그 변경 건은 안 보인다(브라우저 저장). 설정의 보조 문구와 처리방침 화면의 요약은 기간 안에는 그대로 있다 | - |

### F21-b · 기간이 끝나면 저절로 사라짐 · 시행 뒤 문구
- 시행일 당일부터 기간 끝까지는 띠 · 설정 보조 문구 · 요약의 말이 「바뀌었어요」로 달라진다(픽스처 `after-effective`).
- 시행일 + 7일 다음 날(한국 시각 0시)부터는 닫지 않았어도 띠 · 보조 문구 · 요약이 모두 없고 기존 default 모습이다. 이전 처리방침은 문의처로 요청한다는 안내는 처리방침 본문에 남는다(시행 전 기간에는 「이전」이라 부르지 않는다 — 시행 전 본문 판 규칙).
- 공지 시작일 전에는 아무것도 보이지 않는다.

### F21-c · 브라우저 저장이 안 될 때 (pc-139 — 두 경우로 나눈다)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | policy-notice | (가) 설정값은 쓰이지만 창을 닫으면 지워지는 브라우저(일반 시크릿 창 등) 또는 닫음 표시 쓰기만 실패한 경우 — 띠를 닫거나 「보기」를 누르면 오류 안내 없이 그 열기 동안은 접힌다 | home |
| 2 | home | policy-notice | 새로고침하거나 다시 열면 띠가 다시 보여도 된다(안내를 한 번 더 보는 쪽이 안전하다). 새 화면 · 새 오류 상태는 없다 | - |

- (나) 사이트 데이터 저장 자체가 막혀 기록함이 home.error(저장 불가 안내)인 브라우저에는 띠가 기간 내내 서지 않는다(error 에 띠를 세우지 않는 결정 그대로). 그 사람의 안내 자리는 설정의 보조 문구(F21-d)와 처리방침 화면의 「바뀌는 점」 요약이다.

### F21-d · 설정에서 찾아 들어옴
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | policy-notice | (기록함 띠를 닫았어도) 「정보」 구역 처리방침 줄 아래의 「○월 ○일부터 바뀌어요」 보조 문구(`policy-notice-hint`)를 보고 줄(`privacy-row`)을 누른다 | policy-document |
| 2 | policy-document | notice | 「바뀌는 점」 요약을 읽고 뒤로 가기(<)로 설정에 돌아온다 | settings |

### F21 규칙
- **게스트 · 로그인 공통.** 닫음 표시는 계정이 아니라 이 브라우저의 설정값이다. 로그인 · 로그아웃 · 계정 지우기 · 기록 전체 삭제로 되살아나지 않는다(기록이 아니므로 기록 삭제가 지우지 않는다).
- **자리와 순서(pc-137).** 본문 순서는 ① 예시 띠 ② 식당 미정 묶음 ③ 근처 진입 ④ 보조 띠 묶음 ⑤ 목록이고, 변경 안내 띠는 ④ 묶음의 맨 위 쪽이다 — ④ 안에서 위에서부터 계정 지워짐 한 줄 > 변경 안내 띠 > 나머지 기존 띠 하나. 식당 미정 묶음보다 위로 올리지 않는다. 기존 보조 띠 넷은 한 번에 하나만 서고, 변경 안내 띠는 따로 한 줄이라 그 하나와 함께 설 수 있다(home purpose 의 F11 절과 같은 말).
- **360×800 끝 규칙(pc-138).** 첫 방문 카드가 첫 화면 아래로 밀리면 권유 띠 > 로그아웃 안내 > 올리지 못한 기록 순으로 접고 변경 안내 띠 · 계정 지워짐은 접지 않는다. 접을 기존 띠가 없는데도 밀리면 ③ 근처 진입을 그 열기에서 접고(닫은 것으로 세지 않음), 그래도 밀리면 받아들인다 — 더 접지 않고 스크롤 한 번으로 닿게 하며 측정 높이를 build-log 에 기록한다. **빈 기록함(pc-164 · first-run 2026-12-27):** 3단계 한 줄은 폐기했고 첫 실행 빈 홈에는 띠가 서지 않는다(F26). 띠가 서는 빈 계열(기존 이용자의 policy-notice-empty 등)은 `start-photo-pick` 이 첫 화면 밖으로 밀릴 때만 빈 상태 그림 → `empty-inputs-line` 순으로 접고, 변경 안내 띠 · 계정 지워짐 · `empty-photo-note` 는 접지 않는다.
- **서는 곳 · 서지 않는 곳(pc-138).** 서는 곳: 목록이 보이는 전체 보기 · 빈 기록함 중 empty · `account-deleted-empty` · `logged-out-faint` — 빈 계열은 360 첫 화면 안에 start-photo-pick 이 남아야 한다. 서지 않는 곳: 큰 로그아웃 안내 `logged-out`(안내를 닫거나 로그인하면 empty 에서 선다) · 식당 미정 보기(`?view=needs-check`) · 예시 모드(`?demo=1`) · loading · error(저장 불가 안내가 더 급함). 주 행동은 띠가 없을 때와 같다 — 띠는 정보다.
- **변경 건이 둘 이상 기간 안(pc-140).** 띠의 대상 건은 하나 — 접지 않은 건 중 아직 시행되지 않은 건의 시행일이 가장 이른 건, 없으면 시행된 건 중 시행일이 가장 늦은 건. 닫기 · 보기 뒤 다음 건은 그 열기 동안 서지 않고(띠 자리가 비고 목록이 올라온다) 다음 열기부터 선다. 같은 문서의 건이 겹치면 설정 보조 문구는 그 문서의 건 중 같은 규칙의 한 건을 따르고(접음과 무관), 처리방침 화면의 「바뀌는 점」 요약 상자는 기간 안 건마다 하나씩 시행일이 이른 것부터 선다(design-rules 21-6 · 21-7). 앞 날짜가 다른 두 상자가 서도 각 상자가 자기 시행일을 말한다.
- **날짜 한 값(pc-142).** 시행일은 변경 건 데이터의 한 칸이다. 처리방침 문서의 시행일 줄 · 띠 · 설정 보조 문구 · 요약 · build-log 의 배포 전 확인 항목이 모두 그 값에서 나온다(문서 시행일 줄도 데이터를 따른다). 배포 전 확인(코디네이터 · 배포 허락 직전): 배포 예정일(한국 시각)로 시행일 = 배포일 + 7일 이상인지 데이터 값을 대조하고 다르면 그 한 칸만 고친다. 미루면 공지 시작일(시행일 − 7)도 함께 밀린다.
- **시행 전 본문 판(pc-141).** 시행 전 공지 기간에도 본문은 새 판이고 요약이 「○월 ○일부터 이렇게 바뀌어요」 + 「그날 전까지는 지금 처리방침이 적용돼요」 + 지금 판은 문의처로 요청을 말한다. 「이전 처리방침」 표현은 시행 뒤(`after-effective`)부터만 쓴다.
- **캡처 픽스처(한국 시각 고정 시계):** `before-effective`(시행 전) · `after-effective`(시행 뒤 7일 안). 360×800 조합: `before-effective-stack`(식당 미정 묶음 + 근처 진입 + 다른 띠 한 개 + 변경 안내 띠) · `before-effective-no-fold`(계정 지워짐 + 변경 안내 + 식당 미정 묶음 + 근처 진입) · 빈 계열 `before-effective-empty` · `account-deleted-empty` · `logged-out-faint` · 처음 쓰기 시작한 기기 `first-run-no-notice`(띠 없음 — F26 · 옛 `before-effective-empty-skipped` 는 폐기). 기간 밖은 기존 칸이다. 약관 픽스처는 실제 약관 변경 건이 생길 때 연다.

## F22 · 다음 변경 건 · 약관 변경 — 같은 틀을 더하는 규칙 (prd: SCR-03 · SCR-09 · f8-07 · usability:정확성 · usability:일관성)
지금은 실제 약관 변경 건이 없다 — 화면 · 상태 · 캡처를 새로 만들지 않고 아래 규칙만 둔다(policy-document.terms-notice · `terms-target` 픽스처는 약관 건이 생길 때 그 문구와 함께 연다 · pc-143).

- 새 건을 더할 때 바꾸는 것은 데이터 한 건(변경 id · 대상 문서 · 시행일 · 공지 일수 · 문구 키)과 그 문구뿐이다. 화면 · 상태 · 단추는 늘지 않는다. 새 id 라서 앞 건을 닫은 브라우저에도 띠가 다시 선다.
- 대상이 약관이면 띠 문구는 「이용약관이 …부터 바뀌어요」이고 「보기」(`policy-notice-open`)가 약관 문서를 연다. 불리한 변경이면 공지 일수가 30일이다. 설정에서는 이용약관 줄(`terms-row`) 아래에 보조 문구가 붙는다.
- 뒤로 가기 목적지는 들어온 길을 따른다 — 기록함 띠의 「보기」로 들어오면 뒤로 가기(<)는 home, 설정 보조 문구(F21-d 와 같은 줄)로 들어오면 settings 다.
- 법률 판단(30일 공지가 필요한 「중요한 변화」인지)은 이 구조의 범위 밖이다. 이번 건은 처리 위탁 · 제3자 제공 추가로 보고 7일로 둔다(사용자 결정 2026-12-02).
- 시행일 = 띠 배포일 + 7일(사용자 결정 2026-12-02 · pc-142). 배포가 12월 3일이면 시행일은 12월 10일처럼 배포일이 정해지는 대로 데이터 한 칸에서 맞추고, 처리방침 문서의 시행일 줄 · 띠 · 보조 문구 · 요약 · 배포 전 확인 항목이 그 값을 따른다(F21 규칙 「날짜 한 값」).

## F23 · 방문 상세 사진 자리 — 사진 없음은 접고, 이 기기에만 사진을 넣는다 (prd: SCR-05 · user-decision 2026-12-03 · usability:정확성 · usability:오류회복성 · usability:사용자 주도권 · law:멘탈 모델 · law:심미적 사용성 효과 · ref:momo)
결정 범위: 위쪽 큰 사진 칸은 보여 줄 사진이 있을 때만 서고, 없으면 접혀 식당 이름 · 메뉴가 위로 올라온다. 접힌 자리의 「사진 추가」(`add-photo-row`)는 보조 행동이다(화면 주 행동 go-home-done · 식당 없는 방문은 set-place 보다 약하게). 사진은 이 기기(브라우저)에만 저장하고 서버로 올리지 않는다(처리방침의 사진 미수집 약속 유지 · 기기 간 동기화 없음). 범위 밖: 대표 사진 바꾸기(여러 장 중 고르기). (이미 사진이 있는 방문의 교체 · 빼기는 2026-12-04 F23-e 로 범위에 들어왔다.)
사진 표시값: 두 갈래(① 사진을 넣은 적 없음 · ② 이 기기에 사진이 없음)는 방문 기록의 `hasPhoto`(넣은 적 있음 참 · 거짓 · 값 없음) 하나로 가른다. 기기 식별값(앞서 둔 `photoDevices`)은 개인정보로 볼 여지가 있어 12-03 에 뺐다. 사진 파일 · 기기 정보는 서버로 보내지 않고 계정에는 이 표시 하나만 올라간다(처리방침의 사진 미수집과 같은 말 — 「사진을 넣었다는 표시」만). 가르는 규칙 · 바뀌는 때는 screens.json visit-detail 의 [pc-149] 문단이 정본이다(순서: ⓐ 이 기기에 파일 있음 → 큰 사진 · ⓑ 이 기기에서 뺌 표시 있음 → ① 모양 no-photo(설명 줄 없음) · ⓒ 참인데 파일 없음 → ② · ⓓ 그 밖 → ①). 영수증으로 만든 방문은 `hasPhoto` 거짓으로 적혀 어느 기기에서 열어도 ①이다. 값이 없는 옛 기록은 `timeSource` 와 상관없이 모두 거짓으로 읽어 ①이다(이 기기에 파일이 있으면 큰 사진을 보이고 참으로 고쳐 올리므로 사실과 다른 말이 생기지 않는다). 참인데 이 기기에 파일이 없으면 ②(photo-unavailable 하나) — 「이 기기에는 사진이 없어요」 + 다른 기기에서 넣었거나 지워졌을 수 있다는 사실만 말한다(단정하지 않음). PRD Visit 필드에 `hasPhoto` 하나를 더하는 것은 사용자 확인 필요.

### F23-a · 사진이 원래 없는 방문(영수증으로 만든 방문)에 사진 넣기 (prd: SCR-05 · F3 영수증 · law:테슬러의 법칙)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | no-photo | 큰 회색 칸 없이 식당 이름 · 메뉴가 바로 보인다. 설명 글은 없다(사진이 원래 없는 것이라 「다른 기기」 안내를 하지 않는다). 접힌 자리의 작은 「사진 추가」를 누른다 | visit-detail |
| 2 | visit-detail | no-photo | (이 기기에서 처음이면) 「이 기기에만 저장돼요」 안내 시트를 읽고 「사진 고르기」를 누른다. 본 적이 있으면 이 단계 없이 바로 고르기가 열린다. 폰은 사진첩, PC 는 파일 고르기 | visit-detail |
| 3 | visit-detail | default | 한 장을 고르면(안내 시트는 「사진 고르기」를 눌렀을 때만 본 것으로 남는다 — 닫기만 하면 다음에도 선다) 파일이 이 기기에 저장된 뒤 `hasPhoto` 참이 방문 기록에 적히고, 큰 사진 자리가 펼쳐지며 결과 토스트 「사진을 넣었어요」(되돌리기)가 선다. 식당 · 날짜 · 시각은 그대로다. 「기록함으로」 또는 상단 뒤로 가기로 나간다 | home |
| 4 | home | default | 그 방문 카드의 사진 자리에 방금 넣은 사진이 쓰인다(재방문 알림 카드도 같다) | - |

### F23-b · 이 기기에 사진이 없다 — 이 기기에 넣기 (prd: SCR-05 · F11 · F15 · 결정 6 · usability:정확성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | photo-unavailable | 접힌 자리의 「이 기기에는 사진이 없어요」(다른 기기에서 넣었거나 지워졌을 수 있다는 사실만)를 읽고 고장이 아님을 안다. 메뉴 · 금액 · 이력은 평소와 같다. 이 기기에 보이고 싶으면 「이 기기에 넣기」를 누른다 | visit-detail |
| 2 | visit-detail | photo-unavailable | 안내 시트(처음일 때)를 읽고 사진을 고른다. 다른 기기의 사진과 같은 파일일 필요는 없다 | visit-detail |
| 3 | visit-detail | default | 큰 사진 자리가 펼쳐지고 결과 토스트. `hasPhoto` 는 참 그대로이고 다른 기기의 사진 파일에는 아무 변화가 없다(사진 동기화 없음). 처음 넣은 기기에서 이 방문을 다시 열어도 그 기기의 파일이 그대로라 자기 사진이 보인다 | - |

(이 기기에 있던 사진 파일이 없어진 경우 — 「이 기기에서 기록도 지우기」 · 전체 삭제 · 브라우저 저장 지우기 포함, 지운 뒤 다시 로그인하면 계정 기록의 `hasPhoto` 가 참이라 이 상태로 읽힌다 — 도 같은 상태 photo-unavailable 하나다. 상태 칸 · 설명 줄(`photo-unavailable-note`)이 하나라 상태 칸은 하나이고, 값 없는 옛 기록은 거짓으로 읽혀 no-photo 이고, 값 없음 픽스처 `hasphoto-absent` 하나가 이를 확인한다.)

### F23-c · 사진을 넣지 못했다 (prd: SCR-05 · usability:오류회복성 · usability:정확성 · law:힉스의 법칙)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | no-photo | (② 에서는 상태 photo-unavailable) ① · ② 어디서든 사진을 고르는데 넣지 못한다. 이유 넷: 이미지가 아닌 파일(`not-image`) · 읽을 수 없는 파일(`unreadable`) · 이 브라우저가 저장을 막음(`blocked`) · 저장 공간 부족(`full`) | visit-detail |
| 2 | visit-detail | photo-add-failed | 방문 · 메모 · 메뉴 · `hasPhoto` 는 그대로다(표시는 파일이 저장된 뒤에만 바꾼다). 접힌 줄 자리에 실패 줄(`photo-add-failed-note` · 이유 한 가지)이 서고 원래 있던 설명 줄(`photo-unavailable-note`)은 실패 줄이 대신한다. 회복 행동은 이유에 따라 하나만 선다 — 파일 문제(`not-image` · `unreadable`): `add-photo-row` 가 「다시 고르기」(`photo-add-retry`)로 바뀐다 · 저장 문제(`blocked` · `full`): 다시 고르기 없이 사실 한 줄에 할 수 있는 일(공간을 비운 뒤 · 브라우저의 저장 허용)을 말하고 행동은 평소 `add-photo-row` 그대로다. `add-photo-row` 와 `photo-add-retry` 는 함께 서지 않는다. 그냥 나가도 된다 | visit-detail |
| 3 | visit-detail | default | 다시 골라 성공하면 큰 사진이 펼쳐지고 토스트가 선다(표시값은 성공 때 한 번만 바뀐다). 화면을 나갔다 오면 실패 줄은 사라지고 원래 상태(① · ②)로 돌아와 있다 | - |

### F23-d · 넣은 사진 되돌리기 (prd: SCR-05 · Q-020 결과 토스트 · usability:오류회복성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | default | 사진을 넣은 직후 토스트의 「되돌리기」를 누른다(캡처: no-photo · photo-unavailable 의 겹침 `photo-added-toast`) | visit-detail |
| 2 | visit-detail | no-photo | (② 에서 넣었다면 상태 photo-unavailable) 사진 파일이 이 기기에서 지워진다. `hasPhoto` 는 값이 아니라 넣기 직전에 보이던 갈래로 돌아간다 — 직전이 뺌 표시로 접힌 no-photo 였으면 뺌 표시를 다시 세우고 `hasPhoto` 는 그대로 둔다(같은 no-photo 모양). 직전이 뺌 표시 없는 ① no-photo 였으면(값이 없었어도) 거짓으로 돌아가 ① no-photo 의 접힌 모양이 된다. 직전이 ② photo-unavailable 이었으면 다른 기기에 사진이 남아 있을 수 있어 참 그대로 두고(참을 거짓으로 내리지 않는다) ② photo-unavailable 의 접힌 모양(`photo-unavailable-note` 함께)으로 돌아온다. 되돌리기의 되돌리기는 없다(「사진 추가」를 다시 누르면 된다) | - |

규칙(판단 근거 포함):
- 날짜 차이 알림은 두지 않는다. 사진 속 촬영 시각 · 위치는 방문에 쓰지 않으므로(F2 새 기록과 다르다) 날짜가 어긋나도 잘못 저장되는 값이 없고, 이 방문을 열어 직접 고른 것이라 의도가 분명하며, 스크린샷 · 내려받은 사진은 날짜가 없어 오경고가 잦다. 되돌리기 한 번이 복구다.
- 안내 시트는 이 기기에서 「사진 고르기」를 눌렀을 때만 본 것으로 남는다(본 기록은 기기에 남는다). 닫기만 했으면 다음에도 선다 — 안내를 지나친 채 사진첩이 열리지 않게 한다. 「이 기기에서 기록도 지우기」 · 전체 삭제가 사진도 함께 지운다(계정 기록의 `hasPhoto` 는 지우지 않는다 — 다시 로그인하면 ② photo-unavailable 로 읽힌다. 뺌 표시도 같은 기기 저장소라 방문과 함께 지워진다).
- 모양 규칙: 접힌 모양은 상단이 처음부터 종이 색 바탕(원형 바탕 없는 뒤로 · 더 보기)이다. 추가 줄의 눌림 영역은 44×44 이상(law:피츠의 법칙). 크기는 mobile · mobile-min(360) 둘 다 찍는다. 같은 줄 · 시트 · 토스트의 색 · 간격은 /rules 이 정한다.

### F23-e · 이미 있는 사진 바꾸기 · 빼기 (prd: SCR-05 · user-decision 2026-12-04 · usability:사용자 주도권 · usability:오류회복성 · law:야콥의 법칙 · law:피츠의 법칙 · ref:momo)
결정: 진입은 더 보기 시트의 두 줄(`replace-photo-menu-item` 「사진 바꾸기」 · `remove-photo-menu-item` 「사진 빼기」)이다. 큰 사진 위에는 새 버튼을 얹지 않는다. 빼기는 확인 창 없이 되돌리기 토스트로 복구한다. 근거 · 세부는 screens.json visit-detail [F23-e · 사용자 결정 2026-12-04].
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | default | 큰 사진이 있는 방문에서 더 보기(⋯)를 눌러 시트에서 「사진 바꾸기」를 고른다(사진이 접힌 방문의 더 보기에는 이 두 줄이 없다) | visit-detail |
| 2 | visit-detail | default | (이 기기에서 처음이면) 「이 기기에만 저장돼요」 시트를 읽고 「사진 고르기」를 누른다. 폰은 사진첩 · PC 는 파일 고르기. 고르다 취소하면 아무것도 바뀌지 않는다. 고른 새 파일이 저장되기 전까지 지금 사진은 그대로 보인다 | visit-detail |
| 3 | visit-detail | default | 큰 사진이 새 사진으로 바뀌고 결과 토스트(「되돌리기」)가 선다. 되돌리기를 누르면 이전 사진이 돌아온다. `hasPhoto` 는 참 그대로 | - |
| 3-a | visit-detail | photo-replace-failed | (2 에서 넣지 못한 경우 · 이유 넷은 F23-c 와 같다) 큰 사진은 그대로 있고 바로 아래에 실패 줄(`photo-replace-failed-note`)이 선다. 파일 문제면 「다시 고르기」(`photo-replace-retry`) 하나 · 저장 문제면 할 수 있는 일 한 줄만(회복은 더 보기의 「사진 바꾸기」). 그냥 나가도 되고 나갔다 오면 실패 줄은 사라진다 | visit-detail |
| 4 | visit-detail | default | 빼려면 더 보기에서 「사진 빼기」를 고른다. 확인 창 없이 큰 사진 칸이 접히고 토스트(「이 기기에서 사진을 뺐어요 / 되돌리기」)가 선다. 이 기기의 사진 파일이 지워지고 「이 기기에서 뺌」 표시가 이 기기 저장소에 남는다. 서버 · 계정의 `hasPhoto` · 다른 기기는 그대로다 | visit-detail |
| 5 | visit-detail | no-photo | 뺀 뒤의 접힌 모양은 ① 과 같은 no-photo 다(설명 줄 없음 · 「사진 추가」 하나). 이 기기 표시가 판정 ⓑ 로 읽혀 `hasPhoto` 가 참이어도 「이 기기에는 사진이 없어요」가 서지 않는다. 이 기기에서 다시 넣으면 표시가 지워진다. 토스트의 「되돌리기」를 누르면(토스트가 떠 있는 동안) 파일과 표시가 함께 되돌아와 큰 사진이 다시 펼쳐진다 | - |
| 6 | visit-detail | default | 토스트가 닫힌 뒤에도 바꾸거나 뺀 직전 사진 1장이 이 기기에 「이전 사진」으로 남아 있으면, 더 보기 시트에 「이전 사진 되살리기」(`restore-photo-menu-item`)가 서고(없으면 줄 자체가 없다) 누르면 확인 창 없이 되돌아온다 — 바꾼 뒤에는 이전 사진과 지금 사진을 맞바꾼다. 결과 토스트(「되돌리기」)가 선다 | - |
| 6-a | visit-detail | no-photo | 뺀 뒤 접힌 no-photo 에서도 이전 사진이 있으면 같은 줄이 선다. 누르면 이전 사진을 다시 넣고 뺌 표시를 지워 큰 사진이 펼쳐지며(이전 사진 칸은 빈다) 결과 토스트(「되돌리기」)가 선다 | - |

규칙:
- 바꾸기는 원자적이다 — 새 파일 저장이 성공하기 전에는 지금 사진을 지우거나 가리지 않아, 실패해도 사진이 비는 순간이 없다(usability:오류회복성).
- 토스트의 되돌리기는 파일 · 표시 · 이전 사진 칸을 동작 전 모습으로 함께 돌린다. 토스트가 닫힌 뒤의 복구는 더 보기의 「이전 사진 되살리기」(아래 사용자 결정 2026-12-04)가 맡는다.
- **사용자 결정 2026-12-04 「뺀 사진 한 장 보관」:** 빼거나 바꾼 직전 사진 1장(앱이 저장한 줄인 사본)을 이 기기에만 「이전 사진」으로 남긴다. 방문마다 최대 1장이며 새로 빼거나 바꾸면 그 직전 사진으로 덮는다(빼기는 지금 사진을 이전 사진 칸으로 옮기는 것이라 사진 수가 그대로여서 공간이 늘지도 비워지지도 않는다 · 바꾸기는 이전 칸이 비어 있던 방문이면 1장에서 2장으로 늘 수 있다)
- **ux-writer 메모 (pc-161):** 저장 부족 실패(`full`)의 할 일 「공간을 비운 뒤」는 앱 안에서 사진을 빼면 공간이 생기는 것으로 오해될 수 있다(빼기는 공간을 비우지 않는다). 기기 · 브라우저 저장 공간을 정리한다는 뜻이 드러나게 문구를 정할 것 — 문구 판단은 /write-copy 몫. 더 보기의 「이전 사진 되살리기」 한 줄은 이전 사진이 이 기기에 있을 때만, 큰 사진이 보이는 상태와 뺌 표시로 접힌 no-photo 에서 선다(photo-unavailable 은 이 기기 저장이 비어 이전 사진이 없고, photo-add-failed · photo-replace-failed 는 실패 줄이 서 있는 동안 서지 않는다 · llm-inferred). 줄 순서는 고치기 · 식당 바꾸기 · 사진 바꾸기 · 사진 빼기 · 이전 사진 되살리기 · 지우기. 위험색 없음 · 눌림 영역 44 이상. 화면 본문에 새 요소는 없다. 되살리기도 결과 토스트 + 되돌리기이고 확인 창은 없다. 되살리기 실패(드묾)는 현재 모습 그대로 + 실패 토스트 한 줄(새 상태 없음). 이전 사진은 방문 지우기 · 이 기기에서 기록 지우기 · 전체 삭제 · 브라우저 저장 지우기 때 함께 지운다. 서버 · `hasPhoto` · 합치기 규칙 변경 없음 · 개인정보 · 처리방침 변경 없음.
- 바꾸기 · 빼기 · 되살리기는 식당 · 날짜 · 시각 · `timeSource` 를 바꾸지 않는다(사진으로 만든 방문도 같다).
- 빼기 실패(파일 삭제 오류 · 드묾)는 큰 사진 그대로 + 실패 토스트 한 줄이다. 새 상태를 만들지 않는다.
- 「사진 빼기」는 지우기와 같은 위험색을 쓰지 않는다(되돌릴 수 있는 행동 · 색은 /rules).
- 빼기는 계정의 `hasPhoto` 를 바꾸지 않고(서버 · 합치기 규칙 변경 없음) 「이 기기에서 뺌」 표시를 사진 파일과 같은 기기 저장소에 남긴다(사용자 결정 2026-12-04 · 4번). 표시는 개인정보 · 기기 식별값이 아니며 서버로 가지 않는다(처리방침 변경 없음). 판정 순서: ⓐ 이 기기에 파일 → 큰 사진 · ⓑ 뺌 표시 → no-photo(설명 없음) · ⓒ `hasPhoto` 참인데 파일 없음 → photo-unavailable · ⓓ 그 밖 → no-photo. 다른 기기의 사진은 그대로다.
- 이 기기에서 다시 넣으면 표시를 지운다. 되돌리기는 파일과 표시를 함께 되돌린다. 처음부터 사진으로 만든 방문(scan 사진)도 같은 규칙이다. 바꾸기 · 빼기 메뉴는 큰 사진이 보일 때(ⓐ)만 선다.
- 「브라우저 저장 지우기」로 표시까지 사라지면 `hasPhoto` 참인 방문은 ⓒ photo-unavailable 로 읽힌다(F23-b 괄호 설명과 같은 갈래 · 설명이 사실만 말한다).
- ux-writer 메모: 빼기 결과 토스트 문구에서 「이 기기에서」로 다른 기기에는 영향이 없음을 드러낼지 정한다. 바꾸기 · 빼기 토스트에서 「언제든 더 보기에서 이전 사진을 되살릴 수 있음」을 알릴지도 정한다(구조는 어느 쪽이든 같다).
- **사용자 확인 필요:** 없음 — 4번은 위 방법으로 닫았다. 남은 확인은 앞서부터 있던 PRD Visit 필드 `hasPhoto` 추가 하나뿐이다.

### 캡처 시나리오 — F23 (픽스처)
캡처의 입력 조작(fill)은 숨은 파일 입력에 값을 넣을 수 없다. 사진 고르기는 캡처 시나리오에서만 DOM 에 서는 단추 `photo-sample-pick` 을 누르는 것으로 흉내 낸다. 이 단추는 안내 시트가 떠 있어도 눌리며, 누르면 안내 시트를 닫고 고른 것으로 친다(default 의 `photo-replaced-toast` 는 시트가 뜬 채로 누르므로 이 규칙에 기댄다)(샘플 사진을 고른 것과 같은 저장 길 · 표시값 갱신 · 토스트, 안내 시트는 거치지 않음 · 실제 서비스에는 없음). 조건: 캡처 스크립트의 click 이 눌릴 수 있어야 하므로 display:none · visibility:hidden · 다른 요소에 가림 · 크기 0 은 안 되고, 본 화면 캡처에는 보이지 않아야 하므로 투명하게 두고 화면 바깥 구석 1px 같은 자리에 둔다(접근성 · 측정 대상 아님).
| 화면.상태 | 픽스처 | 세우는 조건 | 검수가 보는 것 |
|---|---|---|---|
| visit-detail.no-photo | (기본) | ① 영수증으로 만든 방문 · `hasPhoto` 거짓 · 안내 시트를 본 적 없음 | 큰 칸 없음 · 이름 · 메뉴가 위로 · 설명 줄 없음 · `add-photo-row` 가 주 행동보다 약함 |
| visit-detail.unmatched | `no-photo` | 식당 없는 방문 · 사진 없음 | 주 행동 set-place 가 `add-photo-row` 보다 강함 |
| visit-detail.photo-unavailable | (기본) | ② `hasPhoto` 참 · 이 기기에 파일 없음(서버에서 내려온 방문) | `photo-unavailable-note`(「이 기기에는 사진이 없어요」 + 다른 기기에서 넣었거나 지워졌을 수 있다는 사실만) · 같은 추가 행동 · 큰 칸 없음 |
| visit-detail.no-photo | `hasphoto-absent` | `hasPhoto` 값 없음(사진으로 만든 옛 기록 · 영수증으로 만든 옛 방문 모두 · `timeSource` 와 상관없음) · 확인용 픽스처 | ① 로 읽혀 설명 줄 없음 · `photo-unavailable-note` 없음 · 큰 칸 없음 |
| visit-detail.photo-add-failed | (기본) | ① 에서 파일 문제(`unreadable`) | `photo-add-failed-note` · `photo-add-retry` 가 서고 `add-photo-row` 는 없음 · 큰 칸 펼쳐지지 않음 |
| visit-detail.photo-add-failed | `storage-full` | ① 에서 저장 문제(`full`) | `photo-add-failed-note`(할 수 있는 일 포함) · `photo-add-retry` 없음 · `add-photo-row` 하나 |
| visit-detail.photo-add-failed | `from-unavailable` | ② 에서 파일 문제(`not-image`) | 설명 줄 `photo-unavailable-note` 대신 실패 줄 · `photo-add-retry` 하나 |
| visit-detail.photo-add-failed | `from-unavailable-blocked` | ② 에서 저장 문제(`blocked`) | 설명 줄 `photo-unavailable-note` 대신 실패 줄 · `photo-add-retry` 없음 · `add-photo-row` 하나 |
| visit-detail.no-photo · photo-unavailable 겹침 | `photo-device-only-sheet`(`add-photo-row` 누름) · `photo-added-toast`(`photo-sample-pick` 누름) | 두 상태 모두 안내 시트를 본 적 없음 | 시트 · 토스트 · 펼쳐진 큰 사진 · 두 겹침 모두 두 상태에서 찍는다 |
| visit-detail.no-photo · photo-unavailable(되돌리기 뒤) | 캡처 아님 — 구현 확인 항목(수동 확인) · 겹침으로 등록하지 않는다(되돌리기 뒤는 겹침 화면이 아니라 상태가 바뀐 모양이라 캡처가 찍을 길이 없다) | ① 에서 넣은 직후 · ② 에서 넣은 직후(② 는 `hasPhoto` 참에서 넣은 경우) | ①은 값이 없었든 거짓이었든 거짓으로 돌아가 no-photo · ②는 참 그대로 photo-unavailable(`photo-unavailable-note` 함께) · 참을 거짓으로 내리지 않는가 · 다른 기기가 넣은 파일은 ⓐ 가 큰 사진으로 읽는가 |
| visit-detail.default | (기본 · 이전 사진 있는 방문) | 큰 사진이 있고 이 기기에 파일이 있는 방문 · 이 기기에 이전 사진 1장이 있음 · 안내 시트를 본 적 없음 | 겹침 `photo-replace-sheet`(더 보기 → `replace-photo-menu-item`) · `photo-replaced-toast`(더 보기 → `replace-photo-menu-item` → `photo-sample-pick`: 안내 시트가 닫히고 큰 사진이 바뀌고 토스트) · `photo-restored-toast`(더 보기 → `restore-photo-menu-item`: 이전 사진과 맞바뀌고 토스트) · `photo-removed-toast`(더 보기 → `remove-photo-menu-item`: 큰 칸이 접히고 토스트) · 더 보기 시트에 두 줄이 지우기 위쪽에 있고 지우기와 같은 위험색이 아닌가 |
| visit-detail.photo-replace-failed | (기본) | 큰 사진 있음 · 바꾸기에서 파일 문제(`unreadable`) | 큰 사진 그대로 · `photo-replace-failed-note` · `photo-replace-retry` 하나 |
| visit-detail.photo-replace-failed | `storage-full` | 큰 사진 있음 · 바꾸기에서 저장 문제(`full`) | 큰 사진 그대로 · 실패 줄에 할 수 있는 일 포함 · `photo-replace-retry` 없음 |
| visit-detail.photo-replace-failed | `storage-blocked` | 큰 사진 있음 · 바꾸기에서 저장 문제(`blocked` · 브라우저가 저장을 막음) · `storage-full` 과 같은 꼴(글만 서고 다시 고르기 없음) | 큰 사진 그대로 · `photo-replace-failed-note` 하나(저장 막힘 문구 · 할 수 있는 일 포함) · `photo-replace-retry` 없음 · 360 폭에서 실패 줄이 넘치거나 잘리지 않는가(문구 42자 측정용 픽스처 — photo-add-failed 의 `from-unavailable-blocked` 짝) |
| visit-detail.no-photo · photo-unavailable 의 더 보기(겹침 `more-sheet`) | (기본) | 사진이 접힌 방문 · 이전 사진 없음 | 더 보기에 `replace-photo-menu-item` · `remove-photo-menu-item` · `restore-photo-menu-item` 가 없다 (photo-add-failed 는 contract 에 더 보기 겹침이 없어 캡처하지 않는다 — 같은 규칙을 구현 확인 항목으로 본다) |
| visit-detail.default | `no-previous-photo` | 큰 사진 있음 · 이전 사진 없음(처음 보는 방문) | 겹침 `more-sheet` 에 `restore-photo-menu-item` 가 없다 · 바꾸기 · 빼기 두 줄은 있다 |
| visit-detail.no-photo | `removed-with-previous` | `hasPhoto` 참 · 이 기기에 파일 없음 · 뺌 표시 있음 · 이전 사진 1장 있음 | 겹침 `more-sheet` 에 `restore-photo-menu-item` 한 줄(고치기 · 식당 바꾸기 · 되살리기 · 지우기 순) · 본 화면은 ① 모양 그대로 |
| visit-detail.no-photo(빼기 직후 · 되돌리기 뒤) | 캡처 아님 — 구현 확인 항목(수동 확인) | default 에서 사진 빼기 직후 | 접힌 모양이 설명 줄 없는 ① no-photo 인가 · `hasPhoto` 가 참 그대로인가 · 다시 넣으면 표시가 지워지는가 · 되돌리기로 파일과 표시가 함께 돌아와 큰 사진이 펼쳐지는가 · 토스트의 되돌리기는 토스트가 닫히면 사라지는가 · 브라우저 저장을 지우면 ② photo-unavailable 로 읽히는가 · 바꾸기 뒤 되돌리기가 이전 사진을 되살리는가 · 토스트가 닫힌 뒤 더 보기 「이전 사진 되살리기」로 뺀 사진이 돌아오고 뺌 표시가 지워지는가 · 바꾼 뒤 되살리기가 이전 사진과 지금 사진을 맞바꾸는가 · 새로 빼거나 바꾸면 이전 사진이 직전 사진 1장으로 덮이는가 · 방문 지우기 · 기록 지우기 · 전체 삭제 · 저장 지우기가 이전 사진도 지우는가 · 되살리기가 식당 · 날짜 · 시각 · timeSource 를 바꾸지 않는가 |
| visit-detail.no-photo | `removed-on-device` | `hasPhoto` 참 · 이 기기에 파일 없음 · 이 기기 뺌 표시 있음(확인용 픽스처) | ① 모양으로 읽혀 `photo-unavailable-note` 없음 · 큰 칸 없음 · `add-photo-row` 하나 (같은 조건에서 표시만 없으면 photo-unavailable) |

## 서버 저장 실패 · 오프라인 원칙 (prd: F11 · 결정 10 · pc-76 · usability:오류회복성 · usability:서비스 주도권)
새 화면 · 새 오류 상태를 더하지 않는다.
- 로그인 상태의 저장은 **이 기기에 먼저 남기고**(기록 `id` 는 기기가 만든다) 계정에 닿으면 자동으로 올린다. 못 닿으면 대기열에 두고 연결이 돌아오면 다시 올린다(같은 `id` 라 둘이 되지 않는다). 사용자에게 재시도를 요구하지 않는다(원할 때 누르는 「지금 올리기」는 설정에 있다).
- 올리지 못한 기록이 있다는 알림은 설정의 저장 요약 줄(settings.signed-in-sync-pending)에 두고, 하루 넘게 못 올린 기록이 있을 때만 기록함에 약한 한 줄(home.upload-late)이 선다. 짧은 실패에는 기록함 · 방문 상세가 평소와 같이 보인다.
- 올리지 못한 기록은 이 기기의 그 계정 보관함에 있어 로그아웃해도 지워지지 않고(가려질 뿐) 다음 로그인에 이어 올린다. 세션이 끝나도 같다(F19).
- 기존 저장 불가 안내(home.error · visit-detail.save-blocked · F8-c)는 이 기기에 남기지 못할 때의 안내로 그대로 쓰되, 로그인 상태에서는 계정에 닿으면 바로 계정에 저장하므로 안내하지 않는다. 이 기기에도 계정에도 남기지 못할 때만 쓰며 그때 본문은 「아직 올리지 못한 기록이 사라질 수 있어요」 취지로 조정한다(/write-copy).
- 기록함 위 보조 띠(권유 띠 · 로그아웃 안내 · 올리지 못한 기록 · 계정 지워짐 안내)는 한 번에 하나만 서고, 겹쳐 첫 방문 카드가 360×800 첫 화면 아래로 밀리면 가장 약한 띠가 그 열기에서만 접힌다. 로그아웃 안내가 영원히 남지 않는 조건은 screens.json home 계약.

## 캡처 시나리오 — 상태 칸에 없는 모양을 픽스처로 찍는다 (pc-90 · pc-87 · pc-86 · pc-84 · pc-91)
상태 수를 늘리지 않고 같은 상태를 가짜 세션 픽스처로 달리 세워 찍는다(주소 방식은 구현 몫). 아래 줄은 모두 mobile · mobile-min(360) 둘 다 찍는다.
| 화면.상태 | 픽스처 | 세우는 조건 | 검수가 보는 것 |
|---|---|---|---|
| home.empty | `signed-in-empty-kept` | 로그인 중 · 계정 기록 0건 · 남겨 둔 로그인 전 기록 m건 | `empty-kept-note` 와 `migrate-later-link` 가 보이고 주 행동이 `start-photo-pick` 인가 (F14-a 단계 2 · F17-a 단계 4 의 도착 화면) |
| home.empty | `logged-out-faint` | 로그아웃 · 가려 둔 계정 기록 있음 · 정한 기간이 지남 · 로그인 전 기록 0건 | 닉네임 없는 약한 한 줄 `logged-out-faint-note` 와 주 행동 `start-photo-pick` (pc-88) |
| home.default | `account-deleted` | 계정이 지워졌다는 신호를 받음(로그인 끝남) · 로그인 전 기록 있음 · 이 기기에 지워진 계정 기록 n건 | 로그인 전 기록 목록 · `account-deleted-band` 한 줄 · 지워진 계정 기록은 목록에 없음 (pc-92) |
| home.empty | `account-deleted-empty` | 위와 같으나 로그인 전 기록 없음(또는 로그아웃해 둔 기기에서 다시 로그인해 알게 된 새 빈 계정) | `account-deleted-band` 한 줄 · 로그아웃 안내 없음 · 주 행동 `start-photo-pick` (pc-92 · pc-94) |
| login.migrate | `from-settings` | 로그인 중 · 남겨 둔 기록 · 설정 줄에서 연 시트 | 보조 「나중에」 · 뒤 화면이 설정 (F14-c) |
| login.migrate | `opened-from-home` | 기록함의 권유 띠에서 연 시트 | 뒤 화면이 기록함 (연 곳 위 시트, pc-91) |
| login.migrate | `relogin-new` | 로그아웃한 채 새 로그인 전 기록 k건 + 옛 남겨 둔 m건 · 같은 계정으로 다시 로그인 | 새 k건만 건수 · 최근 기록이고 옛 m건은 한 줄로만 (pc-83) |
| login.migrate-done | `merged-menu` | 메뉴 줄이 서로 다른 두 기록을 합침 | 「사라진 내용은 없어요」 쪽 안내 (pc-85) |
| settings.signed-in-sync-pending | `dense` | 닉네임 줄 · 남겨 둔 기록 줄 · 올리지 못한 기록 줄이 모두 | 360×800 에서 가장 빽빽한 모양의 줄 간격 · 눌림 영역 (pc-90) |
| settings.signed-in-sync-pending 겹침 | `dense` | `logout-confirm-sync-pending`(남겨 둔 n건 줄 포함) · `logout-erase-warning-sync-pending` · `delete-all-confirm-kept`(남겨 둔 m건) | 360×800 에서 버튼 줄이 창 안에 남는가 · 체크가 버튼 줄과 떨어져 있는가 · 창을 열 때마다 꺼져 있는가 (pc-87, 측정값으로) |
| settings.default | `hidden-account` | 로그아웃 · 이 기기에 가려 둔 계정 기록 있음 | `delete-all-confirm` 「남는 것」에 가려 둔 계정 기록 줄이 선다(없으면 서지 않는다) (pc-84) |
| settings.default | `location-granted` | 브라우저 위치 허용 상태가 허용됨 | 위치 줄 꼬리표가 「허용됨」 뜻이고 도움 줄 없음 (W-07) |
| settings.default | `location-prompt` | 위치 허용을 아직 정하지 않음(쓸 때 묻는 상태) | 꼬리표가 「허용 안 함 · 필요할 때 물어요」 뜻 — 허용으로 읽히지 않는가 (W-07) |
| settings.default | `location-blocked` | 브라우저에서 위치가 막힘 | 꼬리표가 「허용 안 함」이고 「필요할 때 물어요」가 없으며 `location-blocked-help` 가 보임 (W-07) |
| settings.default | `location-unknown` | 허용 상태를 조회할 수 없음(미지원 · 조회 실패) | 꼬리표가 「알 수 없음」 뜻이고 도움 줄 없음 (W-07) |
| home.empty | `onboarding-skipped` | 기본 빈 기록함(첫 실행 · 소개를 「나중에 할게요」로 건너뜀) | 제목 「기록함」 · `empty-inputs-line` · `empty-photo-note` · `start-photo-pick` · `start-receipt` · `receipt-login-hint` 가 360×800 첫 화면에 든다 · 변경 안내 띠 없음 |
| home.empty | `first-run-no-notice` | 공지 기간(시행 전) 고정 시계 · 처음 쓰기 시작한 기기 | 변경 안내 띠가 없다(F26) · `before-effective-empty-skipped` 는 폐기 |
| home.policy-notice-empty | `before-effective` | 공지 기간 · 기록 0건 · 이전 이용 흔적 있음 | 띠 + 두 버튼 + 로그인 안내가 있고 `start-photo-pick` 이 360×800 첫 화면에 든다 |
| settings.signed-in | `deleted-bundle-remain` | 새 계정으로 로그인 · 이 기기에 지워진 계정 기록이 남음 | 같은 줄 `summary-account-deleted` 와 두 보조(전용 내보내기 `export-deleted` 의 범위 줄이 지워진 계정 기록임을 말하고 일반 `export-data` 와 가려 읽히는가) (pc-86 · pc-92) |

## 캡처 시나리오 — 접힘을 펼친 모양 (겹침 화면이 아닌 자리 안 펼침 · pc-169)
`privacy-detail-toggle` 로 펼치는 개인정보 안내는 시트 · 다이얼로그가 아니라 자리 안 펼침이라 screens.json 의 overlays 에 적지 않는다. 같은 상태 화면에서 조작 줄(`click`)을 한 번 더 따라 찍는다 — 구현이 펼친 채 여는 픽스처 주소를 둬도 된다(주소 방식은 구현 몫). 아래 줄은 mobile · mobile-min(360) 둘 다 찍는다.
| 화면.상태 | 조작 | 검수가 보는 것 |
|---|---|---|
| receipt.default | `privacy-detail-toggle` 누름 | `privacy-detail` 에 전체 문장이 펼쳐지고 하단 두 버튼이 360×800 에서 밀리거나 가려지지 않는가 · 본문이 스크롤되는가 · 접힌 요약 줄이 「저장하지 않는다 + 사진이 밖(글자 읽기 서비스)으로 나간다」를 담았는가 |
| settings.default (QA U-08) | `delete-all-button` 누름 → 첫째 확인 창 → `delete-detail-toggle` 누름 | 창 안 `delete-detail` 이 펼쳐져 지워지는 것 · 남는 것 · 되돌릴 수 있나가 보이는가 · 접힌 한 줄에 「되돌릴 수 없다」가 있는가(signed-in 은 「다른 기기에서도 사라진다」 범위도) · `export-before-delete` 가 접힘 밖에 남는가 · 창 하단 두 버튼이 360×800 에서 밀리지 않는가 (같은 조작을 `delete-all-confirm-signed-in` · `delete-all-confirm-kept` · `erase-deleted-confirm` 의 상태에서도) |
| settings.signed-in (QA U-08 · pc-188) | `delete-all-button` 누름 → 첫째 확인 창(`delete-all-confirm-signed-in`) 접힌 채 | 접힌 한 줄에 「계정 기록 · 다른 기기에서도 사라짐 · 되돌릴 수 없음」이 모두 읽히는가(「자세히」를 펴지 않고도) · 360×800 에서 밀리거나 잘리지 않는가 |
| map.all-shown (QA F-02 · pc-190 · pc-206) | 조작 없음 — `?state=all-shown` 으로 연다(지도 범위가 바뀐 뒤 모양은 겹침이 아니라 상태 · scan.done-expanded 와 같은 방식) | 서울 · 경북 핀이 모두 들어오는가 · `show-all-places` 버튼이 없는가 · 묶음 핀이 「n곳」 알약 모양인가 · 낱개 핀 꼬리표에 방문 횟수 글자만 있고 도장이 없는가 (mobile · mobile-min 둘 다) |
| register-confirm.default (`photo-location`) | `privacy-detail-toggle` 누름 | 같음 — 위치 전송 고지의 전체 문장이 펼쳐지고 하단 주 버튼 자리가 밀리지 않는가 · 요약 줄이 「저장하지 않는다 + 위치를 밖으로 보낸다」를 담았는가 |

## 캡처 시나리오 — 2단계 C 묶음 (장소 검색 연동) 픽스처
상태 수를 늘리지 않고 같은 상태를 가짜 시나리오(`?state=<상태 id>` + 시나리오 이름, 주소 방식은 구현 몫)로 달리 세운다. 가짜 장소 응답(msw)이 공급하며 실제 카카오 · 위치 · 요청 수를 쓰지 않는다. 아래 줄은 mobile · mobile-min(360) 둘 다 찍는다.
| 화면.상태 | 픽스처 | 세우는 조건 | 검수가 보는 것 |
|---|---|---|---|
| register-confirm.empty-recent | (기본) | 사진에 위치 없음 · 찍은 시각이 지금부터 2시간 안(`takenAt` 기준) · 위치 권한 상태를 아직 모름 | 주 행동 `use-current-location` · 보조 `search-place` · 「사진에 위치 없음」 사실 한 줄 · 단추 곁 `location-send-notice` (F2-a3) |
| register-confirm.empty | (기본) | 사진에 위치 없음 · 찍은 지 2시간을 넘김 | 「지금 위치로 찾기」가 없고 주 행동이 `search-place` (F2-a) |
| register-confirm.empty | `no-taken-at` | 사진에 위치 없음 · 찍은 시각이 없거나 믿을 수 없음(파일 날짜가 고른 순간) | empty-recent 가 아니라 empty · 「지금 위치로 찾기」 없음 (pc-98) · 원장 일시 줄에 「촬영」 · 시 · 분이 없고 날짜만 (pc-115 · pl-06) |
| register-confirm.default | `current-location` | 위치 없는 방금 찍은 사진에서 「지금 위치로 찾기」로 온 후보 | 목록 위 `current-location-basis`(「지금 위치 기준」) · 「가장 가까워요」 없음 · 「이 사진은 …에서」 요약 문장 없음 · 거리순 · 기준 줄 바로 아래에 더 작고 약한 `location-send-notice` — 두 줄이 겹쳐 묻히지 않고 기준 줄이 먼저 읽히는가 · 360 에서 줄 높이가 밀리지 않는가 (pc-97 · pc-104 · pc-106) |
| register-confirm.default | `photo-location` | 사진 위치 기준 후보 | `location-send-notice` 가 목록 위 한 줄로 있음 · 「가장 가까워요」는 기존 규칙대로 (pc-104) |
| register-confirm.loading | `current-location` | 지금 위치 길 · 허용 물음 · 후보 구하는 중 | 주 행동 없음 · 보조 `search-place` 가 있음 · `location-send-notice` (pc-100 · pc-104) |
| register-confirm.no-candidates | `photo-location` | 사진 위치 기준 · 조회 성공 · 0곳 | 「사진 찍은 곳 근처」 취지 문구 · 주 행동 `search-place` (F2-a2) |
| register-confirm.no-candidates | `current-location` | 지금 위치 기준 · 조회 성공 · 0곳 | 「지금 있는 곳 근처」 취지 문구 (F2-a3 단계 3-a) · 안내 위 같은 자리에 `location-send-notice` (pc-106) |
| register-confirm.locate-denied | `blocked` | 위치 권한이 차단됨 — 「지금 위치로 찾기」를 누른 뒤 | 이유 한 줄 + 설정에서 허용하는 방법 한 줄 · 다시 시도 단추 없음 · 주 행동 `search-place` · 뒤로 가기는 empty-recent |
| register-confirm.locate-denied | `blocked-known` | 차단을 누르기 전에 앎(브라우저 권한 조회 · 앞서 막힌 적) — empty-recent 를 거치지 않고 바로 열림 | `blocked` 와 같은 구성 · 앞 상태 없음(뒤로 가기는 화면을 벗어남) · 「지금 위치로 찾기」 단추가 아예 없음 (pc-101) |
| register-confirm.locate-denied | `dismissed` | 묻기 창을 닫음 · 거절인지 닫음인지 브라우저가 못 가름 | 보조 `retry-locate` 가 있음 · 설정 안내 없음 · 주 행동 `search-place` |
| register-confirm.locate-denied | `unsupported` | 이 브라우저가 위치를 못 구함(누르기 전에 알면 바로 열림) | 이유 한 줄 · `retry-locate` 없음 · 주 행동 `search-place` |
| register-confirm.locate-denied | `timeout` | 허용 물음에 일정 시간 답이 없음 · 위치를 구하다 시간이 지남 | 이유 한 줄 · 보조 `retry-locate` 가 있음 · 주 행동 `search-place` (pc-100) |
| register-confirm.error | `offline` | 연결 끊김 | 「불러오지 못했어요」 취지 · 주 행동 `retry-place-search` · 「식당이 없다」는 말이 없음 · 「나가도 방문은 남아요」 `leave-keeps-note` (pc-99) |
| register-confirm.error | `server` | 서버 함수 실패 | 위와 같은 구성 · 문구만 분기 |
| register-confirm.error | `rate-limited` | 요청 수 제한(한 기기 짧은 시간 요청 초과) | 「잠시 뒤에 다시」 취지(기다릴 시간이 오면 안내에 씀 · 오지 않으면 기본 대기) · 같은 `retry-place-search` · 그 시간 안에 눌러도 서버를 부르지 않고 남은 시간이 새로 보이고 안내 줄이 잠깐 다시 강조됨(단추는 막히지 않음 — 눌림에 응답이 있는가) · 사진 위치 · 지금 위치 어느 길이든 안내 위에 `location-send-notice` (pc-102 · pc-106 · pc-107) |
| register-confirm.find-place-loading | `query-filled` | 입력칸에 글자가 든 채 결과를 불러오는 중 | 입력칸이 그대로 · 목록 자리만 불러오는 모양 · 고정 자리 크기가 같아 밀리지 않음 |
| register-confirm.find-place-error | `offline` · `server` · `rate-limited` | 입력한 글자 유지 · 검색 실패 세 가지 | 입력 글자가 지워지지 않음 · 목록 자리의 실패 안내 + `retry-place-search` (error 와 같은 문구 분기) · `rate-limited` 중 입력을 고치거나 엔터를 눌러도 서버를 부르지 않고 같은 제한 안내가 남음(되풀이 호출 없음) (pc-107) |
| register-confirm.find-place | `no-history` | 입력 비어 있음 · 사진(방문)에 위치 없음 · 이 기기 기록 0건(첫 기록) | find-place 모양(find-place-empty 아님) · 고를 줄 0 · 목록 자리 `find-place-hint` 한 줄 · `clear-query` 없음 (pc-103) |
| register-confirm.default | `change-place` | 식당 바꾸기 길(방문 id 가 있고 그 방문에 식당이 있음 · 방문 위치로 후보) | 지금 식당 줄 아래 · 후보 목록 위에 `location-send-notice` 한 줄(change-place 의 먼 후보 모양에서도 같은 자리) (pc-106) |
| register-confirm.change-no-others | (기본) | 식당 바꾸기 길 · 지금 식당을 뺀 근처 후보 0곳 | 지금 식당 줄 · `change-no-others-note` 와 같은 묶음 자리에 `location-send-notice` (pc-106) |
| register-confirm.find-place | `with-location` | 위치가 있는 방문의 식당 정하기 · 바꾸기 · 입력 비어 있음 | 위치 주변 가까운 순 · 입력칸 아래 `location-send-notice` (pc-104) |
| register-confirm.find-place | `with-current-location` | 지금 위치 길(default · no-candidates · error)에서 연 find-place · 입력 비어 있음 · 방문(사진)에는 위치 없음 · 방금 구한 지금 위치 있음 | 지금 위치 주변 가까운 순 · 줄마다 거리 · 입력칸 아래 `location-send-notice` (pc-108) |
| register-confirm.default · find-place | `with-address` | 결과 줄마다 주소 있음 · 같은 이름의 분점 두 곳 · 주소가 긴 줄 · 주소 없는 옛 식당 줄 하나 | 주소 한 줄 말줄임 · 같은 이름이 주소로 구별됨 · 주소 없는 줄에 빈 자리 · 값 없음 표시가 없음 · 360 에서 줄 높이가 들쭉날쭉하지 않음 |
| register-confirm.default | `no-taken-at` | 사진에 찍은 시각 없음(`takenAtKnown` 거짓 · 파일 날짜가 고른 순간) · 후보 있음 | 원장 일시 줄에 「촬영」이 없고 시각(시 · 분)이 없음 · 날짜만 · 값 없음 표시 없음 · 360 에서 줄이 밀리지 않음 (pl-06) |
| visit-detail.default | `no-taken-at` | 찍은 시각을 믿을 수 없는 사진으로 저장된 방문(`takenAtKnown` 거짓) | 일시 줄에 날짜만 · 시 · 분 없음 · 값 없음 표시 없음 · 고치기에서 시각을 넣으면 그때부터 시 · 분이 보임 (pc-115) |
| home.default | `no-taken-at` | 위 방문이 기록함 카드에 있음 | 카드 일시에 날짜만 · 시 · 분 없음 · 다른 카드와 줄 높이가 같음 (pc-115) |
| place-detail.default | `with-address` | 카카오 장소로 고른 식당(주소 있음) · 주소가 긴 식당 | `place-address` 한 줄 말줄임 · 이름 · 분류 줄 아래 |

## 캡처 시나리오 — 4단계 F 묶음 (영수증 글자 읽기 실연동) 픽스처
상태 수를 늘리지 않고 같은 상태를 가짜 시나리오(`?state=<상태 id>` + `&fx=이름`)로 달리 세운다. 가짜 응답(msw)이 공급하며 실제 CLOVA · 월 한도 · 요청 수를 쓰지 않는다. 가짜 응답은 두 층으로 둔다: ① 앱이 받는 모양(서버 함수가 정리한 뒤 — 화면은 이것만 본다) ② CLOVA 원본 모양 샘플(inferResult SUCCESS · FAILURE · ERROR · 값마다 confidenceScore · text 와 formatted.value 가 다른 예)은 서버 함수의 정리 규칙을 시험하는 입력이다. 아래 줄은 mobile · mobile-min(360) 둘 다 찍는다.
| 화면.상태 | 픽스처 | 세우는 조건 | 검수가 보는 것 |
|---|---|---|---|
| receipt.loading | `slow` | 읽는 중 · 안내가 더해질 만큼 오래 걸림 | `loading-slow-note` 한 줄 · 주 행동 없음 · 「그만두기」가 그대로 · 줄 높이가 밀려도 화면이 튀지 않음 (F3-f) |
| receipt.error | (기본) | 응답 FAILURE (영수증이 아님 · 너무 흐림 · 잘림) | 사진 탓 취지 · 주 행동 `retake-receipt` · 보조 `pick-receipt` · 「서버 문제」로 읽히지 않음 (F3-a) |
| receipt.error-connection | `offline` | 연결 끊김 | 「사진은 그대로」 취지 · 주 행동 `retry-read` · 「다시 찍기」 단추 없음 · 고지 한 줄이 단추 위 (F3-f) |
| receipt.error-connection | `server` | 응답 ERROR · 서버 함수 실패 | 위와 같은 구성 · 문구만 분기 · 사진 탓으로 읽히지 않음 |
| receipt.error-connection | `timeout` | 제한 시간 안에 응답 없음 | 위와 같은 구성 · 문구만 분기 |
| receipt.error-connection | `rate-limited` | 한 기기 짧은 시간 요청 초과(`waitSec` 있음) | 「잠시 뒤에 다시」 취지 · 기다릴 시간이 안내에 보임 · 그 안에 눌러도 서버를 부르지 않고 남은 시간이 새로 보임 · 단추 안 막힘 (pc-107 과 같은 규칙) |
| receipt.limit-reached | `service` (기본 · 기록함 길) | 서비스 전체 이번 달 한도(300건) 닿음 | `limit-reached-note` · 주 행동 `add-menu-by-hand` 하나 · 다시 시도 단추 없음 · 「내가 많이 썼다」로 읽히지 않음 · `limit-reached-reset`(다음 달 1일부터) 있음 · 남은 건수 표시 없음 · 계정당 한도는 사용자가 쌓이면 다시 고려(사용자 결정 2026-11-26) (F3-g) |
| receipt.limit-reached | (기본 · 겹침) | 위 + `add-menu-by-hand` 클릭 | `visit-picker-sheet` 가 열림 · `visit-picker-nearest` 없음 · 끝에 새 방문 줄 |
| receipt.login-required | (기본 · 기록함 길 · `?state=login-required`) | 로그인 안 함 · 영수증 진입 | `login-required-note` · 주 행동 `login-for-receipt` 하나 · 보조 `add-menu-by-hand` · 찍기 · 고르기 버튼 없음 · 사진 고르기 전에 알림 · 360 에서 밀리지 않음 (F3-i) |
| receipt.login-required | (겹침) | 위 + `add-menu-by-hand` 클릭 | `visit-picker-sheet` 가 열림 · `visit-picker-nearest` 없음 · 끝에 새 방문 줄 |
| receipt.login-required | `for-visit` | 방문 상세 「영수증 추가」로 온 길 | 같은 안내 · 보조 단추를 누르면 시트 없이 그 방문의 고치기로 감 |
| receipt.login-required | `login-flow` (겹침 `login-sheet`) | `login-for-receipt` 클릭 | 로그인 시트(`login-sheet`)가 receipt login-required 를 뒤에 깔고 올라옴(login.default) · 닫으면 login-required 로 돌아옴. 카카오에 다녀온 뒤 cancelled · error 에서 닫아도 login-required · 성공(옮기기를 지난 뒤 포함)이면 receipt.default 로 돌아오고 login-required 칸은 default 로 replace (pc-119) |
| receipt.login-required | `session-expired` | 읽는 도중 로그인이 풀림(loading → login-required replace) | `login-required-expired-note`(로그인이 풀렸어요 · 사진을 다시 골라야 함) · 주 행동 `login-for-receipt` 하나 · 열 때의 안내와 문구가 다름 (pc-126) |
| receipt.default | `for-visit-hidden` | 방문 상세 길에서 로그인했고 그 방문이 지금 보관함에 없음(옮기지 않기 · 옛 옮기지 않기 기록) | `for-visit-hidden-note` 한 줄 · 찍기 · 고르기 두 버튼 · 읽은 뒤에는 붙일 방문 시트로 가고 `for-visit` 줄이 없음 (pc-120 · F3-i) |
| receipt.limit-reached | `remembered` | 이전에 `service-limit` 로 답받은 기기 · 같은 달에 receipt 를 다시 엶 | 사진을 고르기 전에 default 없이 limit-reached 로 바로 열림 · 다음 달 1일이 지난 기기는 default 로 열림 · 남은 건수 표시 없음 · 로그인 뒤 돌아와도 limit-reached (login-required → 로그인 → 도착 판정, pc-128) (pc-123 · F3-g) |
| receipt.default | (예시 · 캡처 모드) | 로그인 없이 연 가짜 응답 | 로그인 안내 없이 찍기 · 고르기 두 버튼이 그대로 보임 (기존 캡처 상태 유지) |
| receipt.result-row-edit | `edit-name-empty` | 이름을 비우고 붙이기 | 그 줄에 오류 표시(`row-edit-name-error`)가 서고 그 줄로 옮겨 감 · 붙지 않음 · 줄 지우기는 됨 · 360 에서 밀리지 않음 (pc-122) |
| receipt.result-row-edit | `edit-name` | 흐린 줄을 눌러 고침 | 이름 입력 `row-edit-name` · 수량 · 단가와 같은 자리 · 360 에서 밀리지 않음 (F3-c) |
| receipt.limit-reached | `zero-records` | 지금 보관함 방문 0건 | `add-menu-by-hand` 를 누르면 시트 없이 새 방문의 고치기 |
| receipt.limit-reached | `for-visit` | 방문 상세 「영수증 추가」로 온 길 | 같은 안내 · 단추를 누르면 시트 없이 그 방문의 고치기로 감 |
| receipt.result | `low-confidence` | 흐린 줄 셋 — 확신도 낮은 이름 · text 와 formatted 가 다른 가격(「1,145」 대 1445) · 수량 × 단가 ≠ 가격 | 세 줄이 같은 흐린 줄 모양 · 값은 정리된 값 · 줄을 누르면 `result-row-edit` · 흐리지 않은 줄과 구별됨 · 흐리지 않은 줄을 눌러도 같은 고치기가 열림 (pc-125) · 360 에서 줄이 밀리지 않음 (F3-h) |
| receipt.result | `no-rows` | 메뉴 0줄 · 합계만 읽힘 | `no-rows-note` · 합계만 보임 · 주 행동 `attach-receipt` 그대로 · 빈 표 머리만 남지 않음 |
| receipt.result | `no-rows-on-menu-visit` (겹침) | 위 + 메뉴 줄이 있는 방문을 붙일 방문으로 고름(기록함 길은 `visit-picker-option-first`) | `attach-receipt` 이 `replace-dialog` 대신 `total-only-dialog` 를 엶 · `total-only-edit`(메뉴 직접 적기) · `total-only-cancel` · 「더하기 · 바꾸기」 단추 없음 (pc-121) |
| receipt.result | `on-total-only-visit` (겹침) | 메뉴 0줄 · 원래 합계만 있는 방문(예: 18,000원)을 붙일 방문으로 고름 · 읽은 합계가 다름(메뉴 줄 있음 · `no-rows` 둘 다) | `attach-receipt` 이 `original-total-dialog` 를 엶 · `original-total-replace` · `original-total-keep` · `original-total-cancel` · 붙인 뒤 방문에 `original-total-note` 보조 줄 · 합계가 같으면 창 없이 붙음 (pc-129 · rv-q40) |
| receipt.result | `total-mismatch` | 줄 합 ≠ 영수증 합계(할인 · 세금 줄은 메뉴 줄로 오지 않음) | 합계 줄 흐림 표시 + `total-check-note` · 영수증 합계 · 줄 합 · 「붙이면 줄 합이 저장」이 함께 보임 · 두 값이 숨겨지지 않음 (pc-121) |
| receipt.result | `no-date` | 영수증 날짜를 못 읽음 | 날짜 줄 없음 · 빈 자리 · 값 없음 표시 없음 · 붙일 방문 시트 맨 위 후보는 파일 시각 기준 |
| receipt.result | `many-rows` | 메뉴 20줄 · 긴 이름 | 줄 말줄임 · 스크롤 · 상단 고정 · 하단 주 버튼이 줄을 가리지 않음 · 360 에서 밀리지 않음 |

## 캡처 시나리오 — F-8 묶음 (영수증 가게 후보 · 결제 시각) 픽스처
상태 수를 늘리지 않고 같은 상태를 가짜 시나리오(`?state=<상태 id>` + `&fx=이름`)로 달리 세운다. 가짜 응답(msw)이 공급한다. 아래 줄은 mobile · mobile-min(360) 둘 다 찍는다.
| 화면.상태 | 픽스처 | 세우는 조건 | 검수가 보는 것 |
|---|---|---|---|
| register-confirm.find-place-receipt | (기본) | 식당 빈 방문 · 영수증 후보 한 곳 있음 · 이 기기 기록에 자주 간 곳 여럿 | 맨 위 `receipt-place-label` + `receipt-place-candidate`(이름 한 줄 + 주소 한 줄) · 그 아래 자주 간 곳 · 후보와 같은 곳이 자주 간 곳에 또 나오지 않음 · 자동으로 정해져 있지 않음 (F3-j) |
| register-confirm.find-place-receipt | `long-address` | 후보 이름 · 주소가 매우 긺 | 360 에서 이름 · 주소 각 한 줄 말줄임 · 줄 높이가 다른 식당 줄과 같음 · 눌리는 영역이 줄어들지 않음 |
| register-confirm.find-place-receipt | `no-recent` | 후보 있음 · 이 기기 기록 0건 · 위치 없음 | 후보 줄 하나만 있어도 `find-place-hint` 가 함께 서고 화면이 비어 보이지 않음 |
| register-confirm.find-place-receipt | `query-filled` | 후보 있음 · 입력칸에 글자가 든 채 | 후보 칸이 접히고 검색 결과만 보임 (후보가 결과와 겹쳐 두 번 나오지 않음) |
| register-confirm.find-place-receipt-loading | (기본) | 식당 빈 방문 · 후보 검색이 아직 끝나지 않음 | 후보 칸 높이만큼 잡은 자리에 불러오는 모양 · 입력칸 · 아래 목록은 그대로 눌림 · 아래 줄이 움직이지 않음 |
| register-confirm.find-place | `receipt-no-candidate` | 식당 빈 방문 · 영수증에 가게 정보 없음 / 검색 0곳 / 후보 검색 실패 | 지금의 find-place 와 같음 · 후보 칸 · 안내 · 오류 문구 없음 |
| register-confirm.find-place | `receipt-candidate-timeout` | 식당 빈 방문 · 후보 검색이 기다림 상한(`receipt-candidate-wait-limit`)을 넘김 | 불러오는 모양이 남지 않고 지금의 find-place 모양 · 후보 칸 · 안내 · 오류 문구 없음 (pc-134) |
| register-confirm.default | `receipt-other-place` | 식당이 이미 있는 방문 · 영수증 속 가게는 다름 | 「식당 바꾸기」 후보 목록에 영수증 후보 칸이 없음 · 후보 검색도 전송도 없었음(msw 호출 없음) |
| visit-detail.unmatched | `receipt-time` | 영수증 날짜 · 시각을 모두 읽어 만든 식당 빈 방문(`timeSource` = `receipt`) | 일시 줄에 날짜 + 시 · 분 + `label-datetime-receipt` 자리 · 「촬영」 없음 (pc-131) |
| visit-detail.default | `receipt-time-edited` | 영수증 시각(`timeSource` = `receipt`)으로 만든 방문의 시각을 고치기에서 바꿔 저장함(`manual`) | 일시 줄에 날짜 + 바뀐 시 · 분 · `label-datetime-receipt` · 「촬영」 모두 없음 · 줄 높이가 `receipt-time` 과 같음 · 새로고침 뒤에도 같음 (pc-136) |
| visit-detail.default | `receipt-no-time-date-edited` | 시각 모름(`unknown`) 방문의 날짜만 고치기에서 바꿔 저장함(시각 칸 비어 있음) | 일시 줄에 바뀐 날짜만 · 12:00 이 보이지 않음 · 라벨 없음 · 새로고침 뒤에도 같음 (pc-136) |
| visit-detail.unmatched | `receipt-no-time` | 영수증 날짜만 읽고 시각을 못 읽어 만든 식당 빈 방문(`timeSource` = `unknown`) | 일시 줄에 날짜만 · 12:00 이 보이지 않음 · 값 없음 표시 없음 · 줄 높이가 `receipt-time` 과 같음 (pc-130) |
| home.default | `receipt-no-time` | 위 방문이 기록함 카드에 있음 | 카드 일시에 날짜만 · 시 · 분 없음 · 다른 카드와 줄 높이가 같음 (pc-130) |

## 캡처 시나리오 — 3단계 D 묶음 (카카오맵 지도) 픽스처
상태 수를 늘리지 않고 같은 상태를 시나리오(`?state=<상태 id>` + 시나리오 이름, 주소 방식은 구현 몫)로 달리 세운다. **캡처 · 데모 · 픽스처에서도 진짜 카카오맵을 쓴다** — 픽스처 식당에는 실제 삼청동 좌표를 주고, 카카오 장소 검색(C 묶음)만 가짜 응답을 쓴다. 지도 타일이 늦게 그려져 캡처가 흔들리면 그때만 캡처 모드에서 그림 지도로 되돌리는 안을 구현 담당이 보고한다(되돌리기 전에 사용자에게 알린다). 아래 줄은 모두 mobile · mobile-min(360) 둘 다 찍는다.
| 화면.상태 | 픽스처 | 세우는 조건 | 검수가 보는 것 |
|---|---|---|---|
| map.default | (기본) | 식당 여럿 · 실제 삼청동 좌표 · 방문 수가 다른 핀 · 서로 가까운 식당 3곳 이상(묶음 핀 1개) · 낱개 핀 1개 이상 · 좌표 없는 식당 1곳 | 모든 핀이 화면 안에 보임 · `map-cluster` 숫자가 읽힘 · 핀 크기가 방문 수 따라 갈림 · `unplaced-line` 한 줄이 지도 아래에 있음 · 카카오 로고 · 저작권 표시가 가려지지 않음 · 360 에서 하단 줄이 지도를 가리지 않음 |
| map.default 겹침 | `cluster-sheet` | 위와 같음 + 같은 좌표(삼청동) 식당 2곳 · `map-cluster-same` 클릭 | 시트에 식당 2줄(`cluster-row`)에 이름 · 방문 수 · 닫기가 보이고 360 에서 말줄임 · 줄을 누르면 식당 상세로 감 |
| map.default 겹침 | `unplaced-sheet` | 위와 같음 · `unplaced-line` 클릭 | 시트에 줄마다 이름 · 방문 수 · `change-place-from-map` · 닫기가 보이고 360 에서 말줄임 · 눌림 영역이 맞음 |
| map.default 겹침 | `pin-sheet` | 위와 같음 · `map-pin-first`(낱개 핀) 클릭 | 핀 시트가 열리고 그 핀이 시트에 가려지지 않음 |
| map.default | `from-place-detail` | 식당 상세 「지도에서 보기」로 들어옴 · 그 식당 핀 시트가 열린 채 시작 | 모든 식당이 보이게 맞춘 범위가 아니라 그 핀 가까이 · 시트가 열려 있음 |
| map.default | `from-place-detail-in-cluster` | 「지도에서 보기」 대상 식당이 묶음 핀 안(가까운 식당 3곳 중 하나) | 낱개 핀이 보일 때까지 확대된 뒤 그 핀의 시트가 열려 있음 · 어느 표시가 그 식당인지 보임 (pc-111) |
| map.default | `from-place-detail-in-same` | 「지도에서 보기」 대상 식당이 풀리지 않는 묶음(같은 좌표) 안 | 최대 확대 · 그 묶음 핀이 강조된 채 그 식당의 pin-sheet 가 열려 있음 (pc-111) |
| map.default 겹침 | `cluster-sheet` 몇 m 차이 | 몇 m 차이 식당 2곳(좌표가 정확히 같지 않음) · 묶음 핀 클릭 · 최대 확대에서도 풀리지 않음 | 확대되지 않고 곧바로 `cluster-sheet` 가 열림 · 시트 줄 수 = 묶음 숫자(식당 수) · 줄을 누르면 식당 상세 (pc-110 · pc-111) |
| map.default | `cluster-mixed` | 같은 좌표 식당 2곳 + 가까운 다른 식당 1곳이 한 묶음 | 첫 클릭은 확대 · 확대 뒤 남은 같은 좌표 묶음을 누르면 `cluster-sheet` (pc-110) |
| map.default 겹침 | `unplaced-sheet` 방문 여럿 | 좌표 없는 식당 중 방문 3건인 식당 하나 · `unplaced-line` 클릭 | 그 줄에 이름 · 방문 3건 · `unplaced-move-note`(방문 n건을 함께 옮겨요 취지) · 방문 1건 식당 줄에는 안내 없음 · 360 에서 줄이 밀리지 않음 (pc-109) |
| register-confirm.default | `move-visits` | 지도 시트의 「식당 바꾸기」로 연 길 · 방문 3건 식당 | 머리 아래 `move-all-note` · 후보는 사진 위치 있는 가장 최근 방문 기준 · 위치 있는 방문이 없으면 find-place 로 바로 열림(좌표 없는 식당이 목록 · 검색 결과에 없음 · 고치려는 식당은 위에 `current-place-row` 읽기 줄 · pc-116) · 방문 1건이면 안내 없음 (pc-109) |
| register-confirm.find-place | `move-visits-no-geo` | 지도 시트의 「식당 바꾸기」 · 그 식당의 방문에 사진 위치가 없음(별도 픽스처) · 좌표 없는 식당 2곳 이상 | find-place 가 바로 열림 · 읽기 줄 `current-place-row` 가 목록 위 · 다른 좌표 없는 식당 줄 없음 · 검색해도 안 나옴 (pc-116) |
| map.default 겹침 | `place-moved-toast` | 기본 픽스처에서 연다 — 좌표 없는 식당(시트 첫 줄)은 방문 2건 이상이고 그중 사진 위치 있는 방문이 있음(그래야 `candidate-row-first` 가 나옴) · `unplaced-line` → `change-place-from-map` → 후보 한 줄 선택 | 지도로 돌아와 그 식당 핀이 보임 · 결과 토스트에 방문 n건 취지 · `unplaced-line` 의 n 이 1 줄거나 줄이 사라짐 · 시트는 닫힘 · 묶음 안이면 낱개가 보일 때까지 확대 · 「되돌리기」 뒤 핀 사라짐 · n 원래대로 · 시트 닫힌 채 (pc-109 · pc-113 · pc-117 · pc-118) |
| map.default | `leave-without-pick` | 위와 같음 · 후보를 고르지 않고 뒤로 | 지도로 돌아오고 `unplaced-sheet` 가 열린 채 · 식당 줄과 n 그대로 (pc-113) |
| map.default | `cluster-zoom` | default 에서 `map-cluster-first` 클릭 후 | 묶음이 낱개 핀으로 풀려 보임 · 시트가 열리지 않음 (눌러 확인 — D-5 4번) |
| map.all-unplaced | (기본) | 식당은 있으나 모두 좌표 없음 · 위치 허용 안 됨 | 핀 없음 · 서울 시청 범위 · `unplaced-line` 이 주 행동으로 읽힘 · 위치 물음이 뜨지 않음 |
| map.all-unplaced | `location-granted` | 위와 같으나 위치 허용됨 | 지도 범위가 현재 위치 |
| map.all-unplaced | `permission-unknown` | 권한 상태를 읽을 수 없는 브라우저 | 서울 시청 범위 · 위치를 쓰지 않음 · 물음 · 토스트 없음 (pc-114) |
| map.all-unplaced | `location-late` | 위치 허용됨 · 위치가 늦게 오거나 실패 · 도착 전에 사용자가 지도를 움직임 | 지도가 사용자가 둔 자리 그대로 · 실패해도 토스트 없음 · 움직이지 않았다면 도착 뒤 현재 위치로 감 (pc-114) |
| map.empty | (기본) | 식당 0곳 | 지도를 불러오지 않음 · 주 행동 `go-home` |
| map.loading | (기본) | SDK 를 불러오는 중으로 고정 | 주 행동 없음 · 지도 자리 크기가 같아 밀리지 않음 |
| map.error | `sdk-domain` · `sdk-offline` · `sdk-quota` · `sdk-key` | SDK 불러오기 실패 네 원인 | 주 행동 `retry-map` · 원인별 문구가 갈림 · 키 · 도메인 · 사용량 한도 원인은 눌러도 요청이 되풀이되지 않고 안내 줄이 잠깐 다시 강조됨 · 사용량 한도는 「오늘은 …」 취지 (pc-112) |
| map.error | `sdk-unknown` | 원인을 가를 수 없는 SDK 실패 | 네트워크 문구 · `retry-map` 이 실제로 다시 부름 (pc-112) |
| map.error | `sdk-timeout` | SDK 응답이 오지 않아 loading 이 시간 초과 | loading 이 끝나 error(네트워크 문구)로 감 · 끝나지 않는 loading 없음 (pc-112) |
| map.locate-out-of-range | (기본) | 현재 위치 좌표를 한국 밖으로 고정 | 지도가 옮겨지지 않음 · 토스트만 선다 |
| map.locate-denied · locate-unsupported | (기본) | 기존과 같음 | 겹침 셋이 진짜 지도 위에서도 가려지지 않고 `current-location-button` 이 지도 로고와 겹치지 않음 |
| nearby.default | `real-distance` | 위치 허용 · 실제 삼청동 좌표 식당 여럿 · 좌표 없는 식당 1곳 | 직선 거리 가까운 순 · `nearby-basis` 고정 문구(동네 이름 없음) · 맨 아래 `nearby-unplaced-note` · 이유 칩 규칙(quality-r3)은 그대로 |
| nearby.no-coords | (기본) | 위치 허용 · 식당 모두 좌표 없음 | 거리 없는 자주 간 곳 순 · 이유 줄이 위치를 못 구했다는 말이 아님 · 위치 다시 허용 줄 없음 |
| nearby.empty | `nearest-with-coords` | 위치 허용 · 반경 안에 가본 식당 없음 · 먼 곳에는 좌표 있는 식당이 있고 좌표 없는 식당도 있음 | 가장 가까운 줄이 좌표 있는 식당 · `nearby-unplaced-note` 는 empty 에서도 있음 |
| place-detail.default | `no-coords` | 좌표 없는 식당 | `see-on-map` 없음 · 빈 자리 · 값 없음 표시 없음 |

# 품질 보강 라운드 quality-r2 추가 규칙 (user-decision 2026-11-08)
- **상단 바 제목이 나타나는 시점 (Q2-007):** 사진으로 시작하는 상세(visit-detail · place-detail)는 본문 식당 이름 줄(글자 요소의 아랫면)이 상단 아래로 지나간 뒤에야 바 제목이 나타난다. 사진이 지난 뒤에는 뒤로 · 더 보기 버튼이 다른 화면과 같은 자리로 선다. 설정 · 처리방침 · 이용약관은 큰 제목 글자 요소의 아랫면 기준이며 제목이 어디에도 없는 구간이 없다. 문서 화면은 바 제목 아래 같은 제목이 또 서지 않는다. 전환의 시간 · 이징은 규칙 몫.
- **상단 구성 통일 (Q2-016):** 기록함은 목록이 보이는 모든 상태에서 로고 + 지도 · 검색 · 설정이 같고(needs-check 의 되돌아가는 길은 본문 제목 줄의 보조 「전체 보기」 `back-to-all`), empty 는 로고 + 설정이다. scan(5상태)과 지도 empty · error 의 상단도 다른 화면과 같은 화면 상단 형이다.
- **로그인 시트는 모달 라우트 (Q2-003):** F9 메모 참고.
- **내보내기 링크는 어디서나 바로 내려받기 + 결과 토스트 (Q2-017):** 아래 「결과 토스트」 절.
- **영수증 찍기 (F-REC):** F3-d · F3-e.

# 품질 보강 라운드 quality-r1 추가 규칙 (user-decision 2026-11-08)

## 결과 토스트 (Q-020)
저장 · 식당 변경 · 지우기 · 전체 지우기 직후 도착 화면에 결과를 알린다. 겹침 화면 종류 toast · 요소 `data-testid="result-toast"` (모든 화면 공통), 되돌리기 보조 `result-toast-undo`. 주 행동은 없고(화면의 주 행동이 먼저), 일정 시간 뒤 사라진다. 문구는 /write-copy. screens.json 에는 토스트가 서는 동작을 여는 쪽 상태에 overlay 로 적었다(조작이 끝난 뒤 도착 화면에 `result-toast` 가 뜨는 것을 waitFor 로 확인한다).

| 동작 | 여는 쪽 (대표 overlay 의 화면 · 상태 / 같은 토스트가 서는 다른 길) | overlay id | 도착 화면 · 토스트 | 되돌리기와 그 뒤 도착 |
|---|---|---|---|---|
| 새 사진으로 식당을 정해 방문 저장 | register-confirm · default / find-place 에서 고른 경우(F2-a · F2-a2) | place-set-toast | visit-detail · 「{식당} 방문으로 남겼어요」 | 방문을 만들지 않음 → 사진 고르기 전 화면(기록함 — 이력에 있으면 history.go(-n), 없으면 replace. 소개 3장에서 왔고 기록이 0건이면 기록 0건 규칙대로 소개 또는 home.empty). 도착 화면에 「되돌렸어요」 한 줄만 둔다(되돌리기의 되돌리기 없음). visit-detail.empty 로 가지 않는다 (pc-44) |
| 식당 변경 | visit-detail · default (더 보기 → 식당 바꾸기 → 후보 선택) / auto-decided 「다른 곳인가요?」 → 후보 선택(F5 단계 3) | place-changed-toast | visit-detail · 「식당을 바꿨어요」 | 이전 식당으로 (같은 방문 상세에 머문다) |
| 식당 빈 방문에 식당 정하기 | visit-detail · unmatched → register-confirm.find-place 에서 고름(F5-c · F5-d · F6-b) — 별도 overlay 없이 place-changed-toast 의 캡처가 대표 | (place-changed-toast 대표) | visit-detail · 「식당을 정했어요」 | 식당 빈 방문으로 (같은 방문 상세에 머문다) |
| 고르지 않고 나감 | register-confirm · default (앞 상태에서 화면을 벗어날 때만 — F2-b) | left-unmatched-toast | visit-detail.unmatched · 「식당 미정 방문으로 남겼어요」 | 방문을 만들지 않음 → 나가려던 사람이 있던 곳(사진 고르기 전 화면 — 위 첫 행과 같은 도착 규칙) + 「되돌렸어요」 한 줄 |
| 고치기 저장 | visit-detail · editing | edit-saved-toast | visit-detail · 「고친 내용을 저장했어요」 | 고치기 전 값으로 |
| 방문 지우기 | visit-detail · default / unmatched 계열 | delete-done-toast | home · 「방문을 지웠어요」 | 방문 복원 (기록함에 머문다) |
| 식당 없이 두기 | visit-detail · unmatched | keep-without-place-toast | visit-detail.unmatched-kept · 「식당 없이 뒀어요」 꼴(한 일을 말한다 · 제목 「식당 없이 둔 방문」 꼴과 같은 계열 — pc-162) | 식당 미정으로 복귀 (같은 방문 상세에 머문다) |
| 영수증 붙이기 | receipt · result-for-visit / receipt.result 에서 붙일 방문을 고른 뒤(F3 단계 6) | receipt-attached-toast | visit-detail · 「영수증을 붙였어요」 | 기존 방문에 붙인 경우: 붙이기 전 메뉴로. **「새 방문으로 남기기」로 만든 방문이면: 새 방문을 만들지 않고 영수증 결과(receipt.result)로 돌아간다**(영수증 읽은 값은 그대로, 다시 방문을 고를 수 있다) + 「되돌렸어요」 한 줄 (pc-44) |
| 기록 전체 지우기 | settings · default | delete-all-done-toast | home.empty · 「기록을 모두 지웠어요」 | 없음 (되돌릴 수 없음 — 이미 두 번 확인했다) |

방문을 없애는 되돌리기(첫 · 넷째 · 여덟째 행)는 지금 화면에 떠 있는 방문이 사라지므로 visit-detail.empty(「없는 방문」)로 보내지 않고 위 도착 칸의 화면으로 간다 (pc-44).

**내보내기 결과 토스트 (Q2-017, quality-r2 확정):** 「기록 내보내기」류 링크는 어느 화면에서든 같은 일을 한다 — 설정으로 이동하지 않고 **그 자리에서 바로 내려받고** 결과 토스트(`export-toast`, 문구는 한 종류)를 띄운다. 해당 자리: 설정 `export-button` · 첫 기록 안내 `export-from-note`(visit-detail.first-saved · unmatched-first-saved · scan.done-first-saved) · 저장 불가 안내 `blocked-export-link`(visit-detail.save-blocked) · `error-export-link`(home.error) · 전체 지우기 확인 창 안 `export-before-delete`. 확인 창 안에서도 토스트로 알리며(토스트는 창 위에 서고 창은 그대로 남는다), 예전의 「링크 자리가 내보냈어요 줄로 바뀌는」 방식(pc-53)은 쓰지 않는다. 내보내기에 실패하면 실패 토스트(`export-failed-toast`, 성공의 `export-toast` 와 따로)가 서고 링크는 그대로 남아 다시 누를 수 있으며, 대표 겹침 화면은 visit-detail.save-blocked-export-failed(시나리오가 내려받기 실패를 고정하고 `blocked-export-link` 를 눌러 연다, pc-61), 여섯 자리의 실패 모양은 같다. 지우기 버튼은 막지 않는다(두 번 확인하는 사용자의 결정을 존중, pc-53 의 뒷부분은 유지).

**순서와 자리 (Q2-004, quality-r2 — 시간 · 이징은 규칙의 모션 체계 몫):**
- 전환 → 내용 → 결과 토스트: 화면을 옮긴 뒤 띄우는 결과 토스트(place-set · receipt-attached · delete-done 등)는 도착 화면이 그려진 다음에 선다. 도착 화면보다 먼저 뜨지 않는다.
- 되돌리기: 토스트를 먼저 내린 뒤에 화면 상태를 바꾼다 — 사라지는 토스트가 새로 생긴 버튼 위에 겹치지 않게.
- 자리: 토스트는 하단 바 배치가 끝난 뒤에 자리를 잡고, 떠 있는 동안 하단 바를 따라 다시 움직이지 않는다. 방금 바뀐 내용(붙인 영수증 표 등)을 덮지 않는다 — 덮을 자리면 바뀐 곳이 보이게 스크롤하거나 토스트를 낮춘다.

## 찍은 시각을 믿을 수 없는 방문의 일시 (pc-115 · pl-06 · usability:정확성)
등록 확인(원장)에서 시 · 분을 숨긴 시각이 저장 뒤에 확정 값처럼 보이지 않게 한다. 찍은 시각을 믿을 수 없는 사진(`takenAtKnown` 거짓 · 파일 날짜가 고른 순간)으로 저장한 방문에는 「시각 모름」 표시를 방문에 남기고, 방문 상세(visit-detail)의 일시 줄과 기록함(home) 카드의 일시는 **날짜만** 보인다(시 · 분 · 「촬영」 없음 · 값 없음 표시도 없음). 고치기(editing)에서 시각을 넣으면 그때부터 시 · 분이 보이고 표시는 풀린다. 저장 형식이 시각을 비울 수 없으면 그 사실을 build-log 에 적고 보이는 쪽만 맞춘다(저장 값은 바꾸지 않는다). 시각을 아는 방문은 지금처럼 시 · 분이 보인다. (F-8 · pc-130) 영수증에서 시각을 못 읽어 만든 방문도 같은 「시각 모름」으로 다룬다 — F3-j 의 네 경우 표와 시각 출처 값.

## 화면 이력 규칙 (Q-045)
브라우저 이력(뒤로 가기)이 화면 상태와 어긋나지 않게 아래를 지킨다.
- 등록 확인 → 방문 상세: 등록 확인 항목을 방문 상세로 **replace** 한다 (같은 흐름에서 [기록함, 기록함]이 쌓이지 않는다).
- 방문 상세 → 식당 정하기/바꾸기(register-confirm/{id}) → 후보 선택: 선택 뒤 **history.back** 으로 원래 방문 상세에 돌아와 다시 불러온다 (같은 방문 상세가 두 칸 남지 않는다).
- 지금 위치로 찾기 (pc-105 · F2-a3): 「지금 위치로 찾기」를 누르는 순간 empty-recent 위에 `?mode=current-location` 한 칸을 쌓고 그 안의 상태 바뀜(loading · default · no-candidates · locate-denied · error · 다시 시도)은 그 칸을 replace 한다. 뒤로 가기 · 제스처는 한 번에 empty-recent. 누르기 전에 알고 연 locate-denied 는 칸을 쌓지 않는다. (receipt 의 pc-55 와 같은 방식)
- 식당 찾기(find-place)를 열 때 주소 `?mode=find-place` 로 이력 한 칸을 쌓는다 — 화면 위 <, 브라우저·제스처 뒤로 가기가 모두 후보 목록(또는 위치 없는 방문의 방문 상세)으로 돌아온다.
- 소개 장은 주소 `?page=N` 에 **replace** 로 싣는다 — 사진 정리에서 돌아오면 그 장이 열린다. (건너뛰기가 이력을 대체하므로 앞 사이트로 나가는 것은 F1-a 대로다.)
- 「기록함으로」(F13): 앱 안 이력 깊이를 세어 가장 가까운 기록함 항목까지 history.go(-n), 없으면 replace. 기록함 항목이 없고 이력에 소개 · 스캔 칸이 있으면 그 앞 칸(앱 첫 칸)까지 돌아가 기록함으로 replace 한다.
- 첫 기록이 생긴 뒤 (pc-49): scan.done(·done-first-saved) → 기록함은 replace 이고, 기록함에 도착한 뒤 이력의 소개 · 스캔 칸은 건너뛴다(기록함에서 뒤로 가기 = 앱 밖). 소개 장으로 돌아오는 경우(Q-045)는 사진 고르기를 취소했거나 스캔 도중(scan.loading)에 뒤로 간 때뿐이다. F11(기록 1건 이상이면 첫 실행 아님)과 같은 뜻이다.
- 정리 결과(scan.done 계열) 복원 (pc-200): 결과는 이 탭 세션 저장소의 「이번 정리로 생긴 방문 id 목록 + 펼침 여부」다. 방문 상세에서 뒤로 오거나 결과 화면 · 상세에서 새로고침한 뒤 오면 같은 결과를 최종 모양(펼침 · 스크롤 유지 · 올라옴 · 도장 · 숫자 세기 없음)으로 그린다. 저장소가 비었거나 이번 정리의 방문이 모두 지워졌으면 결과가 없으므로 기록함으로 replace 한다(스캔을 다시 돌리지 않는다).
- 「식당 미정」 보기(needs-check)는 기록함 항목으로 세지 않는다 (F13 · pc-48).
- 방문 상세를 거치지 않고 연 식당 정하기(F5-d 1건 · F6-b)는 고른 뒤 그 방문 상세로 replace 한다 (pc-47).
- 지도 「지도에 없는 식당」 시트에서 연 식당 바꾸기(F7-f · pc-113)는 방문 상세를 거치지 않는 **식당 단위** 길이다: 고르면 register-confirm 칸을 거두고 지도로 돌아와(지도가 두 칸 쌓이지 않게 지도 칸까지 되감아 다시 그림 · 칸이 없으면 replace) 그 식당 핀을 보여 주고 결과 토스트를 띄운다. 고르지 않고 나가면(상단 뒤로 · 브라우저 · 제스처 · find-place 뒤로 가기 · 찾는 식당 없음 뒤) 지도로 돌아오고 unplaced-sheet 가 열린 채이며 방문은 바뀌지 않는다.
- 설정에서 연 소개(`?from=settings`, F11 단계 3)의 「나중에 할게요」와 마지막 장에서 사진 정리로 가지 않고 소개를 마치는 길(있다면)은 설정으로 replace 하지 않고 **goBackTo(설정)** 로 이력을 설정 칸까지 되감는다 — 이력이 [설정, 설정]으로 쌓여 뒤로 가기를 두 번 눌러야 하는 일이 없다 (rv-q42, Q-045 와 같은 모양). 설정 칸이 이력에 없으면 설정을 replace 로 연다.
- 정책 문서 화면(policy-document)에서 이력에 앞 화면이 없으면 뒤로 가기는 설정을 replace 로 연다 (pc-50).
- 고치기(editing) 중 브라우저·제스처 뒤로 가기도 상단 <와 같은 미저장 이탈 확인(leave-confirm)을 거친다 (Q-021).
- 영수증 촬영 (F-REC · F3-d · pc-55): receipt.default 가 기준 칸이다. camera 는 default 위에, camera-review 는 camera 위에 쌓이고, 「이 사진 쓰기」 · 휴대폰 카메라 사진 · 사진 고르기는 이력을 default 칸까지 되감은 뒤 loading 을 쌓으며 result · error 는 그 loading 을 replace 한다(loading 그만두기 · result · error 뒤로 가기 = default). 카메라를 못 쓰면 camera 칸을 이유별 상태로 replace 한다. 자세한 규칙은 F3-d.
- 로그인 시트 (Q2-003): 모달 라우트다 — 열면 설정 위에 로그인 칸 하나가 쌓이고 뒤 설정은 그대로 남는다. 닫기 · 어둠 누르기 · 끌기 · Esc · 브라우저 뒤로 가기는 모두 시트 닫힘이 끝난 뒤 그 한 칸을 걷어 낸다. 시트 안 약관 링크의 문서 화면은 그 위에 쌓이고, 뒤로 가면 시트가 열린 설정이다. `/login` 을 앞 칸 없이(주소로 직접 열거나 새로고침) 열면 뒤에 설정을 그려 놓고 시트를 올리며 닫기는 설정으로 replace 한다 (pc-60). **카카오 복귀 (pc-71):** 카카오로 나가기 전에 시트를 연 곳(설정 · 기록함)을 세션 저장소에 남기고, 돌아오면 그 화면을 먼저 그린 위에 시트를 올린다. 처리를 마치면 돌아온 칸을 연 곳 주소로 replace 해 뒤로 가기가 카카오 화면이나 끝난 로그인으로 가지 않게 한다. loading 에서 새로고침하면 로그인이 끝났으면 다음 단계로 · 아니면 default 로 간다. 결과 없이 돌아오면(브라우저 뒤로 가기) cancelled 로 둔다. 이미 로그인된 채 `/login` 에 닿으면(브라우저 뒤로 가기 포함) 시트를 열었던 화면으로 replace 한다 — 연 곳을 모르면(주소로 직접 열기 등) 설정으로. 옮기기를 지난 뒤의 도착은 기록함이고(기록함 칸을 새로 쌓는다), 그 뒤 뒤로 가기로 낡은 `/login` 칸에 닿으면 이 규칙대로 연 곳으로 간다 — 옮기기를 지난 도착과 부딪치지 않는다. 옮기기가 끝나지 않았으면 이어 옮기기 시트를 연다.
- 「전체 보기」(`back-to-all`): 브라우저 뒤로 가기와 같은 일이지만 앞 칸이 기록함 기본이 아니면(`?view=needs-check` 를 주소로 직접 열었거나 새로고침) home.default 로 replace 한다 — 앱 밖으로 나가지 않는다 (pc-60).

## 설정 「정보」 구역과 문서 화면 (Q-012)
- 설정 맨 아래 「정보」 구역: 개인정보 처리방침(`privacy-row`) · 이용약관(`terms-row`) → policy-document(default · terms), 문의하기(`contact-row`, mailto 외부 링크 표시), 앱 버전(`version-row`, 값만).
- 로그인 시트 약관 안내의 두 문서 이름은 밑줄 링크(`terms-link` · `privacy-link`)로 policy-document 를 연다. 본문 초안은 /write-copy 가 쓴다 (법률 검토는 별도 — 출시 전 필요).
- 영수증 고지(`receipt-ocr-notice`)에 처리방침 링크를 걸지는 정하지 않았다 (이번 라운드 범위 밖).

---

# QA 2026-12-05 묶음 D · 작은 정리 K — 계약 변경 요약 (structure-builder · 근거 `design/qa/2026-12-05/_data/findings.json`)

바꾼 파일: `design/02-structure/screens.json` · `design/02-structure/flows.md`. 이미 정한 testid · 상태 id · 겹침 화면 id 는 바꾸지 않았고 추가만 했다(옛 `nth-badge` · search `clear-query` · settings `export-button` 은 이 묶음에서 대체되는 것이라 구현이 지운다 — 대체된 settings `export-button` 이 열던 겹침 `export-toast` 의 여는 조작도 `export-row` 로 바꿨다: screens.json default · signed-in overlays 반영 완료 · `design/04-build/routes.json` 의 같은 조작 갱신은 prototype-builder 몫 · pc-186). viewport 는 모든 화면 `["mobile","mobile-min"]` 그대로. **새 겹침 화면(시트 · 다이얼로그 · 토스트 · 팝오버)은 없다** — 이번 펼침 · 칩 · 버튼은 모두 화면 · 창 안 요소다.

| id | 화면 · 상태 | 바뀐 것 | 근거 | 다음 담당 |
|---|---|---|---|---|
| D-01 | visit-detail (읽기 상태 전부) | 「n번째 방문」 배지 → 식당 이름 옆 도장 `visit-stamp` (홈과 같은 값 · 모양 · 규칙) | pyramid-3 · usability:일반화 가능성 | first-saved 는 「첫 기록」 도장을 두지 않고 이름 옆 도장 하나 + 저장 위치 안내 글(pc-191). 규칙: 도장 개수 ≤2 정리(이력 줄 도장 → 글자) · 이름 옆 자리 · 도장 크기. 문구: 「n번째」 키 재사용(방문 글자 없음). 코드 |
| D-02 | search.results · nearby(default · no-location · no-coords) · place-detail.default · home 카드(pc-192) | 「사진 없음 칸」 `no-photo-tile` 한 가지(같은 바탕 · 같은 그림, 음식별 그림 폐기 · 원래 없음과 다른 기기라 못 불러옴도 같은 칸 · 설명 글 없음 · 기록함 카드는 칸 크기만 다를 수 있음) | usability:일반화 가능성 | 규칙: visual-spec 한 줄 · 그림(custom-registry 필요하면). 코드 |
| D-03 | map.default · scattered | 묶음 핀 = 「n곳」 알약, 낱개 핀 = 이름 꼬리표 `map-pin-tag` + 방문 횟수 글자 `pin-visits`(도장 없음 — 기본안 · pc-187) | law:유사의 법칙 · law:선택적 주의 | 4-1 · 23-8 · 23-3 안에서 풀려 개정 없음. 규칙: 꼬리표 안 글자 자리 · 겹침 처리(design-rules 에 한 줄이 필요하면 그 한 줄만 재승인). 문구: 「n곳」 키. 코드 |
| U-06 | register-confirm · receipt | **변경 없음** — A+G 묶음(pc-169 · 23-10)에서 이미 한 줄 요약 + 「자세히」 접힘이 기본. 「처음 한 번만 펼침」은 받지 않음 | pyramid-2 · law:인지 부하 | (사용자 확인 요청 아래 ①) |
| U-07 | search.empty · 새 empty-no-suggestions | 주 버튼 「검색어 지우기」 제거 → 최근 검색어 칩 + 자주 간 식당(`frequentPlaces`) 길. 주 행동 `open-suggestion`(collection) / 제안이 없으면 none | pyramid-2 · usability:오류회복성 | 문구: 안내 · 두 구역 제목. 규칙: 안내 짜임 · 칩/줄 자리. 코드: msw `frequentPlaces`, `?state=empty` · `?state=empty-no-suggestions` 시나리오, routes.json |
| U-08 | settings 필수 7상태 · 지우기 첫째 확인 창 4종 | 내보내기 = 일반 목록 줄 `export-row`(주 행동 policy → none) · 확인 창 = 결과 한 줄 + 「자세히」(`delete-detail-toggle` · `delete-detail`) | pyramid-2 · law:힉스의 법칙 · law:손실 회피 | 규칙: 구역 순서 · 줄 모양 · 창 안 접힘(23-10 문법). 문구: 결과 한 줄(되돌릴 수 없음 포함) · 줄 설명. 코드 |
| M-01 | visit-detail 평가 칩 | 눌림 → 채워짐 → 이유 칩 순서대로 올라옴(`mo-rise-in` 재사용). 의도만 — 시간 · 이징은 6장 | usability:변화제시성 | 규칙: 6장에 평가 칩 모션 한 줄. 코드 |
| M-05 | map.loading | 빈 회색 + 아이콘 → 지도 결 뼈대 `map-skeleton` + 흐린 핀 자리, 타일이 뜨면 페이드 | law:도허티 임계 | 규칙: 뼈대 모양 · 페이드 시간. 코드 |
| F-02 | map.default · 새 scattered | 흩어진 식당은 가장 최근 방문 주변으로 열고 「모든 식당 보기」 `show-all-places` 로 전체. 가까우면 지금처럼 전체. 내 위치는 첫 범위에 쓰지 않음 | usability:예측가능성 | 코드: `?state=scattered` + msw 서울 4 · 경북 1 픽스처, routes.json. 규칙: 버튼 자리 · 흩어짐 기준 값 |
| qo-07 | onboarding.page-2 | **계약 변경 없음.** 구조 원칙만 적는다: 본문의 「-면」 조건 덩어리와 뒤 덩어리는 각각 한 줄(뒤 덩어리 22자 이하)에 들게 쓴다(두 줄 · 360 폭 3줄 넘침 없음 — 24-5). 문구 다듬기는 ux-writer 몫(리뷰 제안 예: 「친구가 거기 어땠냐고 물으면」 / 「먹은 메뉴와 방문 횟수를 한 장으로 공유해요」). 문구를 그대로 두려면 rules-builder 가 24-5 에 2쪽 본문 예외 한 줄 | usability:이해가능성 | ux-writer (코드 변경 없음 · 두 폭 캡처 · measure 로 두 줄 확인) |

## 새 상태 · 주소 · msw 시나리오 (prototype-builder)
| 화면.상태 | 주소 | msw 시나리오 | 주 행동 |
|---|---|---|---|
| search.empty (바뀜) | `?state=empty` | 맞는 기록이 없는 검색어 + 최근 검색어 몇 개 + 방문 2번 이상 식당 1~3곳 | collection `open-suggestion` |
| search.empty-no-suggestions (새) | `?state=empty-no-suggestions` | 맞는 기록 없음 + 최근 검색어 0 + 방문 2번 이상 식당 0 | none |
| map.scattered (새) | `?state=scattered` | 서울 4곳 + 경북 1곳 식당(실제 좌표) · 가장 최근 방문은 서울 · 「모든 식당 보기」 가 보인다(누른 뒤 모양은 새 상태 all-shown · pc-206) | collection `open-pin` |
| settings.* 주 행동 | 그대로 | 변경 없음 | 7상태 모두 none (내보내기는 일반 줄) |
두 새 상태 · 두 바뀐 상태는 `design/04-build/routes.json` 에 등록하고, 캡처 · 측정이 모두 ?state= 로 연다.

## 출시 전략(웹 먼저 → 앱)과의 충돌 · 사용자 확인 요청
- ① **U-06 (확인 요청)**: 이미 접힘 기본이라 변경하지 않았다. QA 제안의 「처음 한 번만 펼쳐 보이기」를 원하면 별도 결정으로 받는다(필요: 기기별 「봤음」 저장 · 캡처가 흔들리지 않게 픽스처 주소 · 23-10 의 「처음부터 펼치지 않는다」 개정 → G3 재승인).
- ② **F-02 내 위치**: 웹은 위치 허용 물음이 따르고 지도를 여는 것만으로 물음을 띄우지 않는다(pc-114). 그래서 웹에서는 첫 범위에 쓰지 않고 가장 최근 방문 주변만 쓴다. 앱 출시 뒤 권한이 이미 있으면 내 위치를 첫 범위에 쓸지는 그때 정한다(기록이 서울이고 내가 부산이면 내 위치가 더 맞는지 판단 필요).
- ③ **D-03 (결정 · pc-187)**: 기본안은 **도장 없음**이다 — 묶음 핀 「n곳」 알약 + 낱개 핀 방문 횟수는 이름 꼬리표 안 글자(`pin-visits`). 4-1 · 23-8 · 23-3 을 그대로 지켜 규칙 개정 · G3 재승인이 필요 없다(꼬리표 안 글자 자리를 design-rules 에 한 줄로 더하면 그 한 줄만 재승인). 지도 핀 도장안은 계약에서 뺐다.
- ④ **D-01 ↔ 4-1**: 방문 상세 도장 합계 ≤2 를 지키려면 이력 줄 도장이 글자로 내려간다(홈 · 방문 상세의 도장 개수 규칙 정리).
- ⑤ **U-08 범위**: 확인 창 줄이기는 기록 전체 삭제 첫째 확인 4종만 했다. 계정 지우기 · 로그아웃 확인 창은 더 되돌릴 수 없어 설명을 덜지 않았다 — 같이 줄이려면 알려 달라.
- ⑥ 같은 모양의 「지우기만 있는 빈 결과」가 register-confirm `find-place-empty`(주 행동 `clear-query`)에도 있으나 QA 대상이 아니라 바꾸지 않았다. **다음 묶음 후보(pc-193)**: 이번 범위 밖이다 — 식당 찾기는 장소 검색이라 최근 검색어 · 자주 간 식당 제안이 맞지 않을 수 있고 철자를 고쳐 다시 찾는 일이 주 회복이라 다르게 두었다. 입력칸 ✕ 와 겹치는지를 포함해 다음 묶음에서 다시 본다.

# QA 2026-12-05 묶음 C(정리 끝 · 도장 순간) + 작은 정리 L — 계약 변경 요약 · 사전 점검 회차 41(pc-197 ~ pc-207) 반영 (structure-builder · 근거 `design/qa/2026-12-05/_data/findings.json` · `design/05-review/review.json` qd-06 · 사용자 결정 2026-12-06)

바꾼 파일: `design/02-structure/screens.json` · `design/02-structure/flows.md`. 이미 정한 testid · 상태 id · 겹침 화면 id 는 지우지 않았다. 예외: scan 카드의 `visit-stamp` 는 없어졌고(대표 도장 하나 · 카드는 글자 「n번째」), 옛 `found-thumbs` · `thumb-more` 는 `found-list` 로 대체된다(구현이 지운다). 설정에 더했던 `scan-all-row` · settings.default 의 `app-soon-scan-all` 은 되돌렸고 scan.default 의 `scan-all-button` · `app-soon-scan-all` 이 원래대로 선다. map.scattered 의 `all-places-shown`(popover) 은 지우고 새 상태 map.all-shown 으로 푼다(주소 `?state=all-shown`). viewport 는 전부 그대로(mobile · mobile-min).

## F1-d · 정리가 끝나 찾은 방문을 보고 열기 · 대표 도장이 찍힘 (prd: SCR-02 사진첩 스캔 · QA 2026-12-05 U-04 · M-02 · M-03 · usability:변화제시성 · law:피크엔드 법칙 · law:도허티 임계)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | scan | default | 사진 고르기(`start-photo-pick`, 화면 맨 아래 주 버튼) | scan |
| 2 | scan | loading | 찾은 방문 수가 올라가는 것을 보며 기다린다(숫자는 여기서만 센다 — pc-198) | scan |
| 3 | scan | done | 숫자는 loading 이 센 값 그대로 이어져 고정 · 카드가 위에서 차례로 올라온 뒤 다시 간 기록이 있으면 위쪽 그림의 대표 도장이 「쿵」 한 번 찍히고 「다시 간 식당 n곳」이 함께 보인다. 카드를 누른다(`open-found-visit`) | visit-detail |
| 4 | visit-detail | default | 방문을 본다(그 방문이 n번째 2 이상이고 처음 보는 것이면 이름 옆 도장이 한 번 찍힌다 — 상세 기준 아래). 뒤로(<) | scan |
| 5 | scan | done | 같은 결과가 최종 모양으로 돌아온다(펼침 · 스크롤 유지 · 올라옴 · 도장 · 세기 재생 없음 — pc-200). 상세에서 지우거나 식당을 정한 방문은 카드에 지금 기록대로 반영된다(pc-201). 「기록함 보기」(`go-home`) | home |
| 3-a | scan | done | 「11건 모두 보기」(`show-all-found`) — 화면을 옮기지 않고 목록이 끝까지 펼쳐진다. 「모두 보기」 줄은 사라지고 접기는 없다(pc-204) | scan |
| 3-b | scan | done-expanded | 펼친 목록에서 카드를 누르거나 「기록함 보기」 | visit-detail |
| 3-c | scan | done-one | 찾은 방문 1건 — 카드 1줄 · 「모두 보기」 없음 · 도장 점 없는 그림 · 숫자는 loading 이 센 1 그대로 | visit-detail |
| 3-d | scan | done-no-revisit | 방문 3건 · 다시 간 기록 0건 — 도장 없음 · 「다시 간 식당」 줄 없음 · 「모두 보기」 없음 | visit-detail |
| 3-e | scan | done-first-saved | 첫 기록 안내(`first-save-note`) + 카드 3건 · 다시 간 0건 · 첫 기록 도장(합계 1) | visit-detail |
| 3-f | scan | done-first-saved-revisit | 첫 기록 안내 + 카드 3건 중 같은 식당 2건 · 대표 도장 1 + 「다시 간 식당 1곳」 · 첫 기록 도장은 두지 않는다(합계 1) | visit-detail |
- 카드 순서: 최근 날짜 순. 5건 이하 모두 보임, 6건 이상은 4줄 + 모두 보기. 카드 = 날짜 + 식당 이름 + 작은 사진 + (다시 간 기록이면) 먹 글자 「n번째」. 식당을 못 정한 방문 카드는 식당 이름 자리에 「식당 미정」(말은 ux-writer)이고 누르면 식당 빈 방문 상세(unmatched)에서 식당을 정할 수 있다 — 그래서 「식당 미정 n건」 줄의 말도 「기록함에서만」이 아닌 카드에서도 · 기록함에서도 정할 수 있다는 뜻이다(pc-204 · ux-writer).
- 「모두 보기」 행선지 결정: **같은 화면 안 펼침**(기록함 필터 · 별도 목록은 만들지 않음). 이유: 새 화면 · 새 필터 상태 없이 피크엔드 순간을 한 화면에서 끝내고, 상세에서 뒤로 오면 결과가 그대로여서 길을 잃지 않는다. 사용자 확인 요청 ①.
- **숫자 세기 한 곳(pc-198)**: 세는 곳은 loading 하나. done 은 다시 세지 않고 loading 의 마지막 값을 최종 값으로 고정한다. 주소 · 복원 · 새로고침으로 결과를 바로 연 경우도 세기 없이 최종 값. 「0 → n」 서술은 없앴다(done-one 포함).
- **첫 화면(pc-203)**: 360×800 첫 화면에 그림(대표 도장) · 결과 제목 · 「다시 간 식당」 줄 · 카드 2줄 이상(done-first-saved 계열은 안내 줄 포함 1줄 이상) · 하단 주 버튼이 든다. 안 들면 그림을 줄인다(값은 rules · measure). done-read-partial 은 예외다(F28 「done-read-partial 의 첫 화면」 · pc-269).
- **결과 유지 · 반영(pc-200 · pc-201)**: 유지하는 것은 「이번 정리로 생긴 방문 id 목록 + 펼침 여부」(탭 세션 저장소)이고 카드 내용 · 제목 숫자 · 「n건 모두 보기」 · 「식당 미정 n건」 · 「n번째」 · 「다시 간 식당 n곳」은 지금 기록에서 다시 읽는다. 지운 방문은 카드에서 빠지고 숫자는 지금 남은 수로 줄어 보이는 카드 수와 같다(거짓 숫자 없음) — 지운 카드를 눌러 「없는 방문」으로 가는 일이 없다. 식당을 정하면 카드 이름 · 미정 줄이 바로 바뀐다. 바뀐 카드 · 줄은 연출하지 않는다. 모두 지워졌거나 저장소가 비면 기록함으로 replace(Q-045 이력 규칙). 대표 도장은 이미 찍힌 뒤라 숫자만 지금 값으로 바뀌고 다시 찍지 않는다.

## F1-f · 사진 자동 정리의 식당 배정 — 실제 기록 모드 (사용자 결정 2026-12-22 · 실기기 시험 결함 · usability:정확성 · usability:오류회복성)
실제 기록 모드의 자동 정리(scan · 「사진 고르기 → 자동 정리」)는 **데모 식당을 무작위로 붙이지 않는다.** 방문마다 이렇게 정한다.
- 사진에 위치(EXIF GPS)가 있다 → 실제 장소 검색(F2 와 같은 검색)의 후보 중 **가장 가까운 한 곳**을 붙인다. 단 **확실할 때만**이다 — 가장 가까운 후보가 기준 거리보다 멀거나, 후보가 여럿이 비슷하게 가까워 하나를 고를 수 없으면 붙이지 않는다. 기준 거리 값 · 「비슷하다」의 기준은 구현이 정하고 사용자에게 확인한다(예: 가장 가까운 곳이 약 100m 안이고 다음 후보와 거리 차가 뚜렷할 때).
- 확실하지 않거나 장소 조회가 실패하거나 · 사진에 위치가 없다 → **식당 빈 방문**(placeId 비움)으로 만든다. 「위치 없음」 표시는 **사진에 위치가 없을 때만** 남긴다(조회 실패 · 후보가 확실하지 않은 방문은 위치 있는 방문이다). 거짓 식당을 붙이지 않는다.
- 식당 빈 방문은 기존 흐름을 그대로 쓴다 — scan.done 의 「식당 미정 n건」 줄 · 카드 「식당 미정」 · 기록함의 식당 미정 띠 · 방문 상세 unmatched 의 「식당 정하기」(F5-c · F5-d). 새 행동 · 새 겹침 없음. 방문이 모두 식당 빈 방문이면 scan.done-all-unmatched 로 보인다(주 행동 `go-home` 그대로). 단 「모든 방문에 위치 없음 · 위치 읽기 권한 안내 없음」인 모양만 scan.done-location-missing 이다(F29). 결과 설명 줄은 둘이 같은 `unmatched-explain` 이다. 겹치면 읽지 못한 사진(done-read-partial)이 먼저, 권한 안내(done-all-unmatched · `unmatched-explain-location-off`)가 그 다음이다. 안내를 세우는 기준은 상태 이름이 아니라 F29-a 의 조건이다.
- 데모 · 캡처(fixture · `?demo=1` · `?state=`) 모드는 지금처럼 가짜 식당을 붙인다. 이 규칙은 실제 기록 모드에만 적용된다.
- 사용자 확인 필요: 기준 거리 값 · 비슷한 후보의 판정 기준.

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | scan | done-all-unmatched | 위치는 있는데 확실하지 않거나 조회가 실패해(또는 권한 안내가 서는 묶음) 모두 식당 미정으로 저장된 결과를 읽고 카드 · 「식당 미정 3건」 줄로 식당을 정하러 가거나 주 버튼으로 기록함에 간다 | visit-detail |
| 2 | visit-detail | unmatched-first-saved | (로그인 전 첫 기록이면 안내 줄과 함께, 아니면 unmatched) 「식당 정하기」를 누른다 | register-confirm |


## F1-e · 도장이 처음 보이는 방문 상세 (prd: SCR-04 등록 확인 · SCR-05 방문 상세 · QA 2026-12-05 M-02 · law:피크엔드 법칙 · usability:예측가능성)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | register-confirm | default | 후보를 확인하고 저장한다 | visit-detail |
| 2 | visit-detail | default | 이름 옆 도장 `visit-stamp` 이 그 식당 n번째(2 이상)일 때 처음 보이는 순간 한 번 찍힌다. 「기록함으로」(`go-home-done`) | home |
- 새 상태 · 겹침 없음(전환 연출). 첫 방문(n=1)이거나 이미 한 번 찍은 방문이면 연출이 없다.

## 도장 「쿵」 1회 기준 · 표시의 수명 · 번호 (M-02 · pc-197 · pc-199 · pc-205 · 의도만 — 시간 · 이징 · 크기는 design-rules 6장)
- **정리 끝 화면의 도장은 대표 하나(pc-197 · 사용자 결정)**: 자리는 위쪽 결과 그림(`scan-done-book-stamped`)의 기존 도장 자리 · 「다시 간 식당 n곳」(이번 정리의 새 방문 중 n 2 이상인 방문이 속한 식당 수)을 함께 보인다. 카드에는 도장 없이 글자 「n번째」. 도장 합계는 화면당 1(design-rules 4 · 7절 안). 다시 간 기록이 0이면 그림은 도장 점 없는 정지 그림이고 연출이 없다. done-first-saved 에서 대표 도장이 서면 「첫 기록」 도장은 두지 않고(안내 글만) 대표가 없으면 「첫 기록」 도장이 합계 1이다.
- **대표 도장 1회(pc-199)**: 정리 1회당 1회. 정리 단위 「대표 도장 아직 안 찍음」 표시를 정리가 끝날 때 한 개 두고(다시 간 식당 1곳 이상일 때만) 대표 도장이 처음 보이는 순간 쿵 한 번 하고 지운다. 카드를 보든 안 보든 · 「모두 보기」를 펴든 안 펴든 이 한 개만이 기준이라 「보지 못한 카드에 표시가 남는」 일이 없다.
- **방문 상세의 쿵(사용자 결정 위임 → 판단)**: 방문 단위 표시(그 방문의 n번째가 2 이상일 때 생성)가 남아 있으면 상세에서 이름 옆 도장이 처음 보이는 순간 한 번 찍고 표시를 지운다. 대표 도장이 이미 찍혔어도 정리 끝 카드에서 연 상세는 그 방문이 처음 보이는 것이라 한 번 찍는다 — 대표는 「이 정리」 · 상세 도장은 「이 방문」이라 뜻이 다르고 상세의 화면 도장은 1개라 겹치지 않는다. 한 장 저장 뒤 상세도 같은 규칙이다. 일관된 한 문장: 도장은 「그 도장이 처음 보이는 순간」에 한 번 찍힌다(대표 도장 = 결과 화면에서 · 방문 도장 = 상세에서).
- **표시의 수명**: 표시는 둘 다 탭 세션 저장소에 두어 며칠 뒤 엉뚱한 자리에서 찍히지 않는다. 결과 화면을 떠나 기록함에 도착하거나 결과가 사라지면 그 정리의 남은 표시(화면에 보였으나 연출하지 않은 것 포함)를 모두 지운다. 기록함 행 · 알림 · 주소 직접 열기처럼 정리 · 한 장 저장 길이 아닌 곳에서 연 방문 상세는 연출하지 않고 찍힌 모양이다. 같은 방문을 다시 열어도 · 뒤로 와도 · 새로고침해도 반복하지 않는다.
- **번호(pc-205)**: n 은 홈 · 방문 상세와 같은 값 — 방문 날짜순으로 그때그때 센다(저장해 둔 번호가 아니다). 지난 사진 정리로 이미 있던 방문의 번호가 한 칸 밀릴 수 있고 그대로 보인다(알림 문구 없음 · 밀린 기존 방문은 표시 대상 아님 · 연출 없음). 표시 · 「n번째」 · 「다시 간 식당 n곳」은 이번 정리의 번호 계산이 끝난 뒤 n 2 이상인 새 방문에만 둔다.
- 동작 줄이기: 쿵 · 올라옴 없이 최종 모양을 바로 보이고 표시도 지운다. 화면 읽기: 숫자는 최종 값만 읽힌다(세는 동안 읽지 않음). 연출 중 눌림 · 이동을 막지 않고 소리 · 진동은 없다. 순서(정리 끝): 카드 올라옴 → 대표 도장 쿵 → (토스트가 뜨면 6-11 ⑥ 대로 쿵 뒤).

## 새 상태 · 주소 · msw 시나리오 (prototype-builder)
| 화면.상태 | 주소 | msw 시나리오 | 주 행동 |
|---|---|---|---|
| scan.default (되돌림) | `?state=default` | 단계 목록 아래 보조 줄 `scan-all-button`(준비중) 있음 · 주 버튼 맨 아래 · 겹침 `app-soon-scan-all`(click `scan-all-button` → `app-soon-dialog`) | single `start-photo-pick` |
| scan.done (바뀜) | `?state=done` | 방문 11건 · 다시 간 식당 2곳 이상(그 식당 n번째 ≥2) · 식당 미정 1건 이상 · 사진 없는 방문 1건 포함 · 대표 도장 표시 켜짐 · 숫자는 세기 없이 최종 값 | single `go-home` |
| scan.done-first-saved (바뀜) | `?state=done-first-saved` | 방문 3건 · 다시 간 0건 · 로그인 전 첫 기록 · 첫 기록 도장 | single `go-home` |
| scan.done-first-saved-revisit (새) | `?state=done-first-saved-revisit` | 방문 3건 중 같은 식당 2건(다시 간 1곳) · 로그인 전 첫 기록 · 대표 도장 1 · 첫 기록 도장 없음 — 도장이 가장 많이 설 수 있는 경우로 합계 1 확인 | single `go-home` |
| scan.done-one (새) | `?state=done-one` | 방문 1건 · 첫 방문 · 식당 정해짐 | single `go-home` |
| scan.done-no-revisit (새) | `?state=done-no-revisit` | 방문 3건 · 모두 그 식당의 첫 방문 | single `go-home` |
| scan.done-all-unmatched (새) | `?state=done-all-unmatched` | 실제 기록 모드에서 사진 위치가 없거나 가장 가까운 후보를 믿기 어려워 **방문 3건이 모두 식당 빈 방문**인 결과 · 카드 이름 자리는 모두 「식당 미정」 · 「식당 미정 3건」 사실 한 줄 · 다시 간 0건(대표 도장 · 「다시 간 식당」 줄 없음) | single `go-home` |
| scan.done-expanded (새) | `?state=done-expanded` | done 과 같은 11건 · 펼친 뒤 모양 · 연출 없이 최종 모양 | single `go-home` |
| settings.default (바뀜) | `?state=default` | `scan-all-row` 없음 · 겹침 4종의 「자세히」 펼침(`*-detail`) 추가분은 유지 | none |
| map.scattered (바뀜) | `?state=scattered` | 겹침 없음 · 「모든 식당 보기」 보임 | collection `open-pin` |
| map.all-shown (새) | `?state=all-shown` | scattered 와 같은 식당 · 지도 범위가 모든 핀이 보이게 맞춰진 뒤 모양 · `show-all-places` 없음 | collection `open-pin` |
- 「아직 안 찍음」 표시는 탭 세션 저장소에 두고 시나리오가 켠 값으로 시작한다(done 은 대표 · 다시 간 방문 모두 켜짐). 캡처 · 측정은 연출이 끝난 모양을 찍고 동작 줄이기 값에서 같은 최종 모양인지도 본다. 새 상태 · 바뀐 상태는 `design/04-build/routes.json` 에 등록한다.
- 새 겹침 조작(전부 `data-testid`): settings 4상태의 `*-detail`(click 삭제 버튼 → click `delete-detail-toggle` → `delete-detail`). scan.default `app-soon-scan-all`(click `scan-all-button` → `app-soon-dialog`)은 원래대로다. settings 의 `scan-all-row` · `app-soon-scan-all` 은 되돌려 없앴고 map 의 `all-places-shown`(overlay)도 없앴다.

## 사전 점검 회차 41 반영 표
| id | 처리 |
|---|---|
| pc-197 | 대표 도장 하나(위 그림 자리) + 「다시 간 식당 n곳」 · 카드는 글자 「n번째」 · 합계 1 · 0건이면 연출 없음 · 방문 상세 쿵 기준 판단 · 최대 경우 상태 `done-first-saved-revisit` 추가 |
| pc-198 | 세기는 loading 한 곳 · done 은 이어서 고정 · 「0 → n」 삭제 |
| pc-199 | 정리 단위 1회 표시 + 방문 단위 표시(상세용) · 탭 세션 저장 · 결과를 떠나면 모두 지움 · 다른 길 상세는 연출 없음 |
| pc-200 | 펼침 · 스크롤 유지 · 재생 없음 · 새로고침은 세션 저장소로 복원 · 비면 기록함 replace(Q-045 에 한 줄) |
| pc-201 | 카드를 지금 기록에서 다시 읽음 · 지운 카드 없음 · 숫자 줄어듦 · 식당 정하면 바로 반영 |
| pc-202 | 사용자 결정 — scan.default 보조 줄 유지 · 주 버튼 맨 아래 · settings 추가분 되돌림 |
| pc-203 | 대표 도장이 그림 자리라 겹침 해소 · 360×800 첫 화면 안에 드는 기준 추가 |
| pc-204 | 펼치면 「모두 보기」 사라짐 · 접기 없음 · 「식당 미정 n건」 줄 말을 카드 경로에 맞게 ux-writer 에 넘김 |
| pc-205 | n 은 날짜순 그때그때 센 값 · 밀림 허용 · 표시는 번호 계산 뒤 새 방문의 n 2 이상만 |
| pc-206 | map `all-shown` 상태로 풀고 overlay 삭제(popover 표기 없음) |
| pc-207 | 썸네일 띠 · 준비중 표 · settings purpose · 「알림 줄 옆/바로 아래」 문장을 위 결정으로 고침(준비중 표 두 곳은 scan.default 가 앱 기준 자리로 돌아와 맞다) |

## 다음 담당에게 넘김 (작은 정리 L · 묶음 C — 구조 몫 밖)
| id | 내용 | 다음 담당 |
|---|---|---|
| qd-01 | search.empty 마지막 줄 360 폭에서 화면 아래를 23 넘음 — 안내 묶음 위 여백 · 그림↔제목 줄이기, 또는 25-9 ⓘ 예외 한 줄 | rules-builder |
| qd-02 | map.loading 흐린 핀 ③ 이 도는 표시와 겹침 — 25-5 에 「도는 표시 상자와 겹침 0」 + ③ 자리 이동 | rules-builder |
| qd-03 | 삭제 확인 창 3종(signed-in · kept · erase-deleted) 결과 한 줄이 360 에서 세 줄 — 한 줄로 줄이기 | ux-writer |
| qd-04 | 「자세히」 펼침이 요약 문장을 되풀이 — 요약에 없는 것만(방문 · 사진 수 등) 둔다(4창 공통) | ux-writer |
| qd-05 | 검색 칸 지우기 ✕ 읽기 이름이 다른 화면 키를 빌림 — 공통 키 `common.clear-query` 신설 + 연결 | ux-writer(키) · prototype-builder(연결) |
| pc-197 | 규칙: 도장 합계 1 로 4 · 7절 · 14-2 5행(도장 점 없는 그림 변형 · 도장 점 = 대표 도장) · 19행(대표가 있으면 첫 기록 도장 없음) · 6장 쿵 순서(올라옴 끝 뒤 · 토스트는 쿵 뒤) · 카드 글자 「n번째」 · 「다시 간 식당」 줄 모양 · 첫 화면 크기(pc-203) | rules-builder |
| pc-197 · 204 | 말: 「다시 간 식당 n곳」 · 카드 「n번째」 · 「식당 미정 n건」 줄을 카드 · 기록함 두 경로로 | ux-writer |
| pc-198 ~ 201 | 코드: 센 값 이어서 고정 · 탭 세션 저장소(방문 id 목록 · 펼침 · 표시) · 복원 · replace · 카드를 지금 기록에서 다시 읽기 | prototype-builder |
- 묶음 C 의 다음 담당: rules-builder(카드 줄 모양 · 대표 도장 · 올라옴 시간 값 · 주 버튼 맨 아래 자리 · scan.default 보조 줄 자리) → ux-writer → prototype-builder.

## 사용자 확인 요청 (묶음 C)
- ① **「n건 모두 보기」 행선지**: 같은 화면 안 펼침으로 정했다. 기록함 필터(방금 정리한 것만) 쪽을 원하면 기록함에 새 필터 상태 · 주소가 더 필요하고 G3 규칙도 건드릴 수 있다.
- ② **(결정됨 2026-12-06)** 사진첩 전체 자동 정리 줄은 scan.default 보조 줄로 남긴다. 설정에는 두지 않는다.
- ③ **다시 간 기록의 기준**: 「그 식당의 n번째, n 2 이상」으로 읽었다(홈 · 방문 상세 도장과 같은 값, 날짜순). 다른 기준(예: 30일 안 재방문)이면 알려 달라.
- ④ **방문 상세의 쿵**: 대표 도장이 이미 찍혔어도 카드에서 연 상세에서 그 방문의 도장이 처음 보이면 한 번 찍는다고 판단했다. 상세에서는 찍지 않기를 원하면 알려 달라.


# QA 2026-12-05 묶음 B(홈 정리 · U-01 · U-02 · U-03 · F-03) + qc-20 — 계약 변경 요약 (structure-builder · 근거 `design/qa/2026-12-05/02-UX플로우/README.md` U-01 · U-02 · U-03 · `01-기능작동/README.md` F-03 · 사용자 결정 2026-12-06)

> **회차 43 사전 점검 반영(2026-12-06 · pc-210 ~ pc-218 · 사용자 결정):** 한 번 닫으면 끝나는 띠(계정 지워짐 · 처리방침 변경 · 로그아웃 안내)는 아직 닫기 전이면 닫기 없는 식당 미정 띠 **위**에 선다 · 첫 카드 위치 기준 40% · 홈에 새 상태 `kept-only`(근처만 흐림) 추가 · 「열기」 정의 · 근거 태그 정리. 아래 표 · 문장 가운데 이 줄과 다른 것은 이 줄이 이긴다.

바꾼 파일: `design/02-structure/screens.json`(home 목적 앞머리 블록 · home 새 상태 셋(`band-stack-needs` · `band-stack-policy` · `kept-only`) · home.empty 겹침 하나 · home.kept-only 겹침 하나 · settings.signed-in-delete-failed 겹침 둘) · `design/02-structure/flows.md`. 이미 정한 testid · 상태 id 는 바꾸지 않고 추가만 했다(`nearby-entry` 는 자리만 옮김). viewport 는 그대로 `["mobile","mobile-min"]`. 홈 목적 문장 안의 옛 겹침 · 접기 문장(pc-79 띠 접기 · pc-137 · pc-138 의 띠 접는 순서 · 360 조합 캡처 `before-effective-stack` · `before-effective-no-fold`)은 이 블록으로 **대체**된다(옛 문장은 지우지 않고 앞머리 블록이 이긴다고 적었다).

## 결정 목록
| id | 결정 | 근거 |
|---|---|---|
| U-01 | 홈 위 띠 칸은 한 번에 **하나만**. 우선순위(2026-12-06 개정) ① 저장 불가 안내 ② 계정 지워짐 ③ 처리방침 변경 ④ 로그아웃 안내 ⑤ 식당 미정 ⑥ 올리지 못한 기록 ⑦ 로그인 권유 — ②~④ 는 한 번 닫으면 끝나는 띠라 닫기 전에만 식당 미정 위에 선다 | law:힉스의 법칙 · law:선택적 주의 · pyramid-2 |
| U-01 | 「근처에서 가본 곳」은 띠에서 빼서 머리 버튼 줄로 | law:힉스의 법칙 · usability:행동유도성 |
| U-02 | 머리 버튼 강화(하단 탭 없음 — 사용자 결정). 윗줄 로고 + 설정(아이콘만), 아랫줄 `head-button-row` = 미식 지도 · 검색 · 근처에서 가본 곳(아이콘 + 글자) | usability:행동유도성 · usability:학습성 · law:피츠의 법칙 |
| F-03 | 식당 미정 띠 전체가 버튼. 1건이면 그 방문으로 바로, 여러 건이면 「식당 미정」 보기로. 목록 꼬리표는 유지, 식당 미정 보기 안에서는 띠를 세우지 않는다 | usability:일반화 가능성 · law:피츠의 법칙 |
| U-03 | 하단 주 버튼은 이미 「기록 남기기」. 계약의 「올리기 시트」 · 「올리기 단추」 · 「사진 올리기」를 정리(`start-photo-pick` 은 「사진 고르기」). 「지금 올리기」(서버로 보냄 · `sync-now`)는 다른 뜻이라 그대로 | writing:원칙2 |
| qc-20 | settings.signed-in-delete-failed 겹침에 `delete-all-confirm-signed-in` · `delete-all-confirm-signed-in-detail` 추가(signed-in 과 같은 열기 단계) | usability:오류회복성 |

## 띠 우선순위와 이유 (U-01 · 2026-12-06 개정 — pc-210 · pc-211)
규칙 한 줄: **한 번 닫거나 눌러 응답하면 끝나는 띠는 아직 응답 전이면 닫기 없는 식당 미정 띠보다 위에 선다.** 응답하면(닫기 · 「보기」 · 눌러 이동) 다음에 홈에 들어올 때 식당 미정 띠가 돌아온다. 띠는 여전히 한 번에 하나다. 가장 급한 저장 불가(error)는 계속 맨 위다.

| 순위 | 띠 | 이유 | 닫기 · 밀려난 뒤 |
|---|---|---|---|
| ① | 저장 불가 안내(home.error) | 지금 기록이 사라질 수 있고 창을 닫기 전에만 고칠 수 있는 가장 급한 일. 이 상태는 칸을 혼자 쓴다(식당 미정 띠도 서지 않는다 — 저장이 안 되니 식당을 정해도 남지 않는다) | 닫기 없음 · 저장이 되면 사라짐 |
| ② | 계정 지워짐(`account-deleted-band`) | 기록이 사라진 것처럼 보이는 순간에 이유를 말하는 한 줄(혼동 방지 1 · pc-86 · pc-94) — 홈 안에 다른 자리가 없다. 한 번 응답하면 끝나므로 식당 미정 위에 서도 손해는 탭 한 번 | 닫기 · 누르면 다시 안 뜸 · **한 번 닫으면 끝** |
| ③ | 처리방침 · 약관 변경(`policy-notice-band`) | 기간이 정해진 약속(pc-142: 7일은 띠가 선 날부터 센다)이라 가려지면 알림 기간이 0일이 된다. 이제 식당 미정이 남아 있어도 첫날부터 선다 | 닫기 · 「보기」 = 그 건을 읽음 · **한 번 닫으면 끝** |
| ④ | 로그아웃 안내 한 줄(`logged-out-band`) | 직후 안내. 로그아웃 직후 목록이 달라 보이는 이유를 홈에서 들려준다 | 닫기 · 옛 규칙 그대로 · **한 번 닫으면 끝** |
| ⑤ | 식당 미정(`needs-check-bundle`) | 사용자 결정(내 기록을 바로잡는 일이 이 화면의 과업에 가깝다). 닫기가 없어 ②~④ 가 응답 전일 때만 뒤로 간다 | 닫기 없음 · 0건이면 사라짐 · ②~④ 에 응답하면 다음 들어올 때 돌아옴 |
| ⑥ | 올리지 못한 기록(`upload-late-band`) | 로그인 중 24시간 넘게 못 올림 — 데이터 안전이지만 급하지 않다. 올리면 사라지고 새로 하루 넘긴 기록이 생기면 다시 서는 반복 안내라 「한 번 닫으면 끝」에 넣지 않았다(판단) | 닫기 · 올리면 사라짐 |
| ⑦ | 로그인 권유(`login-nudge-banner`) | 가장 약함(사용자 결정 맨 아래). 한 번 응답하면 끝나는 띠이지만 식당 미정 위로 올리면 권유가 정리를 막으므로 아래에 둔다(판단) | 닫기 · 누르면 다시 안 뜸 |

- **옛 번호 → 새 번호**: 옛 ② 식당 미정 → ⑤ · 옛 ③ 계정 지워짐 → ② · 옛 ④ 처리방침 → ③ · 옛 ⑥ 로그아웃 → ④ · ⑤ · ⑦ 그대로. 이 문서 · screens.json 에 남은 옛 번호는 새 번호로 읽는다.
- ②~④ 가 함께 해당하면 한 번에 하나씩 이 순서로 서고, 하나에 응답할 때마다 다음에 홈에 들어올 때 다음 띠가 선다. 여러 개가 연달아 서는 것은 드물다(②와 ④ 는 한 사람에게 함께 생기지 않는다).
- **처리방침 7일**: pc-142 의 「띠가 선 날부터 7일」은 이제 식당 미정에 가려지지 않아 기간 첫날부터 그 사람에게도 흐른다. 띠가 서지 않는 곳은 home.error 뿐이다(그 사람은 설정 보조 문구 · 처리방침 「바뀌는 점」이 안내 자리).
- **밀려난 띠**: 닫은 것으로 세지 않고(「봤다」 표시는 닫거나 누를 때만 남는다) 기간이 있는 띠의 시계는 그대로 흐른다.
- **「들어올 때」의 뜻 · 정하는 때 · 숫자(pc-213)**: 「열기」라는 말은 쓰지 않는다. 「홈에 들어올 때」 = 새로고침 · 앱을 다시 열어 홈이 처음 그려질 때, 또는 다른 화면(방문 상세 · 설정 · 지도 · 검색 · 식당 정하기 등)에 갔다 홈으로 돌아올 때다(같은 홈 위 시트 · 다이얼로그를 열고 닫는 것은 들어옴이 아니다). 띠의 **종류**는 목록(또는 빈 화면)이 처음 그려질 때 정하고 그 화면을 떠날 때까지 바꾸지 않는다(그래서 ✕ 로 닫으면 그 들어옴에는 칸이 비고, loading 중에는 정하지 않아 칸이 데이터 전에 비는 일이 없다). 다음 띠는 다음 들어올 때 선다. 띠 안 **숫자 · 대상은 데이터를 따른다** — 다른 기기 기록이 들어와 식당 미정 수가 바뀌면 띠 · 꼬리표 · 보기 장수가 함께 바뀌고(pc-162), 보는 중 0건이 되면 띠가 사라져 칸이 비며, 누르면 가는 곳은 누른 때의 건수를 따른다. 처리방침 pc-140 의 「그 열기」 문장도 이 뜻으로 맞췄다(screens.json home purpose).
- **설정에 남는 자리(이미 있음 · 새로 만들 것 없음)**: 처리방침 변경 → settings.policy-notice(보조 문구) · policy-document 「바뀌는 점」 / 올리지 못한 기록 → settings.signed-in-sync-pending / 계정 지워짐 → settings.account-deleted / 로그인 권유 · 로그아웃 안내 → 설정의 계정 줄. 식당 미정은 카드 꼬리표가 남는다.
- 접기(옛 pc-79 · pc-138)는 띠가 하나라 필요 없다. 빈 기록함 계열의 접기(빈 상태 그림 → 입력 안내 한 줄 `empty-inputs-line` 순)는 그대로다. 빈 계열의 이유 줄(`empty-kept-note` · `logged-out-faint-note`)은 띠가 아니라 빈 화면 본문의 일부로 둔다.
- 예시 모드(`?demo=1`): 예시 띠(앱 공통)는 칸 밖이고 식당 미정 띠만 함께 설 수 있다(사용성 테스트에서 식당 정하기를 해 볼 수 있게).
- 회귀 주의 — 기존 픽스처: 이제 login-nudge · upload-late 픽스처만 식당 미정 0건이어야 그 띠가 보인다(⑤ 가 ⑥ ⑦ 을 가린다). policy-notice · account-deleted · logged-out-list 는 식당 미정이 있어도 그 띠가 식당 미정 위에 선다(필요하면 식당 미정 1건을 넣은 변형으로 이 규칙을 확인한다 — band-stack-needs).

## 머리 구성 · 360 폭 결정 (U-02)
- **자리**: 고정 머리 = 윗줄(로고 · 설정 아이콘) + 아랫줄 `head-button-row`(지도 · 검색 · 근처). 한 줄에 4버튼 + 로고는 360 폭(안쪽 328)에 안 든다 — 글자 13px 로 지도 ≈ 100 · 검색 ≈ 70 · 근처 ≈ 142 · 설정 ≈ 70 에 로고 ≈ 100 이라 합이 480 가까이다. 그래서 **설정은 아이콘만 윗줄 오른쪽에 두고**(기어 아이콘은 관습이 있고 자주 쓰지 않는다 · 읽기 이름 「설정」), 자주 쓰는 셋을 아랫줄에 글자와 함께 둔다. 근처를 다른 자리로 옮기는 안은 택하지 않았다(U-01 이 이미 띠에서 뺐고 둘 곳이 머리뿐이다).
- **넘칠 때(원칙)**: 아랫줄 셋은 한 줄 · 줄바꿈 없음 · 가로 스크롤 없음. 합이 328 에 안 들면 ux-writer 가 근처 글자를 줄인다(줄인 말 후보는 「근처」 하나 — 「가까운 곳」은 「가본」이 빠져 주변 식당 찾기로 읽히므로 쓰지 않는다(pc-217). 넘치지 않으면 줄이지 않는다. 화면 이름 「근처에서 가본 곳」은 그대로). 글자를 줄이는 대신 13px 아래로 내리지 않는다.
- **순서**: 미식 지도 · 검색 · 근처 — 지도 · 검색은 목록 밖 탐색 입구이고, 근처는 위치를 쓰는 입구라 뒤에 둔다. 설정은 가장 오른쪽 위(옛 위치와 같은 오른쪽 끝).
- **고정 여부**: 두 줄 모두 고정(옛 「항상 고정」 유지). 머리 높이 예산은 아래 「측정 기준」의 첫 카드 40% 선에서 거꾸로 정해 rules 에 요구로 넘긴다. 아랫줄을 스크롤하면 숨기는 안은 첫 화면(스크롤 0)에 효과가 없어 이 기준을 지키는 수단으로 쓰지 않는다(스크롤 중 읽는 면적을 위한 별도 대안으로만 rules 가 판단).
- **흐린 버튼(pc-214)** — 세 버튼은 늘 같은 자리에 두고, 흐리게 보이는 곳은 상태 id · 픽스처 이름으로 정한다(발견이 목적 — 지도 · 검색이 있는지 알 수 있게, QA 지적).
  - (가) **셋 다 흐림**: 기록이 없는 상태 `empty` · `policy-notice-empty` · `logged-out`(큰 안내 · 픽스처 `logged-out-faint`) · 픽스처 `account-deleted-empty` · `signed-in-empty-kept`. **`logged-out-list` 는 목록이 보이므로 이 목록에서 빠진다** — 지도 · 검색은 평소대로 열리고 근처만 pc-170 조건을 따른다. 누를 수 있다: `aria-disabled`(포커스는 간다) · 이동 없이 이유 토스트 `empty-feature-toast`(「기록을 남기면 쓸 수 있어요」 취지)만 뜬다(캡처: home.empty 겹침, `map-button`). 빈 지도 · 빈 검색으로 보내지 않는 이유: 쓸모 없는 화면을 한 번 더 거치게 하지 않고(law:도허티 임계) 갈 곳이 없는 이유를 그 자리에서 말한다.
  - (나) **근처만 흐림**: 목록은 있지만 식당이 정해진 방문도 식당 미정 방문도 없는 때(pc-170 불충족 · 「식당 없이 둔 방문」만 · **새 상태 `kept-only`**). 지도 · 검색은 평소대로 열린다. 기록이 이미 있으므로 (가)의 토스트 말은 사실과 다르다 → 따로 이유 토스트 `nearby-faint-toast`(「식당이 정해진 방문이 생기면 쓸 수 있어요」 취지 · 말은 ux-writer). 캡처: home.kept-only 겹침, `nearby-entry` 를 누른다(독촉하지 않는다 — 흐린 것은 안내일 뿐 할 일이 아니다).
  - **접근성 세 조건(둘 다 공통)**: ① 토스트는 화면 읽기 프로그램이 읽는 정중한 알림 영역(`role="status"` · aria-live polite)에 띄운다 ② Tab 으로 닿고 Enter · Space 로도 마우스와 같은 토스트가 뜬다 ③ 흐려도 아이콘 · 글자 이름이 읽혀야 한다(발견이 목적이라 「글자를 못 읽을 만큼」 흐리게 하지 않는다 — 대비 값은 rules 가 정하고 measure 로 잰다, 기준안 3:1 이상). 모양 · 값은 rules 몫.
- **loading**: 같은 높이 자리만 잡고 평소 모양. error: 목록이 보이므로 평소와 같다(저장 불가 안내는 띠 칸).
- **측정 기준(U-01 목표 · 2026-12-06 사용자 결정으로 조임 — pc-212)**: 맨 위 스크롤 0 · 머리 두 줄이 다 보이는 모습에서 첫 방문 카드(`[data-testid^="visit-"]` 첫 요소)의 윗선이 화면 높이의 **40%** 안(QA 가 문제로 적은 선과 같다). **360×800 에서 y ≤ 320px · 390×844 에서 y ≤ 338px**. 대상 상태: default(식당 미정 1건 띠) · band-stack-needs · band-stack-policy · needs-check · policy-notice · login-nudge · upload-late · logged-out-list · demo-edited · signed-in. 빈 계열은 옛 기준(`start-photo-pick` 이 첫 화면 안) 그대로. 또 머리 버튼 각각 높이 · 너비 ≥ 44px · 글자 ≥ 13px · 한 줄 · 가로 넘침 0 을 measure 로 잰다. 고친 뒤 캡처뿐 아니라 고치기 전 U-01-1 캡처도 같은 measure 로 재어 기준 아래로 내려왔는지를 build-log 에 남긴다.
- **머리 높이 예산(rules 에 넘기는 요구)**: 첫 카드 윗선 y(= 고정 머리 두 줄 + 띠 칸 한 줄 + 제목 · 부제 + 사이 간격) ≤ 320(360×800). 띠가 선 상태가 가장 무거우니 이 합이 기준이다. 못 맞추면 줄이는 순서: ① 제목 아래 부제(`screen-subtitle`)의 높이 · 간격 ② 머리 아랫줄 높이(단 누르는 자리 44px · 글자 13px 아래로는 내리지 않는다) ③ 띠 한 줄 높이 ④ 사이 간격. 순서와 값은 rules 가 정하고 measure 로 확인한다.

## F-03 식당 미정 띠 · 동작표
| 상황 | 띠 | 누르면 |
|---|---|---|
| 식당 미정 1건 | 서는 곳에 선다(전체가 버튼 · 화살표 · 닫기 없음) | 그 방문의 식당 정하기(register-confirm) 바로 |
| 2건 이상 | 같은 띠(건수 포함) | 「식당 미정」 보기(`?view=needs-check`) — 그 카드들만 보이고 카드를 누르면 방문 상세 · 식당 정하기 |
| 식당 미정 보기 안 | 띠 없음 | 제목 · 꼬리표가 알린다 |
| 목록 카드 | 「식당 미정」 꼬리표 유지 | 카드 열기(옛과 같다) |
- 근거: usability:일반화 가능성(같은 일을 알리는 자리는 한 곳 + 꼬리표) · law:피츠의 법칙(밑줄 글자 대신 띠 전체) · usability:예측가능성(1건이면 바로).

## 새 상태 · 겹침 · 주소 (prototype-builder)
| 화면.상태 | 주소 | msw 시나리오(픽스처) | 주 행동 |
|---|---|---|---|
| home.band-stack-needs (새 · 2026-12-06 조정) | `?state=band-stack-needs` | **로그인 중** + 식당 미정 2건 + 처리방침 변경 기간(아직 닫기 전) + 올리지 못한 기록(하루 넘음) → **처리방침 띠 하나만**(식당 미정 · 올리지 못한 기록 위). 실제로 생기는 조합이다(로그인 상태를 둘로 속이지 않는다 — pc-216). 이 띠를 닫으면 다음에 들어올 때 식당 미정 띠가 선다(캡처 상태가 아니라 픽스처 확인) | collection `open-visit` |
| home.band-stack-policy (새 · 조정) | `?state=band-stack-policy` | **게스트 조합**: 로그인한 적 없음 + 로그인 전 기록 3건 이상 + 식당 미정 0건 + 처리방침 변경 기간 + 로그인 권유 조건 충족 → **처리방침 띠 하나만**(권유 위). 로그아웃 안내 쪽 우선순위(④ > ⑤ ⑦)는 로그아웃 직후 조합 하나로 따로 본다(픽스처 `logged-out-list` + 식당 미정 1건 → 로그아웃 안내 띠) | collection `open-visit` |
| home.kept-only (새 · pc-214) | `?state=kept-only` | 「식당 없이 둔 방문」만 있는 목록(식당 정해진 방문 · 식당 미정 0건) → 근처만 흐림. 띠 없음 | collection `open-visit` |
| home.kept-only 겹침 `nearby-faint-toast` (새 toast) | `?state=kept-only` | `nearby-entry` 를 누르면 이유 토스트가 뜬다(`role="status"`) | collection `open-visit` 그대로 |
| home.empty 겹침 `empty-feature-toast` (새 toast) | `?state=empty` | `map-button` 을 누르면 이유 토스트가 뜬다(검색 · 근처도 같음) | single `start-photo-pick` 그대로 |
| settings.signed-in-delete-failed 겹침 둘 | 그대로 | `delete-all-confirm-signed-in` · `delete-all-confirm-signed-in-detail`(signed-in 과 같은 열기: `delete-all-button` →(펼침은 `delete-detail-toggle`)) | none 그대로 |
- 식당 미정 1건 · 여러 건의 이동은 캡처 상태가 아니라 픽스처로 확인한다(`needs-check-one`: default 의 미정 1건 · band-stack-needs 의 2건 — 단, band-stack-needs 에서는 처리방침 띠를 닫은 다음 들어올 때 보인다). 새 testid: `head-button-row` · `empty-feature-toast` · `nearby-faint-toast`. `needs-check-bundle` 은 버튼 요소가 되고 안의 밑줄 링크(`Callout.Link`)는 지운다. routes.json 등록은 prototype-builder 몫.
- 옛 360 조합 캡처 줄(`before-effective-stack` · `before-effective-no-fold`)은 band-stack-* 로 대체되어 쓰지 않는다.

## 다음 담당에게 넘김 (인계표)
| 담당 | 몫 |
|---|---|
| ux-writer | ① 머리 버튼 글자: 지도 · 검색 · 근처(아랫줄 합 328 안에 한 줄 — 근처는 줄인 말 후보 「근처」 하나 — 「가까운 곳」은 쓰지 않음, 넘치지 않으면 줄이지 않음) · 설정은 읽기 이름만 ② 식당 미정 띠 문구: 제목 「식당 미정 n건」 · 눌러서 정한다는 말(전체가 버튼이라 「눌러서」 중복 판단 · 1건 / 여러 건 말 차이) ③ 흐린 버튼 토스트 둘: `empty-feature-toast`(기록이 없을 때 — 「기록을 남기면 쓸 수 있어요」 취지) · `nearby-faint-toast`(기록은 있고 식당 정해진 방문이 없을 때 — 「식당이 정해진 방문이 생기면 쓸 수 있어요」 취지) ④ 흐린 버튼의 읽기 이름은 흐려도 평소와 같게(「흐림」 · 「사용할 수 없음」만 읽히지 않게 — aria-disabled 로 상태는 전달) ⑤ 나머지 띠 문구는 바꾸지 않음 · 밀려나는 일을 사용자에게 말하지 않는다 |
| rules-builder | ① 머리 두 줄: 아랫줄 버튼 크기 · 글자(≥13px) · 누르는 자리(≥44) · 아이콘+글자 간격 · 고정 높이 합계(≤120 기준) · 스크롤 시 구분선 위치 ② 흐린 버튼 모양(대비 · 누를 수 있어 보이는 정도 · 토스트와 함께) ③ 띠 하나의 모양(한 줄 높이 · 위아래 간격 — 옛 `band-slot--tight` 같은 쌓임 간격 불필요)과 ② 흐린 버튼의 접근성 세 조건(이름이 읽히는 대비 값 포함) ④ 식당 미정 띠 전체 누름 모양(눌림 · 화살표 · 포커스) ⑤ 첫 카드 위치 기준 y ≤ 320(360×800) · ≤ 338(390×844) 를 design-rules 24장 쪽에 한 줄 + 머리 높이 예산(위 「머리 높이 예산」 · 줄이는 순서) + 옛 pc-79 · pc-138 띠 접기 문장 폐기 표기 ⑥ 근처 진입이 띠가 아닌 버튼이므로 14장 · 23장의 「근처 진입 줄」 모양 개정 필요 여부(필요하면 그 줄만 재승인) |
| prototype-builder | `pickBand` 를 우선순위 7단 + 식당 미정 포함 단일 칸으로(위 개정 표: 저장 불가 > 계정 지워짐 > 처리방침 > 로그아웃 안내 > 식당 미정 > 올리지 못한 기록 > 권유) · 가린 띠는 닫음 표시 없이 · 띠 종류는 목록(빈 화면)이 처음 그려질 때 정하고 그 화면을 떠날 때까지 바꾸지 않음(숫자 · 대상은 데이터를 따르고 0건이면 칸이 빔 · 다시 들어오면 다시 정함) · 흐린 버튼 `aria-disabled` + 토스트는 `role="status"` · Enter · Space 도 같은 토스트 · 새 상태 `kept-only` + `nearby-faint-toast` · `nearby-entry` 를 머리 아랫줄로 · 식당 미정 띠 버튼화 · needs-check 보기에서 띠 제거 · 빈 계열 흐린 버튼 + 토스트 · 새 상태 셋 · 옛 접기 코드(`foldBand` · `foldNear`) 제거 · routes.json · 첫 카드 위치 measure |

## 사용자 확인 요청 (묶음 B)
- ① **처리방침 변경 띠 · 식당 미정 띠 순서(결정 반영 완료 · 2026-12-06)**: 한 번 닫으면 끝나는 띠(계정 지워짐 · 처리방침 변경 · 로그아웃 안내)는 닫기 전이면 식당 미정 띠 위에 선다. 올리지 못한 기록 · 로그인 권유는 위로 올리지 않았다(판단 — 위 표 이유). 다르게 하길 원하면 알려 달라.
- ② **빈 홈 흐린 버튼 → 토스트(판단)**: 눌렀을 때 빈 지도 · 빈 검색으로 보내는 안 대신 이동 없이 토스트로 했다(근거 위). 이동하는 안을 원하면 알려 달라.
- ③ **저장 불가(error)에서 식당 미정 띠를 서지 않게 함(판단)**: 저장이 안 되는 상태라 식당 정하기가 남지 않기 때문이다.
- ④ **근처 글자 줄임 가능성**: 360 폭에서 합이 넘치면 「근처에서 가본 곳」을 줄인다(화면 이름은 유지).
- ⑤ **하단 탭 없음**은 사용자 결정대로 따랐다. 첫 카드 40% 선(360×800 에서 320px)은 머리 높이 예산으로 맞춘다 — 아랫줄 스크롤 숨김은 첫 화면에 효과가 없어 쓰지 않는다. 예산이 안 나오면 rules 가 줄이는 순서(부제 → 아랫줄 → 띠 → 간격)를 따르고 그래도 못 맞추면 사용자에게 선택지를 올린다.
- ⑥ **새 상태 `kept-only`(판단)**: 근처만 흐린 경우의 이유 토스트를 캡처에 넣으려면 겹침 화면이 상태에 붙어야 해서 홈에 상태를 하나 더했다.

## QA 묶음 qs · 홈 하단 버튼 스크롤 숨김 (사용자 결정 2026-12-07 · 회차 44 pc-219~225 반영)
근거: law:선택적 주의 · law:인지 부하 · law:피츠의 법칙 · usability:예측가능성 · usability:사용자 주도권 · pyramid-3. 대상: 목록이 보이는 상태의 하단 고정 「기록 남기기」(`upload-button` · 누르면 upload-sheet) 만. `start-photo-pick` 은 빈 계열 본문 버튼이라 대상이 아니다. 위쪽 머리(로고 줄 · 버튼 줄)와 띠는 지금처럼 고정.

| 구분 | 정책 |
|---|---|
| 숨김 | 목록을 아래로 일정 거리 넘게 내리면 숨는다 (정보 탐색 의도) |
| 다시 보임 | 멈춤이면 보인다. 「멈춤」 = 관성 스크롤(손을 뗀 뒤 미끄러짐)까지 끝난 뒤 대기 시간 동안 스크롤이 없는 때. 위로 스크롤해도 보인다 |
| 다시 숨김 문턱 | 다시 보인 뒤에는 그 자리부터 아래로 숨김 거리를 새로 넘어야 숨는다(위로 작은 흔들림은 무시) — 보임 · 숨김 깜빡임 방지 |
| 늘 보임(예외) | 목록 맨 위 · 맨 끝 · 내릴 거리가 없는 짧은 목록 · 버튼에 키보드 포커스가 있을 때 · 동작 줄이기 설정(숨김 자체를 하지 않는다 — 대체 모션 값 불필요) · 토스트가 떠 있는 동안 |
| 목록 없는 상태 | empty · loading · error 는 목록이 없어 숨길 일이 없다(본문 버튼 `start-photo-pick` 은 늘 보임) |
| 읽기 · Tab | 숨은 동안에도 화면 읽기 이름 · Tab 순서에서 빠지지 않는다(aria-hidden · inert 금지). 포커스가 오면 보인다 (사용자 주도권 — 키보드 · 화면 읽기 사용자가 버튼을 잃지 않음) |
| 토스트 (pc-220) | 토스트가 떠 있는 동안은 숨김 판정을 멈춘다(바에 전환을 걸지 않음). 숨은 상태에서 토스트를 띄워야 하면 먼저 버튼을 보인 뒤(바 배치 → 토스트 순서) 띄운다. 토스트는 기존대로 하단 바 위에 자리하고 떠 있는 동안 바를 따라 움직이지 않는다. 해당: kept-only `nearby-faint-toast` · home 에 도착해 서는 결과 · 되돌리기 토스트 |
| 시작 상태 (pc-225) | 홈에 들어올 때(묶음 B 「들어올 때」 정의 · 방문 상세에서 돌아와 스크롤이 목록 중간으로 되살아날 때 포함) · 시트 · 다이얼로그를 닫을 때 · 「식당 미정」 보기와 전체 보기를 바꿀 때는 보인 상태로 시작한다(대기 없음) |
| 목록 끝 여백 | 숨어도 그대로. 마지막 카드가 가려지거나 화면이 튀지 않는다 |
| 값 | 거리 · 대기 시간 · 움직임(길이 · 곡선)은 rules 단계가 정한다 |

확인 기준: 캡처 (1) default 맨 위에서 `upload-button` 이 보인다. (2) `?state=scrolled-down` — 「목록을 정해진 위치(위에서 다섯 번째 카드가 머리 아래에 오는 자리)까지 내린 위치 · 버튼 숨음 · 재노출 타이머 멈춤」으로 고정해 여는 상태. 버튼이 숨고 머리는 그대로다. (4) 맨 끝에서 버튼이 보이고 마지막 카드가 가려지지 않는다. (5) empty · loading · error 에 숨김이 없다. 측정 · 조작 확인(캡처 아님 · prototype-builder build-log 또는 measure): (3) 대기 뒤 · 위로 스크롤 뒤 다시 보인다 · 다시 보인 뒤 숨김 거리를 새로 센다 · (6) 버튼 포커스 시 숨지 않고 숨은 동안 Tab · 읽기에서 빠지지 않는다 · (7) 동작 줄이기에서 늘 보인다 · (8) kept-only 토스트 + 스크롤에서 숨지 않고 숨은 상태의 토스트 전에 버튼이 먼저 보인다 · (9) 숨어도 목록 끝 여백 높이가 변하지 않는다.
인계: prototype-builder — 상태 `scrolled-down` 주소(진입 시 위 위치로 내려 숨은 상태 · 타이머 멈춤) · routes.json 갱신. rules-builder — 거리 · 대기 시간 · 움직임 값.

## F24 · 알림 켜기 — 사전 고지 → 권한 → 켜짐 (prd: SCR-09 · SCR-11 · 사용자 결정 2026-12-17 · 구글 플레이 백그라운드 위치 사전 고지 · usability:사전방지성 · usability:사용자 주도권)
앱 전용이다. 웹은 설정의 알림 줄이 「준비중」 배지 + 앱 출시 준비중 안내(F10)로 그대로이며 이 흐름이 없다. 웹에서 주소(`?state=`)로 두 화면이 열려도 캡처 전용이고, 토글 · 버튼을 누르면 기존 앱 출시 준비중 안내(app-soon-dialog)가 뜬다(pc-240). 시스템 권한 창(알림 · 위치)은 앱 화면이 아니라 표에 단계로 적되 계약 화면은 아니다.
**배포 선행 조건(pc-229)**: 이 기능을 내보내기 전에 ① /build 가 위치가 먹었지 서버로 가지 않는 것을 코드로 확인한다(아니면 실제 보내는 곳을 고지에 적는다) ② 고지 글(「먹었지 서버로 보내지 않는다」)과 처리방침의 위치 항목 갱신을 같은 날 맞춘다. 둘 중 하나라도 안 맞으면 알림 기능은 열지 않는다.
**권한 요청 순서(사용자 결정 2026-12-17 · pc-244)**: 고지 동의 → 알림 권한 → 정확한 위치(「앱 사용 중에만」까지) → 「항상 허용」 안내(always-guide). 한 고지가 두 종류(재방문 · 근처)를 함께 풀이한다.
**상태 우선순위(pc-234 · pc-246)**: unsupported > error > permission-denied > location-while-in-use > no-places > default · off. 단 막힘 상태(permission-denied · location-while-in-use)는 켜 둔 토글이 하나 이상일 때만 선다 — 둘 다 꺼져 있으면 권한과 상관없이 off 가 먼저다(고지 전에 기기 설정으로 보내지 않는다). 「멈춤」 · 모자란 줄도 켜 둔 종류에만 선다. 막힘 상태의 토글은 켜진 모양 + 곁의 「멈춤」 표시(pc-228), 설정 첫 화면 요약 값은 「권한 필요」 · 「쓸 수 없음」으로 같은 사실을 말한다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | settings | app | 알림 줄(`notification-row` · 요약 값이 보이는 이동 줄)을 누른다 | notification-settings |
| 2 | notification-settings | off | 두 토글 중 하나(`revisit-toggle` 또는 `nearby-toggle`)를 켠다. 고지 동의 기록이 없으면 권한이 이미 있어도 고지를 한 번은 거친다(pc-231). 동의 기록이 있고 권한도 모두 있으면 고지 없이 바로 켜져 default 가 된다 | notification-disclosure |
| 3 | notification-disclosure | default | 위치를 왜 · 어떻게 쓰는지 읽고 `agree-and-continue` 를 누른다 (이 화면 전에는 어떤 권한도 요청하지 않는다). 거부해도 기록은 평소대로라는 범위 줄이 버튼 곁에 있다. 누르면 시스템 창이 알림 허용 → 정확한 위치 허용(사용 중에만까지) 순서로 뜬다 — 앱 화면이 아니라 계약 밖. 이미 권한이 있는 것은 건너뛴다 | notification-settings |
| 4a | notification-disclosure | always-guide | 위치가 「사용 중에만」으로 끝났을 때(안드로이드 11+) — 「항상 허용」을 기기 설정에서 골라야 한다는 안내를 읽고 `open-os-settings` 를 누른다. 지금 하지 않으려면 보조 `later-always`(나중에)를 눌러 돌아간다(pc-230) | notification-settings |
| 4a' | notification-settings | location-while-in-use | `later-always` 로 돌아오면 이 상태 — 토글은 켜진 모양 + 「멈춤」 · 「항상 허용 전에는 알림이 오지 않아요」 줄과 `open-os-settings` 가 언제든 다시 열 수 있게 남는다 | notification-settings |
| 4b | notification-settings | default | 모두 허용되고 돌아오면 켠 토글이 켜진 채 있다. 알림이 오는 방식(`delivery-rules`)을 읽는다 | - |
| 4c | notification-settings | location-while-in-use | 「항상 허용」으로 바꾸지 않고 돌아오면 이 상태 — 「항상 허용 전에는 알림이 오지 않아요」 줄 + `open-os-settings`. 켜 둔 토글 곁에 「멈춤」(앱을 켜 둔 동안에도 오지 않는다 — pc-228) | notification-settings |
| 4d | notification-settings | permission-denied | 알림 · 위치를 거부하거나, 「정확한 위치」 없이 「대략」만 허용했거나(pc-227), 그 종류의 기기 알림 채널이 꺼져 있으면 이 상태 — 거부해도 앱은 평소대로 쓴다. 모자란 것마다 줄(`missing-permission-row`) + `open-os-settings`. 토글은 켜진 모양 + 「멈춤」 | notification-settings |

## F24-a · 사전 고지에서 「나중에」 (prd: SCR-11 · usability:사용자 주도권)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | notification-disclosure | default | 보조 `decline-disclosure` 를 누른다 — 권한을 요청하지 않는다 | notification-settings |
| 2 | notification-settings | off | 토글이 꺼진 채 돌아온다 — 권한이 아직 없어도 permission-denied 가 아니라 off 다(pc-246). 불이익 · 독촉 문구 없음, 언제든 다시 켤 수 있다 | - |

## F24-b · 권한이 모자란 알림 설정 (prd: SCR-09 · usability:오류회복성 · usability:변화제시성)
기기 설정에서 권한을 끈 뒤 알림 설정에 다시 들어온 경우도 같다. 모자란 것은 알림 권한 · 위치 권한 · 정확한 위치 · 기기 알림 채널(재방문 · 근처 두 채널 따로) 넷이고, 켜 둔 토글이 하나 이상일 때만 이 상태가 선다(둘 다 꺼져 있으면 off · 채널 줄은 켜 둔 종류에만 · pc-246). 모두 permission-denied 의 `missing-permission-row` 한 줄 모양으로 받는다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1a | notification-settings | permission-denied | 모자란 줄을 읽고 `open-os-settings` 를 누른다 | notification-settings |
| 1b | notification-settings | location-while-in-use | 「사용 중에만」이면 「항상 허용 전에는 알림이 오지 않아요」 줄을 읽고 `open-os-settings` 를 누른다 | notification-settings |
| 1c | notification-settings | permission-denied | 권한을 두 번 거부해 시스템이 더는 권한 창을 띄우지 못하는 경우 — 고지 동의 기록이 있으면 토글을 켜도 고지를 다시 보이지 않고 이 상태로 바로 오며, 풀 길은 `open-os-settings` 뿐이다(헛도는 길 없음 · pc-232) | notification-settings |
| 2 | notification-settings | default | 기기 설정에서 허용하고 돌아오면 앱이 권한을 다시 읽어 default 가 된다 | - |

## F24-c · 알림 받을 식당이 없음 (prd: SCR-09 · usability:오류회복성 · ux-11 빈 화면 = 사실 + 다음 행동)
위치가 있는 기록이 하나도 없다(사진에 위치가 없어 식당을 이름으로만 정한 기록뿐이거나 기록 0건).
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | notification-settings | no-places | 알림 받을 식당이 아직 없다는 사실 한 줄을 읽는다. 토글은 켜 둘 수 있다 | notification-settings |
| 2 | notification-settings | no-places | 주 행동 `start-photo-pick`(사진으로 기록 남기기)을 누른다. 한 장이면 등록 확인, 두 장 이상이면 정리(F2-c 와 같은 장수 규칙) | register-confirm |

## F24-d · 알림을 켜지 못함 (prd: SCR-09 · usability:오류회복성 · usability:변화제시성)
원인을 둘로 가른다(pc-235). 등록 실패는 다시 하면 낫는 일이라 error(`retry`), 이 기기에서 쓸 수 없는 경우(Google Play 서비스 없음 등)는 다시 해도 낫지 않으므로 unsupported(다시 시도 없음).
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | notification-settings | error | 위치 감시 등록에 실패했다는 안내를 읽는다 — 실패한 토글만 꺼진 채 되돌아와(다른 종류는 그대로 · pc-234) 켜진 것처럼 보이지 않는다 | notification-settings |
| 2 | notification-settings | error | `retry` 를 누른다. 성공하면 default | notification-settings |
| 3 | notification-settings | unsupported | 이 기기에서는 알림을 쓸 수 없다는 사실 한 줄을 읽는다 — 토글 없이 사실 한 줄만 보이고 다시 시도 · 독촉이 없다 | - |

## F24-e · 알림 끄기 (prd: SCR-09 · usability:사용자 주도권)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | notification-settings | default | 켜진 토글을 끈다 — 확인 창 없이 즉시, 그 종류의 감시만 멈춘다 | notification-settings |
| 2 | notification-settings | off | 둘 다 끄면 off 가 된다. 권한은 그대로 두고(기기 설정에서만 바뀜) 위치 감시만 모두 해제한다 | - |

## F25 · 알림을 받고 식당으로 — 재방문 · 근처 (prd: SCR-11 · SCR-08 · UF-04 · UF-10 · 사용자 결정 2026-12-17)
앱 전용. 보내는 규칙(사용자 확인 2026-12-17): **같은 식당 하루 1번은 식당 단위로 센다(재방문 · 근처 합쳐) · 하루 최대 3개는 근처 알림에만 걸고 재방문 알림은 상한 밖이다**(사용자 결정 2026-12-17 · pc-245 — 근처가 3개를 먼저 다 써도 재방문은 온다) · 시간 제한은 두지 않는다(밤에도 보낸다 — 사용자 결정 2026-12-22 · 근처 · 재방문 모두) · 앱은 지금 위치에서 가까운 100곳만 감시. 반경 · 머문 시간 값은 구현이 정하고 사용자에게 확인한다(반경 예 150m).
**근처 → 재방문 갱신(사용자 결정 · pc-226)**: 근처 알림(ENTER)이 나간 같은 식당에서 이어 머물러 재방문(DWELL)이 되면 새 알림을 울리지 않고 같은 알림 자리(식당마다 알림 하나)의 내용을 재방문 모양으로 조용히 갱신한다. 횟수(하루 1번 · 근처 3개)는 갱신으로 늘지 않는다. 그 알림을 이미 열었거나 밀어 지웠으면 다시 띄우지 않는다. 재방문만 켠 사람은 DWELL 때 처음 보내고(근처 상한과 무관), 근처만 켠 사람은 갱신 없이 근처로 남는다.
**갱신 뒤 머리 · 채널(pc-247)**: 갱신하면 알림 머리의 종류 표시가 재방문으로 바뀐다 — 같은 알림 자리라 종류는 채널 이름이 아니라 알림 안의 짧은 보조 글로 밝힌다(문구 /write-copy). 재방문이 꺼져 있으면(앱 재방문 토글 꺼짐 · 기기 설정에서 재방문 알림 채널 꺼짐) 갱신하지 않고 근처 알림으로 남는다 — 끈 종류의 내용이 근처 알림을 타고 도착하지 않는다.
**감시 다시 걸기(pc-242)**: 가까운 100곳은 크게 이동했을 때 · 새 기록이 생기거나 지워졌을 때 다시 고르고, 기기를 다시 켠 뒤 · 앱을 업데이트한 뒤에는 감시를 다시 건다(구현 규칙 — /build).
**알림 머리(pc-236)**: 알림 머리(알림 안의 짧은 보조 글 · 채널 이름이 아님 · pc-247)에 재방문 · 근처 중 어느 종류인지 밝힌다(문구 /write-copy).
**알림에서 바로 평가는 이번 범위 밖(확정 · pc-239)**: 실제 알림에는 평가 액션을 달지 않는다. unrated 의 notification-actions · rated 는 시안으로만 캡처 · 검수하고 구현 대상이 아니다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1a | revisit-notification | default | (재방문 · DWELL — 기록한 식당 가까이에 머물 때) 알림의 지난 메뉴 + 평가 한 문장을 읽고 탭한다 | place-detail |
| 1b | revisit-notification | unrated | (재방문 · 지난 방문에 평가 없음) 지난 메뉴 한 문장을 읽고 탭한다. 실제 알림에는 평가 액션을 달지 않는다(확정 — 위) | place-detail |
| 1c | revisit-notification | passing | (근처 · ENTER — 기록한 식당 반경 안으로 들어올 때) 식당 이름 + 지난 메뉴 한 문장을 읽고 탭한다. 이어 머물면 이 알림이 1a · 1b 모양으로 바뀐다 | place-detail |
| 2a | place-detail | revisit-arrival | 두 종류 모두 — 알림이 가리킨 방문 줄(지난 메뉴)이 보이는 위치로 열리고 그 줄이 한 번 알려진다(오늘 방문을 먼저 기록했어도 알림이 가리킨 방문 줄 · pc-237). 줄을 누르면 방문 상세(F8-a 1d) | visit-detail |
| 2c | place-detail | empty | 알림에 든 식당 기록이 이미 지워졌다 — 기존 빈 화면 `go-home` 로 기록함으로 간다 | home |

- 알림으로 앱이 새로 켜졌을 때 뒤로 가기는 기록함이다. 이미 앱이 열려 있으면 그 위에 식당 상세가 쌓인다.
- 알림이 오지 않는 경우(권한 모자람 · 상한 · 위치 없는 기록)는 앱이 아무것도 보이지 않는다 — 안내는 알림 설정(F24-b · F24-c)이 한 곳에서 말한다.

## F26 · 처음 쓰는 사람에게는 처리방침 변경 띠를 띄우지 않는다 (prd: SCR-03 · fr-07 · first-run 2026-12-27 · usability:정확성 · law:선택적 주의)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | empty | (처음 쓰는 사람 · 공지 기간) 소개를 건너뛰어 빈 기록함에 온다 — 띠가 없다. 첫 기록을 남긴 뒤에도 그 변경 건의 띠는 서지 않는다 | - |
| 2 | home | policy-notice-empty | (기존 이용자 · 기록 0건) 같은 기간에 띠가 선다 | policy-document |
| 3 | settings | default | (누구나) 설정의 처리방침 줄 보조 문구와 문서 요약은 지금 그대로 볼 수 있다 | policy-document |

판정 규칙(구현 · 화면 상태 아님):
- 앱을 열 때, **이번 열기가 저장소에 무엇이든 쓰기 전에** 한 번만 판정해 남긴다. 이미 남긴 판정은 다시 하지 않는다.
- 「처음 쓰기 시작」 = 이 기기에 이전 이용 흔적이 **하나도 없음**: 어느 묶음의 기록 · 로그인 세션 · 계정 메타 · 최근 검색어 · 기기 식별값 · 띠 닫음 표시 · 알림 설정 등 앱이 남긴 저장값 전부(안드로이드 앱은 네이티브 저장소까지). 처음이면 「처음」과 함께 **그 순간 이 앱에 들어 있던 변경 건 id 목록**을, 흔적이 있으면 「기존」을 남긴다.
- 띠를 숨기는 조건 = 「처음」이고 그 변경 건의 id 가 남긴 목록에 **있음**. 날짜로 비교하지 않는다 — 나중에 받은 판에서 처음 나타난 변경 건은 날짜와 상관없이, 기록 0건이어도 띄운다(공지 시작 뒤에 배포가 늦어져 옛 판의 옛 처리방침을 본 사람에게 고지가 빠지지 않게, pc-256).
- 로그인했는데 계정에 이미 기록이 있거나 계정을 만든 날이 공지 시작일보다 앞이면 「기존」으로 바꾼다(새 휴대폰의 기존 이용자에게 고지가 빠지지 않게).
- 저장소를 못 읽거나 판정이 애매하면 **띄운다**. 「기록 전체 삭제」는 이 판정을 지우지 않는다.
- 남는 한계: 예전에 웹에서 소개만 보고 아무것도 저장하지 않은 방문자는 처음 쓰는 사람과 구분할 수 없다(그 사람의 기록 · 계정은 서비스에 없다).

## F27 · 사진 속 위치 읽기 — 안드로이드 앱만 (prd: SCR-01 · SCR-02 · SCR-04 · fr-08 · 사용자 확정 2026-12-27 · ux-01 · usability:사용자 주도권 · usability:서비스 주도권 · law:능동적 사용자의 역설)
**PRD 와의 어긋남:** PRD SCR-01 은 「사진 권한 선안내」를 소개 화면의 일로 적는다. 사용자 결정 2026-12-27 로 이렇게 바뀌었다 — 소개에서는 권한을 묻지 않고(「고른 사진만 읽어요」 안내만), 식당을 찾는 사진을 고르는 순간에 「사진 속 위치 읽기」만 안내 시트 뒤에 묻는다. PRD.md 는 아직 옛 문장이다(pc-257).

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | empty | 「사진 고르기」 → (이 기기에서 처음이면) 시스템 창보다 먼저 안내 시트 `photo-location-sheet` 가 열린다 | home |
| 2 | home | empty | 「계속」(`photo-location-continue`) → 시스템 권한 창에서 허용 → 사진 고르기 창 → 한 장 | register-confirm |
| 3 | register-confirm | default | 사진 위치 기준 후보에서 고른다(F2) | visit-detail |
| 2-a | home | empty | 「위치 없이 고르기」(`photo-location-skip`) 또는 시스템 창에서 허용 안 함 → 예전 선택기 → 한 장 | register-confirm |
| 2-d | home | empty | (「허용 안 함」 또는 「위치 없이 고르기」 뒤 두 번째 고르기) 「사진 고르기」 → 시트 · 시스템 창 없이 예전 선택기 → 한 장. 직접 누를 때(`repick-with-location` · `allow-photo-location`)만 다시 묻는다 | register-confirm |
| 3-a | register-confirm | photo-location-off | 「사진 속 위치를 읽지 않았어요」 안내를 읽고 이름으로 찾기 · 또는 `repick-with-location` 으로 다시 | register-confirm |
| 2-b | scan | done-all-unmatched | (여러 장 · 허용 안 함) `scan-location-note` 를 읽고 카드에서 식당을 정하거나 기록함으로 | home |
| 2-b2 | scan | done-all-unmatched | (선택) 「위치 읽기 허용하기」(`allow-photo-location`) → 시트 → 「계속」 → 시스템 창. 앱의 고르기 창은 열지 않고 같은 결과 화면으로 돌아온다. 도착은 답에 따라 셋이다(아래 「2-b2 의 갈래」) | scan |
| 3-b | register-confirm | photo-location-off | (휴대폰 설정에서 허용) `open-location-settings` → 설정에서 위치를 허용하고 앱으로 돌아온다. 화면은 그대로이고 버튼 자리가 「사진 다시 고르기」(`repick-with-location`)로 바뀐다 → 시트 · 시스템 창 없이 앱의 고르기 창 → 읽힌 사진이 지금 고른 것을 대신함 | register-confirm |
| 2-b3 | scan | done-all-unmatched | (휴대폰 설정에서 허용하고 돌아옴) 버튼 자리에 `scan-location-allowed-note` 만 선다. 이번 방문의 식당은 카드에서 정한다 | visit-detail |
| 2-c | home | empty | (제한된 접근) 시스템 창에서 일부 사진만 허용하면 **시스템의 사진 고르기 창이 먼저, 이어서 앱의 고르기 창이 한 번 더** 뜬다 — 두 번 고르게 된다. 둘째 창에서 고른 것이 기록이 된다. 한 장 · 여러 장 갈래는 평소와 같다 | register-confirm |

2-b2 의 갈래(pc-270):
- 허용: 「읽지 않았어요 · 허용하면 …」 문장(`scan-location-note`)은 빠지고 버튼 자리에 `scan-location-allowed-note` 만 선다(아래 「허용을 다시 읽기」).
- 제한된 접근: 시스템의 사진 고르기 창이 뜨지만 거기서 고른 사진은 기록되지 않는다. 돌아오면 「읽지 않았어요 · 허용하면 …」 문장은 빠지고 「방금 고른 사진은 기록되지 않았어요 · 다음에 고를 때 써요」 취지(`scan-location-limited-note`)만 선다.
- 허용 안 함: 안내 줄과 버튼이 그대로다. 시스템이 더는 묻지 않으면 버튼이 `open-location-settings` 로 바뀐다.

**허용을 다시 읽기 (fr-r1-04 · usability:오류회복성 · usability:변화제시성 · usability:정확성):**
- 위치 안내가 서 있는 화면(register-confirm 의 photo-location-off · 위치 안 읽음 empty-recent, scan 의 `scan-location-note` 가 선 모든 완료 상태)은 앱이 앞으로 돌아올 때마다 권한을 다시 읽는다. 읽기만 하고 시스템 창 · 고르기 창을 스스로 열지 않는다.
- 허용하지 않은 채(더 묻지 않음) 돌아오면 그대로다. 다시 물을 수 있게 바뀌었으면 원래의 「물을 수 있음」 모양이다.
- 허용됐으면 설정 · 허용 버튼 자리가 아래처럼 바뀐다. 새 상태는 없고 화면의 주 행동은 그대로다.
- register-confirm: `open-location-settings` 자리가 「사진 다시 고르기」(`repick-with-location`)가 되고 시트 없이 앱의 고르기 창이 열린다. 제목 「사진 속 위치를 읽지 않았어요」(지금 사진의 사실)는 두고, 「허용하면 …」 본문과 `blocked-note` 자리에 「위치를 허용했어요 · 이 사진은 다시 골라야 위치를 읽어요」 취지 한 줄(`location-allowed-note`)이 선다. empty-recent 의 본문도 같은 뜻으로 바뀌고 주 `use-current-location` 은 그대로다. 아직 저장한 방문이 없으므로 다시 고른 것 가운데 **하나라도 읽혔을 때만** 지금 고른 것을 **대신한다** — 먼저 사진은 식당 미정 방문으로 남기지 않는다. 모두 못 읽으면 이 화면과 먼저 사진을 그대로 두고 `repick-failed-again-note` 한 줄(「다시 고른 사진도 읽지 못했어요」 취지)로 알린다. 두 장 이상을 골라 하나라도 읽히면 scan 으로 가며(F2-c 장수 규칙), 먼저 사진은 따로 남지 않는다(pc-275). 이 규칙은 허용 여부와 상관없이 photo-location-off · empty-recent 의 `repick-with-location` 에 같다. 고르기를 취소하면 이 화면 그대로다. 다시 고른 것에 위치가 없으면 empty / empty-recent(「사진에서 위치를 찾지 못했어요」)다.
- scan 결과: 앱 안 권한 창으로 허용했든 휴대폰 설정에서 허용하고 돌아왔든, 버튼 자리에 `scan-location-allowed-note` 안내만 선다(pc-254 · pc-270 · pc-274) — 「허용됐어요 · 다음에 고르는 사진부터 위치를 읽어요 · 이번 방문의 식당은 카드에서 정해요 · 이번에 고른 사진을 다시 고르면 방문이 또 생겨요」 취지. 결과 화면에는 **위치를 채우려는** 다시 고르기를 두지 않는다(읽지 못한 사진의 `repick-failed` 는 그대로).
- **설정에서 「제한된 접근」으로 바꾸고 돌아온 때**는 전체 허용과 같은 안내(`scan-location-allowed-note` · `location-allowed-note`)다. `scan-location-limited-note` 는 앱 안 권한 창에서 제한된 접근으로 답했을 때만 쓴다(pc-278 · 설정에 이 항목이 있는지와 읽히는 범위는 미확인).
- 위치를 읽지 않은 결과의 done-all-unmatched 에서 위치 안내가 서면, 결과 설명 줄은 `unmatched-explain` 대신 `unmatched-explain-location-off`(이유 없이 식당 미정이라는 사실만)다.
- register-confirm 은 앱을 다시 열면 고른 사진이 남지 않고 저장한 방문도 없다.
- 휴대폰 설정 왕복은 가상 폰에서 확인한다.

2-c 의 갈래:
- 둘째 창에서 취소하면 누른 화면에 그대로 있고 방문은 만들지 않는다. 마지막 답이 제한된 접근 허용이므로, 만료된 뒤 다음에 누르면 시트 없이 시스템 요청부터다(아래 ①).
- 첫 창에서 고르지 않은 사진을 둘째 창에서 골라 위치를 읽지 못하면: 한 장은 위치 없는 사진의 길(register-confirm — 아래 「말」 규칙), 여러 장은 그 방문만 식당 미정(F1-f). 새 상태는 없다.
- 두 번 뜨는 것은 가상 폰(안드로이드 17) 한 대의 실측이다. 다른 안드로이드 버전 · 실제 폰은 **미확인** — 실제 폰 확인 항목이다.

- **어디서 묻나:** 식당을 찾는 사진 고르기 전부 — 온보딩 3쪽 · 빈 홈 · upload-sheet 「사진」 · scan 의 고르기 · 알림 설정 no-places 의 「사진 고르기」 · logged-out 의 「사진 고르기」 · 다시 고르기(`repick-photo` · `repick-failed`) · `repick-with-location` · `allow-photo-location`. **묻지 않는다:** 영수증 · 식당 상세 · 방문 상세 사진 추가(예전 선택기 그대로). 웹은 지금 그대로(시트 없음). 위치 권한이 없는 안드로이드 9 이하는 시트 없이 고른다(동작 미확인).
- **홈 「무엇으로 남길까요」 시트에서 열릴 때(fr-r2-01 · usability:일관성):** `upload-sheet` 의 「사진」으로 `photo-location-sheet` 가 뜨면 앞 시트는 내려가고 어둠은 **한 겹**이다(시트 두 장 · 어둠 두 겹을 만들지 않는다). 안내 시트를 뒤로 · 바깥 누름으로 닫으면 **홈**이다 — `upload-sheet` 로 돌아가지 않는다.
- **안내 시트 — 본문 셋 (문구는 /write-copy, pc-250 · pc-251):** ① 사진 속 위치로 식당을 찾는다 · 위치는 **먹었지 서버에는** 저장하지 않고 식당을 찾을 때 카카오로 보낸다(이 기기의 방문 기록에는 남으므로 「저장하지 않는다」만 말하지 않는다) ② 휴대폰이 사진 접근을 물어도 고른 사진만 읽는다 ③ 버튼 바로 곁 「허용하지 않아도 이름으로 찾아 기록할 수 있다」(반드시 — ux-01). 행동 둘: 「계속」(`photo-location-continue`, 주) · 「위치 없이 고르기」(`photo-location-skip`, 같은 크기의 버튼 — 작은 글씨로 숨기지 않는다). 전체 허용을 권하는 말, 시스템 창의 이름을 단정하는 말, 거절의 불이익을 키우는 말, 길게 누르기 조작법은 넣지 않는다. 시트는 글씨 1.3배에서 본문이 스크롤하고 두 버튼은 늘 보인다.
- 결과 화면에서 `allow-photo-location` 으로 연 시트는 고르기가 이어지지 않으므로 둘째 버튼의 말만 「나중에」다(testid 는 `photo-location-skip` 그대로 · 닫기만 한다).
- 시트를 뒤로 · 바깥 누름으로 닫으면 고르기 전체를 그만둔다(아무것도 고르지 않은 것이므로 기억하지 않고, 다음에 다시 보인다).
- **자동으로 보이는 때는 이 기기에서 한 번이다(pc-252).** 「계속」이나 「위치 없이 고르기」를 한 번 고른 뒤에는 시트를 자동으로 다시 띄우지 않는다. 그 뒤의 고르기는 **마지막 시스템 창의 답**으로 가른다(pc-266).
  - ⓪ **지금 허용돼 있으면(휴대폰 설정에서 허용한 것 포함) 마지막 답과 상관없이** 시트 · 시스템 창 없이 바로 앱의 고르기 창이다. 아래 ① ② ③ 은 지금 허용돼 있지 않을 때만 따른다(pc-277).
  - ① 마지막 답이 허용(전체 · 제한된 접근)이고 지금 만료됐으면 시트 없이 시스템 요청으로 바로 간다. 제한된 접근의 만료는 앱이 「전에 허용했음」을 기기에 적어 두는 것으로 판정한다.
  - ② 마지막 답이 「허용 안 함」이거나 「위치 없이 고르기」를 골랐으면 자동으로 다시 묻지 않고 예전 사진첩(예전 선택기)이 바로 열린다. 「계속」 뒤 시스템 창을 답 없이 닫은 것도 허용한 적이 없으므로 여기에 든다(llm-inferred).
  - ③ 사용자가 직접 누를 때(`repick-with-location` · `allow-photo-location`)만 시트를 다시 연다(지금 허용돼 있지 않을 때). 거기서 받은 답이 새 「마지막 답」이다. 시스템이 더는 묻지 않으면 그 버튼 자리가 `open-location-settings` 다.
- **말 — 원인을 단정하지 않는다(pc-253):** 허용 안 함 = 「사진 속 위치를 읽지 않았어요 · 허용하면 위치가 남은 사진은 근처 식당을 찾을 수 있어요」. 허용됨인데 위치가 없음 = 「사진에서 위치를 찾지 못했어요」(`empty` · `empty-recent` 제목 포함). 「다음부터 찾아요」처럼 결과를 약속하는 말은 쓰지 않는다. 구분할 수 없는 것: 원래 위치가 없는 사진 · 지워져 넘어온 사진 · 제한된 접근에서 고르지 않은 사진.
- **캡처:** `?state=` 로 연 주소에서 overlays 에 `photo-location-sheet` 를 적은 상태는 「앱 · 권한 없음 · 시트를 아직 본 적 없음」을 흉내 낸다(그 흉내에서는 위치 안내 줄 · 버튼도 선다). 실제 웹 이용에는 시트가 없다. 캡처 픽스처는 아래 「캡처 시나리오 — first-run 묶음」.
- **미확인(사실로 쓰지 않는다):** 실제 갤럭시 · 안드로이드 8~16 의 창 문구와 동작 · 제한된 접근의 두 번 고르기와 만료 시점 · 제한된 접근에서 위치를 읽을 수 있는 범위 · 거절 두 번 뒤 창이 안 뜨는지 · 설정에서 허용하는 항목 이름 · 구글 포토 사진 · 여러 장을 길게 눌러야 고르는지(실제 폰에서 확인한 뒤 안내를 넣을지, 넣는다면 시트가 안 뜰 때도 볼 수 있는 자리를 그때 정한다). 에뮬레이터 안드로이드 17 한 대의 결과만 있다.

## F28 · 고른 사진을 읽지 못함 (prd: SCR-02 · SCR-04 · fr-09 · first-run 2026-12-27 · usability:오류감지성 · usability:오류회복성 · usability:정확성 · law:손실 회피 · law:작업 기억)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | register-confirm | read-failed | (전부 못 읽음) 원본은 사진첩에 그대로라는 안심 문장과 못 읽은 사진(파일 이름 · 두 장 이상 골랐으면 고른 순서도)을 읽고 「다시 읽기」(`reread-photo`, 주). 방문은 만들지 않았고 뒤로 가면 고른 곳 | register-confirm |
| 1-b | register-confirm | read-failed | (다시 읽어도 안 됨) 「다시 읽어도 안 됐어요 · 다시 골라 주세요」 취지 한 줄(`read-failed-again-note`)을 읽고 주 버튼이 된 「다시 고르기」(`repick-photo`) | register-confirm |
| 2 | register-confirm | default | (처음 한 장을 골랐을 때) 다시 읽었거나 다시 고른 사진이 읽히면 평소 길 | visit-detail |
| 2-m | scan | done | (처음 두 장 이상을 골라 모두 못 읽었을 때) 다시 읽었거나 다시 고른 사진이 모두 읽히면 이 상태. 일부만 읽히면 done-read-partial | home |
| 1-a | scan | done-read-partial | (일부 못 읽음) 읽은 것만 저장됐고 n장이 빠졌다는 것 · 원본은 그대로라는 것 · 어떤 사진인지를 읽는다. 「다시 읽기」(`reread-failed`) 먼저, 안 되면 「빠진 사진 다시 고르기」(`repick-failed`). 또는 「기록함 보기」 | scan |
| 3 | scan | done | 다시 읽어 모두 읽히면 빠진 사진 안내가 사라진 결과 | home |
| 1-c | scan | done-read-partial | (다시 고른 것도 못 읽음) 못 읽었다는 한 줄을 읽고, 그 사진은 빠진 목록에 남아 있다. `repick-failed` 로 다시 | scan |

- 「읽지 못함」 = 사진 파일의 내용을 읽지 못함(그림을 만들 수 없음 포함). 촬영 시각 · 위치 값만 없는 사진은 읽힌 것이다.
- 사용자에게 알리기 전에 같은 파일을 한 번 조용히 다시 읽어 본다(원인 미상 · 부팅 뒤 첫 장에서 관찰 — llm-inferred).
- 「다시 읽기」는 화면이 아직 들고 있는 같은 파일을 다시 읽는 것이다(고르기 창이 안 뜬다). 다시 읽기가 낫게 하는지는 **미확인**이라 「다시 고르기」를 늘 함께 둔다. 앱을 다시 열어 파일을 더 들고 있지 않으면 「다시 읽기」는 없다.
- **다시 읽는 동안과 실패 뒤(pc-267):** 읽는 동안은 화면을 그대로 두고 「다시 읽기」 버튼에 읽는 중 표시를 하며 두 번 눌리지 않는다(새 상태 없음). 또 실패하면 `read-failed-again-note` 한 줄이 선다. 한 번 실패했거나 파일이 없으면 read-failed 의 주 행동은 `repick-photo` 이고 `reread-photo` 는 없다. done-read-partial 에서는 같은 표시 · 한 줄 뒤 `reread-failed` 가 빠지고 `repick-failed` 가 첫 보조가 된다(주 행동 `go-home` 그대로).
- **다시 고른 사진도 못 읽음(fr-r1-03 · usability:오류감지성 · usability:오류회복성):** 조용히 버리지 않는다. 못 읽었다고 `repick-failed-again-note` 한 줄로 알리고 `reread-failed` 는 빠지고 `repick-failed` 가 첫 보조다. 빠진 사진과 짝이 지어지면(아래 「같은 사진 짝」 — 이름, 다음이 크기) 그 항목이 그대로 남고 빠진 수는 늘지 않는다. 짝이 없고 새 이름이 확실하면 빠진 목록과 빠진 장수에 더한다(처음 고른 순서 숫자와 섞이지 않게 `failed-item-name` — 이름만). 짝이 없고 이름을 알 수 없으면 장수와 목록에 넣지 않고 한 줄로만 알린다(이름 없는 줄은 두지 않는다 · pc-276). 같이 고른 사진 중 읽힌 것은 평소대로 방문에 넣는다. read-failed 에서 다시 골라 또 모두 못 읽어도 `repick-failed-again-note` 가 서고 주 행동은 `repick-photo` 다. `read-failed-again-note` 는 「다시 읽기」가 실패한 때, `repick-failed-again-note` 는 다시 고른 사진을 못 읽은 때다(pc-279).
- **단서:** 파일 이름과 고른 순서(「3번째로 고른 사진」 꼴). 한 장만 골랐으면 순서 없이 파일 이름만 보인다(`failed-item-name` · fr-r1-09). 읽지 못한 파일의 찍은 날짜는 믿을 수 없어 쓰지 않는다. 셋까지 보이고 나머지는 「외 n장」.
- 다시 읽었거나 다시 고른 사진은 방금 정리에 이어 넣는다 — 이미 만든 방문과 같은 묶음(찍은 때가 가까움)이면 그 방문에 합치고 새 방문을 만들지 않는다.
- **합쳐진 방문의 위치 · 식당(fr-r2-06 · usability:정확성):** 방금 정리한 결과 화면에서 **다시 읽었거나 다시 고른 사진**이 합쳐지는 방문에 위치가 없고 식당도 미정이면, 새 사진의 위치를 그 방문에 채운다(여럿이면 처음 정리처럼 찍은 때가 가장 이른 사진의 위치). 식당은 처음 정리와 **똑같은 자동 배정 규칙(F1-f 의 거리 기준)** 으로만 정하고, 기준에 못 미치거나 장소 조회가 실패하면 위치만 채운 식당 미정으로 두어 카드에서 정한다. 이미 정해진 식당과 이미 있는 위치는 바꾸지 않는다. 「식당 없이 두기」로 둔 방문(F5-g)은 사용자가 정한 것이라 식당을 붙이지 않는다(llm-inferred). 예전에 저장한 기록에 위치를 채우는 기능은 범위 밖이다.
- **회복 뒤 도착(pc-268):** 처음 고른 장수를 따른다 — 두 장 이상이면 scan 의 done · done-read-partial, 한 장이면 등록 확인. 모두 못 읽어 저장된 것이 없을 때는 이름 · 크기를 보지 않고 다시 고른 사진을 새 고르기로 보아 모두 읽히면 done, 일부만 읽히면 done-read-partial 이다. 같은 사진 짝 비교(이름 · 크기)는 일부만 못 읽은 결과 화면에서 다시 고를 때만 쓴다. 다시 고른 사진은 **빠진 사진과 짝이 지어진 것이 읽혔을 때만** 빠진 수에서 뺀다. 짝이 없으면 빼지 않는다(읽은 사진은 그대로 방문에 넣는다). 걸러진 겹친 사진은 빼지 않는다. 빠진 수가 0이 되면 done 이 되고 빠진 사진 안내는 사라지며 거른 것이 있으면 `scan-duplicate-note` 만 남는다.
- **같은 사진 짝(fr-r2-05 · usability:정확성 · usability:오류회복성):** ① 파일 이름이 같은 짝이 먼저다. ② 이름이 다르거나 몰라 ① 로 짝이 없는 것은 파일 크기로 보조 판정한다. 크기가 0 보다 크고, **이름으로 짝지어지지 않은 빠진 사진** 중 그 크기가 정확히 하나이며, **이번에 다시 고른 사진** 중에서도 그 크기가 하나뿐일 때만 같은 사진이다. ③ 크기를 모르거나 0 이거나 어느 쪽이든 여럿이면 짝이 아니다(짝 없는 것의 처리는 위 「다시 고른 사진도 못 읽음」 · 아래 「회복 뒤 도착」). 짝이 읽혔으면 빠진 수에서 빼고, 또 못 읽었으면 그 항목을 그대로 두고 장수를 늘리지 않는다. 걸러진 겹친 사진을 가리는 기준(아래 — 이름 · 크기 · 찍은 시각 모두 같음)은 바뀌지 않는다. 예전 고르기 창과 위치 읽기 허용 뒤의 고르기 창이 같은 사진의 크기를 같게 주는지는 **미확인**이다.
- **겹친 사진(pc-255):** 다시 고른 사진 가운데 방금 정리에서 이미 저장한 것과 **파일 이름 · 크기 · 찍은 시각이 모두 같은** 것만 거르고 「이미 저장한 사진 n장은 다시 만들지 않았어요」(`scan-duplicate-note`)를 결과에 알린다. 하나라도 다르거나 모르면 거르지 않는다. 모두 걸러지면 새 방문 없이 방금 결과 화면에 그 한 줄만 더한다.
- **거르는 범위의 한계:** 지금 저장 구조(`src/lib/upload.ts` 의 고른 사진 값 · 방문 기록)는 줄인 그림 · 찍은 시각(분) · 위치만 남기고 파일 이름 · 크기를 남기지 않는다. 그래서 비교는 **방금 정리하는 동안 화면이 들고 있는 값**으로만 하고 저장 구조는 바꾸지 않는다 — 결과 화면을 떠난 뒤 다시 고른 사진, 새로고침 · 앱 재시작 뒤, 평소의 새 고르기는 거르지 않는다(그때는 같은 방문이 또 생길 수 있다). 다시 고를 때 파일 이름이 바뀌어 오면 거르지 못한다(미확인).
- 영수증 · 식당 상세 · 방문 상세의 사진 읽기 실패는 이번 범위 밖(기존 동작).
- **결과 화면에서 안내가 겹칠 때(pc-262 · fr-r1-02):** done-read-partial 은 위에서부터 ① 빠진 사진 안내(거른 수 줄 · 다시 고르기 실패 줄은 같은 묶음) → **카드 목록** → ② 첫 기록 안내(`first-save-note`) → ③ 위치 안내(`scan-location-note`, 권한 안내가 없고 F29 조건이 맞으면 `location-tag-note`)다. 빠진 사진 안내는 결과 제목 바로 아래, 카드 목록 위에 둔다. 다른 결과 상태는 지금 순서 그대로(② → ③). 없는 것은 건너뛰고 당겨 올린다.
- **done-read-partial 의 첫 화면(pc-269 · pc-203 의 예외):** 360×800 첫 화면에 꼭 드는 것은 결과 제목 · 빠진 장수와 안심 문장 · 첫 보조 버튼(「다시 읽기」 · 없으면 「빠진 사진 다시 고르기」) · 카드 1줄 · 주 버튼이다. 그림은 이 상태에서 뺀다. 단서는 한 줄 요약(첫 파일 이름과 순서 · 「외 n장」)으로 접고 펼치면(`read-failed-list-toggle`) 셋까지와 「외 n장」을 보인다. 첫 기록 안내와 위치 안내는 카드 목록 아래에 둔다(둘 사이 순서는 ② → ③).

## 캡처 시나리오 — first-run 묶음 픽스처
상태 수를 늘리지 않고 같은 상태를 `&fx=이름` 으로 달리 세운다. 가짜 공급이며 실제 권한 창 · 파일 읽기를 쓰지 않는다. mobile · mobile-min(360) 둘 다.
| 화면.상태 | 픽스처 | 세우는 조건 | 검수가 보는 것 |
|---|---|---|---|
| register-confirm.photo-location-off | (기본) | 앱 · 위치 읽기 허용 안 함 · 더 물을 수 있음 · 방금 찍은 사진 아님 | 「읽지 않았어요」 취지 · 주 `search-place` · 보조 `repick-with-location` |
| register-confirm.photo-location-off | `blocked` | 시스템이 더는 묻지 않음 | 보조가 `open-location-settings` · 다시 골라야 한다는 한 줄 |
| register-confirm.empty-recent | `photo-location-off-recent` | 앱 · 허용 안 함 · 2시간 안 사진 | 주 `use-current-location` · 「읽지 않았어요」 취지 · 보조 `repick-with-location` |
| register-confirm.read-failed | (기본) | 고른 한 장을 못 읽음 | 안심 문장 · 파일 이름만(순서 없음) · 주 `reread-photo` · 보조 `repick-photo` |
| scan.done-read-partial | (기본) | 4장을 골라 1장 못 읽음(3장 저장) | 빠진 장수 · 안심 문장 · 단서 · `reread-failed` 가 `repick-failed` 보다 먼저 |
| scan.done-read-partial | `duplicate` | 5장을 골라 2장 못 읽음 → 다시 고른 2장 중 1장은 방금 저장한 것과 같고 1장은 빠진 사진과 파일 이름이 같음 | `scan-duplicate-note` · 방문이 하나만 늘어남 · 남은 빠진 사진 1장 |
| scan.done-read-partial | `reread-failed-again` | 다시 읽기가 한 번 실패함 | `read-failed-again-note` · `reread-failed` 없음 · `repick-failed` 가 첫 보조 |
| register-confirm.read-failed | `reread-failed-again` | 다시 읽기가 한 번 실패함 | `read-failed-again-note` · 주 `repick-photo` · `reread-photo` 없음 |
| register-confirm.read-failed | `multi` | 3장을 골라 모두 못 읽음 | 파일 이름과 순서가 함께 보임 · 주 `reread-photo` |
| register-confirm.read-failed | `repick-failed-again` | 다시 고른 사진도 모두 못 읽음 | `repick-failed-again-note` · 주 `repick-photo` · `reread-photo` 없음 |
| register-confirm.photo-location-off | `repick-failed-again` | `repick-with-location` 으로 다시 골랐는데 모두 못 읽음 | 먼저 사진 그대로 · `repick-failed-again-note` · 주 `search-place` |
| scan.done-read-partial | `repick-failed-again` | 빠진 사진 다시 고르기에서 2장을 못 읽음(1장은 빠진 것과 같은 이름 · 1장은 새 이름이고 크기도 어느 빠진 사진과 다름) | `repick-failed-again-note` · 같은 이름은 한 번만 · 새 이름은 이름만 더해 장수 +1 · `reread-failed` 없음 |
| scan.done-read-partial | `crowded` | 6장 중 4장 못 읽음 · 로그인 전 첫 기록 · 위치 읽기 허용 안 함 · 식당 미정 있음 | 순서 ① ② ③ · 360×800 첫 화면에 결과 제목 · 빠진 장수와 안심 문장 · 「다시 읽기」 · 카드 1줄 · 주 버튼 · 그림 없음 · 접힌 한 줄 요약의 「외 n장」 |
| scan.done-all-unmatched | `photo-location-off` | 허용 안 함 · 더 물을 수 있음 | `unmatched-explain-location-off` · `scan-location-note` · `allow-photo-location` · 주 `go-home` |
| scan.done-all-unmatched | `blocked` | 시스템이 더는 묻지 않음 | 버튼이 `open-location-settings` |
| scan.done-all-unmatched | `location-allowed` | 결과에서 허용을 마치고 돌아옴(앱 안 창 · 설정) | 버튼 자리에 `scan-location-allowed-note`(다시 고르면 방문이 또 생긴다는 말 포함) · `scan-location-note` 문장 없음 · `unmatched-explain-location-off` |
| register-confirm.photo-location-off | `location-allowed` | 휴대폰 설정에서 허용하고 돌아옴 | 보조가 `repick-with-location`(말은 `repick-after-allow` 「사진 다시 고르기」 · 시트 없음) · `location-allowed-note` · `open-location-settings` · `blocked-note` 없음 |
| register-confirm.empty-recent | `photo-location-off-allowed` | 위와 같음 · 2시간 안 사진 | 주 `use-current-location` 그대로 · 보조 `repick-with-location`(「사진 다시 고르기」) |
| scan.done-all-unmatched | `location-limited` | 결과에서 제한된 접근을 고르고 돌아옴 | `scan-location-limited-note` 만 · `scan-location-note` 문장 없음 |
| receipt.result | `first-record` | 로그인 · 지금 보관함 방문 0건 | 주 버튼이 「이 영수증으로 기록 남기기」 취지 · 시트 없이 새 방문 |
| receipt.login-required | (기본) | 로그인 전 | `login-required-note` · 주 `login-for-receipt` |
| receipt.login-required | `session-expired` | 읽는 도중 로그인이 풀림 | `login-required-expired-note` |
| onboarding.page-3 | `signed-in` | 로그인 상태가 유효 | `receipt-login-hint` 가 없음(기본 픽스처에는 있음) |
| home.empty | `signed-in` | 로그인 · 기록 0건 | `receipt-login-hint` 가 없음 |
| home.policy-notice-empty | `started-after-notice-old-build` | 공지 시작 뒤 그 변경 건이 없는 옛 판으로 시작 → 새 판 · 기록 0건 | 띠가 선다(F26) |

**실제 폰 확인 항목(캡처로 못 여는 것):** 글씨 1.3배(온보딩 세 쪽 · 안내 시트 · 결과 화면) · 제한된 접근의 두 번 고르기와 둘째 창 취소 · 결과 화면에서 제한된 접근을 골랐을 때의 고르기 창과 돌아온 자리 · 만료 뒤 시트 없이 시스템 요청 · 다시 읽기가 실제로 낫게 하는지 · 다시 고른 사진의 파일 이름 · 크기가 같게 오는지(예전 고르기 창과 허용 뒤 고르기 창 사이 포함) · 휴대폰 설정에서 제한된 접근을 고르고 돌아온 자리.

## F29 · 카메라 위치 태그 안내 — 못 찾은 자리에서 까닭과 켜는 방법 (prd: SCR-01 스플래시·온보딩 · SCR-02 사진첩 스캔 · SCR-04 등록 확인 · location-tag-guide 2027-01-01 · pyramid-3 · usability:오류회복성 · usability:정확성)
배경은 design/00-prd/location-tag-guide-plan.md, **보일 조건 · 창 구성 · 캡처의 정본은 이 F29** 다. 카메라의 위치 태그(사진에 찍은 곳을 남기는 카메라 설정)가 꺼진 채 찍은 사진에는 위치가 없다. 앱은 위치가 없는 까닭을 알 수 없으므로(받은 사진 · 화면 캡처 · 위치를 지우는 고르기 창 · 실내 촬영) 모든 문구는 「~였을 수 있어요」 취지다(usability:정확성). 새 저장 값은 없다.

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | onboarding | page-2 | 「카메라가 위치를 남긴 사진이면 식당을 찾아 줘요. 없으면 이름으로」 취지를 읽고 「다음」. 여기서는 창을 열 수 없다 | onboarding |
| 2 | register-confirm | empty | (위치 없는 한 장) 「이름으로 찾기」가 먼저. 「켜는 방법 보기」를 누르면 `camera-location-guide` 가 열리고, 닫으면 같은 자리 | register-confirm |
| 3 | register-confirm | empty-recent | (방금 찍은 사진) 「지금 위치로 찾기」가 먼저. 켜는 방법은 보조 | register-confirm |
| 4 | scan | done-location-missing | (여러 장 · 위치 있는 방문 0건) 안내를 읽고 창을 열거나 카드에서 식당을 정한다. 「기록함으로」 주 행동 그대로 | - |

### F29-a · 보일 조건 (모두 맞을 때만)
| 곳 | 보인다 | 보이지 않는다 |
|---|---|---|
| register-confirm.empty | 웹, 또는 앱에서 위치 읽기 허용 · 사진에 위치 없음 | — |
| register-confirm.empty-recent | 위와 같음 | 위치 읽기를 허용하지 않은 모양 · 허용하고 돌아온 모양(`location-allowed-note` — 이 사진은 읽지 않은 것이라 까닭을 태그로 돌리지 않는다) |
| scan 정리 끝 (done 계열) | 셋 모두: 권한 안내 없음 · 이번 정리에 **위치 있는 방문이 하나도 없음** · 식당 미정(식당 없이 두기 제외) 1건 이상 | `scan-location-note` · `scan-location-allowed-note` · `scan-location-limited-note` 가 서는 묶음 · 위치 있는 방문이 1건이라도 있음(일부만 위치 없음 포함) · 식당을 찾는 중인 방문이 있음 · 미정 0건 |
| 그 밖 | — | photo-location-off · loading · no-candidates · change-no-others · locate-denied · error · read-failed · find-place 계열(영수증만 올린 기록 — 사진이 없다) · onboarding |

- **권한이 먼저(usability:이해가능성 · law:힉스의 법칙):** 「사진에 위치가 없는 까닭」을 말하는 안내는 한 화면에 하나다. empty-recent 의 현재 위치 고지(`LocationNotice`)는 까닭 안내가 아니라서 세지 않고 지금처럼 함께 선다.
- **화면 한 줄의 필수 뜻 (`location-tag-note`):** ① 까닭 — 앱: 「사진에 위치를 남기는 카메라 설정(위치 태그)이 꺼져 있었을 수 있어요」 / 웹: 「그 설정이 꺼져 있었거나, 브라우저가 위치를 뺐을 수 있어요」(까닭 둘 — 하나만 들면 그것이 까닭으로 읽힌다 · usability:정확성 · law:멘탈 모델) ② 「켜면 다음에 찍는 사진부터예요」(이 사진을 다시 골라도 같다 · usability:사전방지성). 「켜야 해요」처럼 시키는 말은 쓰지 않는다(usability:사용자 주도권). scan 에서는 「이번 식당은 카드에서 정해 주세요」 취지와 이어진다.
- **「위치 없음」의 판정:** 방문 기록에 이미 있는 「위치 없음」 표시(`noLocation`)를 목록 응답에 실어 쓴다. 새 저장 값 없음. 묶인 사진 가운데 하나라도 위치가 있으면 위치 있는 방문이다. 식당을 못 정했거나 조회가 실패해도 사진에 위치가 있으면 위치 있는 방문이다.
- **판정 시점(usability:예측가능성):** 처음 정리가 끝났을 때 정한다. 그때 서지 않았으면 위치 있는 방문을 지우고 돌아와도 새로 세우지 않는다. 그때 섰던 안내는 미정이 0건이 되거나 위치 있는 방문이 더해지면 내린다(꺼지기만 하고 다시 켜지지 않는다). 처음의 답은 정리 결과를 이미 기억하는 탭 세션 값(펼침 · 스크롤 자리와 같은 곳)에 참 · 거짓 한 칸으로 든다 — 방문 기록에는 새 값이 없다. 값 없이 방문 수 차이로 추정하면 섰던 안내까지 사라져 택하지 않았다.
- **일부만 위치가 없으면 두지 않는 까닭(usability:정확성 · law:선택적 주의):** 같은 정리에서 위치를 읽었다면 설정은 켜져 있을 가능성이 높아, 남은 사진의 까닭을 태그로 가리키면 틀리기 쉽다. `needs-check-line` 으로 충분하다.
- **자리:** 정리 끝에서는 첫 기록 안내(`first-save-note`) 다음의 안내 자리(권한 안내가 서는 자리와 같다). done-read-partial 은 F28 순서 그대로 카드 목록 → 첫 기록 안내 → 이 안내. 식당을 찾는 중인 방문은 위치가 있는 방문이므로 안내는 서지 않고, 조회가 끝나도 뒤늦게 끼어들거나 옮겨 가지 않는다.
- **반복(law:선택적 주의 · usability:사용자 주도권):** 조건이 맞을 때마다 작은 보조 글 + 글 버튼으로, 화면당 한 번. 상자 · 색 · 그림으로 더 키우지 않는다. 창은 스스로 열리지 않는다. 저장 값이 필요한 「다시 보지 않기」· 접기는 이번에 두지 않는다. 남는 비용: 설정을 일부러 끈 사람은 위치 없는 사진마다 이 안내를 만나고 끌 수 없다. 다음 업데이트에서 창을 한 번 연 뒤 까닭 글을 빼고 글 버튼만 남기는 안을 다시 본다.
- **첫 화면:** 360×640 · 큰 글씨에서 주 행동 · 보조 버튼이 먼저다. 이 안내는 아래로 밀려 스크롤해도 된다. empty-recent 의 현재 위치 고지와 「지금 위치로 찾기」 사이에 끼우지 않는다(law:근접의 법칙).

### F29-b · 겹침 화면 `camera-location-guide` (시트 · register-confirm 과 scan 이 함께 씀)
위에서부터:
1. 제목(「위치 태그 켜는 방법」 취지)
2. 앞글 한 덩어리 — `location-guide-after-note` 「켠 뒤에 찍은 사진부터 남아요」 + (**register-confirm 에서 연 창만 · 반드시**) `location-guide-finish-first` 「지금 기록을 먼저 마치고 켜세요」. 저장 전 새 사진은 앱을 벗어난 사이 사라질 수 있다(usability:사전방지성 · law:손실 회피). scan 은 이미 저장됐으므로 뒤 문장을 두지 않는다
3. `location-guide-web-note` (웹만) — 「켜져 있는데도 못 찾으면 브라우저가 위치를 뺐을 수 있어요」 취지 한 문장. 켜는 순서보다 위
4. 갤럭시 순서(`location-guide-galaxy`) · 아이폰 순서(`location-guide-iphone`), 번호 목록
5. `location-guide-variation-note` — 「기종 · 버전에 따라 메뉴 이름이 다를 수 있어요」
6. 「닫기」(`camera-location-guide-close`)

- **첫 화면 기준(usability:단축성 · law:인지 부하):** 360×640 기본 글씨에서 창을 열자마자 먼저 보이는 기기의 켜는 순서 1번이 보인다. 앞글은 위 두 덩어리를 넘기지 않는다. 위치 태그 풀이(사진에 찍은 곳을 남기는 설정)는 제목 밑에 따로 두지 않고 앞글이나 순서 안에 녹인다. 규칙 단계의 시안에서 잰다.

| 여는 곳 | 먼저 보이는 안내 |
|---|---|
| 안드로이드 앱 | 갤럭시 |
| 아이폰 · 아이패드 브라우저 | 아이폰 |
| 그 밖 · 모르는 기기 (안드로이드 브라우저 · PC 포함) | 갤럭시 (llm-inferred) |

- **둘 다 늘 보인다(usability:오류회복성 · law:테슬러의 법칙):** 순서만 바꾼다. 보는 기기와 찍는 기기가 다를 수 있고, 탭 · 접기는 누를 일을 늘린다.
- **닫기:** 「닫기」 · 시트 바깥 · 끌어 내리기 · Esc · 뒤로 가기가 시트만 닫는다. 고른 사진 · 후보 길 · 스크롤 자리 · 펼친 목록이 그대로이고 연출은 다시 재생하지 않는다(usability:사용자 주도권).
- **뒤로 가기 — 구현 필수 조건(usability:예측가능성 · usability:사전방지성):** 앱의 뒤로 가기와 **브라우저 · 휴대폰의 뒤로 가기(제스처 포함) 모두** 창만 닫는다. 창이 열린 동안은 이탈 막기보다 창 닫기가 먼저다 — 등록 확인에서 식당 미정 방문을 만들지 않고, scan 에서 결과 화면을 떠나지 않는다. 닫힌 뒤에는 이탈 막기가 되살아나 다음 뒤로 가기는 지금 규칙대로다. 지금의 화면 구조에서는 저절로 되지 않으므로 로그인 시트의 방식(F9 6-a)을 참고해 만든다. 웹 · 앱 둘 다 확인한다.
- **카메라 설정을 여는 버튼은 없다.** 글 안내만(usability:정확성).
- 시트 내용이 화면보다 길면 내용만 스크롤하고 「닫기」는 남는다(360×640 · 큰 글씨 · pyramid-3).

### F29-c · 넓히지 않는 곳
- visit-detail 의 식당 미정 방문(unmatched 계열)과 거기서 여는 find-place: 나중에 다시 온 자리이고 위치를 모르는 까닭이 더 다양하다(받은 사진 · 영수증 · 권한).
- locate-denied(방금 찍은 사진인데 브라우저 위치가 이미 막힌 첫 칸): 이미 다른 위치 안내가 있어 두지 않는다.
- 설정의 「위치 태그 켜는 방법」 도움말(pc-288): **이번에는 넣지 않는다.** 위치 없는 사진을 다시 고르면 안내가 다시 서고, 태그 없이도 이름으로 기록을 끝낼 수 있다. 다음 업데이트를 정할 때 다시 본다(같은 창을 여는 한 줄 · 새 상태 · 저장 값 없음).

### 캡처 시나리오 — location-tag-guide 픽스처
겹침 화면은 register-confirm.empty · register-confirm.empty-recent · scan.done-location-missing 의 기본 주소에서 `location-guide-open` 으로 연다. 나머지 모양은 `&fx=이름`. mobile · mobile-min 둘 다. scan 의 창을 done-all-unmatched 에서 열지 않는 까닭: 그 상태의 기본 주소는 권한 안내 모양이고 이미 `photo-location-sheet` 를 여는 데 쓴다. 겹침 화면은 상태의 기본 주소에서만 열린다.
| 화면.상태 | 픽스처 | 세우는 조건 | 검수가 보는 것 |
|---|---|---|---|
| register-confirm.empty | (기본) | 웹 · 위치 없는 사진 | 주 `search-place` · 까닭 둘 + 다음 사진부터 · 창에서 `location-guide-web-note` 가 순서 위 · `location-guide-finish-first` · 갤럭시 먼저 |
| register-confirm.empty | `guide-iphone` | 아이폰 브라우저로 판정 | 창 안 아이폰 먼저 |
| register-confirm.empty | 주소 값 `platform=app` | 앱 · 위치 읽기 허용 | 까닭 하나 · 갤럭시 먼저 · `location-guide-web-note` 없음 |
| register-confirm.empty-recent | (기본) | 방금 찍은 위치 없는 사진 | 주 `use-current-location` · 안내는 버튼 묶음 뒤 · 창에 `location-guide-finish-first` |
| register-confirm.empty-recent | `photo-location-off-recent` · `photo-location-off-allowed` | 권한 안내가 서는 모양 | `location-tag-note` 없음 |
| scan.done-location-missing | (기본) | 웹 · 권한 안내 값 없음 · 2건 모두 위치 없음 | `location-tag-note` · `scan-location-note` 없음 · 창에 `location-guide-finish-first` 없음 |
| scan.done-location-missing | `first-saved` | 위 + 첫 기록 | `first-save-note` 다음 `location-tag-note` |
| scan.done-location-missing (주소만 빌려 조건이 풀린 모양을 본다) | `finding` | 위치 있는 방문 1건을 찾는 중 + 위치 없는 방문 | `location-tag-note` 없음 · 조회가 끝나도 없음 |
| scan.done-location-missing (주소만 빌려 조건이 풀린 모양을 본다) | `has-location` | 권한 안내 값 없음 · 2건 모두 위치는 있는데 미정(방문의 위치 없음 표시를 뺀다) | `location-tag-note` 없음 |
| scan.done-location-missing | 주소 값 `platform=app` | 앱 · 허용 | 창에 `location-guide-web-note` 없음 · 갤럭시 먼저 |
| scan.done-read-partial | `location-missing` | 읽지 못한 사진 + 저장된 방문 모두 위치 없음 · 권한 안내 값 없음 | 카드 목록 → 첫 기록 안내 → `location-tag-note` |
| scan.done | (기본) | 위치 있는 방문 + 위치 없는 미정 1건 | `location-tag-note` 없음 |
| scan.done-all-unmatched | (기본) · `blocked` · `location-allowed` · `location-limited` | 권한 안내 묶음 | `location-tag-note` 없음 |

- `fx` 모양과 `platform=app` · `guide-iphone` 은 prototype-builder 가 이 묶음의 전체 캡처를 돌리는 때에 함께 찍어(창을 연 모양 포함) 측정 증거 `design/04-build/evidence/` 에 남긴다. `platform=app` 은 개발 서버에서만 먹는 주소 값이다.

**실제 폰 확인:** 갤럭시 카메라의 메뉴 이름 · 순서, 아이폰 설정 경로(공식 문서 본문 미확인), 웹 · 앱의 뒤로 가기, 창을 연 채 휴대폰 설정에 다녀와도 창과 고른 사진이 그대로인지, 글씨 1.3배.

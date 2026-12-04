# 핵심 시나리오

> 표기: 「보조」 = 주 행동이 아닌 곁 행동(screens.json 에는 주 행동만 적는다). 근거 태그는 원본 기획문서(refeat-01~03) 항목이며, 사용자 결정은 `user-decision` 으로 따로 적는다.
> 반응형 기준(user-decision): 지원 폭 360~390px(모바일만, 데스크톱 대상 아님). 한 코드가 창 너비로 배치를 바꾸는 반응형이며, 모든 화면을 mobile(390) · mobile-min(360) 두 크기로 캡처·검수한다. 360에서 글자 잘림·가로 스크롤·겹침이 없어야 한다.

## F1 · 첫 실행 온보딩과 사진첩 스캔 (prd: SCR-01 스플래시·온보딩 · SCR-02 사진첩 스캔 · UF-01 · F3 상세 8)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | onboarding | default | 소개 첫 장(3장 중 1번째)을 읽고 「다음」을 누른다. 사진 고르기 길은 없다. 보조: 「건너뛰기」 → 기록함 | onboarding |
| 2 | onboarding | page-2 | 둘째 장을 읽고 「다음」을 누른다. 보조: 「건너뛰기」 | onboarding |
| 3 | onboarding | page-3 | 셋째 장에서 사진 선안내(웹: 「고른 사진만 읽어요」 취지 — 문구는 /write-copy)를 읽고 「사진 정리 시작하기」로 사진 고르기를 연다. **두 장 이상** 고르면 일괄 만들기로 간다. 웹에서 고르기 창을 닫으면(취소) page-3 에 그대로 머문다. 장 번호는 주소(?page=3)에 replace 로 실려 있어 사진 정리에서 뒤로 돌아오면 그 장이 열린다(Q-045). 보조: 「건너뛰기」 | scan |
| 3-a | onboarding | page-3 | **한 장만** 고르면 빈 기록함(F2-c)과 같이 식당을 확인하는 등록 확인으로 간다 — 한 장이든 여러 장이든 「사진 고르기」는 어디서나 같은 규칙이다 (Q-093, 소개 3장의 「한 장도, 여러 장도 고를 수 있어요」와도 맞는다) | register-confirm |
| 4 | scan | loading | 진행률과 찾은 방문 수를 보며 기다린다 | scan |
| 5 | scan | done | 결과 요약(숫자 + 찾은 방문 썸네일 띠 + 확인 필요가 있으면 「확인 필요 n건은 기록함에서 정할 수 있어요」 사실 한 줄 — Q-042)을 보고 기록함으로 간다. 공개본 첫 실행이면 첫 기록이 스캔으로 생긴 것이므로 done-first-saved 로 열린다(다시 보기로 연 소개에서 기록이 이미 있으면 done) — F12-a 단계 3 | home |
| 6 | home | default | 첫날부터 채워진 기록 카드를 본다 | - |

## F1-a · 소개를 건너뜀 (prd: SCR-01 · F3 상세 8 · AC-F3-17/21)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | onboarding | default | 첫 장(또는 page-2 · page-3 어느 장이든)에서 「건너뛰기」를 누른다. 아무것도 남지 않고, 이력은 대체되어 뒤로 가도 소개로 돌아오지 않는다 | home |

(웹 공개본은 빈 기록으로 시작하므로 F1 단계 6 · F1-a 의 home 은 기록이 생기기 전이면 home.empty 다 — 아래 「공개본 기본 출발」)

## F1-b · 사진 권한 없이 시작 — 앱 기준 (prd: SCR-01 · EX-01 · 웹에서는 닿지 않음)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | onboarding | permission-denied | 직접 올려도 된다는 안내를 읽고 기록함으로 간다. 보조: 「설정에서 사진 접근 허용하기」(`open-photo-settings`) — 실수로 거절한 사람이 권한을 되돌리는 길 (Q-052, 앱 출시 때만 열린다) | home |
| 2 | home | empty | 사진 고르기로 시작할 길을 본다 | - |

## F2 · 음식 사진으로 방문 남기기 — 탭 2회 이하 (prd: SCR-03 기록함 · SCR-04 등록 확인 · UF-02)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 올리기에서 「사진」을 고른다 | register-confirm |
| 2 | register-confirm | default | 식당 후보 3개 중 하나를 탭한다. 등록 확인은 방문 상세로 바뀌어 들어간다(replace — 같은 화면 이력이 쌓이지 않는다, Q-045) | visit-detail |
| 3 | visit-detail | default | 방금 만든 방문을 확인한다. 하단에 토스트 「{식당} 방문으로 남겼어요」 + 되돌리기가 선다 (Q-020 · 결과 토스트 절). 이 브라우저의 첫 기록이면 first-saved — F12-a | - |

올리기 시트 「사진」도 F2-c 와 같은 장수 규칙을 따른다 — 한 장이면 register-confirm, 두 장 이상이면 scan (pc-42 · llm-inferred, F2-c 와 같은 근거). 기록이 있든 없든 「사진 고르기」는 같은 방식으로 움직인다.

(기록함이 비어 있는 home.empty 에서는 올리기 시트가 없고 주 행동 start-photo-pick 한 길이다 — 아래 F2-c)

## F2-a · 위치를 알 수 없는 오래된 사진 (prd: SCR-04 · EX-02 · 2단계 C 묶음)
사진에 위치가 없고 **방금 찍은 사진이 아닐 때**의 길이다(방금 찍은 사진은 F2-a3). 사진에 찍은 시각이 없거나 믿을 수 없을 때(파일 날짜가 고른 순간으로 바뀜 · 지금보다 뒤 시각)도 방금이 아니므로 이 길이다(pc-98). 지금 있는 곳은 그 식당이 아니므로 「지금 위치로 찾기」를 내지 않고 이름 찾기가 주 행동이다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | register-confirm | empty | 식당 직접 찾기를 연다 | register-confirm |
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
| 1 | register-confirm | empty-recent | 「사진에 위치가 없어요」 사실 한 줄을 읽고 주 행동 「지금 위치로 찾기」(`use-current-location`)를 누른다. 단추 곁에 위치 전송 고지 한 줄(`location-send-notice` — 「위치를 보내요 · 저장하지 않아요」 취지, pc-104)이 있어 누르기 전에 읽힌다. 보조 「이름으로 찾기」(`search-place`)도 같은 화면에 있다. 뒤로 가기는 화면을 벗어난다(첫 칸 — F2-b 규칙, 식당 빈 방문이 남는다) | register-confirm |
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
| 4 | visit-detail | unmatched | (나간 뒤) 제목은 「장소를 못 찾음」이고 「확인 필요 n건」에 이 방문이 더해진다. 하단에 토스트 「식당 미정 방문으로 남겼어요」 + 되돌리기(= 이 방문을 만들지 않은 것으로) (Q-020). 이 브라우저의 첫 기록이면 unmatched-first-saved. 이후 식당 정하기(F5-c) · 식당 없이 두기(F5-g) · 지우기(F5-h)를 할 수 있다 | - |

## F2-c · 빈 기록함에서 사진 고르기 — 장수에 따라 길이 갈림 (prd: SCR-03 · SCR-02 · SCR-04 · pc-36)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | empty | 「사진 고르기」(start-photo-pick)로 사진을 고른다. 한 장이면 F2 와 같은 등록 확인으로 간다 | register-confirm |
| 1-a | home | empty | 두 장 이상을 한꺼번에 고르면 일괄 만들기로 간다 | scan |
| 2 | scan | loading | 진행률을 보며 기다린다 | scan |
| 3 | scan | done | 결과 요약(썸네일 띠 · 확인 필요 n건 한 줄 포함 — Q-042)을 보고 기록함으로 간다. 첫 기록이면 저장 안내 한 줄(done-first-saved) | home |

규칙 근거: 한 장 → register-confirm 은 F2(올리기 시트 「사진」), 여러 장 → scan 은 F1 단계 3(onboarding 의 start-photo-pick 이 scan 으로 이어짐)과 같은 처리를 따른다. 원본 기획문서에 빈 기록함 전용 분기가 따로 적혀 있지는 않아 두 기존 길을 합친 것이다 (llm-inferred — 원본 확인이 되면 그것을 따른다).

## F3 · 영수증으로 메뉴 붙이기 (prd: SCR-06 영수증 촬영·결과 · UF-03)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 올리기에서 「영수증」을 고른다 | receipt |
| 2 | receipt | default | 하단 바의 「영수증 찍기」(`take-receipt`, 메인)로 찍거나 「사진에서 고르기」(`pick-receipt`)로 고른다 — 두 버튼은 같은 폭으로 나란히 있고 같은 목적의 두 경로다 (F-REC · 찍는 길은 F3-d, 고르면 바로 읽기 시작) | receipt |
| 3 | receipt | loading | 읽는 동안 기다린다 | receipt |
| 4 | receipt | result | 메뉴·수량·단가 표를 확인한다. 기록함에서 연 결과는 붙일 방문이 아직 없으므로 **위에 방문 줄을 두지 않고**, 주 버튼 이름을 「붙일 방문 고르기」로 한다(방문이 정해진 것처럼 읽히지 않게 — rv-q23, 근거 usability:예측가능성 · writing:원칙8). 누르면 **붙일 방문 고르기** 시트(overlay `visit-picker`)가 올라온다 — 영수증 날짜와 가까운 방문이 맨 위 기본 후보, 줄마다 식당 · 날짜, 끝에 새 방문 줄(`visit-picker-new`). 첫 줄에는 `visit-picker-nearest` 표시가 붙는다. 시트는 식당 빈 방문도 그대로 보인다(영수증은 식당 빈 방문에도 붙는다 — 아래 규칙, rv-q24). 붙일 방문을 고른다 (Q-002) | receipt |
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
영수증을 앱 안에서 찍는다. PRD 의 「가이드 프레임 · 촬영 → 확인 2번 · 재촬영 안내」다. 기록함 올리기 시트 「영수증」, 방문 상세 「영수증 추가」(F3-b) 어느 쪽으로 들어와도 같은 화면 · 같은 흐름이다.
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
| 2-a | receipt | limit-reached | (기록함에서 온 길) 붙일 방문 시트(overlay `visit-picker`, `visit-picker-sheet`)가 올라온다 — result 의 시트와 같은 줄(영수증 날짜를 모르므로 맨 위 기본 후보 표시 `visit-picker-nearest` 는 없다 · 끝에 새 방문 줄). 방문을 고른다 | visit-detail |
| 2-b | visit-detail | editing-no-menu | 고른 방문(방문 상세에서 온 길이면 시트 없이 그 방문)의 고치기가 열려 메뉴를 적는다(F5-f). 메뉴가 이미 있는 방문이면 고치기의 기존 상태 | - |

규칙: 서버가 한 번 limit-reached(`service-limit`)로 답하면 이 기기가 그 사실을 다음 달 1일 0시(한국 시각)까지 기억하고, 그동안 receipt 를 열면 default 대신 limit-reached 로 바로 열린다(login-required 와 같은 열 때 판정 · 사진을 고르기 전에 알린다 · 다음 달이 되면 기억을 버린다, pc-123). 앱이 건수를 세거나 가까워짐을 알리지는 않는다. 새 방문 줄(`visit-picker-new`)로 만드는 방문은(2-a · F3-i 의 login-required 도 같다) 영수증 날짜가 없으므로 지금 시각으로 일시를 정하고, 방문은 고치기를 저장할 때 만들어진다 — 아무것도 적지 않고 나가면 빈 방문을 남기지 않는다(pc-124). 로그인하지 않은 사람은 한도 이전에 F3-i 로 간다. 뒤로 가기 = receipt.default. 근거: usability:오류회복성 · law:손실 회피(찍어 둔 사진 대신 적던 일이 막히지 않게) · prd(저장 안 함 · 월 300건 상한, backend/stage4-ocr-plan.md).

## F3-i · 로그인하지 않고 영수증 진입 (prd: SCR-06 · 4단계 F 묶음 · 결정 2026-11-26 · usability:오류예방 · usability:사용자 주도권)
영수증 읽기는 로그인한 사람만 쓴다. 사진을 고른 뒤 막히지 않게, 영수증 진입을 누르는 순간(receipt 가 열릴 때) 알린다 — default 대신 새 상태 login-required 가 열려 찍기 · 고르기 버튼이 서지 않는다(겹침이 아니라 상태).
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | receipt | login-required | 「영수증 읽기는 로그인하면 쓸 수 있어요」 취지 안내(`login-required-note`)를 읽는다. 주 행동 「카카오로 로그인」(`login-for-receipt`) · 보조 「메뉴 직접 적기」(`add-menu-by-hand`) | login |
| 2-a | login | default | 카카오로 로그인한다(F-로그인 계약 그대로). 끝나면 — 옮기기(migrate 계열)를 지났어도 — 영수증 진입이 있던 receipt 로 돌아온다. 도착은 receipt 를 다시 여는 것과 같아 열 때 판정을 다시 한다: 보통은 default 로 돌아와 바로 사진을 고르고, 이 기기가 이번 달 한도를 기억 중이면 limit-reached 로 바로 열린다(사진을 고른 뒤 막히지 않게, pc-128)(이때 login-required 칸은 도착한 상태(default 또는 limit-reached)로 replace · migrate-done 주 행동은 「영수증 계속」 취지 `finish-migrate-receipt`). 취소 · 오류 뒤 닫아도, 카카오에 다녀온 뒤에도 login-required 로 돌아온다(연 곳 · 방문 id 를 세션 저장소에 남긴다 — pc-119). 방문 상세 길(`for-visit`)에서 로그인한 뒤 그 방문이 지금 보관함에 없으면(옮기지 않기 · 옛 옮기지 않기 기록) 기록함 길의 default 로 돌아오고 한 줄 `for-visit-hidden-note`(「그 방문은 로그인 전 기록에 있어요」 취지)를 알리며 붙일 때는 붙일 방문 시트(`visit-picker`)에서 고른다 — 옮기기를 강제하지 않는다(pc-120) | receipt |
| 2-b | receipt | login-required | (보조 길) 「메뉴 직접 적기」 — 방문 상세에서 온 길이면 시트 없이 그 방문의 고치기, 기록함에서 온 길이면 붙일 방문 시트(overlay `visit-picker`, `visit-picker-sheet` · 맨 위 기본 후보 표시 없음 · 끝에 새 방문 줄)에서 방문을 고른다 | visit-detail |

규칙: 로그인 판정은 열 때 한 번이다. 사진을 읽는 도중 서버가 login-required 로 답하면(로그인이 풀림) loading 칸을 replace 해 같은 상태로 보내되 안내는 「로그인이 풀렸어요 · 다시 로그인한 뒤 사진을 다시 골라 주세요」 취지(`login-required-expired-note`, 픽스처 `session-expired`)로 갈린다(pc-126). 로그인 시트는 login-required 위의 겹침(overlay `login-sheet`)으로 캡처한다(pc-127). 「메뉴 직접 적기」의 새 방문은 F3-g 규칙을 따른다(pc-124). 뒤로 가기 = receipt 를 벗어난다(진입 지점으로). 예시 · 캡처 모드(가짜 응답)에서는 로그인 없이도 default 로 열려 기존 캡처 상태가 그대로이며, login-required 는 `?state=login-required` 로만 캡처한다.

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

**어디서 열어도 같다 (pc-132)**: 후보는 방문 id 로 들고 있으므로 그 식당 빈 방문의 find-place 를 여는 모든 길 — 방문 상세 unmatched(F5-c) · unmatched-kept 의 「식당 정하기」(F5-g) · 「확인 필요」 묶음의 1건 갈래와 목록에서 한 건을 연 갈래(F5-d) · 근처 1건 갈래(F6-b) — 에서 같은 후보가 같은 모양으로 선다. 진입에 따라 보였다 안 보였다 하지 않는다. F5-d · F6-b 의 find-place 단계는 이 절을 가리킨다.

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

## F4-a · 찾는 기록이 없음 (prd: SCR-07 · EX-08)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | search | empty | 검색어를 지운다 | search |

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
| 1 | home | default | 제목이 「장소를 못 찾음」이고 배지가 「확인 필요」인 카드를 연다 | visit-detail |
| 2 | visit-detail | unmatched | 「식당 정하기」를 누른다 (식당 바꾸기 링크 · 「이 식당의 지난 방문」은 없다). 위치가 없는 방문이라 거리순 후보 없이 바로 식당 찾기(find-place)가 열린다 — 주소 ?mode=find-place, 브라우저 뒤로 가기는 방문 상세로 돌아간다 (Q-017 · Q-045). 더 보기(⋯)와 보조 「식당 없이 두기」는 F5-g · F5-h | register-confirm |
| 3 | register-confirm | find-place | 상호명으로 찾아 한 줄을 고른다 | visit-detail |
| 4 | visit-detail | default | 같은 방문에 식당이 채워진 것을 본다. 토스트 「식당을 정했어요」 + 되돌리기 (Q-020). 방문 상세는 이력에 한 칸만 남는다 (Q-045) | - |

(찾는 식당이 없을 때: F2-b 와 같은 find-place-empty 갈래 — EX-11. 단 이미 있는 방문이라 나가도 새로 만들어지는 것은 없고 그 방문 상세로 돌아간다)

방문 상세를 거치지 않고 식당 정하기를 연 길(F5-d 의 1건 갈래 · F6-b 의 1건 갈래)은 고른 뒤 **그 방문 상세로 replace** 한다 — 등록 확인 항목을 방문 상세로 바꾸므로 방문 상세 뒤로 가기는 열었던 기록함(또는 근처)이고, 「식당을 정했어요」 토스트는 그 방문 상세에 선다 (pc-47). 지도 시트에서 연 식당 바꾸기(F7-f)는 이 둘과 다르다 — 돌아가는 곳이 지도이고 식당 단위다 (pc-113).

계약 확인 (Q-001 · Q-017): 위치가 없는 방문의 「식당 정하기」는 거리순 후보를 거치지 않고 **바로 find-place** 로 열린다(단계 2→3 이 하나). 주소에 방문 id 가 있으면 등록 확인은 그 방문의 사진 · 일시 · 위치로 채워진다. 위치가 있는 방문의 「다른 곳인가요?」(F5)는 후보 목록(default)이 맞다.

## F5-d · 「확인 필요」 묶음으로 식당 없는 방문 정하기 (prd: SCR-03 · F4 상세 5 · AC-F4-31 · AC-F4-35)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 「확인 필요 1건」(n = 1) 묶음을 탭한다 — 그 방문의 식당 정하기로 바로 간다 | register-confirm |
| 2 | register-confirm | find-place | 상호명으로 찾아 한 줄을 고른다 (거리순 후보를 거치지 않고 바로 이 상태로 열린다 — Q-017) | visit-detail |

| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 「확인 필요 2건」(n ≥ 2) 묶음을 탭한다 | home |
| 2 | home | needs-check | 식당이 빈 방문 카드만 모은 「확인 필요」 보기에서 한 카드를 탭한다 (확정된 방문 카드는 없다) | visit-detail |
| 3 | visit-detail | unmatched | 「식당 정하기」를 누른다 | register-confirm |
| 4 | register-confirm | find-place | 한 줄을 고른다 | visit-detail |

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
찾는 식당이 목록에 없어도(F2-b · EX-11) 「확인 필요」에서 영영 못 빠지는 일이 없게 끝맺음 길을 둔다. 새 식당은 만들지 않는다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | unmatched | 보조 「식당 없이 두기」(`keep-without-place-button`)를 누른다. 토스트 「확인 필요에서 뺐어요」 + 되돌리기 | visit-detail |
| 2 | visit-detail | unmatched-kept | 제목 「식당 미정」, 배지 「확인 필요」 없음. 기록함의 「확인 필요 n건」 묶음에서 빠진다. 식당 정하기는 보조로 남아 언제든 다시 정할 수 있고(F5-c), 주 행동은 「기록함으로」 | home |

## F5-h · 식당 빈 방문을 고치거나 지우기 (prd: SCR-05 · Q-005)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | unmatched | 더 보기(⋯)에서 고치기(날짜 · 시각 — 「이 시각은 사진을 찍은 때가 아닐 수 있어요」를 바로잡는다) 또는 지우기를 연다 | visit-detail |
| 2 | visit-detail | unmatched | 지우기를 확인하면 방문이 사라진다. 기록함에 토스트 「방문을 지웠어요」 + 되돌리기 | home |

## F6 · 점심 전 근처에서 가본 곳 열기 (prd: SCR-12 근처에서 가본 곳 · UF-10)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | home | default | 「근처에서 가본 곳」을 연다 (식당이 정해진 방문이 1건 이상일 때만 진입을 낸다 — UF-10 사전조건. 기록이 없는 home.empty 에는 내지 않는다) | nearby |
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
| 2 | home | default | (기록은 있으나 모두 식당 빈 방문인 경우) 「근처에서 가본 곳」을 연다 | nearby |
| 3 | nearby | no-places | 「기록함에서 식당을 정하면 여기에 보여요」 취지의 안내를 읽고 주 행동 open-needs-check 를 누른다. 규칙은 F5-d 의 「확인 필요」 묶음과 같다 — 식당이 빈 방문이 1건이면 그 방문의 식당 정하기로 바로 간다 | register-confirm |
| 3-b | nearby | no-places | (식당이 빈 방문이 2건 이상) open-needs-check 를 누르면 기록함의 확인 필요 보기로 간다 | home |
| 4 | home | needs-check | (3-b 이후) 식당이 빈 방문을 골라 식당을 정한다 (F5-d 의 2건 이상 갈래로 이어짐) | - |
| 4-a | register-confirm | find-place | (3 이후) 상호명으로 찾아 한 줄을 고른다 | visit-detail |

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
| 1 | home | default | 기록함 상단의 지도 아이콘을 누른다 (보조 행동 — 목록이 보이는 default · needs-check · demo-edited · error 에 같은 상단으로 선다. 기록이 없는 empty 에서는 지도 · 검색이 없고 사진 고르기가 먼저다, Q2-016) | map |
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
| 1 | map | loading | 지도를 불러오는 동안 기다린다 (누를 행동 없음) | map |
| 2 | map | default | 핀이 있는 내 식당이 모두 화면 안에 들어오게 맞춰진 지도를 본다. 가까운 핀은 숫자 묶음 핀(`map-cluster`)이다. 묶음의 숫자는 **식당 수**다(방문 수가 아니다 — pc-111) | map |
| 3 | map | default | 묶음 핀을 누르면 그 묶음이 한 번에 보이게 확대돼 낱개 핀으로 풀린다 (시트는 열리지 않는다). 확대로 풀리는 묶음일 때만 이렇게 한다 — 풀리지 않는 묶음은 단계 5 | map |
| 4 | map | default | 낱개 핀을 누르면 핀 시트가 열린다 (F7 단계 1 · 2) | place-detail |
| 5 | map | default | 최대 확대에서도 풀리지 않는 묶음 핀(`map-cluster-same`)을 누르면 확대 없이 목록 시트(`cluster-sheet`)가 열리고, 식당 줄(`cluster-row`)을 누르면 그 식당의 식당 상세로 간다 (핀 시트를 거치지 않음). 풀리지 않는 묶음 = 좌표가 같거나 몇 m 차이라 최대 확대에서도 화면에서 다시 묶이거나 포개지는 묶음이다(pc-110) | place-detail |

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
| 3 | map | default | (연결이 돌아온 경우) 지도가 열린다 | - |

원인 처리 (pc-112): SDK 파일 불러오기 실패는 브라우저가 원인을 알려 주지 않는 일이 많다 — **원인을 가를 수 없으면 네트워크 문제로 본다.** 네트워크(원인 모름 포함)는 「다시 시도」가 서버를 실제로 다시 부른다. 다시 눌러도 낫지 않는 원인(키 · 등록하지 않은 도메인 · 사용량 한도)은 누르면 서버를 다시 부르지 않고 안내를 갱신해 반응한다(안내 줄이 잠깐 다시 강조됨 · pc-107 과 같은 방식 · 단추는 막지 않는다). 사용량 한도는 다음 날까지 낫지 않으므로 「오늘은 지도를 열 수 없어요」 취지 문구를 쓴다(문구 /write-copy). 어느 원인이든 상단 뒤로가 기록함으로 나가는 길이다.

## F8 · 재방문 알림으로 지난 평가 떠올리기 — 목업 (prd: SCR-11 재방문 알림 · SCR-05 방문 상세 · UF-04 · UF-06 · Layer 3 회상 · 사용자 결정 2026-12-03)
지난 방문에 평가가 있으면 알림이 메뉴와 평가를 함께 보여 주고 다시 묻지 않는다(F8). 평가가 없을 때만 평가 액션 3종으로 묻는다(F8-e). 웹에서 닿지 않는 앱 기준 목업이다 — `?state=` 로만 연다.
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | revisit-notification | default | 잠금화면 알림의 한 문장에서 지난 메뉴와 그때 남긴 평가(이유가 있으면 최대 1개 — 여럿이면 SCR-12 근처 목록과 같은 정해진 순서의 첫째)를 읽는다 — 평가 액션 3종은 없다 (평가가 있는 방문 = 그 식당의 가장 최근 방문 · 근처 목록 줄과 같은 방문) | revisit-notification |
| 2 | revisit-notification | default | 알림을 탭한다 (F8-a) | visit-detail |

## F8-e · 지난 방문에 평가가 없을 때 알림에서 바로 평가 (prd: SCR-11 · F6 ② 알림에서 바로 응답 · UF-06)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | revisit-notification | unrated | 잠금화면 알림의 지난 메뉴 한 문장을 읽는다 — 평가가 없는 방문이다 | revisit-notification |
| 2 | revisit-notification | unrated | 알림을 펼쳐(`notification-expand`) 나온 평가 액션(좋음·보통·별로) 중 하나를 누른다. 액션이 「지난 방문」에 대한 평가임이 안내로 밝혀져 있다 | revisit-notification |
| 3 | revisit-notification | rated | 저장 확인을 본다 (unrated 에서만 닿는다) | - |

## F8-a · 알림을 탭해 방문 상세로 (prd: SCR-11 · UF-04)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1a | revisit-notification | default | 평가가 있는 방문의 알림을 탭한다 (주 행동 open-notification) | visit-detail |
| 1b | revisit-notification | unrated | 평가가 없는 방문의 알림을 탭한다 (주 행동 open-notification) | visit-detail |
| 1c | revisit-notification | rated | 방금 평가를 남긴 뒤 알림을 탭한다 (보조 행동 — rated 의 주 행동은 없음 · 같은 방문을 가리킨다) | visit-detail |
| 2a | visit-detail | rated-with-reasons | 출발이 default(평가 있는 방문)이고 이유가 있을 때 — 과거 메뉴와 평가 · 이유를 본다 | - |
| 2a' | visit-detail | rated | 출발이 default(평가 있는 방문)이고 평가만 있을 때 — 과거 메뉴와 평가를 본다(이유 없음) | - |
| 2b | visit-detail | default | 출발이 unrated(평가 없는 방문)일 때 — 과거 메뉴를 보고 평가는 비어 있다 | - |
| 2c | visit-detail | rated | 출발이 rated(방금 평가함)일 때 — 방금 남긴 평가를 본다(이유 없음) | - |

## F8-b · 방문 상세에서 한 줄 평가 (prd: SCR-05 · UF-06 ①)
| 단계 | 화면 id | 상태 | 사용자 행동 | 다음 화면 id |
|---|---|---|---|---|
| 1 | visit-detail | default | 하단 평가 칩(좋음·보통·별로) 중 하나를 누른다 — 미평가가 기본이고 독촉하지 않는다 (보조) | visit-detail |
| 2 | visit-detail | default | 같은 칩을 다시 누르면 미평가로 돌아간다 | - |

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
| 2 | settings | default | 기록을 내보낸다 — 그 자리에서 바로 내려받고 결과 토스트(`export-toast`)가 선다 (모든 화면의 「기록 내보내기」와 같다, Q2-017) | settings |
| 3 | settings | default | 「기록 전체 삭제」를 누르면 첫째 확인(delete-all-confirm)이 뜬다 — 지워지는 것(방문 n건 · 사진 n장)과 되돌릴 수 없음을 알린다. 로그인 상태(signed-in)에서는 계정 기록만 지운다 — 계정에 보관한 기록(서버)과 이 기기 안의 이 계정 기록 · 사진을 지우고 다른 기기에서도 사라지며, 계정과 로그인 · 이 브라우저에 남겨 둔 로그인 전 기록은 남는다고 같은 틀(지워지는 것 / 남는 것 / 되돌릴 수 있나)로 알린다(delete-all-confirm-signed-in — 결정 11 · pc-70, F17-a). 로그아웃 상태(default)에서는 지금 보이는 로그인 전 기록만 지우고, 이 기기에 가려 둔 계정 기록이 있을 때만 창의 「남는 것」에 그 줄이 선다(F17-b). 내보내기는 지금 보이는 기록만 담는다. 「취소」하면 기록은 그대로다 | settings |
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
| 사진첩 전체 자동 정리 | scan · default (**주소 전용 앱 기준 상태 — 웹에서는 닿는 길이 없다**, Q-023) | `scan-all-button` | app-soon-scan-all | 웹은 사진첩 전체를 읽을 수 없음 (사용자가 고른 사진 읽기 start-photo-pick 은 웹에서 동작). 소개 3장 · 빈 기록함 · 올리기 시트 모두 사진을 고르면 바로 scan.loading 이나 등록 확인으로 가서 scan.default 를 지나지 않는다 |

웹에서 사진 접근 권한 줄(옛 `photo-permission-row`)은 두지 않는다 — 웹은 사진을 고를 때마다 허용되고 따로 관리할 권한이 없어, 「준비중」으로 보이면 사진 기능이 안 되는 것으로 읽힌다 (pc-29). 앱 기준 설정에는 남는다.

이 밖에 계약 안에서 웹 불가로 본 것: 없음. 위치(nearby)는 브라우저 위치 허용으로, 내보내기는 파일 내려받기로, 공유는 공유 창 없을 때 share-fallback(F7-a)로 웹에서 동작한다. 설정의 위치 권한 줄(testid `location-permission-row`)은 웹에서 동작하는 줄이다 — 값 칸에 브라우저 위치 허용 상태(허용됨 · 묻는 중 · 막힘)를 보이고 준비중 배지·팝업은 없다. 막힘일 때는 브라우저 설정에서 풀어야 한다는 한 줄을 곁에 둔다(문구는 /write-copy). onboarding.permission-denied 는 앱 기준 상태로만 두고 웹에서는 닿지 않는다 — 웹에서 사진 고르기 창을 닫으면 onboarding.page-3 에 그대로 머문다 (pc-30).

**웹에서 닿지 않는 앱 기준 목업**: revisit-notification 전 상태 · onboarding.permission-denied · scan.default. `?state=` 로만 열며 해당 화면의 purpose 에도 같은 사실을 적었다 (pc-31). [2026-11-21 F11] login.migrate · login.loading 은 이 목록에서 뺐다 — 카카오 로그인이 실제로 돌아 웹에서도 닿는 실제 상태다(다만 캡처 · 검수는 실제 로그인 없이 가짜 세션으로 연다).

## 비활성 요소의 상태 (화면별)
「준비중 요소」 = 어두운 보조 색 + 「준비중」 배지, 네이티브 disabled 가 아니라 눌림 가능(탭하면 위 팝업). 기록이 바뀌거나 이동하지 않는다.

| 화면 · 상태 | 준비중 요소 | 보이는 것 | 누르면 |
|---|---|---|---|
| settings · default | 알림 줄 (`notification-row`) | 줄 오른쪽 「준비중」 배지, 값 칸 없음 | 알림 이름이 끼워진 app-soon-dialog |
| settings · default | 계정 줄 (`account-row`) | (2026-11-21 F11) 더 이상 준비중이 아니다 — 「준비중」 배지 없이 보통 활성 줄. 로그인 후에는 닉네임 읽기 줄 + 「로그아웃」 줄로 바뀐다 | 로그인 시트(login)가 열린다 |
| scan · default (주소 전용) | 사진첩 전체 자동 정리 (보조 줄, 주 행동 start-photo-pick 아래) | 비활성 보조 색 + 「준비중」 배지 | app-soon-dialog |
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
| 1 | scan | default | (앱 기준 · 주소 전용 — 웹에서는 이 화면으로 오는 길이 없다, Q-023) 「사진첩 전체 자동 정리」(준비중)를 누르고 안내를 읽고 닫는다. 사진을 직접 고르는 길(start-photo-pick)은 그대로 쓸 수 있다 | scan |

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
| 3 | onboarding | default | 소개를 다시 읽는다. 설정에서 일부러 연 사람은 끝나면 설정으로 돌아오리라 기대하므로 다시 보기로 연 소개의 「건너뛰기」는 설정으로 돌아간다(이력은 설정 칸까지 되감겨 뒤로 가도 소개로 돌아오지 않는다 — 화면 이력 규칙 rv-q42). 마지막 장 「사진 정리 시작하기」는 평소처럼 사진 고르기 → scan 으로 이어지고, 고르기를 닫으면 page-3 에 머문다 (pc-26, 근거 usability:사용자 주도권) | settings |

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
- 그래서 처음 들어온 사람은 onboarding(F1) → (건너뛰기 또는 permission-denied 앱 기준) → **home.empty** 로 들어가고, 첫 기록은 home.empty 의 주 행동 start-photo-pick 으로 만든다(F2 단계 1 의 올리기 시트 대신 — 같은 register-confirm 으로 이어짐). 기록이 없으니 「근처에서 가본 곳」 · 지도 아이콘은 보이지 않는다 (F6-b · F7-b).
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
- **도착 상태 (pc-40 · pc-48)**: 기본은 home.default(기록함 기본 보기). 「확인 필요」 보기(home.needs-check)는 기록함 위에 한 칸(`?view=needs-check`) 쌓이지만 **기록함 항목으로 세지 않는다** — 「기록함으로」의 history.go(-n) 은 needs-check 칸을 지나 그 아래 기록함 기본(home.default)까지 간다. 묶음 보기로 되돌리지 않으며 남은 방문은 「확인 필요 n건」 묶음에서 다시 연다. 방문 상세에서 상단 <로 돌아오면 needs-check 가 그대로 열린다.
- **확인 필요가 0건이 되면 (pc-48)**: 식당 정하기 · 「식당 없이 두기」(F5-g) · 지우기로 마지막 남은 방문이 묶음에서 빠진 뒤 home.needs-check 로 돌아오면 빈 카드를 보이지 않고 home.default 로 바꿔(replace) 연다.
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
| 1 | home | login-nudge | (로그인한 적 없고 기록 3건 이상) 목록 위 보조 띠 「기록을 지키려면 로그인해 두세요」(`login-nudge-banner`)를 본다. 닫거나 누를 때까지 보이고, 닫으면(`login-nudge-dismiss`) 다시 뜨지 않고 기록함에 머문다. 확인 필요 묶음 · 근처 진입이 있으면 그 아래 · 목록 바로 위에 서며, 보조 요소가 겹쳐 첫 카드가 첫 화면 아래로 밀리면 띠가 그 열기에서만 접힌다 | home |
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
| 1 | home | policy-notice | (공지 기간 안 · 이 브라우저에서 그 변경 건을 아직 접지 않음) 기록함에 들어오면 목록 위에 변경 안내 띠(`policy-notice-band`)가 서 있다. 방문 카드와 올리기 단추를 가리지 않는다. 기록이 없으면 policy-notice-empty 로 같은 띠가 빈 기록함 위에 선다 | home |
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
- **자리와 순서(pc-137).** 본문 순서는 ① 예시 띠 ② 확인 필요 묶음 ③ 근처 진입 ④ 보조 띠 묶음 ⑤ 목록이고, 변경 안내 띠는 ④ 묶음의 맨 위 쪽이다 — ④ 안에서 위에서부터 계정 지워짐 한 줄 > 변경 안내 띠 > 나머지 기존 띠 하나. 확인 필요 묶음보다 위로 올리지 않는다. 기존 보조 띠 넷은 한 번에 하나만 서고, 변경 안내 띠는 따로 한 줄이라 그 하나와 함께 설 수 있다(home purpose 의 F11 절과 같은 말).
- **360×800 끝 규칙(pc-138).** 첫 방문 카드가 첫 화면 아래로 밀리면 권유 띠 > 로그아웃 안내 > 올리지 못한 기록 순으로 접고 변경 안내 띠 · 계정 지워짐은 접지 않는다. 접을 기존 띠가 없는데도 밀리면 ③ 근처 진입을 그 열기에서 접고(닫은 것으로 세지 않음), 그래도 밀리면 받아들인다 — 더 접지 않고 스크롤 한 번으로 닿게 하며 측정 높이를 build-log 에 기록한다.
- **서는 곳 · 서지 않는 곳(pc-138).** 서는 곳: 목록이 보이는 전체 보기 · 빈 기록함 중 empty · `account-deleted-empty` · `logged-out-faint` — 빈 계열은 360 첫 화면 안에 start-photo-pick 이 남아야 한다. 서지 않는 곳: 큰 로그아웃 안내 `logged-out`(안내를 닫거나 로그인하면 empty 에서 선다) · 확인 필요 보기(`?view=needs-check`) · 예시 모드(`?demo=1`) · loading · error(저장 불가 안내가 더 급함). 주 행동은 띠가 없을 때와 같다 — 띠는 정보다.
- **변경 건이 둘 이상 기간 안(pc-140).** 띠의 대상 건은 하나 — 접지 않은 건 중 아직 시행되지 않은 건의 시행일이 가장 이른 건, 없으면 시행된 건 중 시행일이 가장 늦은 건. 닫기 · 보기 뒤 다음 건은 그 열기 동안 서지 않고(띠 자리가 비고 목록이 올라온다) 다음 열기부터 선다. 같은 문서의 건이 겹치면 설정 보조 문구 · 문서 요약은 그 문서의 건 중 같은 규칙의 한 건을 따른다(접음과 무관).
- **날짜 한 값(pc-142).** 시행일은 변경 건 데이터의 한 칸이다. 처리방침 문서의 시행일 줄 · 띠 · 설정 보조 문구 · 요약 · build-log 의 배포 전 확인 항목이 모두 그 값에서 나온다(문서 시행일 줄도 데이터를 따른다). 배포 전 확인(코디네이터 · 배포 허락 직전): 배포 예정일(한국 시각)로 시행일 = 배포일 + 7일 이상인지 데이터 값을 대조하고 다르면 그 한 칸만 고친다. 미루면 공지 시작일(시행일 − 7)도 함께 밀린다.
- **시행 전 본문 판(pc-141).** 시행 전 공지 기간에도 본문은 새 판이고 요약이 「○월 ○일부터 이렇게 바뀌어요」 + 「그날 전까지는 지금 처리방침이 적용돼요」 + 지금 판은 문의처로 요청을 말한다. 「이전 처리방침」 표현은 시행 뒤(`after-effective`)부터만 쓴다.
- **캡처 픽스처(한국 시각 고정 시계):** `before-effective`(시행 전) · `after-effective`(시행 뒤 7일 안). 360×800 조합: `before-effective-stack`(확인 필요 묶음 + 근처 진입 + 다른 띠 한 개 + 변경 안내 띠) · `before-effective-no-fold`(계정 지워짐 + 변경 안내 + 확인 필요 묶음 + 근처 진입) · 빈 계열 `before-effective-empty` · `account-deleted-empty` · `logged-out-faint`. 기간 밖은 기존 칸이다. 약관 픽스처는 실제 약관 변경 건이 생길 때 연다.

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
| settings.signed-in | `deleted-bundle-remain` | 새 계정으로 로그인 · 이 기기에 지워진 계정 기록이 남음 | 같은 줄 `summary-account-deleted` 와 두 보조(전용 내보내기 `export-deleted` 의 범위 줄이 지워진 계정 기록임을 말하고 일반 `export-data` 와 가려 읽히는가) (pc-86 · pc-92) |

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
| 식당 없이 두기 | visit-detail · unmatched | keep-without-place-toast | visit-detail.unmatched-kept · 「확인 필요에서 뺐어요」 | 확인 필요로 복귀 (같은 방문 상세에 머문다) |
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
- 「확인 필요」 보기(needs-check)는 기록함 항목으로 세지 않는다 (F13 · pc-48).
- 방문 상세를 거치지 않고 연 식당 정하기(F5-d 1건 · F6-b)는 고른 뒤 그 방문 상세로 replace 한다 (pc-47).
- 지도 「지도에 없는 식당」 시트에서 연 식당 바꾸기(F7-f · pc-113)는 방문 상세를 거치지 않는 **식당 단위** 길이다: 고르면 register-confirm 칸을 거두고 지도로 돌아와(지도가 두 칸 쌓이지 않게 지도 칸까지 되감아 다시 그림 · 칸이 없으면 replace) 그 식당 핀을 보여 주고 결과 토스트를 띄운다. 고르지 않고 나가면(상단 뒤로 · 브라우저 · 제스처 · find-place 뒤로 가기 · 찾는 식당 없음 뒤) 지도로 돌아오고 unplaced-sheet 가 열린 채이며 방문은 바뀌지 않는다.
- 설정에서 연 소개(`?from=settings`, F11 단계 3)의 「건너뛰기」와 마지막 장에서 사진 정리로 가지 않고 소개를 마치는 길(있다면)은 설정으로 replace 하지 않고 **goBackTo(설정)** 로 이력을 설정 칸까지 되감는다 — 이력이 [설정, 설정]으로 쌓여 뒤로 가기를 두 번 눌러야 하는 일이 없다 (rv-q42, Q-045 와 같은 모양). 설정 칸이 이력에 없으면 설정을 replace 로 연다.
- 정책 문서 화면(policy-document)에서 이력에 앞 화면이 없으면 뒤로 가기는 설정을 replace 로 연다 (pc-50).
- 고치기(editing) 중 브라우저·제스처 뒤로 가기도 상단 <와 같은 미저장 이탈 확인(leave-confirm)을 거친다 (Q-021).
- 영수증 촬영 (F-REC · F3-d · pc-55): receipt.default 가 기준 칸이다. camera 는 default 위에, camera-review 는 camera 위에 쌓이고, 「이 사진 쓰기」 · 휴대폰 카메라 사진 · 사진 고르기는 이력을 default 칸까지 되감은 뒤 loading 을 쌓으며 result · error 는 그 loading 을 replace 한다(loading 그만두기 · result · error 뒤로 가기 = default). 카메라를 못 쓰면 camera 칸을 이유별 상태로 replace 한다. 자세한 규칙은 F3-d.
- 로그인 시트 (Q2-003): 모달 라우트다 — 열면 설정 위에 로그인 칸 하나가 쌓이고 뒤 설정은 그대로 남는다. 닫기 · 어둠 누르기 · 끌기 · Esc · 브라우저 뒤로 가기는 모두 시트 닫힘이 끝난 뒤 그 한 칸을 걷어 낸다. 시트 안 약관 링크의 문서 화면은 그 위에 쌓이고, 뒤로 가면 시트가 열린 설정이다. `/login` 을 앞 칸 없이(주소로 직접 열거나 새로고침) 열면 뒤에 설정을 그려 놓고 시트를 올리며 닫기는 설정으로 replace 한다 (pc-60). **카카오 복귀 (pc-71):** 카카오로 나가기 전에 시트를 연 곳(설정 · 기록함)을 세션 저장소에 남기고, 돌아오면 그 화면을 먼저 그린 위에 시트를 올린다. 처리를 마치면 돌아온 칸을 연 곳 주소로 replace 해 뒤로 가기가 카카오 화면이나 끝난 로그인으로 가지 않게 한다. loading 에서 새로고침하면 로그인이 끝났으면 다음 단계로 · 아니면 default 로 간다. 결과 없이 돌아오면(브라우저 뒤로 가기) cancelled 로 둔다. 이미 로그인된 채 `/login` 에 닿으면(브라우저 뒤로 가기 포함) 시트를 열었던 화면으로 replace 한다 — 연 곳을 모르면(주소로 직접 열기 등) 설정으로. 옮기기를 지난 뒤의 도착은 기록함이고(기록함 칸을 새로 쌓는다), 그 뒤 뒤로 가기로 낡은 `/login` 칸에 닿으면 이 규칙대로 연 곳으로 간다 — 옮기기를 지난 도착과 부딪치지 않는다. 옮기기가 끝나지 않았으면 이어 옮기기 시트를 연다.
- 「전체 보기」(`back-to-all`): 브라우저 뒤로 가기와 같은 일이지만 앞 칸이 기록함 기본이 아니면(`?view=needs-check` 를 주소로 직접 열었거나 새로고침) home.default 로 replace 한다 — 앱 밖으로 나가지 않는다 (pc-60).

## 설정 「정보」 구역과 문서 화면 (Q-012)
- 설정 맨 아래 「정보」 구역: 개인정보 처리방침(`privacy-row`) · 이용약관(`terms-row`) → policy-document(default · terms), 문의하기(`contact-row`, mailto 외부 링크 표시), 앱 버전(`version-row`, 값만).
- 로그인 시트 약관 안내의 두 문서 이름은 밑줄 링크(`terms-link` · `privacy-link`)로 policy-document 를 연다. 본문 초안은 /write-copy 가 쓴다 (법률 검토는 별도 — 출시 전 필요).
- 영수증 고지(`receipt-ocr-notice`)에 처리방침 링크를 걸지는 정하지 않았다 (이번 라운드 범위 밖).

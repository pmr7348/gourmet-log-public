# quality-r1 — 영역별 보기

`issues.md` 의 뿌리 이슈 118건을 대표 영역별로 다시 묶었다. 같은 Q-id 는 한 영역에만 둔다 — 다른 영역 원본이 섞인 이슈는 「걸친 영역」에 적었다. 순서는 심각도순.

| 영역 | 뿌리 이슈 | 심각도 |
|---|---|---|
| ux (사용성) | 38 | Critical 0 · Major 12 · Minor 21 · Polish 5 |
| flow (흐름) | 16 | Critical 3 · Major 8 · Minor 5 · Polish 0 |
| writing (문구) | 24 | Critical 0 · Major 0 · Minor 22 · Polish 2 |
| visual (시각) | 27 | Critical 0 · Major 1 · Minor 13 · Polish 13 |
| graphic (그래픽) | 10 | Critical 0 · Major 1 · Minor 5 · Polish 4 |
| responsive (크기 대응) | 3 | Critical 0 · Major 0 · Minor 2 · Polish 1 |

## ux (사용성) — 38건

| Q-id | 심각도 | 대상 | 요약 | 원래 id | 걸친 영역 | 담당 |
|---|---|---|---|---|---|---|
| Q-004 | Major | visit-detail.default · F2#3→#4 | 직접 고른 방문은 식당을 바꿀 길이 없다(「다른 곳인가요?」는 자동으로 정한 방문에만) — 한 번 잘못 누르면 지우고 다시 올려야 한다 | B-012 · F-009 | flow | structure-builder · ux-writer · prototype-builder |
| Q-005 | Major | visit-detail.unmatched · F5-c#1 · F2-b#2 | 식당을 정하지 못한 방문(unmatched)에는 더 보기가 없어 지우기·고치기를 못 하고, 식당이 목록에 없으면 「확인 필요」에서 영영 못 빠진다 | B-013 · F-008 | flow | structure-builder · prototype-builder |
| Q-006 | Major | home.error · visit-detail.save-blocked | 저장이 막힌 상태 안내가 평범한 회색 한 줄뿐 — 원인과 할 일(기록 내보내기)이 없어 데이터 손실 신호가 약하다 (기록함 · 방문 상세) | A-041 · B-033 | - | rules-builder · ux-writer · prototype-builder |
| Q-007 | Major | visit-detail.default.delete-confirm · settings.default.delete-all-confirm · settings.default.delete-all-final · F5#8 · F9#4→#5 · demo#2 · home.demo-edited.demo-exit-confirm | 확인 창 버튼 순서·배치·간격이 창마다 다르다(아래 칸이 위험 행동이었다 안전 행동이었다 · 세로/가로 섞임 · 버튼 틈 0 · 취소 윤곽이 안 보임) | B-020 · B-021 · C-046 · F-025 · A-039 | visual · flow · responsive | rules-builder · ux-writer · prototype-builder |
| Q-009 | Major | visit-detail.editing | 고치기 화면에서 메뉴 줄을 지우거나 더할 수 없다 — 메뉴 0줄이면 메뉴 칸 자체가 사라진다 | B-037 | - | ux-writer · prototype-builder |
| Q-011 | Major | receipt.result · receipt.loading | 영수증 읽기 중·결과 화면에 고른 영수증 사진이 아니라 고정 그림이 보여, 흐릿하게 읽힌 값을 원본과 비교할 수 없다 | C-006 · C-005 | - | prototype-builder |
| Q-012 | Major ⚑ | settings.default · login.default | 설정에 개인정보 처리방침·이용약관·문의·버전이 없고, 로그인 시트의 약관 안내도 링크가 아니라 동의 내용을 읽을 길이 없다 | C-040 · A-012 | - | rules-builder · prototype-builder |
| Q-013 | Major | map.default | 지도의 현재 위치 버튼이 눌리는 모양인데 아무 일도 하지 않는다(내 위치 점도 없음) | D-001 | - | prototype-builder |
| Q-015 | Major | revisit-notification.rated | 재방문 알림에서 평가한 뒤 무엇을 골랐는지 안 보이고(목업 데이터 rating 비어 있음), 잘못 고른 평가를 바꾸거나 기록으로 갈 길이 없다 | D-025 | - | prototype-builder |
| Q-016 | Major | nearby.no-location | 위치를 다시 켜는 유일한 길 「위치 허용하기」 링크가 높이 19 로 손가락 터치 영역에 한참 못 미친다 · 링크가 글 폭을 좁혀 360 에서 구 중간이 꺾인다 | D-042 · D-043 | responsive | prototype-builder |
| Q-024 | Major | login.default | 로그인 시트에 가입하면 무엇이 좋은지가 없다 — content.json 의 sheet-body(「기기를 바꿔도 기록이 남아요」)를 그리지 않는다 | A-010 | - | rules-builder · prototype-builder |
| Q-025 | Major | register-confirm.empty | 등록 확인 빈 화면이 「위치 없음」과 「위치는 있는데 근처 후보 0곳」을 같은 문구로 보내, 위에 위치가 보이는데 아래는 위치를 모른다고 말한다 | B-001 | - | ux-writer · prototype-builder |
| Q-036 | Minor | register-confirm.default · search.results · settings.default · map.default.pin-sheet · nearby.default · place-detail.default · visit-detail.editing | 누를 수 있는 줄에 눌림 신호(›·선택 원)가 없고, 반대로 못 누르는 칩이 눌려 보인다 · 날짜·시각 칸에 달력·시계 신호가 없다 · 후보 행은 두 번 누름도 안 막는다 | B-004 · C-022 · C-038 · D-009 · D-032 · C-029 · B-040 | visual | rules-builder · prototype-builder |
| Q-038 | Minor | register-confirm.find-place-empty · search.results · search.loading · search.empty | 검색칸에 지우기(×) 단추가 없다 — 다른 말로 찾으려면 글자를 하나씩 지우거나 맨 아래 「검색어 지우기」까지 가야 한다 | B-009 · C-019 | - | prototype-builder |
| Q-041 | Minor | settings.default.delete-all-final · F9#4 | 되돌릴 수 없는 전체 지우기 확인 창 두 장 어디에도 「먼저 기록 내보내기」 길이 없다 | C-048 · F-033 | flow | ux-writer · prototype-builder |
| Q-042 | Minor | scan.done · F1#5→#6 · F2-c2#3→#4 | 사진첩 정리 완료가 숫자 한 줄뿐 — 어떤 방문을 찾았는지, 확인 필요가 몇 건인지 안 보이고 기록함에서도 새 방문 표시가 없다 | A-025 · F-019 | flow | structure-builder · ux-writer · prototype-builder |
| Q-044 | Minor | visit-detail.first-saved · F8#1 ↔ F8-a#2 | 예시 데이터의 방문 횟수가 화면마다 어긋난다(첫 저장인데 「3번째」 · 알림 3번째 ↔ 상세 「처음」 ↔ 근처 1번 방문) | B-032 · F-028 | flow | prototype-builder |
| Q-046 | Minor | map.empty · map.error | 지도 빈 화면·오류에 「미식 지도」 제목이 없어 어느 화면인지 모른다 | D-011 · D-014 | - | prototype-builder |
| Q-051 | Minor | onboarding.page-3 | 소개 3장에서 안심 상자가 「무엇을 하는지」 설명보다 먼저 와 순서가 뒤집혔다 | A-004 | - | prototype-builder |
| Q-052 | Minor | onboarding.permission-denied | 권한 거부 화면에 권한을 다시 켤 길(설정에서 허용하기)이 없다 (앱 기준 상태) | A-009 | - | ux-writer · prototype-builder |
| Q-055 | Minor | scan.loading | 스캔 중 큰 「64%」가 무엇의 비율인지 라벨이 없어 「찾은 방문 7건」과 관계가 안 읽힌다 | A-024 | - | ux-writer · prototype-builder |
| Q-056 | Minor | scan.done-first-saved | 스캔 첫 저장 안내에는 방문 상세와 달리 「기록 내보내기」 링크가 없다 | A-026 | - | ux-writer · prototype-builder |
| Q-057 | Minor | home.needs-check | 확인 필요 보기의 두 행이 날짜 말고는 구별 단서가 없다 | A-033 | - | ux-writer · prototype-builder |
| Q-064 | Minor | visit-detail.unmatched | 식당 미정 방문의 메뉴 칸에 「영수증 추가」가 없는데 이유를 알려 주지 않아 막다른 칸처럼 보인다 | B-028 | - | ux-writer · prototype-builder |
| Q-066 | Minor | visit-detail.editing-invalid | 입력 오류가 여러 곳일 때 요약·첫 오류로 이동이 없고, 셋째 오류는 하단 바에 가리며 수량 오류 문구 위치가 모호하다 | B-042 | - | ux-writer · prototype-builder |
| Q-067 | Minor | receipt.result | 흐릿하게 읽힌 영수증 줄은 지우기만 되고 값을 고칠 수 없다 | C-007 | - | prototype-builder |
| Q-069 | Minor | receipt.result | 영수증 결과가 통째로 틀렸을 때 다른 사진을 다시 고를 길이 화면에 없다 | C-010 | - | prototype-builder |
| Q-070 | Minor | search.default | 최근 검색어를 하나씩·전체 지울 방법이 없다 | C-015 | - | prototype-builder |
| Q-071 | Minor | search.default | 검색 첫 화면의 방문 목록에 구역 머리가 없어 최근 기록인지 검색 결과인지 알 수 없다 | C-016 | - | ux-writer |
| Q-074 | Minor | place-detail.default | 식당 상세에 분류(한식·냉면)와 위치(지도에서 보기)가 없다 | C-028 | - | prototype-builder |
| Q-079 | Minor | map.default | 지도 핀에 방문 수 숫자만 있고 식당 이름이 없어 하나씩 눌러 봐야 안다 | D-002 | - | rules-builder |
| Q-084 | Minor | revisit-notification.default | 재방문 알림의 핵심인 평가 3종이 접힌 상태에서 안 보이고 펼칠 단서가 없으며 목업 안내도 펼친 뒤에만 나온다 | D-019 | - | ux-writer |
| Q-087 | Minor | nearby.default | 근처 목록이 어디를 기준으로 잰 거리인지 말하지 않는다 | D-031 | - | ux-writer |
| Q-100 | Polish | home.needs-check | 확인 필요 보기에서 과업(식당 정하기)보다 머리 아이콘과 하단 「올리기」가 더 눈에 띈다 | A-035 | - | rules-builder |
| Q-102 | Polish | home.default.upload-sheet | 올리기·로그인 시트에 닫기(X) 버튼이 없고 핸들·바깥 누르기만 있다(더 보기·공유 시트도 같음) | A-045 | - | rules-builder |
| Q-108 | Polish | search.results | 검색 결과에서 검색어와 맞은 글자가 강조되지 않는다 | C-020 | - | prototype-builder |
| Q-114 | Polish | revisit-notification.default | 알림 머리 줄에 받은 시각(「지금」)이 없다 | D-021 | - | ux-writer |
| Q-118 | Polish | nearby.default | 근처 목록 끝이 빈 채 끝나고 더 먼 곳을 볼 길(지도)이 없다 | D-033 | - | ux-writer |

## flow (흐름) — 16건

| Q-id | 심각도 | 대상 | 요약 | 원래 id | 걸친 영역 | 담당 |
|---|---|---|---|---|---|---|
| Q-001 | Critical | F5-auto#1→#2 · F5-c#1→#2 · F5-d#1→#2 | 이미 있는 방문의 식당을 정하거나 바꾸러 등록 확인을 열면, 그 방문이 아니라 다른 사진·일시·위치와 후보가 뜬다 | F-001 | - | prototype-builder |
| Q-002 | Critical | F3#2→#6 · F3-b#1→#5 | 영수증을 붙일 방문을 묻지 않고(기록함 진입은 가장 최근 방문), 기존 메뉴를 확인 없이 영수증 내용으로 덮어쓴다 — 「영수증 추가」라는 이름과도 반대 | F-002 · F-004 | - | structure-builder |
| Q-003 | Critical | F7#4→#5 · F7-a#1→#2 · place-detail.default.share-card | 한 장 카드 공유가 실제로 전달되지 않는다(식당 이름 글자만 전송 · 「이미지로 저장」 누름 처리 없음) · 공유 시트에 이미지 저장 길·닫기·보낸 뒤 정리가 없다 | F-003 · F-030 · C-030 | ux | prototype-builder |
| Q-010 | Major | F5#5→#6 · F5-b#4→#5 · F8-c#2→#3 · visit-detail.editing | 고치기에서 합계만 바꾸면 메뉴 합과 맞지 않는 값이 경고 없이 저장된다 · 금액 칸에 쉼표·「원」이 없어 읽기 화면과 꼴이 다르다 | F-011 · B-038 | ux | structure-builder · ux-writer · prototype-builder |
| Q-017 | Major | F5-c#2→#3 · F5-d#2→#3 · F6-b(1건 갈래) | 위치 없는 방문의 「식당 정하기」가 계약대로 식당 찾기로 바로 가지 않고, 거리순 후보 목록을 한 번 더 거친다 | F-005 | - | prototype-builder |
| Q-018 | Major | F2-a#1→#2 · F2-b#1 · F5-d#3 · register-confirm.find-place | 식당 찾기 목록이 위치를 모르거나 거리 숫자가 없는데도 첫 줄에 「가장 가까워요」를 달고 「근처 식당 보기」 줄을 보인다(누르면 변화도 없음) | F-006 · B-008 | ux | ux-writer · prototype-builder |
| Q-019 | Major ⚑ | F2-b#2→#4 | 「고르지 않고 나가도 방문은 그대로 남아요」 안내가 새 사진 흐름에서는 사실이 아니다 — 나가면 아무것도 남지 않는다 | F-007 | - | structure-builder |
| Q-020 | Major | F2#3→#4 · F2-a#2→#3 · F5-c#3→#4 · F5-auto#2→#3 · F5#8→#9 · F9#5→#6 · F5#5→#6 | 저장·식당 변경·지우기·전체 지우기 직후 결과 알림이 없어 저장됐는지, 무엇이 바뀌었는지 알 수 없다(토스트는 내보내기 하나뿐) | F-010 · F-020 | - | structure-builder · prototype-builder |
| Q-021 | Major | F5#4→#5 (editing) | 고치기 중 브라우저·제스처 뒤로 가기는 미저장 이탈 확인 없이 빠져나가 고친 값이 사라진다 | F-012 | - | prototype-builder |
| Q-022 | Major | F4#5→#7 · F4#3 | 검색 결과 → 상세 → 뒤로 오면 검색어와 결과가 사라진다 · 찾은 검색어가 최근 검색어에 남지 않는다 | F-013 · F-034 | - | prototype-builder |
| Q-023 | Major ⚑ | F9-login#2→#3 · F10-a#1→#3 · login.default.app-soon-login · settings.default.app-soon-notification | 「준비중」 처리 방식이 흐름마다 다르다 — 설정은 흐린 줄+배지인데 로그인 시트는 카카오 노란 채움이 가장 강하고, 사진첩 자동 정리 준비중 줄은 웹에서 닿지 않으며, 안내는 같은 말만 되풀이하고 닫기뿐이다 | F-014 · F-027 · A-015 · C-051 | writing · ux | structure-builder · rules-builder · ux-writer · prototype-builder |
| Q-045 | Minor | F5-c#2→#4 · F5-auto#2→#3 · F13#4→#5 · F2#4→#5 · F2-b#1→#4 (after-back) · F1#3→#4 | 화면 상태가 브라우저 이력과 어긋난다 — 같은 방문 상세가 두 칸 · 「기록함으로」 뒤 뒤로 가기가 지도로 · 식당 찾기·소개 장이 이력에 없어 뒤로 가면 앱을 벗어나거나 1장부터 | F-015 · F-016 · F-017 · F-018 | - | prototype-builder |
| Q-049 | Minor ⚑ | F6-b#1→#2 | F6(식당 정한 방문이 있을 때만 근처 진입)과 F6-b(모두 식당 빈 방문이면 근처를 연다)가 부딪쳐 nearby.no-places 가 실제로 닿지 않는다 | F-026 | - | structure-builder |
| Q-090 | Minor | F9#3→#5 | 내보내기 토스트가 이어서 연 전체 지우기 확인 창 위에서 딤에 덮이지 않고 그대로 보인다 | F-021 | - | prototype-builder |
| Q-092 | Minor | F8-b#1→#3 | 메뉴가 있는 방문에서 「한 줄 평가」 칩이 첫 화면 아래라 누른 결과가 안 보인다 | F-029 | - | rules-builder |
| Q-093 | Minor | F1#3→#4 ↔ F2-c#1→#2 | 같은 「사진 고르기」가 한 장일 때 소개 3장은 자동 정리, 빈 기록함은 등록 확인으로 가 식당 확인 기회가 달라진다 | F-031 | - | structure-builder |

## writing (문구) — 24건

| Q-id | 심각도 | 대상 | 요약 | 원래 id | 걸친 영역 | 담당 |
|---|---|---|---|---|---|---|
| Q-030 | Minor | home.needs-check · home.empty · register-confirm.default · visit-detail.default · visit-detail.auto-decided · visit-detail.unmatched · receipt.result · map.default.pin-sheet · nearby.no-places | 한 화면에서 같은 말·같은 정보를 두세 번 되풀이한다(확인 필요 배지 · 같은 물음 두 번 · 「메뉴」 두 번 · 자동으로 정함 두 번 · 도장과 글자로 3 두 번 등) | A-032 · A-040 · B-003 · B-016 · B-024 · B-026 · C-009 · D-008 · D-045 | visual | rules-builder · ux-writer · prototype-builder |
| Q-031 | Minor | F1#4 · F1#5 · F5-a#1 · F2-a#1 · F5-c#1→#3 · visit-detail.empty · settings.default · settings.default.delete-all-confirm · nearby.no-location · place-detail.default · visit-detail.default · place-detail.empty | 같은 대상·같은 행동을 다른 말로 부른다(기록함으로/기록함으로 가기/나가기 · 식당 찾기 진입 5가지 · 기록/방문 · 전체/모두 · 위치 사용 허용/위치 허용하기 · 보여주기/보내기/이미지로 저장 · 그림/사진) | F-022 · B-035 · C-042 · D-044 · C-027 · B-044 · C-034 | - | ux-writer |
| Q-032 | Minor | receipt.default · F3#3 ↔ F3-a#1 · F1#3→#4 · scan.default | 웹은 사진을 「고르는」데 「찍기」가 섞이고, 「고른 사진만 읽어요」 직후 화면 제목이 준비중 기능 이름인 「사진첩 정리」다 | C-001 · F-023 · A-020 | - | ux-writer |
| Q-033 | Minor | register-confirm.empty · receipt.error · map.error · nearby.ask-location · nearby.empty | 빈 화면·오류 안내 짜임새가 제각각이다 — 제목 없이 회색 본문 한 덩어리 · 오류만 왼쪽 정렬 상자 · 안내보다 소제목이 더 큼 (제목 + 본문 두 단으로 통일 필요) | B-002 · C-012 · D-016 · D-034 · D-039 | visual | ux-writer · prototype-builder |
| Q-034 | Minor | visit-detail.default.delete-confirm · visit-detail.editing.leave-confirm · home.demo-edited.demo-exit-confirm | 확인 창 문구가 무엇이 사라지는지·어떤 방문인지 말하지 않고, 꼴(제목만 두 문장 / 제목+본문 · 물음표 유무)도 창마다 다르다 | B-022 · B-041 · A-036 | - | ux-writer · prototype-builder |
| Q-035 | Minor | onboarding.page-3 · receipt.error · settings.default.delete-all-confirm · nearby.ask-location | 버튼 이름이 누른 뒤 결과를 말하지 않는다 — 「건너뛰기」(마지막 장 · 영수증 오류) · 「다음」(전체 지우기) · 「다음에」(위치 요청) | A-005 · C-013 · C-047 · D-036 | ux | ux-writer |
| Q-039 | Minor | register-confirm.find-place-empty · search.empty | 검색 결과 없음 문구가 무엇으로 찾았는지 되짚지 않고 「다른 글자」가 무슨 말인지 모호하다 (식당 찾기 · 검색) | B-011 · C-026 | - | ux-writer |
| Q-048 | Minor | place-detail.share-fallback | 공유 대체 화면이 왜 바로 못 보내는지 말하지 않고 제목도 없으며, 시트에 있던 「금액은 넣지 않았어요」 안내가 빠진다 | C-036 · C-037 | ux | ux-writer · prototype-builder |
| Q-054 | Minor | login.migrate | 계정 옮기기에서 「옮기지 않기」를 누르면 이 브라우저 기록이 어떻게 되는지 알 수 없다 | A-016 | - | ux-writer |
| Q-058 | Minor | home.needs-check | 「방문 한 건을 열어 식당을 정해 주세요」가 「한 건만」으로 읽히고 무엇을 누를지 모호하다 | A-034 | - | ux-writer |
| Q-060 | Minor | visit-detail.default | 상호 위 배지 「3번째」가 무엇의 3번째인지 바로 안 읽힌다(「3번째 방문」) | B-015 | - | ux-writer |
| Q-063 | Minor | visit-detail.unmatched | 「이 시각은 사진을 찍은 때가 아닐 수 있어요」가 이유도, 고칠 방법도 말하지 않는다 | B-027 | - | ux-writer |
| Q-072 | Minor | search.default | 검색 방문 행의 둘째 줄이 행마다 메뉴·금액·「메뉴 기록 없음」으로 종류가 바뀐다 | C-017 | - | prototype-builder |
| Q-073 | Minor | search.results | 검색 결과 「4건」이 식당 1곳 + 방문 3번을 합친 수라 무엇을 센 것인지 알기 어렵다 | C-021 | - | ux-writer |
| Q-075 | Minor | place-detail.default.share-card · place-detail.share-fallback | 공유 카드의 「좋음」이 무엇에 대한 말인지 받는 사람은 알 수 없다 | C-031 | - | ux-writer |
| Q-078 | Minor | settings.default.export-toast | 「기록을 내보냈어요」가 파일 이름·저장 위치를 말하지 않는다 | C-045 | - | ux-writer |
| Q-081 | Minor | map.default.pin-sheet | 핀 시트 방문 행 날짜가 「19 / 수」뿐이라 몇 월 방문인지 알 수 없다 | D-007 | - | prototype-builder |
| Q-082 | Minor | map.empty | 빈 지도 문구 「식당을 정한 방문」이 앱 안 말이고 버튼이 기록함에서 할 일을 말하지 않는다 | D-012 | - | ux-writer |
| Q-083 | Minor | map.error | 지도 오류 문구가 원인 단서·대안 길(기록함에서 보기)을 주지 않고 버튼과 같은 말을 되풀이한다 | D-017 | - | ux-writer |
| Q-088 | Minor | nearby.empty | 1km 넘는 거리가 「2,400m」로 나온다(km 표기 필요) | D-038 | - | ux-writer |
| Q-089 | Minor | nearby.empty | 「가까운 곳에는 가본 식당이 없어요」가 반경 기준을 말하지 않는다 | D-040 | - | ux-writer |
| Q-091 | Minor | F1-b#1→#2 | 권한 없음 안내가 「사진이나 영수증을 올려 주세요」라는데 도착한 빈 기록함에는 영수증 길이 없다 | F-024 | - | ux-writer |
| Q-095 | Polish | home.default | 확인 필요 상자의 굵은 머리와 설명이 구분 없이 한 줄로 붙고 360 에서 문장 가운데가 꺾인다 | A-006 | - | prototype-builder |
| Q-110 | Polish | settings.default | 「방문과 메뉴를 파일로 받아요」가 파일 형식과 사진 포함 여부를 말하지 않는다 | C-043 | - | ux-writer |

## visual (시각) — 27건

| Q-id | 심각도 | 대상 | 요약 | 원래 id | 걸친 영역 | 담당 |
|---|---|---|---|---|---|---|
| Q-008 | Major | visit-detail.editing-invalid · visit-detail.default.more-sheet | 오류·위험 글자 빨강이 바탕 대비 3.69:1 로 본문 기준 4.5:1 미달 · 같은 「지우기」 항목 안에서 글자는 빨강, 아이콘은 먹색 | B-043 · B-019 | - | rules-builder · prototype-builder |
| Q-028 | Minor | home.loading · register-confirm.loading · visit-detail.loading · search.loading · place-detail.loading · nearby.loading · map.loading · login.loading | 로딩 뼈대(Skeleton)가 실제 화면 구조와 달라 다 불러오면 화면이 크게 튄다(기록함 · 등록 확인 · 방문 상세 · 검색 · 식당 상세 · 근처 · 지도 · 로그인 시트) | A-037 · B-007 · B-034 · C-024 · C-033 · D-037 · D-010 · A-018 | ux | ux-writer · prototype-builder |
| Q-040 | Minor | search.empty · place-detail.empty · settings.default | 단독 주 행동 버튼 자리가 화면마다 다르다(빈 화면은 아래에서 56 · 영수증은 하단 바 · 설정은 내용 중간) — 규칙과 예외를 정리해야 한다 | C-025 · C-041 | - | rules-builder · prototype-builder |
| Q-047 | Minor | nearby.default | 근처 목록 행이 상태마다 정보가 다르고(기본 행엔 방문 수 없음) 평가가 맨 글자라 태그로 안 보이며 평가 없는 행은 높이가 들쭉날쭉하다 | D-027 · D-028 | ux | rules-builder · prototype-builder |
| Q-059 | Minor | scan.default.app-soon-scan-all | 채운 버튼 모서리가 하단 주 행동은 각진 r1, 창·시트 안은 둥근 모서리로 두 가지다(규칙 없음) | A-043 | - | rules-builder |
| Q-061 | Minor | visit-detail.default | 메뉴 표에서 이름(보통 굵기)보다 단가(굵게)가 더 진하다 | B-017 | - | rules-builder · prototype-builder |
| Q-062 | Minor | visit-detail.auto-decided | 자동으로 정함의 「맞아요」·「다른 곳인가요?」 두 버튼 모양이 다르고 안내 상자 밖에 떨어져 있다 | B-025 | - | rules-builder · prototype-builder |
| Q-065 | Minor | visit-detail.unmatched-first-saved | 식당 미정 + 첫 저장 화면에 같은 모양 회색 안내 상자 둘이 붙어 뜻·중요도가 같은 무게로 읽힌다 | B-029 | - | rules-builder · prototype-builder |
| Q-068 | Minor | receipt.result | 영수증 결과 표의 합계가 단가 열과 오른쪽 끝이 48 어긋난다 | C-008 | - | prototype-builder |
| Q-076 | Minor | settings.default | 설정 구역 머리와 첫 줄 간격이 구역마다 8 · 12 로 다르다 | C-039 | - | prototype-builder |
| Q-077 | Minor | settings.default.export-toast | 내보내기 알림 띠가 화면 좌우 여백 밖으로 나오고, 넣은 확인 아이콘이 그려지지 않는다 | C-044 | - | prototype-builder |
| Q-080 | Minor | map.default | 2회 핀과 3회 핀 지름이 같아 「핀 크기 = 방문 수」 원칙(SCR-10)과 어긋난다 | D-003 | - | rules-builder |
| Q-085 | Minor | revisit-notification.default.notification-actions | 알림 펼친 뒤 접기 버튼에 눌림 면이 남아 카드 모서리에 각진 회색 네모가 붙어 보인다 | D-022 | - | prototype-builder |
| Q-086 | Minor | nearby.default | 근처 「가까운 순이에요」 아래 구분선만 진한 먹선이라 다른 선과 모양이 다르다 | D-029 | - | prototype-builder |
| Q-094 | Polish | onboarding.page-2 · home.default | 인주 도장(SealStamp)의 「번째 / 번 방문」 라벨이 원 테두리에 걸치고 오른쪽으로 치우쳐 두 덩어리로 읽힌다 | A-002 · A-031 | - | prototype-builder |
| Q-096 | Polish | login.default | 로그인·올리기 시트 마지막 줄이 화면 아래 끝에서 16 만 떨어져 끝난다(안전 영역 여백 없음) | A-013 | - | prototype-builder |
| Q-098 | Polish | scan.empty | 스캔 화면에서 빈 결과만 가운데 정렬이고 「음식 / 사진」이 갈린다 | A-027 | - | prototype-builder |
| Q-099 | Polish | home.default | 타임라인 맨 위 점만 검게 채워진 뜻을 화면에서 알 수 없다 | A-029 | - | rules-builder |
| Q-101 | Polish | home.default | 모바일 폭에서도 화면 좌우 끝에 1px 회색 세로선(app-frame 테두리)이 남는다 | A-044 | - | prototype-builder |
| Q-103 | Polish | register-confirm.default | 등록 확인 후보 오른쪽 열에 굵은 「n번 방문」과 흐린 「지난 방문 없음」이 섞여 열 모양이 들쭉날쭉하다 | B-005 | - | rules-builder |
| Q-105 | Polish | receipt.default | 영수증 첫 화면 안내 아래 큰 빈 면이 남아 위 그림과 아래 버튼이 따로 떠 있다 | C-004 | - | rules-builder |
| Q-106 | Polish | search.default | 검색 머리 줄에서 뒤로 가기와 입력 칸 가운데가 4 어긋나고 사이가 넓게 빈다 | C-014 | - | prototype-builder |
| Q-107 | Polish | search.default | 검색 칸 안내 글자가 매우 연해 종이 바탕에서 잘 안 읽힌다(측정 불가 · 눈대중) | C-018 | - | rules-builder |
| Q-109 | Polish | place-detail.default.share-card | 공유 카드 로고 알약의 좌우 안쪽 여백이 다르다 | C-032 | - | prototype-builder |
| Q-111 | Polish | map.default | 지도 위 뒤로·현재 위치 버튼 면이 지도 바탕과 거의 같은 색이고 제목 알약(흰 면)과도 다르다 | D-004 | - | prototype-builder |
| Q-113 | Polish | revisit-notification.default | 알림 사진 위 큰 「3 번째」가 밝고 어지러운 부분에 얹혀 스크림이 모자란다 | D-020 | - | prototype-builder |
| Q-115 | Polish | revisit-notification.default.notification-actions | 알림을 펼치면 사진 칸이 길어지며 사진을 다시 잘라 튀어 보인다 | D-023 | - | prototype-builder |

## graphic (그래픽) — 10건

| Q-id | 심각도 | 대상 | 요약 | 원래 id | 걸친 영역 | 담당 |
|---|---|---|---|---|---|---|
| Q-014 | Major ⚑ | map.default | 지도가 길·동네 이름 없는 일러스트 타일이라 핀이 어디인지 알 수 없고 확대·이동도 안 된다 — 「미식 지도」 구실을 못 한다 | D-005 | - | rules-builder |
| Q-026 | Minor | onboarding.permission-denied · scan.empty · scan.loading · scan.done · home.empty · register-confirm.find-place-empty · visit-detail.empty · receipt.error · place-detail.empty · map.empty · map.error · nearby.ask-location · nearby.empty · nearby.no-places | 같은 그림 넷(scan-photos-a · empty-records-a · no-location-a · receipt-a)을 뜻이 다른 상태에서 돌려 써서 그림으로 상태가 구분되지 않는다(성공=빈 상태, 위치 요청=위치 실패, 오류=정상 등) · 젓가락이 그림자 밖으로 삐져나옴 — graphic-plan.md 표 1 | A-007 · A-021 · A-022 · A-028 · A-038 · B-010 · B-036 · C-011 · C-035 · D-013 · D-015 · D-035 · D-041 · D-046 | - | prototype-builder · graphic |
| Q-027 | Minor | home.default · search.results · nearby.default · receipt.default | 사진 없는 칸의 점선 테두리가 「여기에 올리세요」 업로드 칸처럼 보이고, 반대로 영수증 화면의 점선 상자는 눌리지 않는다 — 점선의 뜻이 섞였다 | A-030 · C-023 · D-030 · C-002 | ux | prototype-builder · graphic |
| Q-043 | Minor | visit-detail.first-saved · F12-a#1 · F2-c2#3 · F2#4 (첫 저장) | 첫 기록을 남긴 순간이 회색 「이 브라우저에만 저장돼요」 경고성 안내 한 줄로만 끝난다 — 첫 기록 도장 같은 피드백이 없다 | B-031 · F-032 | - | rules-builder · ux-writer · graphic |
| Q-050 | Minor | onboarding.page-3 | 소개 1·2장은 실사 액자인데 3장만 작은 2D 선 그림이라 그림 언어와 제목 높이가 장마다 다르다 | A-001 | - | prototype-builder · graphic |
| Q-053 | Minor | login.default | 카카오 버튼만 아이콘이 있고 Apple · Google 버튼은 로고 없이 글자만 있어 비공식 버튼처럼 보인다 | A-011 | - | prototype-builder · graphic |
| Q-097 | Polish | login.migrate | 계정 옮기기 시트만 머리 아이콘·그림이 없어 같은 흐름의 두 시트 모양이 다르다 | A-017 | - | graphic |
| Q-112 | Polish | map.default | 지도 타일의 「3」 핀 둘레 연분홍 사각 구역이 무엇인지 설명이 없다 | D-006 | - | graphic |
| Q-116 | Polish | revisit-notification.default.notification-actions | 평가 버튼 「좋음 · 보통 · 별로」가 글자만 있는 같은 모양이라 한눈에 구분되지 않는다 | D-024 | - | graphic |
| Q-117 | Polish | revisit-notification.rated | 평가 완료 확인이 입력칸처럼 보이는 평평한 상자이고 끝났다는 표시(체크·도장)가 없다 | D-026 | - | graphic |

## responsive (크기 대응) — 3건

| Q-id | 심각도 | 대상 | 요약 | 원래 id | 걸친 영역 | 담당 |
|---|---|---|---|---|---|---|
| Q-029 | Minor | onboarding.default · onboarding.permission-denied · login.default.app-soon-login · scan.default · scan.default.app-soon-scan-all · home.empty · visit-detail.first-saved · receipt.default · settings.default.delete-all-final · settings.default.app-soon-notification · map.error | 고아 줄·구 중간 꺾임이 화면 곳곳에 있다(「수 있어요」 「있어요」 「보내요」만 다음 줄 · 「한 / 방문」) — text-wrap 공통 처리와 문구 다듬기 필요 | A-003 · A-008 · A-014 · A-019 · A-023 · A-042 · B-030 · C-003 · C-049 · C-050 · D-018 | writing · visual | ux-writer · prototype-builder |
| Q-037 | Minor | visit-detail.default · visit-detail.default.delete-confirm · visit-detail.editing | 방문 상세·고치기의 하단 고정 바가 첫 화면 끝 글자(합계)와 입력 칸을 반쯤 잘라 가린다 · 360 고치기 바는 버튼 둘이 쌓여 화면의 16% 를 차지한다 | B-014 · B-018 · B-023 · B-039 | visual | rules-builder · prototype-builder |
| Q-104 | Polish | register-confirm.default | 360 에서 긴 상호가 두 줄로 꺾여 그 행만 높아진다 | B-006 | - | prototype-builder |

⚑ = 사용자 판단 필요

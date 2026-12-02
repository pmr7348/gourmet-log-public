# quality-r2 최종 검수 1라운드 — 묶음 C 검증 (search · place-detail · settings · policy-document)

- 검수일 2026-11-09 · 캡처 해시 = 현재 해시 `sha256:7e68b055a3d2d456c7be7308098f8778f745cb80848d688f4c62f82ea381bc4b` (code-hash 다시 계산해 같음)
- 확인한 캡처: 36장 (화면×상태 18칸 · 겹침 7칸 포함 · 390 @mobile · 360 @mobile-min) — 한 장씩 직접 열어 봄. 추가로 probe 화면 · 모션 프레임 띠 24장
- 측정(measure, --phase audit): `evidence/V5C-danger--*` · `V5C-q24--*` · `V5C-q28--*` · `V5C-q29--*` (390 · 360)
- 동작 확인(probe, 코드 변경 없음): `evidence/V5C-probe.json` (스크롤 · 목차 · 검색 칸 고정 · 로그인 모달 · 내보내기 실패 강제) · `V5C-probe2~4.json` (사진 상세 상단 바)
- 범위 밖: 처리방침 자리 표시([시행일] 등). Q2-001 · Q2-002 · Q2-010 은 C 범위만 판정

## 요약
- 뿌리 판정 12건: fixed 6 · partial 3 · not-fixed 2 · regressed 1
- 새 이슈 · 회귀 8건: Critical 0 · Major 2 · Minor 6 · Polish 0 (회귀 1: V5C-001)
- 4점 미만 칸: place-detail.default (일관성 3 · 사용성 3) · settings.default (사용성 3)

## 1. 뿌리 판정
| id | 심각도 | 판정 | 범위 | 근거 |
|---|---|---|---|---|
| Q2-003 | Major | **partial** | settings → 로그인 모달 | 고쳐짐: 시트가 아래에서 올라오고(drawer-slide-from-bottom 300) Esc 로 닫으면 200ms 내려감(sheet-login-close) · 시트 뒤 설정에 상단 바(뒤로) 있음 · 닫은 뒤 /settings 복귀(probe). 남음: 열 때 38~121ms 설정 본문이 뼈대로 바뀌고 스크롤이 맨 위로 돌아간 뒤 시트가 올라오고, 닫을 때(login-modal-close) 시트가 내려간 뒤 248ms 에 스크롤이 튀고 548~565ms 다시 뼈대 → 582ms 설정. 뒤 화면을 다시 불러오지 말라는 결정(6-5)과 다름 → V5C-004 |
| Q2-007 | Minor | **regressed** | place-detail · settings (visit-detail 은 같은 부품이라 함께 확인) | settings: 큰 제목 글자가 바 아래로 들어간 뒤 바 제목이 나타나 빈 구간 없음(fixed). place-detail 360: 바가 종이로 바뀐 뒤 뒤로 아이콘 자리 x17(결정대로)이지만 아이콘이 화면에 안 보임 — .top-circle 을 opacity 0 으로 지워 그 안의 아이콘까지 사라짐(probe4: top-circle opacity 0, svg 는 그 자식). visit-detail 도 같음(뒤로 · 더 보기 둘 다). 바 제목 「을지면옥」 x65 — 결정 57 과 8 다름(visit-detail, 두 크기). place-detail 390 은 최대 스크롤 200 에서 바 바탕 0.375 · 아이콘 x22 로 반쯤 바뀐 채 멈춤. place-detail 은 이름 줄이 바 아래로 가지 않아 바 제목이 나오지 않음 — 이중 표기 없음. → V5C-001 · V5C-002 · V5C-003 |
| Q2-015 | Minor | **partial** | policy-document · settings · place-detail 자리 | 고쳐짐: settings 저장 안내 두 문장 한 줄씩 · 내보내기 토스트 파일 이름 꺾임 없음 · share-fallback 「이미지로 / 저장」 해소. 남음: policy-document.default 390 「로그인 제공자(카카오 / ·Apple·Google)」 둘째 줄이 가운뎃점으로 시작(probe lineStarts) → V5C-006. 360 · terms 는 없음 |
| Q2-016 | Minor | **fixed** | policy-document 자리 | 처음 화면 바에는 뒤로만 있고 문서 제목은 본문에 하나. 스크롤 20 → 40 사이(390 문서 제목 아랫면 75 → 55, 바 아랫면 56)에 바 제목이 나타남 — 두 문서 · 두 크기 같음 |
| Q2-017 | Minor | **fixed** | settings 의 내보내기 3자리 | 「기록 내보내기」 버튼 · 확인 창 안 「먼저 기록 내보내기」 모두 그 자리에서 내려받고 같은 성공 토스트(파일 이름 포함). 확인 창은 열린 채, 토스트가 어둠 위에 밝게 섬. 실패(/api/export 500 강제)도 「내보내지 못했어요. 다시 시도해 주세요」 6초 토스트(390 y744 · 360 y700). 다른 자리 링크(첫 기록 · 스캔 · 저장 불가)는 다른 묶음 |
| Q2-024 | Minor | **fixed** | search.default | 알약 높이 36(글자 칸 48×36 · × 칸 32×36, 냉면 알약 80 · 막국수 94). 360 에서도 칩 셋이 한 줄(y180 같음) · 「최근 기록」 y242 로 밀림 없음. × 눌림은 ::after −8 로 48×52 |
| Q2-028 | Polish | **not-fixed** | search.results | 식당 결과 행이 x1 · 폭 388(360: 358)이고 아래 구분선이 화면 양 끝까지 그대로 닿는다. 방문 월 머리 선은 x17~373 본문 안. build-log 는 고쳤다고 적었으나 캡처 · 측정 모두 그대로 |
| Q2-029 | Polish | **fixed** | place-detail.default | 「지도에서 보기」 눌림 상자 아랫면 421 → 「이 식당에서 먹은 메뉴」 457 = 36(아래 여백 −x3 적용), 메뉴 칩 아랫면 517 → 「방문 이력」 565 = 48. 보이는 글자 기준으로 두 구역 사이가 비슷해짐(360 같은 차이) |
| Q2-030 | Polish | **fixed** | policy-document | 접힌 목차(처리방침 12 · 약관 10줄) → 누르면 조항 제목이 바 아래(y64)로 옴 · 바 제목 함께 나타남. 맨 끝 「맨 위로」 → scrollY 0. 목차 모양은 V5C-007 |
| Q2-001 | Major | **partial** | C 범위만 — search.loading · nav-home-to-search · appear-search-results · nav-home-to-settings · place-detail.loading | 고쳐짐: 처음 열 때 흰 화면 없음(종이색) · 설정으로 들어갈 때 뼈대 번쩍임 없음. 남음: 검색으로 들어가면 344~377ms 검색 칸 아래가 비었다가 410ms 한 칸에 칩 · 최근 기록이 나타남(M1-003 그대로) · 검색 결과는 1704ms 한 칸에 바뀌고 썸네일이 1704~1821ms 하나씩 붙음 · 뼈대 모양이 결과(필터 · 월 머리 · 날짜 열)와 다름 · place-detail 뼈대에 하단 바 자리 없음 → V5C-005 · V5C-008. 로그인 모달 뒤 설정의 뼈대는 V5C-004 |
| Q2-002 | Major | **fixed** | C 범위만 — nav-home-to-search · nav-home-to-settings | 둘 다 vt-push-new/old 250ms — 새 화면이 오른쪽에서 들어오고 기록함이 왼쪽으로 밀림. 상단 · 하단 바 고정 여부는 다른 묶음(build-log 일부) |
| Q2-010 | Minor | **not-fixed** | C 범위만 — search-clear | 검색어를 지우면 75~158ms 최근 기록 썸네일 자리가 바탕 없이 비었다가 175 · 191ms 에 하나씩 붙음. build-log 도 못 했다고 적음 → V5C-005 에 묶음 |

## 2. 새 이슈 · 회귀
| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 제안 | 담당 | 뿌리 | 회귀 |
|---|---|---|---|---|---|---|---|---|---|---|
| V5C-001 | place-detail.default · visit-detail.default | both | visual | Major | usability:행동유도성 · usability:예측가능성 · pyramid-3 | 사진 상세에서 스크롤해 상단 바가 종이 바탕으로 바뀌면 뒤로 아이콘(visit-detail 은 더 보기도)이 화면에서 사라진다. 버튼은 x17 자리에 있고 눌리지만(probe3: elementFromPoint = 아이콘, 누르면 /home) 보이는 것은 빈 종이 바와 아래 선뿐이다. 원인: 원형 바탕을 지우려고 .top-circle 을 opacity 0 으로 만드는데 아이콘이 그 자식이라 함께 투명해진다(probe4). place-detail 360 · visit-detail 390 · 360 모두 끝 위치에서 같고, place-detail 390 은 반쯤(바탕 0.375) 흐려진다. 바뀐 바에서 나가는 길이 안 보인다 — 이번 Q2-007 수정이 만든 회귀 | 원형 바탕은 .top-circle 의 background-color · box-shadow 만 0 으로 바꾸고 opacity 는 건드리지 않는다(또는 원을 ::before 로 떼어 그것만 투명하게). 바뀐 바에서 아이콘 · 제목이 먹색으로 보이는지 두 화면 × 두 크기 다시 확인 | prototype-builder | Q2-007 | 예 |
| V5C-002 | place-detail.default | 390 | motion | Minor | usability:변화제시성 · llm-inferred | 390 에서 식당 상세의 최대 스크롤이 200 이라, 끝까지 내려도 상단 바가 바뀜 구간 중간(종이 바탕 0.375 · 아이콘 x22 · 원 반투명)에서 멈춘다. 사진 위에 흐린 종이 띠가 걸친 채로 남아 어느 상태도 아닌 모양이 된다(probe2 wheel11). 360 은 끝까지 바뀜(아이콘 x17) | 본문 끝에 바 바뀜 구간(x14)을 마저 지날 만큼의 아래 여백을 두거나, 남은 스크롤이 구간보다 짧으면 바뀜 시작점을 앞당겨 끝에서 1 에 닿게 한다 | prototype-builder | Q2-007 | - |
| V5C-003 | visit-detail.default | both | visual | Minor | ui-detail:C · usability:일반화 가능성 | 사진 상세 바가 바뀐 뒤 뒤로 아이콘은 x17 로 맞춰졌지만 바 제목 「을지면옥」은 x65 다(두 크기, probe3). 사용자 결정(Q2-007 「버튼 17 · 제목 57」)과 다른 종이 바탕 화면(settings · policy-document 바 제목 x57, probe)보다 8 안쪽. place-detail 은 이름 줄이 바 아래로 가지 않아 제목이 나오지 않음 — 확인은 visit-detail 에서만 됨(다른 묶음 화면이라 그쪽 판정과 맞춰 볼 것) | 바가 바뀐 상태(data-past=true)에서 제목 왼쪽 여백도 그 밖 화면 값으로 바꾼다(아이콘과 같은 시간표) | prototype-builder | Q2-007 | - |
| V5C-004 | settings.default · login.default | 390 | motion | Major | law:선택적 주의 · usability:예측가능성 · ref:seukku | 설정 「로그인·회원가입」을 누르면 38~121ms 설정 본문이 뼈대로 바뀌고 스크롤이 맨 위로 돌아간 뒤 시트가 올라온다. 시트를 닫으면(login-modal-close) 시트가 내려간 뒤 248ms 에 화면이 튀고 548~565ms 다시 뼈대가 보였다가 582ms 설정이 그려진다. 뼈대가 200ms 안에 보여 6-7(200ms 안이면 뼈대 없음)과도 다르고, 뒤 화면을 그대로 두는 모달 라우트(6-5 · Q2-003 결정)가 아니라 다시 불러오는 화면 교체로 보인다. Esc 로 닫는 sheet-login-close 와 정지 화면(probe)은 정상 | /login 진입 · 복귀 때 설정 화면 요소를 다시 만들지 않는다(App 의 화면 key 가 /login 에서 바뀌지 않는지, 닫힘 뒤 goBack 이 설정을 새로 불러오지 않는지 — useApi 캐시 · 스크롤 위치 보존). 열기 · 닫기 모두 프레임 띠로 다시 확인 | prototype-builder | Q2-003 | - |
| V5C-005 | search.default · search.results · search.loading | 390 | motion | Minor | usability:반응성 · law:선택적 주의 | 검색으로 들어가면 0.4초 가까이 검색 칸 아래가 비었다가(344~377ms) 410ms 한 칸에 최근 검색어 · 최근 기록이 한꺼번에 나타난다 — 최근 검색어는 이 브라우저에 있는 값인데도 함께 기다린다. 결과는 뼈대(필터 · 개수 · 월 머리 · 날짜 열 없음)에서 1704ms 한 칸에 바뀌고, 썸네일은 바탕 없는 빈칸에서 1704 · 1787 · 1821ms 에 하나씩 붙는다. 검색어 지우기 때도 같다(Q2-010) | 최근 검색어는 즉시 그리고, 최근 기록은 6-6 규칙(200ms 넘으면 뼈대)대로. 결과 뼈대에 필터 · 개수 · 월 머리 · 날짜 열을 넣고 본문 d3 페이드를 건다. 썸네일 자리에 종이색 바탕을 먼저 깔고 사진은 페이드 | prototype-builder | Q2-001 · Q2-010 | - |
| V5C-006 | policy-document.default | 390 | responsive | Minor | ui-detail:G | 1조 「계정 정보」 줄이 「…로그인 제공자(카카오 / ·Apple·Google)이 전달하는…」 로 꺾여 둘째 줄이 가운뎃점으로 시작한다(probe lineStarts — 390 만, 360 · terms 는 없음). 앞 라운드 R2C-028 그대로 | 「카카오·Apple·Google」을 nowrap 으로 묶는다(5조 목록의 같은 세 이름도 함께) | prototype-builder | Q2-015 | - |
| V5C-007 | policy-document.default · policy-document.terms | both | ux | Minor | ui-detail:H · usability:변화제시성 · usability:행동유도성 | 새 목차를 펼쳐도 「목차」 오른쪽 꺾쇠가 아래 방향 그대로라 열림 · 닫힘이 모양으로 구분되지 않는다. 펼친 목차 줄 12개는 번호 · 화살표 없이 본문과 같은 글씨(t4Regular 먹색)라 눌러 이동하는 줄인지 읽는 글인지 구분되지 않는다(V5C-probe--policy-default-toc-open) | 열림에서 꺾쇠를 위로 돌린다(SEED Accordion 의 열림 상태 표시). 목차 줄 앞에 조항 번호(1~12)를 달거나 오른쪽에 작은 꺾쇠를 둬 이동하는 줄로 보이게 한다 | prototype-builder | Q2-030 | - |
| V5C-008 | place-detail.loading | both | visual | Minor | usability:예측가능성 · llm-inferred | 식당 상세 뼈대는 사진 · 이름 · 메타 · 큰 칸 둘뿐이고 하단 「한 장으로 공유하기」 바 자리가 없다. 다 불러오면 하단 바가 새로 생기고 지도 링크 · 메뉴 칩 · 방문 이력 구조가 뼈대와 달라 화면이 바뀐다(캡처 두 크기) | 하단 바(버튼 자리 뼈대 또는 비활성 버튼)와 「지도에서 보기」 · 칩 줄 · 월 머리 + 행 뼈대를 실제 순서대로 그린다 | prototype-builder | Q2-001 | - |

## 3. 점수 (두 크기 중 나쁜 쪽)
| 화면.상태 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 | 메모 |
|---|---|---|---|---|---|---|---|
| search.default | 5 | 5 | 5 | 5 | 4 | 5 | 칩 셋 한 줄(두 크기 y 같음) · 알약 높이 36 · × 칸 32×36(눌림 ::after −8 → 48×52) (측정 V5C-q24). 검색 칸 고정(창 480 에서 스크롤 300 뒤에도 y56 · 360 y48, V5C-probe). 들어올 때 칩 · 최근 기록이 약 0.4초 비었다가 한 칸에 나타남(V5C-005) |
| search.results | 5 | 5 | 5 | 4 | 4 | 5 | 식당 행 x1 · 폭 388(360: 358) — 아래 구분선이 화면 끝까지(Q2-028 not-fixed, 측정 V5C-q28). 결과가 한 칸에 나타나고 썸네일이 하나씩 붙음(V5C-005) |
| search.loading | 4 | 5 | 5 | 4 | 4 | 5 | 뼈대에 필터 · 개수 · 월 머리 · 날짜 열이 없어 결과와 모양이 다름(V5C-005 · Q2-001 남음) |
| search.empty | 5 | 5 | 5 | 5 | 5 | 5 | 제목 · 안내 한 줄씩, 「검색어 지우기」 하단 주 행동. 그림(수첩+돋보기)은 Q2-025 범위라 점수에 넣지 않음 |
| place-detail.default | 4 | 5 | 5 | 3 | 3 | 5 | 「지도에서 보기」 아래 간격 해소(눌림 상자 끝 421 → 메뉴 제목 457 = 36, 메뉴 칩 끝 517 → 방문 이력 565 = 48 — 글자 기준으로는 비슷, 측정 V5C-q29). 스크롤해 상단 바가 종이로 바뀌면 뒤로 아이콘이 사라짐(V5C-001 Major). 390 은 스크롤 끝에서 바가 반쯤 바뀐 채 멈춤(V5C-002) |
| place-detail.default.share-card | 5 | 5 | 4 | 5 | 5 | 5 | 공유 카드 시트: 제목 · 닫기 · 카드 · 「금액은 넣지 않았어요」 · 공유하기(브랜드) · 이미지로 저장(약한 버튼). 시트가 화면 대부분을 덮고 아래 여백이 좁음(눈대중) |
| place-detail.loading | 4 | 5 | 5 | 4 | 4 | 5 | 사진 · 이름 · 메타 · 두 칸 뼈대뿐 — 하단 「한 장으로 공유하기」 바 자리가 없어 다 불러오면 바가 새로 생김(V5C-008) |
| place-detail.empty | 5 | 5 | 5 | 5 | 5 | 5 | 제목 · 두 문장 한 줄씩 · 「기록함으로」 |
| place-detail.share-fallback | 5 | 5 | 5 | 5 | 5 | 5 | 안내 상자 두 문장이 문장마다 한 줄 — 앞 라운드 「이미지로 / 저장」 꺾임 해소 |
| settings.default | 5 | 5 | 5 | 4 | 3 | 5 | 저장 안내 두 문장 한 줄씩(「브라우저 / 데이터」 해소). 주 행동 #B93901 흰 글자 5.76:1 · 「기록 모두 지우기」 #BE123C 종이 위 6.18:1(측정 V5C-danger). 큰 제목이 바 아래로 들어간 뒤(스크롤 20 → 40 사이) 바 제목이 나타나 빈 구간 없음(V5C-probe). 로그인 줄을 누르거나 시트를 닫으면 뒤 설정이 뼈대로 다시 그려지고 맨 위로 돌아감(V5C-004 Major) |
| settings.default.export-toast | 5 | 5 | 5 | 5 | 5 | 5 | 그 자리에서 내려받고 「내려받기 폴더에 / 저장했어요 (gourmet-log-export.json)」 — 파일 이름이 꺾이지 않음. 실패는 「내보내지 못했어요. 다시 시도해 주세요」 토스트(설정에서 /api/export 500 강제, V5C-probe) |
| settings.default.delete-all-confirm | 5 | 5 | 5 | 5 | 5 | 5 | 가로 두 칸(취소 테두리 · 계속 지우기 #BE123C, 흰 글자 6.29:1 · 창 바탕 대비 6.18:1 — 측정). 브랜드 주황(#B93901)과 색상이 확실히 다름. 「먼저 기록 내보내기」 링크 상자 |
| settings.default.delete-all-final | 5 | 5 | 5 | 5 | 5 | 5 | 「모두 지우기」 #BE123C 6.29:1(측정). 설명 한 줄 |
| settings.default.app-soon-notification | 5 | 5 | 5 | 5 | 5 | 5 | 두 문장 한 줄씩(360 은 둘째 문장이 「방문 기록은 / 그대로」 구 경계에서 꺾임 — 자연스러움) · 「닫기」 브랜드 버튼 |
| settings.default.delete-all-done-toast | 5 | 5 | 5 | 5 | 5 | 5 | 빈 기록함 위 「기록을 모두 지웠어요」 — 하단 바 위에 섬 |
| settings.default.export-before-delete-toast | 5 | 5 | 5 | 5 | 5 | 5 | 확인 창을 연 채 토스트가 어둠 · 창 위 층에 밝게 섬(모션 export-toast-over-dialog 에서도 seed-enter 150ms) |
| policy-document.default | 5 | 4 | 4 | 4 | 4 | 5 | 바 제목은 문서 제목이 바 아래로 들어간 뒤에만(스크롤 20 → 40) — 중복 해소. 목차 12줄 · 누르면 조항이 바 아래 8 에 섬 · 맨 위로 동작(V5C-probe). 390 「(카카오 / ·Apple·Google)」 줄머리 가운뎃점 남음(V5C-006). 목차 펼쳐도 꺾쇠가 그대로 · 목차 줄이 글처럼 보임(V5C-007) |
| policy-document.terms | 5 | 5 | 4 | 4 | 4 | 5 | 처리방침과 같은 틀 · 목차 10줄. 줄머리 문장부호 없음(V5C-probe). V5C-007 같음 |

## 4. 따로 본 것
- 위험 색: 「계속 지우기」 · 「모두 지우기」 #BE123C 흰 글자 6.29:1 · 창 바탕 대비 6.18:1, 설정 「기록 모두 지우기」 글자 6.18:1. 주 버튼 #B93901 흰 글자 5.76:1. 두 색은 주황 갈색 / 장미 빨강으로 캡처에서 확실히 갈림 (측정 V5C-danger)
- 확인 창 위 토스트: 창이 열린 채 성공 토스트가 어둠 위에 밝게 섬 (export-before-delete-toast 캡처 · export-toast-over-dialog 띠 seed-enter 150ms)
- 검색 칸 고정: 창 높이 480 으로 스크롤을 만들어 300 내려도 검색 칸 y 그대로(390 y56 · 360 y48), 바 아래 구분선 켜짐 (probe)
- 화면 전환: 검색 · 설정 들어가기 모두 오른쪽에서 밀려 들어옴(vt-push 250ms)
- 겹침 화면 전부(share-card · 설정 6종)에서 주 행동 · 닫기 구분, 문구 잘림 없음

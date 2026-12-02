# quality-r1 수정 검증 — 묶음 C (search · place-detail · settings · policy-document)

- 검수일 2026-11-08 · 캡처 design/04-build/captures/index.json (코드 해시 sha256:2d3239d2…cf02d = 현재 code-hash 결과, 같음)
- 확인한 캡처: 34장 (화면×상태 17칸, 겹침 화면 포함 × 390 `@mobile` · 360 `@mobile-min`). 긴 문서 캡처 4장은 잘라서 다시 봤다
- 측정 증거: design/05-review/quality-r1/verify/evidence/VC-*--audit.json (measure 결과를 옮겨 둠)
- 기계용 정본: design/05-review/quality-r1/verify/C.json
- 인터랙션·모션은 지적하지 않았다 (다음 라운드 범위)
- 전체 화면 캡처(settings · policy)에서 딤이 화면 높이(844 · 800)까지만 덮이는 것은 캡처 방식 때문이라 지적하지 않았다

## 1. 수정 확인 (32 루트)

| 루트 | 판정 | 근거 · 메모 |
|---|---|---|
| Q-003 | partial | 카드 PNG 공유 · 이미지로 저장 · 보낸 뒤 시트 닫힘은 됨. 사진 없는 식당의 「사진 고르기」(share-photo-pick)는 아직 onClick 없음 |
| Q-007 | partial | 버튼 사이 8 · 취소 윤곽은 고침. 13-1 「가로 두 칸」과 달리 세로로 쌓임 → VC-001 |
| Q-012 | fixed | 설정 정보 구역 4줄 + 문서 화면 두 개. 본문 자리 표시 남음 → VC-010 |
| Q-020 | fixed | (이 묶음 범위) 전체 지우기 뒤 「기록을 모두 지웠어요」 |
| Q-023 | fixed | 알림 준비중 안내가 지금 되는 일을 말함. 마침표 빠짐 → VC-004 |
| Q-026 | fixed | place-detail.empty 전용 그림(빈 접시 + 찢긴 영수증) |
| Q-027 | fixed | 검색 결과 사진 없음 칸 점선 없앰 |
| Q-028 | partial | place-detail.loading 사진 4:3 · 이름 차이 45→8 · 로딩 문장 없앰. 하단 바 · 메뉴 · 방문 행 뼈대 없음. search.loading 은 안 고쳐짐 (날짜 열 · 월 머리 · 탭 없음) |
| Q-029 | regressed | delete-all-final 고침. app-soon-notification 은 문장이 늘며 두 크기 모두 「쓸 / 수 있어요」 (전엔 390 한 줄) → VC-004 |
| Q-031 | fixed | 「한 장으로 공유하기」 · 「공유하기」 · 「이 식당 기록을 찾을 수 없어요」 · 「모두」 통일 |
| Q-035 | fixed | 「계속 지우기」 |
| Q-036 | fixed | 식당 줄 › · 설정 이동 줄 › · 메뉴는 Badge |
| Q-038 | fixed | 검색 칸 × |
| Q-039 | fixed | 「‘{검색어}’로 찾은 기록이 없어요」 |
| Q-040 | fixed | 빈 화면 주 행동이 하단 바로 감 · 설정 예외는 design-rules 에 적힘 |
| Q-041 | fixed | 두 확인 창에 「먼저 기록 내보내기」. 상자 배치 → VC-002 |
| Q-048 | fixed | 대체 화면 제목 · 이유 · 금액 곁글 |
| Q-070 · 071 · 072 · 073 | fixed | 최근 검색어 지우기 · 「최근 기록」 머리 · 둘째 줄 메뉴 고정 · 「식당 1곳 · 방문 3건」 |
| Q-074 · 075 | fixed | 분류 + 지도에서 보기 · 「평가 좋음」 |
| Q-076 | fixed | 구역 머리 → 첫 줄 12 (측정) |
| Q-077 · 078 | fixed | 띠 x16 폭 358 (측정) · 저장 위치 + 파일 이름 안내. 줄바꿈 → VC-005 |
| Q-090 | fixed | 확인 창이 열리면 토스트가 닫힘 |
| Q-106 · 107 · 108 · 109 · 110 | later | 그대로 남아 있음 (다음 라운드) |

집계: fixed 23 · partial 3 · not-fixed 0 · regressed 1 · later 5
(Q-028 의 search.loading 부분은 not-fixed 이지만, 루트 판정은 place-detail 부분을 함께 봐서 partial 로 했다)

## 2. 새 문제와 회귀 (13건)

| id | 대상 | 크기 | area | 심각도 | 근거 태그 | 현상 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|
| VC-001 | settings delete-all-confirm · final | both | visual | **Major** | usability:일반화 가능성 · law:제이콥의 법칙 · ui-detail:D | 확인 창 버튼이 13-1 「가로 두 칸」과 달리 세로로 쌓임 (폭 303 · y485 / y545, 측정). 같은 부품을 쓰는 다른 확인 창도 같을 가능성 | prototype-builder | 아니요 |
| VC-004 | settings app-soon-notification | both | writing | **Major** | writing:원칙7 · writing:원칙10 · ui-detail:G | 두 문장이 마침표 없이 붙음(「…쓸 수 있어요 알림이 없어도…」) + 「쓸 / 수 있어요」 꺾임. 코드가 두 키를 빈칸으로 이음 | ux-writer · prototype-builder | 예 (content.json) |
| VC-002 | settings delete-all-confirm · final | both | visual | Minor | ui-detail:D · ui-detail:C · law:공통 영역의 법칙 | 「먼저 기록 내보내기」 상자가 창 양끝까지 닿음(폭 351 = 창), 한 줄인데 높이 76 (측정) | prototype-builder | 아니요 |
| VC-003 | search.default | both | visual | Minor | ui-detail:H · usability:예측가능성 · llm-inferred | 최근 검색어 칩이 알약 안에 알약이 하나 더 그려져 두 버튼처럼 보임 | prototype-builder | 아니요 |
| VC-005 | settings export-toast | both | writing | Minor | ui-detail:G · writing:원칙10 | 파일 이름이 「gourmet- / log-export.json」으로 꺾임 (측정: 높이 58) | prototype-builder | 아니요 |
| VC-006 | settings.default | both | responsive | Minor | ui-detail:G | 저장 안내 상자가 「브라우저 / 데이터」로 갈림, 글 폭 274.8 (측정) | prototype-builder | 아니요 |
| VC-007 | place-detail.share-fallback | 390 | responsive | Minor | ui-detail:G · writing:원칙10 | 안내가 「이미지로 / 저장한 뒤」로 갈림 | prototype-builder | 아니요 |
| VC-008 | settings.default | both | writing | Minor | usability:정확성 · llm-inferred | 앱 버전 「0.0.0」 | prototype-builder | 아니요 |
| VC-009 | settings delete-all-done-toast | both | visual | Minor | ui-detail:B · law:근접의 법칙 | 토스트 아래끝 744 ↔ 안내 줄 750, 6 (규칙 12) (측정) | prototype-builder | 아니요 |
| VC-010 | policy-document default · terms | both | writing | Minor | prd · usability:정확성 · pyramid-2 | [회사명] · [시행일] 등 자리 표시가 그대로 보임 — 초안 결정이라 Minor, **출시 전 반드시 채워야 함** | ux-writer | 예 |
| VC-011 | policy-document default · terms | both | ux | Polish | law:점진적 공개 · usability:단축성 · llm-inferred | 4화면 남짓 문서에 목차 · 맨 위로 없음 | rules-builder · prototype-builder | 예 |
| VC-012 | search.results | both | visual | Polish | ui-detail:D · llm-inferred | 식당 줄 아래 구분선만 화면 끝까지 닿음 | prototype-builder | 아니요 |
| VC-013 | place-detail.default | both | visual | Polish | law:근접의 법칙 · llm-inferred | 「지도에서 보기」 아래가 다른 구역 사이보다 넓게 빔 | prototype-builder | 아니요 |

집계: Critical 0 · Major 2 · Minor 8 · Polish 3

## 3. 최종 점수 (두 크기 중 더 나쁜 쪽)

| 화면.상태 | 위계 | 가독성 | 밀도 | 일관성 | 사용성 | 라이팅 |
|---|---|---|---|---|---|---|
| search.default | 4 | 4 | 4 | 4 | 5 | 5 |
| search.results | 5 | 5 | 4 | 4 | 5 | 5 |
| search.loading | 4 | 5 | 4 | 4 | 4 | 5 |
| search.empty | 5 | 5 | 5 | 5 | 5 | 5 |
| place-detail.default | 5 | 5 | 4 | 5 | 5 | 5 |
| place-detail.default.share-card | 5 | 5 | 5 | 4 | 4 | 5 |
| place-detail.loading | 4 | 5 | 5 | 4 | 4 | 5 |
| place-detail.empty | 5 | 5 | 5 | 5 | 5 | 5 |
| place-detail.share-fallback | 5 | 4 | 5 | 4 | 5 | 5 |
| settings.default | 5 | 4 | 5 | 5 | 5 | 4 |
| settings.default.export-toast | 5 | 4 | 5 | 5 | 5 | 4 |
| settings.default.delete-all-confirm | 5 | 5 | 4 | **3** | 4 | 5 |
| settings.default.delete-all-final | 5 | 5 | 4 | **3** | 4 | 5 |
| settings.default.app-soon-notification | 5 | 4 | 5 | 5 | 5 | **3** |
| settings.default.delete-all-done-toast | 5 | 5 | 4 | 5 | 5 | 5 |
| policy-document.default | 5 | 5 | 4 | 5 | 4 | 4 |
| policy-document.terms | 5 | 5 | 4 | 5 | 4 | 4 |

4점 미만: delete-all-confirm · delete-all-final 일관성 3 (VC-001), app-soon-notification 라이팅 3 (VC-004).

## 4. 새 그림 확인 (graphic)

| 자리 | 파일 | 판정 |
|---|---|---|
| search.empty | illustrations/search-empty-magnifier-blank-note.svg (빈 수첩 + 돋보기) | 뜻 맞음(찾았는데 없음) · 기존 먹선 + 바닥 그림자 스타일 같음 · 두 크기에서 가운데 정렬 · 글과 간격 알맞음 |
| place-detail.empty | illustrations/place-detail-empty-plate-receipt-scrap.svg (빈 접시 + 찢긴 영수증) | 뜻 맞음(기록이 사라짐) · search.empty 와 그림으로 구분됨 · 스타일 · 크기 같음 |
| search.results 사진 없음 칸 | icons/photoslot-empty-bowl-{분류}.svg | 점선 없이 종이 면 + 김 나는 그릇. 빈 업로드 칸으로 읽히지 않음 |
| home.empty (전체 지우기 도착 화면) | 사진 → 카드 → 「3」 도장 그림 | 도착 화면에서 정상 표시. 판정은 다른 묶음 몫 |

그림 쪽 새 문제는 없다.

## 5. policy-document 문서 틀 (13-10)

- 상단 줄(뒤로 가기 + 제목) → 문서 제목 → 시행일(muted) → 구분선 → 조항 제목 + 본문 → 목록 순서가 규칙과 같다. 조항 사이 간격이 넓어 구역이 잘 나뉜다. 본문은 하십시오체에 마침표가 있고, 목록 줄은 마침표가 없다(프로젝트 규칙대로).
- 360 에서도 가로 스크롤이나 잘림이 없다. 긴 본문은 대체로 고르게 꺾인다(390 의 「(카카오 / ·Apple·Google)」처럼 가운뎃점이 줄 맨 앞에 오는 곳이 한 군데 있지만 Polish 수준이라 따로 올리지 않았다).
- 법률 내용은 판정하지 않았다. 자리 표시가 남은 것만 VC-010 으로 올렸다.

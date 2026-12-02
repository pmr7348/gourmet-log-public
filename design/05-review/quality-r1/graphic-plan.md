# quality-r1 — 그래픽 계획

graphic-add 제안 (18건)과 그래픽 교체 지적을 모았다. 넣을 자리마다 한 줄. 결정은 `issues.md` 의 해당 Q-id 결정 칸을 따른다.

## 스타일 기준 (기존 체계에 맞춤)

- **A 체계 — 종이 · 먹 · 인주.** 먹색 2px 안팎 얇은 윤곽 + 바닥 그림자 타원, 종이 톤 면. 크기는 EmptyState 그림 자리(가로 x16×3.5 · 4:3)와 같게.
- **인주 빨강(`--op-seal`)은 도장 한 점에만.** 화면 도장 수 2 이하 (design-rules 4-1 · 155). 오류 · 경고 · 확인 필요 그림에는 인주를 쓰지 않는다(독촉 색 금지).
- **「준비중」 안내 창에는 그림을 두지 않는다** (design-rules 12-1 「아이콘 · 일러스트 없음」).
- **점선 테두리는 쓰지 않는다** — 업로드 칸으로 읽힌다(Q-027). 빈 자리는 옅은 실선이나 면으로.
- 모션은 규칙 6 모션 토큰, 움직임 줄이기 설정이면 정지 그림.
- 만드는 쪽: 2D = Claude · 3D 그래픽/아이콘·실사 = Codex · 3D 모델/모션 = Blender. 파일은 `public/assets/2d-graphic/{icons|illustrations|logo}` 에 `*-a.svg` 이름 규칙으로.
- 이번 계획에 3D 는 없다 — 모두 2D · 2D 모션 · 공식 에셋이다.

## 표 1 — 같은 그림을 여러 상태에서 돌려 쓰는 문제 (Q-026)

| 지금 자산 | 쓰는 자리 | 이 자리의 뜻 | 지금 그림과의 관계 | 계획 | 원래 id |
|---|---|---|---|---|---|
| `illustrations/scan-photos-a.svg` | onboarding.page-3 | 고른 사진만 읽는다 | 맞음 (A-001 그림 체계 통일 대상) | 유지 — 단, 1·2장 액자 체계에 맞춤 (아래 표 2) | - |
| `illustrations/scan-photos-a.svg` | onboarding.permission-denied | 사진 접근이 막혔다 → 직접 올리면 된다 | 뜻이 반대 (읽는 중 그림) | 전용 그림 새로 | A-007 |
| `illustrations/scan-photos-a.svg` | scan.default | 고른 사진을 정리할 준비 | 맞음 | 유지 | - |
| `illustrations/scan-photos-a.svg` | scan.loading | 지금 읽는 중 | 시작 화면과 같은 정지 그림 | 모션으로 바꿈 | A-022 |
| `illustrations/scan-photos-a.svg` | scan.empty | 고른 사진에서 찾은 게 없다 | 읽는 중 그림 그대로 | 전용 그림 새로 | A-021 |
| `illustrations/empty-records-a.svg` | home.empty | 첫 화면 — 기록이 어떻게 되는지 약속 | 완료·빈 상태와 같은 그림 | 전용 그림 새로 | A-038 |
| `illustrations/empty-records-a.svg` | scan.done | 성공 — 방문을 찾았다 | 빈 기록함과 같은 그림 | 전용 그림 새로 | A-028 |
| `illustrations/empty-records-a.svg` | visit-detail.empty | 이 방문을 찾을 수 없다 | 뜻이 흐림 · 젓가락이 그림자 밖 | 다듬기(빈 쪽 · 젓가락 안쪽) | B-036 |
| `illustrations/empty-records-a.svg` | place-detail.empty | 이 식당 기록이 사라졌다 | 검색 결과 없음과 같은 그림 | 전용 그림 새로 | C-035 |
| `illustrations/empty-records-a.svg` | search.empty | 검색어로 찾은 기록이 없다 | 식당 상세 빈 상태와 같은 그림 | 「검색 결과 없음」 한 벌로 (register-confirm.find-place-empty 와 공유) | C-035 |
| `illustrations/empty-records-a.svg` | nearby.no-places | 식당 정한 방문이 없어 근처에 보일 게 없다 | 기록함 빈 그림 · 젓가락이 그림자와 겹침 | 근처 그림 한 벌의 「핀 없음」 변형 | D-046 |
| `illustrations/no-location-a.svg` | register-confirm.empty | 사진에 위치가 없다 | 맞음 | 유지 | - |
| `illustrations/no-location-a.svg` | register-confirm.find-place-empty | 이 글자로 찾은 식당이 없다 | 뜻이 반대 (위치 모름) | 「검색 결과 없음」 한 벌 (search.empty 와 공유) | B-010 |
| `illustrations/no-location-a.svg` | map.empty | 지도에 꽂을 방문이 아직 없다 | ✕ 때문에 위치 실패로 읽힘 | 전용 그림 새로 | D-013 |
| `illustrations/no-location-a.svg` | map.error · home 네트워크 오류(코드 확인, 캡처 없음) | 불러오지 못했다 | 빈 화면·위치 요청과 같은 그림 | 오류 한 벌 새로 (인주 쓰지 않음) | D-015 |
| `illustrations/no-location-a.svg` | nearby.ask-location | 위치를 허락하면 근처를 찾아 준다 | ✕ 때문에 실패로 읽힘 | 전용 그림 새로 | D-035 |
| `illustrations/no-location-a.svg` | nearby.empty | 위치는 잡혔는데 근처엔 없다 | 위치 실패 그림 | 전용 그림 새로 | D-041 |
| `illustrations/receipt-a.svg` | receipt.default | 영수증을 골라 달라 | 맞음 | 유지 | - |
| `illustrations/receipt-a.svg` | receipt.loading | 읽는 중 | default 와 같은 정지 그림 | 고른 사진 + 스캔 줄 (C-005·C-006 과 함께 — 실제 사진 우선) | C-011 |
| `illustrations/receipt-a.svg` | receipt.error | 읽지 못했다 | 정상 화면과 구분 안 됨 | 오류 전용 그림 새로 | C-011 |
| `illustrations/receipt-a.svg` | receipt.result 썸네일 | 고른 영수증 원본 | 고정 그림이 사진 자리에 | 그림이 아니라 실제 고른 사진 (Q-ux, 그래픽 작업 아님) | C-006 |

> 정리: 그림 4개가 상태 21곳에 쓰이고, 그중 17곳이 뜻이 맞지 않는다. 유지 4곳.

## 표 2 — 넣을 그림 목록

| # | 넣을 자리 | 뜻 | 그림 내용 | 2D / 3D / 모션 | 지금 돌려 쓰는 자산 | 원래 id | Q-id |
|---|---|---|---|---|---|---|---|
| 1 | onboarding.page-3 | 고른 사진만 읽는다 — 1·2장과 같은 약속의 한 장 | 1·2장과 같은 크기 액자 안에 '고른 사진 몇 장 + 스캔선' 장면. 그림 자리 높이를 세 장 같게 고정 | 2D (또는 실사 합성 — 1·2장 액자 체계에 맞출 때) | scan-photos-a.svg (1·2장은 photo/fixture-food-*.webp + seal) | A-001 | Q-050 |
| 2 | onboarding.permission-denied | 접근이 막혀도 직접 올리면 된다 | 손이 사진 한 장을 기록장에 끼워 넣는 장면 (또는 작은 자물쇠 + 위로 올리기 화살표) | 2D | scan-photos-a.svg | A-007 | Q-026 |
| 3 | scan.loading | 지금 무엇이 처리되는지 | 고른 사진 썸네일이 한 장씩 넘어가며 스캔선이 지나감 (또는 찾은 방문 썸네일이 아래에 쌓이는 띠). 움직임 줄이기 설정이면 정지 | 모션 (2D, 규칙 6 모션 토큰) | scan-photos-a.svg (정지) | A-022 | Q-026 |
| 4 | scan.empty | 찾은 게 없다 — 차분하게 | 비어 있는 사진 액자 옆 빈 그릇, 반짝이 없음. 액자 테두리는 실선 (점선은 업로드 칸으로 읽힘 — 점선 뿌리 이슈와 충돌 주의) | 2D | scan-photos-a.svg | A-021 | Q-026 |
| 5 | scan.done | 성공 — 끝의 기쁨(피크엔드) | 펼친 기록장에 인주 도장(방문 수)이 찍히는 장면. 인주는 도장 한 곳만 | 2D (짧은 도장 모션 선택) | empty-records-a.svg | A-028 | Q-026 |
| 6 | home.empty | 새 사용자 첫 화면 — 앱의 약속 | 음식 사진 한 장이 기록장 카드로 들어가 '3번째' 인주 도장이 찍히는 한 장면 | 2D | empty-records-a.svg | A-038 | Q-026 |
| 7 | visit-detail.empty | 이 방문을 찾을 수 없다 | 오른쪽 쪽을 빈 쪽으로 바꿔 '비어 있음'을 보이고 젓가락을 책 안쪽에. (빈 쪽 테두리는 점선 대신 옅은 실선 권장) | 다듬기 (2D) | empty-records-a.svg | B-036 | Q-026 |
| 8 | place-detail.empty | 이 식당 기록이 사라졌다 | 빈 접시 + 찢긴 영수증 조각 | 2D | empty-records-a.svg | C-035 | Q-026 |
| 9 | search.empty · register-confirm.find-place-empty | 이 글자로 찾은 것이 없다 | 돋보기가 빈 메뉴판/수첩 위에 놓인 그림 — 두 화면이 한 벌을 공유 | 2D | empty-records-a.svg (search) · no-location-a.svg (find-place-empty) | C-035 · B-010 | Q-026 |
| 10 | nearby.no-places | 근처에 보일 식당 정한 방문이 없다 | 근처 그림 한 벌(아래 nearby 행)의 「핀 없음」 변형. 기록함 빈 그림을 그대로 쓰면 젓가락이 그림자와 안 겹치게 다듬기 | 2D | empty-records-a.svg | D-046 | Q-026 |
| 11 | map.empty | 지도에 꽂을 방문이 아직 없다 | 펼친 지도 위 비어 있는 핀 자리 하나 + 꽂히려는 작은 그릇 핀. ✕ 없음 | 2D | no-location-a.svg | D-013 | Q-026 |
| 12 | map.error · home 네트워크 오류 | 불러오지 못했다 | 반쯤 접힌 지도 끝이 찢겼거나 끊긴 점선 신호 표시. 인주 쓰지 않음(독촉 색 금지). 다른 화면 오류 그림과 한 벌 | 2D | no-location-a.svg | D-015 | Q-026 |
| 13 | nearby.ask-location | 위치를 허락하면 근처를 찾아 준다 | 내 위치 점 둘레로 퍼지는 동심원 안에 그릇 핀 2~3개. ✕ 없음 | 2D | no-location-a.svg | D-035 | Q-026 |
| 14 | nearby.empty | 위치는 잡혔는데 근처엔 없다 | 내 위치 점과 점선 반경 원은 비고, 원 밖 멀리 그릇 핀 하나 — 아래 「가장 가까운 가본 식당」 행과 이어짐 | 2D | no-location-a.svg | D-041 | Q-026 |
| 15 | receipt.loading · receipt.error | 읽는 중 / 읽지 못함 | loading: (실제 고른 사진이 우선, 없으면) 같은 영수증 위로 스캔 줄이 위아래로. error: 글자 줄이 번지고 구겨진 영수증 + 작은 물음표(또는 흐린 돋보기) | 2D + 모션(loading) | receipt-a.svg | C-011 | Q-026 |
| 16 | 사진 없는 칸 — home.default · search.results · nearby (PhotoSlot) | 사진이 없어도 빈 칸이 아니다 (design-rules 10-3) | 점선 없이 종이 톤 면 + 칸을 채우는 그릇 그림. 음식 분류별(면 · 국 · 고기) 그릇 아이콘 몇 벌 | 2D (기존 자산 다듬기 + 아이콘 세트) | icons/bowl-a.svg | A-030 · C-023 · D-030 | Q-027 |
| 17 | login.default 소셜 버튼 | 공식 로그인 버튼 | Apple 로고(검정 단색) · Google G 로고(공식 4색)를 카카오 아이콘과 같은 크기·자리에. 그리지 않고 공식 에셋을 받음 (F-014 준비중 처리와 함께 결정) | 공식 에셋 | 없음 (카카오 말풍선만 있음) | A-011 | Q-053 |
| 18 | login.migrate 시트 머리 | 브라우저 기록 → 계정으로 옮김 | 작은 선 그림: 브라우저 창 속 기록 카드 → 화살표 → 계정 원형 얼굴. 최소안은 default 와 같은 앱 아이콘 머리 | 2D (작게) | 없음 (default 시트는 logo/mark-a.svg) | A-017 | Q-097 |
| 19 | visit-detail.first-saved · scan.done-first-saved · F12-a | 이 브라우저의 첫 기록 | 안내 상자 왼쪽 48px 안팎 「첫 기록」 인주 도장(SealStamp 「1번째」 변형) + 「첫 기록을 남겼어요」. 방문 상세에서는 도장이 한 번 찍히는 짧은 모션. 화면 도장 수 2 이하 | 2D + 짧은 모션 | icons/seal-a.svg (SealStamp) | B-031 · F-032 | Q-043 |
| 20 | revisit-notification.default.notification-actions | 좋음 · 보통 · 별로 한눈에 구분 | 글자 앞 작은 선 아이콘: 웃는 그릇 · 그릇 · 엎은 그릇. 색으로 좋고 나쁨을 가르지 않음 | 2D 아이콘 | 없음 (bowl-a.svg 파생) | D-024 | Q-116 |
| 21 | revisit-notification.rated | 평가를 끝냈다 | 상자 왼쪽 작은 인주 도장형 체크 「평가 완료」 (SealStamp 축소판 · 화면 도장 수 2 이하) | 2D | icons/seal-a.svg | D-026 | Q-117 |
| 22 | map.default 지도 바탕 | 핀이 실제 어느 동네인지 | 사용자 결정 필요 — 실제 지도 SDK 타일 / 동네·큰길 이름 적힌 정적 타일 / 목업 유지. 어느 쪽이든 「3」 핀 둘레 연분홍 사각 구역은 지우거나 지도 기호(공원 등)로 이름을 단다 | 결정 후 (SDK 면 그래픽 작업 없음 · 정적 타일이면 2D) | illustrations/map-tile-a.svg | D-005 · D-006 | Q-014 · Q-112 |

## 종류별 건수

- 2D: 15
- 2D + 모션: 4
- 다듬기(2D): 1
- 공식 에셋: 1
- 결정 후: 1
- 합계: 22자리 (표 2 기준)

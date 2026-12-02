# graphics-r1 — quality-r1 그래픽 제작 기록 (2026-11-08)

생성기 `design/assets-src/claude/2d-graphic/build-quality-r1.py` · 검수 `preview-quality-r1.mjs` · `preview-motion.mjs`
대조표 `design/assets-src/claude/2d-graphic/previews/contact-sheet.png` · 그림별 2배 렌더 `previews/{파일}.png`(움직임 줄이기 = 정지 장면) · 움직임 두 시점 `previews/motion-*.png`
경로는 모두 design-rules.md 14-2 표 그대로. 다시 그린 횟수 = 첫 렌더 뒤 고친 횟수.

| 행 | 파일 (public/assets/2d-graphic/) | 뜻 | 다시 그림 | 남은 걱정 |
|---|---|---|---|---|
| 1 | illustrations/onboarding-page3-picked-photos-scanline.svg | 고른 사진만 읽는다 | 0 | 1·2장(실사 + 도장)과 질감이 다를 수 있음 |
| 2 | illustrations/onboarding-denied-photo-into-book.svg | 막혀도 직접 올리면 된다 | 5 (r3: 손을 빼고, 기울어진 사진 한 장이 기록장 틈으로 반쯤 들어가는 장면 + 움직임 선 3개, 인주 점은 사진 모서리 한 점) | 14-2 표의 "손" 대신 사진만 — 표와 다름, 아래 참고 |
| 3 | illustrations/scan-loading-photo-scan.svg | 읽는 중 (모션) | 1 | 썸네일 채움 주기 3.6초(스캔 1.2초 × 3) — 14-1 "1.2초 주기 이내"와 다름 |
| 4 | illustrations/scan-empty-empty-frame-bowl.svg | 찾은 게 없다 | 0 | - |
| 5 | illustrations/scan-done-book-stamped.svg | 성공 | 0 | 도장 3종(5·19·21)을 한 화면에 같이 쓰면 인주 한도 2 확인 |
| 6 | illustrations/home-empty-photo-to-card-stamp.svg | 앱의 약속 | 0 | 숫자 3은 패스(글자 아님) |
| 7 | illustrations/visit-detail-empty-blank-page.svg | 방문을 찾을 수 없다 | 1 (조정 r2: 사진이 떼어진 빈 자리 + 모서리 테이프 두 조각, 젓가락 뺌) | 14-2 표의 "젓가락"은 뜻이 모호해 뺐음 — 표 수정 필요 시 rules-builder |
| 8 | illustrations/place-detail-empty-plate-receipt-scrap.svg | 식당 기록이 사라짐 | 0 | - |
| 9 | illustrations/search-empty-magnifier-blank-note.svg | 검색 결과 없음 (두 화면 공유) | 0 | - |
| 10 | illustrations/nearby-no-places-pinless-radius.svg | 근처에 보일 식당 없음 | 1 (조정 r2: 핀 자리 윤곽 3개 — 핀이 없다는 뜻) | 동심원 3겹(13과 맞춤; 14-2 는 2겹) |
| 11 | illustrations/map-empty-empty-pin-spot.svg | 꽂을 방문이 아직 없다 | 0 | 인주 핀 1점 — 아래 "표 충돌" 참고 |
| 12 | illustrations/map-error-torn-map.svg | 불러오지 못했다 | 0 | 인주 없음 |
| 13 | illustrations/nearby-ask-location-radar-bowl-pins.svg | 허락하면 근처를 찾아 줌 (퍼짐 모션) | 0 | - |
| 14 | illustrations/nearby-empty-radius-far-pin.svg | 근처엔 없고 멀리 있음 | 0 | - |
| 15a | illustrations/receipt-loading-scan-line.svg | 읽는 중 (모션) | 1 (정지 위치) | 실제 사진이 있으면 코드가 사진 위 스캔선만 얹음 |
| 15b | illustrations/receipt-error-crumpled-receipt.svg | 읽지 못함 | 0 | 인주 없음 |
| 16 | icons/photoslot-empty-bowl-{default,noodle,soup,meat}.svg | 사진 없는 칸 | 1 (조정 r2: meat 을 고기 꼬치 — 네모 고기 세 점으로) | 48px 에 선 1.8 — 칸에 60%로 채우면 가늘게 보임. meat 은 그릇이 아니라 꼬치 |
| 17 | (비어 있음) logo/login-social-{apple,google,kakao}-mark.svg | 소셜 로그인 | - | 공식 에셋 필요 — 직접 그리지 않음 |
| 18 | illustrations/login-migrate-browser-to-account.svg | 기록을 계정으로 옮김 | 0 | - |
| 19 | icons/visit-detail-first-saved-first-record-stamp.svg | 첫 기록 도장 (찍힘 모션 1회) | 0 | 가운데는 「첫」 대신 숫자 1 모양. seal-a 와 같은 안쪽 점선 링(14-1 예외)만 점선 사용 |
| 20 | icons/revisit-notification-rating-{good-bowl-smile,so-so-bowl,bad-bowl-upside}.svg | 좋음·보통·별로 | 2 (조정 r2: 같은 그릇 — 김 3줄 / 1줄 / 없음 + 기울어진 그릇) | 파일 이름의 smile·upside 는 표 이름 유지용(그림은 김 양 · 기울기). 색으로 가르지 않음 |
| 21 | icons/revisit-notification-rated-seal-check.svg | 평가 완료 | 0 | 14-2 가 paper 를 적었으나 쓰지 않음(면은 seal-weak) |
| 22 | illustrations/map-default-static-seoul-jongno.svg | 정적 지도 바탕 390×640 | 4 (블록 여백 · 공원 칸 · 사선 길 · 조정 r2: 큰길 3개 폭 18 + 테두리 2 + 가운데 줄, 하천 폭 30) | 큰길 3개가 굵어져 블록이 약간 줄었음. 여전히 핀·라벨보다 약함 |

다시 그린 횟수 합계: 약 16회(r1 약 9 + r2 6행 조정 + r3 2행 한 번 더)(손 3 · 지도 3 · 스캔 계열 2 · 엎은 그릇 1). 검수 스크립트 오류(그림 PNG 를 다시 찍던 문제)도 한 번 고침.

## r2 조정 (코디네이터 요청 6건)
2 · 7 · 10 · 16(meat) · 20 · 22 를 다시 그림. 라벨 좌표(8개)는 길 중심선을 그대로 두어 바뀌지 않음 — 큰길 폭만 12→18, 하천 22→30. 대조표를 새로 만들었고 바뀐 그림은 2배 PNG 로 다시 열어 확인.

## 표와 다름 — 다음 라운드 rules-builder 표 정리 대상
지금 규칙 파일을 고치면 G3 승인이 무효가 되므로 design-rules.md 는 고치지 않았다. 아래 둘은 14-2 표와 그림이 다르다.
- 7행 visit-detail.empty: 표의 "젓가락 한 쌍"을 뺐다(두 줄 막대가 지우개·반창고로 읽혀 뜻이 모호). 대신 사진이 떼어진 빈 자리 + 모서리 테이프 두 조각.
- 2행 onboarding.permission-denied: 표의 "손(단순한 선 손)"을 뺐다(손이 깔때기·콘처럼 읽힘). 대신 기울어진 사진이 기록장 틈으로 반쯤 들어가는 장면 + 움직임 선 3개.

## 모션
- 3 scan-loading: 스캔선 1.2초 반복 + 썸네일 3.6초 · 5 scan-done: 도장 0.25초 1회(지연 0.2초) · 13 nearby-ask: 동심원 1.2초 반복 · 15a receipt-loading: 스캔선 1.2초 반복 · 19 first-record-stamp: 0.25초 1회
- 모두 SVG 안 CSS. 기본 스타일이 정지 장면이고, 움직임은 `prefers-reduced-motion: no-preference` 안에서만 켜지며 `reduce` 에서 `animation:none`. 이징 `cubic-bezier(0,0,.15,1)` (= --seed-timing-function-enter).
- 확인: `previews/motion-*.png` 두 시점이 서로 다름(4건: 3 · 5 · 13 · 15a). 19 는 5 와 같은 문법이라 따로 찍지 않음.

## 표 충돌 · 확인 필요
- 14-1 은 "비어 있음 그림에 인주 금지"인데 14-2 의 11(map.empty) · 13 · 14(nearby.empty)는 인주 한 점이 적혀 있다. 표대로 핀 한 점에 인주를 썼다. 틀리면 rules-builder 결정 후 핀 fill 만 `#22201C` 로 바꾸면 된다.
- 19 의 안쪽 점선 링은 14-1 이 허용한 seal-a 예외를 따랐다. 점선을 아예 없애려면 rules-builder 결정 필요.
- custom-registry: 새 Custom 필요 없음. `SealStamp` 에 「첫 기록」 변형(19) · 축소 체크(21)가 있으면 등록부 명세와 맞는지 확인 필요(편집 안 함).

## 22행 지도 — 라벨 좌표 (코드가 씀)
SVG 안에 글자 없음. 좌표 = 라벨 중심, 390×640 기준 px 와 핀 좌표계(x%, y%)를 같이 적는다. slug 는 content 키 접미 예시.

| slug | 종류 | x px | y px | x % | y % | 메모 |
|---|---|---|---|---|---|---|
| samcheong-dong | 동네(t2Bold) | 250 | 88 | 64 | 13.8 | 삼청동 — 위쪽 블록 줄 |
| bukchon | 동네 | 330 | 178 | 84.6 | 27.8 | 북촌 — 오른쪽 좁은 칸 |
| gwanghwamun | 동네 | 82 | 90 | 21 | 14 | 광화문 — 왼쪽 위 |
| myeongdong | 동네 | 160 | 560 | 41 | 87.5 | 명동 — 아래쪽 |
| jongno | 큰길(t2Regular) | 82 | 232 | 21 | 36.3 | 가로 큰길(y=232, 폭 12)을 따라 가로쓰기 |
| euljiro | 큰길 | 336 | 452 | 86 | 70.6 | 가로 큰길(y=452, 폭 12) |
| sejong-daero | 큰길 | 36 | 330 | 9.2 | 51.6 | 세로 큰길(x=36) — −90° 회전 권장 |
| cheonggyecheon | 하천 | 250 | 331 | 64 | 51.7 | 하천 면 위(폭 22) 가로쓰기 |

- 핀 mock 좌표(px)를 피해 잡음: 고성막국수 (148,154) · 을지면옥 (242,192) · 삼청수제비 (211,294) · 카페 온 (320,256) · 부촌육회 (109,307) · 하동관 (273,397) · 북촌손만두 (78,422) · 들기름막국수 (187,474). 핀 지름 최대 x10=40px 로 보고 라벨과 겹치는지 코드에서 확인.
- 구조: 가로 길 y=52·126·232(종로)·292·452(을지로)·516·590 / 세로 길 x=36(세종대로)·128·212·300·356 / 사선 길 (128,292)→(356,126) / 하천 y≈346±14 / 공원 (45,135,74×88) · (221,524,70×60).
- mock 핀 위치가 실제 지리와 달라(예: 북촌손만두가 아래쪽) 동네 라벨이 가리키는 곳과 핀이 어긋날 수 있다 — mock 좌표 조정은 코드 쪽 몫.

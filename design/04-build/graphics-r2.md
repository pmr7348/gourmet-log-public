# graphics-r2 — 그래픽 재생성 (quality-r2, 2026-11-08)

## 색 교체 (인주 → 브랜드)
`#C8402E → #B93901` · `#F6DCD5 → #F6DACD`(도장 바탕). `#A93322` 는 어느 파일에도 없었음(생성기 상수에도 없음). `#FBEBE3`(brand-weak) 은 쓰이는 자리가 없어 넣지 않음.
- 실제 바뀐 SVG 16개 (public/assets/2d-graphic): icons/{revisit-notification-rated-seal-check, seal-a, visit-detail-first-saved-first-record-stamp} · illustrations/{empty-records-a, home-empty-photo-to-card-stamp, map-empty-empty-pin-spot, map-tile-a, nearby-ask-location-radar-bowl-pins, nearby-empty-radius-far-pin, no-location-a, onboarding-denied-photo-into-book, receipt-a, scan-done-book-stamped, scan-photos-a} · logo/{lockup-a, mark-a}. 옛 hex 출현 45곳(`#C8402E` 35 · `#F6DCD5` 10), 남은 옛 hex 0.
- 모션 때문에 추가로 바뀐 SVG 2개: illustrations/scan-loading-photo-scan.svg · receipt-loading-scan-line.svg (합계 18개).
- 표와 실제 수 차이: 변경 목록은 "17개", 14-2 표는 "19자리", 실제는 **16개 파일**(검색 결과). 변경 목록 17은 1 과다, 19는 자리 수라 한 파일이 여러 자리를 겸하거나 인주 없는 자리 포함으로 보임. receipt-sample-photo.svg 에는 옛 hex 없음. build-svgs.py(옛 A안 생성기)의 상수도 함께 바꿈.

## 모션 (design-rules 6-12)
- 근처 동심원(nearby-ask): 반복 폐지. 3겹이 안→밖으로 1회, 겹당 300ms · enter(0,0,.15,1), 겹 사이 100ms 간격, 뒤 정지.
- 스캔 읽는 중(scan-loading): 주기 1.2s 하나로 통일(3.6s 제거) · easing(.35,0,.35,1). 스캔선 + 맨 위 카드 넘김(78% 뒤 오른쪽으로 사라짐) + 썸네일 2칸째 점등, 모두 1.2s. 스캔선에 종이색 테두리(선 3 + 바깥 각 2).
- 영수증 스캔선(receipt-loading): 키워드 ease-in-out → easing 곡선, 1.2s 왕복 유지, 종이색 테두리.
- 도장 d5 250ms enter(첫 기록) · 스캔 완료 d4 200ms 지연 + d5 250ms 는 이미 표대로라 유지.
- prefers-reduced-motion: reduce 이면 animation 해제 → 끝 장면 정지(동심원 퍼진 모습 · 도장 찍힌 모습 · 스캔선 중간 · 썸네일 1칸).

## 확인
- 2배 PNG 27장 렌더, 대조표: design/assets-src/claude/2d-graphic/previews/contact-sheet.png (열어서 확인).
- 두 시점 캡처: previews/motion-*-100.png · -450.png. 동심원은 100ms 에 안쪽 겹만 펼쳐진 중간 모습, scan-loading 은 스캔선이 카드 위를 지나는 모습 확인(자체 확인 · 참고).
- 브랜드 색은 한 그림 한 점(도장 또는 핀 하나). 위험 색과는 다른 주황 갈색이라 혼동 없음으로 봄(눈 확인, 측정 아님).

## 남은 걱정
- `#F6DACD` 면 위 브랜드 글자는 대비 4.34 로 모자람(규칙대로 도장 안 「첫」 · 「3」은 큰 글자 모양 패스라 선으로 읽힘, 측정은 안 함).
- 카드 넘김(78→100% 사라졌다 되돌아옴)은 반복 경계에서 튀어 보일 수 있음 — 앱에서 보고 판단 필요.
- 원본 SVG 가 CRLF 였던 파일은 생성기가 LF 로 다시 씀(내용 동일).

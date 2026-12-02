# map--empty — quality-r2 이슈 폴더

<!-- carry:start -->
## carry — r1 에서 넘어온 지적 (map--empty)

- quality-r2 묶음 carry (새 검수 아님 — r1 판정 · 측정을 옮기고, 현재 캡처에서 아직 보이는지만 확인)
- 코드 해시 sha256:d0f4cb81caca… (design/04-build/captures/index.json) · 정리일 2026-11-08
- 원본: `map--empty@mobile.png` · `map--empty@mobile-min.png` (design/04-build/captures, 390×844 · 360×800)
- 표시본: `map--empty@mobile--marked.png` · `map--empty@mobile-min--marked.png` (빨간 박스 = 이슈 위치)

| id | r1 id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 | 현재 캡처 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| R2C-010 | rv-q54 | map.empty | both | graphic | Minor (Polish) | llm-inferred | 「아직 지도에 올릴 식당이 없어요」인데 핀이 이미 꽂혀 있다 | 핀 아래를 점선 원으로 비우고 핀을 띄운다 | graphic | 없음 | 보임 — 「아직 지도에 올릴 식당이 없어요」 그림에 핀이 꽂혀 있음 그대로 (두 크기) |
| R2C-039 | rv-q102 | scan.default (본 행: scan--default — 이 화면도 같은 이슈) | both | visual | Minor | ui-detail:C · usability:일반화 가능성 | scan 화면 상단은 ScreenTopBar 가 아니라 옛 TopBar(src/ui/Frame.tsx)를 써서 이번 rv-q80 수정이 닿지 않았다. 측정: 뒤로 버튼 (9,12) 48×48 · 아이콘 x21 · 제목 「고른 사진 정리」 x61 y25 (두 크기 같음, V4C-scan-top--scan--done-first-saved@mobile(-min)). 같은 라운드 nearby.empty 는 아이콘 x17 · 제목 x57 · y17(390)/13(360) (V4C-nearby). 본문 왼쪽 선 17 보다 4 안쪽이고, 화면을 오가면 뒤로 · 제목 자리가 가로 4 · 세로 8~12 만큼 뛴다. rv-q80 대상 31칸 목록에 scan · map 이 없어 함께 빠졌다. 4 차이라 과업 영향은 없어 Minor ux-auditor 추가 확인: map.empty 도 svg x21 y24 (두 크기, 측정 design/04-build/evidence/V4C-002--map--empty@mobile--audit.json · @mobile-min--audit.json). 옛 TopBar 를 쓰는 곳은 scan 5상태(default · loading · done · done-first-saved · empty)와 map.empty · map.error (src/screens/scan/index.tsx:70 · src/screens/map/index.tsx:128 · 147). map.default 는 지도 위 원이라 해당 없음 | scan(과 map) 상단을 ScreenTopBar 로 바꾸거나 TopBar 에 같은 정렬 규칙(아이콘 = 본문 선 · 제목 = 뒤로 오른쪽 x1)을 적용한다 | prototype-builder | 없음 | 보임 — scan 상단 옛 TopBar(뒤로 + 「고른 사진 정리」) 그대로 · map.empty · map.error 도 같은 TopBar (박스: V4C-scan-top · V4C-002 측정 뒤로 버튼 (9,12) 48×48 자리) |
<!-- carry:end -->

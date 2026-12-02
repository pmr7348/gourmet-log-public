# nearby.ask-location — 묶음 D 지적 (quality-r1)

- 캡처: `nearby--ask-location@mobile.png` (390×844) · `nearby--ask-location@mobile-min.png` (360×800)
- 표시본: 같은 이름 `--marked.png` (빨간 상자 = 지적 위치)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| D-034 | nearby.ask-location | both | writing | Minor | writing:원칙3 · pyramid-2 · usability:이해가능성 | 제목 없이 「지금 있는 곳 가까이의 가본 식당을 찾을게요」 한 줄뿐이다. 「가까이의」가 어색하고, 위치를 어디에 쓰는지 · 저장하는지 말하지 않아 권한을 허락할 근거가 약하다. 다른 빈 화면(제목 + 본문)과 짜임새도 다르다 | 제목 「근처에서 가본 식당을 찾아 드릴게요」 + 본문 「지금 위치는 거리 계산에만 쓰고 저장하지 않아요」 | ux-writer | content.json |
| D-035 | nearby.ask-location | both | graphic | Minor | usability:이해가능성 · law:유사의 법칙 | 위치 허용을 권하는 화면인데 그림에 회색 ✕ 가 있어 「위치 실패」처럼 읽힌다. 같은 그림이 지도 빈 화면 · 오류에도 쓰인다 (D-013) | graphic-add: 위치 요청 전용 2D 선 일러스트 — 내 위치 점 둘레로 퍼지는 동심원 안에 작은 그릇 핀 2~3개(먹선 + 인주 포인트 한 곳). ✕ 없음 | graphic | visual-spec.json |
| D-036 | nearby.ask-location | both | writing | Polish | writing:원칙8 · usability:예측가능성 | 「다음에」를 누르면 위치 없이 자주 간 곳 순 목록으로 가는데, 버튼 글자로는 화면이 닫히는지 · 무엇이 보이는지 알 수 없다 | 「위치 없이 자주 간 곳 보기」 | ux-writer | content.json |

# receipt.loading — 묶음 C 이슈 (quality-r1)

캡처: receipt--loading@mobile--marked.png · receipt--loading@mobile-min--marked.png · receipt--loading@mobile-min.png · receipt--loading@mobile.png

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| C-005 | receipt.loading | both | ux | Minor | usability:반응성 · usability:사용자 주도권 | 읽는 동안 고른 영수증 사진이 보이지 않고 default 와 같은 일러스트만 나온다. 어떤 사진을 읽는 중인지 확인할 수 없고, 잘못 골랐을 때 「그만두기」 같은 길이 뒤로 가기밖에 없다 | 고른 영수증 사진을 작게 보여 주고 그 위에 읽는 중 표시(스캔 줄 · 스피너)를 얹는다. 아래에 보조 버튼 「그만두기」(ghost)를 둔다 | prototype-builder | content.json |

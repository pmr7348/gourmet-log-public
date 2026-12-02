# register-confirm--find-place — 품질 보강 검수 묶음 B (quality-r1)

- 원본: register-confirm--find-place@mobile.png · register-confirm--find-place@mobile-min.png
- 표시본: register-confirm--find-place@mobile--marked.png · register-confirm--find-place@mobile-min--marked.png
- 이 화면에 표시한 이슈 1개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-008 | register-confirm.find-place | both | ux | Minor | usability:행동유도성 · usability:일반화 가능성 | 「사진 찍은 곳 근처 식당 보기」가 굵은 글자 + 작은 아이콘이라 소제목처럼 보이고, 검색어가 비어 있을 때 누르면 아무 변화가 없다(코드: 검색어를 비우기만 함). 첫 행에 「가장 가까워요」 배지가 붙지만 이 목록에는 거리 숫자가 없어(등록 확인 기본 목록에는 있음) 무엇이 가깝다는지 확인할 수 없다. | 검색어가 있을 때만 이 행을 보이거나 「검색어 지우고 근처 식당 보기」로 바꾼다. 근처 목록에서는 거리 열을 기본 목록과 같게 보이거나 배지를 뺀다. | prototype-builder · ux-writer | content.json |

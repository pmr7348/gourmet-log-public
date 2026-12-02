# register-confirm--empty — 품질 보강 검수 묶음 B (quality-r1)

- 원본: register-confirm--empty@mobile.png · register-confirm--empty@mobile-min.png
- 표시본: register-confirm--empty@mobile--marked.png · register-confirm--empty@mobile-min--marked.png
- 이 화면에 표시한 이슈 2개 (다른 상태가 대상인 이슈도 이 화면에서 보이면 함께 표시)

| id | 화면.상태(.겹침) | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 변경 |
|---|---|---|---|---|---|---|---|---|---|
| B-001 | register-confirm.empty | both | ux | Major | pyramid-2 · usability:정확성 · writing:원칙8 | 빈 화면 문구가 「이 사진은 위치를 알 수 없어요. 식당을 골라 주세요」 하나뿐이다. 코드(register-confirm/index.tsx 48줄)는 위치가 없을 때와 위치는 있는데 후보가 0곳일 때(장소 조회 실패 EX-02 포함)를 같은 empty 로 보낸다. 후자에서는 위 원장 칸에 「서울 종로구 삼청동 근처」가 보이는데 아래 문구는 위치를 모른다고 말해 서로 어긋난다. 캡처는 위치 없음 경우만 찍혀 있다(코드로 확인). | 경우를 나눠 문구를 둔다 — 위치 없음: 「이 사진에는 위치 정보가 없어요」 / 후보 0곳: 「사진 찍은 곳 근처에서 식당을 찾지 못했어요」. 둘 다 「식당 직접 찾기」로 이어 간다. 후보 0곳 경우를 캡처 상태에 더한다. | ux-writer · prototype-builder | content.json · screens.json |
| B-002 | register-confirm.empty | both | writing | Minor | writing:원칙7 · usability:일반화 가능성 | 안내가 제목 없이 회색 본문 한 덩어리이고, 390·360 모두 「…없어요. 식당을 / 골라 주세요」로 둘째 문장 가운데서 줄이 꺾인다. 같은 앱의 visit-detail.empty 는 굵은 제목 + 본문 두 단 구조라 빈 화면 꼴이 서로 다르다. | 제목 「위치 정보가 없는 사진이에요」 + 본문 「식당을 직접 찾아 주세요」 두 단으로 나눠 문장마다 한 줄씩 둔다 (EmptyState title 사용). | ux-writer · prototype-builder | content.json |

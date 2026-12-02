# flow--F7 · 묶음 F (UX 흐름)

- 캡처: design/04-build/flow-strips/F7/ (390 기준) · 복사한 단계: #3, #4, #5
- 표시본: strip--marked.png

| id | 대상 | 크기 | area | severity | 근거 태그 | 현상 | 제안 | 담당 | 설계 파일 |
|---|---|---|---|---|---|---|---|---|---|
| F-003 | F7#4→#5 · F7-a#1→#2 | both | flow | Critical | pyramid-1 · usability:연결성 · prd | 「보여주기」로 만든 한 장 카드가 실제로 전달되지 않는다. 공유 창이 있으면 navigator.share({ title }) 로 식당 이름 글자만 보낸다(카드 이미지·링크 없음). 공유 창이 없으면 share-fallback 으로 가는데 「이미지로 저장」(save-image)에 누름 처리가 없어 눌러도 아무 일이 없다 (F7-a#2 화면이 #1 과 같다). 사진 없는 식당의 「사진 고르기」(share-photo-pick)도 누름 처리가 없다. F7 과업(카드를 보낸다)을 어느 갈래로도 끝낼 수 없다 | 카드를 이미지(File)로 만들어 navigator.share({ files }) 로 보내고, files 를 못 받으면 이미지 내려받기로 대신한다. save-image 는 같은 이미지를 내려받고 「이미지를 저장했어요」 토스트로 알린다. share-photo-pick 에 사진 고르기를 붙이거나 그 전까지는 버튼을 뺀다 | prototype-builder | - |
| F-030 | F7#4→#5 | both | flow | Minor | usability:단축성 · usability:반응성 | 공유 창이 없는 환경은 「보여주기 → 보내기 → (대체 화면) → 이미지로 저장」 세 번을 눌러야 하고, 공유 창이 있는 환경은 보낸 뒤에도 카드 시트가 그대로 열려 있어 보냈는지 알기 어렵다 | 공유 가능 여부를 시트를 열 때 확인해 시트 안에서 바로 「이미지로 저장」을 주 버튼으로 바꾼다. 공유가 끝나면 시트를 닫고 토스트로 알린다 | prototype-builder | - |

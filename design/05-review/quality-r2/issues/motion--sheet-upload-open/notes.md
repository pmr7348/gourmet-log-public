# motion--sheet-upload-open

- 검수: quality-r2 M1 (화면 전환 · 시트 · 확인 창 · 토스트) · 2026-11-08
- 원본: design/04-build/motion-r2/sheet-upload-open/ (frames-strip.png · clip.webm 복사본)
- 표시: frames-strip--marked.png — 빨간 박스 = 지적 프레임, 라벨 = 지적 id (표시 스크립트 tools/mark-M1.py)

## M1-014 · Polish · 개별
- 대상: sheet-upload-open, sheet-upload-open@mobile-min · 크기 both
- 근거: usability:반응성 · law:도허티 임계
- 현상: 「올리기」를 누른 뒤 0~99ms(360 은 132ms 까지) 화면에 아무 변화가 없다가 132ms(360 165ms)에 시트가 움직이기 시작한다. 같은 시트인 더 보기는 66ms 에 시작한다. 0.4초 안이라 막히지는 않지만 기록함의 주 행동이라 누른 순간의 반응이 비어 있다.
- 제안: 주 행동 버튼에 눌림 피드백(SEED pressed 100~150ms)을 확실히 보이고, 시트 열기를 다음 프레임에 바로 시작한다(지연 원인 확인). 눌림 자체는 press-* 담당 검수와 맞춘다.
- 담당: prototype-builder · 설계 파일: 변경 없음

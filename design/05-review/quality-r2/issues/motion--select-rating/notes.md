<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-001 · Major · select-rating (both)
- 근거 태그: usability:반응성 · usability:변화제시성 · law:선택적 주의 · pyramid-2
- 현상: 평가 칩 「좋음」을 누르면 66ms 프레임에서 화면 전체가 로딩 뼈대(사진 · 제목 · 칩 · 메뉴 표 자리 회색 상자)로 바뀌었다가 99ms 에 다시 그려지며 칩이 채워진다. 원인은 코드: Reader.rate() 가 저장(patch) 뒤 reload() → useRemote 가 status 를 loading 으로 되돌려 방문 상세 전체를 뼈대로 다시 그린다(src/lib/useApi.ts · src/screens/visit-detail/index.tsx). 칩이 채워지는 것도 서버 응답 뒤라, 실제 네트워크에서는 누른 칩이 응답 시간만큼 바뀌지 않고 그 뒤 화면 전체가 깜빡인다. 같은 깜빡임이 「식당 없이 두기」(toast-show · reduced 비교본 66ms 프레임)에서도 보인다 — Reader 의 reload() 를 쓰는 모든 제자리 갱신에 걸린다.
- 제안: (체계) 「제자리 갱신」 규칙: 뼈대는 처음 불러올 때만, 다시 불러올 때는 지금 화면을 그대로 두고 바뀐 칸만 고친다(이전 값 유지 · 백그라운드 갱신). 평가 칩은 누르는 즉시 채움으로 바꾼다(SEED 칩 색 전환 150ms · --seed-timing-function-easing 그대로), 저장 실패면 이전 값으로 되돌리고 토스트. reduced: 색 바뀜은 즉시(전환 없음) — 뼈대 깜빡임이 없어지는 것이 핵심이라 reduced 에서도 같다.
- 담당: prototype-builder · rules-builder(체계: 제자리 갱신 규칙) · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md (모션 · 상태 전환 절에 「제자리 갱신은 뼈대 없이」 한 줄)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

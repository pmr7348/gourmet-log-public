<!-- M2:start -->
# 모션 검수 M2 — 이 폴더의 지적

## M2-010 · Minor · edit-line-add (390)
- 근거 태그: usability:변화제시성 · usability:단축성
- 현상: 「메뉴 더하기」를 누르면 66ms 한 프레임에 새 줄 카드가 붙는데, 화면 아래 하단 바 바로 위에 「메뉴 이름」 머리만 보이고 칸은 바 아래로 가려진다. 누른 「메뉴 더하기」 단추도 화면 밖으로 밀려난다. 스크롤 · 초점 이동이 없어(Editor.tsx setRows 만) 무엇이 생겼는지 알려면 직접 내려 보고 이름 칸을 다시 눌러야 한다.
- 제안: (체계) 「목록 항목 들어옴」: 새 카드가 투명도 + 높이 펼침 200ms(enter)로 들어오고, 화면 안으로 부드럽게 스크롤(약 250ms, 하단 바에 가리지 않게) + 새 줄 이름 칸에 초점. reduced: 펼침 없이 즉시 · 스크롤 즉시 · 초점은 같음.
- 담당: prototype-builder · rules-builder(체계) · 체계로 묶임: 예
- 설계 파일 변경: design/03-rules/design-rules.md (목록 항목 들어옴 규칙)

표시본: frames-strip--marked.png (빨간 상자 = 문제 프레임 · 라벨 = 지적 id). 원본: frames-strip.png · clip.webm · index.json
<!-- M2:end -->

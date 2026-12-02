// 영수증을 붙인 직후 방문 상세가 한 번 보이는 「원래 합계」 보조 줄 (design-rules 20-5 · pc-129)
// 메뉴 0줄 · 원래 합계만 있던 방문에 영수증을 붙여 합계를 바꿨을 때, 바뀌기 전 합계를 합계 칸 아래에 남긴다.
// 다른 화면으로 가면 지워진다 (router.navigate 가 비운다) — firstSave 와 같은 방식
export const attachNote = { visitId: null as string | null, original: 0 };

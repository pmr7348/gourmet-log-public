// 지도 ↔ 식당 바꾸기 길(register-confirm) 사이에서 지도가 돌아올 때 알아야 할 것 (flows F7-f · pc-113).
// 화면은 주소가 바뀔 때마다 새로 그려지므로 화면 밖에 둔다 (flow.ts 와 같은 방식).
export const mapReturn: {
  /** 「식당 바꾸기」로 나갔다 — 고르지 않고 돌아오면 지도 + 「지도에 없는 식당」 시트가 열린 채다 */
  reopenUnplaced: boolean;
  /** 고르고 돌아왔다 — 이 식당의 핀을 보여 준다(대상 말풍선 · 핀 가까이로 · 시트는 열지 않는다) */
  focusId: string | null;
} = { reopenUnplaced: false, focusId: null };

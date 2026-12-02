// 이 브라우저의 첫 기록이 방금 저장된 방문 — 방문 상세가 저장 위치 안내 한 줄을 한 번 보이게 한다
// 다른 화면으로 가면 지워진다 (router.navigate 가 비운다) — 같은 방문을 다시 열면 보통 상태
export const firstSave = { visitId: null as string | null };

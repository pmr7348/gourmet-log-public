// 바로 이어 쓰이는 작은 그림은 화면이 열리기 전에 미리 받아 둔다 — 그릴 때 늦게 뜨지 않게 (6-12 미리 받기 · rv-r2-19)
const ICONS = ["visit-detail-first-saved-first-record-stamp.svg", "seal-a.svg", "revisit-notification-rated-seal-check.svg", "revisit-notification-rating-good-bowl-smile.svg", "revisit-notification-rating-so-so-bowl.svg", "revisit-notification-rating-bad-bowl-upside.svg", "photoslot-empty-bowl-default.svg", "photoslot-empty-bowl-noodle.svg", "photoslot-empty-bowl-soup.svg", "photoslot-empty-bowl-meat.svg"];

export function preloadIcons() {
  const run = () => ICONS.forEach((f) => (new Image().src = `/assets/2d-graphic/icons/${f}`));
  const ric = (window as unknown as { requestIdleCallback?: (cb: () => void) => void }).requestIdleCallback;
  if (ric) ric(run);
  else window.setTimeout(run, 400);
}

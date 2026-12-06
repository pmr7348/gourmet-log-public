/** SEED 시간 토큰(--seed-duration-dN)의 실제 길이(ms) — 코드가 CSS 와 같은 시간을 기다려야 할 때(전환 사이를 잇는 순서) 읽는다. 시간 숫자를 코드에 적지 않는다 */
export function tokenMs(name: "--seed-duration-d1" | "--seed-duration-d2" | "--seed-duration-d3" | "--seed-duration-d4" | "--seed-duration-d5" | "--seed-duration-d6"): number {
  const probe = document.createElement("div");
  probe.style.cssText = `position:absolute;visibility:hidden;transition-duration:var(${name})`;
  document.body.appendChild(probe);
  const raw = getComputedStyle(probe).transitionDuration;
  probe.remove();
  const n = parseFloat(raw);
  return Number.isFinite(n) ? (raw.endsWith("ms") ? n : n * 1000) : 0;
}

export const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export const sleep = (ms: number) => new Promise<void>((resolve) => window.setTimeout(resolve, ms));

/** SEED 간격 토큰(--seed-dimension-xN)의 실제 길이(px) — 밀기 판정처럼 코드가 같은 길이를 알아야 할 때 읽는다. 숫자를 코드에 적지 않는다 */
export function dimPx(name: string): number {
  const probe = document.createElement("div");
  probe.style.cssText = `position:absolute;visibility:hidden;width:var(${name})`;
  document.body.appendChild(probe);
  const w = probe.getBoundingClientRect().width;
  probe.remove();
  return w;
}

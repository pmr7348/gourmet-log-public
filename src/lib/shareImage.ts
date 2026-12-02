// 공유 카드를 그림 파일(PNG)로 만든다 (Q-003) — 화면의 카드와 같은 구성(사진 · 스크림 · 큰 숫자 · 식당 · 메뉴 · 마지막 방문 · 평가).
// 색은 앱의 CSS 변수에서 읽고, 글자 문구는 호출하는 쪽이 content 키로 만들어 넘긴다 (여기에는 문구가 없다).

export type ShareCardData = {
  place: string;
  /** 「3번 방문」 */
  visitsLabel: string;
  menus: string[];
  /** 「마지막 방문 8월 19일 · 평가 좋음」 처럼 한 줄로 이어 붙인 글자 */
  metaLine?: string;
  photo?: string;
  brandName: string;
};

const W = 1080;
const H = 1350;

const cssVar = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
// 화면 카드와 같은 글자 크기 — 토큰 값(--seed-font-size-tN)을 읽어 그림 폭에 맞게 키운다 (직접 크기 없음)
const SCALE = W / 390;
const fontOf = (weight: string, token: string, family: string) => `${weight} ${Math.round(parseFloat(cssVar(`--seed-font-size-${token}`)) * SCALE)}px ${family}`;
const sizeOf = (token: string) => Math.round(parseFloat(cssVar(`--seed-font-size-${token}`)) * SCALE);

function loadImage(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

/** 줄바꿈 — 한글은 글자 단위로 나눠 폭에 맞춘다 (최대 maxLines 줄, 넘으면 말줄임) */
function wrap(ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number) {
  const lines: string[] = [];
  let cur = "";
  for (const ch of text) {
    if (ctx.measureText(cur + ch).width > maxWidth && cur) {
      lines.push(cur);
      cur = ch.trim() === "" ? "" : ch;
    } else cur += ch;
  }
  if (cur) lines.push(cur);
  if (lines.length > maxLines) {
    const cut = lines.slice(0, maxLines);
    let last = cut[maxLines - 1];
    while (last.length > 1 && ctx.measureText(`${last}…`).width > maxWidth) last = last.slice(0, -1);
    cut[maxLines - 1] = `${last}…`;
    return cut;
  }
  return lines;
}

export async function renderShareCard(d: ShareCardData): Promise<Blob> {
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("canvas");
  const ink = cssVar("--op-ink");
  const paper = cssVar("--op-paper");
  const family = getComputedStyle(document.body).fontFamily || "sans-serif";

  const photo = d.photo ? await loadImage(d.photo) : null;
  const hasPhoto = photo !== null;
  ctx.fillStyle = hasPhoto ? ink : paper;
  ctx.fillRect(0, 0, W, H);
  if (photo) {
    // cover — 사진을 카드 가득 채우고 넘치는 부분은 자른다
    const s = Math.max(W / photo.width, H / photo.height);
    const w = photo.width * s;
    const h = photo.height * s;
    ctx.drawImage(photo, (W - w) / 2, (H - h) / 2, w, h);
    const g = ctx.createLinearGradient(0, H * 0.35, 0, H);
    g.addColorStop(0, cssVar("--seed-color-palette-static-black-alpha-100"));
    g.addColorStop(1, cssVar("--seed-color-palette-static-black-alpha-900"));
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
  } else {
    ctx.strokeStyle = cssVar("--op-line");
    ctx.lineWidth = 4;
    ctx.strokeRect(2, 2, W - 4, H - 4);
  }

  const textColor = hasPhoto ? paper : ink;
  const subColor = hasPhoto ? paper : cssVar("--op-ink-muted");
  ctx.textBaseline = "alphabetic";
  const pad = 72;
  let y = H - pad;

  // 아래에서 위로 쌓는다: 메타 줄 → 메뉴 → 식당 → 큰 숫자
  if (d.metaLine) {
    ctx.font = fontOf("500", "t3", family);
    ctx.fillStyle = subColor;
    ctx.fillText(d.metaLine, pad, y);
    y -= sizeOf("t3") + 28;
  }
  if (d.menus.length) {
    ctx.font = fontOf("400", "t4", family);
    ctx.fillStyle = subColor;
    const lines = wrap(ctx, d.menus.join(" · "), W - pad * 2, 2);
    for (let i = lines.length - 1; i >= 0; i--) {
      ctx.fillText(lines[i], pad, y);
      y -= 52;
    }
    y -= 12;
  }
  ctx.font = fontOf("700", "t8", family);
  ctx.fillStyle = textColor;
  const nameLines = wrap(ctx, d.place, W - pad * 2, 2);
  for (let i = nameLines.length - 1; i >= 0; i--) {
    ctx.fillText(nameLines[i], pad, y);
    y -= 92;
  }
  y -= 8;
  const m = d.visitsLabel.match(/^(\d+)\s*(.*)$/);
  const lead = m ? m[1] : "";
  const rest = m ? m[2] : d.visitsLabel;
  ctx.font = fontOf("700", "t12", family);
  ctx.fillText(lead, pad, y);
  const leadW = ctx.measureText(lead).width;
  ctx.font = fontOf("700", "t5", family);
  ctx.fillText(rest, pad + leadW + 16, y);

  // 맨 위 왼쪽 서비스 이름 띠
  ctx.font = fontOf("700", "t4", family);
  const nameW = ctx.measureText(d.brandName).width;
  ctx.fillStyle = paper;
  ctx.fillRect(pad - 24, pad - 24, nameW + 48, 80);
  ctx.fillStyle = ink;
  ctx.fillText(d.brandName, pad, pad + 32);

  return new Promise((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("blob"))), "image/png"));
}

/** 파일로 내려받는다 (이미지로 저장) */
export function downloadBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/** 기기 공유 창으로 그림 파일을 보낼 수 있는가 */
export function canShareFile(file: File) {
  return typeof navigator.share === "function" && typeof navigator.canShare === "function" && navigator.canShare({ files: [file] });
}
